// Bespoke Living Country Worlds — Western & Southern Europe (12 Flagship Nations)
// FR, ES, IT, PT, GR, GB, IE, DE, CH, NL, BE, AT
// Crafted to Mizieliński *Maps* museum-storybook craft & Shared Art Bible standards.

export const WEST_SOUTH_EUROPE_WORLDS = {
  // =========================================================================
  // FRANCE (FR)
  // =========================================================================
  FR: {
    iso2: 'FR',
    tagline: 'Châteaux, Lavender & River Light',
    subtitle: 'From misty Normandy tides to sunlit Provençal hills, France blends gothic spires, fine craft, and lively cafés.',
    palette: {
      land: '#D2DCAC',
      landShade: '#A2B882',
      sea: '#C5DDE1',
      seaDeep: '#A9C8D1',
      accent: '#C95648',
      secondary: '#5278A3',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'English Channel', lat: 50.1, lon: -1.8, x: 0.34, y: 0.14, kind: 'sea', rotate: -10, maxDriftKm: 110 },
      { text: 'Bay of Biscay', lat: 45.8, lon: -3.5, x: 0.16, y: 0.60, kind: 'sea', rotate: -18 },
      { text: 'Mediterranean Sea', lat: 42.6, lon: 4.8, x: 0.72, y: 0.89, kind: 'sea', rotate: -8 },
      { text: 'French Alps', lat: 45.20, lon: 5.95, x: 0.78, y: 0.62, kind: 'range', rotate: -24 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 45.83, lon: 6.87, scale: 1.15 },
      { kind: 'mountain_chain', lat: 42.85, lon: 0.50, scale: 1.0 },
      { kind: 'forest_cluster', lat: 48.20, lon: 5.50, scale: 0.95 },
      { kind: 'forest_cluster', lat: 44.30, lon: -0.70, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'TGV Paris–Lyon–Marseille Line',
        points: [[0.51, 0.30], [0.64, 0.56], [0.69, 0.78]],
        speed: 0.11,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Brittany & Normandy Tidal Coast',
        points: [[0.14, 0.36], [0.27, 0.25], [0.40, 0.21]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.1,
      propTypes: ['oak_tree', 'cypress_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffb35c
    },
    vignettes: [
      {
        id: 'fr_eiffel',
        category: 'landmark',
        art: 'eiffel_tower',
        title: 'Eiffel Tower & Seine',
        pillTitle: 'Eiffel Tower',
        localName: 'Tour Eiffel',
        lat: 48.86,
        lon: 2.29,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Built by Gustave Eiffel for the 1889 World’s Fair, this wrought-iron lattice tower rises beside the bookstall-lined banks of the Seine.',
        funFact: 'Summer warmth makes the iron tower expand and grow up to 15 centimeters taller than in winter.'
      },
      {
        id: 'fr_mont_saint_michel',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Mont-Saint-Michel',
        localName: 'Abbaye du Mont-Saint-Michel',
        lat: 48.64,
        lon: -1.51,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'A medieval Benedictine abbey crowns this granite tidal island in Normandy, surrounded by sweeping sandbars at low water.',
        funFact: 'Spring tides in Mont-Saint-Michel Bay can rise and fall by up to 14 meters, among the largest in Europe.'
      },
      {
        id: 'fr_chambord',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Château de Chambord',
        localName: 'Vallée de la Loire',
        lat: 47.62,
        lon: 1.52,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Commissioned by King Francis I in 1519, Chambord’s roofline bristles with French Renaissance chimneys and turrets above the Loire forests.',
        funFact: 'Its famous double-helix central staircase lets two people climb simultaneously without ever crossing paths.'
      },
      {
        id: 'fr_flamingo',
        category: 'wildlife',
        art: 'flamingo',
        title: 'Camargue Greater Flamingo',
        pillTitle: 'Camargue Flamingo',
        localName: 'Flamant rose',
        lat: 43.53,
        lon: 4.56,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Thousands of rose-plumed greater flamingos wade through the briny lagoons of the Rhône River delta in southern France.',
        funFact: 'The Camargue is one of the very few regular breeding sites for wild flamingos anywhere in Europe.'
      },
      {
        id: 'fr_pyrenean_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Pyrenean Brown Bear',
        localName: 'Ours brun des Pyrénées',
        lat: 42.82,
        lon: 0.90,
        interaction: 'hop',
        story: 'In the beech and fir forests of the French Pyrenees, shy brown bears forage for wild berries, acorns, and mountain roots.',
        funFact: 'Careful cross-border conservation has helped the Pyrenean brown bear population recover from fewer than ten individuals.'
      },
      {
        id: 'fr_lavender',
        category: 'flora',
        art: 'lavender_rows',
        title: 'Provençal Lavender',
        localName: 'Plateau de Valensole',
        lat: 43.84,
        lon: 5.98,
        interaction: 'petals',
        story: 'Every June and July, rolling hills across Haute-Provence bloom in fragrant violet ribbons humming with honeybees.',
        funFact: 'True fine lavender grows best above 800 meters, where cool mountain nights intensify its essential oils.'
      },
      {
        id: 'fr_croissant',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Croissant & Café',
        localName: 'Boulangerie artisanale',
        lat: 48.85,
        lon: 2.35,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Neighborhood boulangeries fold cultured Normandy butter into leavened dough dozens of times to bake crisp, golden croissants.',
        funFact: 'French artisanal baguette baking was inscribed on UNESCO’s Intangible Cultural Heritage list in 2022.'
      },
      {
        id: 'fr_bouillabaisse',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Marseille Bouillabaisse',
        pillTitle: 'Bouillabaisse',
        localName: 'Bouillabaisse provençale',
        lat: 43.30,
        lon: 5.37,
        interaction: 'steam',
        story: 'Born as a fishermen’s stew along Marseille’s Old Port, bouillabaisse simmers Mediterranean rockfish with saffron, fennel, and orange peel.',
        funFact: 'Traditionally the saffron broth is ladled first over garlic-rubbed croutons with spicy rouille, followed by the poached fish.'
      },
      {
        id: 'fr_accordion',
        category: 'music',
        art: 'accordion_bandoneon',
        title: 'Bal-Musette Accordion',
        pillTitle: 'Musette Accordion',
        localName: 'Accordéon musette',
        lat: 48.88,
        lon: 2.34,
        interaction: 'music',
        story: 'In late-19th-century Paris, Auvergne bagpipers and Italian accordionists blended their melodies into the joyful, lilting bal-musette waltz.',
        funFact: 'A classic French chromatic button accordion uses two slightly detuned reeds per note to create its shimmering vibrato.'
      },
      {
        id: 'fr_nice_carnival',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Carnaval de Nice',
        localName: 'Bataille de Fleurs',
        lat: 43.70,
        lon: 7.26,
        interaction: 'confetti',
        story: 'Each winter on the Côte d’Azur, towering papier-mâché floats and floral parades toss mimosa and lilies along the Promenade des Anglais.',
        funFact: 'First recorded in 1294, the Nice Carnival is one of the oldest and grandest winter carnivals in the world.'
      },
      {
        id: 'fr_curie',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Marie Curie',
        localName: 'Institut du Radium, Paris',
        lat: 48.84,
        lon: 2.34,
        interaction: 'glow',
        story: 'Working in her Paris laboratory, physicist and chemist Marie Skłodowska-Curie pioneered research on radioactivity and discovered polonium and radium.',
        funFact: 'She remains the only person in history to win Nobel Prizes in two different sciences — Physics (1903) and Chemistry (1911).'
      },
      {
        id: 'fr_tgv',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'TGV High-Speed Rail',
        localName: 'Train à Grande Vitesse',
        lat: 45.76,
        lon: 4.84,
        interaction: 'zoom',
        story: 'Sleek electric TGV trains glide from Paris across vineyards and river valleys to Lyon, Bordeaux, and the Mediterranean coast in hours.',
        funFact: 'In 2007, a specially modified French TGV set the world speed record for conventional wheeled trains at 574.8 km/h.'
      }
    ]
  },

  // =========================================================================
  // SPAIN (ES)
  // =========================================================================
  ES: {
    iso2: 'ES',
    tagline: 'Sunlit Plazas, Courtyards & Sierra',
    subtitle: 'From Moorish arches in Granada to Catalan spires and Atlantic cliffs, Spain glows with warm terracotta and song.',
    palette: {
      land: '#E7D19C',
      landShade: '#C8A96E',
      sea: '#BBDCE2',
      seaDeep: '#9EC5D3',
      accent: '#CE5940',
      secondary: '#4C8FA0',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'swallows',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Cantabrian Sea', lat: 44.2, lon: -4.5, x: 0.36, y: 0.14, kind: 'sea', rotate: -4 },
      { text: 'Mediterranean Sea', lat: 39.5, lon: 1.5, x: 0.84, y: 0.62, kind: 'sea', rotate: -34 },
      { text: 'Pyrenees', lat: 42.55, lon: 0.3, x: 0.72, y: 0.22, kind: 'range', rotate: 14 },
      { text: 'Sierra Nevada', lat: 37.1, lon: -3.35, x: 0.48, y: 0.83, kind: 'range', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 42.65, lon: 0.30, scale: 1.1 },
      { kind: 'mountain_chain', lat: 37.09, lon: -3.37, scale: 1.0 },
      { kind: 'mountain_chain', lat: 43.18, lon: -4.85, scale: 0.95 },
      { kind: 'forest_cluster', lat: 42.60, lon: -7.80, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'AVE Madrid–Córdoba–Seville Rail',
        points: [[0.47, 0.49], [0.40, 0.71], [0.32, 0.77]],
        speed: 0.10,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Balearic Mediterranean Crossing',
        points: [[0.79, 0.41], [0.85, 0.50], [0.76, 0.58]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['olive_tree', 'cypress_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffa44a
    },
    vignettes: [
      {
        id: 'es_alhambra',
        category: 'landmark',
        art: 'kasbah_medina',
        title: 'The Alhambra',
        localName: 'Alhambra de Granada',
        lat: 37.18,
        lon: -3.59,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Perched above Granada with the snow-dusted Sierra Nevada behind it, this Nasrid palace complex weaves carved stucco, tilework, and tranquil water channels.',
        funFact: 'Its fountains and pools were engineered to run purely by gravity using snowmelt channeled from the Darro River.'
      },
      {
        id: 'es_sagrada',
        category: 'landmark',
        art: 'sagrada_familia',
        title: 'Sagrada Família',
        localName: 'Basílica de la Sagrada Família',
        lat: 41.40,
        lon: 2.17,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Barcelona’s soaring basilica lifts tree-like stone columns and stained-glass canopies inspired directly by forest light and natural geometry.',
        funFact: 'Construction began in 1882, and its central Tower of Jesus Christ is designed to reach 172.5 meters — just shy of Montjuïc hill.'
      },
      {
        id: 'es_plaza_mayor',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Plaza Mayor & Prado',
        localName: 'Madrid Histórico',
        lat: 40.41,
        lon: -3.69,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Arcaded red-brick facades frame Madrid’s grand 17th-century square, a short walk from the masterworks of Velázquez and Goya at the Prado.',
        funFact: 'Nearby Puerta del Sol marks Kilometer Zero, the geographic point from which all six of Spain’s radial national highways are measured.'
      },
      {
        id: 'es_lynx',
        category: 'wildlife',
        art: 'iberian_lynx',
        title: 'Iberian Lynx',
        localName: 'Lince ibérico',
        lat: 37.04,
        lon: -6.44,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'With tufted ears and a spotted golden coat, the Iberian lynx roams the cork-oak scrublands and pine woods of Doñana and Sierra Morena.',
        funFact: 'Once the world’s most endangered wild cat, dedicated habitat restoration has raised its wild population past 2,000.'
      },
      {
        id: 'es_olive_groves',
        category: 'flora',
        art: 'olive_tree',
        title: 'Andalusian Olive Groves',
        pillTitle: 'Andalusian Olives',
        localName: 'Olivares de Jaén',
        lat: 37.77,
        lon: -3.79,
        interaction: 'petals',
        story: 'Silver-green olive trees blanket the sunlit hills of Jaén in rhythmic rows that have shaped Mediterranean harvests for over two millennia.',
        funFact: 'Spain produces nearly half of the world’s olive oil, with more than 260 native olive varieties cultivated across the country.'
      },
      {
        id: 'es_paella',
        category: 'cuisine',
        art: 'paella_pan',
        title: 'Valencian Paella',
        localName: 'Paella valenciana',
        lat: 39.47,
        lon: -0.38,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Cooked outdoors over fragrant orange-wood embers in a wide shallow pan, traditional Valencian paella infuses short-grain rice with saffron and garden beans.',
        funFact: 'The prized crispy caramelized rice layer at the bottom of the pan is called socarrat.'
      },
      {
        id: 'es_gazpacho',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Andalusian Gazpacho',
        localName: 'Gazpacho andaluz',
        lat: 37.39,
        lon: -5.98,
        interaction: 'steam',
        story: 'Chilled ripe tomatoes, sweet peppers, cucumber, garlic, and golden olive oil are blended into a refreshing summer soup across southern Spain.',
        funFact: 'Long before tomatoes arrived from the Americas, ancient Andalusian harvesters made white gazpacho with almonds, bread, and olive oil.'
      },
      {
        id: 'es_guitar',
        category: 'music',
        art: 'flamenco_guitar',
        title: 'Spanish Classical Guitar',
        pillTitle: 'Classical Guitar',
        localName: 'Guitarra española',
        lat: 36.69,
        lon: -6.14,
        interaction: 'music',
        story: 'Crafted from Spanish cypress and spruce, the flamenco guitar drives rhythmic rasgueado strums and expressive melodies from Jerez to Cádiz.',
        funFact: 'Modern classical guitar proportions were perfected in the 1850s by Almería-born luthier Antonio de Torres.'
      },
      {
        id: 'es_flamenco',
        category: 'festival',
        art: 'flamenco_dancer',
        title: 'Flamenco & Feria de Abril',
        pillTitle: 'Flamenco & Feria',
        localName: 'Flamenco andaluz',
        lat: 37.38,
        lon: -6.00,
        interaction: 'confetti',
        story: 'Uniting cante (song), toque (guitar), and baile (dance), flamenco echoes through lantern-lit casetas during Seville’s springtime Feria.',
        funFact: 'UNESCO recognized flamenco as an Intangible Cultural Heritage of Humanity in 2010 for its deep Andalusian, Romani, and Moorish roots.'
      },
      {
        id: 'es_gaudi',
        category: 'figure',
        art: 'architect_draft',
        title: 'Antoni Gaudí',
        localName: 'Modernisme català',
        lat: 41.41,
        lon: 2.15,
        interaction: 'glow',
        story: 'Catalan architect Antoni Gaudí reimagined buildings as living sculptures, using trencadís ceramic mosaics and catenary arches across Barcelona.',
        funFact: 'To calculate structural curves without computers, Gaudí hung weighted strings upside down and photographed their reflection in a mirror.'
      },
      {
        id: 'es_cervantes',
        category: 'figure',
        art: 'poet_writer',
        title: 'Miguel de Cervantes',
        localName: 'Alcalá de Henares',
        lat: 40.48,
        lon: -3.37,
        interaction: 'glow',
        story: 'Born in Alcalá de Henares, novelist Miguel de Cervantes gave the world Don Quixote de la Mancha, celebrating imagination across the plains of Castile.',
        funFact: 'Published in 1605 and 1615, Don Quixote is widely hailed as the first modern European novel and one of the most translated books on Earth.'
      },
      {
        id: 'es_ave',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'AVE High-Speed Train',
        pillTitle: 'AVE Bullet Train',
        localName: 'Alta Velocidad Española',
        lat: 39.86,
        lon: -4.02,
        interaction: 'zoom',
        story: 'Crossing the golden plains of La Mancha and olive valleys at up to 310 km/h, Spain’s AVE links Madrid with Seville, Valencia, and Barcelona.',
        funFact: 'Spain operates the longest high-speed rail network in Europe — and the second longest in the entire world.'
      }
    ]
  },

  // =========================================================================
  // ITALY (IT)
  // =========================================================================
  IT: {
    iso2: 'IT',
    tagline: 'Marble Arches, Canals & Volcanoes',
    subtitle: 'A sunlit peninsula of Renaissance domes, alpine peaks, cypress hills, and timeless seaside kitchens.',
    palette: {
      land: '#D8D290',
      landShade: '#B1B46C',
      sea: '#BBDCE4',
      seaDeep: '#9CC4D4',
      accent: '#C95A42',
      secondary: '#4E8F98',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'swallows',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Adriatic Sea', lat: 43.1, lon: 15.1, x: 0.62, y: 0.44, kind: 'sea', rotate: 38 },
      { text: 'Tyrrhenian Sea', lat: 40, lon: 12.6, x: 0.46, y: 0.68, kind: 'sea', rotate: 14 },
      { text: 'The Dolomites', lat: 46.5, lon: 12.1, x: 0.56, y: 0.14, kind: 'range', rotate: -6 },
      { text: 'Apennines', lat: 42.6, lon: 13.5, x: 0.54, y: 0.46, kind: 'range', rotate: 38 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 46.54, lon: 12.13, scale: 1.15 },
      { kind: 'mountain_chain', lat: 42.47, lon: 13.56, scale: 0.95 },
      { kind: 'volcano', lat: 37.75, lon: 14.99, scale: 1.15 },
      { kind: 'volcano', lat: 40.82, lon: 14.43, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'gondola_boat',
        label: 'Venetian Lagoon & Adriatic Coast',
        geoPoints: [[45.15, 12.85], [43.85, 14.35], [42.15, 15.95]],
        points: [[0.52, 0.21], [0.64, 0.34], [0.76, 0.52]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'shinkansen_train',
        label: 'Milan–Florence–Rome–Naples Spine',
        geoPoints: [[45.46, 9.19], [43.77, 11.25], [41.90, 12.50], [40.85, 14.27]],
        points: [[0.36, 0.20], [0.47, 0.36], [0.54, 0.52], [0.62, 0.60]],
        speed: 0.10,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['cypress_tree', 'olive_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'gondola_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffae52
    },
    vignettes: [
      {
        id: 'it_colosseum',
        category: 'landmark',
        art: 'colosseum',
        title: 'The Colosseum',
        localName: 'Anfiteatro Flavio',
        lat: 41.89,
        lon: 12.49,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Completed in 80 CE from travertine limestone and volcanic tuff, Rome’s elliptical amphitheater remains an enduring feat of ancient engineering.',
        funFact: 'Roman sailors once operated a giant retractable linen awning called the velarium to shade 50,000 spectators from the sun.'
      },
      {
        id: 'it_florence_duomo',
        category: 'landmark',
        art: 'dome_cathedral',
        title: 'Florence Duomo',
        localName: 'Santa Maria del Fiore',
        lat: 43.77,
        lon: 11.26,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Filippo Brunelleschi crowned Florence’s marble cathedral with a terracotta herringbone dome built without wooden centering supports.',
        funFact: 'More than 4 million bricks were laid in a clever double-shell pattern, making it the largest masonry dome ever built.'
      },
      {
        id: 'it_etna',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Mount Etna',
        localName: 'Mongibello, Sicilia',
        lat: 37.75,
        lon: 14.99,
        landmarkIndex: 5,
        interaction: 'sparkle',
        story: 'Towering above eastern Sicily, snow-capped Mount Etna nurtures mineral-rich volcanic slopes covered in pistachio groves and citrus orchards.',
        funFact: 'At over 3,350 meters, Etna is Europe’s tallest active volcano and has one of the longest documented eruption records in history.'
      },
      {
        id: 'it_marsican_bear',
        category: 'wildlife',
        art: 'brown_bear',
        title: 'Marsican Brown Bear',
        localName: 'Orso bruno marsicano',
        lat: 41.81,
        lon: 13.79,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Found only in the central Apennine peaks of Abruzzo National Park, this gentle, mostly vegetarian bear subspecies is a treasured Italian endemic.',
        funFact: 'Fewer than 60 Marsican brown bears live in the wild, protected by quiet mountain corridors and community orchards.'
      },
      {
        id: 'it_tuscan_hills',
        category: 'flora',
        art: 'olive_tree',
        title: 'Val d’Orcia Cypress & Olives',
        pillTitle: 'Val d’Orcia Hills',
        localName: 'Colline della Toscana',
        lat: 43.07,
        lon: 11.68,
        interaction: 'petals',
        story: 'Slender Mediterranean cypresses trace winding ridge roads past ancient olive groves and hilltop stone farmhouses across Tuscany.',
        funFact: 'Renaissance painters used the harmonious hills of Val d’Orcia as their model for idyllic landscapes.'
      },
      {
        id: 'it_pizza',
        category: 'cuisine',
        art: 'pizza_woodfired',
        title: 'Neapolitan Wood-Fired Pizza',
        pillTitle: 'Neapolitan Pizza',
        localName: 'Pizza Napoletana',
        lat: 40.85,
        lon: 14.27,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Hand-stretched dough topped with sweet San Marzano tomatoes, fresh mozzarella, and basil bakes in 90 seconds inside a blazing brick oven.',
        funFact: 'The traditional art of the Neapolitan pizzaiolo (pizza maker) is protected by UNESCO as Intangible Cultural Heritage.'
      },
      {
        id: 'it_gelato',
        category: 'cuisine',
        art: 'gelato_dessert',
        title: 'Artisan Gelato & Espresso',
        pillTitle: 'Gelato & Espresso',
        localName: 'Gelateria & Caffè',
        lat: 44.49,
        lon: 11.34,
        interaction: 'steam',
        story: 'Slow-churned with fresh milk, Piedmont hazelnuts, or Sicilian lemons, Italian gelato is served slightly warmer than ice cream for vivid flavor.',
        funFact: 'Florentine architect Bernardo Buontalenti is credited with creating one of the earliest Renaissance gelato recipes in the 1560s.'
      },
      {
        id: 'it_violin',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Cremona Violin Craft',
        pillTitle: 'Cremona Violins',
        localName: 'Liuteria di Cremona',
        lat: 45.13,
        lon: 10.02,
        interaction: 'music',
        story: 'In Lombardy’s workshop lanes, master luthiers like Amati, Guarneri, and Antonio Stradivari shaped the modern violin from Alpine spruce and maple.',
        funFact: 'Over 150 traditional violin workshops still hand-carve instruments in Cremona using chisels, planes, and natural varnishes.'
      },
      {
        id: 'it_carnevale',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Venice Carnevale',
        localName: 'Carnevale di Venezia',
        lat: 45.43,
        lon: 12.34,
        interaction: 'confetti',
        story: 'Every winter before Lent, Venice’s misty bridges fill with hand-painted papier-mâché masks, silk cloaks, and lantern-lit canal parades.',
        funFact: 'Traditional Venetian mask makers, called mascareri, have had their own official craft guild since 1436.'
      },
      {
        id: 'it_leonardo',
        category: 'figure',
        art: 'artist_painter',
        title: 'Leonardo da Vinci',
        localName: 'Vinci, Toscana',
        lat: 43.78,
        lon: 10.92,
        interaction: 'glow',
        story: 'Painter, anatomist, botanist, and inventor Leonardo da Vinci filled thousands of notebook pages with sketches of flying machines, rivers, and light.',
        funFact: 'Leonardo wrote most of his private journals in neat mirror script from right to left.'
      },
      {
        id: 'it_montessori',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Maria Montessori',
        localName: 'Casa dei Bambini',
        lat: 43.58,
        lon: 13.32,
        interaction: 'glow',
        story: 'Physician and educator Maria Montessori opened her first Casa dei Bambini in Rome in 1907, transforming early education through hands-on discovery.',
        funFact: 'Today more than 15,000 Montessori schools across over 140 countries nurture curiosity using her tactile wooden learning tools.'
      },
      {
        id: 'it_gondola',
        category: 'transport',
        art: 'gondola_boat',
        title: 'Venetian Gondola',
        localName: 'Gondola veneziana',
        lat: 45.44,
        lon: 12.33,
        landmarkIndex: 1,
        interaction: 'zoom',
        story: 'Hand-built from eight types of wood in historic squeri boatyards, sleek black gondolas glide silently through Venice’s narrow waterways.',
        funFact: 'A gondola is intentionally built slightly asymmetrical — wider on the left — to balance the single oar rowing on the right.'
      }
    ]
  },

  // =========================================================================
  // PORTUGAL (PT)
  // =========================================================================
  PT: {
    iso2: 'PT',
    tagline: 'Azulejo Tiles & Atlantic Sails',
    subtitle: 'Facing the wide Atlantic, Portugal glows with cobalt ceramic facades, yellow hillside trams, and terraced river valleys.',
    palette: {
      land: '#E2D4A6',
      landShade: '#BFA976',
      sea: '#B8DAE2',
      seaDeep: '#97C0D0',
      accent: '#3B6F99',
      secondary: '#DFAB44',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: 39.2, lon: -10.8, x: 0.22, y: 0.48, kind: 'sea', rotate: 0 },
      { text: 'Douro Valley', lat: 41.15, lon: -7.65, x: 0.62, y: 0.24, kind: 'river', rotate: -10 },
      { text: 'Serra da Estrela', lat: 40.32, lon: -7.61, x: 0.66, y: 0.41, kind: 'range', rotate: -18 },
      { text: 'Algarve Coast', lat: 37.15, lon: -8.1, x: 0.56, y: 0.90, kind: 'region', rotate: 0 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 40.32, lon: -7.61, scale: 1.05 },
      { kind: 'mountain_chain', lat: 41.75, lon: -8.15, scale: 0.9 },
      { kind: 'forest_cluster', lat: 39.75, lon: -8.95, scale: 0.9 },
      { kind: 'forest_cluster', lat: 38.40, lon: -8.10, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'yellow_tram',
        label: 'Lisbon–Coimbra–Porto Atlantic Line',
        points: [[0.47, 0.64], [0.52, 0.45], [0.54, 0.24]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Atlantic Caravel & Algarve Coast',
        points: [[0.32, 0.30], [0.30, 0.62], [0.46, 0.88]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['olive_tree', 'cypress_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffba54
    },
    vignettes: [
      {
        id: 'pt_belem',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Belém Tower',
        localName: 'Torre de Belém',
        lat: 38.69,
        lon: -9.22,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Carved from golden limestone on the Tagus estuary in 1519, Belém Tower guarded Lisbon’s harbor with ornate Manueline rope and sea-knot stonework.',
        funFact: 'Look closely at its western turret to spot Europe’s oldest stone carving of a rhinoceros, sculpted in 1515.'
      },
      {
        id: 'pt_pena',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Pena Palace of Sintra',
        pillTitle: 'Pena Palace',
        localName: 'Palácio Nacional da Pena',
        lat: 38.79,
        lon: -9.39,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Painted in sunlit ochre and terracotta atop misty Sintra peaks, this 19th-century Romantic palace rises above lush botanical gardens.',
        funFact: 'King Ferdinand II planted trees from five continents around the palace, turning the rocky hillside into a verdant cloud forest.'
      },
      {
        id: 'pt_porto_bridge',
        category: 'landmark',
        art: 'stone_arch_bridge',
        title: 'Ribeira & Dom Luís I Bridge',
        pillTitle: 'Dom Luís I Bridge',
        localName: 'Ponte Dom Luís I, Porto',
        lat: 41.14,
        lon: -8.61,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'A double-deck wrought-iron arch leaps across the steep granite gorge of the Douro River, linking Porto’s pastel riverfront with Vila Nova de Gaia.',
        funFact: 'When completed in 1886 by engineer Théophile Seyrig, its 172-meter iron arch was the longest of its kind in the world.'
      },
      {
        id: 'pt_lynx',
        category: 'wildlife',
        art: 'iberian_lynx',
        title: 'Guadiana Iberian Lynx',
        pillTitle: 'Iberian Lynx',
        localName: 'Lince-ibérico',
        lat: 37.64,
        lon: -7.66,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'After decades of absence, the spotted Iberian lynx once again prowls the sun-warmed holm-oak hills of southern Alentejo’s Guadiana Valley.',
        funFact: 'Reintroduction programs near Mértola have helped over 250 wild lynxes reclaim their historic Portuguese homeland.'
      },
      {
        id: 'pt_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Alentejo White Storks',
        pillTitle: 'White Storks',
        localName: 'Cegonha-branca',
        lat: 38.57,
        lon: -7.91,
        interaction: 'hop',
        story: 'Across Alentejo and the Algarve, white storks build enormous woven twig nests atop church belfries, cork oaks, and dramatic coastal sea stacks.',
        funFact: 'Portugal is the only place in the world where white storks regularly nest on rugged ocean cliffs above crashing Atlantic waves.'
      },
      {
        id: 'pt_douro',
        category: 'flora',
        art: 'fruit_orchard',
        title: 'Alto Douro Terraces',
        localName: 'Vale do Douro',
        lat: 41.16,
        lon: -7.79,
        interaction: 'petals',
        story: 'Hand-built schist stone walls carve steep green staircases down to the winding Douro River, sheltering vineyards, almond trees, and olives.',
        funFact: 'Demarcated in 1756, the Alto Douro is one of the oldest officially protected wine regions on Earth.'
      },
      {
        id: 'pt_pastel_nata',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Pastéis de Nata',
        localName: 'Pastel de Belém',
        lat: 38.70,
        lon: -9.20,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Flaky, blistered puff-pastry cups cradling warm vanilla-cinnamon custard are dusted with powdered sugar fresh from Lisbon’s ovens.',
        funFact: 'The recipe originated with 18th-century monks at Jerónimos Monastery, who used surplus egg yolks after starching habits with egg whites.'
      },
      {
        id: 'pt_caldeirada',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Coastal Caldeirada',
        localName: 'Caldeirada de peixe',
        lat: 37.09,
        lon: -8.25,
        interaction: 'steam',
        story: 'Atlantic fishermen layer fresh local catch with potatoes, onions, tomatoes, and coriander in a fragrant copper cataplana or clay pot.',
        funFact: 'Portuguese cooks also boast more than 365 distinct recipes for bacalhau (salted cod) — one for every day of the year.'
      },
      {
        id: 'pt_fado',
        category: 'music',
        art: 'folk_lute',
        title: 'Guitarra Portuguesa & Fado',
        pillTitle: 'Fado & Guitarra',
        localName: 'Fado de Lisboa',
        lat: 38.71,
        lon: -9.13,
        interaction: 'music',
        story: 'The pear-shaped, twelve-string Portuguese guitar shimmers with crystalline arpeggios behind the soulful storytelling songs of Fado.',
        funFact: 'Fado captures saudade — a poetic Portuguese word for bittersweet longing, memory, and love of the sea.'
      },
      {
        id: 'pt_azulejos',
        category: 'festival',
        art: 'zellige_mosaic',
        title: 'Azulejo Ceramic Tilework',
        pillTitle: 'Azulejo Tiles',
        localName: 'Azulejos portugueses',
        lat: 41.15,
        lon: -8.61,
        interaction: 'confetti',
        story: 'Hand-painted cobalt-and-white tin-glazed tiles clad churches, train stations, and neighborhood homes, telling maritime stories in gleaming ceramic.',
        funFact: 'Porto’s São Bento train station hall alone is adorned with roughly 20,000 hand-painted azulejo tiles.'
      },
      {
        id: 'pt_pessoa',
        category: 'figure',
        art: 'poet_writer',
        title: 'Fernando Pessoa',
        localName: 'Poeta de Lisboa',
        lat: 38.71,
        lon: -9.14,
        interaction: 'glow',
        story: 'Walking Lisbon’s Chiado cafés, modernist poet Fernando Pessoa invented dozens of literary personas — each with their own voice, style, and biography.',
        funFact: 'After his passing in 1935, a wooden trunk in his room revealed over 25,000 unpublished manuscripts and poems.'
      },
      {
        id: 'pt_tram28',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Lisbon Yellow Tram 28',
        pillTitle: 'Lisbon Tram 28',
        localName: 'Elétrico 28',
        lat: 38.72,
        lon: -9.13,
        interaction: 'zoom',
        story: 'Vintage 1930s wooden-interior yellow trams clang cheerfully up Alfama’s steep cobbled hills and squeeze around tight tiled corners.',
        funFact: 'Historic Remodelado trams remain on Route 28 because modern articulated trams cannot navigate its 13.5% gradients and sharp curves.'
      }
    ]
  },

  // =========================================================================
  // GREECE (GR)
  // =========================================================================
  GR: {
    iso2: 'GR',
    tagline: 'Marble Temples & Aegean Isles',
    subtitle: 'Sun-bleached cycladic cliffs, ancient olive groves, and sapphire seas cradle three millennia of poetry and myth.',
    palette: {
      land: '#EAE0BE',
      landShade: '#C8BC8D',
      sea: '#B5DCE6',
      seaDeep: '#8EC2D6',
      accent: '#3B72A6',
      secondary: '#D47B48',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'mediterranean_sun',
      clouds: 3
    },
    geographyLabels: [
      { text: 'Aegean Sea', lat: 38.5, lon: 25.2, x: 0.69, y: 0.48, kind: 'sea', rotate: -14 },
      { text: 'Ionian Sea', lat: 38, lon: 19.5, x: 0.22, y: 0.56, kind: 'sea', rotate: 24 },
      { text: 'Sea of Crete', lat: 35.8, lon: 24.5, x: 0.62, y: 0.80, kind: 'sea', rotate: 0 },
      { text: 'Mount Olympus', lat: 40.08, lon: 22.35, x: 0.44, y: 0.28, kind: 'range', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 40.09, lon: 22.36, scale: 1.15 },
      { kind: 'mountain_chain', lat: 39.65, lon: 21.10, scale: 1.0 },
      { kind: 'volcano', lat: 36.42, lon: 25.43, scale: 0.95 },
      { kind: 'mountain_chain', lat: 35.23, lon: 24.77, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Piraeus to Cyclades Island Ferry',
        points: [[0.52, 0.57], [0.64, 0.66], [0.69, 0.77]],
        speed: 0.07,
        mode: 'sea'
      },
      {
        kind: 'fishing_boat',
        label: 'Ionian Islands Sailing Route',
        points: [[0.23, 0.34], [0.27, 0.52], [0.34, 0.66]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.15,
      propTypes: ['olive_tree', 'cypress_tree', 'villa_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: null,
      nightLanternColor: 0xffc062
    },
    vignettes: [
      {
        id: 'gr_parthenon',
        category: 'landmark',
        art: 'parthenon',
        title: 'Acropolis & Parthenon',
        pillTitle: 'The Parthenon',
        localName: 'Παρθενώνας, Αθήνα',
        lat: 37.97,
        lon: 23.73,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Crowning a rocky citadel above Athens since 438 BCE, the marble Parthenon celebrated Athena with graceful Doric columns and optical harmony.',
        funFact: 'The Parthenon has almost no perfectly straight lines — its steps and columns curve slightly so the human eye perceives them as straight.'
      },
      {
        id: 'gr_santorini',
        category: 'landmark',
        art: 'volcano_plume',
        title: 'Santorini Caldera',
        localName: 'Σαντορίνη (Θήρα)',
        lat: 36.42,
        lon: 25.43,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Whitewashed Cycladic homes and blue-domed chapels perch along the dramatic rim of a flooded volcanic caldera in the southern Aegean.',
        funFact: 'Santorini’s ancient Minoan town of Akrotiri was preserved beneath volcanic ash around 1600 BCE, complete with vivid frescoes.'
      },
      {
        id: 'gr_meteora',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Meteora Monasteries',
        localName: 'Μετέωρα',
        lat: 39.72,
        lon: 21.63,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Six historic stone monasteries balance atop soaring sandstone pillars rising out of the Thessalian plain, their name meaning “suspended in the air.”',
        funFact: 'Before staircases were carved in the 1920s, monks hoisted supplies — and brave visitors — up the cliffs in woven rope nets.'
      },
      {
        id: 'gr_turtle',
        category: 'wildlife',
        art: 'sea_turtle',
        title: 'Loggerhead Sea Turtle',
        pillTitle: 'Loggerhead Turtle',
        localName: 'Caretta caretta',
        lat: 37.73,
        lon: 20.89,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Every summer, endangered Caretta caretta sea turtles swim hundreds of miles across the Mediterranean to nest on the warm sandy beaches of Zakynthos.',
        funFact: 'Hatchlings navigate toward the sea by following the natural shimmer of moonlight reflecting off the Ionian waves.'
      },
      {
        id: 'gr_olive_tree',
        category: 'flora',
        art: 'olive_tree',
        title: 'Ancient Greek Olive Groves',
        pillTitle: 'Greek Olive Groves',
        localName: 'Ελαιώνας Πελοποννήσου',
        lat: 37.04,
        lon: 22.11,
        interaction: 'petals',
        story: 'Gnarled silver-leaved olive trees thrive in Greece’s stony hillsides, yielding golden oil, shade, and symbols of peace since antiquity.',
        funFact: 'The ancient olive tree of Vouves on Crete is estimated to be over 2,000 years old and still bears olives every autumn.'
      },
      {
        id: 'gr_moussaka',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Greek Moussaka & Mezze',
        pillTitle: 'Moussaka & Mezze',
        localName: 'Μουσακάς',
        lat: 37.98,
        lon: 23.72,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Roasted eggplant, cinnamon-kissed tomato ragù, and velvety golden béchamel bake together in seaside tavernas alongside crisp horiatiki salad.',
        funFact: 'Greek hospitality — philoxenia, literally “friend to the stranger” — turns every shared mezze table into a lingering celebration.'
      },
      {
        id: 'gr_baklava',
        category: 'cuisine',
        art: 'baklava_coffee',
        title: 'Honey Baklava & Greek Coffee',
        pillTitle: 'Baklava & Coffee',
        localName: 'Μπακλαβάς & Ελληνικός',
        lat: 40.63,
        lon: 22.94,
        interaction: 'steam',
        story: 'Paper-thin phyllo sheets layered with crushed walnuts, cloves, and thyme honey pair with aromatic coffee simmered slowly in a brass briki.',
        funFact: 'Greek wild thyme honey has been prized since ancient Athens, where bees foraged on the fragrant slopes of Mount Hymettus.'
      },
      {
        id: 'gr_bouzouki',
        category: 'music',
        art: 'folk_lute',
        title: 'Bouzouki & Rebetiko',
        localName: 'Μπουζούκι',
        lat: 37.94,
        lon: 23.64,
        interaction: 'music',
        story: 'With its long fretted neck and sparkling steel strings, the bouzouki leads the spirited melodies of Greek folk dance and port-city rebetiko.',
        funFact: 'The bouzouki descends from the ancient Greek pandoura, a long-necked lute carved on classical marble reliefs over 2,300 years ago.'
      },
      {
        id: 'gr_pottery',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Classical Ceramic Craft',
        pillTitle: 'Greek Pottery',
        localName: 'Κεραμική τέχνη',
        lat: 37.98,
        lon: 23.71,
        interaction: 'confetti',
        story: 'From ancient red-figure amphorae of Athens’ Kerameikos quarter to island clay workshops on Sifnos, Greek potters shape terracotta with geometric grace.',
        funFact: 'Our English word “ceramic” comes directly from the ancient Greek word keramos, meaning potter’s clay.'
      },
      {
        id: 'gr_aristotle',
        category: 'figure',
        art: 'scholar_scroll',
        title: 'Aristotle of Stagira',
        pillTitle: 'Aristotle',
        localName: 'Αριστοτέλης',
        lat: 40.59,
        lon: 23.79,
        interaction: 'glow',
        story: 'Philosopher and naturalist Aristotle founded the Lyceum in Athens, studying marine biology, astronomy, ethics, and poetry with boundless curiosity.',
        funFact: 'Aristotle’s students were called Peripatetics because he loved to teach while strolling along shaded garden walkways.'
      },
      {
        id: 'gr_sappho',
        category: 'figure',
        art: 'poet_writer',
        title: 'Sappho of Lesbos',
        localName: 'Σαπφώ η Λεσβία',
        lat: 39.11,
        lon: 26.55,
        interaction: 'glow',
        story: 'Composing lyric verse accompanied by the lyre on the Aegean island of Lesbos around 600 BCE, Sappho captured the intimacy of music and nature.',
        funFact: 'Ancient Greeks admired her artistry so deeply that Plato called her the “Tenth Muse.”'
      },
      {
        id: 'gr_kaiki',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Aegean Kaiki Boat',
        localName: 'Καΐκι',
        lat: 37.45,
        lon: 25.33,
        interaction: 'zoom',
        story: 'Hand-built wooden kaiki boats painted in bright cobalt, ochre, and vermilion ferry islanders and morning catches across sheltered Aegean coves.',
        funFact: 'With over 200 inhabited islands and 13,600 km of coastline, Greece has the longest coastline in the entire Mediterranean basin.'
      }
    ]
  },

  // =========================================================================
  // UNITED KINGDOM (GB)
  // =========================================================================
  GB: {
    iso2: 'GB',
    tagline: 'Stone Circles, Highlands & Tea',
    subtitle: 'Misty Scottish glens, chalk cliffs, medieval castles, and storied ports meet in an island tapestry of craft and literature.',
    palette: {
      land: '#C3D6A4',
      landShade: '#90AE76',
      sea: '#BDD6DC',
      seaDeep: '#9FBEC9',
      accent: '#C44B42',
      secondary: '#45688F',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'gulls',
      skyMood: 'warm_morning',
      clouds: 5
    },
    geographyLabels: [
      { text: 'North Sea', lat: 55.5, lon: 1.5, x: 0.78, y: 0.42, kind: 'sea', rotate: 16 },
      { text: 'Irish Sea', lat: 53.8, lon: -4.8, x: 0.30, y: 0.56, kind: 'sea', rotate: -14, maxDriftKm: 110 },
      { text: 'English Channel', lat: 50.1, lon: -1.5, x: 0.62, y: 0.90, kind: 'sea', rotate: -10, maxDriftKm: 110 },
      { text: 'Scottish Highlands', lat: 57.2, lon: -4.4, x: 0.43, y: 0.24, kind: 'range', rotate: -12 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 56.80, lon: -5.00, scale: 1.1 },
      { kind: 'mountain_chain', lat: 53.07, lon: -4.08, scale: 0.9 },
      { kind: 'forest_cluster', lat: 51.80, lon: -2.55, scale: 0.9 },
      { kind: 'forest_cluster', lat: 54.45, lon: -3.00, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'East Coast & Highland Rail',
        points: [[0.64, 0.78], [0.55, 0.54], [0.46, 0.34], [0.40, 0.20]],
        speed: 0.09,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Hebrides Island Crossing',
        points: [[0.24, 0.22], [0.27, 0.33], [0.32, 0.42]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffb357
    },
    vignettes: [
      {
        id: 'gb_stonehenge',
        category: 'landmark',
        art: 'megalith_trilithon',
        title: 'Stonehenge',
        localName: 'Salisbury Plain',
        lat: 51.18,
        lon: -1.83,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Erected around 2500 BCE on Salisbury Plain, this prehistoric ring of towering sarsen stones aligns precisely with the summer solstice sunrise.',
        funFact: 'The smaller bluestones inside the circle were hauled over 225 kilometers from the Preseli Hills in southwest Wales.'
      },
      {
        id: 'gb_tower_london',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Tower of London & Bridge',
        pillTitle: 'Tower of London',
        localName: 'River Thames, London',
        lat: 51.51,
        lon: -0.08,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Norman stone walls of the 11th-century White Tower stand beside the twin Victorian bascule towers of Tower Bridge on the tidal Thames.',
        funFact: 'Tower Bridge’s roadway still opens roughly 800 times a year to let tall sailing ships and river vessels pass.'
      },
      {
        id: 'gb_edinburgh',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Edinburgh Castle',
        localName: 'Caisteal Dhùn Èideann',
        lat: 55.95,
        lon: -3.20,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Built atop Castle Rock — the plug of an ancient extinct volcano — Edinburgh Castle gazes down the cobbled Royal Mile toward Arthur’s Seat.',
        funFact: 'Every day at 1 p.m. except Sundays, the One O’Clock Gun fires from the ramparts, a tradition started in 1861 to help ships set their clocks.'
      },
      {
        id: 'gb_puffin',
        category: 'wildlife',
        art: 'puffin',
        title: 'Atlantic Puffin',
        localName: 'Sea Parrot of Scotland',
        lat: 57.54,
        lon: -6.23,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Each spring, colorful-billed Atlantic puffins return from the open ocean to nest in grassy cliff burrows across Scotland’s Hebrides and Shetland Isles.',
        funFact: 'A puffin can flap its wings up to 400 times a minute in flight and “fly” underwater to carry a dozen sand eels in its beak at once.'
      },
      {
        id: 'gb_red_deer',
        category: 'wildlife',
        art: 'red_deer',
        title: 'Highland Red Deer',
        localName: 'Fèidh ruadh',
        lat: 57.10,
        lon: -4.60,
        interaction: 'hop',
        story: 'Britain’s largest native land mammal roams the heather-covered glens and misty lochs of the Scottish Highlands in graceful herds.',
        funFact: 'Red deer stags shed and regrow their entire branching antlers every single year in a remarkable burst of spring growth.'
      },
      {
        id: 'gb_afternoon_tea',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Afternoon Tea & Scones',
        pillTitle: 'Tea & Scones',
        localName: 'Cream Tea Tradition',
        lat: 51.51,
        lon: -0.14,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Steaming pots of Assam or Earl Grey tea accompany warm buttermilk scones, clotted cream, and strawberry jam in tearooms from Cornwall to York.',
        funFact: 'Devon and Cornwall maintain a friendly centuries-old debate over whether jam or clotted cream should be spread on the scone first.'
      },
      {
        id: 'gb_cornish_pasty',
        category: 'cuisine',
        art: 'savory_pie',
        title: 'Cornish Pasty',
        localName: 'Pasti Kernow',
        lat: 50.26,
        lon: -5.05,
        interaction: 'steam',
        story: 'Golden D-shaped pastry pockets filled with diced potato, swede, onion, and savory seasoning were baked to keep Cornish tin miners nourished underground.',
        funFact: 'The thick crimped edge served as a sturdy handle so miners could eat their lunch without getting tin dust on the filling.'
      },
      {
        id: 'gb_bagpipes',
        category: 'music',
        art: 'bagpipes',
        title: 'Great Highland Bagpipes',
        pillTitle: 'Highland Bagpipes',
        localName: 'Pìob Mhòr',
        lat: 57.48,
        lon: -4.22,
        interaction: 'music',
        story: 'Three resonant drone pipes and a bright melody chanter carry traditional Scottish reels, strathspeys, and pibroch across misty glens.',
        funFact: 'Because the air bag supplies continuous airflow, a skilled piper can play unbroken melodies even while taking a breath.'
      },
      {
        id: 'gb_tartan',
        category: 'festival',
        art: 'woven_rug',
        title: 'Tartan Weaving & Games',
        pillTitle: 'Tartan Weaving',
        localName: 'Highland Gatherings',
        lat: 57.00,
        lon: -3.40,
        interaction: 'confetti',
        story: 'Crisscrossing bands of dyed Scottish wool form hundreds of historic clan and district tartans worn proudly at summer Highland Games.',
        funFact: 'The Scottish Register of Tartans preserves more than 7,000 officially recorded patterns, some dating back centuries.'
      },
      {
        id: 'gb_shakespeare',
        category: 'figure',
        art: 'poet_writer',
        title: 'William Shakespeare',
        localName: 'Stratford-upon-Avon',
        lat: 52.19,
        lon: -1.71,
        interaction: 'glow',
        story: 'Born in the market town of Stratford-upon-Avon, playwright and poet William Shakespeare enriched global theater with 39 plays and 154 sonnets.',
        funFact: 'Everyday English phrases like “break the ice,” “wild-goose chase,” and “heart of gold” first appeared in Shakespeare’s works.'
      },
      {
        id: 'gb_lovelace',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Ada Lovelace',
        localName: 'Pioneer of Computing',
        lat: 51.52,
        lon: -0.15,
        interaction: 'glow',
        story: 'Mathematician Ada Lovelace saw beyond numbers in Charles Babbage’s mechanical Analytical Engine, imagining a machine that could compose music and weave symbols.',
        funFact: 'Her 1843 notes included the first published algorithm intended for a machine, earning her recognition as the world’s first computer programmer.'
      },
      {
        id: 'gb_double_decker',
        category: 'transport',
        art: 'double_decker_bus',
        title: 'Red Double-Decker Bus',
        pillTitle: 'Double-Decker Bus',
        localName: 'London Bus',
        lat: 51.50,
        lon: -0.12,
        interaction: 'zoom',
        story: 'Scarlet two-story buses roll past Georgian squares and Thames bridges, offering top-deck views of London’s ever-changing skyline.',
        funFact: 'London’s buses turned bright red in 1907 so commuters could spot the General Omnibus Company’s vehicles through crowded streets.'
      }
    ]
  },

  // =========================================================================
  // IRELAND (IE)
  // =========================================================================
  IE: {
    iso2: 'IE',
    tagline: 'Emerald Cliffs, Harps & Lore',
    subtitle: 'Wild Atlantic headlands, prehistoric stone tombs, and cozy fireside fiddle sessions give Ireland its timeless lyricism.',
    palette: {
      land: '#B9D69C',
      landShade: '#84A96C',
      sea: '#B8D8DE',
      seaDeep: '#98BFC9',
      accent: '#3F8A64',
      secondary: '#DFAB44',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'sea_spray',
      birds: 'gulls',
      skyMood: 'warm_morning',
      clouds: 5
    },
    geographyLabels: [
      { text: 'Atlantic Ocean', lat: 53.2, lon: -11.5, x: 0.16, y: 0.44, kind: 'sea', rotate: -62 },
      { text: 'Irish Sea', lat: 53.3, lon: -5.2, x: 0.85, y: 0.52, kind: 'sea', rotate: 68, maxDriftKm: 110 },
      { text: 'Celtic Sea', lat: 51.1, lon: -7.5, x: 0.62, y: 0.90, kind: 'sea', rotate: -8 },
      { text: 'River Shannon', lat: 53.2, lon: -8, x: 0.44, y: 0.56, kind: 'river', rotate: -26 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 52.00, lon: -9.74, scale: 1.05 },
      { kind: 'mountain_chain', lat: 53.50, lon: -9.85, scale: 0.95 },
      { kind: 'mountain_chain', lat: 53.05, lon: -6.35, scale: 0.9 },
      { kind: 'forest_cluster', lat: 52.02, lon: -9.52, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'steam_train',
        label: 'Dublin–Galway Atlantic Railway',
        points: [[0.73, 0.47], [0.54, 0.49], [0.33, 0.51]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Wild Atlantic Way & Aran Islands',
        points: [[0.22, 0.56], [0.18, 0.69], [0.24, 0.82]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'steam_train',
      nightLanternColor: 0xffbc5e
    },
    vignettes: [
      {
        id: 'ie_moher',
        category: 'landmark',
        art: 'cliff_headland',
        title: 'Cliffs of Moher',
        localName: 'Aillte an Mhothair',
        lat: 52.97,
        lon: -9.43,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Dark shale and sandstone cliffs plunge 214 meters straight into the roaring Atlantic along County Clare’s Wild Atlantic Way.',
        funFact: 'The horizontal rock bands in the cliffs were laid down by an ancient river delta more than 320 million years ago.'
      },
      {
        id: 'ie_newgrange',
        category: 'landmark',
        art: 'passage_tomb',
        title: 'Brú na Bóinne (Newgrange)',
        pillTitle: 'Newgrange',
        localName: 'Sí an Bhrú',
        lat: 53.69,
        lon: -6.48,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Built around 3200 BCE in County Meath, this circular Neolithic passage tomb is older than both Stonehenge and the Great Pyramid of Giza.',
        funFact: 'Every winter solstice dawn, a narrow beam of sunlight pierces a roof-box to illuminate the inner stone chamber for 17 minutes.'
      },
      {
        id: 'ie_book_of_kells',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Trinity College & Book of Kells',
        pillTitle: 'Book of Kells',
        localName: 'Leabhar Cheanannais',
        lat: 53.34,
        lon: -6.25,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Inside Dublin’s soaring oak-shelved Long Room rests the Book of Kells, an illuminated manuscript crafted by monastic scribes around 800 CE.',
        funFact: 'Its intricate Celtic knotwork uses mineral pigments sourced as far away as Afghanistan (lapis lazuli) and the Mediterranean.'
      },
      {
        id: 'ie_puffins',
        category: 'wildlife',
        art: 'puffin',
        title: 'Skellig Michael Puffins',
        pillTitle: 'Skellig Puffins',
        localName: 'Puifín, Sceilg Mhichíl',
        lat: 51.77,
        lon: -10.54,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'High on a craggy sea-island off County Kerry, thousands of Atlantic puffins nest beside 6th-century beehive stone huts built by early monks.',
        funFact: 'Skellig Michael and nearby Little Skellig also shelter one of the largest northern gannet seabird colonies in the world.'
      },
      {
        id: 'ie_red_deer',
        category: 'wildlife',
        art: 'red_deer',
        title: 'Killarney Native Red Deer',
        pillTitle: 'Killarney Red Deer',
        localName: 'Fia rua Chill Airne',
        lat: 52.01,
        lon: -9.55,
        interaction: 'hop',
        story: 'Among the mossy oak woods and shimmering lakes of Killarney National Park grazes Ireland’s only surviving herd of native red deer.',
        funFact: 'Genetic studies show Killarney’s red deer have lived continuously in Ireland for more than 4,000 years.'
      },
      {
        id: 'ie_stew',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Traditional Irish Stew',
        pillTitle: 'Irish Stew',
        localName: 'Stobhach Gaelach',
        lat: 53.27,
        lon: -9.05,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Slow-simmered root vegetables, floury potatoes, onions, thyme, and tender pasture-raised lamb warm travelers after breezy coastal walks.',
        funFact: 'Historically cooked over glowing peat turf fires in a three-legged cast-iron bastible pot, the broth thickens naturally from the potatoes.'
      },
      {
        id: 'ie_soda_bread',
        category: 'cuisine',
        art: 'mint_tea_pour',
        title: 'Soda Bread & Irish Tea',
        pillTitle: 'Soda Bread & Tea',
        localName: 'Arán sóide',
        lat: 51.90,
        lon: -8.47,
        interaction: 'steam',
        story: 'Wholemeal flour, tangy buttermilk, and a pinch of baking soda rise into crusty golden loaves served with salted butter and a strong cup of tea.',
        funFact: 'Bakers score a deep cross on top of the loaf so heat reaches the center evenly — and, folklore says, to bless the house.'
      },
      {
        id: 'ie_harp',
        category: 'music',
        art: 'celtic_harp',
        title: 'Celtic Irish Harp',
        localName: 'Cláirseach',
        lat: 53.34,
        lon: -6.26,
        interaction: 'music',
        story: 'Plucked with gentle resonance for over a thousand years, the curved Irish harp is Ireland’s official national emblem — the only instrument on a nation’s seal.',
        funFact: 'The 14th-century Trinity College Harp on display in Dublin is carved from a single piece of willow wood.'
      },
      {
        id: 'ie_bodhran',
        category: 'music',
        art: 'bodhran_frame_drum',
        title: 'Bodhrán & Trad Sessions',
        pillTitle: 'Bodhrán & Trad',
        localName: 'Bodhrán & Seisiún',
        lat: 52.84,
        lon: -9.00,
        interaction: 'music',
        story: 'In County Clare villages like Doolin, musicians gather in lively circles where the handheld frame drum bodhrán drives reels and jigs alongside fiddles and tin whistles.',
        funFact: 'Players press their free hand against the back of the goatskin head to bend its pitch up and down in real time.'
      },
      {
        id: 'ie_aran_craft',
        category: 'festival',
        art: 'woven_rug',
        title: 'Aran Islands Woolcraft',
        pillTitle: 'Aran Woolcraft',
        localName: 'Geansaí Árann',
        lat: 53.12,
        lon: -9.71,
        interaction: 'confetti',
        story: 'On the limestone Aran Islands in Galway Bay, knitters perfected cable, honeycomb, and diamond stitches in warm unscoured sheep’s wool.',
        funFact: 'Natural lanolin oil in traditional Aran wool helps repel Atlantic sea spray while keeping islanders warm.'
      },
      {
        id: 'ie_yeats',
        category: 'figure',
        art: 'poet_writer',
        title: 'W. B. Yeats',
        localName: 'Sligo & Innisfree',
        lat: 54.27,
        lon: -8.48,
        interaction: 'glow',
        story: 'Inspired by County Sligo’s misty Benbulben mountain and Lough Gill, poet William Butler Yeats wove Irish folklore into Nobel Prize-winning verse.',
        funFact: 'Yeats co-founded Dublin’s Abbey Theatre in 1904, which remains Ireland’s national theater to this day.'
      },
      {
        id: 'ie_galway_hooker',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Galway Hooker Sailboat',
        pillTitle: 'Galway Hooker',
        localName: 'Húicéir na Gaillimhe',
        lat: 53.26,
        lon: -9.05,
        interaction: 'zoom',
        story: 'With black tarred hulls and deep rust-red sails, sturdy traditional Galway hookers have braved the choppy Atlantic swells of Connemara for two centuries.',
        funFact: 'Their reddish sails were historically treated with a mix of oak bark, linseed oil, and ochre to resist saltwater rot.'
      }
    ]
  },

  // =========================================================================
  // GERMANY (DE)
  // =========================================================================
  DE: {
    iso2: 'DE',
    tagline: 'Timber Towns, Forests & Symphonies',
    subtitle: 'From Wadden Sea tides and Berlin’s classical arches to Black Forest firs and Bavarian alpine castles.',
    palette: {
      land: '#C7D6A6',
      landShade: '#96B07B',
      sea: '#C0D7DD',
      seaDeep: '#A3C0CC',
      accent: '#C45343',
      secondary: '#DFAB48',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'North Sea', lat: 54.6, lon: 7.2, x: 0.24, y: 0.12, kind: 'sea', rotate: -8 },
      { text: 'Baltic Sea', lat: 54.7, lon: 12.2, x: 0.72, y: 0.12, kind: 'sea', rotate: 6 },
      { text: 'Rhine Valley', lat: 50.2, lon: 7.7, x: 0.24, y: 0.58, kind: 'river', rotate: -68 },
      { text: 'Bavarian Alps', lat: 47.65, lon: 11.4, x: 0.62, y: 0.89, kind: 'range', rotate: -6 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 47.42, lon: 10.98, scale: 1.15 },
      { kind: 'forest_cluster', lat: 48.20, lon: 8.20, scale: 1.1 },
      { kind: 'forest_cluster', lat: 51.75, lon: 10.60, scale: 0.95 },
      { kind: 'forest_cluster', lat: 49.00, lon: 13.35, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'shinkansen_train',
        label: 'ICE Berlin–Frankfurt–Munich Corridor',
        points: [[0.69, 0.32], [0.36, 0.58], [0.60, 0.82]],
        speed: 0.11,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Rhine River Castle Cruise',
        points: [[0.25, 0.44], [0.30, 0.56], [0.27, 0.72]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.05,
      propTypes: ['pine_tree', 'oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'shinkansen_train',
      nightLanternColor: 0xffb14e
    },
    vignettes: [
      {
        id: 'de_brandenburg',
        category: 'landmark',
        art: 'parthenon',
        title: 'Brandenburg Gate',
        localName: 'Brandenburger Tor',
        lat: 52.52,
        lon: 13.38,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Completed in 1791 with twelve Doric sandstone columns and a bronze four-horse chariot, Berlin’s neoclassical archway stands as a joyful symbol of unity.',
        funFact: 'Just east of the gate, Berlin’s Museum Island packs five world-renowned museums onto a single Spree River island.'
      },
      {
        id: 'de_neuschwanstein',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Neuschwanstein Castle',
        pillTitle: 'Neuschwanstein',
        localName: 'Schloss Neuschwanstein',
        lat: 47.56,
        lon: 10.75,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Rising above emerald alpine lakes and pine cliffs in Bavaria, this 19th-century fairytale palace was dreamed up as a tribute to medieval legend and music.',
        funFact: 'Despite looking medieval, the castle featured cutting-edge 1880s technology including central heating, running water, and an electric bell system.'
      },
      {
        id: 'de_cologne_dom',
        category: 'landmark',
        art: 'dome_cathedral',
        title: 'Cologne Cathedral',
        localName: 'Kölner Dom',
        lat: 50.94,
        lon: 6.96,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Twin lacy Gothic spires soar 157 meters beside the Rhine River in Cologne, glowing inside with centuries of jewel-toned stained glass.',
        funFact: 'Begun in 1248 and finally finished in 1880 using the original medieval parchment plans, it took 632 years to complete.'
      },
      {
        id: 'de_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Elbe Meadow White Stork',
        pillTitle: 'Elbe White Stork',
        localName: 'Weißstorch',
        lat: 52.96,
        lon: 11.86,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Each spring, white storks glide back from Africa to river-meadow villages along the Elbe, where rooftops wear towering woven nests.',
        funFact: 'The tiny Brandenburg village of Rühstädt welcomes more than 30 breeding stork pairs every year, earning it the nickname “Stork Village.”'
      },
      {
        id: 'de_black_forest',
        category: 'flora',
        art: 'waterfall_cliff',
        title: 'Black Forest & Triberg Falls',
        pillTitle: 'Black Forest',
        localName: 'Schwarzwald',
        lat: 48.13,
        lon: 8.23,
        interaction: 'petals',
        story: 'Dense canopies of silver fir and spruce shade cascading granite waterfalls, mossy trails, and woodcarvers’ workshops across southwest Germany.',
        funFact: 'The Black Forest is the birthplace of the hand-carved mechanical cuckoo clock, crafted there since the 1730s.'
      },
      {
        id: 'de_pretzel',
        category: 'cuisine',
        art: 'bavarian_pretzel',
        title: 'Bavarian Brezel & Bread',
        pillTitle: 'Bavarian Brezel',
        localName: 'Laugenbrezel & Brotkultur',
        lat: 48.14,
        lon: 11.58,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Twisted dough dipped in a baking-soda bath emerges from German bakeries with a glossy mahogany crust, coarse sea salt, and pillowy interior.',
        funFact: 'Germany boasts over 3,200 officially registered regional bread varieties — a craft recognized by UNESCO’s national heritage registry.'
      },
      {
        id: 'de_eintopf',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Hearty Eintopf & Dumplings',
        pillTitle: 'Eintopf & Knödel',
        localName: 'Eintopf & Klöße',
        lat: 49.45,
        lon: 11.08,
        interaction: 'steam',
        story: 'Autumn harvests of lentils, root vegetables, fresh herbs, and pillowy potato dumplings simmer in comforting one-pot regional stews.',
        funFact: 'In southern Germany, golden Spätzle egg noodles are pressed fresh into boiling water and tossed with melted mountain cheese.'
      },
      {
        id: 'de_mittenwald_violin',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Mittenwald Violin Craft',
        pillTitle: 'Mittenwald Violins',
        localName: 'Geigenbau in Mittenwald',
        lat: 47.44,
        lon: 11.26,
        interaction: 'music',
        story: 'In the painted alpine town of Mittenwald, families have hand-carved resonant violins and cellos from Karwendel mountain spruce for over 330 years.',
        funFact: 'Founder Matthias Klotz returned home from studying in Italy in 1685 and taught the whole village how to craft fine string instruments.'
      },
      {
        id: 'de_christkindlesmarkt',
        category: 'festival',
        art: 'lantern_parade_europe',
        title: 'Winter Lantern Markets',
        pillTitle: 'Lantern Markets',
        localName: 'Christkindlesmarkt Nürnberg',
        lat: 49.45,
        lon: 11.07,
        interaction: 'confetti',
        story: 'Red-and-white striped wooden stalls glow with warm lanterns, carved wooden ornaments, and spiced Lebkuchen gingerbread across Nuremberg’s main square.',
        funFact: 'Children across Germany also celebrate St. Martin’s Day in November by parading through town carrying handmade paper lanterns.'
      },
      {
        id: 'de_beethoven',
        category: 'figure',
        art: 'musician_figure',
        title: 'Ludwig van Beethoven',
        pillTitle: 'L. van Beethoven',
        localName: 'Bonn am Rhein',
        lat: 50.73,
        lon: 7.10,
        interaction: 'glow',
        story: 'Born in Bonn, composer Ludwig van Beethoven bridged the Classical and Romantic eras, pouring boundless courage and joy into his nine symphonies.',
        funFact: 'Even after losing his hearing completely, Beethoven composed his triumphant Ninth Symphony, including the “Ode to Joy.”'
      },
      {
        id: 'de_humboldt',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Alexander von Humboldt',
        pillTitle: 'A. von Humboldt',
        localName: 'Naturforscher, Berlin',
        lat: 52.52,
        lon: 13.39,
        interaction: 'glow',
        story: 'Prussian naturalist and explorer Alexander von Humboldt mapped how climate, mountains, plants, and oceans connect as one living web of nature.',
        funFact: 'More places, currents, and species on Earth — including the Humboldt Current and Humboldt penguin — are named after him than almost any scientist.'
      },
      {
        id: 'de_ice_train',
        category: 'transport',
        art: 'shinkansen_train',
        title: 'ICE High-Speed Rail',
        localName: 'Intercity-Express',
        lat: 50.11,
        lon: 8.68,
        interaction: 'zoom',
        story: 'White-and-crimson ICE electric trains weave together Germany’s historic cities, gliding past terraced Rhine vineyards and rolling Franconian hills.',
        funFact: 'Germany’s rail network spans over 33,000 kilometers, connecting even tiny alpine and coastal villages by timetable clockwork.'
      }
    ]
  },

  // =========================================================================
  // SWITZERLAND (CH)
  // =========================================================================
  CH: {
    iso2: 'CH',
    tagline: 'Glacier Peaks, Lakes & Clockwork',
    subtitle: 'Snow-crowned horns, turquoise glacial valleys, wooden chalets, and panoramic red trains climb through the heart of the Alps.',
    palette: {
      land: '#C7D8B2',
      landShade: '#97AE94',
      sea: '#C5DDE4',
      seaDeep: '#A6C7D6',
      accent: '#C94842',
      secondary: '#5280A4',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'snow',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Lake Geneva', lat: 46.5, lon: 6.65, x: 0.19, y: 0.72, kind: 'region', rotate: -18 },
      { text: 'Lake Constance', lat: 47.52, lon: 9.25, x: 0.74, y: 0.16, kind: 'region', rotate: 16 },
      { text: 'Bernese Alps', lat: 46.55, lon: 7.95, x: 0.44, y: 0.62, kind: 'range', rotate: -10 },
      { text: 'Pennine Alps', lat: 46.1, lon: 7.65, x: 0.36, y: 0.85, kind: 'range', rotate: -8 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 46.02, lon: 7.75, scale: 1.25 },
      { kind: 'mountain_chain', lat: 46.55, lon: 7.98, scale: 1.2 },
      { kind: 'mountain_chain', lat: 46.45, lon: 9.88, scale: 1.1 },
      { kind: 'forest_cluster', lat: 47.15, lon: 7.20, scale: 0.9 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Glacier Express Zermatt–St. Moritz',
        points: [[0.38, 0.84], [0.58, 0.62], [0.80, 0.66]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Lake Geneva Belle Époque Steamer',
        points: [[0.10, 0.78], [0.18, 0.68], [0.26, 0.71]],
        speed: 0.05,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.35,
      propTypes: ['snow_peak', 'pine_tree', 'chalet_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffba5c
    },
    vignettes: [
      {
        id: 'ch_matterhorn',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'The Matterhorn',
        localName: 'Cervin / Monte Cervino',
        lat: 45.98,
        lon: 7.66,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Rising like a sculpted 4,478-meter stone pyramid above car-free Zermatt, the Matterhorn catches the first rosy alpenglow at dawn.',
        funFact: 'Zermatt has banned regular combustion cars since 1961; visitors arrive by electric mountain train or horse-drawn carriage.'
      },
      {
        id: 'ch_lauterbrunnen',
        category: 'landmark',
        art: 'waterfall_cliff',
        title: 'Lauterbrunnen & Jungfrau',
        pillTitle: 'Lauterbrunnen',
        localName: 'Tal der 72 Wasserfälle',
        lat: 46.55,
        lon: 7.98,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Glacial U-shaped cliffs drop nearly a kilometer into Lauterbrunnen Valley, where 72 silver waterfalls tumble past wooden chalets.',
        funFact: 'Just above the valley flows the Aletsch Glacier — at 20 kilometers long, the largest river of ice in the Alps.'
      },
      {
        id: 'ch_chillon',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Château de Chillon',
        localName: 'Lac Léman, Montreux',
        lat: 46.41,
        lon: 6.93,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Built on a rocky islet at the eastern shore of Lake Geneva, this medieval lakeside fortress once guarded the alpine trade road to Italy.',
        funFact: 'Nearby Lavaux vineyard terraces have been tended on steep sunny slopes above Lake Geneva since the 11th century.'
      },
      {
        id: 'ch_ibex',
        category: 'wildlife',
        art: 'mountain_ibex',
        title: 'Alpine Ibex',
        localName: 'Alpensteinbock',
        lat: 46.66,
        lon: 10.20,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'With sweeping curved horns and rubbery split hooves, the sure-footed Alpine ibex scales nearly vertical granite ledges in the Swiss National Park.',
        funFact: 'After disappearing from Switzerland in the 1800s, careful reintroduction in 1911 restored more than 17,000 wild ibex to the Alps.'
      },
      {
        id: 'ch_eagle',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Alpine Golden Eagle',
        localName: 'Steinadler',
        lat: 46.48,
        lon: 9.84,
        interaction: 'hop',
        story: 'With a two-meter wingspan, golden eagles ride crisp mountain updrafts above Engadin valleys and sunlit alpine meadows.',
        funFact: 'Golden eagles mate for life and reuse massive cliffside eyrie nests across generations.'
      },
      {
        id: 'ch_fondue',
        category: 'cuisine',
        art: 'fondue_pot',
        title: 'Swiss Cheese Fondue',
        localName: 'Fondue moitié-moitié',
        lat: 46.58,
        lon: 7.08,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Melted alpine Gruyère and creamy Vacherin Fribourgeois bubble gently in an earthenware caquelon pot as friends dip crusty cubes of bread.',
        funFact: 'Alpine summer cows graze on over 100 species of wild mountain herbs and flowers, giving Swiss cheeses their floral richness.'
      },
      {
        id: 'ch_chocolate',
        category: 'cuisine',
        art: 'chocolate_bar',
        title: 'Swiss Alpine Chocolate',
        pillTitle: 'Swiss Chocolate',
        localName: 'Chocolat suisse',
        lat: 47.37,
        lon: 8.54,
        interaction: 'steam',
        story: 'Master chocolatiers in Zurich, Bern, and Broc perfected silky milk chocolate and smooth conching techniques still celebrated worldwide.',
        funFact: 'In 1879, Bernese chocolatier Rodolphe Lindt invented the conching machine, transforming gritty cocoa into melt-in-your-mouth velvet.'
      },
      {
        id: 'ch_schwyzeroergeli',
        category: 'music',
        art: 'accordion_bandoneon',
        title: 'Schwyzerörgeli Folk Accordion',
        pillTitle: 'Swiss Accordion',
        localName: 'Ländlermusik',
        lat: 47.02,
        lon: 8.65,
        interaction: 'music',
        story: 'Named after the historic town of Schwyz, this compact wooden button accordion leads cheerful Ländler waltzes in alpine villages.',
        funFact: 'Switzerland celebrates four official national languages — German, French, Italian, and Romansh — each with its own folk songs.'
      },
      {
        id: 'ch_basel_fasnacht',
        category: 'festival',
        art: 'lantern_parade_europe',
        title: 'Basel Fasnacht Lanterns',
        pillTitle: 'Basel Fasnacht',
        localName: 'Morgestraich, Basel',
        lat: 47.56,
        lon: 7.59,
        interaction: 'confetti',
        story: 'At 4 a.m. sharp on the Monday after Ash Wednesday, Basel switches off every streetlamp as glowing painted canvas lanterns and piccolos fill the old town.',
        funFact: 'Known as the “three most beautiful days,” Basel Fasnacht is inscribed on UNESCO’s Intangible Cultural Heritage list.'
      },
      {
        id: 'ch_einstein',
        category: 'figure',
        art: 'scientist_flask',
        title: 'Albert Einstein in Bern',
        pillTitle: 'Albert Einstein',
        localName: 'Einsteinhaus, Bern',
        lat: 46.95,
        lon: 7.45,
        interaction: 'glow',
        story: 'While working as a young patent clerk in Bern’s arcaded old town, Albert Einstein published his 1905 Miracle Year papers on relativity and light.',
        funFact: 'Watching Bern’s medieval Zytglogge clock tower and passing trams helped spark his famous thought experiments about time.'
      },
      {
        id: 'ch_spyri',
        category: 'figure',
        art: 'poet_writer',
        title: 'Johanna Spyri',
        localName: 'Author of Heidi',
        lat: 47.22,
        lon: 8.61,
        interaction: 'glow',
        story: 'Born near Lake Zurich, author Johanna Spyri captured the fresh air, goat bells, and friendship of the Swiss Alps in her beloved 1881 novel Heidi.',
        funFact: 'Translated into more than 50 languages, Heidi has inspired generations of young readers around the globe.'
      },
      {
        id: 'ch_glacier_express',
        category: 'transport',
        art: 'alpine_train',
        title: 'Glacier Express',
        localName: 'Landwasserviadukt',
        lat: 46.68,
        lon: 9.68,
        interaction: 'zoom',
        story: 'Affectionately nicknamed the world’s slowest express train, this crimson panoramic railway curves across the 65-meter stone arches of the Landwasser Viaduct.',
        funFact: 'Its 8-hour alpine journey crosses 291 bridges and passes through 91 tunnels between Zermatt and St. Moritz.'
      }
    ]
  },

  // =========================================================================
  // NETHERLANDS (NL)
  // =========================================================================
  NL: {
    iso2: 'NL',
    tagline: 'Windmills, Tulips & Canal Rings',
    subtitle: 'Carved from the North Sea with ingenuity, the Netherlands blooms with golden gables, tulip stripes, and sunlit waterways.',
    palette: {
      land: '#C9DBA6',
      landShade: '#96B57C',
      sea: '#BADCE2',
      seaDeep: '#99C2CF',
      accent: '#DE6E3F',
      secondary: '#4576A6',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'butterflies',
      birds: 'gulls',
      skyMood: 'warm_morning',
      clouds: 5
    },
    geographyLabels: [
      { text: 'North Sea', lat: 52.8, lon: 3.8, x: 0.22, y: 0.30, kind: 'sea', rotate: -26 },
      { text: 'Wadden Sea', lat: 53.35, lon: 5.4, x: 0.56, y: 0.14, kind: 'sea', rotate: -10 },
      { text: 'IJsselmeer', lat: 52.65, lon: 5.3, x: 0.54, y: 0.36, kind: 'region', rotate: 0 },
      { text: 'Rhine–Meuse Delta', lat: 51.85, lon: 4.8, x: 0.38, y: 0.72, kind: 'river', rotate: 6 }
    ],
    terrainFeatures: [
      { kind: 'sand_dunes', lat: 52.38, lon: 4.53, scale: 0.9 },
      { kind: 'sand_dunes', lat: 53.15, lon: 4.82, scale: 0.85 },
      { kind: 'forest_cluster', lat: 52.10, lon: 5.83, scale: 1.0 },
      { kind: 'forest_cluster', lat: 52.74, lon: 6.08, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'fishing_boat',
        label: 'Amsterdam–IJsselmeer–Wadden Sail',
        points: [[0.46, 0.48], [0.54, 0.34], [0.52, 0.18]],
        speed: 0.06,
        mode: 'sea'
      },
      {
        kind: 'yellow_tram',
        label: 'Randstad Rail Amsterdam–Delft–Rotterdam',
        points: [[0.45, 0.49], [0.37, 0.60], [0.40, 0.66]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.7,
      propTypes: ['oak_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffb854
    },
    vignettes: [
      {
        id: 'nl_amsterdam',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Amsterdam Canal Ring',
        pillTitle: 'Amsterdam Canals',
        localName: 'Grachtengordel',
        lat: 52.37,
        lon: 4.89,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Concentric 17th-century canals lined with narrow gabled brick merchant houses and arched bridges make Amsterdam a masterpiece of water-city planning.',
        funFact: 'Amsterdam has more than 1,200 bridges — and far more bicycles than human residents.'
      },
      {
        id: 'nl_kinderdijk',
        category: 'landmark',
        art: 'windmill_plaza',
        title: 'Windmills of Kinderdijk',
        pillTitle: 'Kinderdijk Mills',
        localName: 'Molens van Kinderdijk',
        lat: 51.88,
        lon: 4.64,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Nineteen historic brick and thatched windmills stand along grassy dikes near Rotterdam, turning North Sea breezes into steady water-pumping power.',
        funFact: 'Built around 1740, Kinderdijk’s windmills lifted rainwater out of low-lying polders so families could farm safely below sea level.'
      },
      {
        id: 'nl_delta_works',
        category: 'landmark',
        art: 'dam_lock',
        title: 'Delta Works Storm Barrier',
        pillTitle: 'Delta Works',
        localName: 'Oosterscheldekering',
        lat: 51.61,
        lon: 3.68,
        landmarkIndex: 3,
        interaction: 'sparkle',
        story: 'In Zeeland, colossal concrete piers and sliding steel gates stay open to let saltwater tides nourish marine life, closing only during fierce North Sea storms.',
        funFact: 'The Oosterscheldekering stretches 9 kilometers and is hailed as one of the Seven Wonders of the Modern World in civil engineering.'
      },
      {
        id: 'nl_stork',
        category: 'wildlife',
        art: 'stork',
        title: 'Polder White Storks',
        localName: 'Ooievaar',
        lat: 52.74,
        lon: 6.08,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Graceful white storks patrol the reed-fringed canals and lush meadows of Weerribben and Overijssel, clattering their beaks in springtime greetings.',
        funFact: 'The white stork has been the official emblem of The Hague since the 16th century.'
      },
      {
        id: 'nl_tulips',
        category: 'flora',
        art: 'tulip_field',
        title: 'Bollenstreek Tulip Fields',
        pillTitle: 'Tulip Fields',
        localName: 'Bloembollenstreek',
        lat: 52.27,
        lon: 4.55,
        landmarkIndex: 2,
        interaction: 'petals',
        story: 'Every April, sandy coastal fields between Haarlem and Leiden burst into vivid geometric stripes of scarlet, gold, rose, and violet tulips.',
        funFact: 'Tulips first arrived in the Netherlands in the 1590s from the Ottoman Empire via botanist Carolus Clusius in Leiden.'
      },
      {
        id: 'nl_porpoise',
        category: 'wildlife',
        art: 'whale',
        title: 'Wadden Sea Harbor Porpoise',
        pillTitle: 'Harbor Porpoise',
        localName: 'Bruinvis, Waddenzee',
        lat: 53.05,
        lon: 4.76,
        interaction: 'hop',
        story: 'Beyond the barrier islands of Texel and Terschelling, playful harbor porpoises and gray seals thrive in the nutrient-rich tidal flats of the Wadden Sea.',
        funFact: 'The Wadden Sea is the largest unbroken intertidal sand-and-mudflat ecosystem in the world.'
      },
      {
        id: 'nl_stroopwafel',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Gouda Stroopwafels',
        localName: 'Stroopwafel',
        lat: 52.01,
        lon: 4.71,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Two paper-thin crisp waffle cookies sandwich warm cinnamon-caramel syrup, best softened by resting one right atop a steaming mug of coffee or tea.',
        funFact: 'Invented in Gouda around 1810, early bakers crafted stroopwafels from leftover cookie crumbs bound with sweet syrup.'
      },
      {
        id: 'nl_cheese',
        category: 'cuisine',
        art: 'fondue_pot',
        title: 'Alkmaar & Gouda Cheese',
        pillTitle: 'Gouda Cheese',
        localName: 'Kaasmarkt Alkmaar',
        lat: 52.63,
        lon: 4.75,
        interaction: 'steam',
        story: 'On sunny Friday mornings in Alkmaar, white-clad guild carriers trot across the square balancing wooden cradles stacked high with golden cheese wheels.',
        funFact: 'Alkmaar’s historic cheese-weighing guild has been testing and trading Dutch farmhouse cheeses since 1593.'
      },
      {
        id: 'nl_carillon',
        category: 'music',
        art: 'bell_carillon',
        title: 'Utrecht Dom Tower Carillon',
        pillTitle: 'Utrecht Carillon',
        localName: 'Beiaard van Utrecht',
        lat: 52.09,
        lon: 5.12,
        interaction: 'music',
        story: 'High inside Utrecht’s 112-meter Dom Tower, fifty bronze bells ring shimmering melodies across the rooftops, played live on wooden batons and pedals.',
        funFact: 'The 17th-century Hemony brothers perfected the tuning of Dutch bronze carillons, turning city bell towers into open-air concert halls.'
      },
      {
        id: 'nl_delftware',
        category: 'festival',
        art: 'pottery_amphora',
        title: 'Delft Blue Pottery',
        localName: 'Delfts Blauw',
        lat: 52.01,
        lon: 4.36,
        interaction: 'confetti',
        story: 'Inspired by Ming Chinese porcelain brought by Dutch ships, 17th-century Delft artisans hand-painted cobalt windmills, florals, and tulip vases on white tin glaze.',
        funFact: 'Royal Delft, founded in 1653, still hand-paints every piece with mineral cobalt oxide that only turns deep blue inside the kiln.'
      },
      {
        id: 'nl_vangogh',
        category: 'figure',
        art: 'artist_painter',
        title: 'Vincent van Gogh',
        localName: 'Zundert, Brabant',
        lat: 51.47,
        lon: 4.66,
        interaction: 'glow',
        story: 'Born in the Brabant village of Zundert, painter Vincent van Gogh transformed ordinary sunflowers, starry skies, and country fields into luminous swirling brushwork.',
        funFact: 'Although his painting career lasted barely a decade, he created more than 850 paintings and over 1,100 drawings and sketches.'
      },
      {
        id: 'nl_canal_boat',
        category: 'transport',
        art: 'fishing_boat',
        title: 'Electric Canal Boat',
        localName: 'Grachtenboot',
        lat: 52.36,
        lon: 4.90,
        interaction: 'zoom',
        story: 'Quiet whisper-boats glide beneath flower-draped brick bridges in Amsterdam, Utrecht, and car-free Giethoorn, where mail is still delivered by water.',
        funFact: 'Over 26% of the Netherlands sits below sea level, protected by more than 17,000 kilometers of dikes and dunes.'
      }
    ]
  },

  // =========================================================================
  // BELGIUM (BE)
  // =========================================================================
  BE: {
    iso2: 'BE',
    tagline: 'Guildhalls, Bells & Comic Art',
    subtitle: 'Golden guild squares in Flanders, misty Ardennes beech woods, master cartographers, and crisp waffles await in Belgium.',
    palette: {
      land: '#CED8A8',
      landShade: '#9FB47F',
      sea: '#BDD8DE',
      seaDeep: '#9FBEC9',
      accent: '#C95443',
      secondary: '#DFAD48',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'autumn_leaves',
      birds: 'swallows',
      skyMood: 'warm_morning',
      clouds: 4
    },
    geographyLabels: [
      { text: 'North Sea', lat: 51.5, lon: 2.5, x: 0.18, y: 0.24, kind: 'sea', rotate: -26 },
      { text: 'Flanders Plains', lat: 51.05, lon: 3.7, x: 0.34, y: 0.34, kind: 'region', rotate: 0 },
      { text: 'Meuse River', lat: 50.45, lon: 4.9, x: 0.62, y: 0.62, kind: 'river', rotate: -24 },
      { text: 'Ardennes Forest', lat: 50.1, lon: 5.5, x: 0.72, y: 0.78, kind: 'range', rotate: -14 }
    ],
    terrainFeatures: [
      { kind: 'forest_cluster', lat: 50.15, lon: 5.55, scale: 1.1 },
      { kind: 'forest_cluster', lat: 50.77, lon: 4.44, scale: 0.9 },
      { kind: 'mountain_chain', lat: 50.50, lon: 6.09, scale: 0.85 },
      { kind: 'sand_dunes', lat: 51.23, lon: 2.91, scale: 0.85 }
    ],
    livingRoutes: [
      {
        kind: 'yellow_tram',
        label: 'Belgian Coastal Tram (Kusttram)',
        points: [[0.14, 0.36], [0.20, 0.30], [0.27, 0.24]],
        speed: 0.08,
        mode: 'rail'
      },
      {
        kind: 'steam_train',
        label: 'Bruges–Ghent–Brussels–Liège Line',
        points: [[0.28, 0.32], [0.40, 0.37], [0.54, 0.45], [0.78, 0.50]],
        speed: 0.09,
        mode: 'rail'
      }
    ],
    tabletop3d: {
      elevationScale: 0.9,
      propTypes: ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'yellow_tram',
      nightLanternColor: 0xffba54
    },
    vignettes: [
      {
        id: 'be_grand_place',
        category: 'landmark',
        art: 'colonial_plaza',
        title: 'Grand-Place of Brussels',
        pillTitle: 'Grand-Place',
        localName: 'Grote Markt, Brussel',
        lat: 50.85,
        lon: 4.35,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Gilded Baroque guildhalls and the lacy Gothic Town Hall surround Brussels’ cobbled central square, glowing like a jewel box at dusk.',
        funFact: 'Every second August, volunteers weave a giant Flower Carpet of half a million fresh begonias across the square.'
      },
      {
        id: 'be_bruges',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Belfry & Canals of Bruges',
        pillTitle: 'Bruges Canals',
        localName: 'Belfort van Brugge',
        lat: 51.21,
        lon: 3.22,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Swans glide past stepped-gable brick houses and weeping willows beneath Bruges’ 83-meter medieval bell tower.',
        funFact: 'Bruges’ historic center remained so intact from the 14th century that its entire medieval street plan is a UNESCO World Heritage site.'
      },
      {
        id: 'be_ghent',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Gravensteen & Graslei',
        pillTitle: 'Gravensteen',
        localName: 'Gent',
        lat: 51.06,
        lon: 3.72,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Moated stone towers of the 1180 Castle of the Counts stand right in the heart of lively Ghent, steps from the medieval river quays of Graslei.',
        funFact: 'Ghent’s Saint Bavo’s Cathedral houses the 1432 Ghent Altarpiece by the Van Eyck brothers, a landmark of early oil painting.'
      },
      {
        id: 'be_fox',
        category: 'wildlife',
        art: 'red_fox',
        title: 'Ardennes Red Fox',
        localName: 'Renard roux des Ardennes',
        lat: 50.15,
        lon: 5.55,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Russet-coated red foxes slip quietly through the ferny valleys, limestone caves, and winding rivers of southern Belgium’s Ardennes.',
        funFact: 'The Ardennes highlands also shelter wild boar, European beavers, and rare black storks nesting in quiet woodland streams.'
      },
      {
        id: 'be_sonian',
        category: 'flora',
        art: 'forest_reserve',
        title: 'Sonian Beech Forest',
        localName: 'Forêt de Soignes / Zoniënwoud',
        lat: 50.77,
        lon: 4.44,
        interaction: 'petals',
        story: 'Towering cathedral-like beech trees turn luminous copper and gold every autumn on the leafy southern edge of Brussels.',
        funFact: 'Parts of the Sonian Forest are UNESCO-listed ancient beech reserves where some trees are over 200 years old.'
      },
      {
        id: 'be_waffles',
        category: 'cuisine',
        art: 'croissant_cafe',
        title: 'Brussels & Liège Waffles',
        pillTitle: 'Belgian Waffles',
        localName: 'Gaufres de Bruxelles & Liège',
        lat: 50.63,
        lon: 5.57,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Light, crisp rectangular Brussels waffles and chewy pearl-sugar Liège waffles scent cobbled streets alongside artisan pralines.',
        funFact: 'Belgian chocolatier Jean Neuhaus invented the filled chocolate praline in Brussels in 1912 — and his wife Louise invented the ballotin gift box.'
      },
      {
        id: 'be_moules',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Moules-Frites',
        localName: 'Mosselen met frieten',
        lat: 51.23,
        lon: 2.92,
        interaction: 'steam',
        story: 'Steaming black pots of North Sea mussels simmered with celery, shallots, and herbs are paired with crisp twice-cooked golden fries.',
        funFact: 'Traditional Belgian friteries fry Bintje potatoes twice — first gently to cook inside, then hot for an irresistible crunch.'
      },
      {
        id: 'be_carillon',
        category: 'music',
        art: 'bell_carillon',
        title: 'Flanders Carillon Bells',
        pillTitle: 'Flanders Carillon',
        localName: 'Beiaardcultuur, Mechelen',
        lat: 51.03,
        lon: 4.48,
        interaction: 'music',
        story: 'From Bruges to Mechelen, civic belfries ring out polyphonic bronze bell concerts that have united townspeople for five hundred years.',
        funFact: 'Mechelen is home to the Royal Carillon School, founded in 1922 as the world’s first international academy for bell musicians.'
      },
      {
        id: 'be_binche',
        category: 'festival',
        art: 'carnival_mask',
        title: 'Carnival of Binche',
        localName: 'Les Gilles de Binche',
        lat: 50.41,
        lon: 4.17,
        interaction: 'confetti',
        story: 'Every Shrove Tuesday in Wallonia, costumed Gilles wearing towering ostrich-plume hats dance to drums and toss blood oranges to cheering crowds for good luck.',
        funFact: 'Dating back to the 14th century, the Carnival of Binche was one of the first festivals proclaimed UNESCO Intangible Cultural Heritage.'
      },
      {
        id: 'be_magritte',
        category: 'figure',
        art: 'artist_painter',
        title: 'René Magritte',
        localName: 'Surréalisme belge',
        lat: 50.88,
        lon: 4.32,
        interaction: 'glow',
        story: 'Working neatly in his Brussels living room, surrealist painter René Magritte turned bowler hats, clouds, apples, and sunlit skies into witty visual riddles.',
        funFact: 'Belgium is also a world capital of comic-strip art (bande dessinée), celebrated on dozens of giant colorful murals across Brussels.'
      },
      {
        id: 'be_mercator',
        category: 'figure',
        art: 'explorer_compass',
        title: 'Gerardus Mercator',
        localName: 'Rupelmonde, Flanders',
        lat: 51.13,
        lon: 4.29,
        interaction: 'glow',
        story: 'Flemish cartographer Gerardus Mercator created the 1569 navigation map projection that let sailors chart straight compass courses across open oceans.',
        funFact: 'Mercator was also the very first mapmaker to title a bound book of world maps an “Atlas.”'
      },
      {
        id: 'be_kusttram',
        category: 'transport',
        art: 'yellow_tram',
        title: 'Belgian Coastal Tram',
        pillTitle: 'Coastal Tram',
        localName: 'De Kusttram',
        lat: 51.22,
        lon: 2.91,
        interaction: 'zoom',
        story: 'Gliding right beside sandy dunes and seaside promenades, the cheerful yellow Kusttram links every single coastal town along Belgium’s North Sea shore.',
        funFact: 'Stretching 67 kilometers with 67 stops from Knokke to De Panne, it is the longest single tram line in the world.'
      }
    ]
  },

  // =========================================================================
  // AUSTRIA (AT)
  // =========================================================================
  AT: {
    iso2: 'AT',
    tagline: 'Alpine Symphonies & Imperial Gold',
    subtitle: 'Where the blue Danube meets snow-bright Tyrolean summits, Austria rings with violins, coffeehouse warmth, and lakeside charm.',
    palette: {
      land: '#C7D6A8',
      landShade: '#96AE84',
      sea: '#C2DCE2',
      seaDeep: '#A3C4D1',
      accent: '#C44D46',
      secondary: '#DFB04B',
      ink: '#4E3829'
    },
    atmosphere: {
      particle: 'snow',
      birds: 'eagles',
      skyMood: 'alpine_crisp',
      clouds: 4
    },
    geographyLabels: [
      { text: 'Danube River', lat: 48.35, lon: 15.6, x: 0.74, y: 0.30, kind: 'river', rotate: 10 },
      { text: 'Hohe Tauern Alps', lat: 47.15, lon: 12.85, x: 0.44, y: 0.68, kind: 'range', rotate: -8 },
      { text: 'Tyrolean Alps', lat: 47.2, lon: 11.1, x: 0.22, y: 0.62, kind: 'range', rotate: -10 },
      { text: 'Salzkammergut Lakes', lat: 47.75, lon: 13.6, x: 0.56, y: 0.46, kind: 'region', rotate: -4 }
    ],
    terrainFeatures: [
      { kind: 'mountain_chain', lat: 47.07, lon: 12.69, scale: 1.25 },
      { kind: 'mountain_chain', lat: 47.20, lon: 10.90, scale: 1.15 },
      { kind: 'mountain_chain', lat: 47.48, lon: 13.61, scale: 1.1 },
      { kind: 'forest_cluster', lat: 48.20, lon: 15.80, scale: 0.95 }
    ],
    livingRoutes: [
      {
        kind: 'alpine_train',
        label: 'Semmering & Alpine Rail Vienna–Innsbruck',
        points: [[0.84, 0.34], [0.60, 0.46], [0.24, 0.60]],
        speed: 0.09,
        mode: 'rail'
      },
      {
        kind: 'fishing_boat',
        label: 'Wachau Danube River Steamer',
        points: [[0.64, 0.28], [0.74, 0.31], [0.84, 0.33]],
        speed: 0.06,
        mode: 'sea'
      }
    ],
    tabletop3d: {
      elevationScale: 1.3,
      propTypes: ['snow_peak', 'pine_tree', 'chalet_mini', 'lantern_post'],
      coastCraft: 'fishing_boat',
      landCraft: 'alpine_train',
      nightLanternColor: 0xffbc58
    },
    vignettes: [
      {
        id: 'at_schonbrunn',
        category: 'landmark',
        art: 'castle_keep',
        title: 'Schönbrunn Palace',
        localName: 'Schloss Schönbrunn, Wien',
        lat: 48.18,
        lon: 16.31,
        landmarkIndex: 0,
        photoHint: 'hero',
        interaction: 'sparkle',
        story: 'Painted in warm “Maria Theresa yellow,” Vienna’s Baroque summer palace opens onto manicured labyrinth gardens, fountains, and the hilltop Gloriette.',
        funFact: 'Schönbrunn’s Tiergarten, opened in 1752, is the oldest continuously operating zoological garden in the world.'
      },
      {
        id: 'at_hallstatt',
        category: 'landmark',
        art: 'kilimanjaro_peak',
        title: 'Hallstatt & Dachstein',
        pillTitle: 'Hallstatt',
        localName: 'Salzkammergut',
        lat: 47.56,
        lon: 13.65,
        landmarkIndex: 1,
        interaction: 'sparkle',
        story: 'Pastel timber houses hug the steep edge of glassy Lake Hallstatt beneath the limestone glaciers of the Dachstein massif.',
        funFact: 'People have mined rock salt inside the mountains above Hallstatt for over 7,000 years — the world’s oldest known salt mine.'
      },
      {
        id: 'at_hohensalzburg',
        category: 'landmark',
        art: 'neuschwanstein',
        title: 'Hohensalzburg Fortress',
        pillTitle: 'Hohensalzburg',
        localName: 'Festung Hohensalzburg',
        lat: 47.79,
        lon: 13.05,
        landmarkIndex: 2,
        interaction: 'sparkle',
        story: 'Begun in 1077 atop Festungsberg hill, this gleaming white fortress watches over Salzburg’s baroque church domes and the turquoise Salzach River.',
        funFact: 'Hohensalzburg is one of the largest fully preserved medieval castles in Central Europe and was never conquered by force.'
      },
      {
        id: 'at_ibex',
        category: 'wildlife',
        art: 'mountain_ibex',
        title: 'Hohe Tauern Alpine Ibex',
        pillTitle: 'Alpine Ibex',
        localName: 'Alpensteinbock',
        lat: 47.07,
        lon: 12.84,
        photoHint: 'wildlife',
        interaction: 'hop',
        story: 'Near Austria’s highest peak, the Grossglockner, bearded Alpine ibex and whistling marmots inhabit sunlit rocky ridges above the timberline.',
        funFact: 'Hohe Tauern is Central Europe’s largest national park, protecting more than 300 glacial peaks and over 10,000 animal species.'
      },
      {
        id: 'at_eagle',
        category: 'wildlife',
        art: 'raptor_hawk',
        title: 'Tyrolean Golden Eagle',
        pillTitle: 'Golden Eagle',
        localName: 'Steinadler, Tirol',
        lat: 47.26,
        lon: 11.40,
        interaction: 'hop',
        story: 'Soaring high above Tyrol’s flower-strewn meadows and snowfields, the golden eagle is a revered emblem of Austria’s alpine wilderness.',
        funFact: 'A golden eagle’s keen eyesight can spot a tiny mountain marmot from more than two kilometers away.'
      },
      {
        id: 'at_strudel',
        category: 'cuisine',
        art: 'coffee_cup',
        title: 'Apfelstrudel & Coffeehouse',
        pillTitle: 'Apfelstrudel',
        localName: 'Wiener Kaffeehaus',
        lat: 48.21,
        lon: 16.37,
        photoHint: 'cuisine',
        interaction: 'steam',
        story: 'Pastry dough stretched so thin you can read a newspaper through it wraps spiced apples and raisins, served beside a silver tray of Melange coffee.',
        funFact: 'Viennese Coffeehouse Culture — where guests linger for hours over newspapers, pastries, and conversation — is UNESCO Intangible Cultural Heritage.'
      },
      {
        id: 'at_knodel',
        category: 'cuisine',
        art: 'feast_bowl',
        title: 'Tiroler Knödel & Broth',
        pillTitle: 'Tiroler Knödel',
        localName: 'Kaspressknödelsuppe',
        lat: 47.27,
        lon: 11.39,
        interaction: 'steam',
        story: 'In cozy alpine mountain huts, savory mountain-cheese dumplings float in steaming golden herb broth to warm hikers after crisp summit trails.',
        funFact: 'Austrian kitchens also celebrate sweet apricot Marillenknödel harvested every July from the sunny Wachau Danube orchards.'
      },
      {
        id: 'at_violin',
        category: 'music',
        art: 'violin_fiddle',
        title: 'Vienna Philharmonic Strings',
        pillTitle: 'Vienna Strings',
        localName: 'Wiener Musikverein',
        lat: 48.20,
        lon: 16.37,
        interaction: 'music',
        story: 'Inside Vienna’s gilded Musikverein Golden Hall, resonant strings and Viennese horns perform waltzes and symphonies heard worldwide.',
        funFact: 'Every January 1st, the Vienna Philharmonic’s New Year’s Concert is broadcast live to more than 90 countries.'
      },
      {
        id: 'at_ball',
        category: 'festival',
        art: 'waltz_music',
        title: 'Vienna Waltz & Ball Season',
        pillTitle: 'Vienna Waltz',
        localName: 'Wiener Ballsaison',
        lat: 48.20,
        lon: 16.36,
        interaction: 'confetti',
        story: 'Each winter, more than 400 festive balls light up Vienna’s palaces and concert halls with three-quarter-time Strauss waltzes and joyful midnight quadrilles.',
        funFact: 'Every guild from bakers and coffeehouse owners to scientists hosts its own lively winter ball in Vienna.'
      },
      {
        id: 'at_mozart',
        category: 'figure',
        art: 'musician_figure',
        title: 'Wolfgang Amadeus Mozart',
        pillTitle: 'W. A. Mozart',
        localName: 'Getreidegasse, Salzburg',
        lat: 47.80,
        lon: 13.04,
        interaction: 'glow',
        story: 'Born in a sunlit yellow house in Salzburg in 1756, musical prodigy Mozart composed over 600 radiant operas, concertos, and symphonies.',
        funFact: 'Mozart began composing tiny minuets at age five and performed across Europe’s courts before turning ten.'
      },
      {
        id: 'at_klimt',
        category: 'figure',
        art: 'artist_painter',
        title: 'Gustav Klimt',
        localName: 'Wiener Secession',
        lat: 48.19,
        lon: 16.38,
        interaction: 'glow',
        story: 'Leader of the Vienna Secession movement, painter Gustav Klimt adorned shimmering portraits and lakeside landscapes with real gold leaf and mosaic patterns.',
        funFact: 'His luminous masterpiece The Kiss hangs in Vienna’s Belvedere Palace, surrounded by Baroque gardens.'
      },
      {
        id: 'at_semmering',
        category: 'transport',
        art: 'alpine_train',
        title: 'Semmering Mountain Railway',
        pillTitle: 'Semmering Railway',
        localName: 'Semmeringbahn',
        lat: 47.64,
        lon: 15.83,
        interaction: 'zoom',
        story: 'Completed in 1854 by engineer Carl von Ghega, this pioneering alpine railway climbs through pine gorges over sixteen soaring stone viaducts.',
        funFact: 'The Semmeringbahn was the world’s first true standard-gauge mountain railway and the first railway ever named a UNESCO World Heritage site.'
      }
    ]
  }
};

// Bespoke Mizieliński *Maps* Miniature SVG Artworks — Specialized Species, Music, Engineering & Landmarks
// Zero-contradiction artworks for Great Highland Bagpipes, Pacific Slit Drums, Manumea Dove/Pigeon,
// Welwitschia, Red-Wall Canyon Gorges, Water Locks/Dams, Cable Cars, Marathon Runner, King Protea,
// Scarlet Ibis, Fruit/Vine/Spice Orchards, Equatorial Rainforest Canopy, Whale Shark, Dugong & Wooden Wharf.

const S = (ink, w = 1.9) => `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const GROUND = (r = 22, y = 55) => `<ellipse cx="32" cy="${y}" rx="${r}" ry="4.2" fill="rgba(78,56,41,0.14)"/>`;

export const CUSTOM_BUILDERS = {
  bagpipes: ({ ink, accent, secondary }) => `
    ${GROUND(21, 56)}
    <path d="M22 28 L17 9 M27 25 L26 7 M33 25 L36 10" stroke="#5B3D26" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M16 12 H19 M25 10 H28 M34.5 13 H37.5" stroke="${secondary || '#E0B24C'}" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="30" cy="39" rx="14" ry="11" fill="${accent || '#B64234'}" ${S(ink, 1.9)}/>
    <path d="M20 35 H40 M18 41 H42 M26 29 V49 M34 29 V49" stroke="#2D5A47" stroke-width="1.6" opacity="0.8"/>
    <path d="M41 37 L53 45 M39 33 L49 27" stroke="#5B3D26" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="53.5" cy="45.5" r="2.2" fill="${secondary || '#E0B24C'}" ${S(ink, 1.3)}/>
  `,
  slit_drum: ({ ink, secondary }) => `
    ${GROUND(24, 56)}
    <path d="M12 40 Q12 27 22 27 H42 Q52 27 52 40 Q52 50 42 50 H22 Q12 50 12 40 Z" fill="#9A6238" ${S(ink, 1.9)}/>
    <path d="M18 33 H46 Q48 35.5 46 38 H18 Q16 35.5 18 33 Z" fill="#3E2516" ${S(ink, 1.4)}/>
    <path d="M16 44 Q24 41 32 44 Q40 47 48 44" fill="none" stroke="${secondary || '#DFB15B'}" stroke-width="1.5" opacity="0.75"/>
    <path d="M18 16 L28 31 M46 16 L36 31" stroke="#6E4627" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="28.5" cy="31.5" r="2.5" fill="#C98A54" ${S(ink, 1.3)}/>
    <circle cx="35.5" cy="31.5" r="2.5" fill="#C98A54" ${S(ink, 1.3)}/>
  `,
  dove_pigeon: ({ ink, accent }) => `
    ${GROUND(20, 56)}
    <path d="M14 48 Q32 45 50 48" fill="none" stroke="#7A5638" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M16 39 L10 44 L19 44 Z" fill="#6F7F7A" ${S(ink, 1.5)}/>
    <ellipse cx="30" cy="36" rx="13" ry="9.5" transform="rotate(-10 30 36)" fill="${accent || '#A56356'}" ${S(ink, 1.8)}/>
    <path d="M22 33 Q31 39 39 32" fill="none" stroke="#5E7B73" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="42" cy="24" r="6.2" fill="#5D7D75" ${S(ink, 1.8)}/>
    <path d="M47 23 L54 25 L47 26.8 Z" fill="#DFAA48" ${S(ink, 1.4)}/>
    <circle cx="44" cy="23.2" r="1.15" fill="${ink}"/>
    <path d="M29 44 V48 M35 44 V48" stroke="#C86D52" stroke-width="1.9" stroke-linecap="round"/>
  `,
  welwitschia: ({ ink, secondary }) => `
    ${GROUND(25, 56)}
    <ellipse cx="32" cy="48" rx="22" ry="6" fill="#D9A875" opacity="0.55"/>
    <path d="M29 44 Q18 39 10 46 Q16 52 26 48" fill="#5E8547" ${S(ink, 1.7)}/>
    <path d="M35 44 Q46 39 54 46 Q48 52 38 48" fill="#6A9351" ${S(ink, 1.7)}/>
    <path d="M28 42 Q15 30 9 36 Q14 43 27 45" fill="#779F5B" ${S(ink, 1.7)}/>
    <path d="M36 42 Q49 30 55 36 Q50 43 37 45" fill="#779F5B" ${S(ink, 1.7)}/>
    <path d="M26 47 L28 37 Q32 34 36 37 L38 47 Z" fill="#7D583A" ${S(ink, 1.8)}/>
    <circle cx="29" cy="35" r="2.2" fill="${secondary || '#C96A42'}" ${S(ink, 1.2)}/>
    <circle cx="35" cy="35" r="2.2" fill="${secondary || '#C96A42'}" ${S(ink, 1.2)}/>
  `,
  canyon_gorge: ({ ink }) => `
    ${GROUND(25, 56)}
    <path d="M8 52 L10 22 L22 22 L26 36 L30 52 Z" fill="#C96B46" ${S(ink, 1.8)}/>
    <path d="M56 52 L54 20 L42 20 L38 36 L34 52 Z" fill="#B95A3A" ${S(ink, 1.8)}/>
    <path d="M10 30 H23 M10 38 H25 M41 28 H54 M39 37 H54" stroke="#E8AE78" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M24 52 Q31 44 33 38 Q35 44 40 52 Z" fill="#5B9DB3" ${S(ink, 1.5)}/>
    <path d="M29 48 Q32 45 35 48" fill="none" stroke="#E9F4F7" stroke-width="1.3" stroke-linecap="round"/>
  `,
  dam_lock: ({ ink, secondary }) => `
    ${GROUND(25, 56)}
    <path d="M8 44 Q20 40 32 44 Q44 48 56 44 V53 H8 Z" fill="#5D9CB0" ${S(ink, 1.6)}/>
    <rect x="10" y="23" width="44" height="19" rx="2" fill="#D4CFC4" ${S(ink, 1.8)}/>
    <path d="M18 23 V42 M32 23 V42 M46 23 V42" ${S(ink, 1.8)}/>
    <rect x="21" y="29" width="8" height="13" fill="#6AA8BC" ${S(ink, 1.3)}/>
    <rect x="35" y="29" width="8" height="13" fill="#6AA8BC" ${S(ink, 1.3)}/>
    <path d="M25 36 V44 M39 36 V44" stroke="#F4F9FB" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="19" width="40" height="4.5" rx="1.5" fill="${secondary || '#C98A4E'}" ${S(ink, 1.5)}/>
  `,
  cable_car: ({ ink, accent, secondary }) => `
    ${GROUND(21, 56)}
    <line x1="7" y1="18" x2="57" y2="11" stroke="${ink}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M32 14.5 V25 M27 15.2 L32 21 L37 13.8" fill="none" ${S(ink, 1.6)}/>
    <rect x="18" y="25" width="28" height="22" rx="6" fill="${accent || '#D25C43'}" ${S(ink, 1.9)}/>
    <rect x="22" y="29" width="8.5" height="9" rx="2" fill="#DCEEF4" ${S(ink, 1.4)}/>
    <rect x="33.5" y="29" width="8.5" height="9" rx="2" fill="#DCEEF4" ${S(ink, 1.4)}/>
    <line x1="19" y1="42" x2="45" y2="42" stroke="${secondary || '#F2C14E'}" stroke-width="2.2"/>
  `,
  runner_athlete: ({ ink, accent, secondary }) => `
    ${GROUND(21, 56)}
    <circle cx="35" cy="16" r="5" fill="#9D6844" ${S(ink, 1.7)}/>
    <path d="M33 21 L28 34 L36 35 L38 22 Z" fill="${accent || '#2F8B57'}" ${S(ink, 1.8)}/>
    <path d="M30 24 L20 28 M37 24 L46 21" ${S(ink, 2.2)}/>
    <path d="M29 34 L21 44 L15 43 M35 35 L42 45 L49 48" fill="none" ${S(ink, 2.4)}/>
    <path d="M12 52 Q24 50 38 52 Q48 53 54 51" fill="none" stroke="${secondary || '#DFB14F'}" stroke-width="1.8" stroke-dasharray="4 3"/>
  `,
  protea_flower: ({ ink, accent, secondary }) => `
    ${GROUND(19, 56)}
    <path d="M32 42 V54" stroke="#4D7845" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M32 48 Q23 45 20 40 M32 48 Q41 45 44 40" fill="none" stroke="#5A8B4E" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M18 39 L13 24 L24 30 L26 16 L32 25 L38 16 L40 30 L51 24 L46 39 Z" fill="${accent || '#D86A7A'}" ${S(ink, 1.8)}/>
    <path d="M23 39 Q23 22 32 20 Q41 22 41 39 Z" fill="#F8E8D8" ${S(ink, 1.6)}/>
    <path d="M26 39 Q32 27 38 39 Z" fill="${secondary || '#E8B654'}"/>
    <ellipse cx="32" cy="40" rx="12" ry="4" fill="#5D844B" ${S(ink, 1.6)}/>
  `,
  scarlet_ibis: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M29 41 V53 M35 41 V53" stroke="#9C4D3B" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="29" cy="34" rx="12" ry="7.8" transform="rotate(-10 29 34)" fill="#D9412E" ${S(ink, 1.8)}/>
    <path d="M37 31 Q41 24 41 19" fill="none" stroke="#D9412E" stroke-width="4.8" stroke-linecap="round"/>
    <path d="M37 31 Q41 24 41 19" fill="none" ${S(ink, 1.6)}/>
    <circle cx="42" cy="18" r="4.5" fill="#E34A36" ${S(ink, 1.7)}/>
    <path d="M46 18 Q55 20 56 29" fill="none" stroke="#4D3A2D" stroke-width="2.1" stroke-linecap="round"/>
    <circle cx="43.5" cy="17.2" r="1.05" fill="#FAF6EE"/>
  `,
  fruit_orchard: ({ ink, accent, secondary }) => `
    ${GROUND(22, 56)}
    <path d="M32 34 V53 M32 42 L24 35 M32 40 L40 34" stroke="#6E4A2E" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M18 35 Q12 24 22 18 Q28 10 38 16 Q50 16 48 28 Q51 37 40 38 H24 Q17 38 18 35 Z" fill="#639652" ${S(ink, 1.8)}/>
    <circle cx="24" cy="25" r="3" fill="${accent || '#D96B43'}" ${S(ink, 1.2)}/>
    <circle cx="34" cy="20" r="3" fill="${secondary || '#E8B647'}" ${S(ink, 1.2)}/>
    <circle cx="41" cy="28" r="3" fill="${accent || '#D96B43'}" ${S(ink, 1.2)}/>
    <circle cx="29" cy="32" r="2.7" fill="${secondary || '#E8B647'}" ${S(ink, 1.2)}/>
  `,
  rainforest_canopy: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M26 53 Q30 43 30 31 H34 Q34 43 38 53 Z" fill="#6C492E" ${S(ink, 1.7)}/>
    <path d="M12 32 Q12 18 25 18 Q32 10 41 17 Q54 18 52 31 Q46 36 32 35 Q17 36 12 32 Z" fill="#3F7E4E" ${S(ink, 1.8)}/>
    <path d="M18 29 Q28 21 44 27" fill="none" stroke="#66A665" stroke-width="2" stroke-linecap="round"/>
    <path d="M21 34 Q20 42 23 46 M43 33 Q44 41 41 46" fill="none" stroke="#4D8A52" stroke-width="1.5" stroke-linecap="round"/>
  `,
  whale_shark: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M10 36 Q18 23 36 25 Q47 26 55 20 L51 32 L56 41 Q45 37 35 39 Q18 42 10 36 Z" fill="#4D778F" ${S(ink, 1.9)}/>
    <path d="M28 25 L34 15 L38 25 Z" fill="#41677D" ${S(ink, 1.7)}/>
    <path d="M25 38 L21 46 L31 39 Z" fill="#5D8AA2" ${S(ink, 1.5)}/>
    <circle cx="20" cy="31" r="1.2" fill="#F5F2E8"/>
    <circle cx="25" cy="29" r="1.2" fill="#F5F2E8"/>
    <circle cx="30" cy="31" r="1.2" fill="#F5F2E8"/>
    <circle cx="35" cy="29" r="1.2" fill="#F5F2E8"/>
    <circle cx="40" cy="31" r="1.1" fill="#F5F2E8"/>
    <circle cx="15" cy="34" r="1.1" fill="${ink}"/>
  `,
  dugong_manatee: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M14 37 Q14 25 28 25 Q42 25 48 33 L55 29 L53 38 L55 44 L46 39 Q38 44 24 43 Q14 43 14 37 Z" fill="#8C999E" ${S(ink, 1.9)}/>
    <path d="M24 39 Q21 45 27 45 Q31 44 30 39" fill="#7C898E" ${S(ink, 1.5)}/>
    <circle cx="20" cy="33" r="1.2" fill="${ink}"/>
    <path d="M15 38 Q18 40 21 38" fill="none" ${S(ink, 1.3)}/>
    <path d="M11 49 Q24 46 37 49 Q47 51 54 48" fill="none" stroke="#629FB2" stroke-width="1.6" stroke-linecap="round"/>
  `,
  harbor_wharf: ({ ink, accent, secondary }) => `
    ${GROUND(25, 56)}
    <rect x="11" y="27" width="14" height="20" fill="${accent || '#C4573D'}" ${S(ink, 1.7)}/>
    <path d="M10 27 L18 16 L26 27 Z" fill="#8A412F" ${S(ink, 1.7)}/>
    <rect x="25" y="25" width="14" height="22" fill="${secondary || '#E0AC4F'}" ${S(ink, 1.7)}/>
    <path d="M24 25 L32 14 L40 25 Z" fill="#9E6E2B" ${S(ink, 1.7)}/>
    <rect x="39" y="28" width="14" height="19" fill="#F0E7D4" ${S(ink, 1.7)}/>
    <path d="M38 28 L46 17 L54 28 Z" fill="#5D7D8C" ${S(ink, 1.7)}/>
    <rect x="15.5" y="33" width="5" height="5" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <rect x="29.5" y="31" width="5" height="5" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <rect x="43.5" y="34" width="5" height="5" fill="#4D6E7E" ${S(ink, 1.2)}/>
    <path d="M8 50 H56" stroke="#6E4E33" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M10 54 Q22 52 34 54 Q45 56 54 53" fill="none" stroke="#5D9CB0" stroke-width="1.8" stroke-linecap="round"/>
  `,
  menorah_lamps: ({ ink, secondary }) => `
    ${GROUND(21, 56)}
    <path d="M22 52 H42 L38 47 H26 Z" fill="${secondary || '#D9A744'}" ${S(ink, 1.7)}/>
    <line x1="32" y1="22" x2="32" y2="47" stroke="${secondary || '#D9A744'}" stroke-width="2.6"/>
    <path d="M12 29 Q12 42 32 42 Q52 42 52 29 M17 29 Q17 38 32 38 Q47 38 47 29 M22 29 Q22 34 32 34 Q42 34 42 29 M27 29 Q27 31.5 32 31.5 Q37 31.5 37 29" fill="none" stroke="${secondary || '#D9A744'}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M12 24 C11 27 13 27 12 24 M17 24 C16 27 18 27 17 24 M22 24 C21 27 23 27 22 24 M27 24 C26 27 28 27 27 24 M32 16 C30.8 20 33.2 20 32 16 M37 24 C36 27 38 27 37 24 M42 24 C41 27 43 27 42 24 M47 24 C46 27 48 27 47 24 M52 24 C51 27 53 27 52 24" stroke="#E87D2F" stroke-width="2.4" stroke-linecap="round"/>
  `,
  sound_system_vinyl: ({ ink, accent, secondary }) => `
    ${GROUND(23, 56)}
    <rect x="13" y="16" width="24" height="36" rx="3" fill="#4E4239" ${S(ink, 1.8)}/>
    <circle cx="25" cy="26" r="5" fill="#76685C" ${S(ink, 1.4)}/>
    <circle cx="25" cy="41" r="7.5" fill="#63564B" ${S(ink, 1.5)}/>
    <circle cx="25" cy="41" r="2.6" fill="${secondary || '#E8B84B'}"/>
    <circle cx="44" cy="36" r="11" fill="#2F2B28" ${S(ink, 1.8)}/>
    <circle cx="44" cy="36" r="4.2" fill="${accent || '#3B945E'}" ${S(ink, 1.2)}/>
    <circle cx="44" cy="36" r="1.2" fill="#FAF6EE"/>
    <path d="M40 16 Q44 12 48 16 M42 20 Q44 18 46 20" fill="none" stroke="${secondary || '#E8B84B'}" stroke-width="1.8" stroke-linecap="round"/>
  `,
  savory_pie: ({ ink }) => `
    ${GROUND(23, 55)}
    <path d="M11 42 Q12 22 32 22 Q52 22 53 42 Q44 48 32 48 Q20 48 11 42 Z" fill="#D99B4E" ${S(ink, 1.9)}/>
    <path d="M12 42 Q17 47 22 44 Q27 49 32 45 Q37 49 42 44 Q47 47 52 42" fill="none" stroke="#B67630" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M23 30 L27 36 M32 28 L34 35 M41 30 L39 36" stroke="#8C5623" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M26 16 Q24 12 27 9 M35 15 Q33 11 36 8" fill="none" stroke="#A68D73" stroke-width="1.6" stroke-linecap="round"/>
  `,
  film_reel: ({ ink, accent, secondary }) => `
    ${GROUND(22, 56)}
    <rect x="13" y="34" width="38" height="17" rx="2" fill="#3F3834" ${S(ink, 1.8)}/>
    <path d="M13 34 L16 26 L51 22 L49 30 Z" fill="${accent || '#C8553D'}" ${S(ink, 1.8)}/>
    <path d="M21 25.5 L24 32.5 M31 24.3 L34 31.3 M41 23 L44 30" stroke="#FAF6EE" stroke-width="2.2"/>
    <circle cx="24" cy="42.5" r="4.5" fill="${secondary || '#E2B44F'}" ${S(ink, 1.3)}/>
    <line x1="33" y1="40" x2="46" y2="40" stroke="#FAF6EE" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="33" y1="45" x2="43" y2="45" stroke="#D2C8B8" stroke-width="1.6" stroke-linecap="round"/>
  `,
  dragon_blood_tree: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M29 53 L30 35 M35 53 L34 35 M31 37 L21 28 M32 36 L32 27 M33 37 L43 28" stroke="#7E5A3E" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M12 28 Q14 14 32 14 Q50 14 52 28 Q42 31 32 30 Q22 31 12 28 Z" fill="#467E4D" ${S(ink, 1.9)}/>
    <path d="M18 25 Q32 20 46 25" fill="none" stroke="#6FA66E" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M28 53 Q32 51 36 53" stroke="#9C7A58" stroke-width="2"/>
  `,
  star_cluster_sky: ({ ink, secondary }) => `
    ${GROUND(22, 56)}
    <circle cx="32" cy="31" r="19" fill="#2A4259" ${S(ink, 1.8)}/>
    <path d="M22 25 L23.5 29 L27.5 30 L23.5 31 L22 35 L20.5 31 L16.5 30 L20.5 29 Z" fill="${secondary || '#F5D576'}"/>
    <path d="M36 18 L37.3 21.5 L41 22.5 L37.3 23.5 L36 27 L34.7 23.5 L31 22.5 L34.7 21.5 Z" fill="#FAF6EE"/>
    <circle cx="43" cy="32" r="2.2" fill="${secondary || '#F5D576'}"/>
    <circle cx="32" cy="35" r="2.0" fill="#FAF6EE"/>
    <circle cx="27" cy="20" r="1.6" fill="#FAF6EE"/>
    <circle cx="40" cy="41" r="1.7" fill="${secondary || '#F5D576'}"/>
    <circle cx="23" cy="40" r="1.5" fill="#DCECF4"/>
  `,
  tall_schooner: ({ ink, accent }) => `
    ${GROUND(24, 56)}
    <path d="M11 43 H53 L47 51 H17 Z" fill="#8C532C" ${S(ink, 1.8)}/>
    <line x1="25" y1="43" x2="25" y2="12" ${S(ink, 1.8)}/>
    <line x1="39" y1="43" x2="39" y2="16" ${S(ink, 1.8)}/>
    <path d="M25 14 L12 40 H25 Z M26 16 L37 39 H26 Z M40 18 L51 40 H40 Z" fill="#FAF4E4" ${S(ink, 1.5)}/>
    <path d="M25 12 L31 14 L25 16 Z" fill="${accent || '#CE5B42'}"/>
    <path d="M9 53 Q21 50 32 53 Q44 56 55 52" fill="none" stroke="#5B9DB2" stroke-width="1.8" stroke-linecap="round"/>
  `,
  river_dolphin: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 37 Q17 20 35 21 Q47 22 52 34 L57 32 L54 40 L47 37 Q40 31 30 33 Q20 35 16 42 Q12 42 12 37 Z" fill="#8EA2AD" ${S(ink, 1.8)}/>
    <path d="M29 22 Q33 17 36 22 Z" fill="#7D919C" ${S(ink, 1.4)}/>
    <path d="M26 33 Q24 40 31 39 Q34 37 32 33" fill="#7D919C" ${S(ink, 1.4)}/>
    <circle cx="19" cy="31" r="1.2" fill="${ink}"/>
    <path d="M14 35 Q17 37 20 35" fill="none" ${S(ink, 1.2)}/>
    <path d="M9 48 Q20 44 32 48 Q44 52 55 47" fill="none" stroke="#5B9DB2" stroke-width="2" stroke-linecap="round"/>
    <path d="M15 53 Q26 50 38 53 Q46 55 52 52" fill="none" stroke="#7AB4C4" stroke-width="1.5" stroke-linecap="round"/>
  `
};

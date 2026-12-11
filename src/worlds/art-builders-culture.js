// Handcrafted Mizieliński *Maps* Art Builders — Cuisine, Music, Festivals, Figures & Journeys
// Unified warm sepia ink (#4E3829) + matte gouache fills + grounded oval paper shadow.

import { INK_PRIMARY } from './art-bible.js';

const S = (ink = INK_PRIMARY, w = 2) =>
  `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const GROUND = (rx = 19, cy = 56) =>
  `<ellipse cx="32" cy="${cy}" rx="${rx}" ry="4.5" fill="rgba(78,56,41,0.14)"/>`;

export const CULTURE_ART_BUILDERS = {
  // --- CUISINE & DRINKS ---
  ramen_bowl: ({ ink, accent = '#D44D3E' }) => `
    ${GROUND(19, 56)}
    <path d="M13 34 Q14 53 32 53 Q50 53 51 34 Z" fill="${accent}" ${S(ink)}/>
    <ellipse cx="32" cy="34" rx="19" ry="5.5" fill="#F2CE7E" ${S(ink, 1.8)}/>
    <ellipse cx="25" cy="34" rx="4.5" ry="3.2" fill="#FAF6EE" ${S(ink, 1.3)}/>
    <circle cx="25" cy="34" r="1.8" fill="#EA9B3B"/>
    <circle cx="37" cy="33.5" r="3.5" fill="#F4EFE4" ${S(ink, 1.3)}/>
    <path d="M35.5 33.5 Q37 31.5 38.5 33.5" fill="none" stroke="#E57B8A" stroke-width="1.4"/>
    <line x1="17" y1="23" x2="48" y2="27" ${S(ink, 2)}/>
    <line x1="19" y1="19" x2="49" y2="25" ${S(ink, 2)}/>
    <path d="M24 14 Q26 10 24 7 M33 13 Q35 9 33 6 M41 15 Q43 11 41 8" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,
  sushi_plate: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="9" y="39" width="46" height="12" rx="3" fill="#B88E63" ${S(ink, 1.8)}/>
    <rect x="14" y="30" width="15" height="9" rx="4" fill="#FAF7F0" ${S(ink, 1.6)}/>
    <path d="M13 31 Q21.5 26 30 31 Z" fill="#E36D4B" ${S(ink, 1.5)}/>
    <rect x="34" y="29" width="14" height="10" rx="3" fill="#3D403D" ${S(ink, 1.6)}/>
    <circle cx="41" cy="34" r="3.5" fill="#FAF7F0"/>
    <circle cx="41" cy="34" r="1.6" fill="#79AD66"/>
  `,
  tagine_pot: ({ ink, accent = '#C9633B' }) => `
    ${GROUND(21, 56)}
    <path d="M12 43 Q14 54 32 54 Q50 54 52 43 Z" fill="${accent}" ${S(ink)}/>
    <path d="M15 43 L28 17 Q32 14 36 17 L49 43 Z" fill="#DC7A4B" ${S(ink)}/>
    <circle cx="32" cy="14" r="3.2" fill="#E8B952" ${S(ink, 1.6)}/>
    <path d="M21 34 H43" stroke="#EFC566" stroke-width="2.2" stroke-dasharray="3 3"/>
  `,
  mint_tea_pour: ({ ink }) => `
    ${GROUND(19, 56)}
    <path d="M15 35 Q15 22 25 22 Q35 22 35 35 Q35 42 25 42 Q15 42 15 35 Z" fill="#D5DADF" ${S(ink)}/>
    <path d="M20 22 L25 14 L30 22 Z" fill="#C4CBD1" ${S(ink, 1.6)}/>
    <path d="M34 31 Q43 28 43 22" fill="none" ${S(ink, 2.2)}/>
    <path d="M43 24 Q45 34 45 44" fill="none" stroke="#DFAB4F" stroke-width="2.2" stroke-dasharray="2 2"/>
    <rect x="40" y="42" width="10" height="12" rx="1.5" fill="#D4EDE8" ${S(ink, 1.6)}/>
    <rect x="41" y="47" width="8" height="6" fill="#E2AD48"/>
  `,
  coffee_cup: ({ ink, accent = '#B87242' }) => `
    ${GROUND(21, 56)}
    <ellipse cx="32" cy="50" rx="20" ry="4.5" fill="#EFE6D4" ${S(ink, 1.6)}/>
    <path d="M17 31 H44 Q43 49 30.5 49 Q18 49 17 31 Z" fill="#FAF6EE" ${S(ink)}/>
    <path d="M44 35 Q51 35 51 40 Q51 45 43 45" fill="none" ${S(ink, 2.2)}/>
    <ellipse cx="30.5" cy="31" rx="13.5" ry="4.2" fill="${accent}" ${S(ink, 1.6)}/>
    <path d="M26 31 Q30.5 28 35 31 Q30.5 34 26 31 Z" fill="#FAF6EE" opacity="0.8"/>
    <path d="M26 21 Q28 16 26 12 M34 20 Q36 15 34 11" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,
  gelato_dessert: ({ ink }) => `
    ${GROUND(16, 56)}
    <polygon points="22,34 42,34 32,55" fill="#DFAD68" ${S(ink)}/>
    <line x1="25" y1="40" x2="38" y2="40" ${S(ink, 1.2)}/>
    <line x1="28" y1="46" x2="36" y2="46" ${S(ink, 1.2)}/>
    <circle cx="27" cy="29" r="7.5" fill="#F2A4B0" ${S(ink, 1.8)}/>
    <circle cx="37" cy="29" r="7.5" fill="#A6CE86" ${S(ink, 1.8)}/>
    <circle cx="32" cy="21" r="7.5" fill="#FAF3DC" ${S(ink, 1.8)}/>
  `,
  paella_pan: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M9 37 H5 M55 37 H59" ${S(ink, 2.5)}/>
    <ellipse cx="32" cy="38" rx="22" ry="13" fill="#4E4A47" ${S(ink)}/>
    <ellipse cx="32" cy="38" rx="18" ry="9.5" fill="#EBB844" ${S(ink, 1.6)}/>
    <circle cx="24" cy="36" r="3.2" fill="#DE684B" ${S(ink, 1.3)}/>
    <circle cx="38" cy="35" r="3.2" fill="#DE684B" ${S(ink, 1.3)}/>
    <ellipse cx="31" cy="42" rx="4.5" ry="2.5" fill="#4A545E" ${S(ink, 1.3)}/>
    <circle cx="32" cy="33" r="1.8" fill="#6D9E59"/>
    <circle cx="42" cy="40" r="1.8" fill="#6D9E59"/>
  `,
  pizza_woodfired: ({ ink }) => `
    ${GROUND(22, 56)}
    <circle cx="32" cy="36" r="18" fill="#DFB26D" ${S(ink)}/>
    <circle cx="32" cy="36" r="14" fill="#D95D44" ${S(ink, 1.5)}/>
    <circle cx="26" cy="31" r="3.2" fill="#FAF6EA"/>
    <circle cx="37" cy="32" r="3.2" fill="#FAF6EA"/>
    <circle cx="31" cy="42" r="3.4" fill="#FAF6EA"/>
    <ellipse cx="33" cy="35" rx="3" ry="1.8" transform="rotate(-25 33 35)" fill="#6E9E59"/>
    <ellipse cx="25" cy="40" rx="2.8" ry="1.6" transform="rotate(20 25 40)" fill="#6E9E59"/>
  `,
  croissant_cafe: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M13 43 Q16 26 32 25 Q48 26 51 43 Q43 47 39 40 Q32 37 25 40 Q21 47 13 43 Z" fill="#DF9E4C" ${S(ink)}/>
    <path d="M23 28 L25 39 M32 25 V37 M41 28 L39 39" ${S(ink, 1.6)}/>
    <rect x="40" y="42" width="12" height="10" rx="2" fill="#FAF6EE" ${S(ink, 1.6)}/>
    <path d="M52 45 Q56 45 56 48 Q56 50 52 50" fill="none" ${S(ink, 1.5)}/>
  `,
  tacos_lime: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 46 Q14 25 33 25 Q52 25 54 46 Z" fill="#EAC166" ${S(ink)}/>
    <path d="M15 39 Q23 31 33 33 Q43 31 51 39" fill="none" stroke="#6E9E59" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="26" cy="36" r="2.2" fill="#D44D3E"/>
    <circle cx="39" cy="36" r="2.2" fill="#D44D3E"/>
    <circle cx="33" cy="34" r="2" fill="#FAF6EE"/>
    <path d="M44 48 A6 6 0 0 1 56 48 Z" fill="#7DB55D" ${S(ink, 1.5)}/>
  `,
  curry_thali: ({ ink }) => `
    ${GROUND(22, 56)}
    <circle cx="32" cy="36" r="19" fill="#D6C9B0" ${S(ink)}/>
    <circle cx="24" cy="30" r="5.5" fill="#E07D3E" ${S(ink, 1.5)}/>
    <circle cx="39" cy="30" r="5.5" fill="#E5B646" ${S(ink, 1.5)}/>
    <circle cx="25" cy="43" r="5" fill="#6F9F5E" ${S(ink, 1.5)}/>
    <ellipse cx="40" cy="43" rx="6.5" ry="4.5" fill="#FAF6EA" ${S(ink, 1.5)}/>
  `,
  dim_sum_steamer: ({ ink }) => `
    ${GROUND(20, 56)}
    <rect x="13" y="33" width="38" height="19" rx="3" fill="#CFA166" ${S(ink)}/>
    <ellipse cx="32" cy="33" rx="19" ry="6" fill="#E3BC84" ${S(ink, 1.8)}/>
    <circle cx="24" cy="32" r="4.5" fill="#FAF7F0" ${S(ink, 1.5)}/>
    <circle cx="35" cy="31" r="4.5" fill="#FAF7F0" ${S(ink, 1.5)}/>
    <circle cx="31" cy="35" r="4.5" fill="#FAF7F0" ${S(ink, 1.5)}/>
    <path d="M26 19 Q28 14 26 10 M37 18 Q39 13 37 9" fill="none" stroke="#9B836E" stroke-width="1.8" stroke-linecap="round"/>
  `,
  pho_bowl: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M13 35 Q15 53 32 53 Q49 53 51 35 Z" fill="#4E8399" ${S(ink)}/>
    <ellipse cx="32" cy="35" rx="19" ry="5.5" fill="#E3BD76" ${S(ink, 1.8)}/>
    <path d="M20 35 Q28 31 36 36 T45 34" fill="none" stroke="#FAF6EE" stroke-width="2.4"/>
    <ellipse cx="27" cy="34" rx="4" ry="2.2" fill="#6D9E59" ${S(ink, 1.2)}/>
    <path d="M27 16 Q29 12 27 8 M36 16 Q38 12 36 8" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,
  baklava_coffee: ({ ink }) => `
    ${GROUND(21, 56)}
    <polygon points="12,42 26,34 38,42 24,50" fill="#DF9F4B" ${S(ink, 1.8)}/>
    <polygon points="12,42 24,50 24,54 12,46" fill="#C48336" ${S(ink, 1.6)}/>
    <circle cx="25" cy="41" r="2.2" fill="#7AA359"/>
    <rect x="40" y="34" width="12" height="17" rx="2" fill="#C97E4B" ${S(ink, 1.7)}/>
    <line x1="40" y1="39" x2="29" y2="33" ${S(ink, 2)}/>
    <path d="M46 27 Q48 22 46 18" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,
  ceviche_dish: ({ ink }) => `
    ${GROUND(21, 56)}
    <ellipse cx="32" cy="40" rx="20" ry="11" fill="#FAF6EC" ${S(ink)}/>
    <ellipse cx="32" cy="39" rx="15" ry="7.5" fill="#E8D8BA"/>
    <circle cx="25" cy="38" r="3" fill="#F2947E" ${S(ink, 1.3)}/>
    <circle cx="34" cy="36" r="3" fill="#FAF7F0" ${S(ink, 1.3)}/>
    <circle cx="40" cy="41" r="3" fill="#E59B4B" ${S(ink, 1.3)}/>
    <circle cx="29" cy="42" r="2.2" fill="#7EAE5E"/>
  `,
  empanada_mate: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M11 45 Q21 29 36 45 Q23 51 11 45 Z" fill="#E5AE58" ${S(ink)}/>
    <path d="M13 43 Q22 33 34 43" fill="none" ${S(ink, 1.4)} stroke-dasharray="2 2"/>
    <ellipse cx="46" cy="42" rx="8.5" ry="10" fill="#8C5D3E" ${S(ink, 1.8)}/>
    <ellipse cx="46" cy="34" rx="6.5" ry="2.8" fill="#79A35B" ${S(ink, 1.4)}/>
    <line x1="47" y1="34" x2="54" y2="18" stroke="#C7CFD4" stroke-width="2.4" stroke-linecap="round"/>
  `,
  jollof_pot: ({ ink }) => `
    ${GROUND(20, 56)}
    <ellipse cx="32" cy="42" rx="17" ry="11" fill="#524A46" ${S(ink)}/>
    <ellipse cx="32" cy="35" rx="15" ry="5.5" fill="#D95B3E" ${S(ink, 1.7)}/>
    <circle cx="26" cy="34" r="2" fill="#EFC55A"/>
    <circle cx="35" cy="36" r="2" fill="#6F9F5E"/>
    <circle cx="39" cy="33" r="2" fill="#EFC55A"/>
    <path d="M26 22 Q28 17 26 13 M37 21 Q39 16 37 12" fill="none" stroke="#9B836E" stroke-width="1.8" stroke-linecap="round"/>
  `,
  injera_platter: ({ ink }) => `
    ${GROUND(22, 56)}
    <circle cx="32" cy="37" r="19" fill="#C9A878" ${S(ink)}/>
    <circle cx="32" cy="37" r="15.5" fill="#DEC89E" ${S(ink, 1.4)}/>
    <circle cx="24" cy="32" r="4.2" fill="#C94E3E"/>
    <circle cx="38" cy="31" r="4.2" fill="#E8B244"/>
    <circle cx="26" cy="43" r="4" fill="#6D9B5A"/>
    <circle cx="38" cy="42" r="4" fill="#B5653B"/>
  `,
  fondue_pot: ({ ink, accent = '#C94E44' }) => `
    ${GROUND(19, 56)}
    <path d="M18 35 H46 L44 48 Q32 52 20 48 Z" fill="${accent}" ${S(ink)}/>
    <ellipse cx="32" cy="35" rx="14" ry="4.5" fill="#F2D46B" ${S(ink, 1.6)}/>
    <line x1="18" y1="39" x2="9" y2="35" ${S(ink, 2.5)}/>
    <line x1="36" y1="35" x2="49" y2="17" ${S(ink, 1.8)}/>
    <rect x="46" y="15" width="5" height="5" rx="1" fill="#E8C27A" ${S(ink, 1.4)}/>
    <path d="M29 53 Q32 48 35 53 Z" fill="#EC9A3E"/>
  `,
  tropical_stew: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="32" cy="41" rx="20" ry="11" fill="#C4784B" ${S(ink)}/>
    <ellipse cx="32" cy="39" rx="16" ry="8" fill="#FAF4E6" ${S(ink, 1.4)}/>
    <path d="M20 39 Q26 32 32 39 Q26 44 20 39 Z" fill="#D96242"/>
    <ellipse cx="39" cy="39" rx="5.5" ry="3.5" fill="#EBB94B" ${S(ink, 1.2)}/>
    <circle cx="31" cy="42" r="2.2" fill="#6E9E59"/>
    <path d="M27 23 Q29 19 27 15 M36 22 Q38 18 36 14" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,
  feast_bowl: ({ ink, accent = '#DE7A54' }) => `
    ${GROUND(20, 56)}
    <path d="M14 36 Q16 53 32 53 Q48 53 50 36 Z" fill="${accent}" ${S(ink)}/>
    <ellipse cx="32" cy="36" rx="18" ry="5.5" fill="#F2D89B" ${S(ink, 1.7)}/>
    <circle cx="25" cy="35" r="3" fill="#6D9E59"/>
    <circle cx="33" cy="34" r="3.2" fill="#D95F44"/>
    <circle cx="40" cy="36" r="2.8" fill="#EBB844"/>
    <path d="M27 21 Q29 17 27 13 M36 20 Q38 16 36 12" fill="none" stroke="#9B836E" stroke-width="1.7" stroke-linecap="round"/>
  `,

  // --- MUSICAL INSTRUMENTS ---
  koto_zither: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M8 42 L54 24 L57 32 L11 50 Z" fill="#C98A52" ${S(ink)}/>
    <line x1="11" y1="43" x2="54" y2="26" stroke="#FAF4E6" stroke-width="1.2"/>
    <line x1="12" y1="46" x2="55" y2="29" stroke="#FAF4E6" stroke-width="1.2"/>
    <polygon points="22,42 25,38 27,42" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <polygon points="36,37 39,33 41,37" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <circle cx="46" cy="17" r="3" fill="#D44D3E" ${S(ink, 1.3)}/>
    <line x1="49" y1="17" x2="49" y2="9" ${S(ink, 1.5)}/>
  `,
  taiko_drum: ({ ink, accent = '#D44D3E' }) => `
    ${GROUND(20, 56)}
    <line x1="20" y1="44" x2="15" y2="55" ${S(ink, 2.4)}/>
    <line x1="44" y1="44" x2="49" y2="55" ${S(ink, 2.4)}/>
    <ellipse cx="32" cy="33" rx="16" ry="15" fill="${accent}" ${S(ink)}/>
    <circle cx="32" cy="33" r="11" fill="#F5ECD8" ${S(ink, 1.8)}/>
    <circle cx="32" cy="33" r="4" fill="#D44D3E" opacity="0.28"/>
    <line x1="14" y1="14" x2="26" y2="25" ${S(ink, 2.4)}/>
    <line x1="50" y1="14" x2="38" y2="25" ${S(ink, 2.4)}/>
  `,
  sitar_lute: ({ ink }) => `
    ${GROUND(18, 56)}
    <circle cx="24" cy="42" r="11" fill="#C97E42" ${S(ink)}/>
    <path d="M31 35 L49 12 L53 15 L35 38 Z" fill="#DDA05E" ${S(ink, 1.8)}/>
    <circle cx="49" cy="12" r="2.2" fill="#EBB844" ${S(ink, 1.3)}/>
    <line x1="24" y1="42" x2="50" y2="14" stroke="#FAF4E6" stroke-width="1.3"/>
    <circle cx="24" cy="42" r="3" fill="#7D4A28"/>
  `,
  oud_lute: ({ ink }) => `
    ${GROUND(19, 56)}
    <path d="M18 45 Q13 33 25 27 Q35 23 40 30 Q43 42 32 49 Q23 53 18 45 Z" fill="#C6864C" ${S(ink)}/>
    <path d="M38 28 L49 15 L52 18 L41 31 Z" fill="#8C5B36" ${S(ink, 1.7)}/>
    <circle cx="28" cy="38" r="4" fill="#593B28" ${S(ink, 1.4)}/>
    <line x1="22" y1="45" x2="49" y2="17" stroke="#FAF4E6" stroke-width="1.2"/>
  `,
  flamenco_guitar: ({ ink }) => `
    ${GROUND(19, 56)}
    <path d="M20 49 Q13 42 19 35 Q18 28 26 26 Q34 25 37 32 Q43 38 37 47 Q29 54 20 49 Z" fill="#DF9C52" ${S(ink)}/>
    <path d="M35 27 L49 11 L52 14 L38 30 Z" fill="#7D5236" ${S(ink, 1.7)}/>
    <circle cx="29" cy="36" r="4" fill="#523728" ${S(ink, 1.4)}/>
    <line x1="23" y1="45" x2="50" y2="13" stroke="#FAF4E6" stroke-width="1.2"/>
  `,
  violin_fiddle: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M21 48 Q16 42 21 36 Q19 29 26 26 Q33 26 35 33 Q40 39 35 47 Q28 53 21 48 Z" fill="#BA643B" ${S(ink)}/>
    <path d="M33 27 L46 12 L49 15 L36 30 Z" fill="#5E3D2A" ${S(ink, 1.6)}/>
    <line x1="15" y1="22" x2="51" y2="46" ${S(ink, 1.8)}/>
  `,
  accordion_bandoneon: ({ ink, accent = '#C95446' }) => `
    ${GROUND(21, 56)}
    <rect x="12" y="23" width="11" height="27" rx="2" fill="${accent}" ${S(ink, 1.8)}/>
    <rect x="41" y="23" width="11" height="27" rx="2" fill="${accent}" ${S(ink, 1.8)}/>
    <rect x="23" y="25" width="18" height="23" fill="#FAF4E6" ${S(ink, 1.7)}/>
    <line x1="27" y1="25" x2="27" y2="48" ${S(ink, 1.4)}/>
    <line x1="32" y1="25" x2="32" y2="48" ${S(ink, 1.4)}/>
    <line x1="37" y1="25" x2="37" y2="48" ${S(ink, 1.4)}/>
  `,
  djembe_drum: ({ ink }) => `
    ${GROUND(17, 56)}
    <path d="M21 20 H43 L38 38 L41 53 H23 L26 38 Z" fill="#B57A4B" ${S(ink)}/>
    <ellipse cx="32" cy="20" rx="11" ry="4" fill="#F4EAD4" ${S(ink, 1.8)}/>
    <path d="M22 23 L27 36 M32 24 V36 M42 23 L37 36" ${S(ink, 1.4)}/>
  `,
  kora_harp: ({ ink }) => `
    ${GROUND(18, 56)}
    <circle cx="32" cy="41" r="12" fill="#D59A58" ${S(ink)}/>
    <line x1="32" y1="30" x2="32" y2="10" ${S(ink, 2.6)}/>
    <line x1="22" y1="36" x2="32" y2="14" stroke="#FAF4E6" stroke-width="1.3"/>
    <line x1="42" y1="36" x2="32" y2="14" stroke="#FAF4E6" stroke-width="1.3"/>
    <line x1="26" y1="38" x2="32" y2="18" stroke="#FAF4E6" stroke-width="1.2"/>
    <line x1="38" y1="38" x2="32" y2="18" stroke="#FAF4E6" stroke-width="1.2"/>
  `,
  lyre_harp: ({ ink }) => `
    ${GROUND(18, 56)}
    <ellipse cx="32" cy="43" rx="12" ry="9" fill="#C98850" ${S(ink)}/>
    <path d="M23 37 L18 16 H46 L41 37" fill="none" stroke="#9B663D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="26" y1="16" x2="28" y2="42" stroke="#FAF4E6" stroke-width="1.3"/>
    <line x1="30" y1="16" x2="31" y2="42" stroke="#FAF4E6" stroke-width="1.3"/>
    <line x1="34" y1="16" x2="33" y2="42" stroke="#FAF4E6" stroke-width="1.3"/>
    <line x1="38" y1="16" x2="36" y2="42" stroke="#FAF4E6" stroke-width="1.3"/>
  `,
  panpipe_quena: ({ ink }) => `
    ${GROUND(19, 56)}
    <g fill="#E5C17A" ${S(ink, 1.7)}>
      <rect x="16" y="16" width="5.5" height="36" rx="2"/>
      <rect x="22.5" y="20" width="5.5" height="30" rx="2"/>
      <rect x="29" y="24" width="5.5" height="25" rx="2"/>
      <rect x="35.5" y="28" width="5.5" height="20" rx="2"/>
      <rect x="42" y="32" width="5.5" height="15" rx="2"/>
    </g>
    <rect x="15" y="34" width="33.5" height="4.5" rx="1.5" fill="#C95446" ${S(ink, 1.4)}/>
  `,
  didgeridoo: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 46 L50 18 L54 24 L18 52 Z" fill="#A6653E" ${S(ink)}/>
    <circle cx="24" cy="42" r="1.8" fill="#F2C864"/>
    <circle cx="31" cy="37" r="1.8" fill="#FAF6EE"/>
    <circle cx="38" cy="31" r="1.8" fill="#E06A4B"/>
    <circle cx="44" cy="26" r="1.8" fill="#F2C864"/>
  `,
  gamelan_gong: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 53 V17 H52 V53" fill="none" stroke="#9B5138" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="12" fill="#E5B24B" ${S(ink)}/>
    <circle cx="32" cy="35" r="4.5" fill="#F3D478" ${S(ink, 1.6)}/>
    <line x1="32" y1="17" x2="32" y2="23" ${S(ink, 1.8)}/>
  `,
  steelpan_drum: ({ ink }) => `
    ${GROUND(20, 56)}
    <line x1="22" y1="42" x2="18" y2="55" ${S(ink, 2)}/>
    <line x1="42" y1="42" x2="46" y2="55" ${S(ink, 2)}/>
    <ellipse cx="32" cy="32" rx="18" ry="11" fill="#A8B8C4" ${S(ink)}/>
    <ellipse cx="32" cy="32" rx="12" ry="6.5" fill="#C9D6DF" ${S(ink, 1.4)}/>
    <line x1="16" y1="16" x2="27" y2="29" ${S(ink, 2)}/>
    <line x1="48" y1="16" x2="37" y2="29" ${S(ink, 2)}/>
  `,
  erhu_fiddle: ({ ink }) => `
    ${GROUND(16, 56)}
    <rect x="25" y="38" width="14" height="13" rx="3" fill="#B56E44" ${S(ink, 1.8)}/>
    <line x1="32" y1="38" x2="32" y2="11" ${S(ink, 2.4)}/>
    <line x1="28" y1="15" x2="36" y2="15" ${S(ink, 1.8)}/>
    <line x1="16" y1="36" x2="48" y2="30" ${S(ink, 1.8)}/>
  `,

  // --- FESTIVALS, CRAFTS & COSTUMES ---
  kimono_fan: ({ ink, accent = '#D95D6F' }) => `
    ${GROUND(19, 56)}
    <path d="M22 18 L12 32 L18 36 L22 31 L20 53 H44 L42 31 L46 36 L52 32 L42 18 L32 25 Z" fill="${accent}" ${S(ink)}/>
    <rect x="22" y="33" width="20" height="6" fill="#EBB952" ${S(ink, 1.5)}/>
    <path d="M26 18 L32 25 L38 18" fill="#FAF6EE" ${S(ink, 1.5)}/>
  `,
  lantern_festival: ({ ink, accent = '#DF5442' }) => `
    ${GROUND(16, 56)}
    <line x1="32" y1="8" x2="32" y2="16" ${S(ink, 2)}/>
    <ellipse cx="32" cy="31" rx="14" ry="15" fill="${accent}" ${S(ink)}/>
    <ellipse cx="32" cy="31" rx="7" ry="15" fill="none" ${S(ink, 1.4)}/>
    <rect x="26" y="14" width="12" height="4" rx="1" fill="#E8B84B" ${S(ink, 1.5)}/>
    <rect x="26" y="44" width="12" height="4" rx="1" fill="#E8B84B" ${S(ink, 1.5)}/>
    <line x1="32" y1="48" x2="32" y2="55" stroke="#E8B84B" stroke-width="2.4" stroke-linecap="round"/>
  `,
  ceremony_dance: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="32" cy="48" rx="18" ry="6" fill="#DFB26B" ${S(ink, 1.6)}/>
    <circle cx="32" cy="30" r="14" fill="none" stroke="#C95E3C" stroke-width="2.2" stroke-dasharray="3 3"/>
    <circle cx="32" cy="30" r="8" fill="#EBB94B" ${S(ink, 1.5)}/>
    <circle cx="32" cy="30" r="3" fill="#FAF6EE"/>
    <line x1="15" y1="49" x2="26" y2="45" stroke="#8C5332" stroke-width="3" stroke-linecap="round"/>
    <line x1="49" y1="49" x2="38" y2="45" stroke="#8C5332" stroke-width="3" stroke-linecap="round"/>
  `,
  bonfire_solstice: ({ ink }) => `
    ${GROUND(21, 56)}
    <line x1="16" y1="52" x2="48" y2="46" stroke="#8C5B38" stroke-width="4" stroke-linecap="round"/>
    <line x1="16" y1="46" x2="48" y2="52" stroke="#754A2C" stroke-width="4" stroke-linecap="round"/>
    <path d="M22 46 Q20 26 32 14 Q44 26 42 46 Z" fill="#E36D3E" ${S(ink, 1.8)}/>
    <path d="M27 45 Q26 31 32 23 Q38 31 37 45 Z" fill="#F4C852"/>
    <circle cx="23" cy="18" r="1.5" fill="#F4C852"/>
    <circle cx="42" cy="16" r="1.5" fill="#F4C852"/>
  `,
  temple_procession: ({ ink, accent = '#DFAB4F' }) => `
    ${GROUND(22, 56)}
    <path d="M13 52 V24 L32 14 L51 24 V52" fill="none" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M18 30 Q32 20 46 30 L44 45 H20 Z" fill="#C94E42" ${S(ink, 1.8)}/>
    <circle cx="32" cy="36" r="5" fill="#F2C85B" ${S(ink, 1.4)}/>
    <circle cx="15" cy="24" r="3" fill="#F4C852" ${S(ink, 1.3)}/>
    <circle cx="49" cy="24" r="3" fill="#F4C852" ${S(ink, 1.3)}/>
  `,
  oxcart_craft: ({ ink }) => `
    ${GROUND(20, 56)}
    <circle cx="32" cy="34" r="18" fill="#DE6244" ${S(ink)}/>
    <circle cx="32" cy="34" r="12" fill="#F2C84B" ${S(ink, 1.6)}/>
    <circle cx="32" cy="34" r="5" fill="#3D8A99" ${S(ink, 1.5)}/>
    <path d="M32 16 V52 M14 34 H50 M19 21 L45 47 M45 21 L19 47" ${S(ink, 1.4)}/>
  `,
  brass_sculpture: ({ ink }) => `
    ${GROUND(18, 56)}
    <rect x="22" y="45" width="20" height="8" rx="1.5" fill="#B57E3C" ${S(ink, 1.7)}/>
    <path d="M22 45 V30 Q22 14 32 14 Q42 14 42 30 V45 Z" fill="#CFA052" ${S(ink)}/>
    <path d="M22 20 Q32 12 42 20 M22 25 Q32 19 42 25" fill="none" ${S(ink, 1.4)}/>
    <circle cx="28" cy="30" r="1.4" fill="${ink}"/>
    <circle cx="36" cy="30" r="1.4" fill="${ink}"/>
    <path d="M29 36 Q32 38 35 36" fill="none" ${S(ink, 1.4)}/>
  `,
  carnival_mask: ({ ink, accent = '#E36A54' }) => `
    ${GROUND(21, 56)}
    <path d="M18 26 L12 13 M27 23 L26 9 M37 23 L38 9 M46 26 L52 13" stroke="#4CA69E" stroke-width="3" stroke-linecap="round"/>
    <path d="M12 34 Q18 23 32 27 Q46 23 52 34 Q46 47 32 42 Q18 47 12 34 Z" fill="${accent}" ${S(ink)}/>
    <ellipse cx="23" cy="34" rx="4.5" ry="2.8" fill="#FAF6EE" ${S(ink, 1.5)}/>
    <ellipse cx="41" cy="34" rx="4.5" ry="2.8" fill="#FAF6EE" ${S(ink, 1.5)}/>
    <circle cx="32" cy="30" r="2.2" fill="#F2C84B"/>
  `,
  flamenco_dancer: ({ ink, accent = '#D4443E' }) => `
    ${GROUND(19, 56)}
    <circle cx="32" cy="17" r="4.5" fill="#ECC5A2" ${S(ink, 1.7)}/>
    <circle cx="36" cy="14" r="2.2" fill="${accent}"/>
    <path d="M27 23 L37 23 L48 52 Q32 56 16 52 Z" fill="${accent}" ${S(ink)}/>
    <path d="M22 43 Q32 47 42 43 M18 49 Q32 53 46 49" fill="none" stroke="#FAF6EE" stroke-width="1.6"/>
    <path d="M28 24 Q19 18 21 11 M36 24 Q45 18 43 11" fill="none" ${S(ink, 1.9)}/>
  `,
  zellige_mosaic: ({ ink }) => `
    ${GROUND(19, 56)}
    <rect x="14" y="16" width="36" height="36" rx="4" fill="#FAF4E6" ${S(ink)}/>
    <polygon points="32,19 36,28 45,28 38,34 41,44 32,38 23,44 26,34 19,28 28,28" fill="#3B8998" ${S(ink, 1.5)}/>
    <circle cx="32" cy="33" r="4.5" fill="#EBB84B" ${S(ink, 1.4)}/>
    <circle cx="19" cy="21" r="2" fill="#C95A49"/>
    <circle cx="45" cy="21" r="2" fill="#C95A49"/>
  `,
  dia_de_muertos: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M18 32 Q18 15 32 15 Q46 15 46 32 Q46 41 40 44 V50 H24 V44 Q18 41 18 32 Z" fill="#FAF6EE" ${S(ink)}/>
    <circle cx="25.5" cy="30" r="4" fill="#4E94A4" ${S(ink, 1.4)}/>
    <circle cx="38.5" cy="30" r="4" fill="#DE684B" ${S(ink, 1.4)}/>
    <polygon points="32,34 30,39 34,39" fill="${ink}"/>
    <circle cx="32" cy="21" r="3" fill="#EBB844"/>
    <line x1="27" y1="45" x2="27" y2="50" ${S(ink, 1.5)}/>
    <line x1="32" y1="45" x2="32" y2="50" ${S(ink, 1.5)}/>
    <line x1="37" y1="45" x2="37" y2="50" ${S(ink, 1.5)}/>
  `,
  diwali_lamps: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M13 38 Q16 53 32 53 Q48 53 51 38 Q32 44 13 38 Z" fill="#C96442" ${S(ink)}/>
    <path d="M16 42 Q32 47 48 42" fill="none" stroke="#F2C854" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M32 13 Q39 24 32 34 Q25 24 32 13 Z" fill="#F2B844" ${S(ink, 1.6)}/>
    <path d="M32 20 Q35 26 32 32 Q29 26 32 20 Z" fill="#FFF7D6"/>
  `,
  aurora_ribbon: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M10 46 L22 28 L33 42 L44 24 L55 46 Z" fill="#6F8A9A" ${S(ink, 1.7)}/>
    <path d="M12 22 Q24 10 34 20 T54 14" fill="none" stroke="#58C4AA" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M14 27 Q26 16 36 25 T52 20" fill="none" stroke="#85A7DF" stroke-width="3.5" stroke-linecap="round" opacity="0.75"/>
  `,
  pottery_amphora: ({ ink, accent = '#C96544' }) => `
    ${GROUND(17, 56)}
    <path d="M27 16 H37 L35 24 Q44 30 42 42 Q39 51 32 53 Q25 51 22 42 Q20 30 29 24 Z" fill="${accent}" ${S(ink)}/>
    <path d="M27 21 Q18 22 21 33 M37 21 Q46 22 43 33" fill="none" ${S(ink, 2)}/>
    <path d="M23 36 H41" stroke="#F4E6C8" stroke-width="2.4" stroke-dasharray="3 2"/>
  `,
  woven_rug: ({ ink, accent = '#C95442' }) => `
    ${GROUND(22, 56)}
    <rect x="14" y="16" width="36" height="34" rx="2" fill="${accent}" ${S(ink)}/>
    <polygon points="32,21 43,33 32,45 21,33" fill="#F2C864" ${S(ink, 1.5)}/>
    <polygon points="32,26 38,33 32,40 26,33" fill="#3D8A94" ${S(ink, 1.3)}/>
    <path d="M17 50 V55 M23 50 V55 M29 50 V55 M35 50 V55 M41 50 V55 M47 50 V55" ${S(ink, 1.5)}/>
  `,
  kite_festival: ({ ink, accent = '#DE654C' }) => `
    ${GROUND(18, 56)}
    <polygon points="32,10 47,26 32,42 17,26" fill="${accent}" ${S(ink)}/>
    <polygon points="32,10 47,26 32,26" fill="#F2C24B"/>
    <line x1="32" y1="10" x2="32" y2="42" ${S(ink, 1.5)}/>
    <line x1="17" y1="26" x2="47" y2="26" ${S(ink, 1.5)}/>
    <path d="M32 42 Q26 48 35 52 T27 57" fill="none" ${S(ink, 1.6)}/>
  `,
  football_stadium: ({ ink }) => `
    ${GROUND(20, 56)}
    <circle cx="32" cy="34" r="16" fill="#FAF7F0" ${S(ink)}/>
    <polygon points="32,26 39,31 36,39 28,39 25,31" fill="#4A3E36" ${S(ink, 1.4)}/>
    <line x1="32" y1="26" x2="32" y2="18" ${S(ink, 1.5)}/>
    <line x1="39" y1="31" x2="46" y2="28" ${S(ink, 1.5)}/>
    <line x1="36" y1="39" x2="41" y2="47" ${S(ink, 1.5)}/>
    <line x1="28" y1="39" x2="23" y2="47" ${S(ink, 1.5)}/>
    <line x1="25" y1="31" x2="18" y2="28" ${S(ink, 1.5)}/>
  `,

  // --- HISTORICAL & CULTURAL FIGURES ---
  artist_painter: ({ ink, accent = '#4B78A6' }) => `
    ${GROUND(18, 56)}
    <circle cx="30" cy="22" r="7.5" fill="#F0CAA5" ${S(ink, 1.8)}/>
    <path d="M22 18 Q30 10 39 17 Z" fill="${accent}" ${S(ink, 1.6)}/>
    <path d="M20 52 Q21 34 30 33 Q39 34 40 52 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <ellipse cx="45" cy="40" rx="8.5" ry="6.5" fill="#DFB67E" ${S(ink, 1.6)}/>
    <circle cx="42" cy="38" r="1.8" fill="#D44D3E"/>
    <circle cx="46" cy="37" r="1.8" fill="#EBB844"/>
    <circle cx="48" cy="41" r="1.8" fill="#4E94A4"/>
  `,
  scholar_scroll: ({ ink, accent = '#6E8C62' }) => `
    ${GROUND(18, 56)}
    <circle cx="30" cy="21" r="7.5" fill="#ECC5A0" ${S(ink, 1.8)}/>
    <path d="M22 18 Q30 12 38 18" fill="none" stroke="#5A4232" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M19 52 Q20 33 30 32 Q40 33 41 52 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <rect x="38" y="30" width="13" height="17" rx="2" fill="#F8EED8" ${S(ink, 1.6)}/>
    <line x1="41" y1="35" x2="48" y2="35" ${S(ink, 1.3)}/>
    <line x1="41" y1="39" x2="48" y2="39" ${S(ink, 1.3)}/>
  `,
  explorer_compass: ({ ink }) => `
    ${GROUND(19, 56)}
    <circle cx="32" cy="34" r="17" fill="#EBBF66" ${S(ink)}/>
    <circle cx="32" cy="34" r="13" fill="#FAF5E6" ${S(ink, 1.5)}/>
    <polygon points="32,22 36,34 32,36 28,34" fill="#D44D3E" ${S(ink, 1.3)}/>
    <polygon points="32,46 36,34 32,32 28,34" fill="#4A6B8C" ${S(ink, 1.3)}/>
    <circle cx="32" cy="14" r="3" fill="none" ${S(ink, 1.8)}/>
  `,
  poet_writer: ({ ink, accent = '#8D5B8A' }) => `
    ${GROUND(19, 56)}
    <path d="M14 48 L22 25 L48 25 L40 48 Z" fill="#FAF4E4" ${S(ink, 1.8)}/>
    <line x1="22" y1="32" x2="40" y2="32" ${S(ink, 1.3)}/>
    <line x1="20" y1="38" x2="38" y2="38" ${S(ink, 1.3)}/>
    <path d="M36 42 Q44 23 54 14 Q45 14 38 26 Z" fill="${accent}" ${S(ink, 1.7)}/>
    <line x1="36" y1="42" x2="50" y2="17" ${S(ink, 1.4)}/>
  `,
  scientist_flask: ({ ink, accent = '#4B9E98' }) => `
    ${GROUND(18, 56)}
    <path d="M27 16 H37 M29 16 V28 L17 48 Q16 52 21 52 H43 Q48 52 47 48 L35 28 V16" fill="#E6F4F5" ${S(ink)}/>
    <path d="M21 44 H43 L46 49 Q46 51 43 51 H21 Q18 51 18 49 Z" fill="${accent}"/>
    <circle cx="29" cy="40" r="2" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <circle cx="35" cy="37" r="1.5" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <circle cx="32" cy="11" r="2.2" fill="#EBB844"/>
  `,
  architect_draft: ({ ink }) => `
    ${GROUND(20, 56)}
    <rect x="13" y="20" width="38" height="31" rx="2" fill="#46729A" ${S(ink, 1.8)}/>
    <path d="M20 44 V31 L32 24 L44 31 V44 Z" fill="none" stroke="#FAF6EE" stroke-width="1.8"/>
    <line x1="26" y1="44" x2="26" y2="33" stroke="#FAF6EE" stroke-width="1.5"/>
    <line x1="38" y1="44" x2="38" y2="33" stroke="#FAF6EE" stroke-width="1.5"/>
    <path d="M44 15 L52 46" stroke="#EBB84B" stroke-width="3" stroke-linecap="round"/>
  `,
  musician_figure: ({ ink, accent = '#D4624B' }) => `
    ${GROUND(18, 56)}
    <circle cx="28" cy="21" r="7" fill="#ECC5A0" ${S(ink, 1.8)}/>
    <path d="M18 52 Q19 33 28 32 Q37 33 38 52 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <circle cx="46" cy="28" r="3.5" fill="#EBB844" ${S(ink, 1.5)}/>
    <line x1="49.5" y1="28" x2="49.5" y2="14" ${S(ink, 2)}/>
    <path d="M49.5 14 L56 17" ${S(ink, 2)}/>
  `,

  // --- LOCAL TRANSPORT & JOURNEYS ---
  shinkansen_train: ({ ink }) => `
    ${GROUND(24, 56)}
    <line x1="8" y1="49" x2="56" y2="49" ${S(ink, 2)}/>
    <path d="M10 31 H42 Q53 31 56 44 H10 Z" fill="#FAF8F2" ${S(ink)}/>
    <path d="M10 38 H54" stroke="#3B79A8" stroke-width="3.2"/>
    <rect x="16" y="33" width="6" height="4" rx="1" fill="#4E6B84"/>
    <rect x="26" y="33" width="6" height="4" rx="1" fill="#4E6B84"/>
    <rect x="36" y="33" width="6" height="4" rx="1" fill="#4E6B84"/>
  `,
  gondola_boat: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M9 38 Q16 51 34 50 Q50 49 55 34 Q46 43 32 43 Q19 43 12 33 Z" fill="#4A4440" ${S(ink)}/>
    <rect x="24" y="35" width="11" height="6" rx="1.5" fill="#C94E44" ${S(ink, 1.4)}/>
    <line x1="44" y1="23" x2="36" y2="52" ${S(ink, 2)}/>
    <circle cx="43" cy="24" r="3.2" fill="#F0CAA5" ${S(ink, 1.5)}/>
    <path d="M9 54 Q21 50 32 54 T55 54" fill="none" stroke="#539BAE" stroke-width="2" stroke-linecap="round"/>
  `,
  nile_felucca: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M13 43 Q32 52 51 43 L46 49 H18 Z" fill="#B57D4C" ${S(ink)}/>
    <path d="M29 43 L23 14 Q42 24 46 41 Z" fill="#FAF5E6" ${S(ink)}/>
    <line x1="29" y1="43" x2="29" y2="15" ${S(ink, 2)}/>
    <path d="M10 54 Q22 50 33 54 T54 54" fill="none" stroke="#4D98A8" stroke-width="2" stroke-linecap="round"/>
  `,
  arabian_dhow: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M11 41 Q26 53 47 47 L53 38 Q34 44 11 41 Z" fill="#9E673E" ${S(ink)}/>
    <path d="M30 42 L20 14 Q43 18 47 38 Z" fill="#F4EAD2" ${S(ink)}/>
    <path d="M25 26 Q35 28 42 32" fill="none" stroke="#D45B44" stroke-width="2"/>
  `,
  chinese_junk: ({ ink, accent = '#C95444' }) => `
    ${GROUND(23, 56)}
    <path d="M11 41 Q28 53 50 45 L53 37 Q34 43 11 41 Z" fill="#8C593A" ${S(ink)}/>
    <path d="M24 41 L26 15 Q42 18 44 39 Z" fill="${accent}" ${S(ink)}/>
    <line x1="25" y1="22" x2="41" y2="24" ${S(ink, 1.4)}/>
    <line x1="25" y1="29" x2="43" y2="31" ${S(ink, 1.4)}/>
    <line x1="25" y1="36" x2="43" y2="37" ${S(ink, 1.4)}/>
  `,
  yellow_tram: ({ ink, accent = '#EBB844' }) => `
    ${GROUND(22, 56)}
    <line x1="10" y1="15" x2="54" y2="15" ${S(ink, 1.4)}/>
    <path d="M28 24 L32 15 L36 24" fill="none" ${S(ink, 1.7)}/>
    <rect x="13" y="24" width="38" height="24" rx="4" fill="${accent}" ${S(ink)}/>
    <rect x="13" y="38" width="38" height="10" rx="2" fill="#FAF6EE" ${S(ink, 1.5)}/>
    <rect x="18" y="28" width="7" height="7" rx="1" fill="#638CA8" ${S(ink, 1.4)}/>
    <rect x="28.5" y="28" width="7" height="7" rx="1" fill="#638CA8" ${S(ink, 1.4)}/>
    <rect x="39" y="28" width="7" height="7" rx="1" fill="#638CA8" ${S(ink, 1.4)}/>
    <circle cx="22" cy="50" r="3" fill="#4A4440"/>
    <circle cx="42" cy="50" r="3" fill="#4A4440"/>
  `,
  alpine_train: ({ ink, accent = '#C9443C' }) => `
    ${GROUND(23, 56)}
    <path d="M8 54 L12 43 H52 L56 54 M20 54 V46 A5 5 0 0 1 30 46 V54 M34 54 V46 A5 5 0 0 1 44 46 V54" fill="#D8CEBC" ${S(ink, 1.6)}/>
    <rect x="12" y="27" width="40" height="15" rx="3" fill="${accent}" ${S(ink)}/>
    <rect x="17" y="30" width="7" height="6" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="28" y="30" width="7" height="6" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="39" y="30" width="7" height="6" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
  `,
  double_decker_bus: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="12" y="18" width="40" height="31" rx="4" fill="#CE433B" ${S(ink)}/>
    <rect x="16" y="22" width="9" height="7" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="28" y="22" width="9" height="7" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="40" y="22" width="8" height="7" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="16" y="35" width="9" height="7" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <rect x="28" y="35" width="9" height="7" rx="1" fill="#DCEBF2" ${S(ink, 1.3)}/>
    <circle cx="21" cy="50" r="4" fill="#4A4440" ${S(ink, 1.5)}/>
    <circle cx="43" cy="50" r="4" fill="#4A4440" ${S(ink, 1.5)}/>
  `,
  scenic_bus: ({ ink, accent = '#4B8EA0' }) => `
    ${GROUND(22, 56)}
    <rect x="12" y="26" width="40" height="21" rx="4" fill="${accent}" ${S(ink)}/>
    <rect x="16" y="29" width="8" height="7" rx="1" fill="#FAF6EE" ${S(ink, 1.3)}/>
    <rect x="27" y="29" width="8" height="7" rx="1" fill="#FAF6EE" ${S(ink, 1.3)}/>
    <rect x="38" y="29" width="10" height="7" rx="1" fill="#FAF6EE" ${S(ink, 1.3)}/>
    <path d="M12 40 H52" stroke="#EBB844" stroke-width="2.6"/>
    <circle cx="21" cy="49" r="4" fill="#4A4440" ${S(ink, 1.5)}/>
    <circle cx="43" cy="49" r="4" fill="#4A4440" ${S(ink, 1.5)}/>
  `,
  tuk_tuk: ({ ink, accent = '#3D9699' }) => `
    ${GROUND(20, 56)}
    <path d="M16 44 V26 Q16 21 24 21 H42 L47 34 V44 Z" fill="${accent}" ${S(ink)}/>
    <rect x="19" y="25" width="13" height="10" rx="1.5" fill="#FAF6EE" ${S(ink, 1.4)}/>
    <rect x="35" y="25" width="8" height="10" rx="1.5" fill="#DCEBF2" ${S(ink, 1.4)}/>
    <circle cx="23" cy="47" r="4.5" fill="#4A4440" ${S(ink, 1.5)}/>
    <circle cx="44" cy="47" r="4.5" fill="#4A4440" ${S(ink, 1.5)}/>
  `,
  vespa_scooter: ({ ink, accent = '#58A89D' }) => `
    ${GROUND(20, 56)}
    <path d="M16 44 Q18 33 28 33 H34 L39 22 H44" fill="none" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M15 44 Q17 34 29 34 Q35 34 37 44 Z" fill="${accent}" ${S(ink, 1.7)}/>
    <circle cx="41" cy="22" r="3" fill="#F2D874" ${S(ink, 1.4)}/>
    <circle cx="20" cy="47" r="5" fill="#4A4440" ${S(ink, 1.6)}/>
    <circle cx="44" cy="47" r="5" fill="#4A4440" ${S(ink, 1.6)}/>
  `,
  outrigger_canoe: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M10 42 Q32 51 54 42 Q44 48 20 48 Z" fill="#A66D42" ${S(ink)}/>
    <path d="M30 43 L28 16 Q44 21 43 39 Z" fill="#F2DEC0" ${S(ink)}/>
    <line x1="16" y1="51" x2="48" y2="51" stroke="#8C593A" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M9 55 Q21 51 32 55 T55 55" fill="none" stroke="#4D9EA8" stroke-width="2" stroke-linecap="round"/>
  `,
  steam_train: ({ ink, accent = '#4B6F8C' }) => `
    ${GROUND(23, 56)}
    <rect x="13" y="29" width="29" height="17" rx="2" fill="${accent}" ${S(ink)}/>
    <rect x="13" y="21" width="13" height="25" rx="1.5" fill="#C95444" ${S(ink, 1.8)}/>
    <rect x="35" y="19" width="5" height="10" fill="#4A4440" ${S(ink, 1.6)}/>
    <circle cx="39" cy="13" r="3.5" fill="#FAF6EE" ${S(ink, 1.3)}/>
    <circle cx="45" cy="11" r="2.8" fill="#FAF6EE" ${S(ink, 1.2)}/>
    <circle cx="21" cy="49" r="4.2" fill="#4A4440" ${S(ink, 1.5)}/>
    <circle cx="34" cy="49" r="4.2" fill="#4A4440" ${S(ink, 1.5)}/>
    <polygon points="42,38 51,46 42,46" fill="#C95444" ${S(ink, 1.5)}/>
  `,
  hot_air_balloon_mini: ({ ink, accent = '#D85E48' }) => `
    ${GROUND(14, 56)}
    <path d="M32 10 C45 10 49 24 41 37 H23 C15 24 19 10 32 10 Z" fill="${accent}" ${S(ink)}/>
    <path d="M32 10 C38 10 40 24 36 37 H28 C24 24 26 10 32 10 Z" fill="#F2C864" ${S(ink, 1.5)}/>
    <line x1="27" y1="37" x2="29" y2="44" ${S(ink, 1.5)}/>
    <line x1="37" y1="37" x2="35" y2="44" ${S(ink, 1.5)}/>
    <rect x="27" y="44" width="10" height="7" rx="1.5" fill="#A67448" ${S(ink, 1.6)}/>
  `,
  viking_longship: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M10 39 Q12 49 32 49 Q52 49 54 39 L48 33 L46 41 H18 L14 31 Z" fill="#8F5E3C" ${S(ink)}/>
    <rect x="24" y="17" width="16" height="20" rx="1" fill="#FAF5E6" ${S(ink, 1.7)}/>
    <line x1="28" y1="17" x2="28" y2="37" stroke="#C94E44" stroke-width="3.2"/>
    <line x1="36" y1="17" x2="36" y2="37" stroke="#C94E44" stroke-width="3.2"/>
    <circle cx="24" cy="44" r="2.6" fill="#EBB844" ${S(ink, 1.2)}/>
    <circle cx="32" cy="44" r="2.6" fill="#46729A" ${S(ink, 1.2)}/>
    <circle cx="40" cy="44" r="2.6" fill="#C94E44" ${S(ink, 1.2)}/>
  `,
  fishing_boat: ({ ink, accent = '#4B8EA0' }) => `
    ${GROUND(22, 56)}
    <path d="M12 41 L52 41 L46 50 H18 Z" fill="${accent}" ${S(ink)}/>
    <rect x="23" y="31" width="14" height="10" rx="1.5" fill="#FAF6EE" ${S(ink, 1.6)}/>
    <line x1="30" y1="31" x2="30" y2="18" ${S(ink, 1.9)}/>
    <polygon points="30,18 42,23 30,27" fill="#E3684B" ${S(ink, 1.4)}/>
    <path d="M9 54 Q21 50 32 54 T55 54" fill="none" stroke="#539BAE" stroke-width="2" stroke-linecap="round"/>
  `,
  dog_sled: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M12 49 H38 Q44 49 46 43" fill="none" ${S(ink, 2.2)}/>
    <path d="M16 49 V35 H35 L39 49" fill="#B57A4B" ${S(ink, 1.8)}/>
    <ellipse cx="48" cy="44" rx="5.5" ry="3.5" fill="#DCE2E6" ${S(ink, 1.6)}/>
    <circle cx="53" cy="41" r="2.6" fill="#DCE2E6" ${S(ink, 1.5)}/>
    <line x1="38" y1="44" x2="45" y2="44" ${S(ink, 1.4)}/>
  `
};

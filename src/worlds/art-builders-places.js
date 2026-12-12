// Handcrafted Mizieliński *Maps* Art Builders — Landmarks, Architecture & Natural Formations
// Unified warm sepia ink (#4E3829) + matte gouache fills + grounded oval paper shadow.

import { INK_PRIMARY } from './art-bible.js';

const S = (ink = INK_PRIMARY, w = 2) =>
  `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const GROUND = (rx = 19, cy = 56) =>
  `<ellipse cx="32" cy="${cy}" rx="${rx}" ry="4.5" fill="rgba(78,56,41,0.14)"/>`;

export const PLACE_ART_BUILDERS = {
  fuji_pagoda: ({ ink, accent = '#D44D3E' }) => `
    ${GROUND(23, 56)}
    <path d="M7 54 L26 20 Q32 16 38 20 L57 54 Z" fill="#8EA7BD" ${S(ink)}/>
    <path d="M22.5 26.5 L26 20 Q32 16 38 20 L41.5 26.5 L37 29 L33 25 L29 29 Z" fill="#FAF6EE" ${S(ink, 1.8)}/>
    <rect x="40" y="45" width="12" height="9" fill="#F2E4CC" ${S(ink, 1.7)}/>
    <path d="M36 45 L46 39 L56 45 Z" fill="${accent}" ${S(ink, 1.7)}/>
    <rect x="42" y="34" width="8" height="6" fill="#F2E4CC" ${S(ink, 1.6)}/>
    <path d="M38 35 L46 29.5 L54 35 Z" fill="${accent}" ${S(ink, 1.7)}/>
    <line x1="46" y1="29.5" x2="46" y2="24" ${S(ink, 1.8)}/>
    <circle cx="15" cy="18" r="5" fill="#E66454" opacity="0.85"/>
  `,
  torii_gate: ({ ink, accent = '#D44D3E' }) => `
    ${GROUND(21, 56)}
    <path d="M10 18 Q32 23 54 18 L52 24 Q32 27 12 24 Z" fill="${accent}" ${S(ink)}/>
    <path d="M11 16 Q32 20 53 16 L54 18 Q32 23 10 18 Z" fill="#4E3829"/>
    <rect x="15" y="29" width="34" height="4.5" rx="1.5" fill="${accent}" ${S(ink, 1.8)}/>
    <rect x="19" y="23" width="5" height="32" rx="1.5" fill="${accent}" ${S(ink)}/>
    <rect x="40" y="23" width="5" height="32" rx="1.5" fill="${accent}" ${S(ink)}/>
    <rect x="29.5" y="23" width="5" height="8" fill="#4E3829" ${S(ink, 1.4)}/>
    <rect x="17.5" y="51" width="8" height="4.5" rx="1" fill="#635B53" ${S(ink, 1.6)}/>
    <rect x="38.5" y="51" width="8" height="4.5" rx="1" fill="#635B53" ${S(ink, 1.6)}/>
  `,
  eiffel_tower: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M29 10 L35 10 L38 28 L46 54 L39 54 Q32 41 25 54 L18 54 L26 28 Z" fill="#B58E65" ${S(ink)}/>
    <rect x="22" y="38" width="20" height="3.5" rx="1" fill="#8F6A47" ${S(ink, 1.6)}/>
    <rect x="25.5" y="25" width="13" height="3" rx="1" fill="#8F6A47" ${S(ink, 1.6)}/>
    <line x1="32" y1="5" x2="32" y2="10" ${S(ink, 2)}/>
    <path d="M26 38 L38 28 M38 38 L26 28 M23 50 L39 41 M41 50 L25 41" ${S(ink, 1.2)} opacity="0.65"/>
  `,
  colosseum: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M10 24 L42 18 L54 29 L54 53 L10 53 Z" fill="#E3C796" ${S(ink)}/>
    <path d="M42 18 L54 29 L54 53 L42 53 Z" fill="#CCA874" ${S(ink, 1.6)}/>
    <line x1="10" y1="34" x2="54" y2="34" ${S(ink, 1.5)}/>
    <line x1="10" y1="44" x2="54" y2="44" ${S(ink, 1.5)}/>
    <path d="M15 53 v-6 a2.5 2.5 0 0 1 5 0 v6 M24 53 v-6 a2.5 2.5 0 0 1 5 0 v6 M33 53 v-6 a2.5 2.5 0 0 1 5 0 v6 M45 53 v-6 a2.5 2.5 0 0 1 5 0 v6" fill="#7D5C43" ${S(ink, 1.4)}/>
    <path d="M15 44 v-6 a2.5 2.5 0 0 1 5 0 v6 M24 44 v-6 a2.5 2.5 0 0 1 5 0 v6 M33 44 v-6 a2.5 2.5 0 0 1 5 0 v6" fill="#7D5C43" ${S(ink, 1.4)}/>
    <path d="M15 34 v-5 a2.5 2.5 0 0 1 5 0 v5 M24 34 v-5 a2.5 2.5 0 0 1 5 0 v5 M33 34 v-5 a2.5 2.5 0 0 1 5 0 v5" fill="#7D5C43" ${S(ink, 1.4)}/>
  `,
  dome_cathedral: ({ ink, accent = '#C96342' }) => `
    ${GROUND(24, 56)}
    <rect x="11" y="36" width="38" height="18" fill="#F5EFE2" ${S(ink, 1.8)}/>
    <path d="M15 36 Q16 17 30 15 Q44 17 45 36 Z" fill="${accent}" ${S(ink)}/>
    <path d="M23 36 Q24 20 30 16 M37 36 Q36 20 30 16" fill="none" stroke="#FAF6EE" stroke-width="1.5"/>
    <rect x="27" y="10" width="6" height="6" rx="1" fill="#FAF6EE" ${S(ink, 1.5)}/>
    <line x1="30" y1="6" x2="30" y2="10" ${S(ink, 1.6)}/>
    <rect x="46" y="21" width="8" height="33" fill="#EFE6D3" ${S(ink, 1.7)}/>
    <line x1="46" y1="30" x2="54" y2="30" ${S(ink, 1.3)}/>
    <line x1="46" y1="40" x2="54" y2="40" ${S(ink, 1.3)}/>
    <path d="M26 54 V44 Q30 40 34 44 V54 Z" fill="#755641" ${S(ink, 1.5)}/>
  `,
  sagrada_familia: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M14 54 L18 18 L22 54 Z" fill="#E0B680" ${S(ink, 1.7)}/>
    <path d="M23 54 L27 12 L31 54 Z" fill="#E8C28C" ${S(ink, 1.7)}/>
    <path d="M33 54 L37 12 L41 54 Z" fill="#E8C28C" ${S(ink, 1.7)}/>
    <path d="M42 54 L46 18 L50 54 Z" fill="#D5A66E" ${S(ink, 1.7)}/>
    <path d="M18 36 L46 36 L49 54 L15 54 Z" fill="#D8A771" ${S(ink, 1.8)}/>
    <path d="M26 54 L32 39 L38 54 Z" fill="#8B5E3C" ${S(ink, 1.6)}/>
    <circle cx="18" cy="15" r="2.2" fill="#DE684B" ${S(ink, 1.3)}/>
    <circle cx="27" cy="9.5" r="2.5" fill="#EBB94B" ${S(ink, 1.3)}/>
    <circle cx="37" cy="9.5" r="2.5" fill="#4FA39A" ${S(ink, 1.3)}/>
    <circle cx="46" cy="15" r="2.2" fill="#DE684B" ${S(ink, 1.3)}/>
  `,
  parthenon: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="9" y="49" width="46" height="5" rx="1" fill="#E9DFC9" ${S(ink, 1.8)}/>
    <path d="M9 24 L32 13 L55 24 Z" fill="#F2EAD8" ${S(ink)}/>
    <rect x="11" y="24" width="42" height="4" fill="#E3D7BF" ${S(ink, 1.7)}/>
    <g fill="#F8F3E6" ${S(ink, 1.6)}>
      <rect x="14" y="28" width="4.5" height="21"/>
      <rect x="22.5" y="28" width="4.5" height="21"/>
      <rect x="31" y="28" width="4.5" height="21"/>
      <rect x="39.5" y="28" width="4.5" height="21"/>
      <rect x="46.5" y="28" width="4.5" height="21"/>
    </g>
  `,
  pyramids_sphinx: ({ ink }) => `
    ${GROUND(24, 56)}
    <polygon points="8,53 26,18 44,53" fill="#E8C27D" ${S(ink)}/>
    <polygon points="26,18 44,53 33,53" fill="#CCA05C" ${S(ink, 1.5)}/>
    <polygon points="31,53 45,27 57,53" fill="#F0CF8E" ${S(ink)}/>
    <polygon points="45,27 57,53 49,53" fill="#D5AB68" ${S(ink, 1.5)}/>
    <circle cx="51" cy="15" r="5" fill="#F2B84B" ${S(ink, 1.4)}/>
    <path d="M13 53 Q19 46 25 53 Z" fill="#C98A4B" ${S(ink, 1.5)}/>
  `,
  taj_mahal: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="9" y="49" width="46" height="5" fill="#F4EFE4" ${S(ink, 1.8)}/>
    <rect x="18" y="32" width="28" height="17" fill="#FAF6ED" ${S(ink, 1.8)}/>
    <path d="M23 32 Q23 16 32 13 Q41 16 41 32 Z" fill="#FFFDF8" ${S(ink)}/>
    <line x1="32" y1="8" x2="32" y2="13" ${S(ink, 1.8)}/>
    <path d="M28 49 V39 Q32 34 36 39 V49 Z" fill="#8A7662" ${S(ink, 1.6)}/>
    <rect x="11" y="26" width="4" height="23" fill="#F7F2E6" ${S(ink, 1.6)}/>
    <rect x="49" y="26" width="4" height="23" fill="#F7F2E6" ${S(ink, 1.6)}/>
    <circle cx="13" cy="24" r="2.2" fill="#E8C168" ${S(ink, 1.3)}/>
    <circle cx="51" cy="24" r="2.2" fill="#E8C168" ${S(ink, 1.3)}/>
  `,
  great_wall: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M6 48 Q20 34 32 39 T58 29 L58 53 L6 53 Z" fill="#9BB47C" ${S(ink, 1.6)}/>
    <path d="M8 44 Q22 30 34 35 T56 24 L56 32 Q44 42 34 42 T8 51 Z" fill="#DEC8A2" ${S(ink, 1.9)}/>
    <rect x="27" y="22" width="12" height="14" fill="#E5D2AE" ${S(ink, 1.8)}/>
    <path d="M27 22 h3 v3 h3 v-3 h3 v3 h3 v-3" ${S(ink, 1.6)} fill="none"/>
    <rect x="31.5" y="28" width="3" height="5" rx="1.2" fill="#634836"/>
    <rect x="48" y="16" width="9" height="11" fill="#E5D2AE" ${S(ink, 1.7)}/>
  `,
  machu_picchu: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M26 53 L42 13 L56 53 Z" fill="#6E9969" ${S(ink)}/>
    <path d="M7 53 L19 29 L36 33 L42 53 Z" fill="#89B375" ${S(ink)}/>
    <path d="M12 42 H34 M10 47 H37 M15 37 H31" ${S(ink, 1.6)}/>
    <rect x="17" y="29" width="8" height="7" fill="#E5D6B8" ${S(ink, 1.6)}/>
    <path d="M16 29 L21 24 L26 29 Z" fill="#C99A5B" ${S(ink, 1.5)}/>
    <rect x="27" y="31" width="7" height="6" fill="#E5D6B8" ${S(ink, 1.5)}/>
  `,
  chichen_itza: ({ ink }) => `
    ${GROUND(24, 56)}
    <polygon points="8,53 14,45 50,45 56,53" fill="#DEC79A" ${S(ink, 1.7)}/>
    <polygon points="13,45 18,37 46,37 51,45" fill="#E5CFA4" ${S(ink, 1.7)}/>
    <polygon points="18,37 22,29 42,29 46,37" fill="#ECD8AE" ${S(ink, 1.7)}/>
    <polygon points="22,29 25,22 39,22 42,29" fill="#F2E0BA" ${S(ink, 1.7)}/>
    <rect x="26" y="14" width="12" height="8" fill="#E6CFA2" ${S(ink, 1.7)}/>
    <polygon points="28,22 36,22 40,53 24,53" fill="#C9AE7E" ${S(ink, 1.6)}/>
    <line x1="27" y1="30" x2="37" y2="30" ${S(ink, 1.2)}/>
    <line x1="26" y1="38" x2="38" y2="38" ${S(ink, 1.2)}/>
    <line x1="25" y1="46" x2="39" y2="46" ${S(ink, 1.2)}/>
  `,
  sydney_opera: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="7" y="48" width="50" height="5" rx="1.5" fill="#DEC8A0" ${S(ink, 1.7)}/>
    <path d="M10 48 Q16 24 28 24 Q23 36 25 48 Z" fill="#FAF6EE" ${S(ink)}/>
    <path d="M22 48 Q30 16 44 17 Q37 32 39 48 Z" fill="#FFFDF8" ${S(ink)}/>
    <path d="M38 48 Q45 27 55 29 Q50 38 51 48 Z" fill="#F3ECE0" ${S(ink)}/>
    <path d="M10 55 Q20 52 32 55 T54 55" fill="none" stroke="#4D98A8" stroke-width="2" stroke-linecap="round"/>
  `,
  statue_liberty: ({ ink }) => `
    ${GROUND(17, 56)}
    <rect x="22" y="43" width="20" height="12" rx="1" fill="#DEC79D" ${S(ink, 1.8)}/>
    <path d="M25 43 L27 23 L37 23 L39 43 Z" fill="#7AC0AE" ${S(ink)}/>
    <circle cx="32" cy="19" r="4.2" fill="#7AC0AE" ${S(ink, 1.8)}/>
    <path d="M27 16 L24 12 M30 15 L29 10 M34 15 L35 10 M37 16 L40 12" ${S(ink, 1.5)}/>
    <path d="M36 26 L44 13" ${S(ink, 2.2)}/>
    <circle cx="44.5" cy="10.5" r="3" fill="#F3B844" ${S(ink, 1.4)}/>
    <rect x="22" y="27" width="5" height="7" rx="1" fill="#63AB99" ${S(ink, 1.5)}/>
  `,
  petra_facade: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="11" y="13" width="42" height="41" rx="3" fill="#D5866D" ${S(ink)}/>
    <path d="M16 32 L32 23 L48 32 Z" fill="#E39D84" ${S(ink, 1.7)}/>
    <rect x="26" y="14" width="12" height="11" rx="4" fill="#E6A38A" ${S(ink, 1.6)}/>
    <g fill="#E9AB92" ${S(ink, 1.5)}>
      <rect x="16" y="32" width="4" height="22"/>
      <rect x="23" y="32" width="4" height="22"/>
      <rect x="37" y="32" width="4" height="22"/>
      <rect x="44" y="32" width="4" height="22"/>
    </g>
    <rect x="29" y="39" width="6" height="15" fill="#59352A" ${S(ink, 1.5)}/>
  `,
  uluru_monolith: ({ ink }) => `
    ${GROUND(24, 56)}
    <circle cx="50" cy="17" r="5" fill="#F2B84B" ${S(ink, 1.4)}/>
    <path d="M7 53 Q11 29 22 25 L43 24 Q53 28 57 53 Z" fill="#C95E3C" ${S(ink)}/>
    <path d="M22 25 Q30 29 26 53 M36 25 Q40 34 38 53 M46 27 Q49 38 48 53" fill="none" stroke="#9E4226" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M15 34 Q22 30 34 30" fill="none" stroke="#E88B66" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
  `,
  dzong_fortress: ({ ink, accent = '#B9423B' }) => `
    ${GROUND(24, 56)}
    <path d="M10 54 L15 24 H49 L54 54 Z" fill="#FAF6EC" ${S(ink)}/>
    <rect x="14" y="25" width="36" height="5" fill="${accent}" ${S(ink, 1.5)}/>
    <path d="M11 25 L32 15 L53 25 Z" fill="#E8B84B" ${S(ink, 1.8)}/>
    <rect x="23" y="13" width="18" height="6" fill="#FAF6EC" ${S(ink, 1.5)}/>
    <path d="M21 14 L32 8 L43 14 Z" fill="#E8B84B" ${S(ink, 1.5)}/>
    <rect x="20" y="36" width="4.5" height="6" rx="1" fill="#5E4230"/>
    <rect x="30" y="36" width="4.5" height="6" rx="1" fill="#5E4230"/>
    <rect x="40" y="36" width="4.5" height="6" rx="1" fill="#5E4230"/>
  `,
  passage_tomb: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M7 53 Q11 22 32 20 Q53 22 57 53 Z" fill="#82A868" ${S(ink)}/>
    <path d="M9 53 H55 V45 H9 Z" fill="#E4DCCB" ${S(ink, 1.7)}/>
    <rect x="26" y="40" width="12" height="13" fill="#5E4A3B" ${S(ink, 1.7)}/>
    <rect x="23" y="37" width="18" height="4" rx="1" fill="#C9C0AE" ${S(ink, 1.6)}/>
    <path d="M15 49 a2.5 2.5 0 1 1 2.5 -2.5 M46 49 a2.5 2.5 0 1 1 2.5 -2.5" fill="none" ${S(ink, 1.3)}/>
  `,
  rock_art: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M10 53 L14 19 Q32 13 50 20 L54 53 Z" fill="#D59A6A" ${S(ink)}/>
    <path d="M16 49 L19 24 Q32 19 46 25 L49 49 Z" fill="#E3B284" ${S(ink, 1.3)}/>
    <ellipse cx="28" cy="34" rx="7" ry="4" fill="#9E3C2B"/>
    <line x1="23" y1="38" x2="22" y2="45" stroke="#9E3C2B" stroke-width="2" stroke-linecap="round"/>
    <line x1="33" y1="38" x2="34" y2="45" stroke="#9E3C2B" stroke-width="2" stroke-linecap="round"/>
    <path d="M35 32 Q39 28 42 29" fill="none" stroke="#9E3C2B" stroke-width="2" stroke-linecap="round"/>
    <circle cx="42" cy="40" r="3" fill="#FAF4E6" opacity="0.85"/>
  `,
  terracotta_warrior: ({ ink }) => `
    ${GROUND(18, 56)}
    <rect x="23" y="41" width="6" height="13" rx="1.5" fill="#B57A58" ${S(ink, 1.7)}/>
    <rect x="35" y="41" width="6" height="13" rx="1.5" fill="#B57A58" ${S(ink, 1.7)}/>
    <path d="M20 26 H44 L42 43 H22 Z" fill="#C98A65" ${S(ink)}/>
    <path d="M23 32 H41 M23 37 H41 M32 26 V43" ${S(ink, 1.3)}/>
    <circle cx="32" cy="18" r="6" fill="#D59A74" ${S(ink, 1.8)}/>
    <circle cx="34" cy="11" r="2.6" fill="#A26848" ${S(ink, 1.5)}/>
    <line x1="47" y1="12" x2="47" y2="54" ${S(ink, 2)}/>
  `,
  angkor_wat: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="9" y="45" width="46" height="9" fill="#C9B28B" ${S(ink, 1.8)}/>
    <rect x="16" y="37" width="32" height="8" fill="#D6C19B" ${S(ink, 1.7)}/>
    <path d="M27 37 Q27 16 32 11 Q37 16 37 37 Z" fill="#C7AE83" ${S(ink)}/>
    <path d="M17 37 Q17 22 21 18 Q25 22 25 37 Z" fill="#BFA479" ${S(ink, 1.8)}/>
    <path d="M39 37 Q39 22 43 18 Q47 22 47 37 Z" fill="#BFA479" ${S(ink, 1.8)}/>
    <rect x="29.5" y="46" width="5" height="8" fill="#5E4634"/>
  `,
  kasbah_medina: ({ ink, accent = '#C9633B' }) => `
    ${GROUND(24, 56)}
    <rect x="11" y="29" width="16" height="25" fill="#D89260" ${S(ink, 1.8)}/>
    <rect x="26" y="20" width="16" height="34" fill="#E3A472" ${S(ink, 1.8)}/>
    <rect x="41" y="31" width="13" height="23" fill="#CF8654" ${S(ink, 1.8)}/>
    <path d="M26 20 h3 v3 h3 v-3 h4 v3 h3 v-3 h3" fill="none" ${S(ink, 1.6)}/>
    <path d="M31 54 V43 Q34 38 37 43 V54 Z" fill="#3B6E8C" ${S(ink, 1.6)}/>
    <rect x="16" y="35" width="5" height="6" rx="2.5" fill="${accent}" ${S(ink, 1.4)}/>
    <rect x="45" y="37" width="4.5" height="6" rx="2.2" fill="#3B6E8C" ${S(ink, 1.4)}/>
  `,
  neuschwanstein: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="15" y="32" width="34" height="22" fill="#F5EFE2" ${S(ink, 1.8)}/>
    <rect x="13" y="23" width="8" height="31" fill="#F9F4E8" ${S(ink, 1.7)}/>
    <polygon points="11,23 17,11 23,23" fill="#4C6F94" ${S(ink, 1.7)}/>
    <rect x="43" y="20" width="9" height="34" fill="#F9F4E8" ${S(ink, 1.7)}/>
    <polygon points="41,20 47.5,8 54,20" fill="#4C6F94" ${S(ink, 1.7)}/>
    <polygon points="21,32 32,20 43,32" fill="#C95948" ${S(ink, 1.7)}/>
    <path d="M28 54 V44 Q32 40 36 44 V54 Z" fill="#7B5C44" ${S(ink, 1.6)}/>
  `,
  windmill_plaza: ({ ink, accent = '#C95A49' }) => `
    ${GROUND(19, 56)}
    <path d="M23 54 L26 24 L38 24 L41 54 Z" fill="#F4ECE0" ${S(ink)}/>
    <path d="M24 25 Q32 16 40 25 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <line x1="16" y1="14" x2="48" y2="42" ${S(ink, 2.2)}/>
    <line x1="48" y1="14" x2="16" y2="42" ${S(ink, 2.2)}/>
    <rect x="16" y="13" width="6" height="12" transform="rotate(-48 16 13)" fill="#E9D6B0" ${S(ink, 1.4)}/>
    <rect x="42" y="33" width="6" height="12" transform="rotate(-48 42 33)" fill="#E9D6B0" ${S(ink, 1.4)}/>
    <circle cx="32" cy="28" r="3" fill="#DFAB4F" ${S(ink, 1.5)}/>
    <path d="M29 54 V46 Q32 43 35 46 V54 Z" fill="#7A5A42" ${S(ink, 1.5)}/>
  `,
  st_basils: ({ ink }) => `
    ${GROUND(23, 56)}
    <rect x="14" y="36" width="36" height="18" fill="#D55F4B" ${S(ink, 1.8)}/>
    <path d="M26 36 L32 14 L38 36 Z" fill="#F3E7CE" ${S(ink, 1.8)}/>
    <circle cx="32" cy="11" r="3.5" fill="#EBB94B" ${S(ink, 1.5)}/>
    <path d="M13 36 Q13 24 19 22 Q25 24 25 36 Z" fill="#4E9689" ${S(ink, 1.7)}/>
    <path d="M39 36 Q39 24 45 22 Q51 24 51 36 Z" fill="#4A73A8" ${S(ink, 1.7)}/>
    <path d="M28 54 V45 Q32 41 36 45 V54 Z" fill="#F5ECD8" ${S(ink, 1.5)}/>
  `,
  hagia_sophia: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="14" y="34" width="36" height="20" fill="#E2A47E" ${S(ink, 1.8)}/>
    <path d="M18 34 Q18 18 32 17 Q46 18 46 34 Z" fill="#8C99A8" ${S(ink)}/>
    <rect x="9" y="18" width="4" height="36" fill="#F0DFC2" ${S(ink, 1.6)}/>
    <polygon points="8.5,18 11,11 13.5,18" fill="#6E7E8F" ${S(ink, 1.4)}/>
    <rect x="51" y="18" width="4" height="36" fill="#F0DFC2" ${S(ink, 1.6)}/>
    <polygon points="50.5,18 53,11 55.5,18" fill="#6E7E8F" ${S(ink, 1.4)}/>
    <path d="M27 54 V43 Q32 39 37 43 V54 Z" fill="#6B4A38" ${S(ink, 1.5)}/>
  `,
  lighthouse_fjord: ({ ink, accent = '#D44D3E' }) => `
    ${GROUND(20, 56)}
    <path d="M10 54 Q22 44 34 49 T56 54 Z" fill="#7D9699" ${S(ink, 1.7)}/>
    <path d="M26 50 L29 19 L35 19 L38 50 Z" fill="#FAF6EE" ${S(ink)}/>
    <rect x="27.5" y="29" width="9" height="6" fill="${accent}" ${S(ink, 1.4)}/>
    <rect x="28" y="14" width="8" height="5" fill="#F8D86B" ${S(ink, 1.6)}/>
    <path d="M27 14 L32 9 L37 14 Z" fill="${accent}" ${S(ink, 1.6)}/>
    <line x1="40" y1="16" x2="50" y2="12" stroke="#F3BE4B" stroke-width="2" stroke-linecap="round"/>
    <line x1="40" y1="18" x2="50" y2="21" stroke="#F3BE4B" stroke-width="2" stroke-linecap="round"/>
  `,
  golden_gate: ({ ink }) => `
    ${GROUND(24, 56)}
    <line x1="7" y1="42" x2="57" y2="42" stroke="#C94A38" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="18" y="17" width="4" height="35" fill="#C94A38" ${S(ink, 1.6)}/>
    <rect x="42" y="17" width="4" height="35" fill="#C94A38" ${S(ink, 1.6)}/>
    <path d="M8 42 Q14 34 20 19 Q32 40 44 19 Q50 34 56 42" fill="none" stroke="#C94A38" stroke-width="2" stroke-linecap="round"/>
    <path d="M8 54 Q20 50 32 54 T56 54" fill="none" stroke="#4E94A8" stroke-width="2.2" stroke-linecap="round"/>
  `,
  christ_redeemer: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M10 54 Q24 34 32 34 Q40 34 54 54 Z" fill="#6F9F6D" ${S(ink)}/>
    <rect x="28" y="30" width="8" height="7" fill="#E6DFD0" ${S(ink, 1.6)}/>
    <path d="M29 30 L30 16 L34 16 L35 30 Z" fill="#F4F0E6" ${S(ink, 1.7)}/>
    <rect x="19" y="17.5" width="26" height="3.5" rx="1.5" fill="#F4F0E6" ${S(ink, 1.6)}/>
    <circle cx="32" cy="13.5" r="2.7" fill="#F4F0E6" ${S(ink, 1.6)}/>
  `,
  kilimanjaro_peak: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M6 54 L24 22 L40 22 L58 54 Z" fill="#9E826B" ${S(ink)}/>
    <path d="M20.5 28 L24 22 L40 22 L43.5 28 L38 30 L34 26 L29 30 L25 27 Z" fill="#FAF7F0" ${S(ink, 1.6)}/>
    <path d="M12 54 V46 M8 46 Q12 41 16 46 Z" fill="#6B8F56" ${S(ink, 1.5)}/>
    <path d="M51 54 V47 M47 47 Q51 43 55 47 Z" fill="#6B8F56" ${S(ink, 1.5)}/>
  `,
  moai_statue: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M21 54 L23 16 Q32 12 41 16 L44 54 Z" fill="#A9A195" ${S(ink)}/>
    <path d="M25 24 H39 M30 24 L29 38 H35 L34 24" fill="#8E867A" ${S(ink, 1.6)}/>
    <line x1="27" y1="43" x2="37" y2="43" ${S(ink, 1.7)}/>
    <rect x="24" y="10" width="16" height="6" rx="2" fill="#B95D48" ${S(ink, 1.6)}/>
  `,
  temple_spire: ({ ink, accent = '#DFAB4F' }) => `
    ${GROUND(22, 56)}
    <rect x="16" y="42" width="32" height="12" fill="#F4EAD5" ${S(ink, 1.8)}/>
    <path d="M13 42 L32 32 L51 42 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M21 34 L32 23 L43 34 Z" fill="#C95A49" ${S(ink, 1.7)}/>
    <path d="M26 24 L32 9 L38 24 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M29 54 V46 Q32 43 35 46 V54 Z" fill="#7A5038" ${S(ink, 1.5)}/>
  `,
  castle_keep: ({ ink, accent = '#C6564B' }) => `
    ${GROUND(22, 56)}
    <rect x="16" y="28" width="32" height="26" fill="#E4D6BC" ${S(ink, 1.8)}/>
    <rect x="12" y="22" width="10" height="32" fill="#EDE1CA" ${S(ink, 1.7)}/>
    <rect x="42" y="22" width="10" height="32" fill="#EDE1CA" ${S(ink, 1.7)}/>
    <polygon points="10,22 17,11 24,22" fill="${accent}" ${S(ink, 1.7)}/>
    <polygon points="40,22 47,11 54,22" fill="${accent}" ${S(ink, 1.7)}/>
    <path d="M27 54 V43 Q32 38 37 43 V54 Z" fill="#73533C" ${S(ink, 1.6)}/>
    <rect x="29" y="32" width="6" height="5" rx="2.5" fill="#5D7D99" ${S(ink, 1.4)}/>
  `,
  mosque_dome: ({ ink, accent = '#4E94A4' }) => `
    ${GROUND(23, 56)}
    <rect x="15" y="34" width="34" height="20" fill="#F4ECDB" ${S(ink, 1.8)}/>
    <path d="M20 34 Q20 17 32 15 Q44 17 44 34 Z" fill="${accent}" ${S(ink)}/>
    <path d="M32 10 A3 3 0 1 0 34.5 13 A2.2 2.2 0 1 1 32 10 Z" fill="#E8B94F" ${S(ink, 1.2)}/>
    <rect x="10" y="21" width="4.5" height="33" fill="#EFE4CE" ${S(ink, 1.6)}/>
    <rect x="49.5" y="21" width="4.5" height="33" fill="#EFE4CE" ${S(ink, 1.6)}/>
    <path d="M28 54 V43 Q32 39 36 43 V54 Z" fill="#70513D" ${S(ink, 1.5)}/>
  `,
  colonial_plaza: ({ ink, accent = '#DE7A54' }) => `
    ${GROUND(23, 56)}
    <rect x="12" y="29" width="40" height="25" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M12 29 Q22 17 32 23 Q42 17 52 29 Z" fill="#F2C864" ${S(ink, 1.8)}/>
    <path d="M18 54 V44 Q21 40 24 44 V54 M29 54 V42 Q32 38 35 42 V54 M40 54 V44 Q43 40 46 44 V54" fill="#634532" ${S(ink, 1.5)}/>
    <rect x="29" y="13" width="6" height="8" rx="3" fill="#FAF4E6" ${S(ink, 1.5)}/>
  `,
  modern_skyline: ({ ink, accent = '#589CB2' }) => `
    ${GROUND(22, 56)}
    <rect x="13" y="31" width="11" height="23" fill="#8CB5C9" ${S(ink, 1.7)}/>
    <path d="M27 54 L30 11 L34 11 L37 54 Z" fill="#CFE3EC" ${S(ink, 1.8)}/>
    <line x1="32" y1="6" x2="32" y2="11" ${S(ink, 1.8)}/>
    <rect x="40" y="25" width="11" height="29" fill="${accent}" ${S(ink, 1.7)}/>
    <line x1="16" y1="36" x2="21" y2="36" ${S(ink, 1.3)}/>
    <line x1="16" y1="42" x2="21" y2="42" ${S(ink, 1.3)}/>
    <line x1="43" y1="31" x2="48" y2="31" ${S(ink, 1.3)}/>
    <line x1="43" y1="38" x2="48" y2="38" ${S(ink, 1.3)}/>
  `,
  river_delta: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="32" cy="40" rx="22" ry="13" fill="#8CB874" ${S(ink, 1.8)}/>
    <path d="M28 27 Q31 35 18 47 M32 27 Q33 38 31 53 M36 27 Q35 37 47 46" fill="none" stroke="#62B2C2" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M28 27 Q31 35 18 47 M32 27 Q33 38 31 53 M36 27 Q35 37 47 46" fill="none" stroke="#DCF3F6" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="22" cy="36" r="2.2" fill="#5D8C4E"/>
    <circle cx="42" cy="37" r="2.4" fill="#5D8C4E"/>
  `,
  salt_lake: ({ ink, accent = '#E7A8B4' }) => `
    ${GROUND(24, 56)}
    <ellipse cx="32" cy="42" rx="23" ry="11" fill="#E6F4F7" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="42" rx="16" ry="7" fill="${accent}" opacity="0.38"/>
    <path d="M18 42 H46 M23 38 H41 M22 46 H42" stroke="#FAFBFD" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M14 29 L22 21 L29 29 L38 19 L49 29" fill="none" ${S(ink, 1.6)}/>
  `,
  blue_hole: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="32" cy="39" rx="22" ry="14" fill="#8EDBD6" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="39" rx="14" ry="9" fill="#3D95B8" ${S(ink, 1.4)}/>
    <ellipse cx="32" cy="39" rx="8.5" ry="5.5" fill="#1C4E78"/>
    <path d="M15 35 Q20 33 25 35" fill="none" stroke="#FAF8F2" stroke-width="1.5" stroke-linecap="round"/>
  `,
  tsingy_karst: ({ ink }) => `
    ${GROUND(23, 56)}
    <polygon points="10,53 16,24 22,53" fill="#9EA5A8" ${S(ink, 1.7)}/>
    <polygon points="18,53 25,13 32,53" fill="#B6BDC0" ${S(ink, 1.8)}/>
    <polygon points="28,53 35,17 42,53" fill="#9EA5A8" ${S(ink, 1.8)}/>
    <polygon points="38,53 45,22 52,53" fill="#B6BDC0" ${S(ink, 1.7)}/>
    <path d="M14 53 Q32 45 50 53 Z" fill="#6E9E5E" ${S(ink, 1.4)}/>
  `,
  pagoda_temple_nepal: ({ ink, accent = '#B84735' }) => `
    ${GROUND(23, 56)}
    <rect x="14" y="47" width="36" height="7" fill="#D5B895" ${S(ink, 1.7)}/>
    <rect x="20" y="37" width="24" height="10" fill="#B8563E" ${S(ink, 1.7)}/>
    <polygon points="12,38 32,30 52,38" fill="${accent}" ${S(ink, 1.7)}/>
    <rect x="23" y="24" width="18" height="8" fill="#B8563E" ${S(ink, 1.6)}/>
    <polygon points="16,25 32,17 48,25" fill="${accent}" ${S(ink, 1.7)}/>
    <polygon points="22,17 32,10 42,17" fill="#E3B24C" ${S(ink, 1.6)}/>
    <line x1="32" y1="6" x2="32" y2="10" ${S(ink, 1.8)}/>
    <rect x="29" y="40" width="6" height="7" fill="#5B3926"/>
  `,
  forest_reserve: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M10 54 Q32 44 54 54 Z" fill="#82AE6C" ${S(ink, 1.6)}/>
    <rect x="19" y="38" width="4" height="12" fill="#8C623E" ${S(ink, 1.5)}/>
    <circle cx="21" cy="31" r="10" fill="#6C9E59" ${S(ink, 1.8)}/>
    <rect x="41" y="36" width="4" height="14" fill="#8C623E" ${S(ink, 1.5)}/>
    <circle cx="43" cy="28" r="11" fill="#598A49" ${S(ink, 1.8)}/>
    <circle cx="32" cy="24" r="9.5" fill="#86B66C" ${S(ink, 1.8)}/>
    <path d="M27 54 Q32 47 36 54" fill="none" stroke="#6BB6C4" stroke-width="3.2" stroke-linecap="round"/>
  `,
  lake_basin: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M8 38 Q20 22 33 34 Q44 21 56 38 Z" fill="#8CB374" ${S(ink, 1.7)}/>
    <ellipse cx="32" cy="44" rx="23" ry="10.5" fill="#70BECA" ${S(ink, 1.8)}/>
    <path d="M20 42 Q26 40 32 42 M35 46 Q41 44 46 46" fill="none" stroke="#E8F8FA" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M13 48 V38 M16 49 V40 M50 47 V39" ${S('#5C7D46', 1.6)}/>
  `,
  mountain_valley: ({ ink }) => `
    ${GROUND(24, 56)}
    <polygon points="6,52 21,18 36,52" fill="#8A968E" ${S(ink, 1.8)}/>
    <polygon points="28,52 43,16 58,52" fill="#7A8982" ${S(ink, 1.8)}/>
    <polygon points="17,27 21,18 25,27" fill="#FAF7F0"/>
    <polygon points="39,25 43,16 47,25" fill="#FAF7F0"/>
    <path d="M10 53 Q32 37 54 53 Z" fill="#89B56F" ${S(ink, 1.7)}/>
    <path d="M29 53 Q32 44 35 40" fill="none" stroke="#75C2CE" stroke-width="2.6" stroke-linecap="round"/>
  `,
  sand_dunes_art: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M6 52 Q21 28 36 42 Q47 31 58 52 Z" fill="#E6BE78" ${S(ink, 1.8)}/>
    <path d="M10 54 Q28 36 54 54 Z" fill="#D9A85B" ${S(ink, 1.7)}/>
    <path d="M21 35 Q25 43 32 46" fill="none" stroke="#B68038" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="48" cy="18" r="5" fill="#F4C75C" ${S(ink, 1.5)}/>
  `,
  limestone_cave: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M9 53 Q12 18 32 16 Q52 18 55 53 Z" fill="#9E8C78" ${S(ink, 1.8)}/>
    <path d="M17 53 Q20 27 32 25 Q44 27 47 53 Z" fill="#3E352E" ${S(ink, 1.6)}/>
    <polygon points="24,26 26,35 28,26" fill="#D9C7AE"/>
    <polygon points="34,25 36,33 38,25" fill="#D9C7AE"/>
    <ellipse cx="32" cy="51" rx="14" ry="4" fill="#6EC2CE" ${S(ink, 1.4)}/>
  `,
  ancient_ruins: ({ ink }) => `
    ${GROUND(23, 56)}
    <rect x="11" y="48" width="42" height="6" fill="#C9B799" ${S(ink, 1.7)}/>
    <rect x="16" y="24" width="6" height="24" fill="#DED0B6" ${S(ink, 1.7)}/>
    <rect x="28" y="28" width="6" height="20" fill="#DED0B6" ${S(ink, 1.7)}/>
    <rect x="41" y="21" width="6" height="27" fill="#DED0B6" ${S(ink, 1.7)}/>
    <rect x="14" y="20" width="16" height="5" fill="#C9B799" ${S(ink, 1.6)}/>
    <path d="M37 48 Q43 42 50 48" fill="#7CA864" ${S(ink, 1.4)}/>
  `,
  table_mountain: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M7 53 L15 24 H49 L57 53 Z" fill="#9A836E" ${S(ink, 1.8)}/>
    <path d="M15 24 H49 L46 29 H18 Z" fill="#82AB6B" ${S(ink, 1.5)}/>
    <line x1="25" y1="29" x2="23" y2="51" stroke="#6E5A4B" stroke-width="1.4"/>
    <line x1="39" y1="29" x2="41" y2="51" stroke="#6E5A4B" stroke-width="1.4"/>
    <path d="M12 36 Q22 33 29 36 M37 38 Q46 35 53 38" fill="none" stroke="#FAF6EE" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
  `,
  modern_tower: ({ ink, accent = '#4B96AC' }) => `
    ${GROUND(21, 56)}
    <path d="M23 54 L26 12 H30 L33 54 Z" fill="#E6E1D6" ${S(ink, 1.7)}/>
    <circle cx="28" cy="34" r="7.5" fill="${accent}" ${S(ink, 1.7)}/>
    <circle cx="28" cy="21" r="4.5" fill="#DFB256" ${S(ink, 1.6)}/>
    <path d="M39 54 L41 24 H44 L46 54 Z" fill="#E6E1D6" ${S(ink, 1.6)}/>
    <circle cx="42.5" cy="39" r="5" fill="${accent}" ${S(ink, 1.6)}/>
  `,
  glacier_ice: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M7 46 L14 23 L23 29 L31 15 L42 26 L50 19 L57 46 Z" fill="#CFEAF2" ${S(ink, 1.8)}/>
    <path d="M14 23 L21 46 M31 15 L33 46 M42 26 L44 46" fill="none" stroke="#85C4D6" stroke-width="2"/>
    <path d="M16 26 L23 29 L29 19" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="32" cy="49" rx="23" ry="6" fill="#6BB6CA" ${S(ink, 1.6)}/>
    <path d="M20 49 L25 46 L31 49 Z M39 48 L44 45 L49 48 Z" fill="#EBF8FC" ${S(ink, 1.2)}/>
  `,
  stone_chapel: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="16" y="34" width="32" height="19" fill="#D4C2A6" ${S(ink, 1.8)}/>
    <polygon points="13,35 32,24 51,35" fill="#9E876E" ${S(ink, 1.7)}/>
    <rect x="27" y="18" width="10" height="14" fill="#DFCEB4" ${S(ink, 1.7)}/>
    <polygon points="25,19 32,8 39,19" fill="#8C735B" ${S(ink, 1.7)}/>
    <path d="M32 5 V9 M30 7 H34" ${S(ink, 1.6)}/>
    <path d="M29 53 V43 Q32 39 35 43 V53 Z" fill="#634832"/>
  `,
  watchtower_keep: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M22 54 L25 14 H39 L42 54 Z" fill="#C9BCAA" ${S(ink, 1.9)}/>
    <rect x="22" y="10" width="20" height="6" fill="#B5A693" ${S(ink, 1.7)}/>
    <line x1="26" y1="10" x2="26" y2="14" ${S(ink, 1.4)}/>
    <line x1="32" y1="10" x2="32" y2="14" ${S(ink, 1.4)}/>
    <line x1="38" y1="10" x2="38" y2="14" ${S(ink, 1.4)}/>
    <rect x="30" y="23" width="4" height="7" rx="1.5" fill="#523C2B"/>
    <rect x="29" y="42" width="6" height="12" rx="2" fill="#523C2B"/>
    <path d="M12 54 L20 39 L24 54 Z" fill="#8C9C88" ${S(ink, 1.5)}/>
  `
};

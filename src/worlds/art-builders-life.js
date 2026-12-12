// Handcrafted Mizieliński *Maps* Art Builders — Native Wildlife & Flora
// Unified warm sepia ink (#4E3829) + matte gouache fills + grounded oval paper shadow.

import { INK_PRIMARY } from './art-bible.js';

const S = (ink = INK_PRIMARY, w = 2) =>
  `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const GROUND = (rx = 19, cy = 56) =>
  `<ellipse cx="32" cy="${cy}" rx="${rx}" ry="4.5" fill="rgba(78,56,41,0.14)"/>`;

export const LIFE_ART_BUILDERS = {
  red_crowned_crane: ({ ink }) => `
    ${GROUND(16, 56)}
    <line x1="29" y1="42" x2="27" y2="55" ${S(ink, 1.9)}/>
    <line x1="35" y1="42" x2="38" y2="55" ${S(ink, 1.9)}/>
    <ellipse cx="32" cy="36" rx="12" ry="8" fill="#FAF7F0" ${S(ink)}/>
    <path d="M22 36 Q15 39 14 44 Q21 44 26 41 Z" fill="#4E3829"/>
    <path d="M39 33 Q44 24 41 16" fill="none" stroke="#FAF7F0" stroke-width="5" stroke-linecap="round"/>
    <path d="M39 33 Q44 24 41 16" fill="none" ${S(ink, 2)}/>
    <circle cx="41" cy="15" r="4.2" fill="#FAF7F0" ${S(ink, 1.8)}/>
    <path d="M39 12 Q41 10 43 12" stroke="#D44D3E" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M45 15 L53 16.5 L45 18 Z" fill="#DFAB4F" ${S(ink, 1.4)}/>
    <circle cx="42" cy="14.5" r="1" fill="${ink}"/>
  `,
  snow_monkey: ({ ink }) => `
    ${GROUND(18, 56)}
    <ellipse cx="32" cy="48" rx="19" ry="7" fill="#9BCAD4" ${S(ink, 1.7)}/>
    <path d="M20 46 Q21 32 32 32 Q43 32 44 46 Z" fill="#CBB89D" ${S(ink)}/>
    <circle cx="32" cy="27" r="9.5" fill="#D9C8AE" ${S(ink)}/>
    <circle cx="22" cy="27" r="3" fill="#D9C8AE" ${S(ink, 1.6)}/>
    <circle cx="42" cy="27" r="3" fill="#D9C8AE" ${S(ink, 1.6)}/>
    <ellipse cx="32" cy="28" rx="6.5" ry="5.5" fill="#E8978E" ${S(ink, 1.4)}/>
    <circle cx="29.5" cy="27" r="1.2" fill="${ink}"/>
    <circle cx="34.5" cy="27" r="1.2" fill="${ink}"/>
    <path d="M30 30.5 Q32 32 34 30.5" fill="none" ${S(ink, 1.4)}/>
    <path d="M24 14 Q26 10 24 7 M39 15 Q41 11 39 8" fill="none" stroke="#FAF6EE" stroke-width="2" stroke-linecap="round"/>
  `,
  forest_monkey: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M10 47 Q32 41 54 47" fill="none" stroke="#8C6242" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M23 44 Q13 38 15 26 Q17 20 22 22" fill="none" stroke="#B5804E" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="34" cy="39" rx="9" ry="9" fill="#B5804E" ${S(ink)}/>
    <circle cx="35" cy="24" r="8.5" fill="#C48F5C" ${S(ink)}/>
    <circle cx="26" cy="24" r="2.8" fill="#C48F5C" ${S(ink, 1.6)}/>
    <circle cx="44" cy="24" r="2.8" fill="#C48F5C" ${S(ink, 1.6)}/>
    <ellipse cx="35" cy="25.5" rx="5.5" ry="4.5" fill="#EED1B0" ${S(ink, 1.3)}/>
    <circle cx="32.5" cy="24.5" r="1.1" fill="${ink}"/>
    <circle cx="37.5" cy="24.5" r="1.1" fill="${ink}"/>
    <path d="M46 44 Q52 38 56 41 Q52 46 46 44 Z" fill="#7EAE68" ${S(ink, 1.3)}/>
  `,
  gorilla_primate: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M16 53 Q15 31 28 28 Q42 26 48 40 L48 53 H39 V44 H25 V53 Z" fill="#4E4C50" ${S(ink)}/>
    <path d="M23 30 Q32 28 40 34 Q36 40 24 39 Z" fill="#B5BCC2"/>
    <circle cx="26" cy="24" r="8" fill="#464448" ${S(ink)}/>
    <ellipse cx="24.5" cy="26" rx="4.8" ry="3.8" fill="#706B68"/>
    <circle cx="23" cy="24.5" r="1" fill="#FAF6EE"/>
    <circle cx="27" cy="24.5" r="1" fill="#FAF6EE"/>
  `,
  hippo: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="32" cy="50" rx="22" ry="6" fill="#82C2CC" ${S(ink, 1.5)}/>
    <path d="M12 48 Q12 31 28 31 Q40 31 44 37 Q53 36 54 45 Q54 50 45 50 H15 Z" fill="#9A8996" ${S(ink)}/>
    <circle cx="38" cy="30" r="2.4" fill="#9A8996" ${S(ink, 1.5)}/>
    <circle cx="44" cy="31" r="2.2" fill="#9A8996" ${S(ink, 1.5)}/>
    <circle cx="42" cy="37" r="1.2" fill="${ink}"/>
    <circle cx="50" cy="41" r="1.3" fill="${ink}"/>
  `,
  frog_amphibian: ({ ink }) => `
    ${GROUND(19, 56)}
    <ellipse cx="32" cy="41" rx="15" ry="11" fill="#68A85A" ${S(ink)}/>
    <ellipse cx="32" cy="45" rx="10" ry="6" fill="#C9E29A"/>
    <circle cx="23" cy="29" r="5" fill="#79BA68" ${S(ink, 1.7)}/>
    <circle cx="41" cy="29" r="5" fill="#79BA68" ${S(ink, 1.7)}/>
    <circle cx="23" cy="29" r="2.2" fill="#E86544"/>
    <circle cx="41" cy="29" r="2.2" fill="#E86544"/>
    <path d="M24 40 Q32 45 40 40" fill="none" ${S(ink, 1.6)}/>
  `,
  pelican_seabird: ({ ink }) => `
    ${GROUND(19, 56)}
    <line x1="28" y1="45" x2="27" y2="55" stroke="#DF8E42" stroke-width="2.2"/>
    <line x1="35" y1="45" x2="36" y2="55" stroke="#DF8E42" stroke-width="2.2"/>
    <ellipse cx="29" cy="38" rx="13" ry="9" fill="#FAF6EE" ${S(ink)}/>
    <path d="M35 33 Q40 24 37 17" fill="none" stroke="#FAF6EE" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="37" cy="17" r="4.8" fill="#FAF6EE" ${S(ink, 1.8)}/>
    <path d="M41 16 L56 19 Q50 28 40 24 Z" fill="#ECAB52" ${S(ink, 1.7)}/>
    <circle cx="38" cy="16" r="1.1" fill="${ink}"/>
  `,
  giant_panda: ({ ink }) => `
    ${GROUND(18, 56)}
    <ellipse cx="32" cy="41" rx="14" ry="12" fill="#FAF7F0" ${S(ink)}/>
    <ellipse cx="22" cy="47" rx="5" ry="6" fill="#4A3C35" ${S(ink, 1.7)}/>
    <ellipse cx="42" cy="47" rx="5" ry="6" fill="#4A3C35" ${S(ink, 1.7)}/>
    <ellipse cx="21" cy="36" rx="4.5" ry="5" fill="#4A3C35" ${S(ink, 1.6)}/>
    <ellipse cx="43" cy="36" rx="4.5" ry="5" fill="#4A3C35" ${S(ink, 1.6)}/>
    <circle cx="23" cy="17" r="4.2" fill="#4A3C35" ${S(ink, 1.6)}/>
    <circle cx="41" cy="17" r="4.2" fill="#4A3C35" ${S(ink, 1.6)}/>
    <circle cx="32" cy="24" r="10.5" fill="#FAF7F0" ${S(ink)}/>
    <ellipse cx="27.5" cy="24" rx="3.2" ry="2.6" fill="#4A3C35"/>
    <ellipse cx="36.5" cy="24" rx="3.2" ry="2.6" fill="#4A3C35"/>
    <circle cx="28" cy="23.5" r="0.9" fill="#FAF7F0"/>
    <circle cx="36" cy="23.5" r="0.9" fill="#FAF7F0"/>
    <ellipse cx="32" cy="27.5" rx="2" ry="1.3" fill="#4A3C35"/>
    <line x1="46" y1="45" x2="53" y2="23" stroke="#6E9E5E" stroke-width="2.6" stroke-linecap="round"/>
  `,
  bengal_tiger: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M15 41 Q10 35 14 29" fill="none" stroke="#E59546" stroke-width="3" stroke-linecap="round"/>
    <rect x="19" y="42" width="5" height="12" rx="2" fill="#E59546" ${S(ink, 1.7)}/>
    <rect x="38" y="42" width="5" height="12" rx="2" fill="#E59546" ${S(ink, 1.7)}/>
    <ellipse cx="31" cy="38" rx="15" ry="9" fill="#E89744" ${S(ink)}/>
    <path d="M24 30 L26 37 M30 29 L31 37 M36 30 L35 37" ${S(ink, 2.2)}/>
    <circle cx="46" cy="28" r="8" fill="#EC9E4C" ${S(ink)}/>
    <circle cx="41" cy="21" r="2.5" fill="#EC9E4C" ${S(ink, 1.5)}/>
    <circle cx="51" cy="21" r="2.5" fill="#EC9E4C" ${S(ink, 1.5)}/>
    <ellipse cx="46" cy="31" rx="4.5" ry="3" fill="#FAF4E6"/>
    <circle cx="43.5" cy="27" r="1.2" fill="${ink}"/>
    <circle cx="48.5" cy="27" r="1.2" fill="${ink}"/>
    <polygon points="44.5,30 47.5,30 46,32" fill="#C95A49"/>
  `,
  elephant: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="17" y="41" width="6" height="13" rx="2" fill="#9CA5AC" ${S(ink, 1.8)}/>
    <rect x="27" y="42" width="5.5" height="12" rx="2" fill="#8C969E" ${S(ink, 1.8)}/>
    <rect x="37" y="41" width="6" height="13" rx="2" fill="#9CA5AC" ${S(ink, 1.8)}/>
    <ellipse cx="30" cy="35" rx="16" ry="12" fill="#A6AFB5" ${S(ink)}/>
    <circle cx="44" cy="29" r="9" fill="#ACB5BB" ${S(ink)}/>
    <ellipse cx="38" cy="29" rx="6.5" ry="8.5" fill="#99A3AA" ${S(ink, 1.7)}/>
    <path d="M51 31 Q57 38 52 46 Q49 47 49 44" fill="none" stroke="#ACB5BB" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M51 31 Q57 38 52 46 Q49 47 49 44" fill="none" ${S(ink, 1.9)}/>
    <path d="M49 35 Q54 38 55 34" fill="none" stroke="#FAF5E8" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="46.5" cy="27.5" r="1.2" fill="${ink}"/>
  `,
  giraffe: ({ ink }) => `
    ${GROUND(18, 56)}
    <line x1="23" y1="42" x2="21" y2="55" ${S(ink, 2.2)}/>
    <line x1="36" y1="42" x2="38" y2="55" ${S(ink, 2.2)}/>
    <ellipse cx="29" cy="39" rx="11" ry="7" fill="#EFC566" ${S(ink)}/>
    <path d="M35 35 L42 15 L47 16 L40 38 Z" fill="#EFC566" ${S(ink, 1.9)}/>
    <ellipse cx="45.5" cy="14" rx="5.5" ry="3.8" fill="#F2CB70" ${S(ink, 1.8)}/>
    <line x1="43" y1="10" x2="42" y2="7" ${S(ink, 1.6)}/>
    <line x1="46" y1="10" x2="47" y2="7" ${S(ink, 1.6)}/>
    <circle cx="26" cy="38" r="2.2" fill="#B66E3B"/>
    <circle cx="32" cy="40" r="2" fill="#B66E3B"/>
    <circle cx="39" cy="28" r="1.8" fill="#B66E3B"/>
    <circle cx="41" cy="21" r="1.6" fill="#B66E3B"/>
    <circle cx="47.5" cy="13.5" r="1.1" fill="${ink}"/>
  `,
  lion: ({ ink }) => `
    ${GROUND(21, 56)}
    <rect x="17" y="42" width="5" height="12" rx="2" fill="#E6B966" ${S(ink, 1.7)}/>
    <rect x="35" y="42" width="5" height="12" rx="2" fill="#E6B966" ${S(ink, 1.7)}/>
    <ellipse cx="28" cy="39" rx="13" ry="8" fill="#E6B966" ${S(ink)}/>
    <circle cx="42" cy="29" r="11.5" fill="#B56834" ${S(ink)}/>
    <circle cx="42" cy="29" r="7.2" fill="#EFC574" ${S(ink, 1.7)}/>
    <circle cx="39.5" cy="28" r="1.2" fill="${ink}"/>
    <circle cx="44.5" cy="28" r="1.2" fill="${ink}"/>
    <polygon points="40.5,30.5 43.5,30.5 42,32.5" fill="#7D4428"/>
    <path d="M15 39 Q9 34 12 27" fill="none" ${S(ink, 1.8)}/>
    <circle cx="12" cy="26" r="2.2" fill="#B56834" ${S(ink, 1.3)}/>
  `,
  flamingo: ({ ink }) => `
    ${GROUND(16, 56)}
    <line x1="32" y1="39" x2="32" y2="55" stroke="#D96E78" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M32 45 L39 48 L34 52" fill="none" stroke="#D96E78" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="30" cy="35" rx="11" ry="7.5" fill="#F08B9A" ${S(ink)}/>
    <path d="M37 33 Q44 21 38 14 Q34 12 34 16" fill="none" stroke="#F08B9A" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M37 33 Q44 21 38 14 Q34 12 34 16" fill="none" ${S(ink, 1.8)}/>
    <circle cx="36" cy="15" r="3.6" fill="#F08B9A" ${S(ink, 1.6)}/>
    <path d="M33 16 Q29 17 29 21" fill="none" ${S(ink, 2.2)}/>
    <circle cx="35.5" cy="14.5" r="0.9" fill="${ink}"/>
  `,
  fennec_fox: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M14 45 Q9 36 17 36 Q21 38 22 45 Z" fill="#ECD09C" ${S(ink, 1.7)}/>
    <ellipse cx="31" cy="43" rx="12" ry="9" fill="#E8C78E" ${S(ink)}/>
    <path d="M25 25 L16 10 L31 20 Z" fill="#EBC88F" ${S(ink, 1.8)}/>
    <path d="M39 25 L48 10 L33 20 Z" fill="#EBC88F" ${S(ink, 1.8)}/>
    <path d="M25 23 L19 14 L29 21 Z" fill="#E8A59C"/>
    <path d="M39 23 L45 14 L35 21 Z" fill="#E8A59C"/>
    <ellipse cx="32" cy="29" rx="9" ry="7.5" fill="#F2D7A4" ${S(ink)}/>
    <circle cx="28.5" cy="28" r="1.4" fill="${ink}"/>
    <circle cx="35.5" cy="28" r="1.4" fill="${ink}"/>
    <polygon points="30.5,31.5 33.5,31.5 32,33.5" fill="${ink}"/>
  `,
  argan_goat: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M30 54 V35 M30 41 L19 33 M30 39 L44 33" ${S(ink, 2.8)}/>
    <ellipse cx="22" cy="31" rx="10" ry="6" fill="#82A868" ${S(ink, 1.7)}/>
    <ellipse cx="42" cy="31" rx="11" ry="6.5" fill="#759B5D" ${S(ink, 1.7)}/>
    <ellipse cx="38" cy="22" rx="8" ry="5" fill="#FAF4E6" ${S(ink, 1.7)}/>
    <line x1="34" y1="26" x2="34" y2="31" ${S(ink, 1.6)}/>
    <line x1="42" y1="26" x2="42" y2="31" ${S(ink, 1.6)}/>
    <circle cx="46" cy="19" r="3.8" fill="#FAF4E6" ${S(ink, 1.6)}/>
    <path d="M44 16 Q42 12 40 13 M47 16 Q49 12 51 13" fill="none" ${S(ink, 1.5)}/>
    <circle cx="47" cy="18.5" r="0.9" fill="${ink}"/>
  `,
  camel: ({ ink }) => `
    ${GROUND(22, 56)}
    <line x1="20" y1="40" x2="19" y2="54" ${S(ink, 2.2)}/>
    <line x1="26" y1="41" x2="27" y2="54" ${S(ink, 2.2)}/>
    <line x1="37" y1="40" x2="38" y2="54" ${S(ink, 2.2)}/>
    <path d="M16 37 Q20 26 28 24 Q35 24 40 35 L46 21 Q48 16 53 18 Q55 21 50 24 L43 39 Q32 45 16 40 Z" fill="#DDA768" ${S(ink)}/>
    <path d="M23 26 Q28 22 33 26 L34 32 H22 Z" fill="#C95A49" ${S(ink, 1.4)}/>
    <circle cx="51" cy="19.5" r="1.1" fill="${ink}"/>
  `,
  kangaroo: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M24 44 Q14 48 8 43" fill="none" stroke="#C98A52" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 44 Q14 48 8 43" fill="none" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="39" rx="10" ry="11" fill="#D5955B" ${S(ink)}/>
    <path d="M29 48 L31 54 H43" fill="none" ${S(ink, 2.2)}/>
    <path d="M36 30 L42 18 L48 21 L41 33 Z" fill="#D5955B" ${S(ink, 1.8)}/>
    <ellipse cx="45" cy="18" rx="5.5" ry="3.5" fill="#DC9F65" ${S(ink, 1.7)}/>
    <path d="M41 16 L38 9 M44 15 L44 9" ${S(ink, 1.8)}/>
    <circle cx="47" cy="17.5" r="1.1" fill="${ink}"/>
    <circle cx="35" cy="40" r="3" fill="#E8BA84" ${S(ink, 1.4)}/>
  `,
  koala: ({ ink }) => `
    ${GROUND(16, 56)}
    <line x1="16" y1="54" x2="26" y2="12" stroke="#8C735B" stroke-width="5" stroke-linecap="round"/>
    <circle cx="24" cy="24" r="6" fill="#A9B0B4" ${S(ink, 1.7)}/>
    <circle cx="46" cy="24" r="6" fill="#A9B0B4" ${S(ink, 1.7)}/>
    <ellipse cx="35" cy="42" rx="10" ry="11" fill="#B2B9BC" ${S(ink)}/>
    <circle cx="35" cy="26" r="10.5" fill="#BDC4C7" ${S(ink)}/>
    <ellipse cx="35" cy="28" rx="3" ry="4.5" fill="#4E4641"/>
    <circle cx="30" cy="25" r="1.2" fill="${ink}"/>
    <circle cx="40" cy="25" r="1.2" fill="${ink}"/>
  `,
  kiwi_bird: ({ ink }) => `
    ${GROUND(17, 56)}
    <line x1="27" y1="45" x2="26" y2="55" ${S(ink, 2)}/>
    <line x1="34" y1="45" x2="36" y2="55" ${S(ink, 2)}/>
    <ellipse cx="29" cy="36" rx="13" ry="11" fill="#A27954" ${S(ink)}/>
    <circle cx="41" cy="30" r="6" fill="#A27954" ${S(ink, 1.8)}/>
    <path d="M46 31 L58 37" ${S(ink, 2.2)}/>
    <circle cx="42.5" cy="28.5" r="1.2" fill="${ink}"/>
  `,
  llama_alpaca: ({ ink, accent = '#D45249' }) => `
    ${GROUND(19, 56)}
    <rect x="20" y="42" width="4.5" height="12" rx="1.5" fill="#FAF4E6" ${S(ink, 1.7)}/>
    <rect x="35" y="42" width="4.5" height="12" rx="1.5" fill="#FAF4E6" ${S(ink, 1.7)}/>
    <ellipse cx="29" cy="38" rx="12" ry="8" fill="#FAF4E6" ${S(ink)}/>
    <rect x="22" y="32" width="13" height="8" rx="2" fill="${accent}" ${S(ink, 1.4)}/>
    <path d="M36 36 L39 17 L45 18 L42 38 Z" fill="#FAF4E6" ${S(ink, 1.8)}/>
    <ellipse cx="44" cy="17" rx="5.5" ry="4" fill="#FAF4E6" ${S(ink, 1.8)}/>
    <path d="M41 13 L40 7 M44 13 L45 7" ${S(ink, 1.8)}/>
    <circle cx="46" cy="16.5" r="1.1" fill="${ink}"/>
  `,
  toucan: ({ ink }) => `
    ${GROUND(17, 56)}
    <line x1="12" y1="49" x2="52" y2="49" stroke="#8F6748" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M22 48 Q20 26 30 22 Q37 22 38 35 Q38 46 28 49 Z" fill="#3F3938" ${S(ink)}/>
    <path d="M28 24 Q35 25 35 34 Q30 36 27 32 Z" fill="#F2C84B"/>
    <path d="M36 22 Q51 20 55 29 Q47 31 36 29 Z" fill="#EC8C3B" ${S(ink, 1.8)}/>
    <path d="M51 25 Q54 27 55 29 Q51 29 49 28 Z" fill="#D44D3E"/>
    <circle cx="32.5" cy="26" r="1.4" fill="#FAF6EE"/>
  `,
  jaguar: ({ ink }) => `
    ${GROUND(21, 56)}
    <rect x="18" y="42" width="5" height="12" rx="2" fill="#E3AD54" ${S(ink, 1.7)}/>
    <rect x="37" y="42" width="5" height="12" rx="2" fill="#E3AD54" ${S(ink, 1.7)}/>
    <ellipse cx="30" cy="38" rx="14" ry="8.5" fill="#E8B45B" ${S(ink)}/>
    <circle cx="44" cy="29" r="7.5" fill="#EBB962" ${S(ink)}/>
    <circle cx="24" cy="36" r="2" fill="none" ${S(ink, 1.5)}/>
    <circle cx="31" cy="39" r="2" fill="none" ${S(ink, 1.5)}/>
    <circle cx="36" cy="35" r="1.8" fill="none" ${S(ink, 1.5)}/>
    <circle cx="46" cy="28" r="1.2" fill="${ink}"/>
    <path d="M16 38 Q9 34 11 27" fill="none" ${S(ink, 2)}/>
  `,
  bald_eagle: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M10 27 Q21 15 32 25 Q43 15 54 27 Q43 35 32 33 Q21 35 10 27 Z" fill="#7D583F" ${S(ink)}/>
    <ellipse cx="32" cy="38" rx="7" ry="10" fill="#7D583F" ${S(ink, 1.8)}/>
    <path d="M27 47 L32 54 L37 47 Z" fill="#FAF6EE" ${S(ink, 1.6)}/>
    <circle cx="32" cy="21" r="5.5" fill="#FAF6EE" ${S(ink, 1.8)}/>
    <path d="M36 20 Q42 20 41 25 Q37 24 36 23 Z" fill="#EBB844" ${S(ink, 1.5)}/>
    <circle cx="34" cy="20" r="1.1" fill="${ink}"/>
  `,
  bison: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="17" y="42" width="5" height="12" rx="1.5" fill="#78563E" ${S(ink, 1.7)}/>
    <rect x="38" y="42" width="5" height="12" rx="1.5" fill="#78563E" ${S(ink, 1.7)}/>
    <path d="M14 38 Q16 25 28 24 Q42 20 49 32 Q51 42 42 44 H18 Q13 43 14 38 Z" fill="#8C6245" ${S(ink)}/>
    <circle cx="44" cy="33" r="8.5" fill="#63422E" ${S(ink, 1.8)}/>
    <path d="M40 25 Q39 20 43 21 M48 25 Q50 20 46 21" fill="none" stroke="#EFE6D2" stroke-width="2" stroke-linecap="round"/>
    <circle cx="47" cy="32" r="1.1" fill="#FAF6EE"/>
  `,
  moose: ({ ink }) => `
    ${GROUND(21, 56)}
    <line x1="20" y1="41" x2="19" y2="54" ${S(ink, 2.2)}/>
    <line x1="36" y1="41" x2="37" y2="54" ${S(ink, 2.2)}/>
    <ellipse cx="29" cy="36" rx="13" ry="8.5" fill="#7D583F" ${S(ink)}/>
    <ellipse cx="45" cy="28" rx="7.5" ry="4.5" fill="#8B6348" ${S(ink, 1.8)}/>
    <path d="M39 24 Q33 14 27 17 M34 17 L32 11 M42 23 Q46 13 54 16 M47 16 L49 10" fill="none" stroke="#C9A878" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="47" cy="27" r="1.1" fill="${ink}"/>
  `,
  reindeer: ({ ink }) => `
    ${GROUND(20, 56)}
    <line x1="21" y1="42" x2="20" y2="55" ${S(ink, 2)}/>
    <line x1="37" y1="42" x2="38" y2="55" ${S(ink, 2)}/>
    <ellipse cx="29" cy="37" rx="12" ry="7.5" fill="#B5987A" ${S(ink)}/>
    <path d="M36 33 L42 20 L48 23 L42 36 Z" fill="#C7AC8E" ${S(ink, 1.8)}/>
    <path d="M42 20 Q36 11 32 13 M38 14 L38 9 M45 20 Q50 11 55 13 M49 14 L49 9" fill="none" ${S(ink, 1.8)}/>
    <circle cx="46.5" cy="22" r="1.1" fill="${ink}"/>
  `,
  puffin: ({ ink }) => `
    ${GROUND(16, 56)}
    <path d="M27 52 L24 55 H31 M36 52 L34 55 H41" fill="none" stroke="#E07244" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="32" cy="38" rx="11" ry="14" fill="#3B3B40" ${S(ink)}/>
    <ellipse cx="34" cy="40" rx="7.5" ry="10.5" fill="#FAF7F0"/>
    <circle cx="33" cy="23" r="6.5" fill="#FAF7F0" ${S(ink, 1.7)}/>
    <path d="M38 20 Q47 21 47 26 Q42 28 38 26 Z" fill="#E36D40" ${S(ink, 1.6)}/>
    <line x1="41" y1="21" x2="41" y2="27" stroke="#F2C84B" stroke-width="2"/>
    <circle cx="34.5" cy="22" r="1.2" fill="${ink}"/>
  `,
  polar_bear: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="17" y="42" width="6" height="12" rx="2" fill="#F2F6F8" ${S(ink, 1.7)}/>
    <rect x="37" y="42" width="6" height="12" rx="2" fill="#F2F6F8" ${S(ink, 1.7)}/>
    <ellipse cx="30" cy="37" rx="15" ry="10" fill="#FAFBFD" ${S(ink)}/>
    <ellipse cx="47" cy="32" rx="7.5" ry="5.5" fill="#FAFBFD" ${S(ink, 1.8)}/>
    <circle cx="43" cy="26.5" r="2.2" fill="#FAFBFD" ${S(ink, 1.5)}/>
    <circle cx="53.5" cy="32" r="1.6" fill="${ink}"/>
    <circle cx="48" cy="30.5" r="1.1" fill="${ink}"/>
  `,
  whale: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 42 Q12 24 31 24 Q46 24 51 39 L57 33 Q56 44 49 45 Q30 49 12 42 Z" fill="#5D87A6" ${S(ink)}/>
    <path d="M14 42 Q26 47 41 44 Q28 40 16 39 Z" fill="#DCE9EE"/>
    <path d="M27 24 Q25 14 20 13 M27 24 Q29 14 34 13" fill="none" stroke="#76B8C8" stroke-width="2.1" stroke-linecap="round"/>
    <circle cx="20" cy="34" r="1.4" fill="${ink}"/>
  `,
  sea_turtle: ({ ink }) => `
    ${GROUND(21, 56)}
    <ellipse cx="31" cy="36" rx="14" ry="11" fill="#6E9E6E" ${S(ink)}/>
    <polygon points="31,28 38,32 38,40 31,44 24,40 24,32" fill="#8BB97E" ${S(ink, 1.4)}/>
    <ellipse cx="49" cy="35" rx="5.5" ry="4" fill="#8BB97E" ${S(ink, 1.7)}/>
    <ellipse cx="39" cy="24" rx="4" ry="7" transform="rotate(30 39 24)" fill="#7EAE72" ${S(ink, 1.6)}/>
    <ellipse cx="39" cy="48" rx="4" ry="7" transform="rotate(-30 39 48)" fill="#7EAE72" ${S(ink, 1.6)}/>
    <circle cx="51" cy="34" r="1.1" fill="${ink}"/>
  `,
  iberian_lynx: ({ ink }) => `
    ${GROUND(19, 56)}
    <rect x="20" y="42" width="5" height="12" rx="2" fill="#D9A874" ${S(ink, 1.7)}/>
    <rect x="36" y="42" width="5" height="12" rx="2" fill="#D9A874" ${S(ink, 1.7)}/>
    <ellipse cx="30" cy="39" rx="12" ry="8" fill="#DFB07C" ${S(ink)}/>
    <circle cx="42" cy="28" r="7.5" fill="#E6BB88" ${S(ink)}/>
    <polygon points="36,22 37,13 41,21" fill="#D9A874" ${S(ink, 1.5)}/>
    <polygon points="43,21 47,13 48,22" fill="#D9A874" ${S(ink, 1.5)}/>
    <line x1="37" y1="13" x2="36" y2="10" ${S(ink, 1.8)}/>
    <line x1="47" y1="13" x2="48" y2="10" ${S(ink, 1.8)}/>
    <circle cx="26" cy="38" r="1.2" fill="#7D5438"/>
    <circle cx="32" cy="40" r="1.2" fill="#7D5438"/>
    <circle cx="40" cy="27.5" r="1.1" fill="${ink}"/>
    <circle cx="44.5" cy="27.5" r="1.1" fill="${ink}"/>
  `,
  brown_bear: ({ ink }) => `
    ${GROUND(21, 56)}
    <rect x="18" y="42" width="6" height="12" rx="2" fill="#8C6245" ${S(ink, 1.7)}/>
    <rect x="37" y="42" width="6" height="12" rx="2" fill="#8C6245" ${S(ink, 1.7)}/>
    <ellipse cx="30" cy="37" rx="14.5" ry="10.5" fill="#9A6E4E" ${S(ink)}/>
    <circle cx="45" cy="30" r="7.5" fill="#A67958" ${S(ink)}/>
    <circle cx="40" cy="23.5" r="2.5" fill="#8C6245" ${S(ink, 1.5)}/>
    <circle cx="49" cy="24" r="2.5" fill="#8C6245" ${S(ink, 1.5)}/>
    <ellipse cx="48.5" cy="32" rx="3.5" ry="2.5" fill="#D8B692"/>
    <circle cx="46" cy="29" r="1.1" fill="${ink}"/>
  `,
  lemur: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M22 44 Q10 34 15 17 Q18 11 23 14" fill="none" stroke="#FAF6EE" stroke-width="5" stroke-linecap="round"/>
    <path d="M22 44 Q10 34 15 17 Q18 11 23 14" fill="none" stroke="#4A3E38" stroke-width="4.5" stroke-dasharray="3.5 4" stroke-linecap="round"/>
    <ellipse cx="34" cy="41" rx="9" ry="11" fill="#A8A6A1" ${S(ink)}/>
    <circle cx="38" cy="26" r="7" fill="#FAF6EE" ${S(ink, 1.8)}/>
    <circle cx="36" cy="25" r="2.2" fill="#4A3E38"/>
    <circle cx="42" cy="25" r="2.2" fill="#4A3E38"/>
    <circle cx="36" cy="25" r="0.9" fill="#F2B84B"/>
    <circle cx="42" cy="25" r="0.9" fill="#F2B84B"/>
    <circle cx="41" cy="29" r="1.4" fill="#4A3E38"/>
  `,
  penguin: ({ ink }) => `
    ${GROUND(16, 56)}
    <ellipse cx="32" cy="36" rx="11" ry="16" fill="#3B424D" ${S(ink)}/>
    <ellipse cx="32" cy="39" rx="7" ry="12" fill="#FAF7F0"/>
    <polygon points="32,27 40,29 32,31" fill="#E89242" ${S(ink, 1.4)}/>
    <circle cx="29" cy="25" r="1.2" fill="#FAF7F0"/>
    <circle cx="35" cy="25" r="1.2" fill="#FAF7F0"/>
    <ellipse cx="27" cy="53" rx="3.5" ry="1.8" fill="#E89242" ${S(ink, 1.4)}/>
    <ellipse cx="37" cy="53" rx="3.5" ry="1.8" fill="#E89242" ${S(ink, 1.4)}/>
  `,
  peacock: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M12 42 Q12 14 32 14 Q52 14 52 42 Z" fill="#4B9B8E" ${S(ink, 1.8)}/>
    <circle cx="20" cy="26" r="3" fill="#EBB84B" ${S(ink, 1.2)}/>
    <circle cx="32" cy="20" r="3.2" fill="#EBB84B" ${S(ink, 1.2)}/>
    <circle cx="44" cy="26" r="3" fill="#EBB84B" ${S(ink, 1.2)}/>
    <circle cx="25" cy="34" r="2.5" fill="#4672A8"/>
    <circle cx="39" cy="34" r="2.5" fill="#4672A8"/>
    <ellipse cx="32" cy="43" rx="6.5" ry="9" fill="#2F6A9A" ${S(ink, 1.8)}/>
    <circle cx="32" cy="30" r="4.2" fill="#2F6A9A" ${S(ink, 1.6)}/>
    <polygon points="35,29 40,31 35,32" fill="#DFAB4F"/>
  `,
  snow_leopard: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M16 42 Q8 39 10 30" fill="none" stroke="#DCE2E5" stroke-width="4" stroke-linecap="round"/>
    <rect x="19" y="42" width="5" height="12" rx="2" fill="#DCE2E5" ${S(ink, 1.7)}/>
    <rect x="37" y="42" width="5" height="12" rx="2" fill="#DCE2E5" ${S(ink, 1.7)}/>
    <ellipse cx="30" cy="38" rx="14" ry="8.5" fill="#E3E8EA" ${S(ink)}/>
    <circle cx="44" cy="29" r="7.5" fill="#E8ECEE" ${S(ink)}/>
    <circle cx="25" cy="37" r="1.8" fill="none" stroke="#6E7780" stroke-width="1.5"/>
    <circle cx="33" cy="39" r="1.8" fill="none" stroke="#6E7780" stroke-width="1.5"/>
    <circle cx="46" cy="28" r="1.2" fill="${ink}"/>
  `,
  stork: ({ ink }) => `
    ${GROUND(16, 56)}
    <line x1="29" y1="42" x2="28" y2="55" stroke="#D8654C" stroke-width="2" stroke-linecap="round"/>
    <line x1="35" y1="42" x2="36" y2="55" stroke="#D8654C" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="31" cy="36" rx="12" ry="7.5" fill="#FAF7F0" ${S(ink)}/>
    <path d="M21 37 L15 41 L25 41 Z" fill="#3D3835"/>
    <path d="M39 33 Q43 24 41 18" fill="none" stroke="#FAF7F0" stroke-width="4" stroke-linecap="round"/>
    <circle cx="41" cy="17" r="4" fill="#FAF7F0" ${S(ink, 1.7)}/>
    <path d="M44 16 L55 18 L44 19.5 Z" fill="#D8654C" ${S(ink, 1.4)}/>
    <circle cx="42" cy="16.5" r="1" fill="${ink}"/>
  `,
  monarch_butterfly: ({ ink }) => `
    ${GROUND(14, 56)}
    <path d="M32 32 C22 14 8 18 11 31 C13 38 24 38 32 35 Z" fill="#EA8C3E" ${S(ink, 1.9)}/>
    <path d="M32 32 C42 14 56 18 53 31 C51 38 40 38 32 35 Z" fill="#EA8C3E" ${S(ink, 1.9)}/>
    <path d="M32 36 C22 37 14 45 19 50 C24 53 30 47 32 41 Z" fill="#F0A54B" ${S(ink, 1.8)}/>
    <path d="M32 36 C42 37 50 45 45 50 C40 53 34 47 32 41 Z" fill="#F0A54B" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="35" rx="2.5" ry="9" fill="#4A382C"/>
    <circle cx="17" cy="26" r="1.5" fill="#FAF6EE"/>
    <circle cx="47" cy="26" r="1.5" fill="#FAF6EE"/>
  `,
  sakura_tree: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M29 54 Q31 41 28 33 L36 33 Q33 41 35 54 Z" fill="#7D5842" ${S(ink, 1.8)}/>
    <circle cx="22" cy="27" r="10" fill="#F3B3C4" ${S(ink, 1.8)}/>
    <circle cx="41" cy="27" r="10" fill="#F3B3C4" ${S(ink, 1.8)}/>
    <circle cx="32" cy="20" r="11" fill="#F9CDD9" ${S(ink, 1.8)}/>
    <circle cx="26" cy="19" r="2" fill="#FFF7F9"/>
    <circle cx="38" cy="24" r="2" fill="#FFF7F9"/>
  `,
  bamboo_grove: ({ ink }) => `
    ${GROUND(19, 56)}
    <g stroke="${ink}" stroke-width="1.7" fill="#7EAE68">
      <rect x="19" y="14" width="5" height="40" rx="1"/>
      <rect x="29" y="10" width="5.5" height="44" rx="1"/>
      <rect x="40" y="17" width="5" height="37" rx="1"/>
    </g>
    <path d="M19 26 H24 M19 39 H24 M29 22 H34.5 M29 36 H34.5 M40 29 H45 M40 42 H45" ${S(ink, 1.6)}/>
    <path d="M19 22 Q11 19 10 24 Q16 25 19 23 Z M45 25 Q53 22 54 27 Q48 28 45 26 Z" fill="#9BC67E" ${S(ink, 1.4)}/>
  `,
  olive_tree: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M28 54 Q30 42 26 34 L36 34 Q34 42 36 54 Z" fill="#8C6D53" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="25" rx="18" ry="12" fill="#98AC72" ${S(ink)}/>
    <ellipse cx="24" cy="23" rx="9" ry="7" fill="#AEBF86" ${S(ink, 1.5)}/>
    <circle cx="22" cy="28" r="2" fill="#4A5438"/>
    <circle cx="38" cy="23" r="2" fill="#4A5438"/>
    <circle cx="34" cy="30" r="2" fill="#4A5438"/>
  `,
  baobab_tree: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M22 54 Q21 38 24 27 L15 21 M42 54 Q43 38 40 27 L49 21 M24 27 H40" fill="#B5835B" ${S(ink, 2)}/>
    <ellipse cx="18" cy="19" rx="9" ry="5.5" fill="#7A9E5D" ${S(ink, 1.7)}/>
    <ellipse cx="32" cy="15" rx="11" ry="6" fill="#8BB06B" ${S(ink, 1.7)}/>
    <ellipse cx="46" cy="19" rx="9" ry="5.5" fill="#7A9E5D" ${S(ink, 1.7)}/>
  `,
  date_palm_oasis: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="32" cy="52" rx="18" ry="5" fill="#75BFC5" ${S(ink, 1.6)}/>
    <path d="M30 51 Q28 36 33 22" fill="none" stroke="#A6784E" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 51 Q28 36 33 22" fill="none" ${S(ink, 1.8)}/>
    <path d="M33 22 Q20 15 13 24 M33 22 Q22 10 21 15 M33 22 Q45 14 52 24 M33 22 Q43 10 46 15" fill="none" stroke="#6E9E5E" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="31" cy="26" r="2.2" fill="#A65432"/>
    <circle cx="35" cy="26" r="2.2" fill="#A65432"/>
  `,
  saguaro_cactus: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M28 54 V16 A4 4 0 0 1 36 16 V54 Z" fill="#6F9F64" ${S(ink)}/>
    <path d="M28 36 H20 A3 3 0 0 1 17 33 V24 A3 3 0 0 1 23 24 V31 H28" fill="#6F9F64" ${S(ink, 1.8)}/>
    <path d="M36 31 H44 A3 3 0 0 0 47 28 V20 A3 3 0 0 0 41 20 V26 H36" fill="#6F9F64" ${S(ink, 1.8)}/>
    <circle cx="32" cy="12" r="2.5" fill="#E87A88" ${S(ink, 1.2)}/>
  `,
  maple_tree: ({ ink }) => `
    ${GROUND(19, 56)}
    <rect x="29" y="36" width="6" height="18" fill="#7D5842" ${S(ink, 1.8)}/>
    <circle cx="22" cy="28" r="9.5" fill="#D95B43" ${S(ink, 1.8)}/>
    <circle cx="42" cy="28" r="9.5" fill="#E07D42" ${S(ink, 1.8)}/>
    <circle cx="32" cy="20" r="11" fill="#E66944" ${S(ink, 1.8)}/>
    <circle cx="32" cy="26" r="6" fill="#EFA84B" opacity="0.7"/>
  `,
  tulip_field: ({ ink }) => `
    ${GROUND(22, 56)}
    <line x1="20" y1="53" x2="20" y2="30" stroke="#6E9E5E" stroke-width="2.4"/>
    <line x1="32" y1="53" x2="32" y2="24" stroke="#6E9E5E" stroke-width="2.4"/>
    <line x1="44" y1="53" x2="44" y2="30" stroke="#6E9E5E" stroke-width="2.4"/>
    <path d="M15 24 Q15 33 20 33 Q25 33 25 24 L22 27 L20 22 L18 27 Z" fill="#DE584E" ${S(ink, 1.6)}/>
    <path d="M27 18 Q27 27 32 27 Q37 27 37 18 L34 21 L32 16 L30 21 Z" fill="#F0BF4B" ${S(ink, 1.6)}/>
    <path d="M39 24 Q39 33 44 33 Q49 33 49 24 L46 27 L44 22 L42 27 Z" fill="#E589A2" ${S(ink, 1.6)}/>
  `,
  lavender_rows: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M10 53 Q32 34 54 53 Z" fill="#C4D498" ${S(ink, 1.6)}/>
    <path d="M16 50 L24 24 M26 51 L31 20 M38 51 L34 20 M48 50 L41 24" stroke="#6E9464" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="3" ry="6" fill="#9A78BA" ${S(ink, 1.4)}/>
    <ellipse cx="31" cy="19" rx="3.2" ry="6.5" fill="#8966AD" ${S(ink, 1.4)}/>
    <ellipse cx="36" cy="22" rx="3" ry="6" fill="#A687C4" ${S(ink, 1.4)}/>
    <ellipse cx="42" cy="24" rx="3" ry="5.5" fill="#8966AD" ${S(ink, 1.4)}/>
  `,
  rice_terrace: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M8 53 Q32 45 56 53 Z" fill="#74A362" ${S(ink, 1.7)}/>
    <path d="M11 45 Q32 37 53 45 L55 51 Q32 43 9 51 Z" fill="#8BB973" ${S(ink, 1.7)}/>
    <path d="M15 37 Q32 29 49 37 L52 43 Q32 35 12 43 Z" fill="#A6CE86" ${S(ink, 1.7)}/>
    <path d="M20 29 Q32 22 44 29 L48 35 Q32 28 16 35 Z" fill="#C0DF9D" ${S(ink, 1.7)}/>
    <circle cx="48" cy="17" r="4.5" fill="#F2BE52" ${S(ink, 1.4)}/>
  `,
  volcano_plume: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M9 54 L26 23 H38 L55 54 Z" fill="#7D6C65" ${S(ink)}/>
    <path d="M26 23 L29 29 L33 25 L36 30 L38 23 Z" fill="#E3683E"/>
    <circle cx="32" cy="15" r="5" fill="#E8E1D5" ${S(ink, 1.5)}/>
    <circle cx="38" cy="12" r="4.5" fill="#F2ECE2" ${S(ink, 1.5)}/>
    <circle cx="26" cy="13" r="4" fill="#F2ECE2" ${S(ink, 1.5)}/>
  `,
  coral_reef: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M18 52 V34 M18 42 L11 36 M18 39 L24 34" fill="none" stroke="#E06D5D" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 52 V32 M44 41 L37 35 M44 38 L51 33" fill="none" stroke="#E89E52" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="32" cy="24" rx="7" ry="4.5" fill="#52B0BA" ${S(ink, 1.6)}/>
    <polygon points="25,24 19,20 19,28" fill="#52B0BA" ${S(ink, 1.5)}/>
    <circle cx="35" cy="23" r="1" fill="${ink}"/>
  `,
  waterfall_cliff: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M9 54 L14 20 H29 L26 54 Z" fill="#8C7B6B" ${S(ink, 1.8)}/>
    <path d="M39 54 L36 20 H50 L55 54 Z" fill="#7D6E60" ${S(ink, 1.8)}/>
    <rect x="26" y="20" width="12" height="32" fill="#7AC6D4" ${S(ink, 1.6)}/>
    <line x1="30" y1="24" x2="30" y2="48" stroke="#FAF8F2" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="34" y1="27" x2="34" y2="48" stroke="#FAF8F2" stroke-width="1.8" stroke-dasharray="4 3"/>
    <ellipse cx="32" cy="52" rx="14" ry="4" fill="#DCF2F5" ${S(ink, 1.4)}/>
  `,
  mountain_ibex: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M12 54 L22 44 L44 46 L52 54 Z" fill="#A69580" ${S(ink, 1.6)}/>
    <ellipse cx="31" cy="36" rx="12" ry="7.5" fill="#B5926B" ${S(ink, 1.8)}/>
    <line x1="23" y1="42" x2="22" y2="50" ${S(ink, 2.2)}/>
    <line x1="28" y1="42" x2="28" y2="50" ${S(ink, 2.2)}/>
    <line x1="36" y1="42" x2="36" y2="50" ${S(ink, 2.2)}/>
    <line x1="40" y1="42" x2="41" y2="50" ${S(ink, 2.2)}/>
    <circle cx="43" cy="27" r="5.5" fill="#C4A076" ${S(ink, 1.7)}/>
    <path d="M43 22 Q41 11 29 14 Q26 15 24 18" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M45 23 Q44 13 33 16" fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M45 31 L47 34" ${S(ink, 1.5)}/>
    <circle cx="45" cy="26" r="1" fill="${ink}"/>
  `,
  songbird: ({ ink, accent = '#4A77A3' }) => `
    ${GROUND(18, 56)}
    <path d="M14 48 Q32 44 50 42" fill="none" stroke="#7E5A3B" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="33" cy="33" rx="11" ry="7.5" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M27 36 Q33 41 40 36" fill="#FAF4E6"/>
    <polygon points="22,34 10,41 16,33 11,29" fill="${accent}" ${S(ink, 1.6)}/>
    <circle cx="42" cy="27" r="5.5" fill="${accent}" ${S(ink, 1.7)}/>
    <polygon points="47,26 53,28 47,30" fill="#E39E46" ${S(ink, 1.4)}/>
    <circle cx="44" cy="26" r="1.1" fill="#FAF6EE"/>
    <line x1="33" y1="40" x2="32" y2="45" ${S(ink, 1.6)}/>
    <line x1="37" y1="40" x2="37" y2="45" ${S(ink, 1.6)}/>
  `,
  horse_steed: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="30" cy="35" rx="13" ry="7.5" fill="#B97B48" ${S(ink, 1.8)}/>
    <path d="M39 32 L45 20 L51 24 L47 29 L43 35" fill="#B97B48" ${S(ink, 1.7)}/>
    <path d="M43 21 Q39 24 38 30" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M17 34 Q11 38 13 46" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="22" y1="41" x2="21" y2="52" ${S(ink, 2.1)}/>
    <line x1="27" y1="42" x2="27" y2="52" ${S(ink, 2.1)}/>
    <line x1="36" y1="42" x2="36" y2="52" ${S(ink, 2.1)}/>
    <line x1="41" y1="41" x2="43" y2="52" ${S(ink, 2.1)}/>
    <circle cx="47" cy="23" r="1" fill="${ink}"/>
  `
};

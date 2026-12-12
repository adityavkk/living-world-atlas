// Zero-Cross-Cultural-Contradiction Art Builders (Wildlife, Regional Foods, Instruments & Landforms)
// Unified Mizieliński *Maps* Sepia-Ink & Matte Gouache Grammar.

const S = (ink, w = 1.9) =>
  `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const GROUND = (r = 22, y = 55) =>
  `<ellipse cx="32" cy="${y}" rx="${r}" ry="4.5" fill="rgba(78,56,41,0.14)"/>`;

export const EXTRA_BUILDERS = {
  rhinoceros: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="30" cy="36" rx="16" ry="10.5" fill="#9A968E" ${S(ink, 1.9)}/>
    <path d="M24 26 V46 M37 27 V45" stroke="rgba(78,56,41,0.34)" stroke-width="1.5"/>
    <ellipse cx="47" cy="35" rx="7.5" ry="6" fill="#A6A198" ${S(ink, 1.8)}/>
    <polygon points="52,32 57,21 55,34" fill="#EAE0CC" ${S(ink, 1.6)}/>
    <polygon points="48,30 51,24 51,31" fill="#EAE0CC" ${S(ink, 1.4)}/>
    <rect x="19" y="43" width="4.5" height="10" rx="1.5" fill="#8C877E" ${S(ink, 1.6)}/>
    <rect x="27" y="44" width="4.5" height="9" rx="1.5" fill="#8C877E" ${S(ink, 1.6)}/>
    <rect x="37" y="43" width="4.5" height="10" rx="1.5" fill="#8C877E" ${S(ink, 1.6)}/>
    <circle cx="48" cy="33" r="1.1" fill="${ink}"/>
  `,
  arctic_fox: ({ ink }) => `
    ${GROUND(21, 56)}
    <path d="M18 46 Q9 43 11 35 Q13 28 21 35" fill="#F8F9FA" ${S(ink, 1.7)}/>
    <ellipse cx="31" cy="40" rx="12" ry="8" fill="#FAFBFD" ${S(ink, 1.8)}/>
    <circle cx="42" cy="30" r="6.5" fill="#FAFBFD" ${S(ink, 1.8)}/>
    <polygon points="37,25 39,18 43,24" fill="#EFF4F7" ${S(ink, 1.5)}/>
    <polygon points="43,24 47,18 48,25" fill="#EFF4F7" ${S(ink, 1.5)}/>
    <circle cx="45" cy="30" r="1.1" fill="${ink}"/>
    <circle cx="48" cy="32" r="1.3" fill="${ink}"/>
    <line x1="25" y1="47" x2="25" y2="53" ${S(ink, 1.8)}/>
    <line x1="36" y1="47" x2="36" y2="53" ${S(ink, 1.8)}/>
  `,
  hyena_wilddog: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M16 42 Q26 28 42 30 Q47 36 42 44 L17 45 Z" fill="#C49E6E" ${S(ink, 1.8)}/>
    <circle cx="25" cy="37" r="1.8" fill="#634832"/>
    <circle cx="32" cy="35" r="2" fill="#634832"/>
    <circle cx="35" cy="40" r="1.7" fill="#634832"/>
    <circle cx="45" cy="29" r="6" fill="#B58B5B" ${S(ink, 1.8)}/>
    <circle cx="42" cy="23" r="2.6" fill="#8C6640" ${S(ink, 1.4)}/>
    <circle cx="47" cy="23" r="2.6" fill="#8C6640" ${S(ink, 1.4)}/>
    <circle cx="48" cy="29" r="1" fill="${ink}"/>
    <line x1="21" y1="44" x2="20" y2="53" ${S(ink, 2.0)}/>
    <line x1="27" y1="44" x2="27" y2="53" ${S(ink, 2.0)}/>
    <line x1="38" y1="42" x2="38" y2="53" ${S(ink, 2.0)}/>
    <line x1="43" y1="41" x2="44" y2="53" ${S(ink, 2.0)}/>
  `,
  freshwater_fish: ({ ink, accent = '#4B9FC2' }) => `
    ${GROUND(21, 56)}
    <ellipse cx="34" cy="34" rx="16" ry="9.5" fill="${accent}" ${S(ink, 1.9)}/>
    <polygon points="18,34 9,25 11,34 9,43" fill="#E6A94C" ${S(ink, 1.7)}/>
    <path d="M26 25 Q34 18 42 25" fill="#E6A94C" ${S(ink, 1.5)}/>
    <path d="M28 27 V41 M34 25 V43 M40 27 V41" stroke="rgba(255,250,235,0.55)" stroke-width="2"/>
    <circle cx="44" cy="32" r="1.5" fill="#FAF6EE"/>
    <circle cx="44.4" cy="32" r="0.8" fill="${ink}"/>
    <path d="M14 50 Q24 47 34 50 T52 50" fill="none" stroke="#62B2C2" stroke-width="1.8" stroke-linecap="round"/>
  `,
  fruit_bat: ({ ink }) => `
    ${GROUND(19, 56)}
    <circle cx="46" cy="17" r="6" fill="#F2CC6E" ${S(ink, 1.4)}/>
    <path d="M32 33 Q20 19 8 28 Q14 35 16 41 Q23 36 27 40 Q32 45 37 40 Q41 36 48 41 Q50 35 56 28 Q44 19 32 33 Z" fill="#6E5544" ${S(ink, 1.8)}/>
    <ellipse cx="32" cy="35" rx="5.5" ry="7.5" fill="#B57E46" ${S(ink, 1.6)}/>
    <circle cx="32" cy="27" r="4.5" fill="#C98D4E" ${S(ink, 1.6)}/>
    <polygon points="29,23 28,19 31,22" fill="#B57E46" ${S(ink, 1.2)}/>
    <polygon points="35,23 36,19 33,22" fill="#B57E46" ${S(ink, 1.2)}/>
    <circle cx="30.5" cy="27" r="0.9" fill="${ink}"/>
    <circle cx="33.5" cy="27" r="0.9" fill="${ink}"/>
  `,
  rice_pot_feast: ({ ink, accent = '#CE6849' }) => `
    ${GROUND(23, 56)}
    <path d="M12 36 H52 C50 49 42 53 32 53 C22 53 14 49 12 36 Z" fill="${accent}" ${S(ink, 1.9)}/>
    <path d="M14 36 Q32 23 50 36 Z" fill="#F2D27A" ${S(ink, 1.7)}/>
    <circle cx="26" cy="32" r="2.2" fill="#D45D3E"/>
    <circle cx="34" cy="30" r="2.4" fill="#6C9E59"/>
    <circle cx="40" cy="33" r="2.1" fill="#D45D3E"/>
    <path d="M26 21 Q28 16 26 12 M36 20 Q38 15 36 11" fill="none" stroke="rgba(78,56,41,0.45)" stroke-width="1.5" stroke-linecap="round"/>
  `,
  caribbean_sail: ({ ink, accent = '#479BA6' }) => `
    ${GROUND(22, 56)}
    <path d="M12 43 L52 43 L46 51 H18 Z" fill="${accent}" ${S(ink, 1.9)}/>
    <line x1="30" y1="43" x2="30" y2="12" ${S(ink, 2.0)}/>
    <polygon points="30,13 48,39 30,39" fill="#FAF4E6" ${S(ink, 1.7)}/>
    <polygon points="28,18 16,39 28,39" fill="#F2C864" ${S(ink, 1.6)}/>
    <path d="M10 54 Q21 50 32 54 T54 54" fill="none" stroke="#539BAE" stroke-width="2" stroke-linecap="round"/>
  `,
  zither_dulcimer: ({ ink }) => `
    ${GROUND(23, 56)}
    <polygon points="16,24 48,24 54,48 10,48" fill="#C4864B" ${S(ink, 1.9)}/>
    <line x1="18" y1="29" x2="46" y2="29" stroke="#FAF2DC" stroke-width="1.4"/>
    <line x1="16" y1="34" x2="48" y2="34" stroke="#FAF2DC" stroke-width="1.4"/>
    <line x1="14" y1="39" x2="50" y2="39" stroke="#FAF2DC" stroke-width="1.4"/>
    <line x1="13" y1="44" x2="51" y2="44" stroke="#FAF2DC" stroke-width="1.4"/>
    <circle cx="32" cy="36" r="4" fill="#5B3925" ${S(ink, 1.3)}/>
  `,
  folk_lute: ({ ink }) => `
    ${GROUND(20, 56)}
    <line x1="34" y1="12" x2="26" y2="34" ${S('#8C5A37', 4.5)}/>
    <line x1="34" y1="12" x2="26" y2="34" ${S(ink, 1.7)}/>
    <ellipse cx="25" cy="42" rx="10" ry="11" transform="rotate(20 25 42)" fill="#D29456" ${S(ink, 1.9)}/>
    <circle cx="25" cy="41" r="3.4" fill="#4E3524"/>
    <rect x="32" y="9" width="6" height="5" rx="1" transform="rotate(20 35 11)" fill="#8C5A37" ${S(ink, 1.5)}/>
    <circle cx="46" cy="20" r="2.2" fill="#CE6849"/>
    <path d="M48 20 V12 L52 11" fill="none" ${S(ink, 1.5)}/>
  `,
  folk_dance_ribbon: ({ ink, accent = '#D85E48' }) => `
    ${GROUND(21, 56)}
    <circle cx="32" cy="17" r="4.8" fill="#E8C09B" ${S(ink, 1.7)}/>
    <path d="M27 24 H37 L44 45 H20 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M20 45 H44" stroke="#F2C864" stroke-width="2.6"/>
    <path d="M27 26 Q16 20 12 27 Q10 32 16 34" fill="none" stroke="#4E9D9B" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M37 26 Q48 18 52 25 Q54 31 47 33" fill="none" stroke="#EBB94B" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="28" y1="45" x2="26" y2="53" ${S(ink, 1.8)}/>
    <line x1="36" y1="45" x2="38" y2="53" ${S(ink, 1.8)}/>
  `,
  stone_fortress_ruins: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M10 48 Q32 38 54 48 V30 Q32 21 10 30 Z" fill="#C4B69F" ${S(ink, 1.9)}/>
    <path d="M12 36 Q32 28 52 36 M12 42 Q32 34 52 42" fill="none" stroke="rgba(78,56,41,0.34)" stroke-width="1.3" stroke-dasharray="4 3"/>
    <path d="M36 44 L38 18 H44 L46 45 Z" fill="#B5A48B" ${S(ink, 1.8)}/>
    <path d="M25 46 V35 Q28 32 31 35 V46 Z" fill="#5C4430"/>
  `,
  khmer_sanctuary: ({ ink }) => `
    ${GROUND(23, 56)}
    <rect x="11" y="45" width="42" height="8" fill="#B8A388" ${S(ink, 1.8)}/>
    <rect x="17" y="36" width="30" height="9" fill="#C6B196" ${S(ink, 1.8)}/>
    <path d="M24 36 L27 16 L32 10 L37 16 L40 36 Z" fill="#AE967A" ${S(ink, 1.8)}/>
    <line x1="25" y1="26" x2="39" y2="26" ${S(ink, 1.4)}/>
    <line x1="27" y1="20" x2="37" y2="20" ${S(ink, 1.4)}/>
    <rect x="29" y="39" width="6" height="14" fill="#5B422E"/>
  `,
  cliff_headland: ({ ink }) => `
    ${GROUND(24, 56)}
    <path d="M7 51 L13 24 L36 22 L43 37 L47 51 Z" fill="#D4C7AE" ${S(ink, 1.8)}/>
    <path d="M13 24 Q24 19 36 22 L33 27 H14 Z" fill="#7CA664" ${S(ink, 1.5)}/>
    <line x1="22" y1="28" x2="20" y2="48" stroke="rgba(78,56,41,0.34)" stroke-width="1.4"/>
    <line x1="31" y1="27" x2="33" y2="48" stroke="rgba(78,56,41,0.34)" stroke-width="1.4"/>
    <path d="M36 52 Q45 48 56 52" fill="none" stroke="#539BAE" stroke-width="2.4" stroke-linecap="round"/>
  `,
  wooden_canoe: ({ ink }) => `
    <ellipse cx="32" cy="49" rx="23" ry="5" fill="#7FB5C4" opacity="0.52"/>
    <path d="M8 42 Q18 51 32 51 Q46 51 56 42 L52 38 Q42 43 32 43 Q22 43 12 38 Z" fill="#C98A4A" ${S(ink, 1.8)}/>
    <path d="M13 40 Q22 44 32 44 Q42 44 51 40" fill="none" stroke="#9A5F2C" stroke-width="1.4"/>
    <path d="M19 41 L21 45 M32 42 L32 47 M45 41 L43 45" stroke="#7A4820" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="23" y1="20" x2="43" y2="49" stroke="#6E4423" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 45 L47 52 L43 54 L38 48 Z" fill="#D8A062" ${S(ink, 1.3)}/>
    <path d="M12 53 Q24 50 34 53 Q44 56 54 52" fill="none" stroke="#F8F3E6" stroke-width="1.4" stroke-linecap="round"/>
  `,
  oryx_antelope: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="32" cy="39" rx="14" ry="8" fill="#E8DFCE" ${S(ink, 1.8)}/>
    <path d="M22 45 V55 M27 46 V55 M37 46 V55 M42 45 V55" ${S(ink, 1.9)}/>
    <path d="M40 34 L46 25 L50 26 L46 37 Z" fill="#E8DFCE" ${S(ink, 1.7)}/>
    <ellipse cx="49" cy="25" rx="5.2" ry="3.5" fill="#F2EBE0" ${S(ink, 1.7)}/>
    <path d="M46 25 L52 26" stroke="#3D2B1F" stroke-width="1.6"/>
    <path d="M46 22 Q41 11 32 7 M49 22 Q45 10 38 6" fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="51" cy="24.5" r="1.1" fill="${ink}"/>
    <path d="M18 37 Q13 40 12 46" fill="none" stroke="${ink}" stroke-width="1.6"/>
  `,
  river_otter: ({ ink }) => `
    <ellipse cx="32" cy="52" rx="24" ry="6" fill="#7FB5C4" opacity="0.5"/>
    <path d="M12 44 Q22 36 38 38 Q48 40 54 46 Q46 51 32 49 Q18 49 12 44 Z" fill="#7C563C" ${S(ink, 1.8)}/>
    <circle cx="46" cy="36" r="6" fill="#8C6246" ${S(ink, 1.8)}/>
    <ellipse cx="48" cy="38" rx="3.4" ry="2.5" fill="#D8C2A4"/>
    <circle cx="44" cy="31" r="1.8" fill="#7C563C" ${S(ink, 1.3)}/>
    <circle cx="48" cy="35" r="1.2" fill="${ink}"/>
    <circle cx="50" cy="37.5" r="1.2" fill="${ink}"/>
    <path d="M12 44 Q6 43 5 47 Q9 50 15 47" fill="#7C563C" ${S(ink, 1.6)}/>
    <path d="M14 54 Q26 51 38 54 Q48 56 56 53" fill="none" stroke="#F8F3E6" stroke-width="1.5" stroke-linecap="round"/>
  `,
  tapir_mammal: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="31" cy="38" rx="16" ry="10.5" fill="#6F5B4E" ${S(ink, 1.8)}/>
    <path d="M24 28 Q31 27 38 28 L37 47 Q30 48 24 47 Z" fill="#EAE2D2" opacity="0.72"/>
    <path d="M20 46 V55 M26 47 V55 M36 47 V55 M42 46 V55" ${S(ink, 2.2)}/>
    <path d="M44 33 Q52 33 55 40 Q56 43 52 43 Q49 41 46 39 Z" fill="#5D4B3F" ${S(ink, 1.7)}/>
    <ellipse cx="43" cy="29" rx="2.4" ry="3.4" fill="#5D4B3F" ${S(ink, 1.4)}/>
    <circle cx="48" cy="34.5" r="1.2" fill="${ink}"/>
  `,
  leopard_cheetah: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="30" cy="40" rx="15" ry="7.5" fill="#E3B155" ${S(ink, 1.8)}/>
    <path d="M20 46 V55 M25 46 V55 M35 46 V55 M41 46 V55" ${S(ink, 1.9)}/>
    <circle cx="46" cy="33" r="6" fill="#E3B155" ${S(ink, 1.8)}/>
    <circle cx="43" cy="28" r="2" fill="#E3B155" ${S(ink, 1.4)}/>
    <circle cx="49" cy="28" r="2" fill="#E3B155" ${S(ink, 1.4)}/>
    <circle cx="48" cy="32.5" r="1.1" fill="${ink}"/>
    <circle cx="24" cy="39" r="1.5" fill="#5A3C24"/><circle cx="30" cy="37" r="1.5" fill="#5A3C24"/>
    <circle cx="35" cy="40" r="1.5" fill="#5A3C24"/><circle cx="27" cy="42" r="1.4" fill="#5A3C24"/>
    <circle cx="33" cy="43" r="1.4" fill="#5A3C24"/>
    <path d="M15 39 Q8 34 11 26" fill="none" stroke="#E3B155" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M15 39 Q8 34 11 26" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>
  `,
  red_fox: ({ ink }) => `
    ${GROUND(20, 56)}
    <ellipse cx="30" cy="42" rx="13" ry="7.5" fill="#D56C34" ${S(ink, 1.8)}/>
    <path d="M18 42 Q8 40 9 32 Q13 30 19 36 Z" fill="#D56C34" ${S(ink, 1.6)}/>
    <path d="M9 32 Q12 30 14 33 L11 36 Z" fill="#FAF4E8"/>
    <path d="M22 48 V55 M27 48 V55 M34 48 V55 M39 48 V55" stroke="#3D2B1F" stroke-width="2" stroke-linecap="round"/>
    <path d="M38 35 L46 27 L54 35 L45 40 Z" fill="#D56C34" ${S(ink, 1.7)}/>
    <path d="M40 31 L42 22 L46 28 Z M46 28 L50 22 L51 31 Z" fill="#D56C34" ${S(ink, 1.5)}/>
    <path d="M42 38 L52 35 L46 40 Z" fill="#FAF4E8"/>
    <circle cx="53.5" cy="35" r="1.3" fill="${ink}"/>
    <circle cx="47.5" cy="33" r="1.1" fill="${ink}"/>
  `,
  bodhran_frame_drum: ({ ink, accent }) => `
    ${GROUND(18, 56)}
    <circle cx="31" cy="33" r="17" fill="#8C532C" ${S(ink, 1.9)}/>
    <circle cx="31" cy="33" r="13.5" fill="#EFE0BE" ${S(ink, 1.5)}/>
    <circle cx="31" cy="33" r="8.5" fill="none" stroke="${accent || '#4F8457'}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <line x1="19" y1="45" x2="49" y2="17" stroke="#5E371B" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="49" cy="17" r="2.2" fill="#C98A4A" ${S(ink, 1.2)}/>
    <circle cx="19" cy="45" r="2.2" fill="#C98A4A" ${S(ink, 1.2)}/>
  `,
  bell_carillon: ({ ink, secondary }) => `
    ${GROUND(20, 56)}
    <rect x="11" y="14" width="42" height="4.5" rx="2" fill="#7D5234" ${S(ink, 1.7)}/>
    <path d="M16 18 V24 M32 18 V23 M48 18 V24" ${S(ink, 1.8)}/>
    <path d="M12 37 Q13 24 16 24 Q19 24 20 37 Z" fill="${secondary || '#DFAB4F'}" ${S(ink, 1.6)}/>
    <path d="M25 43 Q27 23 32 23 Q37 23 39 43 Z" fill="#E8BE65" ${S(ink, 1.8)}/>
    <path d="M44 37 Q45 24 48 24 Q51 24 52 37 Z" fill="${secondary || '#DFAB4F'}" ${S(ink, 1.6)}/>
    <circle cx="16" cy="39" r="1.6" fill="${ink}"/><circle cx="32" cy="45" r="2.1" fill="${ink}"/><circle cx="48" cy="39" r="1.6" fill="${ink}"/>
  `,
  cornmeal_bowl: ({ ink, accent }) => `
    ${GROUND(21, 55)}
    <path d="M13 33 H51 Q49 50 32 51 Q15 50 13 33 Z" fill="${accent || '#B85C3A'}" ${S(ink, 1.9)}/>
    <ellipse cx="32" cy="33" rx="19" ry="6" fill="#F0CE74" ${S(ink, 1.7)}/>
    <circle cx="26" cy="32" r="3" fill="#E5B954"/><circle cx="35" cy="33" r="3.4" fill="#F7DC8C"/>
    <circle cx="39" cy="31" r="2.3" fill="#6F9A58"/>
    <path d="M25 22 Q23 17 26 13 M33 21 Q31 15 34 11 M41 22 Q39 17 42 13" fill="none" stroke="rgba(78,56,41,0.45)" stroke-width="1.6" stroke-linecap="round"/>
  `,
  megalith_trilithon: ({ ink }) => `
    ${GROUND(24, 56)}
    <rect x="13" y="23" width="11" height="30" rx="1.5" fill="#C9BCA4" ${S(ink, 1.8)}/>
    <rect x="40" y="23" width="11" height="30" rx="1.5" fill="#BEB097" ${S(ink, 1.8)}/>
    <rect x="9" y="15" width="46" height="10" rx="2" fill="#D8CCB5" ${S(ink, 1.9)}/>
    <path d="M17 31 V46 M45 29 V45 M21 20 H44" stroke="rgba(78,56,41,0.3)" stroke-width="1.3" stroke-linecap="round"/>
  `,
  statue_monument: ({ ink, secondary }) => `
    ${GROUND(20, 56)}
    <rect x="17" y="45" width="30" height="8" rx="1" fill="#C9BEA8" ${S(ink, 1.8)}/>
    <rect x="22" y="34" width="20" height="11" fill="#DDD3BE" ${S(ink, 1.7)}/>
    <path d="M27 34 L29 20 L35 20 L37 34 Z" fill="${secondary || '#8FA89B'}" ${S(ink, 1.7)}/>
    <circle cx="32" cy="15.5" r="4.2" fill="${secondary || '#8FA89B'}" ${S(ink, 1.7)}/>
    <line x1="35" y1="22" x2="42" y2="14" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>
  `,
  museum_hall: ({ ink, accent }) => `
    ${GROUND(24, 56)}
    <rect x="10" y="47" width="44" height="5" fill="#D5C8B2" ${S(ink, 1.7)}/>
    <rect x="13" y="26" width="38" height="21" fill="#F0E6D2" ${S(ink, 1.7)}/>
    <path d="M10 26 L32 13 L54 26 Z" fill="${accent || '#C47B5B'}" ${S(ink, 1.9)}/>
    <line x1="19" y1="27" x2="19" y2="46" ${S(ink, 2.2)}/><line x1="27.5" y1="27" x2="27.5" y2="46" ${S(ink, 2.2)}/>
    <line x1="36.5" y1="27" x2="36.5" y2="46" ${S(ink, 2.2)}/><line x1="45" y1="27" x2="45" y2="46" ${S(ink, 2.2)}/>
  `,
  artisan_loom: ({ ink, accent, secondary }) => `
    ${GROUND(22, 56)}
    <rect x="13" y="13" width="38" height="39" rx="2" fill="none" stroke="#7A4C2A" stroke-width="3.2"/>
    <rect x="18" y="24" width="28" height="23" fill="${accent || '#C95A49'}" ${S(ink, 1.5)}/>
    <path d="M18 30 H46 M18 36 H46 M18 42 H46" stroke="${secondary || '#E8C56E'}" stroke-width="2.4"/>
    <path d="M23 15 V24 M29 15 V24 M35 15 V24 M41 15 V24" stroke="#B8A386" stroke-width="1.4"/>
    <line x1="9" y1="26" x2="55" y2="26" stroke="#5C381D" stroke-width="2.4" stroke-linecap="round"/>
  `,
  coastal_lighthouse: ({ ink, accent }) => `
    ${GROUND(22, 56)}
    <path d="M25 52 L28 21 H36 L39 52 Z" fill="#FAF4E8" ${S(ink, 1.8)}/>
    <path d="M27.2 30 H36.8 L37.6 37 H26.4 Z" fill="${accent || '#C94B3E'}"/>
    <rect x="27" y="14" width="10" height="7" fill="#F2D178" ${S(ink, 1.6)}/>
    <path d="M25 14 L32 8 L39 14 Z" fill="${accent || '#C94B3E'}" ${S(ink, 1.7)}/>
    <path d="M12 52 Q22 49 32 52 Q42 55 52 52" fill="none" stroke="#5C9CB0" stroke-width="2" stroke-linecap="round"/>
  `,
  waterfall_pool: ({ ink }) => `
    <ellipse cx="32" cy="51" rx="22" ry="6" fill="#68A9B8" ${S(ink, 1.5)}/>
    <path d="M10 49 L14 19 L27 17 L26 48 Z M54 49 L50 19 L37 17 L38 48 Z" fill="#8C9C74" ${S(ink, 1.8)}/>
    <path d="M25 18 H39 L41 49 H23 Z" fill="#A6DCE6" ${S(ink, 1.5)}/>
    <path d="M29 22 V45 M35 24 V46" stroke="#FAF8F0" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="32" cy="49" rx="10" ry="3" fill="#FAF8F0" opacity="0.85"/>
  `,
  stone_arch_bridge: ({ ink }) => `
    <ellipse cx="32" cy="53" rx="25" ry="5" fill="#7FB5C4" opacity="0.55"/>
    <path d="M7 48 V31 Q32 16 57 31 V48 H44 Q43 32 32 32 Q21 32 20 48 Z" fill="#D5C7AE" ${S(ink, 1.9)}/>
    <path d="M7 31 Q32 16 57 31" fill="none" stroke="#9B8970" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M18 48 Q21 30 32 30 Q43 30 46 48" fill="none" stroke="${ink}" stroke-width="1.6"/>
    <path d="M11 38 H18 M46 38 H53 M25 25 L26 29 M39 25 L38 29" stroke="rgba(78,56,41,0.38)" stroke-width="1.2"/>
    <path d="M13 52 Q24 50 34 52 Q44 54 53 51" fill="none" stroke="#F8F3E6" stroke-width="1.5" stroke-linecap="round"/>
  `,
  tropical_parrot: ({ ink, accent, secondary }) => `
    ${GROUND(16, 56)}
    <path d="M14 48 Q32 45 50 47" fill="none" stroke="#7A5233" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26 42 L20 55 L26 53 L30 43 Z" fill="#3B8C6E" ${S(ink, 1.5)}/>
    <ellipse cx="32" cy="34" rx="8.5" ry="12" transform="rotate(-12 32 34)" fill="${accent || '#D64F3C'}" ${S(ink, 1.8)}/>
    <path d="M27 31 Q34 29 37 41 Q30 43 26 38 Z" fill="#46965E" ${S(ink, 1.4)}/>
    <circle cx="35" cy="21" r="6.5" fill="${accent || '#D64F3C'}" ${S(ink, 1.8)}/>
    <path d="M40 19 Q47 19 46 25 Q43 24 40 23 Z" fill="${secondary || '#E8BE54'}" ${S(ink, 1.5)}/>
    <circle cx="37" cy="20" r="1.3" fill="${ink}"/>
    <path d="M29 45 V48 M34 45 V48" ${S(ink, 1.8)}/>
  `,
  hummingbird: ({ ink, accent }) => `
    <path d="M44 43 Q48 34 55 32 Q53 41 47 45 Z" fill="${accent || '#E05B52'}" ${S(ink, 1.5)}/>
    <path d="M47 45 Q55 43 58 49 Q50 51 46 47 Z" fill="#EC7A6E" ${S(ink, 1.4)}/>
    <circle cx="48" cy="43" r="2.2" fill="#F2D16B"/>
    <path d="M23 33 Q12 18 19 13 Q26 17 28 29 Z" fill="#4FA68C" opacity="0.88" ${S(ink, 1.5)}/>
    <path d="M26 32 Q19 16 26 11 Q32 16 32 29 Z" fill="#388B72" ${S(ink, 1.6)}/>
    <ellipse cx="31" cy="33" rx="8.5" ry="5" transform="rotate(-16 31 33)" fill="#2F8E6E" ${S(ink, 1.7)}/>
    <circle cx="38" cy="29" r="4.5" fill="#297B60" ${S(ink, 1.7)}/>
    <line x1="42" y1="30" x2="50" y2="39" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M23 36 Q13 43 8 51 M24 38 Q16 47 14 54" fill="none" stroke="#1E5E49" stroke-width="2" stroke-linecap="round"/>
    <circle cx="39.2" cy="28.2" r="1.1" fill="#FAF6EE"/>
  `,
  giant_tortoise: ({ ink }) => `
    ${GROUND(23, 56)}
    <path d="M19 46 V54 M26 47 V54 M38 47 V54 M44 46 V54" stroke="#6E6659" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M19 46 V54 M26 47 V54 M38 47 V54 M44 46 V54" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M14 45 Q15 21 32 21 Q49 21 50 45 Z" fill="#6F6755" ${S(ink, 1.9)}/>
    <path d="M22 26 L26 35 L38 35 L42 26 M26 35 L22 44 M38 35 L42 44 M32 21 V35" fill="none" stroke="rgba(250,244,230,0.34)" stroke-width="1.4"/>
    <path d="M47 41 Q54 39 56 34 Q57 31 53 31 Q49 32 47 36 Z" fill="#7D7563" ${S(ink, 1.7)}/>
    <circle cx="54" cy="33" r="1.1" fill="${ink}"/>
  `,
  red_deer: ({ ink }) => `
    ${GROUND(22, 56)}
    <ellipse cx="30" cy="40" rx="14" ry="7.8" fill="#A9643A" ${S(ink, 1.8)}/>
    <path d="M21 46 V55 M26 47 V55 M35 47 V55 M40 46 V55" ${S(ink, 1.9)}/>
    <path d="M38 35 L44 25 L48 26 L44 38 Z" fill="#9A5831" ${S(ink, 1.7)}/>
    <ellipse cx="47" cy="25" rx="4.8" ry="3.4" fill="#B56E42" ${S(ink, 1.7)}/>
    <path d="M45 22 L42 12 M42 15 L37 12 M42 12 L45 8 M48 22 L52 12 M50 15 L55 13 M52 12 L49 8" fill="none" stroke="#5A3A22" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="49" cy="24.5" r="1.1" fill="${ink}"/>
    <ellipse cx="16.5" cy="39" rx="2.5" ry="3.5" fill="#E6D5B8"/>
  `,
  bird_of_paradise: ({ ink, accent, secondary }) => `
    ${GROUND(18, 56)}
    <path d="M12 46 Q32 43 52 46" fill="none" stroke="#6E492D" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M28 36 Q14 39 8 50 M27 38 Q15 44 12 54 M29 39 Q18 47 18 56" fill="none" stroke="${accent || '#D85E34'}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M29 37 Q17 42 13 51" fill="none" stroke="${secondary || '#F2C14E'}" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="35" cy="34" rx="9" ry="6.5" transform="rotate(-14 35 34)" fill="#8B4A2B" ${S(ink, 1.7)}/>
    <circle cx="42" cy="24" r="5.5" fill="${secondary || '#F2C14E'}" ${S(ink, 1.7)}/>
    <path d="M39 27 Q43 29 46 27 Q44 31 40 31 Z" fill="#3B8D63"/>
    <path d="M47 23 L54 25 L47 26.5 Z" fill="#A6B7C4" ${S(ink, 1.3)}/>
    <circle cx="44" cy="23.5" r="1.1" fill="${ink}"/>
    <path d="M33 40 V45 M37 40 V45" ${S(ink, 1.7)}/>
  `,
  raptor_hawk: ({ ink }) => `
    ${GROUND(18, 56)}
    <path d="M18 49 Q32 45 46 49" fill="none" stroke="#8C7B68" stroke-width="3" stroke-linecap="round"/>
    <path d="M24 38 L13 24 L27 29 Z M40 38 L51 24 L37 29 Z" fill="#6F4C32" ${S(ink, 1.7)}/>
    <ellipse cx="32" cy="34" rx="8.5" ry="11.5" fill="#8C5F3C" ${S(ink, 1.8)}/>
    <path d="M28 33 Q32 39 36 33" fill="none" stroke="#D8B888" stroke-width="1.6"/>
    <circle cx="32" cy="21" r="5.8" fill="#7C5335" ${S(ink, 1.8)}/>
    <path d="M36 20 Q42 20 41 25 Q38 24 36 23 Z" fill="#DFAD4A" ${S(ink, 1.4)}/>
    <circle cx="34.2" cy="20" r="1.1" fill="#FAF6EE"/>
    <path d="M29 44 V48 M35 44 V48" stroke="#DFAD4A" stroke-width="2" stroke-linecap="round"/>
  `,
  stepped_mound: ({ ink }) => `
    ${GROUND(25, 56)}
    <path d="M9 52 L14 42 H50 L55 52 Z" fill="#8D8475" ${S(ink, 1.8)}/>
    <path d="M15 42 L20 33 H44 L49 42 Z" fill="#9E9484" ${S(ink, 1.8)}/>
    <path d="M21 33 L25 25 H39 L43 33 Z" fill="#B0A694" ${S(ink, 1.8)}/>
    <rect x="29" y="25" width="6" height="27" fill="#7A7060" opacity="0.55"/>
    <path d="M13 38 Q9 32 13 28 M51 38 Q55 32 51 28" fill="none" stroke="#5A8B4E" stroke-width="2" stroke-linecap="round"/>
  `,
  clock_tower: ({ ink, secondary }) => `
    ${GROUND(20, 56)}
    <rect x="22" y="45" width="20" height="8" fill="#C4C9CE" ${S(ink, 1.7)}/>
    <path d="M25 45 L27 21 H37 L39 45 Z" fill="#DCE1E6" ${S(ink, 1.8)}/>
    <path d="M24 21 L32 10 L40 21 Z" fill="#8C97A3" ${S(ink, 1.8)}/>
    <line x1="32" y1="6" x2="32" y2="10" ${S(ink, 1.6)}/>
    <circle cx="32" cy="29" r="4.5" fill="#FAF6EE" ${S(ink, 1.5)}/>
    <path d="M32 29 V26.5 M32 29 L34.2 30" ${S(ink, 1.3)}/>
    <rect x="29.5" y="38" width="5" height="7" rx="2" fill="${secondary || '#6E5A48'}"/>
  `,
  white_villa: ({ ink, secondary }) => `
    ${GROUND(24, 56)}
    <path d="M11 50 Q11 33 21 32 Q25 20 36 22 Q45 23 47 34 Q54 35 53 50 Z" fill="#FAF6EE" ${S(ink, 1.9)}/>
    <path d="M27 22 Q32 14 37 22 Z" fill="#F2EAD9" ${S(ink, 1.6)}/>
    <path d="M18 50 V41 Q21 38 24 41 V50 Z" fill="#4E7C94" ${S(ink, 1.4)}/>
    <path d="M30 50 V38 Q34 34 38 38 V50 Z" fill="#4E7C94" ${S(ink, 1.4)}/>
    <circle cx="44" cy="40" r="2.8" fill="${secondary || '#E0A850'}" ${S(ink, 1.3)}/>
    <path d="M9 53 Q22 50 34 53 Q46 56 56 52" fill="none" stroke="#64A3B5" stroke-width="1.8" stroke-linecap="round"/>
  `
};

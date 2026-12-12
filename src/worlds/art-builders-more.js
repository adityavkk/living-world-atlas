// Extended Mizieliński Sepia-Ink & Gouache Art Builders (Instruments, Regional Foods & Neutral Heritage)

const S = (ink, w = 1.9) =>
  `stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const GROUND = (r = 22, y = 55) =>
  `<ellipse cx="32" cy="${y}" rx="${r}" ry="4.5" fill="rgba(78,56,41,0.14)"/>`;

export const MORE_BUILDERS = {
  pipe_organ: ({ ink }) => `
    ${GROUND(22, 56)}
    <rect x="13" y="34" width="38" height="19" rx="2" fill="#8C593A" ${S(ink, 1.8)}/>
    <rect x="17" y="16" width="4" height="20" fill="#E3BC66" ${S(ink, 1.5)}/>
    <rect x="23" y="11" width="4.5" height="25" fill="#ECD082" ${S(ink, 1.5)}/>
    <rect x="29.5" y="8" width="5" height="28" fill="#F2DC96" ${S(ink, 1.6)}/>
    <rect x="36.5" y="11" width="4.5" height="25" fill="#ECD082" ${S(ink, 1.5)}/>
    <rect x="43" y="16" width="4" height="20" fill="#E3BC66" ${S(ink, 1.5)}/>
    <rect x="21" y="42" width="22" height="5" rx="1" fill="#FAF4E6" ${S(ink, 1.4)}/>
  `,
  thumb_piano: ({ ink, accent = '#C96846' }) => `
    ${GROUND(19, 56)}
    <rect x="17" y="15" width="30" height="37" rx="8" fill="#B87A4B" ${S(ink, 1.9)}/>
    <circle cx="32" cy="39" r="5.5" fill="#5A3925" ${S(ink, 1.5)}/>
    <rect x="19" y="21" width="26" height="4" fill="${accent}" ${S(ink, 1.4)}/>
    <line x1="23" y1="21" x2="23" y2="33" stroke="#DCE2E6" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="27.5" y1="21" x2="27.5" y2="36" stroke="#DCE2E6" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="32" y1="21" x2="32" y2="38" stroke="#DCE2E6" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="36.5" y1="21" x2="36.5" y2="36" stroke="#DCE2E6" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="41" y1="21" x2="41" y2="33" stroke="#DCE2E6" stroke-width="2.1" stroke-linecap="round"/>
  `,
  marimba_xylophone: ({ ink, accent = '#C96444' }) => `
    ${GROUND(24, 56)}
    <path d="M10 38 H54" ${S(ink, 2.2)}/>
    <line x1="15" y1="38" x2="15" y2="52" ${S(ink, 2)}/>
    <line x1="49" y1="38" x2="49" y2="52" ${S(ink, 2)}/>
    <rect x="12" y="25" width="6.5" height="14" rx="1.5" fill="#B86B3E" ${S(ink, 1.5)}/>
    <rect x="20" y="27" width="6.5" height="12" rx="1.5" fill="#C97E4B" ${S(ink, 1.5)}/>
    <rect x="28" y="28.5" width="6.5" height="10.5" rx="1.5" fill="#D89458" ${S(ink, 1.5)}/>
    <rect x="36" y="30" width="6.5" height="9" rx="1.5" fill="#E3AA66" ${S(ink, 1.5)}/>
    <rect x="44" y="31.5" width="6.5" height="7.5" rx="1.5" fill="#ECC078" ${S(ink, 1.5)}/>
    <circle cx="15" cy="44" r="3.5" fill="${accent}" ${S(ink, 1.3)}/>
    <circle cx="23" cy="43.5" r="3" fill="${accent}" ${S(ink, 1.3)}/>
    <circle cx="31" cy="43" r="2.6" fill="${accent}" ${S(ink, 1.3)}/>
    <line x1="18" y1="15" x2="32" y2="23" ${S(ink, 1.6)}/>
    <circle cx="33" cy="23.5" r="2.2" fill="#E3684B"/>
  `,
  bamboo_flute_organ: ({ ink }) => `
    ${GROUND(20, 56)}
    <rect x="22" y="13" width="4" height="39" rx="2" fill="#D8BA74" ${S(ink, 1.6)}/>
    <rect x="27" y="9" width="4.5" height="43" rx="2" fill="#E5CB88" ${S(ink, 1.6)}/>
    <rect x="32.5" y="12" width="4.5" height="40" rx="2" fill="#D8BA74" ${S(ink, 1.6)}/>
    <rect x="38" y="18" width="4" height="34" rx="2" fill="#C9AA64" ${S(ink, 1.6)}/>
    <rect x="20" y="34" width="24" height="7" rx="3" fill="#8C593A" ${S(ink, 1.6)}/>
    <circle cx="48" cy="18" r="2.2" fill="#CE6849"/>
    <path d="M50 18 V11 L54 10" fill="none" ${S(ink, 1.5)}/>
  `,
  alpine_horn: ({ ink, accent = '#C95444' }) => `
    ${GROUND(22, 56)}
    <path d="M13 18 L43 44 Q49 48 53 41 Q55 37 50 34 Q46 37 42 35 L15 15 Z" fill="#C98A4E" ${S(ink, 1.8)}/>
    <ellipse cx="51.5" cy="37.5" rx="3.5" ry="5.5" transform="rotate(28 51.5 37.5)" fill="#5B3A24" ${S(ink, 1.5)}/>
    <line x1="25" y1="26" x2="22" y2="30" stroke="${accent}" stroke-width="2.5"/>
    <line x1="35" y1="34" x2="32" y2="38" stroke="${accent}" stroke-width="2.5"/>
  `,
  celtic_harp: ({ ink }) => `
    ${GROUND(20, 56)}
    <path d="M22 52 L19 14 Q36 12 45 25 L32 52 Z" fill="none" stroke="#CFA048" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 52 L19 14 Q36 12 45 25 L32 52 Z" fill="none" ${S(ink, 1.8)}/>
    <line x1="24" y1="16" x2="25" y2="49" stroke="#FAF2DC" stroke-width="1.3"/>
    <line x1="29" y1="16" x2="28" y2="49" stroke="#FAF2DC" stroke-width="1.3"/>
    <line x1="34" y1="18" x2="31" y2="49" stroke="#FAF2DC" stroke-width="1.3"/>
    <line x1="39" y1="21" x2="34" y2="45" stroke="#FAF2DC" stroke-width="1.3"/>
  `,
  bandura_lute: ({ ink, accent = '#4B7EB0' }) => `
    ${GROUND(21, 56)}
    <path d="M26 12 H36 L44 26 C50 38 44 52 30 52 C17 52 14 40 20 27 Z" fill="#C48549" ${S(ink, 1.9)}/>
    <circle cx="31" cy="36" r="5" fill="#4E3524" ${S(ink, 1.4)}/>
    <line x1="28" y1="15" x2="26" y2="48" stroke="#FAF2DC" stroke-width="1.2"/>
    <line x1="32" y1="15" x2="31" y2="48" stroke="#FAF2DC" stroke-width="1.2"/>
    <line x1="36" y1="19" x2="36" y2="47" stroke="#FAF2DC" stroke-width="1.2"/>
    <path d="M22 46 Q31 50 40 46" fill="none" stroke="${accent}" stroke-width="2"/>
  `,
  folk_music_notes: ({ ink, accent = '#CE6849' }) => `
    ${GROUND(21, 56)}
    <rect x="14" y="16" width="36" height="32" rx="6" fill="#FAF2DF" ${S(ink, 1.8)}/>
    <line x1="19" y1="25" x2="45" y2="25" stroke="rgba(78,56,41,0.34)" stroke-width="1.3"/>
    <line x1="19" y1="32" x2="45" y2="32" stroke="rgba(78,56,41,0.34)" stroke-width="1.3"/>
    <line x1="19" y1="39" x2="45" y2="39" stroke="rgba(78,56,41,0.34)" stroke-width="1.3"/>
    <circle cx="25" cy="38" r="4" fill="${accent}" ${S(ink, 1.5)}/>
    <circle cx="38" cy="35" r="4" fill="#DFAB4F" ${S(ink, 1.5)}/>
    <path d="M29 38 V22 L42 19 V35" fill="none" ${S(ink, 2.0)}/>
  `,
  smorrebrod_plate: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="32" cy="46" rx="22" ry="7" fill="#FAF5E8" ${S(ink, 1.7)}/>
    <rect x="16" y="34" width="32" height="10" rx="3" fill="#7D5438" ${S(ink, 1.8)}/>
    <path d="M18 34 Q25 27 32 33 Q39 27 46 34 Z" fill="#79AD63" ${S(ink, 1.5)}/>
    <circle cx="26" cy="29" r="3.8" fill="#E37C63" ${S(ink, 1.4)}/>
    <circle cx="36" cy="28" r="4" fill="#F2C85B" ${S(ink, 1.4)}/>
    <circle cx="42" cy="31" r="2.6" fill="#FAF6EE" ${S(ink, 1.2)}/>
  `,
  chocolate_bar: ({ ink, accent = '#C94E44' }) => `
    ${GROUND(20, 56)}
    <rect x="18" y="13" width="28" height="39" rx="3" fill="#6B4229" ${S(ink, 1.9)}/>
    <rect x="21" y="16" width="10" height="8" rx="1" fill="#825336" ${S(ink, 1.2)}/>
    <rect x="33" y="16" width="10" height="8" rx="1" fill="#825336" ${S(ink, 1.2)}/>
    <rect x="21" y="26" width="10" height="8" rx="1" fill="#825336" ${S(ink, 1.2)}/>
    <rect x="33" y="26" width="10" height="8" rx="1" fill="#825336" ${S(ink, 1.2)}/>
    <path d="M17 34 H47 V52 H17 Z" fill="${accent}" ${S(ink, 1.8)}/>
    <path d="M17 34 L25 38 L32 34 L39 38 L47 34" fill="#EFE4CC" ${S(ink, 1.4)}/>
  `,
  bavarian_pretzel: ({ ink }) => `
    ${GROUND(22, 56)}
    <path d="M16 42 C10 31 15 16 27 16 C35 16 37 25 32 33 C27 41 21 46 16 42 Z" fill="none" stroke="#B87033" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M48 42 C54 31 49 16 37 16 C29 16 27 25 32 33 C37 41 43 46 48 42 Z" fill="none" stroke="#C87E3D" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M16 42 C10 31 15 16 27 16 C35 16 37 25 32 33 C27 41 21 46 16 42 Z" fill="none" ${S(ink, 1.7)}/>
    <path d="M48 42 C54 31 49 16 37 16 C29 16 27 25 32 33 C37 41 43 46 48 42 Z" fill="none" ${S(ink, 1.7)}/>
    <circle cx="22" cy="19" r="1.3" fill="#FAF6EE"/>
    <circle cx="42" cy="19" r="1.3" fill="#FAF6EE"/>
    <circle cx="32" cy="33" r="1.4" fill="#FAF6EE"/>
  `,
  seafood_bowl: ({ ink, accent = '#4B96AC' }) => `
    ${GROUND(22, 56)}
    <path d="M12 34 H52 C50 48 42 52 32 52 C22 52 14 48 12 34 Z" fill="${accent}" ${S(ink, 1.9)}/>
    <ellipse cx="32" cy="34" rx="20" ry="6" fill="#FAF3E2" ${S(ink, 1.6)}/>
    <ellipse cx="30" cy="32" rx="9" ry="4.5" fill="#E3896B" ${S(ink, 1.5)}/>
    <polygon points="39,32 45,28 45,36" fill="#E3896B" ${S(ink, 1.4)}/>
    <circle cx="24" cy="35" r="3" fill="#7FB069" ${S(ink, 1.2)}/>
    <circle cx="38" cy="36" r="2.6" fill="#F2C85B" ${S(ink, 1.2)}/>
  `,
  waltz_music: ({ ink, accent = '#C95444' }) => `
    ${GROUND(22, 56)}
    <path d="M15 44 Q28 22 49 26" fill="none" stroke="#E5BA58" stroke-width="4" stroke-linecap="round"/>
    <path d="M18 49 Q34 33 50 44" fill="none" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="22" cy="24" r="4" fill="${accent}" ${S(ink, 1.5)}/>
    <path d="M26 24 V12 L38 10 V22" fill="none" ${S(ink, 1.9)}/>
    <circle cx="34" cy="22" r="4" fill="#E5BA58" ${S(ink, 1.5)}/>
    <polygon points="46,16 48,19 51,19 48.5,21 49.5,24 46,22 42.5,24 43.5,21 41,19 44,19" fill="#EBB94B"/>
  `,
  lantern_parade_europe: ({ ink, accent = '#4B78A6' }) => `
    ${GROUND(19, 56)}
    <line x1="32" y1="8" x2="32" y2="16" ${S(ink, 1.8)}/>
    <polygon points="22,16 42,16 46,44 18,44" fill="#F6E5B2" ${S(ink, 1.8)}/>
    <polygon points="24,16 40,16 32,10" fill="${accent}" ${S(ink, 1.6)}/>
    <rect x="20" y="44" width="24" height="5" rx="1.5" fill="${accent}" ${S(ink, 1.6)}/>
    <circle cx="32" cy="30" r="6.5" fill="#F2B84B" ${S(ink, 1.4)}/>
    <line x1="25" y1="21" x2="39" y2="21" stroke="${accent}" stroke-width="1.6"/>
  `,
  heritage_craft: ({ ink, accent = '#CE6849' }) => `
    ${GROUND(22, 56)}
    <path d="M10 18 Q21 26 32 18 Q43 26 54 18" fill="none" ${S(ink, 1.6)}/>
    <polygon points="15,21 21,21 18,28" fill="${accent}" ${S(ink, 1.3)}/>
    <polygon points="29,19 35,19 32,26" fill="#EBB94B" ${S(ink, 1.3)}/>
    <polygon points="43,21 49,21 46,28" fill="#4E9D9B" ${S(ink, 1.3)}/>
    <path d="M22 36 H42 L39 51 H25 Z" fill="#D8925C" ${S(ink, 1.8)}/>
    <path d="M24 43 H40" stroke="#FAF4E6" stroke-width="2.4" stroke-dasharray="3 2"/>
  `,
  flatbread_hearth: ({ ink }) => `
    ${GROUND(23, 56)}
    <ellipse cx="32" cy="43" rx="22" ry="11" fill="#E5B974" ${S(ink, 1.9)}/>
    <ellipse cx="32" cy="41" rx="16" ry="7.5" fill="#F2CE8A" ${S(ink, 1.4)}/>
    <circle cx="25" cy="40" r="2.2" fill="#C48942"/>
    <circle cx="33" cy="38" r="2.4" fill="#C48942"/>
    <circle cx="39" cy="42" r="2.1" fill="#C48942"/>
    <circle cx="30" cy="43" r="3.4" fill="#F7E5AE" ${S(ink, 1.2)}/>
    <path d="M24 27 Q26 22 24 18 M32 25 Q34 20 32 16 M40 27 Q42 22 40 18" fill="none" stroke="rgba(78,56,41,0.45)" stroke-width="1.5" stroke-linecap="round"/>
  `
};

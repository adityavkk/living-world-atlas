// Atlas HUD, Instant Search, Data Lens Selector & Legend, Radio Spin Tuner,
// Navigation Controls, Hover Tooltip & Toast System for Living World Atlas.

const DEFAULT_LENS_CONFIGS = [
  {
    id: 'satellite',
    label: 'Satellite',
    icon: '🌍',
    description: 'Physically lit NASA Blue & Black Marble Earth with clouds and relief.',
    legend: []
  },
  {
    id: 'political',
    label: 'Political',
    icon: '🗺',
    description: 'Sovereign nations shaded in harmonious cartographic palettes.',
    legend: [
      { color: '#efb04a', label: 'Africa' },
      { color: '#eb6c59', label: 'Asia' },
      { color: '#6ca2ff', label: 'Europe' },
      { color: '#43c89f', label: 'North America' },
      { color: '#ee77a8', label: 'South America' },
      { color: '#46cae8', label: 'Oceania' }
    ]
  },
  {
    id: 'biomes',
    label: 'Biomes',
    icon: '🌿',
    description: 'Earth’s major ecological zones from tropical rainforests to polar tundra.',
    legend: [
      { color: '#1b9967', label: 'Tropical Forest' },
      { color: '#e0a951', label: 'Desert & Arid' },
      { color: '#c4b049', label: 'Savanna & Steppe' },
      { color: '#58b368', label: 'Temperate' },
      { color: '#2b7a78', label: 'Boreal Taiga' },
      { color: '#7db7d6', label: 'Alpine & Polar' },
      { color: '#38d9c0', label: 'Island & Coastal' }
    ]
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: '💬',
    description: 'Primary linguistic macro-families spoken across sovereign nations.',
    legend: [
      { color: '#6ca2ff', label: 'Indo-European' },
      { color: '#eb6c59', label: 'Sino-Tibetan & Asian' },
      { color: '#efb04a', label: 'Afroasiatic' },
      { color: '#43c89f', label: 'Niger-Congo' },
      { color: '#46cae8', label: 'Austronesian' },
      { color: '#c684f5', label: 'Turkic, Uralic & Other' }
    ]
  },
  {
    id: 'music',
    label: 'Music',
    icon: '🎵',
    description: 'Global ethnomusicological regions, modal scales, and instrument traditions.',
    legend: [
      { color: '#f29e4c', label: 'South Asian Raga' },
      { color: '#e76f51', label: 'Middle East Maqam' },
      { color: '#e9c46a', label: 'East Asian Pentatonic' },
      { color: '#2a9d8f', label: 'Gamelan & Oceanic' },
      { color: '#f4a261', label: 'African Polyrhythm' },
      { color: '#6ca2ff', label: 'European & Celtic' },
      { color: '#d972a6', label: 'Americas & Andean' }
    ]
  },
  {
    id: 'timezones',
    label: 'Time Zones',
    icon: '🕒',
    description: 'Real political country UTC offsets shaded across 15° ocean meridian bands.',
    legend: [
      { color: '#e5b869', label: 'Prime Meridian (UTC 0)' },
      { color: '#b86b99', label: 'Half-Hour Offsets (e.g. UTC+5:30)' },
      { color: '#4f86b5', label: 'UTC ±1 / ±7' },
      { color: '#52a38a', label: 'UTC ±2 / ±8' },
      { color: '#c97b63', label: 'UTC ±3 / ±9' },
      { color: '#7c6fb0', label: 'UTC ±4 / ±10' },
      { color: '#4998a8', label: 'UTC ±5 / ±11' },
      { color: '#8aa364', label: 'UTC ±6 / ±12' }
    ]
  }
];

const SUN_MODES = {
  day: { icon: '☀', label: 'Day', title: 'Sun Mode: Daylight' },
  daylight: { icon: '☀', label: 'Day', title: 'Sun Mode: Daylight' },
  live: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  terminator: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  realtime: { icon: '◐', label: 'Live', title: 'Sun Mode: Live Terminator' },
  night: { icon: '✦', label: 'Night', title: 'Sun Mode: Night Lights' }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeSearchText(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const SEARCH_ALIASES = {
  burma: ['MM'],
  holland: ['NL'],
  swaziland: ['SZ'],
  persia: ['IR'],
  siam: ['TH'],
  ceylon: ['LK'],
  zaire: ['CD'],
  cote: ['CI'],
  "cote d'ivoire": ['CI'],
  'cote divoire': ['CI'],
  ivory: ['CI'],
  'ivory coast': ['CI'],
  turkiye: ['TR'],
  turkey: ['TR'],
  uk: ['GB'],
  'u.k.': ['GB'],
  britain: ['GB'],
  'great britain': ['GB'],
  england: ['GB'],
  scotland: ['GB'],
  wales: ['GB'],
  'northern ireland': ['GB'],
  usa: ['US'],
  'u.s.a.': ['US'],
  'u.s.': ['US'],
  america: ['US'],
  'united states': ['US'],
  uae: ['AE'],
  dubai: ['AE'],
  'abu dhabi': ['AE'],
  emirates: ['AE'],
  'czech republic': ['CZ'],
  czechia: ['CZ'],
  'cape verde': ['CV'],
  'cabo verde': ['CV'],
  'east timor': ['TL'],
  'timor leste': ['TL'],
  'timor-leste': ['TL'],
  macedonia: ['MK'],
  'north macedonia': ['MK'],
  congo: ['CD', 'CG'],
  'dr congo': ['CD'],
  drc: ['CD'],
  korea: ['KR', 'KP'],
  'south korea': ['KR'],
  'north korea': ['KP'],
  vatican: ['VA'],
  'holy see': ['VA'],
  nippon: ['JP'],
  nihon: ['JP'],
  deutschland: ['DE'],
  espana: ['ES'],
  brasil: ['BR'],
  hellas: ['GR'],
  bharat: ['IN'],
  hindustan: ['IN'],
  misr: ['EG'],
  zhongguo: ['CN'],
  rossiya: ['RU'],
  suomi: ['FI'],
  sverige: ['SE'],
  norge: ['NO'],
  danmark: ['DK'],
  schweiz: ['CH'],
  osterreich: ['AT'],
  polska: ['PL'],
  formosa: ['TW'],
  abyssinia: ['ET'],
  rhodesia: ['ZW'],
  eswatini: ['SZ'],
  myanmar: ['MM']
};

// Canonical curated display spellings for every search alias — never echo raw unformatted user input!
const SEARCH_ALIAS_DISPLAY = {
  burma: 'Burma',
  holland: 'Holland',
  swaziland: 'Swaziland',
  persia: 'Persia',
  siam: 'Siam',
  ceylon: 'Ceylon',
  zaire: 'Zaire',
  cote: "Côte d'Ivoire",
  "cote d'ivoire": "Côte d'Ivoire",
  'cote divoire': "Côte d'Ivoire",
  ivory: 'Ivory Coast',
  'ivory coast': 'Ivory Coast',
  turkiye: 'Türkiye',
  turkey: 'Turkey',
  uk: 'UK',
  'u.k.': 'UK',
  britain: 'Britain',
  'great britain': 'Great Britain',
  england: 'England',
  scotland: 'Scotland',
  wales: 'Wales',
  'northern ireland': 'Northern Ireland',
  usa: 'USA',
  'u.s.a.': 'USA',
  'u.s.': 'US',
  america: 'America',
  'united states': 'United States',
  uae: 'UAE',
  dubai: 'Dubai',
  'abu dhabi': 'Abu Dhabi',
  emirates: 'United Arab Emirates',
  'czech republic': 'Czech Republic',
  czechia: 'Czechia',
  'cape verde': 'Cape Verde',
  'cabo verde': 'Cabo Verde',
  'east timor': 'East Timor',
  'timor leste': 'Timor-Leste',
  'timor-leste': 'Timor-Leste',
  macedonia: 'Macedonia',
  'north macedonia': 'North Macedonia',
  congo: 'Congo',
  'dr congo': 'DR Congo',
  drc: 'DRC',
  korea: 'Korea',
  'south korea': 'South Korea',
  'north korea': 'North Korea',
  vatican: 'Vatican',
  'holy see': 'Holy See',
  nippon: 'Nippon',
  nihon: 'Nihon',
  deutschland: 'Deutschland',
  espana: 'España',
  brasil: 'Brasil',
  hellas: 'Hellas',
  bharat: 'Bharat',
  hindustan: 'Hindustan',
  misr: 'Misr',
  zhongguo: 'Zhōngguó',
  rossiya: 'Rossiya',
  suomi: 'Suomi',
  sverige: 'Sverige',
  norge: 'Norge',
  danmark: 'Danmark',
  schweiz: 'Schweiz',
  osterreich: 'Österreich',
  polska: 'Polska',
  formosa: 'Formosa',
  abyssinia: 'Abyssinia',
  rhodesia: 'Rhodesia',
  eswatini: 'Eswatini',
  myanmar: 'Myanmar'
};

function formatCanonicalAlias(aliasKey) {
  const norm = normalizeSearchText(aliasKey);
  if (!norm) return '';
  if (SEARCH_ALIAS_DISPLAY[norm]) return SEARCH_ALIAS_DISPLAY[norm];
  return norm.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function getLandmarkIcon(cat) {
  const c = String(cat || '').toLowerCase();
  if (c.includes('natural') || c.includes('mountain') || c.includes('peak') || c.includes('park') || c.includes('reef') || c.includes('fall') || c.includes('desert')) return '🏔';
  if (c.includes('sacred') || c.includes('temple') || c.includes('shrine') || c.includes('mosque') || c.includes('church')) return '🕌';
  if (c.includes('ancient') || c.includes('ruin') || c.includes('archaeo') || c.includes('pyramid')) return '🏺';
  if (c.includes('modern') || c.includes('bridge') || c.includes('tower') || c.includes('engineer')) return '🌉';
  if (c.includes('palace') || c.includes('castle') || c.includes('fort')) return '🏰';
  return '🏛';
}

function formatLandmarkCoords(lat, lon) {
  const la = Number(lat);
  const lo = Number(lon);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return '';
  return `${Math.abs(la).toFixed(2)}°${la >= 0 ? 'N' : 'S'}, ${Math.abs(lo).toFixed(2)}°${lo >= 0 ? 'E' : 'W'}`;
}

function extractCountryLandmarksForSearch(country) {
  const entries = [];
  const seen = new Map();

  const addEntry = (label, landmarkIndex = -1, displayLabel = null) => {
    const clean = String(label || '').trim();
    if (!clean) return;
    const norm = normalizeSearchText(clean);
    if (!norm) return;
    const resolvedIdx = Number.isInteger(landmarkIndex) && landmarkIndex >= 0 ? landmarkIndex : -1;
    const existingPos = seen.get(norm);
    if (existingPos !== undefined) {
      // Upgrade an unindexed entry (-1) if we have a real indexed 3D landmark
      if (entries[existingPos].landmarkIndex < 0 && resolvedIdx >= 0) {
        entries[existingPos].landmarkIndex = resolvedIdx;
        if (displayLabel) entries[existingPos].label = displayLabel;
      }
      return;
    }
    seen.set(norm, entries.length);
    entries.push({ label: displayLabel || clean, norm, landmarkIndex: resolvedIdx });
  };

  // 1. Index real country.landmarks entries FIRST with their exact 0-based landmarkIndex
  const realLandmarks = [];
  if (Array.isArray(country?.landmarks)) {
    country.landmarks.forEach((lm, idx) => {
      const name = lm && typeof lm === 'object' ? String(lm.name || '').trim() : (typeof lm === 'string' ? lm.trim() : '');
      if (!name) return;
      const normName = normalizeSearchText(name);
      realLandmarks.push({ idx, name, norm: normName });
      addEntry(name, idx, name);
      if (lm && typeof lm === 'object' && lm.altName) {
        addEntry(lm.altName, idx, name);
      }
      // Also index sub-segments & parenthetical names (e.g., "Taj Mahal", "Uluru", "Ayers Rock", "Mount Fuji")
      for (const seg of name.split(/[&,;/()]+/)) {
        const trimmed = seg.trim();
        if (trimmed.length >= 3) {
          addEntry(trimmed, idx, name);
        }
      }
    });
  }

  const resolveRealLandmarkIndex = (text) => {
    const norm = normalizeSearchText(text);
    if (!norm || norm.length < 3) return -1;
    for (const rl of realLandmarks) {
      if (rl.norm === norm || rl.norm.includes(norm) || norm.includes(rl.norm)) {
        return rl.idx;
      }
    }
    return -1;
  };

  const wonderLandmark = country?.wonder?.landmark || country?.wonders?.landmark;
  if (typeof wonderLandmark === 'string' && wonderLandmark.trim()) {
    addEntry(wonderLandmark, resolveRealLandmarkIndex(wonderLandmark));
    for (const part of wonderLandmark.split(/[&,;/]/)) {
      const trimmed = part.trim();
      if (trimmed.length >= 3) {
        addEntry(trimmed, resolveRealLandmarkIndex(trimmed));
      }
    }
  }
  const photoTitle = country?.media?.photoTitle;
  if (typeof photoTitle === 'string' && photoTitle.trim()) {
    addEntry(photoTitle, resolveRealLandmarkIndex(photoTitle));
  }
  const unesco = country?.wonder?.unesco;
  if (typeof unesco === 'string' && unesco.trim()) {
    addEntry(unesco, resolveRealLandmarkIndex(unesco));
  }
  return entries;
}

function getFlagMarkup(flagsMap, iso2) {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
  if (raw.trim().startsWith('<svg')) return raw;
  if (raw.startsWith('data:image/')) {
    return `<img src="${raw}" alt="" class="flag-img-inner" />`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="2" fill="#172c4a"/><text x="15" y="13.5" text-anchor="middle" font-size="8" font-weight="700" fill="#e5b869">${escapeHtml(code || '•')}</text></svg>`;
}

function normalizeLensConfigs(lensConfigs) {
  if (!lensConfigs) return DEFAULT_LENS_CONFIGS;
  const defaultsById = new Map(DEFAULT_LENS_CONFIGS.map((l) => [l.id, l]));
  const rawList = Array.isArray(lensConfigs)
    ? lensConfigs
    : Object.entries(lensConfigs).map(([id, cfg]) => ({ id, ...cfg }));

  if (!rawList.length) return DEFAULT_LENS_CONFIGS;

  return rawList.map((item) => {
    const id = String(item.id || item.key || 'satellite').toLowerCase();
    const def = defaultsById.get(id) || {};
    const legendRaw = Array.isArray(item.legend) ? item.legend : (def.legend || []);
    const legend = legendRaw.map((sw) => ({
      color: sw.color || sw.hex || '#e5b869',
      label: sw.label || sw.name || ''
    })).filter((sw) => sw.label);
    return {
      id,
      label: item.label || item.name || def.label || id,
      icon: item.icon || def.icon || '◈',
      description: item.description || def.description || '',
      legend
    };
  });
}

function getCountryInstrumentsText(country) {
  const list = Array.isArray(country?.music?.instruments)
    ? country.music.instruments
    : Array.isArray(country?.instruments)
      ? country.instruments
      : [];
  return list
    .map((i) => (typeof i === 'string' ? i : (i?.name || i?.id || '')))
    .filter(Boolean);
}

function getCountryCapital(country) {
  if (!country) return '';
  if (Array.isArray(country.capital)) return country.capital[0] || '';
  return String(country.capital || '');
}

function getCountryLanguage(country) {
  if (!country) return '';
  if (country.greeting?.languageName) return country.greeting.languageName;
  if (country.greeting?.language) return country.greeting.language;
  if (Array.isArray(country.languages)) {
    const first = country.languages[0];
    return typeof first === 'string' ? first : (first?.name || '');
  }
  return String(country.language || '');
}

export class AtlasUI {
  constructor(rootEl, {
    countries = [],
    flagsMap = {},
    lensConfigs = null,
    onSelectCountry = null,
    onSetLens = null,
    onSetDepth = null,
    onCycleSunMode = null,
    onToggleFog = null,
    onToggleRadioSpin = null,
    onOpenPassport = null,
    onOpenQuests = null,
    onToggleTour = null,
    onToggleMute = null,
    onZoomIn = null,
    onZoomOut = null,
    onResetView = null
  } = {}) {
    this.rootEl = rootEl;
    this.countries = Array.isArray(countries) ? countries : Object.values(countries || {});
    this.flagsMap = flagsMap || {};
    this.lensConfigs = normalizeLensConfigs(lensConfigs);

    this.callbacks = {
      onSelectCountry,
      onSetLens,
      onSetDepth,
      onCycleSunMode,
      onToggleFog,
      onToggleRadioSpin,
      onOpenPassport,
      onOpenQuests,
      onToggleTour,
      onToggleMute,
      onZoomIn,
      onZoomOut,
      onResetView
    };

    this._state = {
      depth: 'navigator',
      lens: 'satellite',
      sunMode: 'live',
      fog: false,
      radio: false,
      radioCountry: null,
      tour: false,
      muted: false,
      visitedCount: 0,
      totalCount: this.countries.length || 197,
      rankName: 'Armchair Traveler'
    };

    this._searchMatches = [];
    this._searchActiveIdx = -1;
    this._lensesOpen = false;
    this._toolsOpen = false;
    this._spotlightState = null;

    // Reverse lookup of search aliases per ISO2
    this._aliasesByIso2 = new Map();
    for (const [alias, codes] of Object.entries(SEARCH_ALIASES)) {
      const list = Array.isArray(codes) ? codes : [codes];
      for (const code of list) {
        const iso = String(code).toUpperCase();
        if (!this._aliasesByIso2.has(iso)) this._aliasesByIso2.set(iso, []);
        this._aliasesByIso2.get(iso).push(alias);
      }
    }

    this._searchIndex = this.countries.map((c) => {
      const iso2 = String(c.iso2 || '').toUpperCase();
      const cap = getCountryCapital(c);
      const lang = getCountryLanguage(c);
      const insts = getCountryInstrumentsText(c);
      const endonym = c.nativeName || c.endonym || '';
      const romEndonym = c.romanizedEndonym || '';
      const aliases = this._aliasesByIso2.get(iso2) || [];
      const landmarks = extractCountryLandmarksForSearch(c);
      return {
        country: c,
        iso2,
        name: String(c.name || ''),
        nameNorm: normalizeSearchText(c.name || ''),
        officialNorm: normalizeSearchText(c.officialName || ''),
        endonym,
        endonymNorm: normalizeSearchText(endonym),
        romEndonymNorm: normalizeSearchText(romEndonym),
        capital: cap,
        capitalNorm: normalizeSearchText(cap),
        lang,
        langNorm: normalizeSearchText(lang),
        instruments: insts,
        instrumentsNorm: normalizeSearchText(insts.join(' ')),
        aliases,
        landmarks
      };
    });

    this._render();
    this._bindEvents();
    this.setDepthUI(this._state.depth);
    this.setLensUI(this._state.lens);
    this.setSunModeUI(this._state.sunMode);
    this.updatePassportBadge(0, this._state.totalCount, this._state.rankName);
  }

  _render() {
    if (!this.rootEl) return;

    this.rootEl.innerHTML = `
      <!-- Top Floating Cartographic Header Bar -->
      <header id="atlas-topbar" class="atlas-topbar" role="banner">
        <div class="atlas-brand" title="Living World Atlas">
          <span class="atlas-brand-emblem" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13.5" stroke="#e5b869" stroke-width="1.5"/>
              <ellipse cx="16" cy="16" rx="6.5" ry="13.5" stroke="#38d9c0" stroke-width="1.1" stroke-opacity="0.8"/>
              <path d="M3 16h26M6 10.2c6.5 2 13.5 2 20 0M6 21.8c6.5-2 13.5-2 20 0" stroke="#e5b869" stroke-width="1" stroke-opacity="0.65"/>
              <circle cx="16" cy="16" r="2.2" fill="#e5b869"/>
            </svg>
          </span>
          <div class="atlas-brand-text">
            <span class="atlas-brand-title">Living World Atlas</span>
            <span class="atlas-rank-pill" data-role="rank-pill">Armchair Traveler</span>
          </div>
        </div>

        <!-- Instant Search -->
        <div class="atlas-search-wrap">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input
            id="atlas-search"
            type="search"
            class="atlas-search-input"
            placeholder="Search country, city, landmark…"
            autocomplete="off"
            spellcheck="false"
            aria-label="Search countries, capitals, landmarks, languages, or instruments"
          />
          <button type="button" class="search-clear-btn" data-action="clear-search" aria-label="Clear search" hidden>×</button>
          <div class="atlas-search-results" data-role="search-results" role="listbox" hidden></div>
        </div>

        <!-- 3-Tier Depth Segmented Pill -->
        <div class="depth-segmented" role="group" aria-label="Educational depth tier">
          <button type="button" class="depth-btn" data-depth="explorer">Explorer</button>
          <button type="button" class="depth-btn" data-depth="navigator">Navigator</button>
          <button type="button" class="depth-btn" data-depth="scholar">Scholar</button>
        </div>

        <!-- Action Pills -->
        <div class="atlas-actions">
          <div class="atlas-popover-anchor">
            <button type="button" class="hud-pill-btn" data-action="toggle-lenses" aria-expanded="false" aria-haspopup="true" title="Data Lenses">
              <span class="pill-icon" data-role="lens-btn-icon" aria-hidden="true">🌍</span>
              <span class="pill-label" data-role="lens-btn-label">Lenses</span>
            </button>
            <div class="atlas-popover lens-popover" data-role="lens-popover" hidden>
              <div class="popover-eyebrow">CARTOGRAPHIC DATA LENSES</div>
              <div class="lens-list">
                ${this.lensConfigs.map((l) => `
                  <button type="button" class="lens-option-btn" data-lens-id="${escapeHtml(l.id)}">
                    <span class="lens-opt-icon" aria-hidden="true">${escapeHtml(l.icon)}</span>
                    <span class="lens-opt-body">
                      <span class="lens-opt-name">${escapeHtml(l.label)}</span>
                      <span class="lens-opt-desc">${escapeHtml(l.description)}</span>
                    </span>
                    <span class="lens-opt-check" aria-hidden="true">✓</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Secondary tools (inline on Desktop/Landscape, inside Tools popover on Portrait) -->
          <div class="atlas-secondary-tools">
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="cycle-sun" title="Cycle Sun Lighting (Day / Live / Night)" aria-label="Cycle sun lighting">
              <span class="pill-icon" data-role="sun-icon">◐</span>
              <span class="pill-label" data-role="sun-label">Live</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-fog" title="Discovery Fog of War" aria-label="Toggle Fog of War" aria-pressed="false">
              <span class="pill-icon">☁</span>
              <span class="pill-label">Fog</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-radio" title="Radio Spin Cultural Tuner" aria-label="Toggle Radio Spin Mode" aria-pressed="false">
              <span class="pill-icon">📻</span>
              <span class="pill-label">Radio</span>
            </button>
            <button type="button" class="hud-pill-btn is-compact-tablet" data-action="toggle-tour" title="Guided World Tour" aria-label="Toggle Guided World Tour" aria-pressed="false">
              <span class="pill-icon">✈</span>
              <span class="pill-label">Tour</span>
            </button>
            <button type="button" class="hud-pill-btn is-icon-only" data-action="toggle-mute" title="Mute / Unmute Audio" aria-label="Mute or unmute audio" aria-pressed="false">
              <span class="pill-icon" data-role="mute-icon">🔊</span>
            </button>
          </div>

          <button type="button" class="hud-pill-btn is-accent-gold" data-action="open-passport" title="World Passport & Stamp Book">
            <span class="pill-icon" aria-hidden="true">🛂</span>
            <span class="pill-label is-passport-lbl">Passport</span>
            <span class="passport-count-badge" data-role="passport-badge">0/197</span>
          </button>

          <button type="button" class="hud-pill-btn is-accent-teal" data-action="open-quests" title="Discovery Quests & Trails">
            <span class="pill-icon" aria-hidden="true">🧭</span>
            <span class="pill-label is-quests-lbl">Quests</span>
          </button>

          <!-- Portrait Tools Overflow Trigger (<= 860px only) -->
          <div class="atlas-popover-anchor atlas-tools-anchor">
            <button type="button" class="hud-pill-btn atlas-tools-toggle" data-action="toggle-tools" aria-expanded="false" aria-haspopup="true" aria-label="Atlas tools menu" title="Tools">
              <span class="pill-icon">☰</span>
            </button>
            <div class="atlas-popover tools-popover" data-role="tools-popover" hidden>
              <div class="popover-eyebrow">GLOBE CONTROLS</div>
              <div class="tools-popover-list">
                <button type="button" class="tools-item-btn" data-action="cycle-sun">
                  <span class="pill-icon" data-role="sun-icon-m">◐</span>
                  <span>Sun Lighting: <strong data-role="sun-label-m">Live</strong></span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-fog">
                  <span class="pill-icon">☁</span>
                  <span>Fog of War</span>
                  <span class="tools-state-pill" data-role="fog-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-radio">
                  <span class="pill-icon">📻</span>
                  <span>Radio Spin Tuner</span>
                  <span class="tools-state-pill" data-role="radio-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-tour">
                  <span class="pill-icon">✈</span>
                  <span>Guided World Tour</span>
                  <span class="tools-state-pill" data-role="tour-state-m">Off</span>
                </button>
                <button type="button" class="tools-item-btn" data-action="toggle-mute">
                  <span class="pill-icon" data-role="mute-icon-m">🔊</span>
                  <span data-role="mute-label-m">Sound On</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Floating Hover Tooltip -->
      <div class="atlas-hover-tooltip" data-role="hover-tooltip" hidden aria-hidden="true"></div>

      <!-- Radio Spin Center Crosshair & Live Tuner Pill -->
      <div class="radio-reticle" data-role="radio-reticle" hidden aria-hidden="true">
        <div class="radio-reticle-ring"></div>
        <div class="radio-reticle-cross"></div>
      </div>

      <div class="radio-tuner-pill" data-role="radio-tuner" hidden>
        <div class="radio-tuner-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="radio-tuner-info">
          <span class="radio-tuner-eyebrow">RADIO SPIN TUNER</span>
          <span class="radio-tuner-station" data-role="radio-station">Spin the globe to tune a nation…</span>
        </div>
        <button type="button" class="radio-open-btn" data-action="radio-open-dossier" hidden>Open Dossier</button>
      </div>

      <!-- Bottom-Left Active Lens Legend -->
      <aside class="atlas-lens-legend" data-role="lens-legend" hidden aria-label="Active data lens legend"></aside>

      <!-- Floating Interactive Landmark Spotlight Card -->
      <aside class="landmark-spotlight" data-role="landmark-spotlight" hidden role="dialog" aria-label="Landmark Spotlight"></aside>

      <!-- Bottom-Right Globe Navigation Controls -->
      <div class="atlas-nav-controls" role="group" aria-label="Globe zoom and orientation">
        <button type="button" class="nav-ctrl-btn" data-action="zoom-in" aria-label="Zoom in" title="Zoom In">+</button>
        <button type="button" class="nav-ctrl-btn" data-action="zoom-out" aria-label="Zoom out" title="Zoom Out">−</button>
        <button type="button" class="nav-ctrl-btn" data-action="reset-view" aria-label="Reset globe view" title="Reset North & View">🧭</button>
      </div>

      <!-- Celebratory Toast Stack -->
      <div class="atlas-toast-stack" data-role="toast-stack" aria-live="polite"></div>
    `;
  }

  _bindEvents() {
    if (!this.rootEl) return;

    const searchInput = this.rootEl.querySelector('#atlas-search');
    const clearBtn = this.rootEl.querySelector('[data-action="clear-search"]');

    searchInput?.addEventListener('input', () => {
      const q = searchInput.value;
      if (clearBtn) clearBtn.hidden = !q;
      this._updateSearch(q);
    });

    searchInput?.addEventListener('focus', () => {
      if (searchInput.value.trim()) this._updateSearch(searchInput.value);
    });

    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this._searchMatches.length) {
          this._searchActiveIdx = (this._searchActiveIdx + 1) % this._searchMatches.length;
          this._highlightSearchItem();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this._searchMatches.length) {
          this._searchActiveIdx = (this._searchActiveIdx - 1 + this._searchMatches.length) % this._searchMatches.length;
          this._highlightSearchItem();
        }
      } else if (e.key === 'Enter') {
        if (this._searchMatches.length) {
          e.preventDefault();
          const chosen = this._searchMatches[Math.max(0, this._searchActiveIdx)];
          if (chosen) this._pickSearchCountry(chosen.country, chosen.matchedLandmarkIndex);
        }
      } else if (e.key === 'Escape') {
        this._hideSearchResults();
        searchInput.blur();
      }
    });

    clearBtn?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      clearBtn.hidden = true;
      this._hideSearchResults();
    });

    // Depth buttons
    this.rootEl.querySelectorAll('[data-depth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tier = btn.dataset.depth;
        this.setDepthUI(tier);
        this.callbacks.onSetDepth?.(tier);
      });
    });

    // Lens popover toggle & items
    this.rootEl.querySelector('[data-action="toggle-lenses"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this._setLensesOpen(!this._lensesOpen);
      if (this._lensesOpen) this._setToolsOpen(false);
    });

    this.rootEl.querySelectorAll('[data-lens-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.lensId;
        this.setLensUI(id);
        this._setLensesOpen(false);
        this.callbacks.onSetLens?.(id);
      });
    });

    // Portrait tools menu toggle
    this.rootEl.querySelector('[data-action="toggle-tools"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this._setToolsOpen(!this._toolsOpen);
      if (this._toolsOpen) this._setLensesOpen(false);
    });

    // Bind both desktop inline and portrait popover action buttons
    this.rootEl.querySelectorAll('[data-action="cycle-sun"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onCycleSunMode?.());
    });
    this.rootEl.querySelectorAll('[data-action="toggle-fog"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onToggleFog?.());
    });
    this.rootEl.querySelectorAll('[data-action="toggle-radio"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onToggleRadioSpin?.());
    });
    this.rootEl.querySelectorAll('[data-action="toggle-tour"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onToggleTour?.());
    });
    this.rootEl.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onToggleMute?.());
    });

    this.rootEl.querySelector('[data-action="open-passport"]')?.addEventListener('click', () => {
      this._closeAllPopovers();
      this.callbacks.onOpenPassport?.();
    });
    this.rootEl.querySelector('[data-action="open-quests"]')?.addEventListener('click', () => {
      this._closeAllPopovers();
      this.callbacks.onOpenQuests?.();
    });

    // Radio tuner "Open Dossier"
    this.rootEl.querySelector('[data-action="radio-open-dossier"]')?.addEventListener('click', () => {
      if (this._state.radioCountry?.iso2) {
        this.callbacks.onSelectCountry?.(this._state.radioCountry.iso2);
      }
    });

    // Navigation controls
    this.rootEl.querySelector('[data-action="zoom-in"]')?.addEventListener('click', () => this.callbacks.onZoomIn?.());
    this.rootEl.querySelector('[data-action="zoom-out"]')?.addEventListener('click', () => this.callbacks.onZoomOut?.());
    this.rootEl.querySelector('[data-action="reset-view"]')?.addEventListener('click', () => this.callbacks.onResetView?.());

    // Close popovers & search on outside click
    document.addEventListener('pointerdown', (e) => {
      if (!this.rootEl) return;
      const target = e.target;
      if (!target.closest?.('.atlas-search-wrap')) {
        this._hideSearchResults();
      }
      if (!target.closest?.('.atlas-popover-anchor')) {
        this._closeAllPopovers();
      }
    });

    // Keyboard "/" shortcut to focus instant search
    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = e.target?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !e.target?.isContentEditable) {
          e.preventDefault();
          searchInput?.focus();
        }
      } else if (e.key === 'Escape') {
        this._closeAllPopovers();
        this._hideSearchResults();
      }
    });
  }

  _setLensesOpen(open) {
    this._lensesOpen = Boolean(open);
    const pop = this.rootEl?.querySelector('[data-role="lens-popover"]');
    const btn = this.rootEl?.querySelector('[data-action="toggle-lenses"]');
    if (pop) pop.hidden = !this._lensesOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', this._lensesOpen ? 'true' : 'false');
      btn.classList.toggle('is-open', this._lensesOpen);
    }
  }

  _setToolsOpen(open) {
    this._toolsOpen = Boolean(open);
    const pop = this.rootEl?.querySelector('[data-role="tools-popover"]');
    const btn = this.rootEl?.querySelector('[data-action="toggle-tools"]');
    if (pop) pop.hidden = !this._toolsOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', this._toolsOpen ? 'true' : 'false');
      btn.classList.toggle('is-open', this._toolsOpen);
    }
  }

  _closeAllPopovers() {
    this._setLensesOpen(false);
    this._setToolsOpen(false);
  }

  _updateSearch(rawQuery) {
    const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
    if (!resultsEl) return;
    const q = normalizeSearchText(rawQuery);
    if (!q) {
      this._hideSearchResults();
      return;
    }

    const exactAliasIsoSet = new Set(SEARCH_ALIASES[q] || []);
    const scored = [];

    for (const item of this._searchIndex) {
      let score = 0;
      let matchTag = '';
      let matchedLandmarkIndex = -1;

      // Check landmark match (always prefer real indexed landmarks >= 0 over unindexed wonder snippets)
      let lmHit = null;
      let lmRank = 0;
      for (const lm of item.landmarks) {
        const isIndexed = Number.isInteger(lm.landmarkIndex) && lm.landmarkIndex >= 0;
        let rank = 0;
        if (lm.norm === q) {
          rank = isIndexed ? 6 : 3;
        } else if (lm.norm.startsWith(q)) {
          rank = isIndexed ? 5 : 2;
        } else if (lm.norm.includes(` ${q}`)) {
          rank = isIndexed ? 4 : 2;
        } else if (lm.norm.includes(q)) {
          rank = isIndexed ? 3 : 1;
        }
        if (rank > lmRank) {
          lmRank = rank;
          lmHit = { ...lm, exact: rank >= 4 };
        }
      }

      // Check alias prefix/contains match (always resolve to canonical curated alias name, never raw user query!)
      let aliasKeyHit = '';
      if (exactAliasIsoSet.has(item.iso2)) {
        aliasKeyHit = q;
      } else if (q.length >= 3 && item.aliases.length) {
        aliasKeyHit = item.aliases.find((al) => al.startsWith(q) || (q.length >= 4 && al.includes(q))) || '';
      }
      const canonicalAlias = aliasKeyHit ? formatCanonicalAlias(aliasKeyHit) : '';
      const canonicalAliasNorm = canonicalAlias ? normalizeSearchText(canonicalAlias) : '';

      if (item.iso2.toLowerCase() === q) {
        score = 125;
      } else if (exactAliasIsoSet.has(item.iso2)) {
        score = 112;
        if (canonicalAlias && canonicalAliasNorm !== item.nameNorm && !item.nameNorm.includes(q)) {
          matchTag = `Also known as: ${canonicalAlias}`;
        }
      } else if (item.nameNorm.startsWith(q)) {
        score = 104;
      } else if (item.endonymNorm && item.endonymNorm.includes(q)) {
        score = 96;
      } else if (item.romEndonymNorm && item.romEndonymNorm.includes(q)) {
        score = 94;
      } else if (canonicalAlias) {
        score = 92;
        if (canonicalAliasNorm !== item.nameNorm) {
          matchTag = `Also known as: ${canonicalAlias}`;
        }
      } else if (lmHit && lmHit.exact) {
        score = 90;
        matchTag = `Landmark: ${lmHit.label}`;
        matchedLandmarkIndex = lmHit.landmarkIndex;
      } else if (item.capitalNorm.startsWith(q)) {
        score = 86;
        matchTag = `Capital: ${item.capital}`;
      } else if (item.nameNorm.includes(q)) {
        score = 80;
      } else if (lmHit) {
        score = 76;
        matchTag = `Landmark: ${lmHit.label}`;
        matchedLandmarkIndex = lmHit.landmarkIndex;
      } else if (item.capitalNorm.includes(q)) {
        score = 66;
        matchTag = `Capital: ${item.capital}`;
      } else if (item.instrumentsNorm.includes(q)) {
        score = 62;
        matchTag = `Instrument: ${item.instruments.slice(0, 2).join(', ')}`;
      } else if (item.langNorm.includes(q)) {
        score = 55;
        matchTag = `Language: ${item.lang}`;
      } else if (item.officialNorm.includes(q)) {
        score = 48;
      }

      if (score > 0) {
        scored.push({ ...item, score, matchTag, matchedLandmarkIndex });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    this._searchMatches = scored.slice(0, 8);
    this._searchActiveIdx = this._searchMatches.length ? 0 : -1;

    if (!this._searchMatches.length) {
      resultsEl.innerHTML = `<div class="search-empty">No countries, landmarks, or instruments matched “${escapeHtml(rawQuery)}”</div>`;
      resultsEl.hidden = false;
      return;
    }

    resultsEl.innerHTML = this._searchMatches.map((m, idx) => {
      const subBits = [
        m.matchTag || m.capital,
        !m.matchTag && m.instruments.length ? m.instruments[0] : ''
      ].filter(Boolean);
      return `
        <button type="button" class="search-result-item ${idx === 0 ? 'is-focused' : ''}" role="option" data-search-idx="${idx}" data-landmark-index="${m.matchedLandmarkIndex}">
          <span class="search-result-flag">${getFlagMarkup(this.flagsMap, m.iso2)}</span>
          <span class="search-result-text">
            <span class="search-result-name">
              ${escapeHtml(m.name)}
              ${m.endonym && m.endonym !== m.name ? `<span class="search-result-endonym">${escapeHtml(m.endonym)}</span>` : ''}
            </span>
            <span class="search-result-sub">${escapeHtml(subBits.join(' · ') || m.country.continent || '')}</span>
          </span>
        </button>
      `;
    }).join('');

    resultsEl.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.searchIdx || 0);
        const match = this._searchMatches[idx];
        const attrLmIdx = Number.parseInt(btn.dataset.landmarkIndex ?? '-1', 10);
        const lmIdx = Number.isInteger(attrLmIdx) && attrLmIdx >= 0
          ? attrLmIdx
          : (Number.isInteger(match?.matchedLandmarkIndex) ? match.matchedLandmarkIndex : -1);
        if (match) this._pickSearchCountry(match.country, lmIdx);
      });
    });

    resultsEl.hidden = false;
  }

  _highlightSearchItem() {
    const items = this.rootEl?.querySelectorAll('.search-result-item');
    items?.forEach((el, idx) => {
      el.classList.toggle('is-focused', idx === this._searchActiveIdx);
    });
  }

  _pickSearchCountry(country, matchedLandmarkIndex = -1) {
    const searchInput = this.rootEl?.querySelector('#atlas-search');
    const clearBtn = this.rootEl?.querySelector('[data-action="clear-search"]');
    if (searchInput) {
      searchInput.value = '';
      searchInput.blur();
    }
    if (clearBtn) clearBtn.hidden = true;
    this._hideSearchResults();
    if (country?.iso2) {
      const lmIdx = Number.isInteger(matchedLandmarkIndex) && matchedLandmarkIndex >= 0
        ? matchedLandmarkIndex
        : -1;
      this.callbacks.onSelectCountry?.(country.iso2, {
        landmarkIndex: lmIdx
      });
    }
  }

  _hideSearchResults() {
    const resultsEl = this.rootEl?.querySelector('[data-role="search-results"]');
    if (resultsEl) resultsEl.hidden = true;
    this._searchMatches = [];
    this._searchActiveIdx = -1;
  }

  // -------------------------------------------------------------------------
  // Public Helper Methods
  // -------------------------------------------------------------------------

  setDepthUI(tier) {
    if (!tier) return;
    this._state.depth = tier;
    this.rootEl?.querySelectorAll('[data-depth]').forEach((btn) => {
      const active = btn.dataset.depth === tier;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (this._spotlightState) {
      const { landmark, country, opts } = this._spotlightState;
      this.showLandmarkSpotlight(landmark, country, opts);
    }
  }

  setLensUI(lensId) {
    const id = String(lensId || 'satellite').toLowerCase();
    this._state.lens = id;
    const cfg = this.lensConfigs.find((l) => l.id === id) || this.lensConfigs[0];

    const btnIcon = this.rootEl?.querySelector('[data-role="lens-btn-icon"]');
    const btnLabel = this.rootEl?.querySelector('[data-role="lens-btn-label"]');
    const toggleBtn = this.rootEl?.querySelector('[data-action="toggle-lenses"]');
    if (btnIcon && cfg) btnIcon.textContent = cfg.icon;
    if (btnLabel && cfg) btnLabel.textContent = id === 'satellite' ? 'Lenses' : cfg.label;
    toggleBtn?.classList.toggle('is-active', id !== 'satellite');

    this.rootEl?.querySelectorAll('[data-lens-id]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lensId === id);
    });

    // Update bottom-left Lens Legend Card (hidden cleanly in pure Satellite mode)
    const legendEl = this.rootEl?.querySelector('[data-role="lens-legend"]');
    if (!legendEl) return;

    if (!cfg || id === 'satellite' || !cfg.legend?.length) {
      legendEl.hidden = true;
      legendEl.innerHTML = '';
      return;
    }

    legendEl.innerHTML = `
      <div class="legend-header">
        <span class="legend-icon" aria-hidden="true">${escapeHtml(cfg.icon)}</span>
        <div>
          <div class="legend-title">${escapeHtml(cfg.label)} Lens</div>
          ${cfg.description ? `<div class="legend-desc">${escapeHtml(cfg.description)}</div>` : ''}
        </div>
      </div>
      <div class="legend-swatches">
        ${cfg.legend.map((sw) => `
          <span class="legend-swatch">
            <i class="legend-dot" style="background:${escapeHtml(sw.color)}"></i>
            <span>${escapeHtml(sw.label)}</span>
          </span>
        `).join('')}
      </div>
    `;
    legendEl.hidden = false;
  }

  setSunModeUI(mode) {
    const key = String(mode || 'live').toLowerCase();
    const meta = SUN_MODES[key] || SUN_MODES.live;
    this._state.sunMode = key;

    const icon = this.rootEl?.querySelector('[data-role="sun-icon"]');
    const label = this.rootEl?.querySelector('[data-role="sun-label"]');
    const iconM = this.rootEl?.querySelector('[data-role="sun-icon-m"]');
    const labelM = this.rootEl?.querySelector('[data-role="sun-label-m"]');
    if (icon) icon.textContent = meta.icon;
    if (label) label.textContent = meta.label;
    if (iconM) iconM.textContent = meta.icon;
    if (labelM) labelM.textContent = meta.label;

    this.rootEl?.querySelectorAll('[data-action="cycle-sun"]').forEach((btn) => {
      btn.title = meta.title;
      btn.classList.toggle('is-active', key === 'night');
    });
  }

  setFogUI(enabled) {
    const on = Boolean(enabled);
    this._state.fog = on;
    this.rootEl?.querySelectorAll('[data-action="toggle-fog"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="fog-state-m"]');
    if (mState) {
      mState.textContent = on ? 'On' : 'Off';
      mState.classList.toggle('is-on', on);
    }
  }

  setRadioUI(enabled, country = null) {
    const on = Boolean(enabled);
    this._state.radio = on;
    this._state.radioCountry = country || null;

    this.rootEl?.querySelectorAll('[data-action="toggle-radio"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="radio-state-m"]');
    if (mState) {
      mState.textContent = on ? 'On' : 'Off';
      mState.classList.toggle('is-on', on);
    }

    const reticle = this.rootEl?.querySelector('[data-role="radio-reticle"]');
    const tuner = this.rootEl?.querySelector('[data-role="radio-tuner"]');
    const station = this.rootEl?.querySelector('[data-role="radio-station"]');
    const openBtn = this.rootEl?.querySelector('[data-action="radio-open-dossier"]');

    if (reticle) reticle.hidden = !on;
    if (tuner) tuner.hidden = !on;

    if (on && station) {
      if (country) {
        const insts = getCountryInstrumentsText(country).slice(0, 2).join(' & ');
        const scale = country.music?.scaleName || country.music?.region || '';
        const detail = insts || scale || getCountryCapital(country);
        station.textContent = `🎵 Tuning: ${country.name}${detail ? ` — ${detail}` : ''}`;
        if (openBtn) openBtn.hidden = false;
      } else {
        station.textContent = 'Spin the Earth to tune live regional music…';
        if (openBtn) openBtn.hidden = true;
      }
    }
  }

  setTourUI(active) {
    const on = Boolean(active);
    this._state.tour = on;
    this.rootEl?.querySelectorAll('[data-action="toggle-tour"]').forEach((btn) => {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const mState = this.rootEl?.querySelector('[data-role="tour-state-m"]');
    if (mState) {
      mState.textContent = on ? 'Active' : 'Off';
      mState.classList.toggle('is-on', on);
    }
  }

  setMuteUI(muted) {
    const isMuted = Boolean(muted);
    this._state.muted = isMuted;
    const icon = isMuted ? '🔇' : '🔊';
    const iconEl = this.rootEl?.querySelector('[data-role="mute-icon"]');
    const iconM = this.rootEl?.querySelector('[data-role="mute-icon-m"]');
    const lblM = this.rootEl?.querySelector('[data-role="mute-label-m"]');
    if (iconEl) iconEl.textContent = icon;
    if (iconM) iconM.textContent = icon;
    if (lblM) lblM.textContent = isMuted ? 'Sound Muted' : 'Sound On';

    this.rootEl?.querySelectorAll('[data-action="toggle-mute"]').forEach((btn) => {
      btn.classList.toggle('is-muted', isMuted);
      btn.setAttribute('aria-pressed', isMuted ? 'true' : 'false');
    });
  }

  updatePassportBadge(visitedCount, totalCount, rankName) {
    this._state.visitedCount = Number(visitedCount || 0);
    this._state.totalCount = Number(totalCount || this._state.totalCount || 197);
    if (rankName) this._state.rankName = rankName;

    const badge = this.rootEl?.querySelector('[data-role="passport-badge"]');
    if (badge) badge.textContent = `${this._state.visitedCount}/${this._state.totalCount}`;

    const rankEl = this.rootEl?.querySelector('[data-role="rank-pill"]');
    if (rankEl && this._state.rankName) rankEl.textContent = this._state.rankName;
  }

  updateHover(country, x, y) {
    const tip = this.rootEl?.querySelector('[data-role="hover-tooltip"]');
    if (!tip) return;

    // Suppress hover tooltip on touch-only coarse pointer devices or when null
    const isCoarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse) and (hover: none)').matches;
    if (!country || isCoarse || !Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) {
      tip.hidden = true;
      return;
    }

    if (country.isDisputed) {
      const dispName = country.name || 'Western Sahara';
      const dispStatus = country.status || 'Non-Self-Governing / Disputed Territory';
      tip.innerHTML = `
        <span class="tooltip-disputed-swatch" aria-hidden="true"></span>
        <span class="tooltip-body">
          <span class="tooltip-name">${escapeHtml(dispName)}</span>
          <span class="tooltip-capital">${escapeHtml(dispStatus)}</span>
        </span>
      `;
    } else {
      const endonym = country.nativeName || country.endonym || '';
      const cap = getCountryCapital(country);

      tip.innerHTML = `
        <span class="tooltip-flag">${getFlagMarkup(this.flagsMap, country.iso2)}</span>
        <span class="tooltip-body">
          <span class="tooltip-name">${escapeHtml(country.name)}</span>
          ${endonym && endonym !== country.name ? `<span class="tooltip-endonym">${escapeHtml(endonym)}</span>` : ''}
          ${cap ? `<span class="tooltip-capital">★ ${escapeHtml(cap)}</span>` : ''}
        </span>
      `;
    }
    tip.hidden = false;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const tipW = tip.offsetWidth || 190;
    const tipH = tip.offsetHeight || 56;
    const left = Math.max(12, Math.min(vw - tipW - 12, x + 16));
    const top = Math.max(72, Math.min(vh - tipH - 12, y - tipH / 2));
    tip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  }

  showToast(title, subtitle = '', icon = '✦') {
    const stack = this.rootEl?.querySelector('[data-role="toast-stack"]');
    if (!stack || !title) return;

    while (stack.children.length >= 1) {
      stack.firstElementChild?.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'atlas-toast';
    toast.innerHTML = `
      <span class="atlas-toast-icon" aria-hidden="true">${escapeHtml(icon)}</span>
      <div class="atlas-toast-body">
        <div class="atlas-toast-title">${escapeHtml(title)}</div>
        ${subtitle ? `<div class="atlas-toast-sub">${escapeHtml(subtitle)}</div>` : ''}
      </div>
    `;
    stack.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 320);
    }, 4200);
  }

  // -------------------------------------------------------------------------
  // Interactive 3D Landmark Spotlight Card
  // -------------------------------------------------------------------------

  showLandmarkSpotlight(landmark, country, opts = {}) {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    if (!el || !landmark) return;

    const {
      index = 0,
      total = 1,
      onPrev = null,
      onNext = null,
      onClose = null
    } = opts || {};

    this._spotlightState = { landmark, country, opts };

    const tier = this._state.depth || 'navigator';
    const rawKind = landmark.kind || landmark.category || landmark.type || 'landmark';
    const icon = landmark.icon || getLandmarkIcon(rawKind);
    const categoryLabel = String(rawKind)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
    const coords = formatLandmarkCoords(landmark.lat, landmark.lon ?? landmark.lng);

    const tagline = landmark.tagline || '';
    const detail = landmark.detail || landmark.description || landmark.summary || '';
    const bodyText = tier === 'explorer'
      ? (landmark.explorerFact || tagline || detail || `An unforgettable wonder in ${country?.name || 'this nation'}!`)
      : tier === 'scholar'
        ? (landmark.scholarNote || (tagline && detail ? `${tagline}. ${detail}` : (detail || tagline)) || `Notable geographic and cultural site in ${country?.name || 'this nation'}.`)
        : (detail || tagline || `Iconic landmark located in ${country?.name || 'this nation'}.`);

    const metaBits = [
      landmark.state || landmark.region || landmark.city || '',
      landmark.era || landmark.year || '',
      landmark.elevation || landmark.height || '',
      coords
    ].filter(Boolean);

    el.dataset.tier = tier;
    el.innerHTML = `
      <div class="spotlight-header">
        <div class="spotlight-badges">
          <span class="spotlight-cat-pill">
            <span aria-hidden="true">${escapeHtml(icon)}</span>
            <span>${escapeHtml(categoryLabel)}</span>
          </span>
          ${landmark.unesco ? '<span class="spotlight-unesco-pill">★ UNESCO</span>' : ''}
        </div>
        <button type="button" class="spotlight-close-btn" data-action="close-spotlight" aria-label="Close landmark spotlight" title="Close">×</button>
      </div>

      <div class="spotlight-title-row">
        ${country?.iso2 ? `<span class="spotlight-flag">${getFlagMarkup(this.flagsMap, country.iso2)}</span>` : ''}
        <div class="spotlight-titles">
          <h3 class="spotlight-title">${escapeHtml(landmark.name || 'Landmark')}</h3>
          <div class="spotlight-country">${escapeHtml(country?.name || '')}${landmark.region ? ` · ${escapeHtml(landmark.region)}` : ''}</div>
        </div>
      </div>

      <p class="spotlight-desc">${escapeHtml(bodyText)}</p>

      ${metaBits.length ? `
        <div class="spotlight-meta-row">
          ${metaBits.map((bit) => `<span class="spotlight-meta-chip">${escapeHtml(bit)}</span>`).join('')}
        </div>
      ` : ''}

      ${total > 1 ? `
        <div class="spotlight-nav-row">
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-prev" aria-label="Previous landmark">‹ Prev</button>
          <span class="spotlight-counter">${index + 1} / ${total}</span>
          <button type="button" class="spotlight-nav-btn" data-action="spotlight-next" aria-label="Next landmark">Next ›</button>
        </div>
      ` : ''}
    `;

    el.querySelector('[data-action="close-spotlight"]')?.addEventListener('click', () => {
      this.hideLandmarkSpotlight(true);
    });
    el.querySelector('[data-action="spotlight-prev"]')?.addEventListener('click', () => {
      onPrev?.();
    });
    el.querySelector('[data-action="spotlight-next"]')?.addEventListener('click', () => {
      onNext?.();
    });

    el.hidden = false;
    document.body.classList.add('spotlight-open');
  }

  hideLandmarkSpotlight(invokeCallback = false) {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    const prevState = this._spotlightState;
    this._spotlightState = null;
    if (el) {
      el.hidden = true;
      el.innerHTML = '';
    }
    document.body.classList.remove('spotlight-open');
    if (invokeCallback && prevState?.opts?.onClose) {
      prevState.opts.onClose();
    }
  }

  isLandmarkSpotlightOpen() {
    return Boolean(this._spotlightState);
  }

  getLandmarkSpotlightRect() {
    const el = this.rootEl?.querySelector('[data-role="landmark-spotlight"]');
    if (!el || el.hidden) return null;
    return el.getBoundingClientRect();
  }
}

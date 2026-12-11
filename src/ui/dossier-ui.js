// Country Atlas Dossier & Interactive Instrument Studio for Living World Atlas.
// Renders the museum-grade slide-over drawer (Desktop / iPad Landscape) and
// expandable bottom sheet (iPad Portrait) with 4 tabs, live local clock,
// spoken language karaoke player, 8-pad playable scale studio, and MediaTheater.

import { MediaTheater } from './media-theater.js';
import { SCALES } from '../audio/ethno-audio.js';

const REGION_DISPLAY = typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames(['en'], { type: 'region' })
  : null;

const NUMBER_FMT = typeof Intl !== 'undefined' ? new Intl.NumberFormat('en-US') : null;

const DEFAULT_SCALE_NOTES = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5'];

const MUSIC_REGION_DISPLAY = {
  south_asian_raga: 'South Asian Raga',
  middle_east_maqam: 'Middle Eastern & Maghreb Maqam',
  east_asian_pentatonic: 'East Asian Pentatonic',
  southeast_asian_gamelan: 'Southeast Asian Gamelan & Gong',
  west_african_polyrhythm: 'West African Polyrhythm & Griot',
  east_south_african: 'East & Southern African Harmony',
  celtic_western_europe: 'Celtic & Western European Folk',
  mediterranean_iberian: 'Mediterranean & Iberian Modal',
  nordic_alpine: 'Nordic & Alpine Folk',
  slavic_balkan: 'Slavic & Balkan Aksak',
  andean_south_america: 'Andean & South American Folk',
  latin_caribbean: 'Latin & Caribbean Rhythm',
  north_american_roots: 'North American Roots & Folk',
  oceanic_polynesian: 'Oceanic & Polynesian Tradition'
};

function humanizeMusicRegion(raw) {
  const s = String(raw || '').trim();
  if (!s) return 'World Music';
  const key = s.toLowerCase();
  if (MUSIC_REGION_DISPLAY[key]) return MUSIC_REGION_DISPLAY[key];
  if (/^[a-z0-9_-]+$/i.test(s) && (s.includes('_') || s.includes('-'))) {
    return s
      .toLowerCase()
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return s;
}

function fmtNumber(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return NUMBER_FMT ? NUMBER_FMT.format(Math.round(n)) : String(Math.round(n));
}

function fmtPopulation(pop) {
  const n = Number(pop);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e8 ? 1 : 2)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3).toLocaleString('en-US')}K`;
  return fmtNumber(n);
}

function fmtArea(area) {
  const n = Number(area);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M km²`;
  if (n < 0.05) return `${n.toFixed(2)} km²`;
  if (n < 10) return `${n.toFixed(1)} km²`;
  return `${fmtNumber(n)} km²`;
}

function fmtDensity(pop, area) {
  const p = Number(pop);
  const a = Number(area);
  if (!Number.isFinite(p) || !Number.isFinite(a) || p <= 0 || a <= 0) return '—';
  const d = p / a;
  if (d < 10) return `${d.toFixed(1)} / km²`;
  return `${fmtNumber(d)} / km²`;
}

function fmtCoordPair(lat, lon, decimals = 2) {
  const la = Number(lat);
  const lo = Number(lon);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return '—';
  return `${Math.abs(la).toFixed(decimals)}°${la >= 0 ? 'N' : 'S'}, ${Math.abs(lo).toFixed(decimals)}°${lo >= 0 ? 'E' : 'W'}`;
}

function pluralizeAdminType(rawType, count) {
  const t = String(rawType || 'Region').trim();
  if (!t) return count === 1 ? 'Region' : 'Regions';
  if (count === 1) return t;
  const lower = t.toLowerCase();
  if (lower.endsWith('s') || lower.endsWith('ch') || lower.endsWith('sh') || lower.endsWith('x')) {
    return lower.endsWith('s') && !lower.endsWith('is') ? t : `${t}es`;
  }
  if (lower.endsWith('y') && !/[aeiou]y$/i.test(lower)) {
    return `${t.slice(0, -1)}ies`;
  }
  return `${t}s`;
}

function getAdmin1Summary(country, admin1) {
  const states = Array.isArray(admin1?.states) ? admin1.states : [];
  const count = Number(admin1?.count ?? states.length ?? country?.admin1Count ?? 0);
  if (!Number.isFinite(count) || count <= 0) {
    return { count: 0, label: '', unit: 'Regions', states: [] };
  }
  let dominantType = country?.admin1Type || '';
  if (!dominantType && states.length) {
    const counts = new Map();
    for (const st of states) {
      const tp = String(st?.type || '').trim();
      if (!tp) continue;
      counts.set(tp, (counts.get(tp) || 0) + 1);
    }
    let best = '';
    let bestN = 0;
    for (const [tp, n] of counts.entries()) {
      if (n > bestN) {
        best = tp;
        bestN = n;
      }
    }
    dominantType = best || 'Region';
  }
  if (!dominantType) dominantType = 'Region';
  const unit = pluralizeAdminType(dominantType, count);
  return { count, label: `${count} ${unit}`, unit, states };
}

function getLandmarkCategoryIcon(cat) {
  const c = String(cat || '').toLowerCase();
  if (c.includes('natural') || c.includes('mountain') || c.includes('peak') || c.includes('park') || c.includes('reef') || c.includes('fall') || c.includes('desert')) return '🏔';
  if (c.includes('sacred') || c.includes('temple') || c.includes('shrine') || c.includes('mosque') || c.includes('church')) return '🕌';
  if (c.includes('ancient') || c.includes('ruin') || c.includes('archaeo') || c.includes('pyramid')) return '🏺';
  if (c.includes('modern') || c.includes('bridge') || c.includes('tower') || c.includes('engineer')) return '🌉';
  if (c.includes('palace') || c.includes('castle') || c.includes('fort')) return '🏰';
  return '🏛';
}

function resolveHornbostelSachs(inst) {
  if (inst?.hornbostelSachs) return String(inst.hornbostelSachs);
  const key = `${inst?.id || ''} ${inst?.name || ''} ${inst?.family || ''}`.toLowerCase();
  if (/(koto|guzheng|gayageum|zither|kantele|cimbalom|santoor|santur|qanun|dan tranh|yangqin)/.test(key)) {
    return '312.22 · Box / Half-Tube Zither (Chordophone)';
  }
  if (/(erhu|morin|nyckelharpa|hardanger|fiddle|violin|sarangi|kemenche|rebab|gusle|gadulka|bowed|cello|viola)/.test(key)) {
    return '321.322-71 · Bowed Lute (Chordophone)';
  }
  if (/(kora|harp|lyre|nyatiti|krar|begena|valiha)/.test(key)) {
    return '322.1 · Bridge / Frame Harp & Lyre (Chordophone)';
  }
  if (/(sitar|oud|pipa|bouzouki|balalaika|charango|banjo|guitar|ukulele|saz|baglama|dombra|shamisen|lute|mandolin|tres|cuatro|rubab|rabab|dotara|berimbau|plucked)/.test(key)) {
    return '321.32 · Plucked Necked Lute (Chordophone)';
  }
  if (/(bandoneon|accordion|concertina|harmonium|sheng|khaen|free.?reed)/.test(key)) {
    return '412.132 · Free-Reed Aerophone';
  }
  if (/(duduk|bagpipe|zurna|shehnai|suona|oboe|shawm|double.?reed|reed)/.test(key)) {
    return '422.1 · Reedpipe Aerophone';
  }
  if (/(didgeridoo|alphorn|horn|trumpet|shofar|conch|brass|vuvuzela)/.test(key)) {
    return '423.1 · Lip-Vibrated Trumpet (Aerophone)';
  }
  if (/(shakuhachi|ney|quena|dizi|bansuri|whistle|flute|panpipe|zampona|siku|ocarina|kaval|aerophone|wind)/.test(key)) {
    return '421.11 · Edge-Blown Flute (Aerophone)';
  }
  if (/(mbira|kalimba|sansa|lamellophone)/.test(key)) {
    return '122.12 · Plucked Lamellophone (Idiophone)';
  }
  if (/(gamelan|metallophone|marimba|balafon|xylophone|steelpan|gong|bell|singing bowl|idiophone)/.test(key)) {
    return '111.22 · Struck Metallophone / Plaque (Idiophone)';
  }
  if (/(taiko|tabla|djembe|darbuka|bodhran|talking drum|dhol|mridangam|conga|bongo|cajon|drum|membranophone|percussion)/.test(key)) {
    return '211.2 · Tubular / Kettle Drum (Membranophone)';
  }
  if (key.includes('chordophone')) return '32 · Composite Chordophone';
  if (key.includes('aerophone')) return '42 · Wind Aerophone';
  if (key.includes('membranophone')) return '21 · Struck Membranophone';
  if (key.includes('idiophone')) return '111 · Struck Idiophone';
  return '32 / 42 · Traditional Acoustic Ensemble';
}

function friendlyInstrumentFamily(family) {
  const f = String(family || '').toLowerCase();
  if (f.includes('bowed') || f.includes('fiddle') || f.includes('violin')) return 'Bowed Strings';
  if (f.includes('zither') || f.includes('lute') || f.includes('harp') || f.includes('plucked') || f.includes('chordophone') || f.includes('string')) return 'Plucked Strings';
  if (f.includes('free-reed') || f.includes('accordion')) return 'Keys & Reeds';
  if (f.includes('flute') || f.includes('reed') || f.includes('wind') || f.includes('horn') || f.includes('aerophone') || f.includes('pipe')) return 'Winds & Flutes';
  if (f.includes('drum') || f.includes('membranophone')) return 'Drums & Beats';
  if (f.includes('idiophone') || f.includes('gong') || f.includes('bell') || f.includes('metallophone') || f.includes('marimba') || f.includes('lamellophone')) return 'Bells & Gongs';
  return String(family || 'Traditional').replace(/\s*\([^)]*\)/g, '').trim() || 'Traditional';
}

function normalizeGreetingComparable(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const RTL_SCRIPT_RE = /[\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0750-\u077F\u0780-\u07BF\u07C0-\u07FF\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const RTL_LANG_PREFIX_RE = /^(ar|fa|ur|ps|dv|he|yi|ug|sd|ckb|ku-arab)(?:[-_]|$)/i;
const PURE_LATIN_RE = /^[\u0000-\u024F\u1E00-\u1EFF\s\p{P}\p{N}]+$/u;

function isRtlGreeting(text, langTag = '') {
  const str = String(text || '').trim();
  if (RTL_SCRIPT_RE.test(str)) return true;
  // Do not force RTL on purely Latin-script transliterated phrases (e.g. Chad)
  if (/[A-Za-z\u00C0-\u024F]/.test(str)) return false;
  return RTL_LANG_PREFIX_RE.test(String(langTag || '').trim());
}

function buildKaraokeHtml(text, escapeFn) {
  const raw = String(text || '');
  if (!raw.trim()) return '';
  const parts = raw.split(/(\s+)/);
  let wordIdx = 0;
  const out = [];
  for (const part of parts) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      out.push(part);
    } else {
      out.push(`<span class="karaoke-word" data-word-idx="${wordIdx}">${escapeFn(part)}</span>`);
      wordIdx++;
    }
  }
  if (wordIdx === 0) {
    return `<span class="karaoke-word" data-word-idx="0">${escapeFn(raw)}</span>`;
  }
  return out.join('');
}

function formatPlaybackClock(sec) {
  const n = Number(sec);
  if (!Number.isFinite(n) || n < 0) return '0:00';
  const total = Math.floor(n);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function resolveGreetingProvenance(country, greeting, speechEngine, displayNativeOverride = null) {
  const fromEngine = typeof speechEngine?.getGreetingInfo === 'function'
    ? speechEngine.getGreetingInfo(country)
    : (typeof speechEngine?.getGreetingMeta === 'function' ? speechEngine.getGreetingMeta(country) : null);
  const iso2 = country?.iso2 ? String(country.iso2).toUpperCase() : '';
  const manifestClip = iso2 && speechEngine?._manifest && typeof speechEngine._manifest === 'object'
    ? (speechEngine._manifest[iso2] || null)
    : null;
  const countryAudio = country?.greetingAudio && typeof country.greetingAudio === 'object'
    ? country.greetingAudio
    : null;
  const engAudio = fromEngine && typeof fromEngine === 'object' ? fromEngine : null;
  const ga = {
    ...(engAudio || {}),
    ...(countryAudio || {}),
    ...(manifestClip || {}),
    ...(engAudio?.voiceSource ? { voiceSource: engAudio.voiceSource } : {}),
    ...(engAudio?.voiceLabel ? { voiceLabel: engAudio.voiceLabel } : {}),
    ...(engAudio?.speaker ? { speaker: engAudio.speaker } : {}),
    ...(engAudio?.license ? { license: engAudio.license } : {}),
    ...(engAudio?.sourceFile ? { sourceFile: engAudio.sourceFile } : {}),
    ...(engAudio?.clipScope ? { clipScope: engAudio.clipScope } : {}),
    ...(engAudio?.spokenText ? { spokenText: engAudio.spokenText } : {}),
    ...(engAudio?.spokenLanguage ? { spokenLanguage: engAudio.spokenLanguage } : {}),
    ...(engAudio?.secondaryOfficialLanguage ? { secondaryOfficialLanguage: engAudio.secondaryOfficialLanguage } : {})
  };

  const rawSource = String(ga.voiceSource || '').trim();
  const isHuman = /human|lingua\s*libre|wikimedia\s*commons/i.test(rawSource)
    || ga.isHuman === true
    || String(ga.authenticity || '').toLowerCase() === 'human';
  const isKokoro = !isHuman && /kokoro|neural/i.test(rawSource);
  const isPhoneticGuide = !isHuman && /phonetic/i.test(rawSource);

  const badgeIcon = isHuman ? '🎙️' : (isKokoro ? '✨' : '🔊');
  const badgeLabel = isHuman
    ? (/wikimedia\s*commons/i.test(rawSource) ? 'Human Native Speaker (Wikimedia Commons)' : 'Human Native Speaker (Lingua Libre)')
    : isKokoro
      ? (isPhoneticGuide ? 'Neural Phonetic Guide (Kokoro-82M)' : 'Neural Voice (Kokoro-82M)')
      : (isPhoneticGuide ? 'Phonetic Guide (TTS)' : 'Synthesized Voice (TTS)');

  const speaker = String(
    ga.speaker || ga.recorder || ga.author || ga.voiceLabel || ga.voiceName || ''
  ).trim();
  const license = String(ga.license || (isHuman ? 'CC BY-SA 4.0' : '')).trim();
  const voiceLabel = String(
    ga.voiceLabel || ga.voiceName || greeting?.language || ''
  ).trim();

  const creditParts = isHuman
    ? [speaker && !/lingua\s*libre/i.test(speaker) ? speaker : '', license].filter(Boolean)
    : [voiceLabel].filter(Boolean);

  const clipScope = String(ga.clipScope || '').trim().toLowerCase();
  const spokenText = String(ga.spokenText || '').trim();
  const displayedNative = displayNativeOverride || greeting?.displayNative || greeting?.phraseNative || greeting?.native || '';
  const normSpoken = normalizeGreetingComparable(spokenText);
  const normNative = normalizeGreetingComparable(displayedNative);
  const spokenDiffersFromDisplayed = Boolean(
    normSpoken && normNative && normSpoken !== normNative
  );
  const shouldShowSpokenNote = Boolean(
    clipScope === 'greeting' || spokenDiffersFromDisplayed
  );
  const cleanSpokenText = spokenText
    .replace(/^["“”'‘’\s]+|["“”'‘’\s]+$/g, '')
    .trim();
  const clipScopeNote = shouldShowSpokenNote
    ? (cleanSpokenText ? `Spoken in audio: “${cleanSpokenText}”` : 'Spoken greeting clip')
    : '';

  const spokenLanguage = String(
    ga.spokenLanguage || country?.greeting?.spokenLanguage || ''
  ).trim();
  const secondaryOfficialLanguage = String(
    ga.secondaryOfficialLanguage || country?.greeting?.secondaryOfficialLanguage || ''
  ).trim();
  const spokenLanguageNote = spokenLanguage
    ? (secondaryOfficialLanguage
      ? `Audio plays ${spokenLanguage} greeting (${secondaryOfficialLanguage} is also an official language)`
      : `Audio plays ${spokenLanguage} greeting`)
    : '';

  return {
    isHuman,
    isPhoneticGuide,
    badgeIcon,
    badgeLabel,
    speaker,
    license,
    voiceLabel,
    clipScope,
    spokenText,
    cleanSpokenText,
    clipScopeNote,
    spokenLanguage,
    secondaryOfficialLanguage,
    spokenLanguageNote,
    creditText: creditParts.join(' · '),
    hasRecording: Boolean(ga.file || ga.url || ga.src),
    raw: ga
  };
}

function resolveMusicTrack(country, ethnoAudio) {
  const fromEngine = typeof ethnoAudio?.getTrackInfo === 'function'
    ? ethnoAudio.getTrackInfo(country)
    : (typeof ethnoAudio?.getMusicTrack === 'function'
      ? ethnoAudio.getMusicTrack(country)
      : (typeof ethnoAudio?.getTrackForCountry === 'function' ? ethnoAudio.getTrackForCountry(country) : null));
  const baseTrack = country?.musicTrack && typeof country.musicTrack === 'object' ? country.musicTrack : null;
  const engTrack = fromEngine && typeof fromEngine === 'object' ? fromEngine : null;
  if (!baseTrack && !engTrack) return null;

  const track = { ...(baseTrack || {}), ...(engTrack || {}) };
  const title = track.title || track.name || '';
  const file = track.file || track.url || track.src || '';
  if (!title && !file) return null;

  const rawAuth = String(engTrack?.authenticity || baseTrack?.authenticity || 'field_recording').trim().toLowerCase();
  const authenticity =
    rawAuth === 'regional_standin' || rawAuth === 'studio_demo' || rawAuth === 'field_recording'
      ? rawAuth
      : 'field_recording';
  const isFieldRecording = authenticity === 'field_recording';
  const isRegionalStandin = authenticity === 'regional_standin';
  const isStudioDemo = authenticity === 'studio_demo';
  const sourceFile = String(track.sourceFile || baseTrack?.sourceFile || '').trim();

  const engDur = Number(engTrack?.durationSec);
  const baseDur = Number(baseTrack?.durationSec);
  const mergedDur = Number(track.durationSec);
  const durationSec = Number.isFinite(engDur) && engDur > 0
    ? engDur
    : (Number.isFinite(baseDur) && baseDur > 0
      ? baseDur
      : (Number.isFinite(mergedDur) && mergedDur > 0 ? mergedDur : null));

  const tierMeta = isStudioDemo
    ? {
        tierClass: 'is-demo',
        badgeIcon: '🎼',
        badgeLabel: 'Instrument Demonstration',
        eyebrowIdle: 'INSTRUMENT DEMONSTRATION',
        eyebrowPlaying: 'NOW PLAYING — INSTRUMENT DEMONSTRATION',
        studioPlayIdle: 'Play Instrument Demo',
        studioPlayActive: 'Stop Instrument Demo'
      }
    : isRegionalStandin
      ? {
          tierClass: 'is-regional',
          badgeIcon: '🎵',
          badgeLabel: 'Regional Tradition Recording',
          eyebrowIdle: 'REGIONAL TRADITION RECORDING',
          eyebrowPlaying: 'NOW PLAYING — REGIONAL TRADITION RECORDING',
          studioPlayIdle: 'Play Regional Recording',
          studioPlayActive: 'Stop Regional Recording'
        }
      : {
          tierClass: 'is-archive',
          badgeIcon: '🎧',
          badgeLabel: 'Archive Field Recording',
          eyebrowIdle: 'ARCHIVE FIELD RECORDING',
          eyebrowPlaying: 'NOW PLAYING — ARCHIVE FIELD RECORDING',
          studioPlayIdle: 'Play Archive Recording',
          studioPlayActive: 'Stop Archive Recording'
        };

  return {
    trackId: track.trackId || '',
    title: title || `${country?.name || 'Regional'} Traditional Performance`,
    performer: track.performer || track.artist || track.author || track.creator || 'Traditional Ensemble',
    source: track.source || track.archive || 'Wikimedia Commons',
    sourceFile,
    license: track.license || 'CC BY-SA / Public Domain',
    authenticity,
    isFieldRecording,
    isRegionalStandin,
    isStudioDemo,
    ...tierMeta,
    durationSec,
    file,
    pageUrl: track.pageUrl || track.wikiUrl || '',
    notes: track.notes || track.description || ''
  };
}

function shortCardSnippet(str, maxLen = 42) {
  const clean = String(str || '').split(/[;—–(]/)[0].trim();
  if (!clean) return '—';
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).trimEnd() + '…';
}

function parseUtcOffsetHours(utcOffset, lon = 0) {
  if (typeof utcOffset === 'number' && Number.isFinite(utcOffset)) return utcOffset;
  if (typeof utcOffset === 'string') {
    const trimmed = utcOffset.trim();
    const num = Number(trimmed);
    if (Number.isFinite(num)) return num;
    const match = trimmed.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);
    if (match) {
      const sign = match[1] === '-' ? -1 : 1;
      const hrs = parseInt(match[2], 10);
      const mins = match[3] ? parseInt(match[3], 10) : 0;
      return sign * (hrs + mins / 60);
    }
  }
  if (Number.isFinite(Number(lon))) {
    return Math.round(Number(lon) / 15);
  }
  return 0;
}

function formatUtcLabel(offsetHours) {
  const sign = offsetHours >= 0 ? '+' : '−';
  const abs = Math.abs(offsetHours);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  return m > 0 ? `UTC${sign}${h}:${String(m).padStart(2, '0')}` : `UTC${sign}${h}`;
}

function computeLocalTime(offsetHours) {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utcMs + offsetHours * 3600000);
  const hh = local.getHours();
  const mm = local.getMinutes();
  const ss = local.getSeconds();
  const isDay = hh >= 6 && hh < 19;
  return {
    timeStr: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`,
    shortStr: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
    isDay,
    utcLabel: formatUtcLabel(offsetHours)
  };
}

function formatCurrency(cur) {
  if (!cur) return '—';
  if (typeof cur === 'string') return cur;
  if (Array.isArray(cur)) {
    return cur.map(formatCurrency).filter(Boolean).slice(0, 2).join(', ') || '—';
  }
  if (typeof cur === 'object') {
    const sym = cur.symbol ? ` (${cur.symbol})` : '';
    const code = cur.code ? ` ${cur.code}` : '';
    return `${cur.name || cur.code || 'Local Currency'}${sym || code}`.trim();
  }
  return String(cur);
}

function getCapitalName(country) {
  if (!country) return '—';
  if (Array.isArray(country.capital)) return country.capital[0] || '—';
  return country.capital || '—';
}

function formatBiomeLabel(country) {
  const raw = country?.biomeLabel || country?.biome || 'Temperate';
  return String(raw)
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function resolveGeoEntry(geoData, iso2) {
  if (!geoData || !iso2) return null;
  const code = String(iso2).toUpperCase();
  if (geoData[code]) return geoData[code];
  if (geoData.countries?.[code]) return geoData.countries[code];
  if (geoData.byIso2?.[code]) return geoData.byIso2[code];
  if (Array.isArray(geoData)) {
    return geoData.find((e) => String(e.iso2 || '').toUpperCase() === code) || null;
  }
  if (Array.isArray(geoData.countries)) {
    return geoData.countries.find((e) => String(e.iso2 || '').toUpperCase() === code) || null;
  }
  return null;
}

function getFlagMarkup(flagsMap, iso2, alt = '') {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
  if (raw.trim().startsWith('<svg')) {
    return raw;
  }
  if (raw.startsWith('data:image/')) {
    const safeAlt = String(alt || code).replace(/"/g, '&quot;');
    return `<img src="${raw}" alt="${safeAlt} flag" class="flag-img-inner" />`;
  }
  // Clean heraldic monogram fallback (zero broken images)
  const label = code || '••';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${label}</text></svg>`;
}

function normalizeGreeting(country) {
  const g = country?.greeting || {};
  const native = g.native || g.phrase || g.text || g.phraseNative || country?.greetingNative || `Hello from ${country?.name || ''}`;
  const phraseNative = g.phraseNative || '';
  const displayNative = phraseNative || native || '';
  const romanized = g.romanized || g.pronunciation || g.phonetic || country?.greetingRomanized || '';
  const english = g.english || g.translation || g.meaning || country?.greetingEnglish || 'Hello / Welcome';
  const language = g.languageName || g.language || (Array.isArray(country?.languages) ? (typeof country.languages[0] === 'string' ? country.languages[0] : country.languages[0]?.name) : country?.language) || 'Local Language';
  const family = g.languageFamily || country?.languageFamily || g.family || 'World Languages';
  const bcp47 = g.langTag || g.bcp47 || g.lang || country?.langCode || 'en-US';
  const isRtl = isRtlGreeting(displayNative, bcp47);

  const normNative = normalizeGreetingComparable(native);
  const normPhrase = normalizeGreetingComparable(phraseNative);
  const normRomanized = normalizeGreetingComparable(romanized);
  const normEnglish = normalizeGreetingComparable(english);
  const isDisplayPureLatin = Boolean(displayNative && PURE_LATIN_RE.test(displayNative));

  const showRomanized = Boolean(
    romanized &&
    normRomanized &&
    !isDisplayPureLatin &&
    normRomanized !== normNative &&
    normRomanized !== normPhrase
  );
  const showEnglish = Boolean(
    english &&
    normEnglish &&
    normEnglish !== normNative &&
    normEnglish !== normPhrase &&
    (!showRomanized || normEnglish !== normRomanized)
  );

  return { native, phraseNative, displayNative, isRtl, romanized, english, showRomanized, showEnglish, language, family, bcp47 };
}

function normalizeInstruments(country, ethnoAudio) {
  const fromAudio = typeof ethnoAudio?.getCountryInstruments === 'function'
    ? ethnoAudio.getCountryInstruments(country)
    : typeof ethnoAudio?.getInstrumentsForCountry === 'function'
      ? ethnoAudio.getInstrumentsForCountry(country)
      : null;

  const rawList = Array.isArray(country?.instruments) && country.instruments.length
    ? country.instruments
    : Array.isArray(country?.music?.instruments) && country.music.instruments.length
      ? country.music.instruments
      : Array.isArray(fromAudio) && fromAudio.length
        ? fromAudio
        : ['Acoustic Lute', 'Bamboo Flute', 'Frame Drum'];

  return rawList.slice(0, 4).map((item, idx) => {
    if (typeof item === 'string') {
      const meta = typeof ethnoAudio?.getInstrumentMeta === 'function'
        ? ethnoAudio.getInstrumentMeta(item)
        : null;
      return {
        index: idx,
        id: meta?.id || item.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        name: meta?.name || item,
        family: meta?.family || (idx === 0 ? 'Chordophone' : idx === 1 ? 'Aerophone' : 'Percussion'),
        hornbostelSachs: meta?.hornbostelSachs || '',
        description: meta?.shortDesc || meta?.description || `Traditional ${humanizeMusicRegion(country?.musicRegionLabel || country?.music?.region || country?.subregion || 'regional')} instrument.`,
        scholarNote: meta?.scholarNote || meta?.acoustics || `Integral voice in the ${country?.music?.scaleName || 'regional modal'} ensemble tradition.`
      };
    }
    const id = item.id || item.voiceType || item.voice || item.key || String(item.name || `inst_${idx}`).toLowerCase().replace(/[^a-z0-9]+/g, '_');
    const meta = typeof ethnoAudio?.getInstrumentMeta === 'function'
      ? ethnoAudio.getInstrumentMeta(id)
      : null;
    return {
      index: idx,
      id,
      name: item.name || meta?.name || id,
      family: item.family || item.category || meta?.family || 'Traditional',
      hornbostelSachs: item.hornbostelSachs || meta?.hornbostelSachs || '',
      description: item.shortDesc || item.description || item.summary || meta?.shortDesc || meta?.description || `Characteristic sound of ${country?.name || 'the region'}.`,
      scholarNote: item.scholarNote || item.ethnomusicology || item.acoustics || meta?.scholarNote || ''
    };
  });
}

function resolveCountryScaleId(country) {
  const direct = country?.scaleId || country?.scale || country?.music?.scaleId || country?.music?.scale;
  if (direct && SCALES?.[direct]) return direct;
  const region = String(country?.subregion || country?.region || country?.continent || '').toLowerCase();
  if (region.includes('south asia') || region.includes('india')) return 'raga_yaman';
  if (region.includes('middle east') || region.includes('west asia') || region.includes('north africa')) return 'maqam_hijaz';
  if (region.includes('east asia')) return 'chinese_pentatonic';
  if (region.includes('south-eastern asia') || region.includes('southeast asia')) return 'pelog';
  if (region.includes('west africa')) return 'west_african_penta';
  if (region.includes('africa')) return 'mbira_hexatonic';
  if (region.includes('northern europe')) return 'nordic_lydian';
  if (region.includes('eastern europe') || region.includes('balkan')) return 'balkan_aksak';
  if (region.includes('southern europe')) return 'iberian_phrygian';
  if (region.includes('europe')) return 'celtic_dorian';
  if (region.includes('caribbean') || region.includes('central america')) return 'caribbean_major';
  if (region.includes('south america')) return 'andean_minor';
  if (region.includes('north america')) return 'appalachian_mixolydian';
  if (region.includes('oceania') || region.includes('pacific')) return 'polynesian_major';
  return 'chinese_pentatonic';
}

function normalizeScale(country, ethnoAudio) {
  const scaleId = resolveCountryScaleId(country);
  const scaleDef = SCALES?.[scaleId] || null;
  const fromNotes = typeof ethnoAudio?.getScaleNotes === 'function'
    ? ethnoAudio.getScaleNotes(scaleId)
    : null;

  const name = country?.music?.scaleName
    || country?.scaleName
    || scaleDef?.name
    || `${country?.music?.region || country?.subregion || 'Regional'} Modal Scale`;

  const rawNotes = Array.isArray(fromNotes) && fromNotes.length
    ? fromNotes
    : Array.isArray(scaleDef?.labels) && scaleDef.labels.length
      ? scaleDef.labels.map((label, i) => ({
          label,
          degree: scaleDef.degrees?.[i] || String(i + 1),
          cents: scaleDef.cents?.[i] ?? 0
        }))
      : DEFAULT_SCALE_NOTES.map((label, i) => ({ label, degree: String(i + 1), cents: 0 }));

  const notes = [];
  for (let i = 0; i < 8; i++) {
    const n = rawNotes[i % rawNotes.length];
    if (typeof n === 'string') {
      notes.push({ label: n, degree: String(i + 1), cents: 0 });
    } else {
      notes.push({
        label: n?.label || n?.note || DEFAULT_SCALE_NOTES[i],
        degree: n?.degree || String(i + 1),
        cents: n?.cents ?? 0
      });
    }
  }

  const centsSummary = Array.isArray(scaleDef?.cents)
    ? scaleDef.cents.slice(0, 8).map((c) => `${c}¢`).join(' · ')
    : '';
  const intervals = country?.music?.intervals || centsSummary;
  const description = country?.music?.description
    || country?.music?.ethnomusicology
    || scaleDef?.description
    || `Explore the signature melodic intervals and rhythmic phrasing of ${country?.name || 'this region'}.`;
  const scholarNote = country?.music?.scholarNote
    || country?.scholar?.music
    || (intervals ? `Tuning intervals: ${intervals}${scaleDef?.origin ? ` (${scaleDef.origin})` : ''}.` : `Modal organization draws from historic ${country?.music?.region || country?.continent || 'regional'} tonal systems.`);

  const region = humanizeMusicRegion(
    country?.musicRegionLabel
      || country?.music?.regionLabel
      || country?.music?.region
      || country?.musicRegion
      || scaleDef?.origin
      || country?.subregion
      || country?.continent
      || 'World Music'
  );

  const rootHz = scaleDef?.rootHz ? `${scaleDef.rootHz.toFixed(1)} Hz` : '';
  const stepFormula = Array.isArray(scaleDef?.cents) && scaleDef.cents.length > 1
    ? scaleDef.cents.slice(1, 8).map((c, idx) => `${c - scaleDef.cents[idx]}¢`).join(' – ')
    : '';
  const friendlyMood = `Tap any glowing pad below to play notes from ${country?.name || 'this nation'}'s ${region.toLowerCase()} soundscape — every note blends together in harmony!`;

  return { scaleId, name, notes, intervals, stepFormula, rootHz, origin: scaleDef?.origin || region, description, friendlyMood, scholarNote, region };
}

function extractText(val) {
  if (!val) return '';
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val)) return val.map(extractText).filter(Boolean).join(' · ');
  if (typeof val === 'object') {
    const parts = [val.name || val.title, val.description || val.summary || val.detail].filter(Boolean);
    return parts.join(' — ');
  }
  return String(val);
}

function buildNarrativeSections(country, depthTier) {
  const name = country?.name || 'This nation';
  const capital = getCapitalName(country);
  const region = country?.subregion || country?.continent || 'the world';
  const area = Number(country?.area || 0);
  const pop = Number(country?.population || 0);
  const density = area > 0 && pop > 0 ? Math.round(pop / area) : null;

  const w = country?.wonder || country?.wonders || {};
  const tierObj = country?.[depthTier] || country?.tiers?.[depthTier] || country?.content?.[depthTier] || {};
  const tierText = typeof tierObj === 'string'
    ? tierObj
    : (tierObj.summary || tierObj.narrative || tierObj.overview || tierObj.intro || '');

  const explorerFact = extractText(w.explorerFact || country?.didYouKnow || country?.funFact || w.didYouKnow || country?.explorer?.funFact || tierObj?.funFact);
  const navigatorSummary = extractText(w.navigatorSummary || tierText || country?.summary);
  const scholarNote = extractText(w.scholarNote || country?.scholar?.summary || tierText);
  const flagStory = extractText(w.flagStory || country?.flagStory || country?.explorer?.flagStory || tierObj?.flagStory);
  const didYouKnow = explorerFact;
  const landmark = extractText(w.landmark || country?.landmark || country?.media?.photoCaption);
  const history = extractText(w.contribution || country?.history || country?.navigator?.history || country?.scholar?.history || tierObj?.history);
  const geography = extractText(country?.biomeLabel ? `${country.biomeLabel} across ${region}` : (country?.geography || country?.tectonics || tierObj?.geography));
  const geopolitics = extractText(country?.geopolitics || country?.scholar?.geopolitics || country?.scholar?.demographics || tierObj?.geopolitics);
  const unesco = extractText(w.unesco || country?.unesco || country?.scholar?.unesco);

  if (depthTier === 'explorer') {
    return {
      editionLabel: 'Explorer Edition',
      lead: explorerFact || tierText || country?.summary || `Welcome to ${name} in ${region}! Its capital city is ${capital}, and it is full of amazing music, wildlife, and stories waiting to be discovered.`,
      highlights: [
        flagStory ? { label: 'Flag Story', text: flagStory } : null,
        w.animal ? { label: 'Amazing Wildlife', text: extractText(w.animal) } : null,
        w.dish ? { label: 'Signature Dish', text: extractText(w.dish) } : null,
        landmark ? { label: 'Must-See Sight', text: landmark } : null
      ].filter(Boolean)
    };
  }

  if (depthTier === 'scholar') {
    const coordStr = `${Math.abs(Number(country?.lat || 0)).toFixed(2)}°${Number(country?.lat || 0) >= 0 ? 'N' : 'S'}, ${Math.abs(Number(country?.lon ?? country?.lng ?? 0)).toFixed(2)}°${Number(country?.lon ?? country?.lng ?? 0) >= 0 ? 'E' : 'W'}`;
    const demoNote = density
      ? `Population of ${fmtPopulation(pop)} distributed across ${fmtArea(area)} (~${fmtNumber(density)} inhabitants/km²), centered on ${coordStr}.`
      : `Situated in ${region} at ${coordStr}, administered from ${capital}.`;
    return {
      editionLabel: 'Scholar Monograph',
      lead: scholarNote || navigatorSummary || `${name} (${country?.officialName || name}) occupies a distinctive physical and cultural position within ${region}.`,
      highlights: [
        { label: 'Demographics & Spatial Profile', text: geopolitics || demoNote },
        history ? { label: 'Cultural Legacy & Innovations', text: history } : null,
        unesco ? { label: 'UNESCO Heritage & Recognition', text: unesco } : null
      ].filter(Boolean)
    };
  }

  // Navigator
  return {
    editionLabel: 'Navigator Edition',
    lead: navigatorSummary || `${name} is a vibrant nation in ${region}, with ${capital} as its capital and a rich tapestry of geography, language, and living cultural traditions.`,
    highlights: [
      landmark ? { label: 'Iconic Landmark', text: landmark } : null,
      w.festival ? { label: 'Signature Festival', text: extractText(w.festival) } : null,
      flagStory ? { label: 'Flag Symbolism', text: flagStory } : null
    ].filter(Boolean)
  };
}

function buildWonderCards(country, depthTier) {
  const w = country?.wonder || country?.wonders || {};
  const wildlife = extractText(w.animal || w.wildlife || country?.wildlife || country?.nationalAnimal || country?.animal);
  const cuisine = extractText(w.dish || w.cuisine || country?.cuisine || country?.dish || country?.food);
  const landmark = extractText(w.landmark || country?.landmark || country?.media?.photoTitle);
  const festival = extractText(w.festival || country?.festival || country?.celebration);
  const contribution = extractText(w.contribution || country?.contribution || country?.invention || country?.culturalContribution);
  const unesco = extractText(w.unesco || country?.unesco);
  const flagStory = extractText(w.flagStory || country?.flagStory);
  const didYouKnow = extractText(w.explorerFact || w.didYouKnow || country?.didYouKnow || country?.funFact);

  const cards = [
    {
      icon: '🐾',
      accent: 'teal',
      label: depthTier === 'explorer' ? 'Amazing Animal' : 'National Wildlife',
      value: wildlife || `Native fauna adapted to ${formatBiomeLabel(country).toLowerCase()} habitats.`
    },
    {
      icon: '🍲',
      accent: 'gold',
      label: depthTier === 'explorer' ? 'Yummy Dish' : 'Signature Cuisine',
      value: cuisine || `Beloved regional culinary traditions of ${country?.name || 'the nation'}.`
    },
    {
      icon: '🏛',
      accent: 'gold',
      label: 'Iconic Landmark',
      value: landmark || `Historic architecture and natural landscapes of ${country?.name || 'the nation'}.`
    },
    {
      icon: '🎉',
      accent: 'coral',
      label: 'Living Festival',
      value: festival || `Seasonal music, dance, and community celebrations across ${country?.subregion || 'the region'}.`
    },
    {
      icon: '✦',
      accent: 'teal',
      label: 'Cultural Gift',
      value: contribution || `Enduring contributions to art, craftsmanship, storytelling, and world heritage.`
    },
    {
      icon: '🌐',
      accent: 'gold',
      label: 'UNESCO Heritage',
      value: unesco || `Celebrated sites of universal cultural and natural value in ${country?.name || 'the nation'}.`
    },
    {
      icon: '⚑',
      accent: 'coral',
      label: 'Flag Story',
      value: flagStory || `Colors and emblems representing the history, land, and aspirations of ${country?.name || 'the nation'}.`
    },
    {
      icon: '💡',
      accent: 'teal',
      label: depthTier === 'scholar' ? 'Notable Distinction' : 'Did You Know?',
      value: didYouKnow || `${country?.name || 'This nation'} spans ${fmtArea(country?.area)} in ${country?.subregion || country?.continent || 'its region'}.`
    }
  ];

  return cards;
}

export class DossierUI {
  constructor(rootEl, {
    flagsMap = {},
    geoData = null,
    ethnoAudio = null,
    speechEngine = null,
    countries = null,
    onSelectNeighbor = null,
    onSelectLandmark = null,
    onClose = null,
    onStampClick = null,
    onExpandedChange = null
  } = {}) {
    this.rootEl = rootEl;
    this.flagsMap = flagsMap || {};
    this.geoData = geoData;
    this.ethnoAudio = ethnoAudio;
    this.speechEngine = speechEngine;
    this.onSelectNeighbor = onSelectNeighbor;
    this.onSelectLandmark = onSelectLandmark;
    this.onClose = onClose;
    this.onStampClick = onStampClick;
    this.onExpandedChange = onExpandedChange;

    this.mediaTheater = new MediaTheater({
      ethnoAudio,
      onSelectLandmark: (lm, idx) => {
        this.onSelectLandmark?.(lm, idx);
      }
    });

    this._country = null;
    this._admin1Data = null;
    this._activeLandmarkIndex = -1;
    this._depthTier = 'navigator';
    this._activeTab = 'overview';
    this._prevCountry = null;
    this._distanceKm = null;
    this._isVisited = false;
    this._open = false;
    this._expanded = false;
    this._melodyPlaying = false;
    this._melodyStartTime = 0;
    this._currentTrackDurationSec = 12;
    this._loopFallback = true;
    this._speechActive = false;
    this._selectedInstrumentId = null;
    this._instruments = [];
    this._scaleInfo = null;
    this._padEnergy = 0;
    this._clockTimer = null;
    this._speechTimer = null;
    this._vizRaf = null;
    this._vizCanvas = null;
    this._vizCtx = null;
    this._freqBuf = new Uint8Array(64);
    this._melodyStopTimeout = null;

    // Country lookup indexes for neighbor chips (ISO2 & ISO3)
    this._byIso2 = new Map();
    this._byIso3 = new Map();
    this._allCountries = [];
    this._indexCountries(countries, geoData);

    this._onKeyDown = this._handleKeyDown.bind(this);
    window.addEventListener('keydown', this._onKeyDown);

    this._initShell();
  }

  _indexCountries(countries, geoData) {
    if (Array.isArray(countries)) {
      this._allCountries = countries;
      for (const c of countries) {
        if (c?.iso2) this._byIso2.set(String(c.iso2).toUpperCase(), c);
        if (c?.iso3) this._byIso3.set(String(c.iso3).toUpperCase(), c);
      }
    } else if (countries && typeof countries === 'object') {
      for (const [k, c] of Object.entries(countries)) {
        if (!c) continue;
        const iso2 = String(c.iso2 || k).toUpperCase();
        this._byIso2.set(iso2, c);
        if (c.iso3) this._byIso3.set(String(c.iso3).toUpperCase(), c);
        this._allCountries.push(c);
      }
    }
    if (geoData && typeof geoData === 'object') {
      const list = Array.isArray(geoData)
        ? geoData
        : Array.isArray(geoData.countries)
          ? geoData.countries
          : Object.values(geoData.countries || geoData.byIso2 || geoData);
      for (const g of list) {
        if (!g || typeof g !== 'object') continue;
        const iso2 = g.iso2 ? String(g.iso2).toUpperCase() : '';
        const iso3 = g.iso3 ? String(g.iso3).toUpperCase() : '';
        if (iso2 && !this._byIso2.has(iso2)) this._byIso2.set(iso2, g);
        if (iso3 && iso2 && !this._byIso3.has(iso3)) this._byIso3.set(iso3, { ...g, iso2 });
      }
    }
  }

  _resolveNeighbor(code) {
    const raw = String(code || '').toUpperCase().trim();
    if (!raw) return null;
    if (this._byIso2.has(raw)) {
      const c = this._byIso2.get(raw);
      return { iso2: raw, name: c.name || this._displayRegionName(raw) };
    }
    if (this._byIso3.has(raw)) {
      const c = this._byIso3.get(raw);
      const iso2 = String(c.iso2 || '').toUpperCase();
      if (iso2) return { iso2, name: c.name || this._displayRegionName(iso2) };
    }
    if (raw.length === 2) {
      return { iso2: raw, name: this._displayRegionName(raw) };
    }
    return null;
  }

  _displayRegionName(iso2) {
    try {
      return REGION_DISPLAY?.of(iso2) || iso2;
    } catch {
      return iso2;
    }
  }

  _findRegionalOceanHops(country) {
    if (!country || !this._allCountries.length) return [];
    const lat1 = Number(country.lat);
    const lon1 = Number(country.lon ?? country.lng);
    if (!Number.isFinite(lat1) || !Number.isFinite(lon1)) return [];
    const iso2 = String(country.iso2 || '').toUpperCase();
    return this._allCountries
      .filter((c) => c && String(c.iso2 || '').toUpperCase() !== iso2 && Number.isFinite(Number(c.lat)))
      .map((c) => {
        const dLat = Number(c.lat) - lat1;
        let dLon = Number(c.lon ?? c.lng ?? 0) - lon1;
        if (dLon > 180) dLon -= 360;
        if (dLon < -180) dLon += 360;
        return { c, d2: dLat * dLat + dLon * dLon };
      })
      .sort((a, b) => a.d2 - b.d2)
      .slice(0, 4)
      .map((x) => ({ iso2: String(x.c.iso2).toUpperCase(), name: x.c.name || x.c.iso2 }));
  }

  _initShell() {
    if (!this.rootEl) return;
    this.rootEl.classList.add('dossier-drawer');
    this.rootEl.setAttribute('aria-hidden', 'true');
  }

  isOpen() {
    return this._open;
  }

  getLayoutOffsets() {
    if (!this._open) return { dxPx: 0, dyPx: 0 };
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const h = typeof window !== 'undefined' ? window.innerHeight : 900;
    // Three.js camera.setViewOffset(+dx, +dy) shifts the rendered globe LEFT (+dx) and UP (+dy)
    if (w <= 860) {
      const sheetFrac = this._expanded ? 0.72 : 0.47;
      return { dxPx: 0, dyPx: Math.round(h * sheetFrac * 0.45) };
    }
    if (w <= 1100) {
      return { dxPx: 186, dyPx: -14 };
    }
    return { dxPx: 212, dyPx: -14 };
  }

  /**
   * Returns the exact unobstructed globe viewport rect { left, top, right, bottom } in CSS px
   * so LabelEngine never draws or clips landmark pill badges beneath the Dossier Drawer or Sheet.
   */
  getSafeViewportRect() {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const h = typeof window !== 'undefined' ? window.innerHeight : 900;
    const top = 74;

    if (!this._open) {
      return { left: 14, top, right: Math.max(14, w - 14), bottom: Math.max(top, h - 18) };
    }
    if (w <= 860) {
      const sheetFrac = this._expanded ? 0.72 : 0.47;
      return {
        left: 12,
        top,
        right: Math.max(12, w - 12),
        bottom: Math.max(top + 20, Math.round(h * (1 - sheetFrac)) - 14)
      };
    }
    if (w <= 1100) {
      return { left: 14, top, right: Math.max(14, w - 384), bottom: Math.max(top, h - 18) };
    }
    return { left: 14, top, right: Math.max(14, w - 434), bottom: Math.max(top, h - 18) };
  }

  _isLoopEnabled() {
    if (typeof this.ethnoAudio?.isLoopEnabled === 'function') {
      return Boolean(this.ethnoAudio.isLoopEnabled());
    }
    return this._loopFallback;
  }

  open(country, { depthTier = 'navigator', prevCountry = null, distanceKm = null, isVisited = false } = {}) {
    if (!country || !this.rootEl) return;
    const isNewCountry = this._country?.iso2 !== country.iso2;

    this._stopTimersAndAudio(isNewCountry);
    this._country = country;
    this._depthTier = depthTier || this._depthTier || 'navigator';
    this._prevCountry = prevCountry;
    this._distanceKm = distanceKm;
    this._isVisited = Boolean(isVisited);
    this._open = true;

    if (isNewCountry) {
      this._selectedInstrumentId = null;
      this._admin1Data = null;
      this._activeLandmarkIndex = -1;
    }

    this._renderAll();
    this.rootEl.dataset.tier = this._depthTier;
    this.rootEl.classList.add('is-open');
    this.rootEl.classList.toggle('is-expanded', this._expanded);
    this.rootEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('dossier-open');
    document.body.classList.toggle('dossier-expanded', this._expanded);
  }

  setAdmin1Data(iso2, admin1Data) {
    const code = String(iso2 || '').toUpperCase();
    if (!this._country || String(this._country.iso2 || '').toUpperCase() !== code) return;
    this._admin1Data = admin1Data || null;
    const summary = getAdmin1Summary(this._country, this._admin1Data);

    const badge = this.rootEl?.querySelector('[data-role="admin1-count-badge"]');
    if (badge) {
      if (summary.count > 0) {
        badge.textContent = summary.label;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
    this.rootEl?.querySelectorAll('[data-role="scholar-admin1-value"]').forEach((el) => {
      el.textContent = summary.count > 0 ? summary.label : 'Unitary / City-State';
    });
    const statesPreview = this.rootEl?.querySelector('[data-role="admin1-states-preview"]');
    if (statesPreview && summary.states.length > 0) {
      const sampleNames = summary.states.slice(0, 6).map((s) => s.name).filter(Boolean);
      const more = summary.count > sampleNames.length ? ` +${summary.count - sampleNames.length} more` : '';
      statesPreview.textContent = `${sampleNames.join(' · ')}${more}`;
      statesPreview.hidden = false;
    }
  }

  setActiveLandmark(index) {
    this._activeLandmarkIndex = Number.isFinite(Number(index)) ? Number(index) : -1;
    this.rootEl?.querySelectorAll('[data-landmark-index]').forEach((btn) => {
      const idx = Number(btn.dataset.landmarkIndex);
      btn.classList.toggle('is-active', idx === this._activeLandmarkIndex);
    });
  }

  setVisited(isVisited) {
    this._isVisited = Boolean(isVisited);
    const stampBtn = this.rootEl?.querySelector('[data-action="open-stamp"]');
    if (stampBtn) {
      stampBtn.classList.toggle('is-stamped', this._isVisited);
      stampBtn.innerHTML = this._isVisited
        ? '<span class="stamp-dot">✓</span><span>Stamped</span>'
        : '<span class="stamp-dot">✦</span><span>Passport</span>';
    }
  }

  setDepthTier(tier) {
    if (!tier || tier === this._depthTier) return;
    this._depthTier = tier;
    if (this.rootEl) {
      this.rootEl.dataset.tier = this._depthTier;
    }
    if (this._open && this._country) {
      const prevTab = this._activeTab;
      this._renderAll();
      this.setActiveTab(prevTab);
    }
  }

  setActiveTab(tabId) {
    const valid = ['overview', 'music', 'media', 'wonders'];
    if (!valid.includes(tabId)) return;
    this._activeTab = tabId;
    if (!this.rootEl) return;

    const tabBtns = this.rootEl.querySelectorAll('[data-dossier-tab]');
    tabBtns.forEach((btn) => {
      const active = btn.dataset.dossierTab === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const panels = this.rootEl.querySelectorAll('[data-dossier-panel]');
    panels.forEach((panel) => {
      const active = panel.dataset.dossierPanel === tabId;
      panel.hidden = !active;
    });

    if (tabId !== 'media') {
      this.mediaTheater.stop();
    }
    if (tabId === 'music') {
      this._startVisualizerLoop();
    } else {
      this._stopVisualizerLoop();
    }
  }

  close() {
    this._closeInternal(false);
  }

  _closeInternal(userInitiated) {
    this._stopTimersAndAudio(true);
    this._open = false;
    this._expanded = false;
    if (this.rootEl) {
      this.rootEl.classList.remove('is-open', 'is-expanded');
      this.rootEl.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('dossier-open', 'dossier-expanded');
    if (userInitiated) {
      this.onClose?.();
    }
  }

  _stopTimersAndAudio(stopPlayback = true) {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    if (this._speechTimer) {
      clearInterval(this._speechTimer);
      this._speechTimer = null;
    }
    if (this._melodyStopTimeout) {
      clearTimeout(this._melodyStopTimeout);
      this._melodyStopTimeout = null;
    }
    this._stopVisualizerLoop();
    this.mediaTheater.stop();
    if (stopPlayback) {
      this._melodyPlaying = false;
      this._speechActive = false;
      try {
        this.ethnoAudio?.stop?.();
        this.ethnoAudio?.stopMelody?.();
      } catch {}
      try {
        this.speechEngine?.stop?.();
      } catch {}
    }
  }

  _renderAll() {
    const country = this._country;
    if (!country || !this.rootEl) return;

    const geoEntry = resolveGeoEntry(this.geoData, country.iso2);
    const greeting = normalizeGreeting(country);
    const instruments = normalizeInstruments(country, this.ethnoAudio);
    const scaleInfo = normalizeScale(country, this.ethnoAudio);
    this._instruments = instruments;
    this._scaleInfo = scaleInfo;
    if (!this._selectedInstrumentId || !instruments.some((i) => i.id === this._selectedInstrumentId)) {
      this._selectedInstrumentId = instruments[0]?.id || null;
    }

    const offsetHours = parseUtcOffsetHours(country.utcOffset, country.lon ?? country.lng);
    const clock = computeLocalTime(offsetHours);
    const endonym = country.nativeName || country.endonym || '';
    const capital = getCapitalName(country);
    const subregion = country.subregion || country.continent || country.region || 'World';
    const continent = country.continent || country.region || '';
    const regionLine = continent && subregion !== continent ? `${continent} · ${subregion}` : subregion;

    const showDistance = this._prevCountry && this._prevCountry.iso2 !== country.iso2 && Number.isFinite(Number(this._distanceKm));
    const prevLabel = this._prevCountry ? (getCapitalName(this._prevCountry) !== '—' ? getCapitalName(this._prevCountry) : this._prevCountry.name) : '';
    const distanceBadge = showDistance
      ? `<span class="dossier-distance-pill">✈ ${fmtNumber(this._distanceKm)} km from ${this._escapeHtml(prevLabel)}</span>`
      : '';

    const flagSvg = getFlagMarkup(this.flagsMap, country.iso2, country.name);
    const musicTrack = resolveMusicTrack(country, this.ethnoAudio);
    const tierAttr = this._escapeHtml(this._depthTier);
    this.rootEl.dataset.tier = this._depthTier;

    this.rootEl.innerHTML = `
      <div class="dossier-sheet-handle" aria-hidden="true"><span></span></div>

      <header class="dossier-header">
        <div class="dossier-hero-top">
          <div class="dossier-flag-crest" title="${this._escapeHtml(country.name)} Flag">
            ${flagSvg}
            <div class="dossier-flag-sheen" aria-hidden="true"></div>
          </div>

          <div class="dossier-title-block">
            <div class="dossier-region-eyebrow">${this._escapeHtml(regionLine)}</div>
            <h2 class="dossier-title">${this._escapeHtml(country.name)}</h2>
            ${endonym && endonym !== country.name ? `<div class="dossier-endonym" dir="auto">${this._escapeHtml(endonym)}</div>` : ''}
          </div>

          <div class="dossier-header-controls">
            <button type="button" class="dossier-icon-btn dossier-expand-btn" data-action="toggle-expand" aria-label="${this._expanded ? 'Compact panel' : 'Expand panel'}" title="${this._expanded ? 'Compact' : 'Expand'}">
              ${this._expanded ? '⌄' : '⌃'}
            </button>
            <button type="button" class="dossier-icon-btn dossier-close-btn" data-action="close-dossier" aria-label="Close country dossier" title="Close">
              ×
            </button>
          </div>
        </div>

        <div class="dossier-hero-meta">
          <span class="dossier-meta-chip">
            <span class="meta-icon">★</span>
            <span>${this._escapeHtml(capital)}</span>
          </span>
          <span class="dossier-meta-chip dossier-live-clock" data-role="live-clock">
            <span class="clock-sky-icon">${clock.isDay ? '☀' : '☾'}</span>
            <span class="clock-digits">${clock.timeStr}</span>
            <span class="clock-utc">${clock.utcLabel}</span>
          </span>
          ${distanceBadge}
          <button type="button" class="dossier-stamp-pill ${this._isVisited ? 'is-stamped' : ''}" data-action="open-stamp" title="Open World Passport">
            <span class="stamp-dot">${this._isVisited ? '✓' : '✦'}</span>
            <span>${this._isVisited ? 'Stamped' : 'Passport'}</span>
          </button>
        </div>

        <div class="dossier-quick-actions">
          <button type="button" class="dossier-action-btn is-language" data-action="hear-language">
            <span class="action-icon" aria-hidden="true">🔊</span>
            <span class="action-text">
              <span class="action-title">Hear Language</span>
              <span class="action-sub" dir="auto">${this._escapeHtml((greeting.showRomanized ? greeting.romanized : greeting.native) || greeting.displayNative)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="dossier-action-btn is-music" data-action="play-melody">
            <span class="action-icon" aria-hidden="true">🎵</span>
            <span class="action-text">
              <span class="action-title" data-role="melody-btn-label">Play Music</span>
              <span class="action-sub">${this._escapeHtml(musicTrack?.title || instruments[0]?.name || scaleInfo.name)}</span>
            </span>
            <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>

        <nav class="dossier-tabs" role="tablist" aria-label="Dossier sections">
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="overview">Overview</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="music">Music</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="media">Gallery</button>
          <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="wonders">Wonders</button>
        </nav>
      </header>

      <div class="dossier-scroll-body">
        <section class="dossier-panel" data-dossier-panel="overview" data-tier="${tierAttr}"></section>
        <section class="dossier-panel" data-dossier-panel="music" data-tier="${tierAttr}" hidden></section>
        <section class="dossier-panel" data-dossier-panel="media" data-tier="${tierAttr}" hidden></section>
        <section class="dossier-panel" data-dossier-panel="wonders" data-tier="${tierAttr}" hidden></section>
      </div>
    `;

    this._renderOverviewPanel(
      this.rootEl.querySelector('[data-dossier-panel="overview"]'),
      country,
      greeting,
      clock
    );
    this._renderMusicPanel(
      this.rootEl.querySelector('[data-dossier-panel="music"]'),
      country,
      instruments,
      scaleInfo,
      musicTrack
    );
    this.mediaTheater.renderInto(
      this.rootEl.querySelector('[data-dossier-panel="media"]'),
      country,
      geoEntry,
      this._depthTier,
      { onSelectLandmark: (lm, idx) => this.onSelectLandmark?.(lm, idx) }
    );
    this._renderWondersPanel(
      this.rootEl.querySelector('[data-dossier-panel="wonders"]'),
      country,
      greeting
    );

    this._bindHeaderEvents(country);
    this._startClock(offsetHours);
    this.setActiveTab(this._activeTab);
  }

  _renderOverviewPanel(panel, country, greeting, clock) {
    if (!panel) return;
    const tier = this._depthTier;
    const w = country?.wonder || country?.wonders || {};

    const displayNative = greeting.displayNative || greeting.phraseNative || greeting.native || '';
    const isRtl = typeof greeting.isRtl === 'boolean'
      ? greeting.isRtl
      : isRtlGreeting(displayNative, greeting.bcp47);
    const karaokeHtml = buildKaraokeHtml(displayNative, (s) => this._escapeHtml(s));

    const voiceProv = resolveGreetingProvenance(country, greeting, this.speechEngine, displayNative);
    const narrative = buildNarrativeSections(country, tier);
    const admin1Summary = getAdmin1Summary(country, this._admin1Data);
    const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];

    const rawBorders = Array.isArray(country.borders) ? country.borders : [];
    const neighbors = rawBorders
      .map((code) => this._resolveNeighbor(code))
      .filter((n) => n && n.iso2 !== String(country.iso2 || '').toUpperCase());

    const isIsland = neighbors.length === 0;
    const oceanHops = isIsland ? this._findRegionalOceanHops(country) : [];

    const neighborsHtml = !isIsland
      ? `
        <div class="neighbor-chips">
          ${neighbors.map((n) => `
            <button type="button" class="neighbor-chip" data-neighbor-iso2="${this._escapeHtml(n.iso2)}">
              <span class="neighbor-flag">${getFlagMarkup(this.flagsMap, n.iso2, n.name)}</span>
              <span class="neighbor-name">${this._escapeHtml(n.name)}</span>
            </button>
          `).join('')}
        </div>
      `
      : `
        <div class="island-badge">
          <span class="island-icon">🌊</span>
          <span>Island Nation — Surrounded by Ocean</span>
        </div>
        ${oceanHops.length ? `
          <div class="ocean-hops-label">Nearby Regional Hops</div>
          <div class="neighbor-chips">
            ${oceanHops.map((n) => `
              <button type="button" class="neighbor-chip is-ocean-hop" data-neighbor-iso2="${this._escapeHtml(n.iso2)}">
                <span class="neighbor-flag">${getFlagMarkup(this.flagsMap, n.iso2, n.name)}</span>
                <span class="neighbor-name">${this._escapeHtml(n.name)}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
      `;

    // Interactive Landmarks & Admin-1 States Map Strip
    const landmarksChipsHtml = landmarks.length > 0
      ? `
        <div class="landmarks-chip-strip">
          ${landmarks.map((lm, idx) => {
            const icon = lm.icon || getLandmarkCategoryIcon(lm.category || lm.type);
            const active = idx === this._activeLandmarkIndex ? 'is-active' : '';
            return `
              <button type="button" class="landmark-chip ${active}" data-landmark-index="${idx}" title="Fly to ${this._escapeHtml(lm.name || 'landmark')} on 3D globe">
                <span class="landmark-chip-icon" aria-hidden="true">${icon}</span>
                <span class="landmark-chip-text">
                  <span class="landmark-chip-name">${this._escapeHtml(lm.name || `Sight ${idx + 1}`)}</span>
                  ${tier === 'explorer' && (lm.tagline || lm.explorerFact)
                    ? `<span class="landmark-chip-teaser">${this._escapeHtml(shortCardSnippet(lm.tagline || lm.explorerFact, 38))}</span>`
                    : (lm.region ? `<span class="landmark-chip-teaser">${this._escapeHtml(lm.region)}</span>` : '')}
                </span>
                ${lm.unesco ? '<span class="landmark-unesco-star" title="UNESCO World Heritage">★</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      `
      : (w.landmark
        ? `<div class="landmark-fallback-note">🏛 ${this._escapeHtml(extractText(w.landmark))}</div>`
        : '');

    const adminPreviewNames = admin1Summary.states.slice(0, 6).map((s) => s.name).filter(Boolean);
    const adminPreviewMore = admin1Summary.count > adminPreviewNames.length ? ` +${admin1Summary.count - adminPreviewNames.length} more` : '';
    const landmarksCardHtml = (landmarks.length > 0 || admin1Summary.count > 0 || w.landmark)
      ? `
        <article class="dossier-card landmarks-map-card">
          <div class="card-header-row">
            <span class="card-eyebrow">${tier === 'explorer' ? 'PLACES TO EXPLORE ON MAP' : 'LANDMARKS & STATES ON MAP'}</span>
            <span class="family-pill is-gold" data-role="admin1-count-badge" ${admin1Summary.count > 0 ? '' : 'hidden'}>${this._escapeHtml(admin1Summary.label)}</span>
          </div>
          ${landmarksChipsHtml}
          <div class="admin1-states-preview" data-role="admin1-states-preview" ${adminPreviewNames.length ? '' : 'hidden'}>
            ${adminPreviewNames.length ? this._escapeHtml(`${adminPreviewNames.join(' · ')}${adminPreviewMore}`) : ''}
          </div>
        </article>
      `
      : '';

    // Tier-differentiated Stats & Narrative Section
    let tierMainHtml = '';

    if (tier === 'explorer') {
      const funFact = extractText(w.explorerFact || country?.didYouKnow || country?.funFact)
        || `Welcome to ${country.name}! Its capital city is ${getCapitalName(country)}, and its skies, wildlife, and music are waiting to be explored!`;
      const flagStory = extractText(w.flagStory || country?.flagStory)
        || `Every stripe, star, and color on ${country.name}'s flag celebrates its people, nature, and history!`;

      tierMainHtml = `
        <!-- Explorer: Compact 3-Card Visual Fun Stats (No dense area/density numbers!) -->
        <div class="explorer-fun-stats" role="list" aria-label="Fun country facts">
          <div class="explorer-stat-card is-gold" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">🏛</span>
            <span class="explorer-stat-label">Capital City</span>
            <span class="explorer-stat-val">${this._escapeHtml(getCapitalName(country))}</span>
          </div>
          <div class="explorer-stat-card is-teal" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">🐾</span>
            <span class="explorer-stat-label">Famous Animal</span>
            <span class="explorer-stat-val">${this._escapeHtml(shortCardSnippet(w.animal || country.nationalAnimal || formatBiomeLabel(country), 36))}</span>
          </div>
          <div class="explorer-stat-card is-coral" role="listitem">
            <span class="explorer-stat-emoji" aria-hidden="true">🍲</span>
            <span class="explorer-stat-label">Yummy Dish</span>
            <span class="explorer-stat-val">${this._escapeHtml(shortCardSnippet(w.dish || country.cuisine || `${country.name} Treats`, 36))}</span>
          </div>
        </div>

        <!-- Explorer: Vibrant Illustrated "Did You Know?" & "Flag Story" Highlight Boxes -->
        <article class="dossier-card explorer-highlight-box is-funfact">
          <div class="card-header-row">
            <span class="card-eyebrow">💡 DID YOU KNOW?</span>
            <span class="tier-badge tier-explorer">Explorer Edition</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(funFact)}</p>
        </article>

        <article class="dossier-card explorer-highlight-box is-flagstory">
          <div class="card-header-row">
            <span class="card-eyebrow">⚑ FLAG STORY</span>
            <span class="explorer-mini-flag">${getFlagMarkup(this.flagsMap, country.iso2, country.name)}</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(flagStory)}</p>
        </article>

        ${landmarksCardHtml}
      `;
    } else if (tier === 'scholar') {
      const langs = Array.isArray(country.languages)
        ? country.languages.map((l) => (typeof l === 'string' ? l : l?.name)).filter(Boolean)
        : [];
      const officialLang = country.officialLanguage || langs[0] || greeting.language || '—';
      const indigenousLang = country.indigenousLanguage
        || (Array.isArray(country.indigenousLanguages) ? country.indigenousLanguages.join(', ') : '')
        || (langs.length > 1 ? langs.slice(1).join(', ') : `${greeting.family} regional dialects`);
      const centroidCoords = fmtCoordPair(country.lat, country.lon ?? country.lng, 3);
      const capitalCoords = fmtCoordPair(country.capitalLat ?? country.lat, country.capitalLon ?? country.lon ?? country.lng, 3);
      const densityStr = fmtDensity(country.population, country.area);
      const unescoCitation = extractText(w.unesco || country.unesco || country.scholar?.unesco) || 'Listed sites under UNESCO World Heritage Convention';

      tierMainHtml = `
        <!-- Scholar: Analytical Cartographic & Linguistic Monograph -->
        <article class="dossier-card scholar-monograph-card">
          <div class="card-header-row">
            <span class="card-eyebrow">CARTOGRAPHIC &amp; LINGUISTIC MONOGRAPH</span>
            <span class="tier-badge tier-scholar">Scholar · ${this._escapeHtml(country.iso2 || '—')}/${this._escapeHtml(country.iso3 || '—')}</span>
          </div>
          <dl class="scholar-mono-grid">
            <div class="mono-cell">
              <dt>Population &amp; Density</dt>
              <dd>${this._escapeHtml(fmtPopulation(country.population))} · <strong>${this._escapeHtml(densityStr)}</strong></dd>
            </div>
            <div class="mono-cell">
              <dt>Land Area &amp; Biome</dt>
              <dd>${this._escapeHtml(fmtArea(country.area))} · ${this._escapeHtml(formatBiomeLabel(country))}</dd>
            </div>
            <div class="mono-cell">
              <dt>Centroid Coordinates</dt>
              <dd class="is-mono">${this._escapeHtml(centroidCoords)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Capital (${this._escapeHtml(getCapitalName(country))})</dt>
              <dd class="is-mono">${this._escapeHtml(capitalCoords)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Official Language</dt>
              <dd>${this._escapeHtml(officialLang)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Indigenous / Heritage</dt>
              <dd>${this._escapeHtml(indigenousLang)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Linguistic Phylogeny</dt>
              <dd>${this._escapeHtml(country.languageFamily || greeting.family)}</dd>
            </div>
            <div class="mono-cell">
              <dt>Admin-1 Subdivisions</dt>
              <dd data-role="scholar-admin1-value">${this._escapeHtml(admin1Summary.count > 0 ? admin1Summary.label : (country.admin1Count ? `${country.admin1Count} Subdivisions` : 'Unitary / City-State'))}</dd>
            </div>
          </dl>
          <div class="scholar-unesco-citation">
            <span class="scholar-note-tag">UNESCO World Heritage Citation</span>
            <p>${this._escapeHtml(unescoCitation)}</p>
          </div>
        </article>

        <!-- Scholar Monograph Narrative -->
        <article class="dossier-card narrative-card is-scholar-card">
          <div class="card-header-row">
            <span class="card-eyebrow">GEOGRAPHIC &amp; HISTORICAL ANALYSIS</span>
            <span class="tier-badge tier-scholar">${this._escapeHtml(narrative.editionLabel)}</span>
          </div>
          <p class="narrative-lead">${this._escapeHtml(narrative.lead)}</p>
          ${narrative.highlights.length ? `
            <div class="narrative-highlights">
              ${narrative.highlights.map((h) => `
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(h.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(h.text)}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </article>

        ${landmarksCardHtml}
      `;
    } else {
      // Navigator (balanced 6-tile Geography & Culture Stats + Narrative + Landmarks)
      tierMainHtml = `
        <!-- Key Atlas Stats Grid -->
        <div class="atlas-stats-grid">
          <div class="atlas-stat-tile">
            <span class="stat-label">Capital</span>
            <span class="stat-value">${this._escapeHtml(getCapitalName(country))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Population</span>
            <span class="stat-value">${this._escapeHtml(fmtPopulation(country.population))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Area</span>
            <span class="stat-value">${this._escapeHtml(fmtArea(country.area))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Currency</span>
            <span class="stat-value">${this._escapeHtml(formatCurrency(country.currency || country.currencies))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Biome</span>
            <span class="stat-value">${this._escapeHtml(formatBiomeLabel(country))}</span>
          </div>
          <div class="atlas-stat-tile">
            <span class="stat-label">Local Time</span>
            <span class="stat-value" data-role="stat-local-time">${clock.shortStr} ${clock.utcLabel}</span>
          </div>
        </div>

        ${landmarksCardHtml}

        <!-- Depth-Adapted Narrative Card -->
        <article class="dossier-card narrative-card">
          <div class="card-header-row">
            <span class="card-eyebrow">ATLAS FIELD NOTES</span>
            <span class="tier-badge tier-${this._escapeHtml(tier)}">${this._escapeHtml(narrative.editionLabel)}</span>
          </div>
          <p class="narrative-lead">${this._escapeHtml(narrative.lead)}</p>
          ${narrative.highlights.length ? `
            <div class="narrative-highlights">
              ${narrative.highlights.map((h) => `
                <div class="narrative-highlight-item">
                  <div class="highlight-label">${this._escapeHtml(h.label)}</div>
                  <p class="highlight-text">${this._escapeHtml(h.text)}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </article>
      `;
    }

    panel.innerHTML = `
      <!-- Spoken Greeting Card with Honest Voice Provenance -->
      <article class="dossier-card greeting-card">
        <div class="card-header-row">
          <span class="card-eyebrow">SPOKEN GREETING · ${this._escapeHtml(greeting.language.toUpperCase())}</span>
          <span class="family-pill">${this._escapeHtml(greeting.family)}</span>
        </div>
        <div class="greeting-provenance-row">
          <span class="audio-provenance-pill ${voiceProv.isHuman ? 'is-human' : 'is-synthesized'}" data-role="voice-provenance-badge">
            <span aria-hidden="true">${voiceProv.badgeIcon}</span>
            <span>${this._escapeHtml(voiceProv.badgeLabel)}</span>
          </span>
          ${voiceProv.creditText ? `<span class="audio-provenance-credit" data-role="voice-provenance-credit">${this._escapeHtml(voiceProv.creditText)}</span>` : ''}
          ${voiceProv.clipScopeNote ? `<span class="audio-provenance-scope ${voiceProv.isHuman ? 'is-human' : 'is-synthesized'}" data-role="voice-provenance-scope" dir="auto">${voiceProv.cleanSpokenText ? `Spoken in audio: “<bdi dir="auto">${this._escapeHtml(voiceProv.cleanSpokenText)}</bdi>”` : this._escapeHtml(voiceProv.clipScopeNote)}</span>` : ''}
        </div>
        <div class="greeting-native${isRtl ? ' is-rtl' : ''}" dir="${isRtl ? 'rtl' : 'ltr'}" data-role="greeting-karaoke">${karaokeHtml}</div>
        ${greeting.showRomanized ? `<div class="greeting-romanized">${this._escapeHtml(greeting.romanized)}</div>` : ''}
        ${greeting.showEnglish ? `<div class="greeting-english">“${this._escapeHtml(greeting.english)}”</div>` : ''}
        ${voiceProv.spokenLanguageNote ? `<div class="greeting-spoken-lang-note" data-role="greeting-spoken-language-note">ⓘ ${this._escapeHtml(voiceProv.spokenLanguageNote)}</div>` : ''}

        <div class="speech-wave" data-role="speech-wave" aria-hidden="true">
          ${Array.from({ length: 14 }, (_, i) => `<span style="--bar-i:${i}"></span>`).join('')}
        </div>

        <div class="greeting-controls">
          <button type="button" class="card-pill-btn is-primary" data-action="hear-language-card">
            <span>🔊</span><span>Hear Native</span>
          </button>
          <button type="button" class="card-pill-btn" data-action="hear-language-slow">
            <span>🐢</span><span>Slow Pronunciation</span>
          </button>
        </div>
      </article>

      ${tierMainHtml}

      <!-- Bordering Neighbors -->
      <article class="dossier-card neighbors-card">
        <div class="card-header-row">
          <span class="card-eyebrow">HOP ACROSS BORDERS</span>
          <span class="card-count-badge">${isIsland ? 'Island' : `${neighbors.length} border${neighbors.length === 1 ? '' : 's'}`}</span>
        </div>
        ${neighborsHtml}
      </article>
    `;

    panel.querySelector('[data-action="hear-language-card"]')?.addEventListener('click', () => {
      this._triggerSpeech(false);
    });
    panel.querySelector('[data-action="hear-language-slow"]')?.addEventListener('click', () => {
      this._triggerSpeech(true);
    });
    panel.querySelectorAll('[data-neighbor-iso2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIso = btn.dataset.neighborIso2;
        if (targetIso) this.onSelectNeighbor?.(targetIso);
      });
    });
    panel.querySelectorAll('[data-landmark-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.landmarkIndex);
        const lm = landmarks[idx];
        if (lm) {
          this.setActiveLandmark(idx);
          this.onSelectLandmark?.(lm, idx);
        }
      });
    });
  }

  _renderMusicPanel(panel, country, instruments, scaleInfo, musicTrack = null) {
    if (!panel) return;
    const tier = this._depthTier;
    const activeInst = instruments.find((i) => i.id === this._selectedInstrumentId) || instruments[0];
    const track = musicTrack || resolveMusicTrack(country, this.ethnoAudio);
    const loopEnabled = this._isLoopEnabled();
    this._currentTrackDurationSec = Number.isFinite(Number(track?.durationSec)) && Number(track?.durationSec) > 0
      ? Number(track.durationSec)
      : null;

    const studioPlayLabel = track
      ? (this._melodyPlaying ? track.studioPlayActive : track.studioPlayIdle)
      : (this._melodyPlaying ? 'Stop Traditional Melody' : 'Play Traditional Melody');

    const totalDurationLabel = this._currentTrackDurationSec
      ? formatPlaybackClock(this._currentTrackDurationSec)
      : '—';

    const recordingCardHtml = track
      ? `
        <article class="dossier-card recording-card ${track.tierClass} ${this._melodyPlaying ? 'is-playing' : ''}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._escapeHtml(this._melodyPlaying ? track.eyebrowPlaying : track.eyebrowIdle)}</span>
            <span class="audio-provenance-pill ${track.tierClass}" data-role="music-provenance-badge">${track.badgeIcon} ${this._escapeHtml(track.badgeLabel)}</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(track.title)}</div>
              <div class="recording-credit">${this._escapeHtml(track.performer)} · ${this._escapeHtml(track.source)}</div>
              <div class="recording-archive-meta">
                ${track.sourceFile ? `<span class="recording-archive-file" title="${this._escapeHtml(track.sourceFile)}">${this._escapeHtml(track.sourceFile)}</span><span class="prov-sep">·</span>` : ''}
                <span class="recording-license">${this._escapeHtml(track.license)}</span>
              </div>
              ${tier === 'scholar' && track.notes ? `<div class="recording-scholar-note">${this._escapeHtml(track.notes)}</div>` : ''}
            </div>
            <div class="recording-controls">
              <button
                type="button"
                class="recording-loop-btn ${loopEnabled ? 'is-active' : ''}"
                data-action="toggle-loop"
                aria-pressed="${loopEnabled ? 'true' : 'false'}"
                aria-label="${loopEnabled ? 'Disable seamless loop' : 'Enable seamless loop'}"
                title="${loopEnabled ? 'Seamless Loop: On' : 'Seamless Loop: Off'}"
              >
                <span aria-hidden="true">🔁</span>
                <span class="loop-btn-text">Loop</span>
              </button>
              <button type="button" class="recording-play-btn ${this._melodyPlaying ? 'is-playing' : ''}" data-action="recording-play-melody" aria-label="${this._melodyPlaying ? 'Stop recording' : 'Play recording'}">
                <span class="transport-icon">${this._melodyPlaying ? '⏹' : '▶'}</span>
                <span data-role="recording-btn-label">${this._melodyPlaying ? 'Stop' : 'Play'}</span>
              </button>
            </div>
          </div>
          <div class="recording-progress-wrap ${this._melodyPlaying ? 'is-playing' : ''}" data-role="recording-progress-wrap">
            <div class="recording-progress-track" role="progressbar" aria-label="Recording playback progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-role="recording-progress-track">
              <div class="recording-progress-fill" data-role="recording-progress-fill" style="width:0%"></div>
            </div>
            <div class="recording-progress-meta">
              <span class="recording-loop-status" data-role="recording-loop-status">${loopEnabled ? '🔁 Seamless loop' : 'Single play'}</span>
              <span class="recording-progress-time" data-role="recording-progress-time">${totalDurationLabel}</span>
            </div>
          </div>
        </article>
      `
      : `
        <article class="dossier-card recording-card is-synth ${this._melodyPlaying ? 'is-playing' : ''}" data-role="recording-card">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._melodyPlaying ? 'NOW PLAYING — ACOUSTIC SYNTHESIS' : 'PHYSICAL-MODEL SCALE PERFORMANCE'}</span>
            <span class="audio-provenance-pill is-synthesized" data-role="music-provenance-badge">🎛 Acoustic Model</span>
          </div>
          <div class="recording-main">
            <div class="recording-info">
              <div class="recording-title">${this._escapeHtml(scaleInfo.name)}</div>
              <div class="recording-credit">${this._escapeHtml(activeInst?.name || 'Traditional Ensemble')} · ${this._escapeHtml(scaleInfo.region)}</div>
            </div>
            <div class="recording-controls">
              <button
                type="button"
                class="recording-loop-btn ${loopEnabled ? 'is-active' : ''}"
                data-action="toggle-loop"
                aria-pressed="${loopEnabled ? 'true' : 'false'}"
                aria-label="${loopEnabled ? 'Disable seamless loop' : 'Enable seamless loop'}"
                title="${loopEnabled ? 'Seamless Loop: On' : 'Seamless Loop: Off'}"
              >
                <span aria-hidden="true">🔁</span>
                <span class="loop-btn-text">Loop</span>
              </button>
              <button type="button" class="recording-play-btn ${this._melodyPlaying ? 'is-playing' : ''}" data-action="recording-play-melody" aria-label="${this._melodyPlaying ? 'Stop music' : 'Play music'}">
                <span class="transport-icon">${this._melodyPlaying ? '⏹' : '▶'}</span>
                <span data-role="recording-btn-label">${this._melodyPlaying ? 'Stop' : 'Play'}</span>
              </button>
            </div>
          </div>
          <div class="recording-progress-wrap ${this._melodyPlaying ? 'is-playing' : ''}" data-role="recording-progress-wrap">
            <div class="recording-progress-track" role="progressbar" aria-label="Playback progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-role="recording-progress-track">
              <div class="recording-progress-fill" data-role="recording-progress-fill" style="width:0%"></div>
            </div>
            <div class="recording-progress-meta">
              <span class="recording-loop-status" data-role="recording-loop-status">${loopEnabled ? '🔁 Seamless loop' : 'Single play'}</span>
              <span class="recording-progress-time" data-role="recording-progress-time">0:12</span>
            </div>
          </div>
        </article>
      `;

    const scaleCardBodyHtml = tier === 'explorer'
      ? `<p class="music-desc is-explorer-mood">${this._escapeHtml(scaleInfo.friendlyMood)}</p>`
      : tier === 'scholar'
        ? `
          <p class="music-desc">${this._escapeHtml(scaleInfo.description)}</p>
          <div class="scholar-music-note">
            <span class="scholar-note-tag">Modal Structure &amp; Exact Cents</span>
            <div class="scholar-cents-line">${this._escapeHtml(scaleInfo.intervals || scaleInfo.scholarNote)}</div>
            ${scaleInfo.stepFormula ? `<div class="scholar-steps-line">Step intervals: ${this._escapeHtml(scaleInfo.stepFormula)}${scaleInfo.rootHz ? ` · Reference tonic ${this._escapeHtml(scaleInfo.rootHz)}` : ''}</div>` : ''}
            <div class="scholar-origin-line">${this._escapeHtml(scaleInfo.scholarNote)}</div>
          </div>
        `
        : `
          <p class="music-desc">${this._escapeHtml(scaleInfo.description)}</p>
        `;

    panel.innerHTML = `
      ${recordingCardHtml}

      <!-- Scale & Ethnomusicology Card -->
      <article class="dossier-card music-scale-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${tier === 'explorer' ? 'MUSICAL SOUND' : 'ETHNOMUSICOLOGY'} · ${this._escapeHtml(scaleInfo.region.toUpperCase())}</span>
          <span class="family-pill is-gold">${this._escapeHtml(scaleInfo.name)}</span>
        </div>
        ${scaleCardBodyHtml}
      </article>

      <!-- Traditional Instruments Selector -->
      <article class="dossier-card instruments-card">
        <div class="card-header-row">
          <span class="card-eyebrow">${tier === 'explorer' ? 'COOL INSTRUMENTS' : 'TRADITIONAL INSTRUMENTS'}</span>
          <span class="card-hint-text">Tap to switch voice</span>
        </div>
        <div class="instrument-grid">
          ${instruments.map((inst) => {
            const familyDisplay = tier === 'explorer'
              ? friendlyInstrumentFamily(inst.family)
              : inst.family;
            const hsClass = tier === 'scholar' ? resolveHornbostelSachs(inst) : '';
            return `
              <button type="button" class="instrument-card ${inst.id === activeInst?.id ? 'is-selected' : ''}" data-instrument-id="${this._escapeHtml(inst.id)}">
                <div class="instrument-card-top">
                  <span class="instrument-name">${this._escapeHtml(inst.name)}</span>
                  <span class="instrument-family">${this._escapeHtml(familyDisplay)}</span>
                </div>
                ${hsClass ? `<div class="instrument-hs-badge">Hornbostel–Sachs: ${this._escapeHtml(hsClass)}</div>` : ''}
                <p class="instrument-desc">${this._escapeHtml(inst.description)}</p>
                ${tier === 'scholar' && inst.scholarNote ? `<p class="instrument-scholar">${this._escapeHtml(inst.scholarNote)}</p>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <!-- Live Visualizer & Playable 8-Pad Scale Studio -->
      <article class="dossier-card studio-card">
        <div class="card-header-row">
          <span class="card-eyebrow">PLAYABLE INSTRUMENT STUDIO</span>
          <span class="studio-voice-label" data-role="active-voice-label">${this._escapeHtml(activeInst?.name || 'Ensemble')}</span>
        </div>

        <div class="audio-viz-wrap">
          <canvas class="audio-viz" width="360" height="84" aria-label="Live audio spectrum visualizer"></canvas>
        </div>

        <div class="studio-transport">
          <button type="button" class="studio-melody-btn ${this._melodyPlaying ? 'is-playing' : ''}" data-action="studio-play-melody">
            <span class="transport-icon">${this._melodyPlaying ? '⏹' : '▶'}</span>
            <span data-role="studio-melody-label">${this._escapeHtml(studioPlayLabel)}</span>
          </button>
        </div>

        <div class="scale-pads-header">
          <span>Tap pads or press keys <strong>1–8</strong></span>
          <span>${this._escapeHtml(scaleInfo.name)}</span>
        </div>

        <div class="scale-pads-grid">
          ${scaleInfo.notes.map((note, idx) => `
            <button type="button" class="scale-pad-btn" data-pad-index="${idx}" aria-label="Play note ${idx + 1}: ${this._escapeHtml(note.label)}">
              <span class="pad-key">${idx + 1}</span>
              <span class="pad-note">${this._escapeHtml(note.label)}</span>
              <span class="pad-degree">${this._escapeHtml(tier === 'scholar' && Number.isFinite(Number(note.cents)) ? `${note.cents}¢` : note.degree)}</span>
            </button>
          `).join('')}
        </div>
      </article>
    `;

    this._vizCanvas = panel.querySelector('.audio-viz');
    this._vizCtx = this._vizCanvas ? this._vizCanvas.getContext('2d') : null;

    // Instrument card selection
    panel.querySelectorAll('.instrument-card').forEach((card) => {
      card.addEventListener('click', () => {
        const instId = card.dataset.instrumentId;
        this._selectedInstrumentId = instId;
        panel.querySelectorAll('.instrument-card').forEach((c) => {
          c.classList.toggle('is-selected', c.dataset.instrumentId === instId);
        });
        const inst = instruments.find((i) => i.id === instId);
        const voiceLabel = panel.querySelector('[data-role="active-voice-label"]');
        if (voiceLabel && inst) voiceLabel.textContent = inst.name;
        try {
          this.ethnoAudio?.setInstrument?.(instId);
        } catch {}
        this._playPad(0);
      });
    });

    // Studio & Recording play/stop buttons + seamless Loop toggle
    panel.querySelector('[data-action="studio-play-melody"]')?.addEventListener('click', () => {
      this._toggleMelody();
    });
    panel.querySelector('[data-action="recording-play-melody"]')?.addEventListener('click', () => {
      this._toggleMelody();
    });
    panel.querySelector('[data-action="toggle-loop"]')?.addEventListener('click', () => {
      this._toggleLoop();
    });

    // 8 Scale Pads
    panel.querySelectorAll('.scale-pad-btn').forEach((btn) => {
      const idx = Number(btn.dataset.padIndex || 0);
      btn.addEventListener('click', () => {
        this._playPad(idx, btn);
      });
    });

    if (this._activeTab === 'music') {
      this._startVisualizerLoop();
    }
  }

  _renderWondersPanel(panel, country, greeting) {
    if (!panel) return;
    const tier = this._depthTier;
    const allCards = buildWonderCards(country, tier);
    const cards = tier === 'explorer'
      ? allCards.filter((c) => c.label !== 'UNESCO Heritage' && c.label !== 'Cultural Gift')
      : allCards;

    const density = fmtDensity(country.population, country.area);
    const lat = Number(country.lat);
    const lon = Number(country.lon ?? country.lng);
    const coordText = fmtCoordPair(lat, lon, 3);
    const capCoordText = fmtCoordPair(country.capitalLat ?? lat, country.capitalLon ?? lon, 3);
    const admin1Summary = getAdmin1Summary(country, this._admin1Data);
    const langs = Array.isArray(country.languages)
      ? country.languages.map((l) => (typeof l === 'string' ? l : l?.name)).filter(Boolean)
      : [];
    const officialLang = country.officialLanguage || langs[0] || greeting.language || '—';
    const indigenousLang = country.indigenousLanguage
      || (Array.isArray(country.indigenousLanguages) ? country.indigenousLanguages.join(', ') : '')
      || (langs.length > 1 ? langs.slice(1).join(', ') : `${greeting.family} vernaculars`);

    panel.innerHTML = `
      <div class="wonders-grid tier-${this._escapeHtml(tier)}">
        ${cards.map((card) => `
          <article class="wonder-card accent-${card.accent}">
            <div class="wonder-card-head">
              <span class="wonder-icon" aria-hidden="true">${card.icon}</span>
              <span class="wonder-label">${this._escapeHtml(card.label)}</span>
            </div>
            <p class="wonder-value">${this._escapeHtml(card.value)}</p>
          </article>
        `).join('')}
      </div>

      ${tier === 'scholar' ? `
        <article class="dossier-card scholar-datasheet">
          <div class="card-header-row">
            <span class="card-eyebrow">SCHOLAR CARTOGRAPHIC DATA SHEET</span>
            <span class="family-pill is-gold">ISO ${this._escapeHtml(country.iso2 || '—')} / ${this._escapeHtml(country.iso3 || '—')}</span>
          </div>
          <dl class="datasheet-grid">
            <div><dt>Official Name</dt><dd>${this._escapeHtml(country.officialName || country.name)}</dd></div>
            <div><dt>Centroid Coordinates</dt><dd class="is-mono">${this._escapeHtml(coordText)}</dd></div>
            <div><dt>Capital Coordinates</dt><dd class="is-mono">${this._escapeHtml(capCoordText)}</dd></div>
            <div><dt>Population Density</dt><dd>${this._escapeHtml(density)}</dd></div>
            <div><dt>Official Language</dt><dd>${this._escapeHtml(officialLang)}</dd></div>
            <div><dt>Indigenous / Heritage</dt><dd>${this._escapeHtml(indigenousLang)}</dd></div>
            <div><dt>Language Phylogeny</dt><dd>${this._escapeHtml(country.languageFamily || greeting.family)}</dd></div>
            <div><dt>Admin-1 Subdivisions</dt><dd data-role="scholar-admin1-value">${this._escapeHtml(admin1Summary.count > 0 ? admin1Summary.label : (country.admin1Count ? `${country.admin1Count} Subdivisions` : 'Unitary / City-State'))}</dd></div>
            <div><dt>Subregion</dt><dd>${this._escapeHtml(country.subregion || country.continent || '—')}</dd></div>
            <div><dt>Time Zone</dt><dd>${this._escapeHtml(formatUtcLabel(parseUtcOffsetHours(country.utcOffset, lon)))}</dd></div>
          </dl>
        </article>
      ` : ''}
    `;
  }

  _bindHeaderEvents(country) {
    if (!this.rootEl) return;

    this.rootEl.querySelector('[data-action="close-dossier"]')?.addEventListener('click', () => {
      this._closeInternal(true);
    });

    this.rootEl.querySelector('[data-action="toggle-expand"]')?.addEventListener('click', () => {
      this._expanded = !this._expanded;
      this.rootEl.classList.toggle('is-expanded', this._expanded);
      document.body.classList.toggle('dossier-expanded', this._expanded);
      const btn = this.rootEl.querySelector('[data-action="toggle-expand"]');
      if (btn) {
        btn.textContent = this._expanded ? '⌄' : '⌃';
        btn.setAttribute('aria-label', this._expanded ? 'Compact panel' : 'Expand panel');
      }
      this.onExpandedChange?.(this._expanded);
    });

    this.rootEl.querySelector('[data-action="open-stamp"]')?.addEventListener('click', () => {
      this.onStampClick?.(country);
    });

    this.rootEl.querySelector('[data-action="hear-language"]')?.addEventListener('click', () => {
      this._triggerSpeech(false);
    });

    this.rootEl.querySelector('[data-action="play-melody"]')?.addEventListener('click', () => {
      this._toggleMelody();
    });

    this.rootEl.querySelectorAll('[data-dossier-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setActiveTab(btn.dataset.dossierTab);
      });
    });
  }

  _startClock(offsetHours) {
    if (this._clockTimer) clearInterval(this._clockTimer);
    const update = () => {
      if (!this.rootEl || !this._open) return;
      const c = computeLocalTime(offsetHours);
      const clockEl = this.rootEl.querySelector('[data-role="live-clock"]');
      if (clockEl) {
        const sky = clockEl.querySelector('.clock-sky-icon');
        const dig = clockEl.querySelector('.clock-digits');
        if (sky) sky.textContent = c.isDay ? '☀' : '☾';
        if (dig) dig.textContent = c.timeStr;
      }
      const statClock = this.rootEl.querySelector('[data-role="stat-local-time"]');
      if (statClock) statClock.textContent = `${c.shortStr} ${c.utcLabel}`;
    };
    this._clockTimer = setInterval(update, 1000);
  }

  _triggerSpeech(slow = false) {
    if (!this._country) return;
    if (this._speechTimer) {
      clearInterval(this._speechTimer);
      this._speechTimer = null;
    }

    this._speechActive = true;
    const hearBtn = this.rootEl?.querySelector('[data-action="hear-language"]');
    const waveEl = this.rootEl?.querySelector('[data-role="speech-wave"]');
    const words = [...(this.rootEl?.querySelectorAll('.karaoke-word') || [])];

    hearBtn?.classList.add('is-active');
    waveEl?.classList.add('is-speaking');

    let wordIdx = 0;
    let engineDriving = false;
    const highlightWord = (idx) => {
      if (!words.length) return;
      const safeIdx = Math.max(0, Math.min(words.length - 1, Number(idx) || 0));
      words.forEach((w, i) => w.classList.toggle('is-spoken', i === safeIdx));
    };
    highlightWord(0);

    const stepMs = slow ? 520 : 320;
    this._speechTimer = setInterval(() => {
      if (engineDriving) return;
      wordIdx++;
      if (wordIdx < words.length) {
        highlightWord(wordIdx);
      } else {
        this._finishSpeechUI();
      }
    }, stepMs);

    const onEngineWord = (idx) => {
      engineDriving = true;
      highlightWord(idx);
    };
    const onEnd = () => this._finishSpeechUI();

    try {
      if (typeof this.speechEngine?.speakGreeting === 'function') {
        this.speechEngine.speakGreeting(this._country, {
          slow,
          onWord: onEngineWord,
          onEnd
        });
      } else if (typeof this.speechEngine?.speak === 'function') {
        this.speechEngine.speak(this._country, {
          slow,
          rate: slow ? 0.65 : 0.96,
          onWord: onEngineWord,
          onEnd
        });
      }
    } catch {
      // Keep UI timer clean even if engine throws
    }
  }

  _finishSpeechUI() {
    this._speechActive = false;
    if (this._speechTimer) {
      clearInterval(this._speechTimer);
      this._speechTimer = null;
    }
    this.rootEl?.querySelector('[data-action="hear-language"]')?.classList.remove('is-active');
    this.rootEl?.querySelector('[data-role="speech-wave"]')?.classList.remove('is-speaking');
    this.rootEl?.querySelectorAll('.karaoke-word').forEach((w) => w.classList.remove('is-spoken'));
  }

  _toggleMelody() {
    if (!this._country) return;
    if (this._melodyPlaying) {
      this._melodyPlaying = false;
      if (this._melodyStopTimeout) {
        clearTimeout(this._melodyStopTimeout);
        this._melodyStopTimeout = null;
      }
      try {
        this.ethnoAudio?.stop?.();
        this.ethnoAudio?.stopMelody?.();
      } catch {}
      this._syncMelodyButtons();
      return;
    }

    this._melodyPlaying = true;
    this._melodyStartTime = performance.now();
    this._padEnergy = 1.0;
    this._syncMelodyButtons();

    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));
    try {
      this.ethnoAudio?.playTraditionalMelody?.(this._country, {
        instrumentIndex: activeIdx,
        onNote: (padIdx) => {
          this._padEnergy = 1.0;
          this._flashPad(padIdx);
        },
        onEnd: () => {
          this._melodyPlaying = false;
          this._syncMelodyButtons();
        }
      });
    } catch {}

    // Safety reset only when seamless loop is OFF, in case engine doesn't fire onEnd
    if (this._melodyStopTimeout) clearTimeout(this._melodyStopTimeout);
    if (!this._isLoopEnabled()) {
      const track = resolveMusicTrack(this._country, this.ethnoAudio);
      const waitMs = Math.max(12000, Math.round(((track?.durationSec || 12) + 3) * 1000));
      this._melodyStopTimeout = setTimeout(() => {
        const st = typeof this.ethnoAudio?.getStatus === 'function' ? this.ethnoAudio.getStatus() : null;
        const statusPlaying = Boolean(st?.playingMelody || st?.isPlaying);
        if (!statusPlaying && this._melodyPlaying) {
          this._melodyPlaying = false;
          this._syncMelodyButtons();
        }
      }, waitMs);
    }
  }

  _toggleLoop() {
    const nextLoop = !this._isLoopEnabled();
    this._loopFallback = nextLoop;
    try {
      this.ethnoAudio?.setLoop?.(nextLoop);
    } catch {}
    this._syncLoopButtons();
  }

  _syncLoopButtons() {
    if (!this.rootEl) return;
    const loopOn = this._isLoopEnabled();
    this.rootEl.querySelectorAll('[data-action="toggle-loop"]').forEach((btn) => {
      btn.classList.toggle('is-active', loopOn);
      btn.setAttribute('aria-pressed', loopOn ? 'true' : 'false');
      btn.setAttribute('aria-label', loopOn ? 'Disable seamless loop' : 'Enable seamless loop');
      btn.title = loopOn ? 'Seamless Loop: On' : 'Seamless Loop: Off';
    });
    const statusEl = this.rootEl.querySelector('[data-role="recording-loop-status"]');
    if (statusEl) {
      statusEl.textContent = loopOn ? '🔁 Seamless loop' : 'Single play';
    }
  }

  _updatePlaybackProgressUI() {
    if (!this.rootEl) return;
    const fillEl = this.rootEl.querySelector('[data-role="recording-progress-fill"]');
    const trackEl = this.rootEl.querySelector('[data-role="recording-progress-track"]');
    const wrapEl = this.rootEl.querySelector('[data-role="recording-progress-wrap"]');
    const timeEl = this.rootEl.querySelector('[data-role="recording-progress-time"]');
    if (!fillEl) return;

    wrapEl?.classList.toggle('is-playing', this._melodyPlaying);

    if (!this._melodyPlaying) {
      fillEl.style.width = '0%';
      trackEl?.setAttribute('aria-valuenow', '0');
      if (timeEl) {
        timeEl.textContent = this._currentTrackDurationSec
          ? formatPlaybackClock(this._currentTrackDurationSec)
          : '—';
      }
      return;
    }

    let progress = null;
    let currentSec = null;
    let durationSec = this._currentTrackDurationSec || 12;

    try {
      const raw = typeof this.ethnoAudio?.getPlaybackProgress === 'function'
        ? this.ethnoAudio.getPlaybackProgress()
        : null;
      if (typeof raw === 'number' && Number.isFinite(raw)) {
        progress = Math.max(0, Math.min(1, raw));
        currentSec = progress * durationSec;
      } else if (raw && typeof raw === 'object') {
        const d = Number(raw.durationSec ?? raw.duration);
        if (Number.isFinite(d) && d > 0) {
          durationSec = d;
          this._currentTrackDurationSec = d;
        }
        const c = Number(raw.currentSec ?? raw.elapsedSec ?? raw.currentTime);
        if (Number.isFinite(c) && c >= 0) currentSec = c;
        const p = Number(raw.progress ?? raw.ratio);
        if (Number.isFinite(p)) {
          progress = Math.max(0, Math.min(1, p));
          if (currentSec === null) currentSec = progress * durationSec;
        } else if (currentSec !== null && durationSec > 0) {
          progress = Math.max(0, Math.min(1, currentSec / durationSec));
        }
      }
    } catch {}

    if (progress === null) {
      const elapsedSec = Math.max(0, (performance.now() - (this._melodyStartTime || performance.now())) / 1000);
      const posSec = this._isLoopEnabled() ? (elapsedSec % durationSec) : Math.min(durationSec, elapsedSec);
      currentSec = posSec;
      progress = durationSec > 0 ? Math.max(0, Math.min(1, posSec / durationSec)) : 0;
    }

    const pct = Math.max(0, Math.min(100, progress * 100));
    fillEl.style.width = `${pct.toFixed(1)}%`;
    trackEl?.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (timeEl) {
      timeEl.textContent = `${formatPlaybackClock(currentSec ?? 0)} / ${formatPlaybackClock(durationSec)}`;
    }
  }

  _syncMelodyButtons() {
    if (!this.rootEl) return;
    const track = resolveMusicTrack(this._country, this.ethnoAudio);
    const quickBtn = this.rootEl.querySelector('[data-action="play-melody"]');
    const quickLbl = this.rootEl.querySelector('[data-role="melody-btn-label"]');
    const studioBtn = this.rootEl.querySelector('[data-action="studio-play-melody"]');
    const studioLbl = this.rootEl.querySelector('[data-role="studio-melody-label"]');
    const transportIcon = studioBtn?.querySelector('.transport-icon');
    const recCard = this.rootEl.querySelector('[data-role="recording-card"]');
    const recEyebrow = this.rootEl.querySelector('[data-role="recording-eyebrow"]');
    const recBtn = this.rootEl.querySelector('[data-action="recording-play-melody"]');
    const recLbl = this.rootEl.querySelector('[data-role="recording-btn-label"]');
    const recIcon = recBtn?.querySelector('.transport-icon');

    quickBtn?.classList.toggle('is-active', this._melodyPlaying);
    if (quickLbl) quickLbl.textContent = this._melodyPlaying ? 'Stop Music' : 'Play Music';
    studioBtn?.classList.toggle('is-playing', this._melodyPlaying);
    if (studioLbl) {
      studioLbl.textContent = track
        ? (this._melodyPlaying ? track.studioPlayActive : track.studioPlayIdle)
        : (this._melodyPlaying ? 'Stop Traditional Melody' : 'Play Traditional Melody');
    }
    if (transportIcon) transportIcon.textContent = this._melodyPlaying ? '⏹' : '▶';
    recCard?.classList.toggle('is-playing', this._melodyPlaying);
    if (recEyebrow) {
      recEyebrow.textContent = this._melodyPlaying
        ? (track ? track.eyebrowPlaying : 'NOW PLAYING — ACOUSTIC SYNTHESIS')
        : (track ? track.eyebrowIdle : 'PHYSICAL-MODEL SCALE PERFORMANCE');
    }
    recBtn?.classList.toggle('is-playing', this._melodyPlaying);
    if (recLbl) recLbl.textContent = this._melodyPlaying ? 'Stop' : 'Play';
    if (recIcon) recIcon.textContent = this._melodyPlaying ? '⏹' : '▶';
    this._syncLoopButtons();
    this._updatePlaybackProgressUI();
  }

  _flashPad(index, btnEl = null) {
    const targetBtn = btnEl || this.rootEl?.querySelector(`.scale-pad-btn[data-pad-index="${index}"]`);
    if (targetBtn) {
      targetBtn.classList.remove('is-pressed');
      void targetBtn.offsetWidth;
      targetBtn.classList.add('is-pressed');
      setTimeout(() => targetBtn.classList.remove('is-pressed'), 260);
    }
  }

  _playPad(index, btnEl = null) {
    if (!this._country) return;
    this._flashPad(index, btnEl);
    this._padEnergy = 1.0;

    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));

    try {
      if (typeof this.ethnoAudio?.playScalePad === 'function') {
        this.ethnoAudio.playScalePad(this._country, index, activeIdx);
      } else if (typeof this.ethnoAudio?.playScaleNote === 'function') {
        this.ethnoAudio.playScaleNote(this._country, index, this._selectedInstrumentId);
      } else if (typeof this.ethnoAudio?.playPadNote === 'function') {
        this.ethnoAudio.playPadNote(this._country, index, this._selectedInstrumentId);
      } else if (typeof this.ethnoAudio?.playNote === 'function') {
        this.ethnoAudio.playNote(this._selectedInstrumentId || 'harp', 261.63 * Math.pow(2, index / 7));
      }
    } catch {}
  }

  _handleKeyDown(e) {
    if (!this._open) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;

    if (e.key === 'Escape') {
      if (
        !document.querySelector('.atlas-lightbox-backdrop') &&
        !document.querySelector('.atlas-modal-backdrop') &&
        !document.body.classList.contains('spotlight-open')
      ) {
        this._closeInternal(true);
      }
      return;
    }

    if (e.key >= '1' && e.key <= '8' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const idx = parseInt(e.key, 10) - 1;
      this._playPad(idx);
    }
  }

  _startVisualizerLoop() {
    this._stopVisualizerLoop();
    const draw = (now) => {
      if (!this._open || this._activeTab !== 'music') return;
      this._drawVisualizerFrame(now);
      this._vizRaf = requestAnimationFrame(draw);
    };
    this._vizRaf = requestAnimationFrame(draw);
  }

  _stopVisualizerLoop() {
    if (this._vizRaf) {
      cancelAnimationFrame(this._vizRaf);
      this._vizRaf = null;
    }
  }

  _drawVisualizerFrame(now) {
    this._updatePlaybackProgressUI();
    const canvas = this._vizCanvas;
    const ctx = this._vizCtx;
    if (!canvas || !ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle dark cartographic grid background
    ctx.fillStyle = 'rgba(6, 13, 24, 0.72)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(229, 184, 105, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Sample real Web Audio analyser (ethnoAudio.getAnalyserData preferred)
    let hasSignal = false;
    let activeBuf = this._freqBuf;
    try {
      if (typeof this.ethnoAudio?.getAnalyserData === 'function') {
        const data = this.ethnoAudio.getAnalyserData();
        if (data && data.length) {
          activeBuf = data;
          for (let i = 0; i < Math.min(48, data.length); i++) {
            if (data[i] > 4) {
              hasSignal = true;
              break;
            }
          }
        }
      } else {
        const analyser = this.ethnoAudio?.getAnalyser?.() || this.ethnoAudio?.getAnalyserNode?.();
        if (analyser && typeof analyser.getByteFrequencyData === 'function') {
          if (this._freqBuf.length !== analyser.frequencyBinCount) {
            this._freqBuf = new Uint8Array(analyser.frequencyBinCount);
          }
          analyser.getByteFrequencyData(this._freqBuf);
          activeBuf = this._freqBuf;
          for (let i = 0; i < Math.min(32, activeBuf.length); i++) {
            if (activeBuf[i] > 4) {
              hasSignal = true;
              break;
            }
          }
        }
      }
    } catch {}

    this._padEnergy = Math.max(0, this._padEnergy * 0.94);
    const activeEnergy = this._melodyPlaying ? Math.max(0.72, this._padEnergy) : this._padEnergy;
    const barCount = 28;
    const gap = 4;
    const barW = (w - gap * (barCount + 1)) / barCount;
    const t = now * 0.004;

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#e5b869');
    grad.addColorStop(0.55, '#64dfdf');
    grad.addColorStop(1, '#38d9c0');
    ctx.fillStyle = grad;

    for (let i = 0; i < barCount; i++) {
      let norm;
      if (hasSignal) {
        const bin = Math.min(activeBuf.length - 1, Math.floor((i / barCount) * Math.min(48, activeBuf.length)));
        norm = activeBuf[bin] / 255;
      } else if (activeEnergy > 0.03) {
        const harmonic = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 0.55) * Math.cos(t * 1.1 - i * 0.25);
        const env = Math.sin((i / (barCount - 1)) * Math.PI);
        norm = Math.min(1, (0.14 + harmonic * 0.78 * env) * activeEnergy);
      } else {
        // Gentle breathing harmonic baseline at rest
        norm = 0.07 + 0.05 * Math.sin(t * 0.7 + i * 0.42);
      }
      const bh = Math.max(4, norm * (h - 14));
      const x = gap + i * (barW + gap);
      const y = (h - bh) / 2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, barW, bh, 3) : ctx.rect(x, y, barW, bh);
      ctx.fill();
    }
  }

  _escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

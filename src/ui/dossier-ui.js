// Country Atlas Dossier & Interactive Instrument Studio for Living World Atlas.
// Renders the museum-grade slide-over drawer (Desktop / iPad Landscape) and
// expandable bottom sheet (iPad Portrait) with 4 tabs, live local clock,
// spoken language karaoke player, 8-pad playable scale studio, and MediaTheater.

import {
  MediaTheater,
  generateTravelPostcardDataUrl,
  buildCountrySilhouetteMiniMapSvg,
  getLandmarkCategoryIcon,
  getBiomeVisualMeta
} from './media-theater.js';
import { AudioVisualizer } from './audio-visualizer.js';
import { SCALES } from '../audio/ethno-audio.js';
import { openLandmarkExplorer } from './landmark-explorer.js';
import { getSharedLandmarkDiorama } from './landmark-diorama.js';
import { getLandmarkModelInfo } from '../globe/landmark-models.js';

const REGION_DISPLAY = typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames(['en'], { type: 'region' })
  : null;

const NUMBER_FMT = typeof Intl !== 'undefined' ? new Intl.NumberFormat('en-US') : null;

const DEFAULT_SCALE_NOTES = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5'];

function isBottomSheetViewport() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= 860 || (window.innerHeight > window.innerWidth && window.innerWidth <= 1080);
}

function getViewportHeight() {
  if (typeof window === 'undefined') return 900;
  return window.visualViewport?.height || window.innerHeight || 900;
}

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
  const admin1Count = Number(admin1?.count);
  const countryCount = Number(country?.admin1Count);
  const count =
    Number.isFinite(admin1Count) && admin1Count > 0
      ? admin1Count
      : states.length > 0
        ? states.length
        : Number.isFinite(countryCount) && countryCount > 0
          ? countryCount
          : 0;
  if (count <= 0) {
    return { count: 0, label: '', unit: 'Regions', states: [] };
  }
  const iso2 = String(country?.iso2 || admin1?.iso2 || '').trim().toUpperCase();
  // Issue #6: Spain comprises 17 Autonomous Communities + 2 Autonomous Cities (Ceuta & Melilla)
  if (iso2 === 'ES' && count === 19) {
    return {
      count,
      label: '17 Communities & 2 Cities',
      unit: 'Communities & Cities',
      states
    };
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

function safeGetSharedDiorama() {
  try {
    return typeof getSharedLandmarkDiorama === 'function' ? getSharedLandmarkDiorama() : null;
  } catch {
    return null;
  }
}

function safeGetLandmarkModelInfo(landmark, country) {
  try {
    if (typeof getLandmarkModelInfo === 'function') {
      const info = getLandmarkModelInfo(landmark, country);
      if (info && typeof info === 'object') return info;
    }
  } catch {}
  return {
    modelId: 'landmark',
    archetype: String(landmark?.kind || landmark?.category || 'heritage').toLowerCase(),
    label: '3D Monument',
    isBespoke: false
  };
}

function computePopulationLogPct(pop) {
  const n = Number(pop);
  if (!Number.isFinite(n) || n <= 0) return 10;
  // Log scale across world range ~1,000 (Vatican) to ~1.45B (India/China)
  const pct = ((Math.log10(Math.max(1000, n)) - 3) / (9.16 - 3)) * 100;
  return Math.max(8, Math.min(100, Math.round(pct)));
}

function computeAreaLogPct(area) {
  const n = Number(area);
  if (!Number.isFinite(n) || n <= 0) return 10;
  // Log scale across world range ~0.5 km² to ~17.1M km²
  const pct = ((Math.log10(Math.max(0.5, n)) + 0.3) / (7.24 + 0.3)) * 100;
  return Math.max(8, Math.min(100, Math.round(pct)));
}

const NAMED_SVG_HEX = {
  white: '#FFFFFF',
  black: '#111111',
  red: '#D62828',
  blue: '#0038A8',
  green: '#007A3D',
  yellow: '#FCD116',
  gold: '#FFD700',
  orange: '#FF7900',
  navy: '#00247D',
  maroon: '#8D1B3D',
  crimson: '#DC143C',
  skyblue: '#75AADB',
  darkgreen: '#006400',
  darkblue: '#00008B'
};

function normalizeHexColor(raw) {
  if (!raw) return null;
  const s = String(raw).trim().toLowerCase();
  if (NAMED_SVG_HEX[s]) return NAMED_SVG_HEX[s];
  if (/^#[0-9a-f]{3}$/.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`.toUpperCase();
  }
  if (/^#[0-9a-f]{6}$/.test(s)) {
    return s.toUpperCase();
  }
  return null;
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ];
}

function describeHexSwatch(hex) {
  const [r, g, b] = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const sat = max === 0 ? 0 : (max - min) / max;

  if (sat < 0.16) {
    if (lum > 0.85) return 'White';
    if (lum < 0.22) return 'Obsidian';
    return 'Silver';
  }
  let hue = 0;
  const d = max - min;
  if (max === r) hue = ((g - b) / d) % 6;
  else if (max === g) hue = (b - r) / d + 2;
  else hue = (r - g) / d + 4;
  hue = Math.round(hue * 60);
  if (hue < 0) hue += 360;

  if (hue < 15 || hue >= 342) return lum < 0.35 ? 'Maroon' : 'Crimson';
  if (hue < 38) return 'Saffron';
  if (hue < 64) return 'Gold';
  if (hue < 162) return lum < 0.3 ? 'Forest' : 'Emerald';
  if (hue < 205) return 'Turquoise';
  if (hue < 252) return lum < 0.34 ? 'Royal Blue' : 'Azure';
  if (hue < 296) return 'Indigo';
  return 'Magenta';
}

function extractFlagPalette(flagsMap, iso2) {
  const code = String(iso2 || '').toUpperCase();
  const entry = flagsMap?.[code] || flagsMap?.[code.toLowerCase()];
  const raw = typeof entry === 'string' ? entry : (entry?.svg || '');
  if (!raw || !raw.includes('<svg')) {
    return [
      { hex: '#E5B869', name: 'Gold' },
      { hex: '#1E3A5F', name: 'Navy' },
      { hex: '#F4EFE6', name: 'Ivory' }
    ];
  }

  const counts = new Map();
  const attrRe = /(?:fill|stroke)\s*=\s*["']([^"']+)["']|fill\s*:\s*([^;"'\s]+)/gi;
  let match;
  let order = 0;
  while ((match = attrRe.exec(raw)) !== null) {
    const token = match[1] || match[2] || '';
    if (!token || token === 'none' || token.startsWith('url(')) continue;
    const hex = normalizeHexColor(token);
    if (!hex) continue;
    const prev = counts.get(hex);
    if (prev) {
      prev.count += 1;
    } else {
      counts.set(hex, { hex, count: 1, firstOrder: order++ });
    }
  }

  // Prioritize the earliest primary field colors + most frequent distinct shades
  const ranked = [...counts.values()].sort((a, b) => {
    const scoreA = a.count * 1.4 + (a.firstOrder < 4 ? 3.5 - a.firstOrder * 0.6 : 0);
    const scoreB = b.count * 1.4 + (b.firstOrder < 4 ? 3.5 - b.firstOrder * 0.6 : 0);
    return scoreB - scoreA;
  });

  const picked = [];
  for (const cand of ranked) {
    const [r1, g1, b1] = hexToRgb(cand.hex);
    const tooClose = picked.some((p) => {
      const [r2, g2, b2] = hexToRgb(p.hex);
      return Math.hypot(r1 - r2, g1 - g2, b1 - b2) < 42;
    });
    if (!tooClose) {
      picked.push({ hex: cand.hex, name: describeHexSwatch(cand.hex) });
    }
    if (picked.length >= 4) break;
  }

  if (picked.length === 0) {
    return [
      { hex: '#E5B869', name: 'Gold' },
      { hex: '#1E3A5F', name: 'Navy' }
    ];
  }
  return picked;
}

function splitFlavorChips(dishText, maxCount = 4) {
  const raw = String(dishText || '').trim();
  if (!raw) return [];
  return raw
    .split(/\s*(?:,|&|\band\b|;|\/)\s*/i)
    .map((part) => part.replace(/\([^)]*\)/g, '').trim())
    .filter((part) => part.length >= 2 && part.length <= 36)
    .slice(0, maxCount);
}

function buildFallbackLandmark(country) {
  const w = country?.wonder || country?.wonders || {};
  const rawName = String(
    w.landmark || country?.media?.photoTitle || getCapitalName(country) || country?.name || 'National Landmark'
  ).split(/[,&—–]/)[0].trim();
  return {
    name: rawName || country?.name || 'National Landmark',
    lat: Number(country?.capitalLat ?? country?.lat ?? 0),
    lon: Number(country?.capitalLon ?? country?.lon ?? country?.lng ?? 0),
    kind: 'heritage',
    state: country?.subregion || country?.continent || ''
  };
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
const LATIN_SCRIPT_RE = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;
const RTL_LANG_PREFIX_RE = /^(ar|fa|ur|ps|dv|he|yi|ug|sd|ckb|ku-arab)(?:[-_]|$)/i;
const PURE_LATIN_RE = /^[\u0000-\u024F\u1E00-\u1EFF\s\p{P}\p{N}]+$/u;

function escapeHtmlText(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isRtlGreeting(text, langTag = '') {
  const str = String(text || '').trim();
  if (RTL_SCRIPT_RE.test(str)) return true;
  // Do not force RTL on purely Latin-script transliterated phrases (e.g. Chad)
  if (/[A-Za-z\u00C0-\u024F]/.test(str)) return false;
  return RTL_LANG_PREFIX_RE.test(String(langTag || '').trim());
}

/**
 * Builds word-by-word karaoke markup for greeting phrases.
 * Supports both buildKaraokeHtml(text, isRtl) and buildKaraokeHtml(text, escapeFn, isRtl).
 * When isRtl === true, contiguous Latin-script clauses (e.g., Morocco's Amazigh
 * "Azul fllawen gh Lmeghrib!" inside an Arabic RTL sentence) are isolated in
 * <bdi dir="ltr" class="rtl-latin-clause">...</bdi> so trailing punctuation stays
 * on the right of the Latin phrase while preserving sequential data-word-idx spans.
 */
export function buildKaraokeHtml(text, isRtlOrEscapeFn = false, maybeEscapeFn = null) {
  let isRtl = false;
  let escapeFn = escapeHtmlText;
  if (typeof isRtlOrEscapeFn === 'function') {
    escapeFn = isRtlOrEscapeFn;
    isRtl = Boolean(maybeEscapeFn);
  } else {
    isRtl = Boolean(isRtlOrEscapeFn);
    if (typeof maybeEscapeFn === 'function') {
      escapeFn = maybeEscapeFn;
    }
  }

  const raw = String(text || '');
  if (!raw.trim()) return '';

  const parts = raw.split(/(\s+)/).filter((part) => part.length > 0);
  const tokens = [];
  let wordIdx = 0;

  for (const part of parts) {
    if (/^\s+$/.test(part)) {
      tokens.push({ kind: 'space', raw: part, html: part });
    } else {
      const hasLatin = LATIN_SCRIPT_RE.test(part);
      const hasRtl = RTL_SCRIPT_RE.test(part);
      const script = hasLatin && !hasRtl ? 'latin' : (hasRtl ? 'rtl' : 'neutral');
      tokens.push({
        kind: 'word',
        script,
        raw: part,
        html: `<span class="karaoke-word" data-word-idx="${wordIdx}">${escapeFn(part)}</span>`
      });
      wordIdx++;
    }
  }

  if (wordIdx === 0) {
    return `<span class="karaoke-word" data-word-idx="0">${escapeFn(raw)}</span>`;
  }

  if (!isRtl || !tokens.some((t) => t.kind === 'word' && t.script === 'latin')) {
    return tokens.map((t) => t.html).join('');
  }

  // Group contiguous Latin-script words (including intervening spaces and any neutral
  // punctuation/number tokens bridged between Latin words) inside <bdi dir="ltr">.
  const out = [];
  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i];
    if (tok.kind === 'word' && tok.script === 'latin') {
      let end = i;
      let j = i + 1;
      while (j < tokens.length) {
        const next = tokens[j];
        if (next.kind === 'space') {
          j++;
          continue;
        }
        if (next.script === 'latin') {
          end = j;
          j++;
          continue;
        }
        if (next.script === 'neutral') {
          // Include neutral bridge tokens inside the Latin clause only if another Latin word follows
          let k = j + 1;
          while (
            k < tokens.length &&
            (tokens[k].kind === 'space' || (tokens[k].kind === 'word' && tokens[k].script === 'neutral'))
          ) {
            k++;
          }
          if (k < tokens.length && tokens[k].kind === 'word' && tokens[k].script === 'latin') {
            end = k;
            j = k + 1;
            continue;
          }
        }
        break;
      }

      const clauseHtml = tokens.slice(i, end + 1).map((t) => t.html).join('');
      out.push(`<bdi dir="ltr" class="rtl-latin-clause">${clauseHtml}</bdi>`);
      i = end + 1;
    } else {
      out.push(tok.html);
      i++;
    }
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
  // Prefer live manifest clip exclusively when available so stale embedded metadata never leaks through
  const baseClip = (manifestClip && manifestClip.file)
    ? manifestClip
    : (countryAudio || manifestClip || null);
  const ga = {
    ...(baseClip || {}),
    ...(engAudio?.voiceSource ? { voiceSource: engAudio.voiceSource } : {}),
    ...(engAudio?.voiceLabel ? { voiceLabel: engAudio.voiceLabel } : {}),
    ...(engAudio?.speaker ? { speaker: engAudio.speaker } : {}),
    ...(engAudio?.license ? { license: engAudio.license } : {}),
    ...(engAudio?.sourceFile ? { sourceFile: engAudio.sourceFile } : {}),
    ...(engAudio?.clipScope ? { clipScope: engAudio.clipScope } : {}),
    ...(engAudio?.spokenText ? { spokenText: engAudio.spokenText } : {}),
    ...(engAudio?.englishText ? { englishText: engAudio.englishText } : {}),
    ...(engAudio?.romanizedText ? { romanizedText: engAudio.romanizedText } : {}),
    ...(engAudio?.bcp47 ? { bcp47: engAudio.bcp47 } : {}),
    ...(engAudio?.spokenLanguage ? { spokenLanguage: engAudio.spokenLanguage } : {}),
    ...(engAudio?.secondaryOfficialLanguage ? { secondaryOfficialLanguage: engAudio.secondaryOfficialLanguage } : {}),
    ...(typeof engAudio?.isHuman === 'boolean' ? { isHuman: engAudio.isHuman } : {}),
    ...(engAudio?.file ? { file: engAudio.file } : {})
  };

  const rawSource = String(ga.voiceSource || '').trim();
  const isHuman = /human|lingua\s*libre|wikimedia\s*commons/i.test(rawSource)
    || ga.isHuman === true
    || String(ga.authenticity || '').toLowerCase() === 'human';
  const isRegionalNeural = !isHuman && /regional\s*neural/i.test(rawSource);
  const isRegionalGuide = isRegionalNeural && /guide/i.test(rawSource);
  const isKokoro = !isHuman && !isRegionalNeural && /kokoro|neural/i.test(rawSource);
  const isPhoneticGuide = !isHuman && /phonetic/i.test(rawSource);

  const badgeIcon = isHuman ? '🎙️' : (isRegionalNeural || isKokoro ? '✨' : '🔊');
  const badgeLabel = isHuman
    ? (/wikimedia\s*commons/i.test(rawSource) ? 'Human Native Speaker (Wikimedia Commons)' : 'Human Native Speaker (Lingua Libre)')
    : isRegionalGuide
      ? 'Regional Neural Guide'
      : isRegionalNeural
        ? 'Regional Neural Voice'
        : isKokoro
          ? (isPhoneticGuide ? 'Neural Phonetic Guide (Kokoro-82M)' : 'Neural Voice (Kokoro-82M)')
          : (isPhoneticGuide ? 'Phonetic Guide (TTS)' : 'Synthesized Voice (TTS)');

  const speaker = String(
    ga.speaker || ga.recorder || ga.author || ga.voiceLabel || ga.voiceName || ''
  ).trim();
  const rawLicense = String(ga.license || (isHuman ? 'CC BY-SA 4.0' : '')).trim();
  const license = /^bundled\s+regional\s+neural\s+audio$/i.test(rawLicense)
    ? 'Microsoft Azure Neural TTS (pre-rendered via edge-tts)'
    : (rawLicense || (isRegionalNeural ? 'Microsoft Azure Neural TTS (pre-rendered via edge-tts)' : ''));
  const voiceLabel = String(
    ga.voiceLabel || ga.voiceName || greeting?.language || ''
  ).trim();
  const vendorCredit = /microsoft\s+azure\s+neural\s+tts/i.test(license)
    ? 'Microsoft Azure Neural TTS'
    : (isRegionalNeural ? 'Microsoft Azure Neural TTS' : license);

  const creditParts = isHuman
    ? [speaker && !/lingua\s*libre/i.test(speaker) ? speaker : '', license].filter(Boolean)
    : [voiceLabel || speaker, vendorCredit].filter(Boolean);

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
    isRegionalNeural,
    isPhoneticGuide,
    badgeIcon,
    badgeLabel,
    speaker,
    license,
    voiceLabel,
    clipScope,
    spokenText,
    englishText: String(ga.englishText || '').trim(),
    romanizedText: String(ga.romanizedText || '').trim(),
    bcp47: String(ga.bcp47 || ga.langTag || '').trim(),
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
    rawAuth === 'archival_disc' ||
    rawAuth === 'regional_standin' ||
    rawAuth === 'studio_demo' ||
    rawAuth === 'field_recording'
      ? rawAuth
      : 'field_recording';
  const isFieldRecording = authenticity === 'field_recording';
  const isArchivalDisc = authenticity === 'archival_disc';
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

  const tierMeta = isArchivalDisc
    ? {
        tierClass: 'is-archival-disc',
        badgeIcon: '💿',
        badgeLabel: 'Historical Archive Disc',
        eyebrowIdle: 'HISTORICAL ARCHIVE DISC',
        eyebrowPlaying: 'NOW PLAYING — HISTORICAL ARCHIVE DISC',
        studioPlayIdle: 'Play Historical Disc',
        studioPlayActive: 'Stop Historical Disc'
      }
    : isStudioDemo
      ? {
          tierClass: 'is-demo',
          badgeIcon: '🎼',
          badgeLabel: 'Studio Recording',
          eyebrowIdle: 'STUDIO RECORDING',
          eyebrowPlaying: 'NOW PLAYING — STUDIO RECORDING',
          studioPlayIdle: 'Play Studio Recording',
          studioPlayActive: 'Stop Studio Recording'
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
    isArchivalDisc,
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
  if (Array.isArray(geoData.features)) {
    const feat = geoData.features.find((f) => {
      const p = f?.properties || {};
      const cand = p.iso2 || p.ISO_A2 || f?.iso2 || f?.id || '';
      return String(cand).toUpperCase() === code;
    });
    if (feat) return feat;
  }
  if (Array.isArray(geoData)) {
    return geoData.find((e) => String(e.iso2 || e?.properties?.iso2 || '').toUpperCase() === code) || null;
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
        unesco ? { label: String(country?.iso2 || '').toUpperCase() === 'TW' ? 'Potential World Heritage Sites' : 'UNESCO Heritage & Recognition', text: unesco } : null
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
      label: String(country?.iso2 || '').toUpperCase() === 'TW' ? 'Potential Heritage' : 'UNESCO Heritage',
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
    globe = null,
    flagsMap = {},
    geoData = null,
    ethnoAudio = null,
    speechEngine = null,
    countries = null,
    onSelectNeighbor = null,
    onSelectLandmark = null,
    onCompareCountry = null,
    onClose = null,
    onStampClick = null,
    onExpandedChange = null,
    onLayoutChange = null,
    onOpenLivingWorld = null
  } = {}) {
    this.rootEl = rootEl;
    this.globe = globe;
    this.flagsMap = flagsMap || {};
    this.geoData = geoData;
    this.ethnoAudio = ethnoAudio;
    this.speechEngine = speechEngine;
    this.onSelectNeighbor = onSelectNeighbor;
    this.onSelectLandmark = onSelectLandmark;
    this.onCompareCountry = onCompareCountry;
    this.onClose = onClose;
    this.onStampClick = onStampClick;
    this.onExpandedChange = onExpandedChange;
    this.onLayoutChange = onLayoutChange;
    this.onOpenLivingWorld = onOpenLivingWorld;

    this.mediaTheater = new MediaTheater({
      ethnoAudio,
      onSelectLandmark: (lm, idx) => {
        this.onSelectLandmark?.(lm, idx);
      }
    });

    this._country = null;
    this._admin1Data = null;
    this._admin1CacheByIso2 = new Map();
    this._activeLandmarkIndex = -1;
    this._depthTier = 'navigator';
    this._activeTab = 'overview';
    this._prevCountry = null;
    this._distanceKm = null;
    this._travelIcon = '✈';
    this._isVisited = false;
    this._open = false;
    this._expanded = false;
    this._sheetDrag = null;
    this._isSheetDragging = false;
    this._suppressHandleClickUntil = 0;
    this._suppressHeaderClickUntil = 0;
    this._sheetSnapUntil = 0;
    this._sheetSnapTimer = null;
    this._melodyPlaying = false;
    this._melodyStartTime = 0;
    this._currentTrackDurationSec = 12;
    this._loopFallback = true;
    this._speechActive = false;
    this._selectedInstrumentId = null;
    this._instruments = [];
    this._scaleInfo = null;
    this._clockTimer = null;
    this._speechTimer = null;
    this._progressRaf = null;
    this._melodyStopTimeout = null;

    // Live AudioVisualizer instances (Overview speech bars + Music harmonic oscilloscope)
    this._greetingVisualizer = null;
    this._musicVisualizer = null;

    // Guided Motif ("Play the Melody") interactive practice state
    this._motifMode = 'idle'; // 'idle' | 'demo' | 'practice' | 'mastered'
    this._motifData = null;
    this._motifStepIndex = 0;
    this._motifDemoStepIndex = -1;
    this._motifDemoHandle = null;
    this._motifFallbackTimers = [];

    // Dynamic offline Browser TTS fallback override for current country
    this._voiceFallbackOverride = null;

    // Interactive 3D Landmark Miniature Diorama state
    this._dioramaMode = '3d'; // '3d' | 'map'
    this._nightMode = false;
    this._photoCreditOpen = false;
    this._currentGeoEntry = null;
    this._currentPostcardUrl = '';

    // Country lookup indexes for neighbor chips (ISO2 & ISO3)
    this._byIso2 = new Map();
    this._byIso3 = new Map();
    this._allCountries = [];
    this._indexCountries(countries, geoData);

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onVoiceFallback = this._handleVoiceFallback.bind(this);
    this._onRootWheel = this._handleRootWheel.bind(this);
    this._onRootTransitionEnd = (e) => {
      if (e.target === this.rootEl && e.propertyName === 'height' && this._open && !this._isSheetDragging) {
        this._sheetSnapUntil = 0;
        this._notifyLayoutChange();
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('atlas:voice-fallback', this._onVoiceFallback);
    }

    this._initShell();
  }

  get sheetExpanded() {
    return this._expanded;
  }

  set sheetExpanded(val) {
    this._expanded = Boolean(val);
  }

  get isExpanded() {
    return this._expanded;
  }

  setExpanded(nextExpanded, opts = {}) {
    this._setExpanded(Boolean(nextExpanded), opts);
  }

  get currentCountry() {
    return this._country;
  }

  getActiveTab() {
    return this._activeTab;
  }

  playScalePad(index) {
    if (!this._open || !this._country) return false;
    const idx = Math.max(0, Math.min(7, Math.floor(Number(index) || 0)));
    this._playPad(idx);
    return true;
  }

  dispose() {
    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._unmountDiorama();
    this._stopTimersAndAudio(true);
    this._disposeVisualizers();
    if (this.rootEl) {
      this.rootEl.removeEventListener('transitionend', this._onRootTransitionEnd);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._onKeyDown);
      window.removeEventListener('atlas:voice-fallback', this._onVoiceFallback);
    }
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
        : Array.isArray(geoData.features)
          ? geoData.features.map((f) => f?.properties || f)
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
    this.rootEl.addEventListener('transitionend', this._onRootTransitionEnd);
    this.rootEl.addEventListener('wheel', this._onRootWheel, { passive: false });
  }

  _handleRootWheel(e) {
    if (!this._open || !this.rootEl) return;
    // Always keep wheel gestures inside the Country Journal from zooming the 3D globe behind it
    e.stopPropagation();

    const scrollBody = this.rootEl.querySelector('.dossier-scroll-body');
    if (!scrollBody) return;

    // Normalize line/page wheel deltas to CSS pixels
    let dy = e.deltaY || 0;
    let dx = e.deltaX || 0;
    if (e.deltaMode === 1) {
      dy *= 18;
      dx *= 18;
    } else if (e.deltaMode === 2) {
      dy *= Math.max(240, scrollBody.clientHeight * 0.85);
      dx *= 240;
    }

    // Let native horizontal trackpad swipes scroll horizontal chip strips untouched
    if (Math.abs(dx) > Math.abs(dy) && e.target?.closest?.('.is-horizontal-strip')) {
      return;
    }

    // If the pointer is over the pinned header/hero/tabs (outside .dossier-scroll-body),
    // forward vertical wheel scrolling smoothly to .dossier-scroll-body so laptop users can
    // scroll anywhere over the Country Journal panel without hitting a dead zone!
    const insideScrollBody = Boolean(e.target?.closest?.('.dossier-scroll-body'));
    if (!insideScrollBody && dy !== 0) {
      const maxScroll = Math.max(0, scrollBody.scrollHeight - scrollBody.clientHeight);
      if (maxScroll > 0) {
        if (e.cancelable) e.preventDefault();
        scrollBody.scrollTop = Math.max(0, Math.min(maxScroll, scrollBody.scrollTop + dy));
      }
    }
  }

  isOpen() {
    return this._open;
  }

  _getBottomSheetHeight(vh) {
    const fallback = Math.round(vh * (this.sheetExpanded ? 0.78 : 0.46));
    if (!this._open || !this.rootEl) return fallback;
    if (!this._isSheetDragging && this._sheetSnapUntil && performance.now() < this._sheetSnapUntil) {
      return fallback;
    }
    if (typeof this.rootEl.getBoundingClientRect === 'function') {
      const rect = this.rootEl.getBoundingClientRect();
      if (rect && Number.isFinite(rect.height) && rect.height >= 80 && rect.height <= vh * 0.90) {
        return Math.round(rect.height);
      }
    }
    return fallback;
  }

  getLayoutOffsets() {
    if (!this._open) return { dxPx: 0, dyPx: 0 };
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = getViewportHeight();
    // Three.js camera.setViewOffset(+dx, +dy) shifts the rendered globe LEFT (+dx) and UP (+dy)
    if (isBottomSheetViewport()) {
      const sheetH = this._getBottomSheetHeight(vh);
      return { dxPx: 0, dyPx: Math.round(sheetH * 0.45) };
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
    const vh = getViewportHeight();
    const top = 74;

    if (!this._open) {
      return { left: 14, top, right: Math.max(14, w - 14), bottom: Math.max(top, Math.round(vh) - 18) };
    }
    if (isBottomSheetViewport()) {
      const sheetH = this._getBottomSheetHeight(vh);
      return {
        left: 12,
        top,
        right: Math.max(12, w - 12),
        bottom: Math.max(top + 20, Math.round(vh - sheetH) - 14)
      };
    }
    if (w <= 1100) {
      return { left: 14, top, right: Math.max(14, w - 384), bottom: Math.max(top, Math.round(vh) - 18) };
    }
    return { left: 14, top, right: Math.max(14, w - 434), bottom: Math.max(top, Math.round(vh) - 18) };
  }

  _isLoopEnabled() {
    if (typeof this.ethnoAudio?.isLoopEnabled === 'function') {
      return Boolean(this.ethnoAudio.isLoopEnabled());
    }
    return this._loopFallback;
  }

  open(country, { depthTier = 'navigator', prevCountry = null, distanceKm = null, isVisited = false, travelIcon = '✈', admin1Data = null } = {}) {
    if (!country || !this.rootEl) return;
    const code = String(country.iso2 || '').trim().toUpperCase();
    const isNewCountry = String(this._country?.iso2 || '').trim().toUpperCase() !== code;

    if (
      code &&
      admin1Data &&
      (Number(admin1Data.count) > 0 || (Array.isArray(admin1Data.states) && admin1Data.states.length > 0))
    ) {
      this._admin1CacheByIso2.set(code, admin1Data);
    }
    const resolvedAdmin1 = admin1Data || (code ? this._admin1CacheByIso2.get(code) || null : null);

    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._sheetSnapUntil = 0;

    this._stopTimersAndAudio(isNewCountry);
    this._country = country;
    this._depthTier = depthTier || this._depthTier || 'navigator';
    this._prevCountry = prevCountry;
    this._distanceKm = distanceKm;
    this._travelIcon = travelIcon || '✈';
    this._isVisited = Boolean(isVisited);
    this._open = true;

    if (isNewCountry) {
      this._selectedInstrumentId = null;
      this._admin1Data = resolvedAdmin1;
      this._activeLandmarkIndex = -1;
      this._voiceFallbackOverride = null;
      this._photoCreditOpen = false;
      this._resetMotifState(false);
    } else if (resolvedAdmin1) {
      this._admin1Data = resolvedAdmin1;
    }

    this._renderAll({ deferDiorama: true });
    if (isNewCountry) {
      const sb = this.rootEl.querySelector('.dossier-scroll-body');
      if (sb) sb.scrollTop = 0;
    }
    this.rootEl.dataset.tier = this._depthTier;
    this.rootEl.classList.remove('is-sheet-dragging');
    this.rootEl.style.height = '';
    this.rootEl.style.transition = '';
    this.rootEl.classList.add('is-open');
    this.rootEl.classList.toggle('is-expanded', this._expanded);
    this.rootEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('dossier-open');
    document.body.classList.toggle('dossier-expanded', this._expanded);

    // Mount or refresh 3D Landmark Miniature Diorama once drawer is open and visible
    if (this._activeTab === 'overview' && this._dioramaMode === '3d') {
      this._mountOrUpdateDiorama({ animatePop: isNewCountry });
    } else {
      this._pauseDiorama();
    }
  }

  setNightMode(isNight) {
    this._nightMode = Boolean(isNight);
    try {
      const diorama = safeGetSharedDiorama();
      diorama?.setNightMode?.(this._nightMode);
    } catch {}
  }

  _getActiveLandmarkForDiorama(country = this._country) {
    if (!country) return null;
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];
    if (landmarks.length > 0) {
      const idx = this._activeLandmarkIndex >= 0 && this._activeLandmarkIndex < landmarks.length
        ? this._activeLandmarkIndex
        : 0;
      return { landmark: landmarks[idx], index: idx };
    }
    return { landmark: buildFallbackLandmark(country), index: -1 };
  }

  _getDioramaHeaderMeta(landmark, country) {
    const isMap = this._dioramaMode === 'map';
    if (isMap) {
      const cName = country?.name || 'Country';
      const cap = getCapitalName(country);
      const hasDistinctCap = Boolean(
        cap &&
        cap !== '—' &&
        cap.toLowerCase() !== String(cName).toLowerCase()
      );
      return {
        isMap: true,
        isBespoke: false,
        badgeText: '🗺 Silhouette Map',
        titleText: hasDistinctCap ? `${cName} · ${cap}` : cName,
        hintText: 'Tap any landmark below to locate'
      };
    }
    const modelInfo = safeGetLandmarkModelInfo(landmark, country);
    return {
      isMap: false,
      isBespoke: Boolean(modelInfo.isBespoke),
      badgeText: modelInfo.isBespoke ? '★ 3D Model' : (modelInfo.label || '3D Miniature'),
      titleText: landmark?.name || country?.name || 'Landmark',
      hintText: '↻ Drag to spin · Tap to bounce'
    };
  }

  _updateDioramaOverlay(landmark, country) {
    if (!this.rootEl || !landmark) return;
    const meta = this._getDioramaHeaderMeta(landmark, country);
    const nameEl = this.rootEl.querySelector('[data-role="diorama-model-name"]');
    const badgeEl = this.rootEl.querySelector('[data-role="diorama-model-badge"]');
    const dragHint = this.rootEl.querySelector('[data-role="diorama-drag-hint"]');
    if (nameEl) {
      nameEl.textContent = meta.titleText;
    }
    if (badgeEl) {
      badgeEl.textContent = meta.badgeText;
      badgeEl.classList.toggle('is-bespoke', meta.isBespoke);
      badgeEl.classList.toggle('is-map', meta.isMap);
    }
    if (dragHint) {
      dragHint.textContent = meta.hintText;
      dragHint.hidden = false;
    }
    const mapHost = this.rootEl.querySelector('[data-role="diorama-map"]');
    if (mapHost && this._country) {
      mapHost.innerHTML = buildCountrySilhouetteMiniMapSvg(this._country, this._currentGeoEntry, {
        activeLandmarkIndex: this._activeLandmarkIndex
      });
    }
  }

  _mountOrUpdateDiorama({ animatePop = false } = {}) {
    if (!this._open || !this._country || this._activeTab !== 'overview' || this._dioramaMode !== '3d') {
      this._pauseDiorama();
      return;
    }
    const host = this.rootEl?.querySelector('[data-role="diorama-host"]');
    if (!host || !host.isConnected) return;
    const active = this._getActiveLandmarkForDiorama(this._country);
    if (!active?.landmark) return;
    this._updateDioramaOverlay(active.landmark, this._country);
    try {
      const diorama = safeGetSharedDiorama();
      if (!diorama) return;
      diorama.mount?.(host);
      diorama.setLandmark?.(active.landmark, this._country, {
        animatePop: Boolean(animatePop),
        nightMode: Boolean(this._nightMode)
      });
      diorama.resume?.();
    } catch {}
  }

  _pauseDiorama() {
    try {
      safeGetSharedDiorama()?.pause?.();
    } catch {}
  }

  getExplorerStats() {
    return this._explorer?.getStats() ?? null;
  }

  openExplorer() {
    const active = this._getActiveLandmarkForDiorama();
    if (!this._open || !this.globe || !active || active.index < 0 || this._explorer) return;
    this._pauseDiorama();
    this._explorer = openLandmarkExplorer(this.globe, this._allCountries, this._country,
      active.index, this._nightMode, () => {
        this._explorer = null;
        if (this._open && this._activeTab === 'overview' && this._dioramaMode === '3d') {
          safeGetSharedDiorama()?.resume();
        }
      });
  }

  _unmountDiorama() {
    this._explorer?.close();
    try {
      const diorama = safeGetSharedDiorama();
      diorama?.pause?.();
      diorama?.unmount?.();
    } catch {}
  }

  _setDioramaMode(mode) {
    const next = mode === 'map' ? 'map' : '3d';
    this._dioramaMode = next;
    if (!this.rootEl) return;

    this.rootEl.querySelectorAll('[data-diorama-mode]').forEach((btn) => {
      const active = btn.dataset.dioramaMode === next;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const host = this.rootEl.querySelector('[data-role="diorama-host"]');
    const mapView = this.rootEl.querySelector('[data-role="diorama-map"]');
    if (host) host.hidden = next !== '3d';
    if (mapView) mapView.hidden = next !== 'map';

    const active = this._getActiveLandmarkForDiorama(this._country);
    if (active?.landmark) {
      this._updateDioramaOverlay(active.landmark, this._country);
    }

    if (next === '3d') {
      this._mountOrUpdateDiorama({ animatePop: true });
    } else {
      this._pauseDiorama();
    }
  }

  _attachSafeImages(containerEl, fallbackUrl) {
    if (!containerEl || !fallbackUrl) return;
    containerEl.querySelectorAll('img[data-safe-img]').forEach((imgEl) => {
      imgEl.addEventListener('error', () => {
        if (imgEl.dataset.fallbackApplied === '1') return;
        imgEl.dataset.fallbackApplied = '1';
        imgEl.src = fallbackUrl;
      });
    });
  }

  setAdmin1Data(iso2, admin1Data) {
    const code = String(iso2 || '').trim().toUpperCase();
    const hasValidAdmin1 = Boolean(
      admin1Data &&
      (Number(admin1Data.count) > 0 || (Array.isArray(admin1Data.states) && admin1Data.states.length > 0))
    );
    if (code && hasValidAdmin1) {
      this._admin1CacheByIso2.set(code, admin1Data);
    }
    if (!this._country || String(this._country.iso2 || '').trim().toUpperCase() !== code) return;
    // Never overwrite valid Admin-1 data with a null/empty payload
    if (!hasValidAdmin1 && this._admin1Data) return;
    this._admin1Data = hasValidAdmin1 ? admin1Data : (this._admin1CacheByIso2.get(code) || null);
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
    const effectiveChipIdx = this._activeLandmarkIndex >= 0 ? this._activeLandmarkIndex : 0;
    this.rootEl?.querySelectorAll('[data-landmark-index]').forEach((btn) => {
      const idx = Number(btn.dataset.landmarkIndex);
      const isChip = btn.classList.contains('landmark-chip');
      btn.classList.toggle('is-active', isChip ? idx === effectiveChipIdx : idx === this._activeLandmarkIndex);
    });
    if (this._open && this._country) {
      const active = this._getActiveLandmarkForDiorama(this._country);
      if (active?.landmark) {
        this._updateDioramaOverlay(active.landmark, this._country);
        if (this._activeTab === 'overview' && this._dioramaMode === '3d') {
          this._mountOrUpdateDiorama({ animatePop: true });
        }
      }
    }
  }

  setVisited(isVisited) {
    this._isVisited = Boolean(isVisited);
    const stampBtn = this.rootEl?.querySelector('[data-action="open-stamp"]');
    if (stampBtn) {
      stampBtn.classList.toggle('is-stamped', this._isVisited);
      stampBtn.innerHTML = this._isVisited
        ? '<span class="stamp-dot">✓</span><span>Stamped</span>'
        : '<span class="stamp-dot">✦</span><span>Stamp</span>';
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

  setActiveTab(tabId, { skipDiorama = false } = {}) {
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

    const scrollBody = this.rootEl.querySelector('.dossier-scroll-body');
    if (scrollBody) {
      scrollBody.scrollTop = 0;
    }

    if (tabId !== 'media') {
      this.mediaTheater.stop();
    }
    if (tabId === 'overview') {
      this._greetingVisualizer?.resize();
      if (this._speechActive) {
        const mode = this._voiceFallbackOverride?.iso2 === String(this._country?.iso2 || '').toUpperCase()
          ? 'browser-tts'
          : 'speech';
        this._greetingVisualizer?.setActive(true, mode);
      }
      if (!skipDiorama) {
        if (this._dioramaMode === '3d') {
          this._mountOrUpdateDiorama({ animatePop: false });
        } else {
          this._pauseDiorama();
        }
      }
    } else {
      this._greetingVisualizer?.setActive(false);
      if (!skipDiorama) {
        this._pauseDiorama();
      }
    }

    if (tabId === 'music') {
      this._musicVisualizer?.resize();
      if (this._melodyPlaying) {
        this._musicVisualizer?.setActive(true, 'music');
        this._startProgressLoop();
      } else {
        this._stopProgressLoop();
      }
      this._updatePlaybackProgressUI();
    } else {
      this._stopProgressLoop();
      this._musicVisualizer?.setActive(false);
      if (this._motifMode === 'demo' || this._motifMode === 'practice') {
        this._resetMotifState(true);
      } else {
        this._stopMotifDemo();
      }
    }
  }

  close() {
    this._closeInternal(false);
  }

  _closeInternal(userInitiated) {
    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._sheetSnapUntil = 0;
    this._unmountDiorama();
    this._stopTimersAndAudio(true);
    this._disposeVisualizers();
    this._open = false;
    this._expanded = false;
    if (this.rootEl) {
      this.rootEl.classList.remove('is-open', 'is-expanded', 'is-sheet-dragging');
      this.rootEl.style.height = '';
      this.rootEl.style.transition = '';
      this.rootEl.setAttribute('aria-hidden', 'true');
      const handle = this.rootEl.querySelector('.dossier-sheet-handle');
      if (handle) handle.setAttribute('aria-expanded', 'false');
    }
    if (typeof document !== 'undefined') {
      document.body.classList.remove('dossier-open', 'dossier-expanded');
    }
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
    this._stopProgressLoop();
    this._stopMotifDemo();
    this.mediaTheater.stop();
    if (stopPlayback) {
      this._melodyPlaying = false;
      this._speechActive = false;
      this._resetMotifState(false);
      this._greetingVisualizer?.setActive(false);
      this._musicVisualizer?.setActive(false);
      try {
        this.ethnoAudio?.stop?.();
        this.ethnoAudio?.stopMelody?.();
        this.ethnoAudio?.stopMotifDemo?.();
      } catch {}
      try {
        this.speechEngine?.stop?.();
      } catch {}
    }
  }

  _disposeGreetingVisualizer() {
    if (this._greetingVisualizer) {
      try {
        this._greetingVisualizer.dispose();
      } catch {}
      this._greetingVisualizer = null;
    }
  }

  _disposeMusicVisualizer() {
    if (this._musicVisualizer) {
      try {
        this._musicVisualizer.dispose();
      } catch {}
      this._musicVisualizer = null;
    }
  }

  _disposeVisualizers() {
    this._disposeGreetingVisualizer();
    this._disposeMusicVisualizer();
  }

  _playMicroTick() {
    try {
      if (typeof this.ethnoAudio?.playUiSound === 'function') {
        this.ethnoAudio.playUiSound('tick');
      } else if (typeof this.ethnoAudio?.playUiTick === 'function') {
        this.ethnoAudio.playUiTick();
      }
    } catch {}
  }

  _renderAll({ deferDiorama = false } = {}) {
    const country = this._country;
    if (!country || !this.rootEl) return;

    // Cleanly detach shared 3D diorama & cancel any in-flight drag/timers before replacing DOM
    this._unmountDiorama();
    this._cancelSheetDrag();
    this._disposeVisualizers();
    this._stopProgressLoop();
    this._stopMotifDemo();
    if (this._motifMode !== 'idle') {
      this._motifMode = 'idle';
      this._motifStepIndex = 0;
      this._motifDemoStepIndex = -1;
    }

    const geoEntry = resolveGeoEntry(this.geoData, country.iso2);
    const biomeMeta = getBiomeVisualMeta(country);
    const postcardUrl = generateTravelPostcardDataUrl(country, geoEntry);
    this._currentGeoEntry = geoEntry;
    this._currentPostcardUrl = postcardUrl;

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
    const prevCountryName = this._prevCountry?.name || prevLabel;
    const distanceBadge = showDistance
      ? `<button type="button" class="dossier-distance-pill is-clickable" data-action="compare-previous" title="Compare ${this._escapeHtml(country.name)} with ${this._escapeHtml(prevCountryName)}" aria-label="Compare ${this._escapeHtml(country.name)} with ${this._escapeHtml(prevCountryName)}">${this._escapeHtml(this._travelIcon)} ${fmtNumber(this._distanceKm)} km from ${this._escapeHtml(prevLabel)}</button>`
      : '';

    const heroSrc = country.media?.photoFile || country.media?.photo?.file || biomeMeta.photo || postcardUrl;
    const heroTitle = country.media?.photoTitle || country.media?.photo?.title || country.name;
    const heroArtist = country.media?.photoArtist || country.media?.photo?.artist || 'Wikimedia Commons';
    const heroLicense = country.media?.photoLicense || country.media?.photo?.license || 'Open License';
    const heroSourceHost = country.media?.photoSourceHost || 'Wikimedia Commons';
    const heroCredit = country.media?.photoCredit || `${heroArtist} · ${heroLicense} · ${heroSourceHost}`;

    const flagSvg = getFlagMarkup(this.flagsMap, country.iso2, country.name);
    const musicTrack = resolveMusicTrack(country, this.ethnoAudio);
    const tierAttr = this._escapeHtml(this._depthTier);
    this.rootEl.dataset.tier = this._depthTier;
    this._photoCreditOpen = false;

    this.rootEl.innerHTML = `
      <div class="dossier-sheet-handle" role="button" tabindex="0" aria-label="Drag or tap to resize sheet" aria-expanded="${this._expanded ? 'true' : 'false'}" style="touch-action: none;"><span></span></div>

      <header class="dossier-header has-hero-banner">
        <div class="dossier-hero-banner">
          <img
            class="dossier-hero-photo"
            data-safe-img="1"
            src="${this._escapeHtml(heroSrc)}"
            alt="${this._escapeHtml(heroTitle)}"
            decoding="async"
            draggable="false"
          />
          <div class="dossier-hero-scrim" aria-hidden="true"></div>

          <div class="dossier-hero-top">
            <div class="dossier-hero-top-left">
              <div class="dossier-flag-crest" title="${this._escapeHtml(country.name)} Flag">
                ${flagSvg}
                <div class="dossier-flag-sheen" aria-hidden="true"></div>
              </div>
              <div class="dossier-region-eyebrow">${this._escapeHtml(regionLine)}</div>
            </div>

            <div class="dossier-header-controls">
              <button
                type="button"
                class="dossier-icon-btn dossier-photo-credit-btn"
                data-action="toggle-photo-credit"
                aria-label="Show photograph credit"
                aria-expanded="false"
                title="Photo credit"
              >
                ⓘ
              </button>
              <button type="button" class="dossier-icon-btn dossier-expand-btn" data-action="toggle-expand" aria-label="${this._expanded ? 'Compact panel' : 'Expand panel'}" aria-expanded="${this._expanded ? 'true' : 'false'}" title="${this._expanded ? 'Compact' : 'Expand'}">
                ${this._expanded ? '⌄' : '⌃'}
              </button>
              <button type="button" class="dossier-icon-btn dossier-close-btn" data-action="close-dossier" aria-label="Close country dossier" title="Close">
                ×
              </button>
            </div>
          </div>

          <div class="dossier-photo-credit-popover" data-role="photo-credit-popover" hidden>
            <div class="photo-credit-title">${this._escapeHtml(heroTitle)}</div>
            <div class="photo-credit-meta">${this._escapeHtml(heroCredit)}</div>
          </div>

          <div class="dossier-hero-bottom">
            <div class="dossier-title-block">
              <h2 class="dossier-title">${this._escapeHtml(country.name)}</h2>
              ${endonym && endonym !== country.name ? `<div class="dossier-endonym" dir="auto" style="text-align:left;width:fit-content;max-width:100%;unicode-bidi:isolate;">${this._escapeHtml(endonym)}</div>` : ''}
            </div>

            <div class="dossier-hero-meta">
              <span class="dossier-meta-chip">
                <span class="meta-icon">★</span>
                <span>${this._escapeHtml(capital)}</span>
              </span>
              <span class="dossier-meta-chip dossier-live-clock" data-role="live-clock">
                <span class="clock-sky-icon">${clock.isDay ? '☀' : '☾'}</span>
                <span class="clock-digits">${clock.shortStr}</span>
                <span class="clock-utc">${clock.utcLabel}</span>
              </span>
              ${distanceBadge}
            </div>
          </div>
        </div>

        <div class="dossier-header-bar">
          <div class="dossier-quick-actions">
            <button type="button" class="dossier-action-btn is-language" data-action="hear-language" title="Hear native language greeting" aria-label="Hear native language greeting">
              <span class="action-icon" aria-hidden="true">🔊</span>
              <span class="action-title">Voice</span>
              <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            </button>
            <button type="button" class="dossier-action-btn is-music" data-action="play-melody" title="${this._escapeHtml(musicTrack?.title || instruments[0]?.name || scaleInfo.name)}" aria-label="Play traditional music">
              <span class="action-icon" aria-hidden="true">🎵</span>
              <span class="action-title" data-role="melody-btn-label">Music</span>
              <span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            </button>
            <button
              type="button"
              class="dossier-compare-pill"
              data-action="compare-country"
              title="Compare ${this._escapeHtml(country.name)} with another nation"
              aria-label="Compare ${this._escapeHtml(country.name)} with another nation"
            >
              <span class="compare-icon" aria-hidden="true">⇄</span>
              <span>Compare</span>
            </button>
            <button type="button" class="dossier-stamp-pill ${this._isVisited ? 'is-stamped' : ''}" data-action="open-stamp" title="Open World Passport">
              <span class="stamp-dot">${this._isVisited ? '✓' : '✦'}</span>
              <span>${this._isVisited ? 'Stamped' : 'Stamp'}</span>
            </button>
          </div>

          <nav class="dossier-tabs" role="tablist" aria-label="Dossier sections">
            <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="overview">Overview</button>
            <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="music">Music</button>
            <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="media">Gallery</button>
            <button type="button" role="tab" class="dossier-tab-btn" data-dossier-tab="wonders">Wonders</button>
          </nav>
        </div>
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
      clock,
      { geoEntry, biomeMeta, postcardUrl, heroSrc, heroTitle }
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
      greeting,
      { biomeMeta, postcardUrl, heroSrc }
    );

    this._attachSafeImages(this.rootEl, postcardUrl);
    this._bindHeaderEvents(country);
    this._startClock(offsetHours);
    this.setActiveTab(this._activeTab, { skipDiorama: deferDiorama });
  }

  _renderOverviewPanel(panel, country, greeting, clock, visualCtx = {}) {
    if (!panel) return;
    const tier = this._depthTier;
    const w = country?.wonder || country?.wonders || {};
    const geoEntry = visualCtx.geoEntry ?? this._currentGeoEntry ?? resolveGeoEntry(this.geoData, country.iso2);
    const biomeMeta = visualCtx.biomeMeta ?? getBiomeVisualMeta(country);
    const postcardUrl = visualCtx.postcardUrl ?? this._currentPostcardUrl ?? generateTravelPostcardDataUrl(country, geoEntry);
    const heroSrc = visualCtx.heroSrc || country.media?.photoFile || biomeMeta.photo || postcardUrl;
    const heroTitle = visualCtx.heroTitle || country.media?.photoTitle || country.name;

    const initialVoiceProv = resolveGreetingProvenance(country, greeting, this.speechEngine);
    const useClipPhrase = Boolean(initialVoiceProv.clipScope === 'phrase' && initialVoiceProv.spokenText);
    const displayNative = useClipPhrase
      ? initialVoiceProv.spokenText
      : (greeting.displayNative || greeting.phraseNative || greeting.native || '');
    const activeBcp47 = (useClipPhrase && initialVoiceProv.bcp47)
      ? initialVoiceProv.bcp47
      : greeting.bcp47;
    const isRtl = isRtlGreeting(displayNative, activeBcp47);
    const karaokeHtml = buildKaraokeHtml(displayNative, isRtl, (s) => this._escapeHtml(s));

    const voiceProv = resolveGreetingProvenance(country, greeting, this.speechEngine, displayNative);
    const isDisplayPureLatin = Boolean(displayNative && PURE_LATIN_RE.test(displayNative));
    const normDisplayNative = normalizeGreetingComparable(displayNative);
    const displayRomanized = useClipPhrase
      ? String(voiceProv.romanizedText || '').trim()
      : greeting.romanized;
    const normDisplayRomanized = normalizeGreetingComparable(displayRomanized);
    const showDisplayRomanized = Boolean(
      displayRomanized &&
      normDisplayRomanized &&
      !isDisplayPureLatin &&
      normDisplayRomanized !== normDisplayNative
    );
    const displayEnglish = (useClipPhrase && voiceProv.englishText)
      ? voiceProv.englishText
      : greeting.english;
    const normDisplayEnglish = normalizeGreetingComparable(displayEnglish);
    const showDisplayEnglish = Boolean(
      displayEnglish &&
      normDisplayEnglish &&
      normDisplayEnglish !== normDisplayNative &&
      (!showDisplayRomanized || normDisplayEnglish !== normDisplayRomanized)
    );
    const curIso2 = String(country?.iso2 || '').trim().toUpperCase();
    const fallback = this._voiceFallbackOverride && this._voiceFallbackOverride.iso2 === curIso2
      ? this._voiceFallbackOverride
      : null;
    const activeIsHuman = fallback ? false : voiceProv.isHuman;
    const activeBadgeIcon = fallback ? '🔊' : voiceProv.badgeIcon;
    const activeBadgeLabel = fallback
      ? (fallback.voiceSource || (fallback.useRomanized ? 'Phonetic Guide (Browser TTS)' : 'Synthesized Voice (Browser TTS)'))
      : voiceProv.badgeLabel;
    const activeCreditText = fallback
      ? String(fallback.voiceLabel || '').trim()
      : voiceProv.creditText;
    const fallbackSpokenClean = fallback
      ? String(fallback.spokenText || '').replace(/^["“”'‘’\s]+|["“”'‘’\s]+$/g, '').trim()
      : '';
    const activeCleanSpokenText = fallback ? fallbackSpokenClean : voiceProv.cleanSpokenText;
    const activeClipScopeNote = fallback
      ? (fallbackSpokenClean ? `Spoken in audio: “${fallbackSpokenClean}”` : 'Spoken via local browser TTS')
      : voiceProv.clipScopeNote;

    const narrative = buildNarrativeSections(country, tier);
    const admin1Summary = getAdmin1Summary(country, this._admin1Data);
    const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];
    const activeLandmarkEntry = this._getActiveLandmarkForDiorama(country);
    const activeLandmark = activeLandmarkEntry?.landmark || buildFallbackLandmark(country);
    const activeChipIndex = this._activeLandmarkIndex >= 0 ? this._activeLandmarkIndex : 0;
    const dioramaMeta = this._getDioramaHeaderMeta(activeLandmark, country);

    const rawBorders = Array.isArray(country.borders) ? country.borders : [];
    const neighbors = rawBorders
      .map((code) => this._resolveNeighbor(code))
      .filter((n) => n && n.iso2 !== curIso2);

    const isIsland = neighbors.length === 0;
    const oceanHops = isIsland ? this._findRegionalOceanHops(country) : [];

    const neighborsHtml = !isIsland
      ? `
        <div class="neighbor-chips is-horizontal-strip">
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
          <div class="neighbor-chips is-horizontal-strip">
            ${oceanHops.map((n) => `
              <button type="button" class="neighbor-chip is-ocean-hop" data-neighbor-iso2="${this._escapeHtml(n.iso2)}">
                <span class="neighbor-flag">${getFlagMarkup(this.flagsMap, n.iso2, n.name)}</span>
                <span class="neighbor-name">${this._escapeHtml(n.name)}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
      `;

    // 1. Horizontal Swipeable Landmark Strip (with fixed lm.kind & lm.state + 3D model badge)
    const landmarksStripHtml = landmarks.length > 0
      ? `
        <div class="landmarks-chip-strip is-horizontal-strip" role="list" aria-label="Interactive 3D landmarks">
          ${landmarks.map((lm, idx) => {
            const icon = lm.icon || getLandmarkCategoryIcon(lm.kind || lm.category || lm.type);
            const active = idx === activeChipIndex ? 'is-active' : '';
            const stateSub = lm.state || lm.region || '';
            const subText = tier === 'explorer' && (lm.tagline || lm.explorerFact)
              ? shortCardSnippet(stateSub || lm.tagline || lm.explorerFact, 28)
              : shortCardSnippet(stateSub || lm.kind || '', 26);
            const lmModel = safeGetLandmarkModelInfo(lm, country);
            return `
              <button type="button" class="landmark-chip ${active}" data-landmark-index="${idx}" title="Inspect ${this._escapeHtml(lm.name || 'landmark')} in 3D and fly on globe">
                <span class="landmark-chip-icon" aria-hidden="true">${icon}</span>
                <span class="landmark-chip-text">
                  <span class="landmark-chip-name">${this._escapeHtml(lm.name || `Sight ${idx + 1}`)}</span>
                  ${subText && subText !== '—' ? `<span class="landmark-chip-teaser">${this._escapeHtml(subText)}</span>` : ''}
                </span>
                <span class="landmark-3d-badge ${lmModel.isBespoke ? 'is-bespoke' : ''}" title="${lmModel.isBespoke ? 'Bespoke sculpted 3D monument' : '3D miniature model'}">${lmModel.isBespoke ? '★ 3D' : '3D'}</span>
              </button>
            `;
          }).join('')}
        </div>
      `
      : (w.landmark
        ? `<div class="landmark-fallback-note">🏛 ${this._escapeHtml(shortCardSnippet(extractText(w.landmark), 72))}</div>`
        : '');

    const adminPreviewNames = admin1Summary.states.slice(0, 6).map((s) => s.name).filter(Boolean);
    const adminPreviewMore = admin1Summary.count > adminPreviewNames.length ? ` +${admin1Summary.count - adminPreviewNames.length} more` : '';
    const isMapMode = this._dioramaMode === 'map';
    const miniMapSvg = buildCountrySilhouetteMiniMapSvg(country, geoEntry, {
      activeLandmarkIndex: this._activeLandmarkIndex
    });

    // 2. Visual Quick-Photo Triptych (3 real rounded visual tiles)
    const wonderPhotos = country.media?.wonderPhotos && typeof country.media.wonderPhotos === 'object'
      ? country.media.wonderPhotos
      : null;
    const wildlifePhoto = wonderPhotos?.wildlife?.file ? wonderPhotos.wildlife : null;
    const cuisinePhoto = wonderPhotos?.cuisine?.file ? wonderPhotos.cuisine : null;

    const triptychTile1Src = heroSrc;
    const triptychTile1Tag = country.media?.isRepresentativeLandscape ? 'Landscape' : 'Landmark';
    const triptychTile1Title = shortCardSnippet(heroTitle, 24);

    const triptychTile2Src = wildlifePhoto ? wildlifePhoto.file : biomeMeta.photo;
    const triptychTile2Tag = wildlifePhoto ? 'Wildlife' : 'Habitat';
    const triptychTile2Title = wildlifePhoto
      ? shortCardSnippet(wildlifePhoto.title || w.animal || 'Native Wildlife', 24)
      : shortCardSnippet(biomeMeta.label, 24);
    const triptychTile2Target = wildlifePhoto ? 'media:wildlife' : 'wonders';

    const triptychTile3Src = cuisinePhoto ? cuisinePhoto.file : postcardUrl;
    const triptychTile3Tag = cuisinePhoto ? 'Cuisine' : 'Postcard';
    const triptychTile3Title = cuisinePhoto
      ? shortCardSnippet(cuisinePhoto.title || w.dish || 'Local Cuisine', 24)
      : `${country.name} Map`;
    const triptychTile3Target = cuisinePhoto ? 'media:cuisine' : 'media:postcard';

    // 3. Compact 2x2 Visual Bento Infographics
    const popPct = computePopulationLogPct(country.population);
    const areaPct = computeAreaLogPct(country.area);
    const densityStr = fmtDensity(country.population, country.area);
    const flagSwatches = extractFlagPalette(this.flagsMap, country.iso2);
    const langs = Array.isArray(country.languages)
      ? country.languages.map((l) => (typeof l === 'string' ? l : l?.name)).filter(Boolean)
      : [];
    const officialLang = country.officialLanguage || langs[0] || greeting.language || '—';

    let bentoTile4Html = '';
    if (tier === 'explorer') {
      bentoTile4Html = `
        <div class="bento-tile is-hook-tile">
          <span class="bento-label">EXPLORER SPOTLIGHT</span>
          <div class="bento-explorer-pair">
            <div class="bento-mini-row"><span aria-hidden="true">🐾</span><span>${this._escapeHtml(shortCardSnippet(w.animal || country.nationalAnimal || biomeMeta.label, 24))}</span></div>
            <div class="bento-mini-row"><span aria-hidden="true">🍲</span><span>${this._escapeHtml(shortCardSnippet(w.dish || country.cuisine || `${country.name} Flavors`, 24))}</span></div>
          </div>
          <span class="bento-sub-chip is-coral">Tap Wonders for more ↗</span>
        </div>
      `;
    } else if (tier === 'scholar') {
      const centroidShort = fmtCoordPair(country.lat, country.lon ?? country.lng, 2);
      bentoTile4Html = `
        <div class="bento-tile is-hook-tile">
          <span class="bento-label">CARTOGRAPHIC INDEX</span>
          <div class="bento-big-stat is-compact-mono">${this._escapeHtml(country.iso2 || '—')} / ${this._escapeHtml(country.iso3 || '—')}</div>
          <div class="bento-coord-line is-mono">${this._escapeHtml(centroidShort)}</div>
          <span class="bento-sub-chip is-gold" data-role="scholar-admin1-value">${this._escapeHtml(admin1Summary.count > 0 ? admin1Summary.label : (country.admin1Count ? `${country.admin1Count} Subdivisions` : 'Unitary / City-State'))}</span>
        </div>
      `;
    } else {
      bentoTile4Html = `
        <div class="bento-tile is-hook-tile">
          <span class="bento-label">CURRENCY &amp; TIME</span>
          <div class="bento-big-stat is-compact">${this._escapeHtml(shortCardSnippet(formatCurrency(country.currency || country.currencies), 22))}</div>
          <div class="bento-time-line" data-role="stat-local-time">${clock.shortStr} ${clock.utcLabel}</div>
          <span class="bento-sub-chip">${this._escapeHtml(getCapitalName(country))}</span>
        </div>
      `;
    }

    // 4. Collapsible Deep Story & Scholar Monograph Accordion
    let monographSummaryTitle = 'Deep Story & Atlas Field Notes';
    let monographBadgeText = narrative.editionLabel;
    let monographBadgeCls = `tier-${this._escapeHtml(tier)}`;
    let monographBodyHtml = '';

    if (tier === 'explorer') {
      monographSummaryTitle = 'Fun Fact & Flag Story';
      const funFact = extractText(w.explorerFact || country?.didYouKnow || country?.funFact)
        || `Welcome to ${country.name}! Its capital city is ${getCapitalName(country)}, and its skies, wildlife, and music are waiting to be explored!`;
      const flagStory = extractText(w.flagStory || country?.flagStory)
        || `Every stripe, star, and color on ${country.name}'s flag celebrates its people, nature, and history!`;
      monographBodyHtml = `
        <div class="explorer-highlight-box is-funfact monograph-sub-box">
          <div class="card-header-row">
            <span class="card-eyebrow">💡 DID YOU KNOW?</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(funFact)}</p>
        </div>
        <div class="explorer-highlight-box is-flagstory monograph-sub-box">
          <div class="card-header-row">
            <span class="card-eyebrow">⚑ FLAG STORY</span>
            <span class="explorer-mini-flag">${getFlagMarkup(this.flagsMap, country.iso2, country.name)}</span>
          </div>
          <p class="explorer-story-text">${this._escapeHtml(flagStory)}</p>
        </div>
      `;
    } else if (tier === 'scholar') {
      monographSummaryTitle = 'Cartographic & Scholar Monograph';
      monographBadgeText = `Scholar · ${country.iso2 || '—'}/${country.iso3 || '—'}`;
      const indigenousLang = country.indigenousLanguage
        || (Array.isArray(country.indigenousLanguages) ? country.indigenousLanguages.join(', ') : '')
        || (langs.length > 1 ? langs.slice(1).join(', ') : `${greeting.family} regional dialects`);
      const centroidCoords = fmtCoordPair(country.lat, country.lon ?? country.lng, 3);
      const capitalCoords = fmtCoordPair(country.capitalLat ?? country.lat, country.capitalLon ?? country.lon ?? country.lng, 3);
      const unescoCitation = extractText(w.unesco || country.unesco || country.scholar?.unesco) || 'Listed sites under UNESCO World Heritage Convention';

      monographBodyHtml = `
        <div class="scholar-monograph-card monograph-scholar-wrap">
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
            <span class="scholar-note-tag">${curIso2 === 'TW' ? 'Potential World Heritage Sites' : 'UNESCO World Heritage Citation'}</span>
            <p>${this._escapeHtml(unescoCitation)}</p>
          </div>
        </div>
        <div class="monograph-narrative-block">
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
        </div>
      `;
    } else {
      monographBodyHtml = `
        <div class="monograph-narrative-block">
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
        </div>
      `;
    }

    panel.innerHTML = `
      <button type="button" class="dossier-living-world-cta" data-action="open-living-world" title="Open Full Illustrated Storybook Spread &amp; 3D Country Island">
        <span class="dossier-lw-cta-title"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>Living Storybook Spread</span>
        <span class="dossier-living-world-cta-sub">Explore Map &amp; 3D Island ⤢</span>
      </button>

      <!-- 1. Interactive 3D Miniature Showcase Card (3 Clean Non-Overlapping Stacked Zones) -->
      <article class="dossier-card diorama-showcase-card">
        <div class="diorama-card-head">
          <div class="diorama-head-left">
            <span class="card-eyebrow">${tier === 'explorer' ? '3D WONDER MINIATURE' : '3D LANDMARK SHOWCASE'}</span>
            <span class="family-pill is-gold" data-role="admin1-count-badge" ${admin1Summary.count > 0 ? '' : 'hidden'}>${this._escapeHtml(admin1Summary.label)}</span>
          </div>
          <div class="diorama-mode-toggle" role="group" aria-label="Visual display mode">
            <button
              type="button"
              class="diorama-mode-btn ${!isMapMode ? 'is-active' : ''}"
              data-diorama-mode="3d"
              aria-pressed="${!isMapMode ? 'true' : 'false'}"
            >3D Model</button>
            <button
              type="button"
              class="diorama-mode-btn ${isMapMode ? 'is-active' : ''}"
              data-diorama-mode="map"
              aria-pressed="${isMapMode ? 'true' : 'false'}"
            >Map</button>
          </div>
        </div>

        <div class="diorama-model-pill" aria-live="polite" style="min-height:24px;">
          <span class="diorama-model-badge ${dioramaMeta.isMap ? 'is-map' : (dioramaMeta.isBespoke ? 'is-bespoke' : '')}" data-role="diorama-model-badge" style="display:inline-flex;align-items:center;height:22px;line-height:1;box-sizing:border-box;">${this._escapeHtml(dioramaMeta.badgeText)}</span>
          <span class="diorama-model-name" data-role="diorama-model-name" style="line-height:22px;">${this._escapeHtml(dioramaMeta.titleText)}</span>
        </div>

        <div class="diorama-stage-frame">
          <div class="diorama-canvas-host" data-role="diorama-host"${isMapMode ? ' hidden' : ''}></div>
          ${this.globe && landmarks.length ? `<button type="button" class="diorama-explore" data-action="explore-landmark" aria-haspopup="dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>
            Explore 3D</button>` : ''}
          <div class="diorama-map-view" data-role="diorama-map"${isMapMode ? '' : ' hidden'}>
            ${miniMapSvg}
          </div>
        </div>

        <div class="diorama-stage-footer">
          <span class="diorama-drag-hint" data-role="diorama-drag-hint">${this._escapeHtml(dioramaMeta.hintText)}</span>
          <button type="button" class="diorama-fly-btn" data-action="fly-active-landmark" title="Fly 3D globe directly to this landmark">
            <span>Fly to Globe</span><span aria-hidden="true">↗</span>
          </button>
        </div>

        ${landmarksStripHtml}

        <div class="admin1-states-preview" data-role="admin1-states-preview" ${adminPreviewNames.length ? '' : 'hidden'}>
          ${adminPreviewNames.length ? this._escapeHtml(`${adminPreviewNames.join(' · ')}${adminPreviewMore}`) : ''}
        </div>
      </article>

      <!-- 2. Visual Quick-Photo Triptych -->
      <div class="visual-photo-triptych" aria-label="Quick visual showcase">
        <button type="button" class="photo-triptych-tile" data-triptych-target="media:hero" aria-label="Open ${this._escapeHtml(triptychTile1Tag)} photograph: ${this._escapeHtml(triptychTile1Title)}">
          <img class="triptych-img" data-safe-img="1" src="${this._escapeHtml(triptychTile1Src)}" alt="${this._escapeHtml(triptychTile1Title)}" decoding="async" draggable="false" />
          <span class="triptych-scrim" aria-hidden="true"></span>
          <span class="triptych-tag">${this._escapeHtml(triptychTile1Tag)}</span>
          <span class="triptych-title">${this._escapeHtml(triptychTile1Title)}</span>
        </button>
        <button type="button" class="photo-triptych-tile" data-triptych-target="${this._escapeHtml(triptychTile2Target)}" aria-label="Explore ${this._escapeHtml(triptychTile2Tag)}: ${this._escapeHtml(triptychTile2Title)}">
          <img class="triptych-img" data-safe-img="1" src="${this._escapeHtml(triptychTile2Src)}" alt="${this._escapeHtml(triptychTile2Title)}" decoding="async" draggable="false" />
          <span class="triptych-scrim" aria-hidden="true"></span>
          <span class="triptych-tag is-teal">${this._escapeHtml(triptychTile2Tag)}</span>
          <span class="triptych-title">${this._escapeHtml(triptychTile2Title)}</span>
        </button>
        <button type="button" class="photo-triptych-tile" data-triptych-target="${this._escapeHtml(triptychTile3Target)}" aria-label="Explore ${this._escapeHtml(triptychTile3Tag)}: ${this._escapeHtml(triptychTile3Title)}">
          <img class="triptych-img" data-safe-img="1" src="${this._escapeHtml(triptychTile3Src)}" alt="${this._escapeHtml(triptychTile3Title)}" decoding="async" draggable="false" />
          <span class="triptych-scrim" aria-hidden="true"></span>
          <span class="triptych-tag is-coral">${this._escapeHtml(triptychTile3Tag)}</span>
          <span class="triptych-title">${this._escapeHtml(triptychTile3Title)}</span>
        </button>
      </div>

      <!-- 3. Compact 2x2 Visual Bento Infographics -->
      <div class="visual-bento-grid" aria-label="Key visual infographics">
        <div class="bento-tile">
          <span class="bento-label">POPULATION SCALE</span>
          <div class="bento-big-stat">${this._escapeHtml(fmtPopulation(country.population))}</div>
          <div class="bento-meter-track" aria-hidden="true">
            <div class="bento-meter-fill is-gold" style="width:${popPct}%"></div>
          </div>
          <span class="bento-sub-chip">${this._escapeHtml(densityStr)}</span>
        </div>

        <div class="bento-tile">
          <span class="bento-label">AREA &amp; BIOME</span>
          <div class="bento-big-stat">${this._escapeHtml(fmtArea(country.area))}</div>
          <div class="bento-meter-track" aria-hidden="true">
            <div class="bento-meter-fill is-teal" style="width:${areaPct}%"></div>
          </div>
          <span class="bento-biome-pill" style="--biome-accent:${this._escapeHtml(biomeMeta.accent)}">${this._escapeHtml(shortCardSnippet(biomeMeta.label, 22))}</span>
        </div>

        <div class="bento-tile">
          <span class="bento-label">FLAG PALETTE &amp; TONGUE</span>
          <div class="flag-swatches-row" aria-label="Flag color palette">
            ${flagSwatches.map((sw) => `
              <span class="flag-swatch-dot" style="background:${this._escapeHtml(sw.hex)}" title="${this._escapeHtml(`${sw.name} (${sw.hex})`)}"></span>
            `).join('')}
          </div>
          <div class="bento-lang-name">${this._escapeHtml(shortCardSnippet(officialLang, 22))}</div>
          <span class="bento-sub-chip is-teal">${this._escapeHtml(shortCardSnippet(greeting.family, 22))}</span>
        </div>

        ${bentoTile4Html}
      </div>

      <!-- 4. Spoken Greeting Audio Card (Compact, RTL-Safe, Honest Voice Provenance) -->
      <article class="dossier-card greeting-card">
        <div class="card-header-row">
          <span class="card-eyebrow">SPOKEN GREETING · ${this._escapeHtml(greeting.language.toUpperCase())}</span>
          <span class="family-pill">${this._escapeHtml(greeting.family)}</span>
        </div>
        <div class="greeting-provenance-row" data-role="voice-provenance-row">
          <span class="audio-provenance-pill ${activeIsHuman ? 'is-human' : 'is-synthesized'}${fallback ? ' is-fallback-tts' : ''}" data-role="voice-source-badge">
            <span data-role="voice-source-icon" aria-hidden="true">${activeBadgeIcon}</span>
            <span data-role="voice-source-label">${this._escapeHtml(activeBadgeLabel)}</span>
          </span>
          <span class="audio-provenance-credit" data-role="voice-provenance-credit"${activeCreditText ? '' : ' hidden'}${!fallback && voiceProv.license ? ` title="${this._escapeHtml(voiceProv.license)}"` : ''}>${activeCreditText ? this._escapeHtml(activeCreditText) : ''}</span>
          <span class="audio-provenance-scope ${activeIsHuman ? 'is-human' : 'is-synthesized'}" data-role="voice-provenance-scope" dir="auto"${activeClipScopeNote ? '' : ' hidden'}>${activeClipScopeNote ? (activeCleanSpokenText ? `Spoken in audio: “<bdi dir="auto">${this._escapeHtml(activeCleanSpokenText)}</bdi>”` : this._escapeHtml(activeClipScopeNote)) : ''}</span>
        </div>
        <div class="greeting-native${isRtl ? ' is-rtl' : ''}" dir="${isRtl ? 'rtl' : 'ltr'}" data-role="greeting-karaoke">${karaokeHtml}</div>
        ${showDisplayRomanized ? `<div class="greeting-romanized">${this._escapeHtml(displayRomanized)}</div>` : ''}
        ${showDisplayEnglish ? `<div class="greeting-english">“${this._escapeHtml(displayEnglish)}”</div>` : ''}
        ${voiceProv.spokenLanguageNote ? `<div class="greeting-spoken-lang-note" data-role="greeting-spoken-language-note">ⓘ ${this._escapeHtml(voiceProv.spokenLanguageNote)}</div>` : ''}

        <div class="speech-wave atlas-viz-wrap is-speech-viz" data-role="speech-wave" aria-hidden="true">
          <canvas class="atlas-viz-canvas atlas-viz-bars" data-role="greeting-visualizer" width="320" height="32" aria-label="Live spoken greeting audio spectrum"></canvas>
        </div>

        <div class="greeting-controls">
          <button type="button" class="card-pill-btn is-primary" data-action="hear-language-card">
            <span>🔊</span><span>Hear Native</span>
          </button>
          <button type="button" class="card-pill-btn" data-action="hear-language-slow">
            <span>🐢</span><span>Slow</span>
          </button>
        </div>
      </article>

      <!-- 5. Neighbor Flag Quick-Hop Strip -->
      <article class="dossier-card neighbors-card">
        <div class="card-header-row">
          <span class="card-eyebrow">HOP ACROSS BORDERS</span>
          <span class="card-count-badge">${isIsland ? 'Island' : `${neighbors.length} border${neighbors.length === 1 ? '' : 's'}`}</span>
        </div>
        ${neighborsHtml}
      </article>

      <!-- 6. Collapsible Deep Story & Scholar Monograph Accordion -->
      <details class="dossier-monograph-accordion" ${tier === 'scholar' ? 'open' : ''}>
        <summary class="monograph-accordion-summary">
          <span class="monograph-summary-left">
            <span class="monograph-summary-title">${this._escapeHtml(monographSummaryTitle)}</span>
            <span class="tier-badge ${monographBadgeCls}">${this._escapeHtml(monographBadgeText)}</span>
          </span>
          <span class="monograph-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="monograph-accordion-body">
          ${monographBodyHtml}
        </div>
      </details>
    `;

    this._disposeGreetingVisualizer();
    const greetingCanvas = panel.querySelector('[data-role="greeting-visualizer"]');
    if (greetingCanvas) {
      this._greetingVisualizer = new AudioVisualizer();
      this._greetingVisualizer.mount(greetingCanvas, {
        style: 'bars',
        channel: 'speech',
        audioEngine: this.ethnoAudio,
        speechEngine: this.speechEngine
      });
      if (this._speechActive && this._activeTab === 'overview') {
        this._greetingVisualizer.setActive(true, fallback ? 'browser-tts' : 'speech');
      }
    }

    // Living Storybook World full-spread gateway
    panel.querySelector('[data-action="open-living-world"]')?.addEventListener('click', () => {
      this._playMicroTick();
      this.onOpenLivingWorld?.(country);
    });

    // 3D Model | Map mode switcher
    panel.querySelectorAll('[data-diorama-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.dioramaMode;
        if (nextMode && nextMode !== this._dioramaMode) {
          this._playMicroTick();
          this._setDioramaMode(nextMode);
        }
      });
    });

    panel.querySelector('[data-action="explore-landmark"]')?.addEventListener('click', () => {
      this._playMicroTick();
      this.openExplorer();
    });

    // Fly to Globe ↗ CTA (triggers globe fly + Landmark Spotlight + diorama bounce)
    panel.querySelector('[data-action="fly-active-landmark"]')?.addEventListener('click', () => {
      this._playMicroTick();
      const target = this._getActiveLandmarkForDiorama(country);
      try {
        safeGetSharedDiorama()?.triggerBounce?.();
      } catch {}
      if (target?.landmark) {
        const idx = target.index >= 0 ? target.index : 0;
        if (landmarks[idx]) {
          this.setActiveLandmark(idx);
          this.onSelectLandmark?.(landmarks[idx], idx);
        } else {
          this.onSelectLandmark?.(target.landmark, 0);
        }
      }
    });

    // Quick-Photo Triptych click navigation
    panel.querySelectorAll('[data-triptych-target]').forEach((tile) => {
      tile.addEventListener('click', () => {
        this._playMicroTick();
        const target = String(tile.dataset.triptychTarget || '');
        if (target === 'wonders') {
          this.setActiveTab('wonders');
          return;
        }
        if (target.startsWith('media:')) {
          const slideId = target.slice('media:'.length);
          this.setActiveTab('media');
          this.mediaTheater.selectSlideByIdOrIndex(slideId, { openLightbox: false });
        }
      });
    });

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
        <article class="dossier-card recording-card ${track.tierClass} ${this._melodyPlaying ? 'is-playing' : ''}" data-role="recording-card" data-authenticity="${this._escapeHtml(track.authenticity)}">
          <div class="card-header-row">
            <span class="card-eyebrow" data-role="recording-eyebrow">${this._escapeHtml(this._melodyPlaying ? track.eyebrowPlaying : track.eyebrowIdle)}</span>
            <span class="audio-provenance-pill ${track.tierClass}" data-role="music-provenance-badge" data-authenticity="${this._escapeHtml(track.authenticity)}">${track.badgeIcon} ${this._escapeHtml(track.badgeLabel)}</span>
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

    const motifPreview = this._getMotifForCurrentCountry();
    const motifStepsCount = motifPreview?.steps?.length || 7;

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
              <button type="button" class="instrument-card ${inst.id === activeInst?.id ? 'is-selected' : ''}" data-instrument-id="${this._escapeHtml(inst.id)}" style="min-width:0;">
                <div class="instrument-card-top" style="flex-wrap:wrap;min-width:0;">
                  <span class="instrument-name">${this._escapeHtml(inst.name)}</span>
                  <span class="instrument-family instrument-family-pill" style="white-space:normal;max-width:100%;min-width:0;overflow-wrap:break-word;line-height:1.25;text-align:left;">${this._escapeHtml(familyDisplay)}</span>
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

        <div class="audio-viz-wrap atlas-viz-wrap is-harmonic-viz">
          <canvas class="audio-viz atlas-viz-canvas atlas-viz-harmonic" data-role="music-visualizer" width="360" height="64" aria-label="Live harmonic audio spectrum visualizer"></canvas>
        </div>

        <div class="studio-transport">
          <button type="button" class="studio-melody-btn ${this._melodyPlaying ? 'is-playing' : ''}" data-action="studio-play-melody">
            <span class="transport-icon">${this._melodyPlaying ? '⏹' : '▶'}</span>
            <span data-role="studio-melody-label">${this._escapeHtml(studioPlayLabel)}</span>
          </button>
        </div>

        <!-- Guided Motif ("Play the Melody") Call-and-Response Toolbar -->
        <div class="motif-studio-box" data-role="motif-box" data-motif-mode="idle">
          <div class="motif-toolbar">
            <div class="motif-title-group">
              <span class="motif-eyebrow">🎵 PLAY THE MELODY</span>
              <span class="motif-subtitle" data-role="motif-subtitle">${this._escapeHtml(scaleInfo.name)} · ${motifStepsCount}-note motif</span>
            </div>
            <div class="motif-actions">
              <button
                type="button"
                class="motif-btn is-demo"
                data-action="motif-demo"
                aria-pressed="false"
                title="Listen to the regional melody with lit pads"
              >
                <span class="motif-btn-icon" data-role="motif-demo-icon" aria-hidden="true">▶</span>
                <span data-role="motif-demo-label">Demo Motif</span>
              </button>
              <button
                type="button"
                class="motif-btn is-practice"
                data-action="motif-practice"
                aria-pressed="false"
                title="Practice playing the regional melody step-by-step"
              >
                <span class="motif-btn-icon" aria-hidden="true">✦</span>
                <span data-role="motif-practice-label">Try It Yourself</span>
              </button>
            </div>
          </div>
          <div class="motif-progress-row" data-role="motif-progress" hidden>
            <div class="motif-pips" data-role="motif-pips" aria-label="Melody step progress"></div>
            <div class="motif-cue" data-role="motif-cue" aria-live="polite"></div>
          </div>
          <div class="motif-mastered-banner" data-role="motif-mastered-banner" hidden role="status" aria-live="polite">
            <span class="motif-mastered-text" data-role="motif-mastered-text"></span>
            <button type="button" class="motif-replay-btn" data-action="motif-play-again">Play Again</button>
          </div>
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

    this._disposeMusicVisualizer();
    const musicCanvas = panel.querySelector('[data-role="music-visualizer"]');
    if (musicCanvas) {
      this._musicVisualizer = new AudioVisualizer();
      this._musicVisualizer.mount(musicCanvas, {
        style: 'harmonic',
        channel: 'music',
        audioEngine: this.ethnoAudio,
        speechEngine: this.speechEngine
      });
      if (this._melodyPlaying && this._activeTab === 'music') {
        this._musicVisualizer.setActive(true, 'music');
      }
    }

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
        this._resetMotifState(true);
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

    // Guided Motif toolbar controls
    panel.querySelector('[data-action="motif-demo"]')?.addEventListener('click', () => {
      this._toggleMotifDemo();
    });
    panel.querySelector('[data-action="motif-practice"]')?.addEventListener('click', () => {
      this._toggleMotifPractice();
    });
    panel.querySelector('[data-action="motif-play-again"]')?.addEventListener('click', () => {
      this._startMotifPractice();
    });

    // 8 Scale Pads — zero-latency multi-touch Pointer Events + keyboard fallback
    panel.querySelectorAll('.scale-pad-btn').forEach((btn) => {
      const idx = Number(btn.dataset.padIndex || 0);
      btn.style.touchAction = 'manipulation';
      btn.style.userSelect = 'none';
      btn.style.webkitUserSelect = 'none';

      let lastPointerDownTs = -Infinity;
      const activePointers = new Set();

      const clearPressed = () => {
        if (btn._pressTimer) {
          clearTimeout(btn._pressTimer);
          btn._pressTimer = null;
        }
        btn.classList.remove('is-pressed');
      };

      const releasePointer = (e) => {
        if (e?.pointerId != null) {
          activePointers.delete(e.pointerId);
        } else {
          activePointers.clear();
        }
        if (activePointers.size === 0) {
          clearPressed();
        }
      };

      btn.addEventListener('pointerdown', (e) => {
        // Accept primary mouse button OR any touch/pen pointer (supports simultaneous multi-finger chords!)
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        lastPointerDownTs = performance.now();
        if (e.pointerId != null) activePointers.add(e.pointerId);

        if (btn._pressTimer) {
          clearTimeout(btn._pressTimer);
          btn._pressTimer = null;
        }
        btn.classList.add('is-pressed');
        btn._pressTimer = setTimeout(() => {
          btn._pressTimer = null;
          activePointers.clear();
          btn.classList.remove('is-pressed');
        }, 220);

        this._playPad(idx, btn, { skipFlash: true });
      });

      btn.addEventListener('pointerup', releasePointer);
      btn.addEventListener('pointercancel', releasePointer);
      btn.addEventListener('pointerleave', releasePointer);

      btn.addEventListener('click', (e) => {
        const sincePointerDown = performance.now() - lastPointerDownTs;
        const isPointerClick = e.detail > 0 || (typeof e.pointerType === 'string' && e.pointerType !== '');
        if (sincePointerDown < 500 && isPointerClick) {
          return;
        }
        this._playPad(idx, btn);
      });
    });

    if (this._activeTab === 'music' && this._melodyPlaying) {
      this._startProgressLoop();
    }
  }

  _renderWondersPanel(panel, country, greeting, visualCtx = {}) {
    if (!panel) return;
    const tier = this._depthTier;
    const w = country?.wonder || country?.wonders || {};
    const curIso2 = String(country?.iso2 || '').toUpperCase();
    const biomeMeta = visualCtx.biomeMeta ?? getBiomeVisualMeta(country);
    const postcardUrl = visualCtx.postcardUrl ?? this._currentPostcardUrl ?? '';
    const heroSrc = visualCtx.heroSrc || country.media?.photoFile || biomeMeta.photo || postcardUrl;

    const wonderPhotos = country.media?.wonderPhotos && typeof country.media.wonderPhotos === 'object'
      ? country.media.wonderPhotos
      : null;
    const wildlifePhoto = wonderPhotos?.wildlife?.file ? wonderPhotos.wildlife : null;
    const cuisinePhoto = wonderPhotos?.cuisine?.file ? wonderPhotos.cuisine : null;

    const wildlifeText = extractText(w.animal || w.wildlife || country?.wildlife || country?.nationalAnimal || country?.animal)
      || `Native fauna adapted to ${formatBiomeLabel(country).toLowerCase()} habitats.`;
    const cuisineText = extractText(w.dish || w.cuisine || country?.cuisine || country?.dish || country?.food)
      || `Beloved regional culinary traditions of ${country?.name || 'the nation'}.`;
    const landmarkText = extractText(w.landmark || country?.landmark || country?.media?.photoTitle)
      || `Historic architecture and natural landscapes of ${country?.name || 'the nation'}.`;
    const festivalText = extractText(w.festival || country?.festival || country?.celebration)
      || `Seasonal music, dance, and community celebrations across ${country?.subregion || 'the region'}.`;
    const contributionText = extractText(w.contribution || country?.contribution || country?.invention || country?.culturalContribution)
      || `Enduring contributions to art, craftsmanship, storytelling, and world heritage.`;
    const unescoText = extractText(w.unesco || country?.unesco)
      || `Celebrated sites of universal cultural and natural value in ${country?.name || 'the nation'}.`;
    const flagStoryText = extractText(w.flagStory || country?.flagStory)
      || `Colors and emblems representing the history, land, and aspirations of ${country?.name || 'the nation'}.`;
    const didYouKnowText = extractText(w.explorerFact || w.didYouKnow || country?.didYouKnow || country?.funFact)
      || `${country?.name || 'This nation'} spans ${fmtArea(country?.area)} in ${country?.subregion || country?.continent || 'its region'}.`;

    const wildlifeTitle = shortCardSnippet(wildlifePhoto?.title || wildlifeText, 34);
    const cuisineTitle = shortCardSnippet(cuisinePhoto?.title || cuisineText, 34);
    const flavorChips = splitFlavorChips(cuisineText, 3);
    const flagSvg = getFlagMarkup(this.flagsMap, country.iso2, country.name);
    const flagSwatches = extractFlagPalette(this.flagsMap, country.iso2);

    const wildlifeCredit = wildlifePhoto
      ? (wildlifePhoto.credit || [wildlifePhoto.artist, wildlifePhoto.license].filter(Boolean).join(' · '))
      : '';
    const cuisineCredit = cuisinePhoto
      ? (cuisinePhoto.credit || [cuisinePhoto.artist, cuisinePhoto.license].filter(Boolean).join(' · '))
      : '';

    const heritageBadgeLabel = curIso2 === 'TW' ? 'Potential Heritage' : 'UNESCO Heritage';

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
      <div class="wonders-visual-grid tier-${this._escapeHtml(tier)}">
        <!-- 1. Native Wildlife Visual Feature Card -->
        <article class="wonder-visual-card is-wildlife">
          <div class="wonder-visual-media">
            <img
              class="wonder-media-img"
              data-safe-img="1"
              src="${this._escapeHtml(wildlifePhoto ? wildlifePhoto.file : biomeMeta.photo)}"
              alt="${this._escapeHtml(wildlifePhoto?.title || wildlifeTitle)}"
              decoding="async"
              draggable="false"
            />
            <div class="wonder-media-scrim" aria-hidden="true"></div>
            <span class="wonder-media-pill is-teal">🐾 ${tier === 'explorer' ? 'AMAZING ANIMAL' : 'NATIVE WILDLIFE'}</span>
            ${wildlifePhoto
              ? (wildlifeCredit ? `<span class="wonder-media-credit" title="${this._escapeHtml(wildlifeCredit)}">${this._escapeHtml(shortCardSnippet(wildlifeCredit, 26))}</span>` : '')
              : `<span class="wonder-media-credit">Habitat · ${this._escapeHtml(shortCardSnippet(biomeMeta.label, 18))}</span>`}
          </div>
          <div class="wonder-visual-body">
            <h3 class="wonder-visual-title">${this._escapeHtml(wildlifeTitle)}</h3>
            <p class="wonder-value">${this._escapeHtml(wildlifeText)}</p>
          </div>
        </article>

        <!-- 2. Signature Cuisine Visual Feature Card -->
        <article class="wonder-visual-card is-cuisine">
          ${cuisinePhoto
            ? `
              <div class="wonder-visual-media">
                <img
                  class="wonder-media-img"
                  data-safe-img="1"
                  src="${this._escapeHtml(cuisinePhoto.file)}"
                  alt="${this._escapeHtml(cuisinePhoto.title || cuisineTitle)}"
                  decoding="async"
                  draggable="false"
                />
                <div class="wonder-media-scrim" aria-hidden="true"></div>
                <span class="wonder-media-pill is-gold">🍲 ${tier === 'explorer' ? 'YUMMY DISH' : 'SIGNATURE CUISINE'}</span>
                ${cuisineCredit ? `<span class="wonder-media-credit" title="${this._escapeHtml(cuisineCredit)}">${this._escapeHtml(shortCardSnippet(cuisineCredit, 26))}</span>` : ''}
              </div>
            `
            : `
              <div class="wonder-visual-media is-culinary-art">
                <span class="wonder-culinary-medallion" aria-hidden="true">🍲</span>
                <span class="wonder-media-pill is-gold">🍲 ${tier === 'explorer' ? 'YUMMY DISH' : 'SIGNATURE CUISINE'}</span>
              </div>
            `}
          <div class="wonder-visual-body">
            <h3 class="wonder-visual-title">${this._escapeHtml(cuisineTitle)}</h3>
            ${flavorChips.length > 1 ? `
              <div class="wonder-flavor-chips">
                ${flavorChips.map((chip) => `<span class="wonder-flavor-chip">${this._escapeHtml(chip)}</span>`).join('')}
              </div>
            ` : `<p class="wonder-value">${this._escapeHtml(cuisineText)}</p>`}
          </div>
        </article>

        <!-- 3. Iconic Landmark & Heritage Feature Card -->
        <article class="wonder-visual-card is-heritage is-span-2">
          <div class="wonder-visual-media is-wide">
            <img
              class="wonder-media-img"
              data-safe-img="1"
              src="${this._escapeHtml(heroSrc)}"
              alt="${this._escapeHtml(country.media?.photoTitle || country.name)}"
              decoding="async"
              draggable="false"
            />
            <div class="wonder-media-scrim" aria-hidden="true"></div>
            <span class="wonder-media-pill is-gold">🏛 ICONIC LANDMARK</span>
            ${tier !== 'explorer' ? `<span class="wonder-heritage-badge">🌐 ${this._escapeHtml(heritageBadgeLabel)}</span>` : ''}
          </div>
          <div class="wonder-visual-body">
            <h3 class="wonder-visual-title">${this._escapeHtml(shortCardSnippet(landmarkText, 56))}</h3>
            <p class="wonder-value">${this._escapeHtml(landmarkText)}</p>
            ${tier !== 'explorer' && unescoText && unescoText !== landmarkText ? `
              <div class="wonder-unesco-note">
                <span class="wonder-unesco-tag">${this._escapeHtml(heritageBadgeLabel)}:</span>
                <span>${this._escapeHtml(unescoText)}</span>
              </div>
            ` : ''}
          </div>
        </article>

        <!-- 4. Flag Anatomy Visual Card -->
        <article class="wonder-visual-card is-flag-anatomy is-span-2">
          <div class="flag-anatomy-top">
            <div class="flag-anatomy-crest" title="${this._escapeHtml(country.name)} Flag">
              ${flagSvg}
              <div class="dossier-flag-sheen" aria-hidden="true"></div>
            </div>
            <div class="flag-anatomy-info">
              <span class="card-eyebrow">⚑ FLAG ANATOMY &amp; SYMBOLISM</span>
              <div class="flag-anatomy-swatches">
                ${flagSwatches.map((sw) => `
                  <span class="flag-swatch-pill">
                    <i class="flag-swatch-dot-sm" style="background:${this._escapeHtml(sw.hex)}"></i>
                    <span>${this._escapeHtml(sw.name)}</span>
                  </span>
                `).join('')}
              </div>
            </div>
          </div>
          <p class="wonder-value">${this._escapeHtml(flagStoryText)}</p>
        </article>

        <!-- 5. Living Festival Visual Card -->
        <article class="wonder-card wonder-accent-card accent-coral">
          <div class="wonder-accent-head">
            <span class="wonder-medallion is-coral" aria-hidden="true">🎉</span>
            <span class="wonder-label">Living Festival</span>
          </div>
          <p class="wonder-value">${this._escapeHtml(festivalText)}</p>
        </article>

        ${tier !== 'explorer' ? `
          <!-- 6. Cultural Gift Visual Card -->
          <article class="wonder-card wonder-accent-card accent-teal">
            <div class="wonder-accent-head">
              <span class="wonder-medallion is-teal" aria-hidden="true">✦</span>
              <span class="wonder-label">Cultural Gift</span>
            </div>
            <p class="wonder-value">${this._escapeHtml(contributionText)}</p>
          </article>
        ` : ''}

        <!-- 7. Did You Know / Notable Distinction Card -->
        <article class="wonder-card wonder-accent-card accent-gold ${tier !== 'explorer' ? 'is-span-2' : ''}">
          <div class="wonder-accent-head">
            <span class="wonder-medallion is-gold" aria-hidden="true">💡</span>
            <span class="wonder-label">${tier === 'scholar' ? 'Notable Distinction' : 'Did You Know?'}</span>
          </div>
          <p class="wonder-value">${this._escapeHtml(didYouKnowText)}</p>
        </article>
      </div>

      ${tier === 'scholar' ? `
        <details class="dossier-monograph-accordion scholar-datasheet-accordion" open>
          <summary class="monograph-accordion-summary">
            <span class="monograph-summary-left">
              <span class="monograph-summary-title">Cartographic &amp; Demographic Datasheet</span>
              <span class="family-pill is-gold">ISO ${this._escapeHtml(country.iso2 || '—')} / ${this._escapeHtml(country.iso3 || '—')}</span>
            </span>
            <span class="monograph-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="monograph-accordion-body">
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
          </div>
        </details>
      ` : ''}
    `;
  }

  _notifyLayoutChange() {
    try {
      this.onExpandedChange?.(this._expanded);
    } catch {}
    try {
      this.onLayoutChange?.({
        open: this._open,
        expanded: this._expanded,
        dragging: this._isSheetDragging,
        offsets: this.getLayoutOffsets(),
        safeRect: this.getSafeViewportRect()
      });
    } catch {}
  }

  _setExpanded(nextExpanded, { notify = true } = {}) {
    const expanded = Boolean(nextExpanded);
    this._expanded = expanded;
    if (this.rootEl) {
      this.rootEl.classList.toggle('is-expanded', expanded);
      const handle = this.rootEl.querySelector('.dossier-sheet-handle');
      if (handle) {
        handle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      }
      const btn = this.rootEl.querySelector('[data-action="toggle-expand"]');
      if (btn) {
        btn.textContent = expanded ? '⌄' : '⌃';
        btn.setAttribute('aria-label', expanded ? 'Compact panel' : 'Expand panel');
        btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        btn.title = expanded ? 'Compact' : 'Expand';
      }
    }
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('dossier-expanded', this._open && expanded);
    }
    if (notify) {
      this._sheetSnapUntil = performance.now() + 340;
      if (this._sheetSnapTimer) clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = setTimeout(() => {
        this._sheetSnapTimer = null;
        this._sheetSnapUntil = 0;
        if (this._open && !this._isSheetDragging) {
          this._notifyLayoutChange();
        }
      }, 340);
      this._notifyLayoutChange();
    }
  }

  _cancelSheetDrag() {
    const drag = this._sheetDrag;
    this._sheetDrag = null;
    this._isSheetDragging = false;
    if (drag) {
      if (typeof window !== 'undefined') {
        window.removeEventListener('pointermove', drag.onMove);
        window.removeEventListener('pointerup', drag.onEnd);
        window.removeEventListener('pointercancel', drag.onEnd);
      }
      if (drag.captureEl) {
        drag.captureEl.removeEventListener('pointermove', drag.onMove);
        drag.captureEl.removeEventListener('pointerup', drag.onEnd);
        drag.captureEl.removeEventListener('pointercancel', drag.onEnd);
        try {
          if (drag.pointerId != null && drag.captureEl.hasPointerCapture?.(drag.pointerId)) {
            drag.captureEl.releasePointerCapture(drag.pointerId);
          }
        } catch {}
      }
    }
    if (this.rootEl) {
      this.rootEl.classList.remove('is-sheet-dragging');
      this.rootEl.style.height = '';
      this.rootEl.style.transition = '';
    }
  }

  _bindSheetDrag() {
    if (!this.rootEl) return;
    const handle = this.rootEl.querySelector('.dossier-sheet-handle');
    const header = this.rootEl.querySelector('.dossier-header');
    const heroBanner = header?.querySelector('.dossier-hero-banner');
    if (heroBanner) {
      heroBanner.style.touchAction = 'none';
    }

    const startDrag = (e, startedOnHandle) => {
      if (!this._open || !this.rootEl || !isBottomSheetViewport()) return;
      if (e.isPrimary === false) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      this._cancelSheetDrag();

      const vh = getViewportHeight();
      const rectH = this.rootEl.getBoundingClientRect?.().height || 0;
      const startHeight = rectH >= 80 && rectH <= vh * 0.92 ? rectH : this._getBottomSheetHeight(vh);
      const captureEl = startedOnHandle ? handle : header;
      const now = performance.now();

      const drag = {
        pointerId: e.pointerId,
        captureEl,
        startedOnHandle,
        startX: e.clientX,
        startY: e.clientY,
        startHeight,
        currentHeight: startHeight,
        lastY: e.clientY,
        lastTime: now,
        velocityY: 0,
        totalTravel: 0,
        engaged: false,
        lastMoveEvent: null,
        onMove: null,
        onEnd: null
      };

      const onMove = (moveEvt) => {
        if (this._sheetDrag !== drag || !this.rootEl) return;
        if (moveEvt === drag.lastMoveEvent) return;
        drag.lastMoveEvent = moveEvt;
        if (drag.pointerId != null && moveEvt.pointerId != null && moveEvt.pointerId !== drag.pointerId) return;

        const dx = moveEvt.clientX - drag.startX;
        const dy = moveEvt.clientY - drag.startY;
        drag.totalTravel = Math.max(drag.totalTravel, Math.hypot(dx, dy));

        if (!drag.engaged) {
          if (!drag.startedOnHandle && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
            this._cancelSheetDrag();
            return;
          }
          if (Math.abs(dy) <= 6) return;
          drag.engaged = true;
          this._isSheetDragging = true;
          this._sheetSnapUntil = 0;
          this.rootEl.classList.add('is-sheet-dragging');
          this.rootEl.style.transition = 'none';
        }

        const moveNow = performance.now();
        const stepDy = moveEvt.clientY - drag.lastY;
        const dt = moveNow - drag.lastTime;
        if (dt >= 4) {
          const instV = stepDy / dt;
          drag.velocityY = drag.velocityY * 0.35 + instV * 0.65;
          drag.lastY = moveEvt.clientY;
          drag.lastTime = moveNow;
        } else if (Math.abs(stepDy) > 0) {
          drag.velocityY = stepDy / 16;
          drag.lastY = moveEvt.clientY;
          drag.lastTime = moveNow;
        }

        const curVh = getViewportHeight();
        const getMaxSheetH = (vh) => {
          const defaultMax = Math.round(vh * 0.88);
          if (
            typeof document !== 'undefined' &&
            document.body?.classList?.contains('quest-active') &&
            !document.body.classList.contains('expedition-active') &&
            !document.body.classList.contains('tour-active')
          ) {
            const br = document.querySelector('#quest-banner-root .quest-banner')?.getBoundingClientRect();
            const bannerBottom = br && br.height > 0 ? Math.ceil(br.bottom) : 256;
            return Math.max(260, Math.min(defaultMax, vh - bannerBottom - 86));
          }
          return defaultMax;
        };
        const maxH = getMaxSheetH(curVh);
        const clampedH = Math.max(110, Math.min(maxH, Math.round(drag.startHeight - dy)));
        drag.currentHeight = clampedH;
        this.rootEl.style.height = `${clampedH}px`;
        if (moveEvt.cancelable) moveEvt.preventDefault();
      };

      const onEnd = (endEvt) => {
        if (this._sheetDrag !== drag) return;
        if (drag.pointerId != null && endEvt.pointerId != null && endEvt.pointerId !== drag.pointerId) return;

        const endNow = performance.now();
        const curVh = getViewportHeight();
        const defaultMax = Math.round(curVh * 0.88);
        let maxDragH = defaultMax;
        if (
          typeof document !== 'undefined' &&
          document.body?.classList?.contains('quest-active') &&
          !document.body.classList.contains('expedition-active') &&
          !document.body.classList.contains('tour-active')
        ) {
          const br = document.querySelector('#quest-banner-root .quest-banner')?.getBoundingClientRect();
          const bannerBottom = br && br.height > 0 ? Math.ceil(br.bottom) : 256;
          maxDragH = Math.max(260, Math.min(defaultMax, curVh - bannerBottom - 86));
        }
        const expandThreshold = Math.min(curVh * 0.60, Math.round((curVh * 0.46 + maxDragH) * 0.5));
        if (Number.isFinite(endEvt.clientY)) {
          const dy = endEvt.clientY - drag.startY;
          const dx = Number.isFinite(endEvt.clientX) ? endEvt.clientX - drag.startX : 0;
          drag.totalTravel = Math.max(drag.totalTravel, Math.hypot(dx, dy));
          if (drag.engaged || Math.abs(dy) > 6) {
            const stepDy = endEvt.clientY - drag.lastY;
            const dt = endNow - drag.lastTime;
            if (dt >= 4 && Math.abs(stepDy) > 0) {
              const instV = stepDy / dt;
              drag.velocityY = drag.velocityY * 0.35 + instV * 0.65;
            } else if (dt > 120) {
              drag.velocityY = 0;
            }
            drag.currentHeight = Math.max(110, Math.min(maxDragH, Math.round(drag.startHeight - dy)));
          }
        } else if (endNow - drag.lastTime > 120) {
          drag.velocityY = 0;
        }

        const wasCancelled = endEvt.type === 'pointercancel';
        const finalHeight = drag.currentHeight;
        const velocityY = drag.velocityY;
        const totalTravel = drag.totalTravel;
        const engaged = drag.engaged;

        this._cancelSheetDrag();

        if (drag.startedOnHandle || totalTravel >= 8) {
          this._suppressHandleClickUntil = performance.now() + 420;
        }
        if (totalTravel >= 8) {
          this._suppressHeaderClickUntil = performance.now() + 420;
        }

        if (totalTravel < 8) {
          if (!wasCancelled && drag.startedOnHandle) {
            this._setExpanded(!this._expanded);
          }
          return;
        }

        if (wasCancelled) {
          if (engaged) {
            this._setExpanded(finalHeight > expandThreshold);
          }
          return;
        }

        if (finalHeight < curVh * 0.25 || (velocityY > 0.65 && finalHeight < curVh * 0.56)) {
          this._closeInternal(true);
        } else if (finalHeight > expandThreshold || velocityY < -0.55) {
          this._setExpanded(true);
        } else {
          this._setExpanded(false);
        }
      };

      drag.onMove = onMove;
      drag.onEnd = onEnd;
      this._sheetDrag = drag;

      try {
        if (drag.pointerId != null) {
          captureEl?.setPointerCapture?.(drag.pointerId);
        }
      } catch {}

      if (typeof window !== 'undefined') {
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onEnd);
        window.addEventListener('pointercancel', onEnd);
      }
      if (captureEl) {
        captureEl.addEventListener('pointermove', onMove, { passive: false });
        captureEl.addEventListener('pointerup', onEnd);
        captureEl.addEventListener('pointercancel', onEnd);
      }
    };

    if (handle) {
      handle.addEventListener('pointerdown', (e) => startDrag(e, true));
      handle.addEventListener('click', (e) => {
        if (performance.now() < this._suppressHandleClickUntil) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        if (isBottomSheetViewport()) {
          this._setExpanded(!this._expanded);
        }
      });
      handle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this._setExpanded(!this._expanded);
        }
      });
    }

    if (header) {
      header.addEventListener('pointerdown', (e) => {
        if (!isBottomSheetViewport()) return;
        if (e.target?.closest?.('button, a, input, select, textarea, [role="tab"], [role="button"], .dossier-tabs, .dossier-quick-actions')) {
          return;
        }
        startDrag(e, false);
      });
      header.addEventListener('click', (e) => {
        if (performance.now() < this._suppressHeaderClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    }
  }

  _bindHeaderEvents(country) {
    if (!this.rootEl) return;

    this._bindSheetDrag();

    this.rootEl.querySelector('[data-action="toggle-photo-credit"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this._photoCreditOpen = !this._photoCreditOpen;
      const btn = e.currentTarget;
      const pop = this.rootEl?.querySelector('[data-role="photo-credit-popover"]');
      if (btn) btn.setAttribute('aria-expanded', this._photoCreditOpen ? 'true' : 'false');
      if (btn) btn.classList.toggle('is-active', this._photoCreditOpen);
      if (pop) pop.hidden = !this._photoCreditOpen;
    });

    this.rootEl.querySelector('[data-action="close-dossier"]')?.addEventListener('click', () => {
      this._closeInternal(true);
    });

    this.rootEl.querySelector('[data-action="toggle-expand"]')?.addEventListener('click', () => {
      this._setExpanded(!this._expanded);
    });

    this.rootEl.querySelector('[data-action="open-stamp"]')?.addEventListener('click', () => {
      this.onStampClick?.(country);
    });

    this.rootEl.querySelector('[data-action="compare-country"]')?.addEventListener('click', () => {
      this._playMicroTick();
      this.onCompareCountry?.(this.currentCountry, this._prevCountry || null);
    });

    this.rootEl.querySelector('[data-action="compare-previous"]')?.addEventListener('click', () => {
      if (!this._prevCountry) return;
      this._playMicroTick();
      this.onCompareCountry?.(this.currentCountry, this._prevCountry);
    });

    this.rootEl.querySelector('[data-action="hear-language"]')?.addEventListener('click', () => {
      this._triggerSpeech(false);
    });

    this.rootEl.querySelector('[data-action="play-melody"]')?.addEventListener('click', () => {
      this._toggleMelody();
    });

    this.rootEl.querySelectorAll('[data-dossier-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.dossierTab;
        if (nextTab && nextTab !== this._activeTab) {
          this._playMicroTick();
        }
        this.setActiveTab(nextTab);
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
        if (dig) dig.textContent = c.shortStr;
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
    if (this._activeTab === 'overview') {
      const mode = this._voiceFallbackOverride?.iso2 === String(this._country?.iso2 || '').toUpperCase()
        ? 'browser-tts'
        : 'speech';
      this._greetingVisualizer?.setActive(true, mode);
    }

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
    this._greetingVisualizer?.setActive(false);
    this.rootEl?.querySelector('[data-action="hear-language"]')?.classList.remove('is-active');
    this.rootEl?.querySelector('[data-role="speech-wave"]')?.classList.remove('is-speaking');
    this.rootEl?.querySelectorAll('.karaoke-word').forEach((w) => w.classList.remove('is-spoken'));
  }

  _handleVoiceFallback(event) {
    const detail = event?.detail;
    if (!detail || !this._country) return;
    const curIso2 = String(this._country.iso2 || '').trim().toUpperCase();
    const evtIso2 = String(detail.iso2 || '').trim().toUpperCase();
    if (evtIso2 && curIso2 && evtIso2 !== curIso2) return;

    const voiceSource = String(
      detail.voiceSource || (detail.useRomanized ? 'Phonetic Guide (Browser TTS)' : 'Synthesized Voice (Browser TTS)')
    ).trim();
    const voiceLabel = String(detail.voiceLabel || '').trim();
    const spokenText = String(detail.spokenText || '')
      .replace(/^["“”'‘’\s]+|["“”'‘’\s]+$/g, '')
      .trim();

    this._voiceFallbackOverride = {
      iso2: curIso2,
      voiceSource,
      voiceLabel,
      spokenText,
      useRomanized: Boolean(detail.useRomanized)
    };

    if (this._speechActive && this._activeTab === 'overview') {
      this._greetingVisualizer?.setActive(true, 'browser-tts');
    }

    if (!this.rootEl) return;

    const badge = this.rootEl.querySelector('[data-role="voice-source-badge"], [data-role="voice-provenance-badge"]');
    if (badge) {
      badge.classList.remove('is-human');
      badge.classList.add('is-synthesized', 'is-fallback-tts');
      const iconEl = badge.querySelector('[data-role="voice-source-icon"]');
      const labelEl = badge.querySelector('[data-role="voice-source-label"]');
      if (iconEl) iconEl.textContent = '🔊';
      if (labelEl) {
        labelEl.textContent = voiceSource;
      } else {
        badge.innerHTML = `<span data-role="voice-source-icon" aria-hidden="true">🔊</span><span data-role="voice-source-label">${this._escapeHtml(voiceSource)}</span>`;
      }
    }

    const creditEl = this.rootEl.querySelector('[data-role="voice-provenance-credit"]');
    if (creditEl) {
      if (voiceLabel) {
        creditEl.textContent = voiceLabel;
        creditEl.hidden = false;
      } else {
        creditEl.textContent = '';
        creditEl.hidden = true;
      }
    }

    const scopeEl = this.rootEl.querySelector('[data-role="voice-provenance-scope"]');
    if (scopeEl) {
      scopeEl.classList.remove('is-human');
      scopeEl.classList.add('is-synthesized');
      if (spokenText) {
        scopeEl.innerHTML = `Spoken in audio: “<bdi dir="auto">${this._escapeHtml(spokenText)}</bdi>”`;
        scopeEl.hidden = false;
      } else {
        scopeEl.textContent = 'Spoken via local browser TTS';
        scopeEl.hidden = false;
      }
    }
  }

  _toggleMelody() {
    if (!this._country) return;
    if (this._melodyPlaying) {
      this._melodyPlaying = false;
      if (this._melodyStopTimeout) {
        clearTimeout(this._melodyStopTimeout);
        this._melodyStopTimeout = null;
      }
      this._stopProgressLoop();
      this._musicVisualizer?.setActive(false);
      try {
        this.ethnoAudio?.stop?.();
        this.ethnoAudio?.stopMelody?.();
      } catch {}
      this._syncMelodyButtons();
      return;
    }

    // Stop any running Guided Motif demo so music streams never clash
    if (this._motifMode === 'demo') {
      this._resetMotifState(true);
    } else {
      this._stopMotifDemo();
    }

    this._melodyPlaying = true;
    this._melodyStartTime = performance.now();
    this._syncMelodyButtons();
    if (this._activeTab === 'music') {
      this._musicVisualizer?.setActive(true, 'music');
      this._startProgressLoop();
    }

    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));
    try {
      this.ethnoAudio?.playTraditionalMelody?.(this._country, {
        instrumentIndex: activeIdx,
        onNote: (padIdx) => {
          this._flashPad(padIdx);
        },
        onEnd: () => {
          this._melodyPlaying = false;
          this._stopProgressLoop();
          this._musicVisualizer?.setActive(false);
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
          this._stopProgressLoop();
          this._musicVisualizer?.setActive(false);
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
    if (quickLbl) quickLbl.textContent = this._melodyPlaying ? 'Stop' : 'Music';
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
      if (targetBtn._pressTimer) {
        clearTimeout(targetBtn._pressTimer);
        targetBtn._pressTimer = null;
      }
      targetBtn.classList.remove('is-pressed');
      void targetBtn.offsetWidth;
      targetBtn.classList.add('is-pressed');
      targetBtn._pressTimer = setTimeout(() => {
        targetBtn._pressTimer = null;
        targetBtn.classList.remove('is-pressed');
      }, 220);
    }
  }

  _playPad(index, btnEl = null, { fromMotifDemo = false, skipFlash = false } = {}) {
    if (!this._country) return;
    const safeIdx = Math.max(0, Math.min(7, Math.floor(Number(index) || 0)));
    if (!skipFlash) {
      this._flashPad(safeIdx, btnEl);
    }

    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));
    let padResult = null;

    try {
      this.ethnoAudio?.unlock?.();
      if (typeof this.ethnoAudio?.playScalePad === 'function') {
        padResult = this.ethnoAudio.playScalePad(this._country, safeIdx, activeIdx);
      } else if (typeof this.ethnoAudio?.playScaleNote === 'function') {
        padResult = this.ethnoAudio.playScaleNote(this._country, safeIdx, this._selectedInstrumentId);
      } else if (typeof this.ethnoAudio?.playPadNote === 'function') {
        padResult = this.ethnoAudio.playPadNote(this._country, safeIdx, this._selectedInstrumentId);
      } else if (typeof this.ethnoAudio?.playNote === 'function') {
        this.ethnoAudio.playNote(this._selectedInstrumentId || 'harp', 261.63 * Math.pow(2, safeIdx / 7));
      }
    } catch {}

    // Drive live harmonic visualizer impulse directly when engine doesn't push activity events
    const muted = Boolean(typeof this.ethnoAudio?.isMuted === 'function' && this.ethnoAudio.isMuted());
    if (!muted && this._activeTab === 'music' && typeof this.ethnoAudio?.subscribeActivity !== 'function') {
      const scaleDef = SCALES?.[this._scaleInfo?.scaleId];
      const fallbackFreq = scaleDef?.rootHz && Array.isArray(scaleDef?.cents)
        ? scaleDef.rootHz * Math.pow(2, (scaleDef.cents[safeIdx % scaleDef.cents.length] || 0) / 1200)
        : 261.63 * Math.pow(2, safeIdx / 7);
      const freqHz = Number(padResult?.freqHz) || fallbackFreq;
      this._musicVisualizer?.triggerImpulse(freqHz, 0.9, safeIdx);
    }

    if (!fromMotifDemo && this._motifMode === 'practice') {
      this._evaluateMotifPracticeHit(safeIdx, btnEl);
    }
  }

  // --------------------------------------------------------------------------
  // Interactive "Play the Regional Melody" Guided Motif Mode (Issue #8)
  // --------------------------------------------------------------------------

  _getMotifForCurrentCountry() {
    if (!this._country) return null;
    const scaleId = this._scaleInfo?.scaleId || resolveCountryScaleId(this._country);
    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));
    const voiceArg = this._selectedInstrumentId || null;

    try {
      if (typeof this.ethnoAudio?.getGuidedMotif === 'function') {
        const m = this.ethnoAudio.getGuidedMotif(this._country, voiceArg);
        if (m && Array.isArray(m.steps) && m.steps.length > 0) return m;
      } else if (typeof this.ethnoAudio?.getScaleMotif === 'function') {
        const m = this.ethnoAudio.getScaleMotif(this._country, voiceArg);
        if (m && Array.isArray(m.steps) && m.steps.length > 0) return m;
      }
    } catch {}

    // Local SCALES fallback ensures Guided Motif works reliably even before bridge wiring
    const scale = SCALES?.[scaleId] || SCALES?.chinese_pentatonic;
    const notes = this._scaleInfo?.notes || [];
    const rawPhrase = Array.isArray(scale?.phrase) && scale.phrase.length > 0
      ? scale.phrase
      : [
          { pad: 0, beats: 0.75 },
          { pad: 2, beats: 0.5 },
          { pad: 4, beats: 0.75 },
          { pad: 5, beats: 0.5 },
          { pad: 4, beats: 0.75 },
          { pad: 2, beats: 0.5 },
          { pad: 0, beats: 1.25 }
        ];

    let selectedSteps;
    if (rawPhrase.length <= 8) {
      selectedSteps = rawPhrase.slice(0, 8);
    } else {
      const opening = rawPhrase.slice(0, 6);
      const closing = rawPhrase.slice(-2);
      const lastOpen = Math.max(0, Math.min(7, Math.floor(opening[opening.length - 1].pad ?? 0)));
      const firstClose = Math.max(0, Math.min(7, Math.floor(closing[0].pad ?? 0)));
      selectedSteps = lastOpen === firstClose ? [...opening.slice(0, 5), ...closing] : [...opening, ...closing];
    }

    const tempoBpm = Math.max(68, Math.min(136, Number(scale?.tempoBpm) || 100));
    const beatMs = 60000 / tempoBpm;
    const rootHz = Number(scale?.rootHz) || 261.63;
    let totalDurationMs = 0;

    const steps = selectedSteps.map((raw, stepIndex) => {
      const degreeIndex = Math.max(0, Math.min(7, Math.floor(raw.pad ?? 0)));
      const note = notes[degreeIndex] || {
        label: scale?.labels?.[degreeIndex] || DEFAULT_SCALE_NOTES[degreeIndex],
        degree: scale?.degrees?.[degreeIndex] || String(degreeIndex + 1),
        cents: scale?.cents?.[degreeIndex] ?? 0
      };
      const cents = Number(scale?.cents?.[degreeIndex] ?? note.cents ?? 0);
      const freqHz = rootHz * Math.pow(2, cents / 1200);
      const durationMs = Math.max(240, Math.min(1100, Math.round((Number(raw.beats) || 0.75) * beatMs)));
      totalDurationMs += durationMs;
      return {
        stepIndex,
        degreeIndex,
        padIndex: degreeIndex,
        keyNumber: degreeIndex + 1,
        label: note.label,
        degree: note.degree,
        freqHz,
        durationMs
      };
    });

    return {
      scaleId,
      name: scale?.name || this._scaleInfo?.name || 'Regional Scale',
      origin: scale?.origin || this._scaleInfo?.origin || '',
      description: scale?.description || '',
      tempoBpm,
      voiceType: this._instruments[activeIdx]?.id || scale?.defaultVoice || 'harp',
      totalDurationMs,
      steps
    };
  }

  _stopMotifDemo() {
    if (this._motifFallbackTimers.length) {
      for (const t of this._motifFallbackTimers) clearTimeout(t);
      this._motifFallbackTimers = [];
    }
    if (this._motifDemoHandle && typeof this._motifDemoHandle.stop === 'function') {
      try { this._motifDemoHandle.stop(); } catch {}
    }
    this._motifDemoHandle = null;
    try {
      this.ethnoAudio?.stopMotifDemo?.();
    } catch {}
    this._motifDemoStepIndex = -1;
    this.rootEl?.querySelectorAll('.scale-pad-btn.is-motif-demo-step').forEach((btn) => {
      btn.classList.remove('is-motif-demo-step');
    });
  }

  _resetMotifState(syncDom = true) {
    this._stopMotifDemo();
    this._motifMode = 'idle';
    this._motifStepIndex = 0;
    this._motifDemoStepIndex = -1;
    if (syncDom) {
      this._syncMotifUI();
    }
  }

  _toggleMotifDemo() {
    if (!this._country) return;
    if (this._motifMode === 'demo') {
      this._resetMotifState(true);
      return;
    }

    // Stop archive/background melody before starting guided motif preview
    if (this._melodyPlaying) {
      this._toggleMelody();
    }
    this._stopMotifDemo();

    const motif = this._getMotifForCurrentCountry();
    if (!motif || !motif.steps?.length) return;

    this._motifData = motif;
    this._motifMode = 'demo';
    this._motifStepIndex = 0;
    this._motifDemoStepIndex = -1;
    this._syncMotifUI();

    const activeIdx = Math.max(0, this._instruments.findIndex((i) => i.id === this._selectedInstrumentId));
    const onStep = (step, idx) => {
      if (this._motifMode !== 'demo' || !this._open) return;
      this._motifDemoStepIndex = idx;
      const padIdx = Number(step?.padIndex ?? step?.degreeIndex ?? 0);
      this._flashPad(padIdx);
      this.rootEl?.querySelectorAll('.scale-pad-btn').forEach((btn) => {
        const isCurrent = Number(btn.dataset.padIndex) === padIdx;
        btn.classList.toggle('is-motif-demo-step', isCurrent);
      });
      if (this._activeTab === 'music' && typeof this.ethnoAudio?.subscribeActivity !== 'function') {
        const muted = Boolean(typeof this.ethnoAudio?.isMuted === 'function' && this.ethnoAudio.isMuted());
        if (!muted) {
          this._musicVisualizer?.triggerImpulse(step?.freqHz || 440, 0.86, padIdx);
        }
      }
      this._syncMotifUI();
    };

    const onComplete = () => {
      if (this._motifMode !== 'demo') return;
      this._motifDemoHandle = null;
      this._motifDemoStepIndex = -1;
      this._motifMode = 'idle';
      this.rootEl?.querySelectorAll('.scale-pad-btn.is-motif-demo-step').forEach((btn) => {
        btn.classList.remove('is-motif-demo-step');
      });
      this._syncMotifUI('Demo finished — tap Try It Yourself to play it back!');
    };

    if (typeof this.ethnoAudio?.playMotifDemo === 'function') {
      try {
        this._motifDemoHandle = this.ethnoAudio.playMotifDemo(this._country, {
          instrumentIndex: activeIdx,
          onStep,
          onComplete
        });
        return;
      } catch {}
    }

    // Timer fallback if bridge does not yet expose playMotifDemo
    let offsetMs = 40;
    motif.steps.forEach((step, idx) => {
      const t = setTimeout(() => {
        if (this._motifMode !== 'demo') return;
        this._playPad(step.padIndex, null, { fromMotifDemo: true });
        onStep(step, idx);
      }, offsetMs);
      this._motifFallbackTimers.push(t);
      offsetMs += step.durationMs || 420;
    });
    const endTimer = setTimeout(onComplete, offsetMs + 220);
    this._motifFallbackTimers.push(endTimer);
  }

  _toggleMotifPractice() {
    if (!this._country) return;
    if (this._motifMode === 'practice') {
      this._resetMotifState(true);
      return;
    }
    this._startMotifPractice();
  }

  _startMotifPractice() {
    if (!this._country) return;
    if (this._melodyPlaying) {
      this._toggleMelody();
    }
    this._stopMotifDemo();

    const motif = this._getMotifForCurrentCountry();
    if (!motif || !motif.steps?.length) return;

    this._motifData = motif;
    this._motifMode = 'practice';
    this._motifStepIndex = 0;
    this._motifDemoStepIndex = -1;
    this._playMicroTick();
    this._syncMotifUI();
  }

  _evaluateMotifPracticeHit(padIdx, btnEl = null) {
    const steps = this._motifData?.steps;
    if (!Array.isArray(steps) || !steps.length) return;
    const expected = steps[this._motifStepIndex];
    if (!expected) return;

    const targetBtn = btnEl || this.rootEl?.querySelector(`.scale-pad-btn[data-pad-index="${padIdx}"]`);
    if (padIdx === expected.padIndex) {
      if (targetBtn) {
        targetBtn.classList.remove('is-motif-miss', 'is-guided-miss', 'is-motif-hit', 'is-guided-hit');
        void targetBtn.offsetWidth;
        targetBtn.classList.add('is-motif-hit', 'is-guided-hit');
        setTimeout(() => targetBtn.classList.remove('is-motif-hit', 'is-guided-hit'), 320);
      }

      this._motifStepIndex += 1;
      if (this._motifStepIndex >= steps.length) {
        this._motifMode = 'mastered';
        try {
          if (typeof this.ethnoAudio?.playMotifCompletionChord === 'function') {
            this.ethnoAudio.playMotifCompletionChord(this._motifData.scaleId, this._motifData.voiceType);
          } else if (typeof this.ethnoAudio?.playUiSound === 'function') {
            this.ethnoAudio.playUiSound('motif_win', { scaleId: this._motifData.scaleId });
          }
        } catch {}
        const muted = Boolean(typeof this.ethnoAudio?.isMuted === 'function' && this.ethnoAudio.isMuted());
        if (!muted && this._activeTab === 'music') {
          this._musicVisualizer?.triggerImpulse(expected.freqHz || 523.25, 1.0, 4);
        }
        this._syncMotifUI();
      } else {
        this._syncMotifUI();
      }
    } else {
      if (targetBtn) {
        targetBtn.classList.remove('is-motif-miss', 'is-guided-miss');
        void targetBtn.offsetWidth;
        targetBtn.classList.add('is-motif-miss', 'is-guided-miss');
        setTimeout(() => targetBtn.classList.remove('is-motif-miss', 'is-guided-miss'), 320);
      }
      this._syncMotifUI(
        `Try Key ${expected.keyNumber} (${expected.label}) · Step ${this._motifStepIndex + 1} / ${steps.length}`
      );
    }
  }

  _syncMotifUI(customCue = '') {
    if (!this.rootEl) return;
    const box = this.rootEl.querySelector('[data-role="motif-box"]');
    const demoBtn = this.rootEl.querySelector('[data-action="motif-demo"]');
    const demoIcon = this.rootEl.querySelector('[data-role="motif-demo-icon"]');
    const demoLabel = this.rootEl.querySelector('[data-role="motif-demo-label"]');
    const practiceBtn = this.rootEl.querySelector('[data-action="motif-practice"]');
    const practiceLabel = this.rootEl.querySelector('[data-role="motif-practice-label"]');
    const progressRow = this.rootEl.querySelector('[data-role="motif-progress"]');
    const pipsEl = this.rootEl.querySelector('[data-role="motif-pips"]');
    const cueEl = this.rootEl.querySelector('[data-role="motif-cue"]');
    const bannerEl = this.rootEl.querySelector('[data-role="motif-mastered-banner"]');
    const bannerText = this.rootEl.querySelector('[data-role="motif-mastered-text"]');

    const mode = this._motifMode;
    const motif = this._motifData;
    const steps = motif?.steps || [];

    if (box) box.dataset.motifMode = mode;

    const isDemo = mode === 'demo';
    const isPractice = mode === 'practice';
    const isMastered = mode === 'mastered';

    if (demoBtn) {
      demoBtn.classList.toggle('is-active', isDemo);
      demoBtn.setAttribute('aria-pressed', isDemo ? 'true' : 'false');
    }
    if (demoIcon) demoIcon.textContent = isDemo ? '⏹' : '▶';
    if (demoLabel) demoLabel.textContent = isDemo ? 'Stop Demo' : 'Demo Motif';

    if (practiceBtn) {
      practiceBtn.classList.toggle('is-active', isPractice);
      practiceBtn.setAttribute('aria-pressed', isPractice ? 'true' : 'false');
    }
    if (practiceLabel) {
      practiceLabel.textContent = isPractice ? 'Exit Practice' : 'Try It Yourself';
    }

    // Clear target & demo classes on all scale pads first, then apply active target
    const targetPadIdx = isPractice && steps[this._motifStepIndex]
      ? steps[this._motifStepIndex].padIndex
      : -1;

    this.rootEl.querySelectorAll('.scale-pad-btn').forEach((btn) => {
      const idx = Number(btn.dataset.padIndex);
      const isTarget = isPractice && idx === targetPadIdx;
      btn.classList.toggle('is-motif-target', isTarget);
      btn.classList.toggle('is-guided-target', isTarget);
      if (isTarget) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
      if (!isDemo) {
        btn.classList.remove('is-motif-demo-step');
      }
    });

    const showProgress = Boolean(steps.length && (isDemo || isPractice || isMastered || customCue));
    if (progressRow) {
      progressRow.hidden = !showProgress;
    }

    if (pipsEl && showProgress) {
      pipsEl.innerHTML = steps.map((step, i) => {
        let cls = 'motif-pip';
        if (isMastered) {
          cls += ' is-done';
        } else if (isPractice) {
          if (i < this._motifStepIndex) cls += ' is-done';
          else if (i === this._motifStepIndex) cls += ' is-current';
        } else if (isDemo) {
          if (i < this._motifDemoStepIndex) cls += ' is-done';
          else if (i === this._motifDemoStepIndex) cls += ' is-current';
        }
        return `<span class="${cls}" data-motif-pip="${i}" title="Step ${i + 1}: Key ${step.keyNumber} (${this._escapeHtml(step.label)})"></span>`;
      }).join('');
    }

    if (cueEl) {
      if (customCue) {
        cueEl.textContent = customCue;
      } else if (isDemo) {
        const curStep = this._motifDemoStepIndex >= 0 ? steps[this._motifDemoStepIndex] : null;
        cueEl.textContent = curStep
          ? `Listening · Step ${this._motifDemoStepIndex + 1} / ${steps.length} · Key ${curStep.keyNumber} (${curStep.label})`
          : `Listening to ${motif?.name || this._scaleInfo?.name || 'regional'} motif…`;
      } else if (isPractice) {
        const nextStep = steps[this._motifStepIndex];
        cueEl.textContent = nextStep
          ? `Step ${this._motifStepIndex + 1} / ${steps.length} · Next: Key ${nextStep.keyNumber} (${nextStep.label})`
          : '';
      } else if (isMastered) {
        cueEl.textContent = `Completed all ${steps.length} / ${steps.length} notes!`;
      } else {
        cueEl.textContent = '';
      }
    }

    if (bannerEl) {
      bannerEl.hidden = !isMastered;
    }
    if (bannerText && isMastered) {
      const scaleName = motif?.name || this._scaleInfo?.name || 'regional';
      bannerText.textContent = `✨ Melody Mastered! You played the ${scaleName} motif!`;
    }
  }

  _handleKeyDown(e) {
    if (!this._open) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;

    const modalOpen = Boolean(
      typeof document !== 'undefined' && (
        document.querySelector('.atlas-lightbox-backdrop') ||
        document.querySelector('.atlas-modal-backdrop') ||
        document.querySelector('.compare-panel.is-open') ||
        document.body.classList.contains('spotlight-open') ||
        document.body.classList.contains('living-world-spread')
      )
    );

    if (e.key === 'Escape') {
      if (!modalOpen && !e.defaultPrevented) {
        this._closeInternal(true);
      }
      return;
    }

    if (!modalOpen && this._activeTab === 'music' && e.key >= '1' && e.key <= '8' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const idx = parseInt(e.key, 10) - 1;
      this._playPad(idx);
    }
  }

  _startProgressLoop() {
    this._stopProgressLoop();
    if (!this._open || this._activeTab !== 'music' || !this._melodyPlaying) return;
    if (typeof requestAnimationFrame !== 'function') return;

    const tick = () => {
      if (!this._open || this._activeTab !== 'music' || !this._melodyPlaying) {
        this._progressRaf = null;
        return;
      }
      this._updatePlaybackProgressUI();
      this._progressRaf = requestAnimationFrame(tick);
    };
    this._progressRaf = requestAnimationFrame(tick);
  }

  _stopProgressLoop() {
    if (this._progressRaf !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._progressRaf);
    }
    this._progressRaf = null;
  }

  _escapeHtml(str) {
    return escapeHtmlText(str);
  }
}

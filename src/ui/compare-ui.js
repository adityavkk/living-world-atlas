// Interactive "Compare Two Nations" Side-by-Side Explorer UI for Living World Atlas.
// Museum-grade obsidian-and-brass comparative geography panel with:
//   - Geodesic bridge hero (Haversine distance in km & mi, flight time, live dual clocks + UTC delta)
//   - Proportional land area twin-bar + optional true-scale Natural Earth vector silhouette preview
//   - Population & density ratios
//   - Language, greeting, musical scale, traditional instruments & biome/wildlife/cuisine contrast
//   - Non-overlapping 1-tap A/B speech & ethnomusicology audition
//   - Snappy "Pick a Second Nation" typeahead search + 3 curated suggestions + live 3D globe picking

import { SCALES } from '../audio/ethno-audio.js';

const EARTH_MEAN_RADIUS_KM = 6371;
const DEG2RAD = Math.PI / 180;
const COMMERCIAL_CRUISE_KMH = 860;
const KM_TO_MILES = 0.621371;

const NUMBER_FMT = typeof Intl !== 'undefined' ? new Intl.NumberFormat('en-US') : null;
const RTL_SCRIPT_RE = /[\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0750-\u077F\u0780-\u07BF\u07C0-\u07FF\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const RTL_LANG_PREFIX_RE = /^(ar|fa|ur|ps|dv|he|yi|ug|sd|ckb|ku-arab)(?:[-_]|$)/i;
const PURE_LATIN_RE = /^[\u0000-\u024F\u1E00-\u1EFF\s\p{P}\p{N}]+$/u;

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

const BIOME_ICONS = {
  tropical: '🌿',
  desert: '🏜',
  savanna: '🌾',
  alpine: '🏔',
  temperate: '🌲',
  boreal: '🌲',
  mediterranean: '🫒',
  island: '🏝',
  steppe: '🐎',
  arctic: '❄️'
};

// ============================================================================
// Pure Cartographic, Ratio, Time & Formatting Helpers
// ============================================================================

/**
 * Great-circle Haversine distance in kilometers (WGS-84 mean radius 6371 km).
 */
export function haversineKm(lat1, lon1, lat2, lon2) {
  const la1 = Number(lat1);
  const lo1 = Number(lon1);
  const la2 = Number(lat2);
  const lo2 = Number(lon2);
  if (!Number.isFinite(la1) || !Number.isFinite(lo1) || !Number.isFinite(la2) || !Number.isFinite(lo2)) {
    return 0;
  }
  const dLat = (la2 - la1) * DEG2RAD;
  const dLon = (lo2 - lo1) * DEG2RAD;
  const a =
    Math.sin(dLat * 0.5) ** 2 +
    Math.cos(la1 * DEG2RAD) * Math.cos(la2 * DEG2RAD) * Math.sin(dLon * 0.5) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
  return EARTH_MEAN_RADIUS_KM * c;
}

/**
 * Resolve canonical comparison coordinates for a nation (capital first, centroid fallback).
 */
function getCountryCoords(country) {
  const lat = Number.isFinite(Number(country?.capitalLat))
    ? Number(country.capitalLat)
    : Number(country?.lat);
  const lon = Number.isFinite(Number(country?.capitalLon))
    ? Number(country.capitalLon)
    : Number(country?.lon ?? country?.lng);
  return {
    lat: Number.isFinite(lat) ? lat : 0,
    lon: Number.isFinite(lon) ? lon : 0
  };
}

/**
 * Estimate nonstop commercial flight duration at ~860 km/h cruise speed.
 */
export function computeFlightTime(distanceKm) {
  const km = Math.max(0, Number(distanceKm) || 0);
  const totalMinutes = Math.max(1, Math.round((km / COMMERCIAL_CRUISE_KMH) * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  let label;
  if (km < 25) {
    label = '< 5m';
  } else if (hours === 0) {
    label = `${minutes}m`;
  } else if (minutes === 0) {
    label = `${hours}h`;
  } else {
    label = `${hours}h ${minutes}m`;
  }
  return { hours, minutes, totalMinutes, label };
}

/**
 * Parse numeric or string UTC offsets (e.g. 9, -3, 5.5, 5.75, "UTC+5:30") with longitude fallback.
 */
export function parseUtcOffsetHours(utcOffset, lon = 0) {
  if (typeof utcOffset === 'number' && Number.isFinite(utcOffset)) return utcOffset;
  if (typeof utcOffset === 'string') {
    const trimmed = utcOffset.trim();
    if (trimmed !== '') {
      const direct = Number(trimmed);
      if (Number.isFinite(direct)) return direct;
      const match = trimmed.match(/([+-−])(\d{1,2})(?::?(\d{2}))?/);
      if (match) {
        const sign = match[1] === '-' || match[1] === '−' ? -1 : 1;
        const hrs = parseInt(match[2], 10);
        const mins = match[3] ? parseInt(match[3], 10) : 0;
        return sign * (hrs + mins / 60);
      }
    }
  }
  const nLon = Number(lon);
  if (Number.isFinite(nLon)) {
    return Math.round(nLon / 15);
  }
  return 0;
}

export function formatUtcLabel(offsetHours) {
  const n = Number(offsetHours) || 0;
  const sign = n >= 0 ? '+' : '−';
  const abs = Math.abs(n);
  const h = Math.floor(abs + 1e-9);
  const m = Math.round((abs - h) * 60);
  return m > 0 ? `UTC${sign}${h}:${String(m).padStart(2, '0')}` : `UTC${sign}${h}`;
}

export function computeLocalTime(offsetHours, nowDate = new Date()) {
  const utcMs = nowDate.getTime() + nowDate.getTimezoneOffset() * 60000;
  const local = new Date(utcMs + (Number(offsetHours) || 0) * 3600000);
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

function formatHourDeltaDuration(absHours) {
  const wholeH = Math.floor(absHours + 1e-9);
  const remM = Math.round((absHours - wholeH) * 60);
  if (remM === 60) return `${wholeH + 1}h`;
  if (wholeH === 0 && remM > 0) return `${remM}m`;
  if (remM > 0) return `${wholeH}h ${remM}m`;
  return `${wholeH}h`;
}

/**
 * Compute human-readable local time difference between Nation A and Nation B.
 * Example: Tokyo (+9) vs Brasília (-3) -> "Tokyo is 12h ahead of Brasília"
 */
export function computeTimeDifference(countryA, countryB) {
  const coordsA = getCountryCoords(countryA);
  const coordsB = getCountryCoords(countryB);
  const offsetA = parseUtcOffsetHours(countryA?.utcOffset, coordsA.lon);
  const offsetB = parseUtcOffsetHours(countryB?.utcOffset, coordsB.lon);
  const diffHours = Math.round((offsetA - offsetB) * 60) / 60;
  const placeA = getPlaceLabel(countryA);
  const placeB = getPlaceLabel(countryB);
  const absDiff = Math.abs(diffHours);

  if (absDiff < 1e-6) {
    return {
      offsetA,
      offsetB,
      diffHours: 0,
      direction: 'same',
      durationLabel: '0h',
      label: `Same time zone (${formatUtcLabel(offsetA)})`
    };
  }

  const durationLabel = formatHourDeltaDuration(absDiff);
  const direction = diffHours > 0 ? 'ahead' : 'behind';
  const preposition = diffHours > 0 ? 'ahead of' : 'behind';
  return {
    offsetA,
    offsetB,
    diffHours,
    direction,
    durationLabel,
    label: `${placeA} is ${durationLabel} ${preposition} ${placeB}`
  };
}

function formatRatioValue(ratio) {
  if (!Number.isFinite(ratio) || ratio <= 0) return '1×';
  if (ratio < 1.05) return '1.0×';
  if (ratio < 100) return `${ratio.toFixed(1)}×`;
  if (ratio < 10000) return `${fmtNumber(ratio)}×`;
  if (ratio < 1e6) return `${(ratio / 1e3).toFixed(1)}K×`;
  return `${(ratio / 1e6).toFixed(1)}M×`;
}

/**
 * Compute proportional ratio & visual bar percentages for any positive metric (area, population, density).
 */
export function computeMetricRatio(valA, valB, nameA = 'Nation A', nameB = 'Nation B') {
  const a = Number(valA);
  const b = Number(valB);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
    return {
      valid: false,
      ratio: 1,
      ratioLabel: '—',
      largerSide: null,
      largerName: '',
      smallerName: '',
      pctA: 50,
      pctB: 50,
      barPctA: 50,
      barPctB: 50,
      nearlyEqual: true
    };
  }

  const maxVal = Math.max(a, b);
  const minVal = Math.min(a, b);
  const ratio = maxVal / minVal;
  const nearlyEqual = ratio < 1.05;
  const largerSide = nearlyEqual ? null : (a >= b ? 'a' : 'b');
  const largerName = a >= b ? nameA : nameB;
  const smallerName = a >= b ? nameB : nameA;
  const pctA = (a / maxVal) * 100;
  const pctB = (b / maxVal) * 100;

  return {
    valid: true,
    ratio,
    ratioLabel: formatRatioValue(ratio),
    largerSide,
    largerName,
    smallerName,
    pctA,
    pctB,
    // Keep a crisp minimum visible bar width (1.5%) even for extreme microstate ratios
    barPctA: Math.max(1.5, Math.min(100, pctA)),
    barPctB: Math.max(1.5, Math.min(100, pctB)),
    nearlyEqual
  };
}

/**
 * Compute proportional land area ratio & educational headline sentence.
 */
export function computeAreaRatio(countryA, countryB) {
  const res = computeMetricRatio(countryA?.area, countryB?.area, countryA?.name, countryB?.name);
  let headline = 'Land area comparison unavailable';
  if (res.valid) {
    headline = res.nearlyEqual
      ? `${countryA.name} and ${countryB.name} are nearly equal in land area`
      : `${res.largerName} is ${res.ratioLabel} larger than ${res.smallerName}`;
  }
  return { ...res, headline };
}

function fmtNumber(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return NUMBER_FMT ? NUMBER_FMT.format(Math.round(n)) : String(Math.round(n));
}

function fmtArea(area) {
  const n = Number(area);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n < 1) return `${n.toFixed(2)} km²`;
  if (n < 10) return `${n.toFixed(1)} km²`;
  return `${fmtNumber(n)} km²`;
}

function fmtPopulation(pop) {
  const n = Number(pop);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e8 ? 1 : 2)}M`;
  if (n >= 1e4) return `${fmtNumber(n / 1e3)}K`;
  return fmtNumber(n);
}

function fmtDensity(pop, area) {
  const p = Number(pop);
  const a = Number(area);
  if (!Number.isFinite(p) || !Number.isFinite(a) || p <= 0 || a <= 0) return '—';
  const d = p / a;
  if (d < 10) return `${d.toFixed(1)} / km²`;
  return `${fmtNumber(d)} / km²`;
}

function getCapitalName(country) {
  if (!country) return '';
  if (Array.isArray(country.capital)) return String(country.capital[0] || '').trim();
  return String(country.capital || '').trim();
}

function getPlaceLabel(country) {
  return getCapitalName(country) || String(country?.name || country?.iso2 || '').trim() || 'Unknown';
}

function normalizeSearchStr(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shortSnippet(str, maxLen = 58) {
  const clean = String(str || '').trim();
  if (!clean) return '—';
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function conciseLanguageFamily(raw) {
  const s = String(raw || '').trim();
  if (!s) return 'World Languages';
  if (s.length <= 36) return s;
  const firstClause = s.split(/\s*[&;—–]\s*/)[0].trim();
  return shortSnippet(firstClause || s, 36);
}

function conciseOfficialLanguage(country) {
  const raw =
    country?.officialLanguage ||
    country?.greeting?.languageName ||
    (Array.isArray(country?.languages)
      ? country.languages
          .slice(0, 2)
          .map((l) => (typeof l === 'string' ? l : l?.name))
          .filter(Boolean)
          .join(', ')
      : country?.language) ||
    'Local Language';
  const clean = String(raw).replace(/\s*\(with [^)]+\)/i, '').trim();
  return shortSnippet(clean, 34);
}

function humanizeMusicRegion(country) {
  const raw = country?.musicRegionLabel || country?.music?.region || country?.musicRegion || '';
  const s = String(raw).trim();
  if (!s) return 'Regional Tradition';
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

function resolveScaleName(country) {
  const directId = country?.scaleId || country?.scale || country?.music?.scaleId || country?.music?.scale;
  if (country?.music?.scaleName) return country.music.scaleName;
  if (country?.scaleName) return country.scaleName;
  if (directId && SCALES?.[directId]?.name) return SCALES[directId].name;
  if (directId) {
    return String(directId)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
  return `${country?.subregion || 'Regional'} Modal Scale`;
}

function extractInstrumentNames(country) {
  const rawList = Array.isArray(country?.instruments) && country.instruments.length
    ? country.instruments
    : Array.isArray(country?.music?.instruments) && country.music.instruments.length
      ? country.music.instruments
      : [];
  const names = rawList
    .slice(0, 3)
    .map((item) => (typeof item === 'string' ? item : item?.name || item?.id || ''))
    .filter(Boolean);
  return names.length ? names : ['Traditional Ensemble'];
}

function extractGreetingDisplay(country) {
  const g = country?.greeting || {};
  const native = String(g.native || g.phrase || g.text || g.phraseNative || '').trim();
  const romanized = String(g.romanized || g.pronunciation || '').trim();
  const english = String(g.english || g.translation || '').trim();
  const langTag = String(g.langTag || g.bcp47 || g.lang || '').trim();
  const isRtl =
    RTL_SCRIPT_RE.test(native) ||
    (!/[A-Za-z\u00C0-\u024F]/.test(native) && RTL_LANG_PREFIX_RE.test(langTag));
  const isPureLatin = Boolean(native && PURE_LATIN_RE.test(native));
  const gloss = !isPureLatin && romanized
    ? romanized.split(/[.!?]/)[0].trim()
    : english.split(/[.!?]/)[0].trim();
  return {
    native: shortSnippet(native || `Hello from ${country?.name || ''}`, 36),
    gloss: shortSnippet(gloss, 36),
    isRtl
  };
}

function getBiomeDisplay(country) {
  const key = String(country?.biome || 'temperate').toLowerCase();
  const icon = BIOME_ICONS[key] || '🌍';
  const raw = country?.biomeLabel || country?.biome || 'Temperate Landscapes';
  const label = String(raw)
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
  return { icon, label: shortSnippet(label, 48), fullLabel: label };
}

function getWildlifeDisplay(country) {
  const raw = country?.wonder?.animal || country?.wildlife || country?.nationalAnimal || '';
  return {
    short: shortSnippet(raw || 'Regional native wildlife', 48),
    full: String(raw || 'Regional native wildlife')
  };
}

function getCuisineDisplay(country) {
  const raw = country?.wonder?.dish || country?.cuisine || country?.nationalDish || '';
  return {
    short: shortSnippet(raw || 'Traditional local cuisine', 48),
    full: String(raw || 'Traditional local cuisine')
  };
}

function getFlagMarkup(flagsStore, iso2, alt = '') {
  const code = String(iso2 || '').toUpperCase();
  let entry = null;
  if (flagsStore instanceof Map) {
    entry = flagsStore.get(code) || flagsStore.get(code.toLowerCase()) || null;
  } else if (flagsStore && typeof flagsStore === 'object') {
    entry = flagsStore[code] || flagsStore[code.toLowerCase()] || null;
  }
  const raw = typeof entry === 'string' ? entry : (entry?.svg || entry?.dataUrl || '');
  if (raw.trim().startsWith('<svg')) {
    return raw;
  }
  if (raw.startsWith('data:image/')) {
    return `<img src="${raw}" alt="${escapeHtml(alt || code)} flag" class="compare-flag-img" />`;
  }
  const label = escapeHtml(code || '••');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" rx="3" fill="#132540"/><rect x="2" y="2" width="56" height="36" rx="2" fill="none" stroke="#e5b869" stroke-opacity="0.55"/><text x="30" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#e5b869">${label}</text></svg>`;
}

// ============================================================================
// Optional Natural Earth Scaled Vector Silhouette Preview
// ============================================================================

function extractGeoRingsForCountry(geoSource, iso2, country = null) {
  if (!geoSource || !iso2) return [];
  const code = String(iso2).toUpperCase();
  let entry = null;

  if (geoSource instanceof Map) {
    entry = geoSource.get(code) || null;
  } else if (Array.isArray(geoSource.features)) {
    entry =
      geoSource.features.find(
        (f) => String(f?.properties?.iso2 || f?.id || '').toUpperCase() === code
      ) || null;
  } else if (geoSource[code]) {
    entry = geoSource[code];
  } else if (geoSource.countries?.[code]) {
    entry = geoSource.countries[code];
  } else if (geoSource.byIso2?.[code]) {
    entry = geoSource.byIso2[code];
  }

  if (!entry) return [];

  // Format A: GlobeEngine analyzed geoRecord ({ polygons: [{ rings: [{ pts }] }], primaryPoly })
  if (Array.isArray(entry.polygons) && entry.polygons[0]?.rings) {
    // Prefer largest polygons near primary landmass so overseas micro-islands don't distort scale
    const sorted = [...entry.polygons]
      .sort((a, b) => (b.approxAreaDeg2 || 0) - (a.approxAreaDeg2 || 0))
      .slice(0, 6);
    const primary = entry.primaryPoly || sorted[0];
    const refLat = primary?.centerLat ?? 0;
    const refLon = primary?.centerLon ?? 0;
    const rings = [];
    for (const poly of sorted) {
      if (sorted.length > 1 && poly !== primary) {
        const dLat = Math.abs((poly.centerLat ?? refLat) - refLat);
        let dLon = Math.abs((poly.centerLon ?? refLon) - refLon);
        if (dLon > 180) dLon = 360 - dLon;
        if (dLat > 28 || dLon > 42) continue;
      }
      const outer = poly.rings?.[0]?.pts;
      if (Array.isArray(outer) && outer.length >= 3) {
        rings.push(outer);
      }
    }
    return rings;
  }

  // Format B: GeoJSON Feature (Polygon / MultiPolygon) or raw world-geo entry
  const geom = entry.geometry;
  let outerRings = [];
  if (geom?.type === 'Polygon' && Array.isArray(geom.coordinates?.[0])) {
    outerRings = [geom.coordinates[0]];
  } else if (geom?.type === 'MultiPolygon' && Array.isArray(geom.coordinates)) {
    outerRings = geom.coordinates
      .map((poly) => (Array.isArray(poly?.[0]) ? poly[0] : null))
      .filter((r) => r && r.length >= 3);
  } else {
    const polys = entry.polygons || entry.rings || geom?.coordinates;
    if (Array.isArray(polys)) {
      for (const item of polys) {
        if (!Array.isArray(item) || !item.length) continue;
        const first = item[0];
        if (Array.isArray(first) && typeof first[0] === 'number' && typeof first[1] === 'number') {
          if (item.length >= 3) outerRings.push(item);
        } else if (Array.isArray(first) && Array.isArray(first[0]) && typeof first[0][0] === 'number') {
          if (first.length >= 3) outerRings.push(first);
        }
      }
    }
  }

  if (outerRings.length <= 1) return outerRings;

  // Keep largest rings clustered around the nation's canonical landmass (avoids distant overseas territories stretching scale)
  const refLat = Number.isFinite(Number(country?.lat)) ? Number(country.lat) : Number(entry?.properties?.lat ?? 0);
  const refLon = Number.isFinite(Number(country?.lon ?? country?.lng))
    ? Number(country.lon ?? country.lng)
    : Number(entry?.properties?.lon ?? 0);

  const scored = outerRings.map((ring) => {
    let minLa = 90, maxLa = -90, minLo = 180, maxLo = -180;
    for (let i = 0; i < ring.length; i++) {
      const lo = Number(ring[i][0]);
      const la = Number(ring[i][1]);
      if (lo < minLo) minLo = lo;
      if (lo > maxLo) maxLo = lo;
      if (la < minLa) minLa = la;
      if (la > maxLa) maxLa = la;
    }
    const cLa = (minLa + maxLa) * 0.5;
    const cLo = (minLo + maxLo) * 0.5;
    const span = Math.max(0.01, (maxLa - minLa) * (maxLo - minLo));
    const dLat = Math.abs(cLa - refLat);
    let dLon = Math.abs(cLo - refLon);
    if (dLon > 180) dLon = 360 - dLon;
    return { ring, span, dLat, dLon };
  });

  const near = scored.filter((s) => s.dLat <= 28 && s.dLon <= 46);
  const pool = near.length ? near : scored;
  pool.sort((a, b) => b.span - a.span);
  return pool.slice(0, 6).map((s) => s.ring);
}

function projectCountrySilhouette(country, rings) {
  if (!Array.isArray(rings) || !rings.length) return null;
  const refLat = Number.isFinite(Number(country?.lat)) ? Number(country.lat) : 0;
  const refLon = Number.isFinite(Number(country?.lon ?? country?.lng)) ? Number(country.lon ?? country.lng) : 0;
  const cosLat = Math.max(0.28, Math.cos(refLat * DEG2RAD));

  const unwrapLon = (lon) => {
    let d = lon - refLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return d;
  };

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const projected = [];

  for (const ring of rings) {
    const step = ring.length > 160 ? Math.ceil(ring.length / 120) : 1;
    const pts = [];
    for (let i = 0; i < ring.length; i += step) {
      const p = ring[i];
      if (!Array.isArray(p) || p.length < 2) continue;
      const x = unwrapLon(Number(p[0])) * cosLat;
      const y = Number(p[1]) - refLat;
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      pts.push([x, y]);
    }
    if (pts.length >= 3) projected.push(pts);
  }

  if (!projected.length || !Number.isFinite(minX)) return null;
  return {
    rings: projected,
    midX: (minX + maxX) * 0.5,
    midY: (minY + maxY) * 0.5,
    spanX: Math.max(0.12, maxX - minX),
    spanY: Math.max(0.12, maxY - minY)
  };
}

function buildSilhouettePairMarkup(countryA, countryB, geoSource) {
  if (!geoSource) return '';
  const projA = projectCountrySilhouette(countryA, extractGeoRingsForCountry(geoSource, countryA?.iso2, countryA));
  const projB = projectCountrySilhouette(countryB, extractGeoRingsForCountry(geoSource, countryB?.iso2, countryB));
  if (!projA || !projB) return '';

  const areaA = Math.max(0.01, Number(countryA?.area) || 1);
  const areaB = Math.max(0.01, Number(countryB?.area) || 1);
  const maxArea = Math.max(areaA, areaB);

  // True linear scale factor proportional to sqrt(area)
  const rawScaleA = Math.sqrt(areaA / maxArea);
  const rawScaleB = Math.sqrt(areaB / maxArea);
  const minVisualFactor = 0.14;
  const clamped = rawScaleA < minVisualFactor || rawScaleB < minVisualFactor;
  const factorA = Math.max(minVisualFactor, rawScaleA);
  const factorB = Math.max(minVisualFactor, rawScaleB);

  const renderShape = (proj, cx, cy, maxBoxW, maxBoxH, scaleFactor) => {
    const fit = Math.min(maxBoxW / proj.spanX, maxBoxH / proj.spanY) * scaleFactor;
    const parts = [];
    for (const ring of proj.rings) {
      let d = '';
      for (let i = 0; i < ring.length; i++) {
        const sx = (cx + (ring[i][0] - proj.midX) * fit).toFixed(1);
        const sy = (cy - (ring[i][1] - proj.midY) * fit).toFixed(1);
        d += i === 0 ? `M${sx},${sy}` : `L${sx},${sy}`;
      }
      parts.push(`${d}Z`);
    }
    return parts.join(' ');
  };

  const pathA = renderShape(projA, 82, 46, 126, 68, factorA);
  const pathB = renderShape(projB, 258, 46, 126, 68, factorB);
  const scaleNote = clamped
    ? 'Outline scaled up for visibility (extreme size contrast)'
    : 'Proportional Natural Earth silhouette scale';

  return `
    <div class="compare-silhouettes" aria-label="${escapeHtml(scaleNote)}">
      <svg class="compare-silhouette-svg" viewBox="0 0 340 92" role="img" aria-hidden="true">
        <line x1="170" y1="10" x2="170" y2="82" stroke="rgba(244,239,230,0.12)" stroke-dasharray="3 4" stroke-width="1"/>
        <path class="compare-silhouette-path is-nation-a" d="${pathA}" fill="rgba(229,184,105,0.24)" stroke="#e5b869" stroke-width="1.35" stroke-linejoin="round"/>
        <path class="compare-silhouette-path is-nation-b" d="${pathB}" fill="rgba(56,217,192,0.24)" stroke="#38d9c0" stroke-width="1.35" stroke-linejoin="round"/>
      </svg>
      <div class="compare-silhouette-caption">${escapeHtml(scaleNote)}</div>
    </div>
  `;
}

// ============================================================================
// CompareUI Class
// ============================================================================

export class CompareUI {
  /**
   * @param {Object} options
   * @param {HTMLElement} [options.container]
   * @param {Array|Map|Object} [options.countries]
   * @param {Object|Map} [options.flags]
   * @param {Object|Map} [options.flagsMap]
   * @param {Object|Map} [options.geoData]
   * @param {Object} [options.ethnoAudio]
   * @param {Object} [options.speechEngine]
   * @param {Object} [options.globe]
   * @param {Function} [options.onClose]
   * @param {Function} [options.onExploreCountry]
   * @param {Function} [options.onBridgeChange]
   * @param {Function} [options.onExpandedChange]
   */
  constructor(optsOrContainer = {}, maybeOpts = null) {
    let opts = optsOrContainer;
    if (
      optsOrContainer &&
      typeof optsOrContainer === 'object' &&
      !('container' in optsOrContainer) &&
      typeof optsOrContainer.appendChild === 'function'
    ) {
      opts = { ...(maybeOpts || {}), container: optsOrContainer };
    } else if (!optsOrContainer || typeof optsOrContainer !== 'object') {
      opts = {};
    }

    this.container = opts.container || (typeof document !== 'undefined' ? document.body : null);
    this.flags = opts.flags || opts.flagsMap || {};
    this.geoData = opts.geoData || null;
    this.ethnoAudio = opts.ethnoAudio || null;
    this.speechEngine = opts.speechEngine || null;
    this.globe = opts.globe || null;
    this.onClose = typeof opts.onClose === 'function' ? opts.onClose : null;
    this.onExploreCountry = typeof opts.onExploreCountry === 'function' ? opts.onExploreCountry : null;
    this.onBridgeChange = typeof opts.onBridgeChange === 'function' ? opts.onBridgeChange : null;
    this.onExpandedChange = typeof opts.onExpandedChange === 'function' ? opts.onExpandedChange : null;
    this.onLayoutChange = typeof opts.onLayoutChange === 'function' ? opts.onLayoutChange : null;

    this._countryByIso2 = new Map();
    this._countries = [];
    this._searchIndex = [];
    this._indexCountries(opts.countries);

    // Core UI state
    this._open = false;
    this._expanded = false;
    this._sheetDrag = null;
    this._isSheetDragging = false;
    this._suppressHandleClickUntil = 0;
    this._suppressHeaderClickUntil = 0;
    this._sheetSnapUntil = 0;
    this._sheetSnapTimer = null;
    this._isoA = null;
    this._isoB = null;
    this._previousIsoB = null;
    this._awaitingSecond = false;
    this._distanceKm = null;
    this._searchQuery = '';
    this._searchResults = [];
    this._highlightIdx = 0;

    // Audio / speech / timer state
    this._audioToken = 0;
    this._playingMusicSide = null;
    this._playingSpeechSide = null;
    this._clockTimer = null;
    this._audioFallbackTimer = null;
    this._swapAnimTimer = null;
    this._disposed = false;

    // Bound event handlers for clean disposal
    this._boundPanelClickCapture = this._handlePanelClickCapture.bind(this);
    this._boundPanelClick = this._handlePanelClick.bind(this);
    this._boundPanelInput = this._handlePanelInput.bind(this);
    this._boundPanelKeydown = this._handlePanelKeydown.bind(this);
    this._boundPanelPointerDown = this._handlePanelPointerDown.bind(this);
    this._boundPanelTransitionEnd = this._handlePanelTransitionEnd.bind(this);
    this._boundDocKeydown = this._handleDocumentKeydown.bind(this);

    this.panelEl = null;
    this._mountShell();
  }

  get sheetExpanded() {
    return this._expanded;
  }

  set sheetExpanded(val) {
    this._expanded = Boolean(val);
  }

  // --------------------------------------------------------------------------
  // Country Indexing & Lookup
  // --------------------------------------------------------------------------

  _indexCountries(rawCountries) {
    this._countryByIso2.clear();
    const list = [];

    if (rawCountries instanceof Map) {
      for (const [k, v] of rawCountries.entries()) {
        if (!v || typeof v !== 'object') continue;
        const iso2 = String(v.iso2 || v.code || k || '').trim().toUpperCase();
        if (!iso2) continue;
        const normalized = v.iso2 === iso2 ? v : { ...v, iso2 };
        this._countryByIso2.set(iso2, normalized);
        list.push(normalized);
      }
    } else if (Array.isArray(rawCountries)) {
      for (const item of rawCountries) {
        if (!item || typeof item !== 'object') continue;
        const iso2 = String(item.iso2 || item.code || item.cca2 || '').trim().toUpperCase();
        if (!iso2) continue;
        const normalized = item.iso2 === iso2 ? item : { ...item, iso2 };
        this._countryByIso2.set(iso2, normalized);
        list.push(normalized);
      }
    } else if (rawCountries && typeof rawCountries === 'object') {
      const source = Array.isArray(rawCountries.countries)
        ? rawCountries.countries
        : Object.values(rawCountries);
      for (const item of source) {
        if (!item || typeof item !== 'object') continue;
        const iso2 = String(item.iso2 || item.code || item.cca2 || '').trim().toUpperCase();
        if (!iso2) continue;
        const normalized = item.iso2 === iso2 ? item : { ...item, iso2 };
        this._countryByIso2.set(iso2, normalized);
        list.push(normalized);
      }
    }

    list.sort((a, b) => String(a.name || a.iso2).localeCompare(String(b.name || b.iso2)));
    this._countries = list;
    this._searchIndex = list.map((c) => {
      const capital = getCapitalName(c);
      return {
        country: c,
        iso2: c.iso2,
        iso2Low: c.iso2.toLowerCase(),
        iso3Low: String(c.iso3 || '').toLowerCase(),
        nameNorm: normalizeSearchStr(c.name),
        officialNorm: normalizeSearchStr(c.officialName),
        capitalNorm: normalizeSearchStr(capital),
        endonymNorm: normalizeSearchStr(`${c.endonym || ''} ${c.romanizedEndonym || ''}`),
        regionNorm: normalizeSearchStr(`${c.continent || ''} ${c.region || ''} ${c.subregion || ''}`)
      };
    });
  }

  _normalizeIso(isoOrCountry) {
    if (!isoOrCountry) return null;
    if (typeof isoOrCountry === 'object') {
      return String(isoOrCountry.iso2 || isoOrCountry.code || '').trim().toUpperCase() || null;
    }
    return String(isoOrCountry).trim().toUpperCase() || null;
  }

  _getCountry(iso2) {
    if (!iso2) return null;
    return this._countryByIso2.get(String(iso2).toUpperCase()) || null;
  }

  _getGeoSource() {
    return this.geoData || this.globe?.geoByIso || null;
  }

  // --------------------------------------------------------------------------
  // Shell Mounting & Lifecycle
  // --------------------------------------------------------------------------

  _mountShell() {
    if (typeof document === 'undefined' || !this.container) return;
    const panel = document.createElement('aside');
    panel.className = 'compare-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', 'Compare Two Nations');
    panel.setAttribute('aria-hidden', 'true');

    panel.addEventListener('click', this._boundPanelClickCapture, true);
    panel.addEventListener('click', this._boundPanelClick);
    panel.addEventListener('input', this._boundPanelInput);
    panel.addEventListener('keydown', this._boundPanelKeydown);
    panel.addEventListener('pointerdown', this._boundPanelPointerDown);
    panel.addEventListener('transitionend', this._boundPanelTransitionEnd);
    document.addEventListener?.('keydown', this._boundDocKeydown);

    this.container.appendChild(panel);
    this.panelEl = panel;
  }

  _setBodyClasses(open, expanded) {
    if (typeof document === 'undefined' || !document.body?.classList) return;
    document.body.classList.toggle('compare-open', Boolean(open));
    document.body.classList.toggle('compare-expanded', Boolean(open && expanded));
  }

  _notifyBridge(isoA, isoB) {
    if (this.onBridgeChange) {
      try {
        this.onBridgeChange(isoA, isoB);
      } catch {
        // Keep UI resilient if external callback throws
      }
      return;
    }
    if (this.globe) {
      try {
        if (isoA && isoB) {
          this.globe.setComparisonBridge?.(isoA, isoB);
        } else {
          this.globe.clearComparisonBridge?.();
        }
      } catch {
        // Ignore bridge errors in headless/test contexts
      }
    }
  }

  _computeCurrentDistance() {
    const cA = this._getCountry(this._isoA);
    const cB = this._getCountry(this._isoB);
    if (!cA || !cB) return null;
    const pA = getCountryCoords(cA);
    const pB = getCountryCoords(cB);
    return Math.round(haversineKm(pA.lat, pA.lon, pB.lat, pB.lon));
  }

  // --------------------------------------------------------------------------
  // Public API
  // --------------------------------------------------------------------------

  /**
   * Open the Side-by-Side Nation Comparison Panel.
   * If isoB is null/omitted, enters the "Pick a Second Nation" state.
   */
  open(isoA, isoB = null) {
    if (this._disposed) return false;
    const codeA = this._normalizeIso(isoA);
    const countryA = this._getCountry(codeA);
    if (!countryA) return false;

    const rawCodeB = this._normalizeIso(isoB);
    const codeB = rawCodeB && rawCodeB !== codeA && this._getCountry(rawCodeB) ? rawCodeB : null;

    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._sheetSnapUntil = 0;

    this._stopPlayback();
    this._stopTimers();

    this._isoA = codeA;
    this._isoB = codeB;
    this._previousIsoB = null;
    this._awaitingSecond = !codeB;
    this._searchQuery = '';
    this._highlightIdx = 0;
    this._open = true;
    this._distanceKm = this._computeCurrentDistance();

    if (this.panelEl) {
      this.panelEl.classList.remove('is-sheet-dragging');
      this.panelEl.style.height = '';
      this.panelEl.style.transition = '';
      this.panelEl.classList.add('is-open');
      this.panelEl.classList.toggle('is-expanded', this._expanded);
      this.panelEl.classList.toggle('is-picking', this._awaitingSecond);
      this.panelEl.setAttribute('aria-hidden', 'false');
    }
    this._setBodyClasses(true, this._expanded);

    if (this._isoA && this._isoB) {
      this._notifyBridge(this._isoA, this._isoB);
    } else {
      this._notifyBridge(null, null);
    }

    this._render();

    if (this._isoA && this._isoB) {
      this._startClockTimer();
    } else {
      this._maybeFocusSearchInput();
    }

    return true;
  }

  /**
   * Set Nation B (ignoring self-comparison), update the 3D geodesic bridge, and render comparison.
   */
  setSecondCountry(isoB) {
    if (this._disposed || !this._open || !this._isoA) return false;
    const codeB = this._normalizeIso(isoB);
    if (!codeB || codeB === this._isoA) return false;
    if (!this._getCountry(codeB)) return false;

    this._stopPlayback();
    this._stopTimers();

    this._isoB = codeB;
    this._previousIsoB = null;
    this._awaitingSecond = false;
    this._searchQuery = '';
    this._highlightIdx = 0;
    this._distanceKm = this._computeCurrentDistance();

    this.panelEl?.classList.remove('is-picking');
    this._notifyBridge(this._isoA, this._isoB);
    this._render();
    this._startClockTimer();
    return true;
  }

  /**
   * Smoothly swap Nation A <-> Nation B and update the gold/teal geodesic bridge.
   */
  swap() {
    if (this._disposed || !this._open || !this._isoA || !this._isoB) return false;

    this._stopPlayback();
    const prevA = this._isoA;
    this._isoA = this._isoB;
    this._isoB = prevA;
    this._awaitingSecond = false;
    this._distanceKm = this._computeCurrentDistance();

    this._notifyBridge(this._isoA, this._isoB);
    this._render();
    this._startClockTimer();

    if (this.panelEl) {
      this.panelEl.classList.add('is-swapping');
      if (this._swapAnimTimer) clearTimeout(this._swapAnimTimer);
      this._swapAnimTimer = setTimeout(() => {
        this._swapAnimTimer = null;
        this.panelEl?.classList.remove('is-swapping');
      }, 260);
    }
    return true;
  }

  /**
   * Close comparison panel cleanly, clear the 3D geodesic bridge, and stop active audition audio.
   */
  close() {
    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._sheetSnapUntil = 0;
    this._stopPlayback();
    this._stopTimers();

    const wasOpen = this._open;
    this._open = false;
    this._expanded = false;
    this._isoA = null;
    this._isoB = null;
    this._previousIsoB = null;
    this._awaitingSecond = false;
    this._distanceKm = null;
    this._searchQuery = '';
    this._searchResults = [];
    this._highlightIdx = 0;

    if (this.panelEl) {
      this.panelEl.classList.remove('is-open', 'is-expanded', 'is-picking', 'is-swapping', 'is-sheet-dragging');
      this.panelEl.style.height = '';
      this.panelEl.style.transition = '';
      this.panelEl.setAttribute('aria-hidden', 'true');
      const handle = this.panelEl.querySelector?.('.compare-sheet-handle');
      if (handle) handle.setAttribute('aria-expanded', 'false');
    }
    this._setBodyClasses(false, false);

    if (wasOpen) {
      this._notifyBridge(null, null);
      try {
        this.onClose?.();
      } catch {
        // Ignore consumer callback errors
      }
    }
    return wasOpen;
  }

  isOpen() {
    return Boolean(this._open);
  }

  /**
   * True when open and waiting for a second nation (either none selected yet or user clicked "Change Nation B").
   */
  isAwaitingSecondCountry() {
    return Boolean(this._open && (this._awaitingSecond || !this._isoB));
  }

  getState() {
    return {
      open: Boolean(this._open),
      isoA: this._isoA || null,
      isoB: this._isoB || null,
      awaitingSecond: this.isAwaitingSecondCountry(),
      distanceKm: this._distanceKm != null ? Math.round(this._distanceKm) : null
    };
  }

  _getBottomSheetHeight(vh) {
    const fallback = Math.round(vh * (this.sheetExpanded ? 0.78 : 0.46));
    if (!this._open || !this.panelEl) return fallback;
    if (!this._isSheetDragging && this._sheetSnapUntil && performance.now() < this._sheetSnapUntil) {
      return fallback;
    }
    if (typeof this.panelEl.getBoundingClientRect === 'function') {
      const rect = this.panelEl.getBoundingClientRect();
      if (rect && Number.isFinite(rect.height) && rect.height >= 80 && rect.height <= vh * 0.90) {
        return Math.round(rect.height);
      }
    }
    return fallback;
  }

  /**
   * Viewport camera offset matching DossierUI.getLayoutOffsets() so the 3D globe frames
   * the glowing geodesic bridge cleanly in the unobstructed canvas area.
   */
  getLayoutOffsets() {
    if (!this._open) return { dxPx: 0, dyPx: 0 };
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = getViewportHeight();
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
   * Unobstructed globe viewport rect { left, top, right, bottom } matching DossierUI.getSafeViewportRect().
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

  /**
   * Filter candidate second nations by query (diacritic-insensitive, excluding Nation A).
   * Exposed as a clean helper for both live search UI and automated verification.
   */
  filterCountries(query, limit = 10) {
    const q = normalizeSearchStr(query);
    const excludeIso = this._isoA;
    if (!q) return [];

    const scored = [];
    for (const item of this._searchIndex) {
      if (item.iso2 === excludeIso) continue;
      let score = 0;
      if (item.iso2Low === q || item.iso3Low === q) {
        score = 120;
      } else if (item.nameNorm === q) {
        score = 115;
      } else if (item.nameNorm.startsWith(q)) {
        score = 100 - Math.min(20, item.nameNorm.length - q.length);
      } else if (item.capitalNorm.startsWith(q)) {
        score = 84;
      } else if (item.nameNorm.includes(q)) {
        score = 72;
      } else if (item.capitalNorm.includes(q)) {
        score = 60;
      } else if (item.endonymNorm.includes(q) || item.officialNorm.includes(q)) {
        score = 50;
      } else if (item.regionNorm.includes(q)) {
        score = 32;
      }
      if (score > 0) {
        scored.push({ country: item.country, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.country.name.localeCompare(b.country.name));
    return scored.slice(0, Math.max(1, limit)).map((s) => s.country);
  }

  /**
   * Compute 3 smart curated suggestions for Country A:
   *   1. Border Neighbor (or nearest maritime neighbor for island nations)
   *   2. Same-Continent Peer (contrasting geographic/population scale)
   *   3. Antipodal / Distant Contrast (far side of Earth)
   */
  getCuratedSuggestions(isoA = this._isoA) {
    const countryA = this._getCountry(isoA);
    if (!countryA || this._countries.length < 2) return [];

    const codeA = countryA.iso2;
    const coordsA = getCountryCoords(countryA);
    const used = new Set([codeA]);
    const suggestions = [];

    const distFromA = (c) => {
      const p = getCountryCoords(c);
      return Math.round(haversineKm(coordsA.lat, coordsA.lon, p.lat, p.lon));
    };

    // 1. Neighbor (land border first, else nearest maritime neighbor)
    let neighbor = null;
    let neighborTag = 'Neighbor';
    const borders = Array.isArray(countryA.borders) ? countryA.borders : [];
    const borderCountries = borders
      .map((b) => this._getCountry(b))
      .filter((c) => c && c.iso2 !== codeA);
    if (borderCountries.length) {
      borderCountries.sort((x, y) => (Number(y.population) || 0) - (Number(x.population) || 0));
      neighbor = borderCountries[0];
    } else {
      neighborTag = 'Nearest Neighbor';
      let bestDist = Infinity;
      for (const c of this._countries) {
        if (used.has(c.iso2)) continue;
        const d = distFromA(c);
        if (d < bestDist) {
          bestDist = d;
          neighbor = c;
        }
      }
    }
    if (neighbor) {
      used.add(neighbor.iso2);
      suggestions.push({
        country: neighbor,
        tag: neighborTag,
        distanceKm: distFromA(neighbor)
      });
    }

    // 2. Same-continent peer (distinct scale or notable contrast)
    const continentA = String(countryA.continent || countryA.region || '').toLowerCase();
    const sameContinent = this._countries.filter(
      (c) => !used.has(c.iso2) && String(c.continent || c.region || '').toLowerCase() === continentA
    );
    let peer = null;
    if (sameContinent.length) {
      const areaA = Math.max(1, Number(countryA.area) || 1);
      // Prefer a well-known peer with interesting area contrast (neither identical nor tiny unless needed)
      sameContinent.sort((x, y) => {
        const rx = Math.abs(Math.log10(Math.max(1, Number(x.area) || 1) / areaA));
        const ry = Math.abs(Math.log10(Math.max(1, Number(y.area) || 1) / areaA));
        const popBonusX = Math.log10(Math.max(1000, Number(x.population) || 1000)) * 0.45;
        const popBonusY = Math.log10(Math.max(1000, Number(y.population) || 1000)) * 0.45;
        return (ry + popBonusY) - (rx + popBonusX);
      });
      peer = sameContinent[0];
    } else {
      const fallback = this._countries.find((c) => !used.has(c.iso2));
      peer = fallback || null;
    }
    if (peer) {
      used.add(peer.iso2);
      suggestions.push({
        country: peer,
        tag: 'Regional Peer',
        distanceKm: distFromA(peer)
      });
    }

    // 3. Antipodal / Distant Contrast (maximum great-circle separation!)
    let farthest = null;
    let maxDist = -1;
    for (const c of this._countries) {
      if (used.has(c.iso2)) continue;
      const d = distFromA(c);
      if (d > maxDist) {
        maxDist = d;
        farthest = c;
      }
    }
    if (farthest) {
      used.add(farthest.iso2);
      suggestions.push({
        country: farthest,
        tag: maxDist >= 15000 ? 'Antipodal Contrast' : 'Distant Contrast',
        distanceKm: maxDist
      });
    }

    return suggestions;
  }

  /**
   * Clean up DOM nodes, timers, audio hooks, and global listeners.
   */
  dispose() {
    if (this._disposed) return;
    this._cancelSheetDrag();
    if (this._sheetSnapTimer) {
      clearTimeout(this._sheetSnapTimer);
      this._sheetSnapTimer = null;
    }
    this._stopPlayback();
    this._stopTimers();
    this._open = false;
    this._expanded = false;
    this._awaitingSecond = false;
    this._setBodyClasses(false, false);

    if (this.panelEl) {
      this.panelEl.removeEventListener?.('click', this._boundPanelClickCapture, true);
      this.panelEl.removeEventListener?.('click', this._boundPanelClick);
      this.panelEl.removeEventListener?.('input', this._boundPanelInput);
      this.panelEl.removeEventListener?.('keydown', this._boundPanelKeydown);
      this.panelEl.removeEventListener?.('pointerdown', this._boundPanelPointerDown);
      this.panelEl.removeEventListener?.('transitionend', this._boundPanelTransitionEnd);
      this.panelEl.remove?.();
      this.panelEl = null;
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener?.('keydown', this._boundDocKeydown);
    }

    this._disposed = true;
  }

  // --------------------------------------------------------------------------
  // Picker Mode & Portrait Sheet Controls
  // --------------------------------------------------------------------------

  _enterChangeSecondMode() {
    if (!this._open || !this._isoA) return;
    this._stopPlayback();
    this._stopTimers();
    this._previousIsoB = this._isoB;
    this._awaitingSecond = true;
    this._searchQuery = '';
    this._highlightIdx = 0;
    this.panelEl?.classList.add('is-picking');
    this._render();
    this._maybeFocusSearchInput();
  }

  _cancelChangeSecondMode() {
    if (!this._previousIsoB || !this._getCountry(this._previousIsoB)) return;
    this._isoB = this._previousIsoB;
    this._previousIsoB = null;
    this._awaitingSecond = false;
    this._searchQuery = '';
    this._distanceKm = this._computeCurrentDistance();
    this.panelEl?.classList.remove('is-picking');
    this._render();
    this._startClockTimer();
  }

  _notifyLayoutChange() {
    try {
      this.onExpandedChange?.(this._expanded);
    } catch {
      // Ignore callback error
    }
    try {
      this.onLayoutChange?.({
        open: this._open,
        expanded: this._expanded,
        dragging: this._isSheetDragging,
        offsets: this.getLayoutOffsets(),
        safeRect: this.getSafeViewportRect()
      });
    } catch {
      // Ignore callback error
    }
  }

  _setExpanded(nextExpanded, { notify = true } = {}) {
    if (!this._open) return;
    const expanded = Boolean(nextExpanded);
    this._expanded = expanded;
    this.panelEl?.classList.toggle('is-expanded', expanded);
    this._setBodyClasses(true, expanded);

    const handle = this.panelEl?.querySelector?.('.compare-sheet-handle');
    if (handle) {
      handle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    }
    const btn = this.panelEl?.querySelector?.('.compare-expand-btn');
    if (btn) {
      btn.textContent = expanded ? '⌄' : '⌃';
      btn.setAttribute('aria-label', expanded ? 'Compact comparison panel' : 'Expand comparison panel');
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      btn.title = expanded ? 'Compact' : 'Expand';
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

  _toggleExpanded() {
    if (!this._open) return;
    this._setExpanded(!this._expanded);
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
    if (this.panelEl) {
      this.panelEl.classList.remove('is-sheet-dragging');
      this.panelEl.style.height = '';
      this.panelEl.style.transition = '';
    }
  }

  _handlePanelTransitionEnd(event) {
    if (event?.target === this.panelEl && event?.propertyName === 'height' && this._open && !this._isSheetDragging) {
      this._sheetSnapUntil = 0;
      this._notifyLayoutChange();
    }
  }

  _handlePanelPointerDown(event) {
    if (!this._open || !this.panelEl || !isBottomSheetViewport()) return;
    if (event.isPrimary === false) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const handle = event.target?.closest?.('.compare-sheet-handle');
    let startedOnHandle = Boolean(handle && this.panelEl.contains(handle));
    let captureEl = startedOnHandle ? handle : null;

    if (!startedOnHandle) {
      const header = event.target?.closest?.('.compare-header');
      if (!header || !this.panelEl.contains(header)) return;
      if (event.target?.closest?.('button, a, input, select, textarea, [role="button"], [data-action]')) {
        return;
      }
      captureEl = header;
    }

    this._cancelSheetDrag();

    const vh = getViewportHeight();
    const rectH = this.panelEl.getBoundingClientRect?.().height || 0;
    const startHeight = rectH >= 80 && rectH <= vh * 0.92 ? rectH : this._getBottomSheetHeight(vh);
    const now = performance.now();

    const drag = {
      pointerId: event.pointerId,
      captureEl,
      startedOnHandle,
      startX: event.clientX,
      startY: event.clientY,
      startHeight,
      currentHeight: startHeight,
      lastY: event.clientY,
      lastTime: now,
      velocityY: 0,
      totalTravel: 0,
      engaged: false,
      lastMoveEvent: null,
      onMove: null,
      onEnd: null
    };

    const onMove = (moveEvt) => {
      if (this._sheetDrag !== drag || !this.panelEl) return;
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
        this.panelEl.classList.add('is-sheet-dragging');
        this.panelEl.style.transition = 'none';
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
      const defaultMax = Math.round(curVh * 0.88);
      let maxH = defaultMax;
      if (
        typeof document !== 'undefined' &&
        document.body?.classList?.contains('quest-active') &&
        !document.body.classList.contains('expedition-active') &&
        !document.body.classList.contains('tour-active')
      ) {
        const br = document.querySelector('#quest-banner-root .quest-banner')?.getBoundingClientRect();
        const bannerBottom = br && br.height > 0 ? Math.ceil(br.bottom) : 256;
        maxH = Math.max(260, Math.min(defaultMax, curVh - bannerBottom - 86));
      }
      const clampedH = Math.max(110, Math.min(maxH, Math.round(drag.startHeight - dy)));
      drag.currentHeight = clampedH;
      this.panelEl.style.height = `${clampedH}px`;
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
        this.close();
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
  }

  _maybeFocusSearchInput() {
    if (typeof window === 'undefined' || !this.panelEl) return;
    // Avoid popping the iPad touch keyboard automatically so users can tap directly on the 3D globe
    const isFinePointer =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: fine)').matches
        : window.innerWidth > 1024;
    if (!isFinePointer) return;
    const input = this.panelEl.querySelector('.compare-search-input');
    if (input && typeof input.focus === 'function') {
      try {
        input.focus({ preventScroll: true });
      } catch {
        input.focus();
      }
    }
  }

  // --------------------------------------------------------------------------
  // Non-Overlapping A/B Speech & Music Audition
  // --------------------------------------------------------------------------

  _stopTimers() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    if (this._audioFallbackTimer) {
      clearTimeout(this._audioFallbackTimer);
      this._audioFallbackTimer = null;
    }
    if (this._swapAnimTimer) {
      clearTimeout(this._swapAnimTimer);
      this._swapAnimTimer = null;
    }
  }

  _stopPlayback() {
    this._audioToken += 1;
    const wasActive = Boolean(this._playingMusicSide || this._playingSpeechSide);
    this._playingMusicSide = null;
    this._playingSpeechSide = null;
    if (this._audioFallbackTimer) {
      clearTimeout(this._audioFallbackTimer);
      this._audioFallbackTimer = null;
    }
    if (wasActive || this._open) {
      try {
        this.ethnoAudio?.stopMelody?.();
        if (typeof this.ethnoAudio?.stop === 'function') {
          this.ethnoAudio.stop();
        }
      } catch {
        // Ignore engine stop errors
      }
      try {
        this.speechEngine?.stop?.();
      } catch {
        // Ignore speech stop errors
      }
    }
    this._syncAudioButtons();
  }

  _playSideLanguage(side) {
    const iso = side === 'a' ? this._isoA : this._isoB;
    const country = this._getCountry(iso);
    if (!country) return;

    if (this._playingSpeechSide === side) {
      this._stopPlayback();
      return;
    }

    this._stopPlayback();
    const token = ++this._audioToken;
    this._playingSpeechSide = side;
    this._syncAudioButtons();

    const finish = () => {
      if (token !== this._audioToken) return;
      this._playingSpeechSide = null;
      this._syncAudioButtons();
    };

    try {
      this.ethnoAudio?.unlock?.();
      if (typeof this.speechEngine?.speak === 'function') {
        this.speechEngine.speak(country, { onEnd: finish });
      } else if (typeof this.speechEngine?.speakGreeting === 'function') {
        this.speechEngine.speakGreeting(country, { onEnd: finish });
      } else {
        finish();
        return;
      }
    } catch {
      finish();
      return;
    }

    this._audioFallbackTimer = setTimeout(finish, 9000);
  }

  _playSideMusic(side) {
    const iso = side === 'a' ? this._isoA : this._isoB;
    const country = this._getCountry(iso);
    if (!country) return;

    if (this._playingMusicSide === side) {
      this._stopPlayback();
      return;
    }

    this._stopPlayback();
    const token = ++this._audioToken;
    this._playingMusicSide = side;
    this._syncAudioButtons();

    const finish = () => {
      if (token !== this._audioToken) return;
      this._playingMusicSide = null;
      this._syncAudioButtons();
    };

    try {
      this.ethnoAudio?.unlock?.();
      if (typeof this.ethnoAudio?.playCountryMusic === 'function') {
        this.ethnoAudio.playCountryMusic(country, { onEnd: finish });
      } else if (typeof this.ethnoAudio?.playTraditionalMelody === 'function') {
        this.ethnoAudio.playTraditionalMelody(country, { loop: false, onEnd: finish });
      } else {
        finish();
        return;
      }
    } catch {
      finish();
      return;
    }

    const durSec = Number(country?.musicTrack?.durationSec) || 20;
    this._audioFallbackTimer = setTimeout(finish, Math.max(12000, Math.round((durSec + 3) * 1000)));
  }

  _syncAudioButtons() {
    if (!this.panelEl) return;
    const btns = this.panelEl.querySelectorAll?.('.compare-audio-btn') || [];
    for (const btn of btns) {
      const action = btn.dataset?.action;
      const side = btn.dataset?.side;
      const isPlaying =
        (action === 'hear-lang' && this._playingSpeechSide === side) ||
        (action === 'play-music' && this._playingMusicSide === side);
      btn.classList?.toggle('is-playing', isPlaying);
      btn.setAttribute?.('aria-pressed', isPlaying ? 'true' : 'false');
      const labelEl = btn.querySelector?.('.compare-audio-btn-label');
      if (labelEl) {
        const sideTag = side === 'a' ? 'A' : 'B';
        if (action === 'hear-lang') {
          labelEl.textContent = isPlaying ? `Stop ${sideTag}` : `Hear ${sideTag}`;
        } else if (action === 'play-music') {
          labelEl.textContent = isPlaying ? `Stop ${sideTag}` : `Play ${sideTag}`;
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Live Dual Clock Tick
  // --------------------------------------------------------------------------

  _startClockTimer() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    const cA = this._getCountry(this._isoA);
    const cB = this._getCountry(this._isoB);
    if (!cA || !cB || !this.panelEl) return;

    const offsetA = parseUtcOffsetHours(cA.utcOffset, getCountryCoords(cA).lon);
    const offsetB = parseUtcOffsetHours(cB.utcOffset, getCountryCoords(cB).lon);

    const tick = () => {
      if (!this._open || !this.panelEl) return;
      const now = new Date();
      const clockA = computeLocalTime(offsetA, now);
      const clockB = computeLocalTime(offsetB, now);

      const skyA = this.panelEl.querySelector?.('[data-role="clock-sky-a"]');
      const digA = this.panelEl.querySelector?.('[data-role="clock-digits-a"]');
      const skyB = this.panelEl.querySelector?.('[data-role="clock-sky-b"]');
      const digB = this.panelEl.querySelector?.('[data-role="clock-digits-b"]');

      if (skyA) skyA.textContent = clockA.isDay ? '☀' : '☾';
      if (digA) digA.textContent = clockA.shortStr;
      if (skyB) skyB.textContent = clockB.isDay ? '☀' : '☾';
      if (digB) digB.textContent = clockB.shortStr;
    };

    this._clockTimer = setInterval(tick, 1000);
  }

  // --------------------------------------------------------------------------
  // Rendering
  // --------------------------------------------------------------------------

  _render() {
    if (!this.panelEl || !this._open) return;
    if (this._sheetDrag) this._cancelSheetDrag();
    const countryA = this._getCountry(this._isoA);
    if (!countryA) return;
    const countryB = !this._awaitingSecond ? this._getCountry(this._isoB) : null;

    const headerHtml = this._renderHeaderHtml(countryA, countryB);
    const bodyHtml = countryB
      ? this._renderComparisonBodyHtml(countryA, countryB)
      : this._renderPickerBodyHtml(countryA);
    const footerHtml = this._renderFooterHtml(countryA, countryB);

    this.panelEl.innerHTML = `
      <div class="compare-sheet-handle" role="button" tabindex="0" data-action="toggle-expand" aria-label="Drag or tap to resize sheet" aria-expanded="${this._expanded ? 'true' : 'false'}" style="touch-action: none;"><span></span></div>
      ${headerHtml}
      <div class="compare-body">
        ${bodyHtml}
      </div>
      ${footerHtml}
    `;

    this._syncAudioButtons();
  }

  _renderHeaderHtml(countryA, countryB) {
    const flagA = getFlagMarkup(this.flags, countryA.iso2, countryA.name);
    const capA = getCapitalName(countryA) || countryA.continent || '';

    const nationBHtml = countryB
      ? `
        <div class="compare-nation-badge is-nation-b">
          <div class="compare-flag" aria-hidden="true">${getFlagMarkup(this.flags, countryB.iso2, countryB.name)}</div>
          <div class="compare-nation-meta">
            <div class="compare-nation-name" title="${escapeHtml(countryB.name)}">${escapeHtml(countryB.name)}</div>
            <div class="compare-nation-sub" title="${escapeHtml(getCapitalName(countryB))}">${escapeHtml(getCapitalName(countryB) || countryB.continent || '')}</div>
          </div>
        </div>
      `
      : `
        <div class="compare-nation-badge is-nation-b is-placeholder">
          <div class="compare-flag is-empty" aria-hidden="true"><span>?</span></div>
          <div class="compare-nation-meta">
            <div class="compare-nation-name">Pick Nation B</div>
            <div class="compare-nation-sub">Tap globe or search</div>
          </div>
        </div>
      `;

    const swapDisabledAttr = countryB ? '' : 'disabled aria-disabled="true"';

    return `
      <header class="compare-header">
        <div class="compare-header-top" style="touch-action: none;">
          <div class="compare-eyebrow">⚖ Compare Two Nations</div>
          <div class="compare-header-controls">
            <button type="button" class="compare-icon-btn compare-expand-btn" data-action="toggle-expand" aria-label="${this._expanded ? 'Compact comparison panel' : 'Expand comparison panel'}" aria-expanded="${this._expanded ? 'true' : 'false'}" title="${this._expanded ? 'Compact' : 'Expand'}">${this._expanded ? '⌄' : '⌃'}</button>
            <button type="button" class="compare-icon-btn compare-close-btn" data-action="close" aria-label="Close nation comparison" title="Close">×</button>
          </div>
        </div>

        <div class="compare-vs-row">
          <div class="compare-nation-badge is-nation-a">
            <div class="compare-flag" aria-hidden="true">${flagA}</div>
            <div class="compare-nation-meta">
              <div class="compare-nation-name" title="${escapeHtml(countryA.name)}">${escapeHtml(countryA.name)}</div>
              <div class="compare-nation-sub" title="${escapeHtml(capA)}">${escapeHtml(capA)}</div>
            </div>
          </div>

          <button type="button" class="compare-swap-btn" data-action="swap" ${swapDisabledAttr} aria-label="Swap Nation A and Nation B" title="Swap Nations">⇄</button>

          ${nationBHtml}
        </div>
      </header>
    `;
  }

  _renderPickerBodyHtml(countryA) {
    const suggestions = this.getCuratedSuggestions(countryA.iso2);
    const prevB = this._previousIsoB ? this._getCountry(this._previousIsoB) : null;

    const suggestionsHtml = suggestions
      .map(
        (s) => `
          <button type="button" class="compare-suggestion-btn" data-action="pick-country" data-iso="${escapeHtml(s.country.iso2)}">
            <span class="compare-result-flag" aria-hidden="true">${getFlagMarkup(this.flags, s.country.iso2, s.country.name)}</span>
            <span class="compare-suggestion-info">
              <span class="compare-suggestion-tag">${escapeHtml(s.tag)}</span>
              <span class="compare-suggestion-name">${escapeHtml(s.country.name)}</span>
              <span class="compare-suggestion-meta">${escapeHtml(getCapitalName(s.country) || s.country.continent || '')} · ${fmtNumber(s.distanceKm)} km</span>
            </span>
          </button>
        `
      )
      .join('');

    const cancelHtml = prevB
      ? `<button type="button" class="compare-action-btn is-ghost" data-action="cancel-change">Keep ${escapeHtml(prevB.name)}</button>`
      : '';

    return `
      <section class="compare-picker" aria-label="Select a second nation to compare">
        <div class="compare-picker-banner">
          <div class="compare-globe-hint">
            <span class="compare-globe-dot" aria-hidden="true"></span>
            <span>Tap any nation on the <strong>3D globe</strong> to bridge with <strong>${escapeHtml(countryA.name)}</strong> — or search below.</span>
          </div>
          ${cancelHtml}
        </div>

        <div class="compare-search-wrap">
          <span class="compare-search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            class="compare-search-input"
            value="${escapeHtml(this._searchQuery)}"
            placeholder="Search country or capital…"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="search"
            aria-label="Search for a second nation"
          />
          <button type="button" class="compare-search-clear" data-action="clear-search" aria-label="Clear search" ${this._searchQuery ? '' : 'hidden'}>×</button>
        </div>

        <div class="compare-search-results" role="listbox" aria-label="Matching nations" ${this._searchQuery ? '' : 'hidden'}>
          ${this._renderSearchResultsInnerHtml(this._searchQuery)}
        </div>

        <div class="compare-suggestions">
          <div class="compare-suggestions-title">Curated Contrasts for ${escapeHtml(countryA.name)}</div>
          <div class="compare-suggestion-list">
            ${suggestionsHtml}
          </div>
        </div>
      </section>
    `;
  }

  _renderSearchResultsInnerHtml(query) {
    const trimmed = String(query || '').trim();
    if (!trimmed) {
      this._searchResults = [];
      return '';
    }
    const matches = this.filterCountries(trimmed, 10);
    this._searchResults = matches;
    if (this._highlightIdx >= matches.length) {
      this._highlightIdx = 0;
    }
    if (!matches.length) {
      return `<div class="compare-search-empty">No matching nations for “${escapeHtml(trimmed)}”</div>`;
    }
    const coordsA = getCountryCoords(this._getCountry(this._isoA));
    return matches
      .map((c, idx) => {
        const p = getCountryCoords(c);
        const km = Math.round(haversineKm(coordsA.lat, coordsA.lon, p.lat, p.lon));
        const cap = getCapitalName(c);
        const sub = [cap, c.continent || c.region].filter(Boolean).join(' · ');
        return `
          <button
            type="button"
            role="option"
            aria-selected="${idx === this._highlightIdx ? 'true' : 'false'}"
            class="compare-result-item ${idx === this._highlightIdx ? 'is-highlighted' : ''}"
            data-action="pick-country"
            data-iso="${escapeHtml(c.iso2)}"
          >
            <span class="compare-result-flag" aria-hidden="true">${getFlagMarkup(this.flags, c.iso2, c.name)}</span>
            <span class="compare-result-info">
              <span class="compare-result-name">${escapeHtml(c.name)}</span>
              <span class="compare-result-sub">${escapeHtml(sub)}</span>
            </span>
            <span class="compare-result-dist">${fmtNumber(km)} km</span>
          </button>
        `;
      })
      .join('');
  }

  _updateSearchResultsDom() {
    if (!this.panelEl) return;
    const listEl = this.panelEl.querySelector?.('.compare-search-results');
    const clearBtn = this.panelEl.querySelector?.('.compare-search-clear');
    const hasQuery = Boolean(this._searchQuery.trim());
    if (clearBtn) clearBtn.hidden = !hasQuery;
    if (!listEl) return;
    listEl.hidden = !hasQuery;
    listEl.innerHTML = hasQuery ? this._renderSearchResultsInnerHtml(this._searchQuery) : '';
  }

  _renderComparisonBodyHtml(countryA, countryB) {
    // 1. Geodesic Distance, Flight Time & Live Dual Clocks
    const distKm = this._distanceKm ?? this._computeCurrentDistance() ?? 0;
    const distMi = Math.round(distKm * KM_TO_MILES);
    const flight = computeFlightTime(distKm);
    const timeDiff = computeTimeDifference(countryA, countryB);
    const now = new Date();
    const clockA = computeLocalTime(timeDiff.offsetA, now);
    const clockB = computeLocalTime(timeDiff.offsetB, now);
    const placeA = getPlaceLabel(countryA);
    const placeB = getPlaceLabel(countryB);

    // 2. Land Area Proportional Ratio + Optional Silhouettes
    const areaRatio = computeAreaRatio(countryA, countryB);
    const silhouettesHtml = buildSilhouettePairMarkup(countryA, countryB, this._getGeoSource());

    // 3. Population & Density Ratio
    const popRatio = computeMetricRatio(countryA.population, countryB.population, countryA.name, countryB.name);
    const popHeadline = popRatio.valid
      ? popRatio.nearlyEqual
        ? `${countryA.name} and ${countryB.name} have nearly equal populations`
        : `${popRatio.largerName} has ${popRatio.ratioLabel} the population of ${popRatio.smallerName}`
      : 'Population data unavailable';

    const densA = Number(countryA.area) > 0 ? Number(countryA.population) / Number(countryA.area) : 0;
    const densB = Number(countryB.area) > 0 ? Number(countryB.population) / Number(countryB.area) : 0;
    const densRatio = computeMetricRatio(densA, densB, countryA.name, countryB.name);
    const densNote = densRatio.valid
      ? densRatio.nearlyEqual
        ? 'Nearly equal population density'
        : `${densRatio.largerName} is ${densRatio.ratioLabel} denser`
      : '';

    // 4. Language & Greeting
    const langA = conciseOfficialLanguage(countryA);
    const langB = conciseOfficialLanguage(countryB);
    const famA = conciseLanguageFamily(countryA.languageFamily);
    const famB = conciseLanguageFamily(countryB.languageFamily);
    const greetA = extractGreetingDisplay(countryA);
    const greetB = extractGreetingDisplay(countryB);

    // 5. Music, Scale & Instruments
    const scaleA = resolveScaleName(countryA);
    const scaleB = resolveScaleName(countryB);
    const regionA = humanizeMusicRegion(countryA);
    const regionB = humanizeMusicRegion(countryB);
    const instA = extractInstrumentNames(countryA).join(' · ');
    const instB = extractInstrumentNames(countryB).join(' · ');

    // 6. Biome, Wildlife & Cuisine
    const biomeA = getBiomeDisplay(countryA);
    const biomeB = getBiomeDisplay(countryB);
    const wildA = getWildlifeDisplay(countryA);
    const wildB = getWildlifeDisplay(countryB);
    const dishA = getCuisineDisplay(countryA);
    const dishB = getCuisineDisplay(countryB);

    return `
      <section class="compare-bridge-bar" aria-label="Geodesic distance and local time difference">
        <div class="compare-bridge-stats">
          <div class="compare-bridge-stat">
            <span class="compare-bridge-label">Great-Circle Bridge</span>
            <span class="compare-bridge-value">${fmtNumber(distKm)} km</span>
            <span class="compare-bridge-sub">${fmtNumber(distMi)} mi · ${escapeHtml(placeA)} ↔ ${escapeHtml(placeB)}</span>
          </div>
          <div class="compare-bridge-stat is-flight">
            <span class="compare-bridge-label">Est. Nonstop Flight</span>
            <span class="compare-bridge-value">✈ ${escapeHtml(flight.label)}</span>
            <span class="compare-bridge-sub">~${COMMERCIAL_CRUISE_KMH} km/h cruise</span>
          </div>
        </div>

        <div class="compare-time-bridge">
          <div class="compare-clock-pair">
            <div class="compare-clock-pill is-nation-a">
              <span class="compare-clock-sky" data-role="clock-sky-a" aria-hidden="true">${clockA.isDay ? '☀' : '☾'}</span>
              <span class="compare-clock-digits" data-role="clock-digits-a">${escapeHtml(clockA.shortStr)}</span>
              <span class="compare-clock-utc">${escapeHtml(clockA.utcLabel)}</span>
            </div>
            <div class="compare-clock-pill is-nation-b">
              <span class="compare-clock-sky" data-role="clock-sky-b" aria-hidden="true">${clockB.isDay ? '☀' : '☾'}</span>
              <span class="compare-clock-digits" data-role="clock-digits-b">${escapeHtml(clockB.shortStr)}</span>
              <span class="compare-clock-utc">${escapeHtml(clockB.utcLabel)}</span>
            </div>
          </div>
          <div class="compare-time-delta">🕒 ${escapeHtml(timeDiff.label)}</div>
        </div>
      </section>

      <section class="compare-metric-card is-area" aria-label="Proportional land area comparison">
        <div class="compare-card-head">
          <h3 class="compare-card-title">Land Area &amp; Scale</h3>
          <span class="compare-ratio-pill">${escapeHtml(areaRatio.ratioLabel)}</span>
        </div>
        <div class="compare-ratio-headline">${escapeHtml(areaRatio.headline)}</div>
        <div class="compare-ratio-bar">
          <div class="compare-bar-row is-nation-a">
            <div class="compare-bar-meta">
              <span class="compare-bar-label">${escapeHtml(countryA.name)}</span>
              <span class="compare-bar-val">${escapeHtml(fmtArea(countryA.area))}</span>
            </div>
            <div class="compare-bar-track">
              <div class="compare-bar-fill is-nation-a" style="width:${areaRatio.barPctA.toFixed(1)}%" data-pct="${areaRatio.pctA.toFixed(2)}"></div>
            </div>
          </div>
          <div class="compare-bar-row is-nation-b">
            <div class="compare-bar-meta">
              <span class="compare-bar-label">${escapeHtml(countryB.name)}</span>
              <span class="compare-bar-val">${escapeHtml(fmtArea(countryB.area))}</span>
            </div>
            <div class="compare-bar-track">
              <div class="compare-bar-fill is-nation-b" style="width:${areaRatio.barPctB.toFixed(1)}%" data-pct="${areaRatio.pctB.toFixed(2)}"></div>
            </div>
          </div>
        </div>
        ${silhouettesHtml}
      </section>

      <section class="compare-metric-card is-population" aria-label="Population and density comparison">
        <div class="compare-card-head">
          <h3 class="compare-card-title">Population &amp; Density</h3>
          <span class="compare-ratio-pill">${escapeHtml(popRatio.ratioLabel)}</span>
        </div>
        <div class="compare-ratio-headline">${escapeHtml(popHeadline)}</div>
        <div class="compare-ratio-bar">
          <div class="compare-bar-row is-nation-a">
            <div class="compare-bar-meta">
              <span class="compare-bar-label">${escapeHtml(countryA.name)}</span>
              <span class="compare-bar-val" title="${escapeHtml(fmtNumber(countryA.population))} people">${escapeHtml(fmtPopulation(countryA.population))}</span>
            </div>
            <div class="compare-bar-track">
              <div class="compare-bar-fill is-nation-a" style="width:${popRatio.barPctA.toFixed(1)}%"></div>
            </div>
          </div>
          <div class="compare-bar-row is-nation-b">
            <div class="compare-bar-meta">
              <span class="compare-bar-label">${escapeHtml(countryB.name)}</span>
              <span class="compare-bar-val" title="${escapeHtml(fmtNumber(countryB.population))} people">${escapeHtml(fmtPopulation(countryB.population))}</span>
            </div>
            <div class="compare-bar-track">
              <div class="compare-bar-fill is-nation-b" style="width:${popRatio.barPctB.toFixed(1)}%"></div>
            </div>
          </div>
        </div>
        <div class="compare-density-strip">
          <div class="compare-density-item is-nation-a">
            <span class="compare-density-label">Density A</span>
            <span class="compare-density-val">${escapeHtml(fmtDensity(countryA.population, countryA.area))}</span>
          </div>
          <div class="compare-density-item is-nation-b">
            <span class="compare-density-label">Density B</span>
            <span class="compare-density-val">${escapeHtml(fmtDensity(countryB.population, countryB.area))}</span>
          </div>
          ${densNote ? `<div class="compare-density-note">${escapeHtml(densNote)}</div>` : ''}
        </div>
      </section>

      <section class="compare-metric-card is-language" aria-label="Language and greeting comparison">
        <div class="compare-card-head">
          <h3 class="compare-card-title">Language &amp; Greetings</h3>
        </div>
        <div class="compare-split-grid">
          <div class="compare-col is-nation-a">
            <div class="compare-col-title" title="${escapeHtml(countryA.officialLanguage || langA)}">${escapeHtml(langA)}</div>
            <div class="compare-col-meta" title="${escapeHtml(countryA.languageFamily || famA)}">${escapeHtml(famA)}</div>
            <div class="compare-greeting-quote" dir="${greetA.isRtl ? 'rtl' : 'auto'}">${escapeHtml(greetA.native)}</div>
            ${greetA.gloss ? `<div class="compare-greeting-gloss">${escapeHtml(greetA.gloss)}</div>` : ''}
          </div>
          <div class="compare-col is-nation-b">
            <div class="compare-col-title" title="${escapeHtml(countryB.officialLanguage || langB)}">${escapeHtml(langB)}</div>
            <div class="compare-col-meta" title="${escapeHtml(countryB.languageFamily || famB)}">${escapeHtml(famB)}</div>
            <div class="compare-greeting-quote" dir="${greetB.isRtl ? 'rtl' : 'auto'}">${escapeHtml(greetB.native)}</div>
            ${greetB.gloss ? `<div class="compare-greeting-gloss">${escapeHtml(greetB.gloss)}</div>` : ''}
          </div>
        </div>
        <div class="compare-audition-row">
          <button type="button" class="compare-audio-btn is-nation-a is-language" data-action="hear-lang" data-side="a" aria-pressed="false" aria-label="Hear greeting in ${escapeHtml(countryA.name)}">
            <span aria-hidden="true">🔊</span>
            <span class="compare-audio-btn-label">Hear A</span>
            <span class="compare-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="compare-audio-btn is-nation-b is-language" data-action="hear-lang" data-side="b" aria-pressed="false" aria-label="Hear greeting in ${escapeHtml(countryB.name)}">
            <span aria-hidden="true">🔊</span>
            <span class="compare-audio-btn-label">Hear B</span>
            <span class="compare-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
      </section>

      <section class="compare-metric-card is-music" aria-label="Musical tradition comparison">
        <div class="compare-card-head">
          <h3 class="compare-card-title">Musical Scale &amp; Instruments</h3>
        </div>
        <div class="compare-split-grid">
          <div class="compare-col is-nation-a">
            <div class="compare-col-title">${escapeHtml(scaleA)}</div>
            <div class="compare-col-meta">${escapeHtml(regionA)}</div>
            <div class="compare-col-detail">${escapeHtml(instA)}</div>
          </div>
          <div class="compare-col is-nation-b">
            <div class="compare-col-title">${escapeHtml(scaleB)}</div>
            <div class="compare-col-meta">${escapeHtml(regionB)}</div>
            <div class="compare-col-detail">${escapeHtml(instB)}</div>
          </div>
        </div>
        <div class="compare-audition-row">
          <button type="button" class="compare-audio-btn is-nation-a is-music" data-action="play-music" data-side="a" aria-pressed="false" aria-label="Play traditional music of ${escapeHtml(countryA.name)}">
            <span aria-hidden="true">🎵</span>
            <span class="compare-audio-btn-label">Play A</span>
            <span class="compare-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <button type="button" class="compare-audio-btn is-nation-b is-music" data-action="play-music" data-side="b" aria-pressed="false" aria-label="Play traditional music of ${escapeHtml(countryB.name)}">
            <span aria-hidden="true">🎵</span>
            <span class="compare-audio-btn-label">Play B</span>
            <span class="compare-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
      </section>

      <section class="compare-metric-card is-biome" aria-label="Biome, wildlife and cuisine comparison">
        <div class="compare-card-head">
          <h3 class="compare-card-title">Biome, Wildlife &amp; Cuisine</h3>
        </div>
        <div class="compare-split-grid">
          <div class="compare-col is-nation-a">
            <div class="compare-fact-list">
              <div class="compare-fact-row">
                <span class="compare-fact-label">${biomeA.icon} Biome</span>
                <span class="compare-fact-val" title="${escapeHtml(biomeA.fullLabel)}">${escapeHtml(biomeA.label)}</span>
              </div>
              <div class="compare-fact-row">
                <span class="compare-fact-label">🐾 Wildlife</span>
                <span class="compare-fact-val" title="${escapeHtml(wildA.full)}">${escapeHtml(wildA.short)}</span>
              </div>
              <div class="compare-fact-row">
                <span class="compare-fact-label">🍽 Cuisine</span>
                <span class="compare-fact-val" title="${escapeHtml(dishA.full)}">${escapeHtml(dishA.short)}</span>
              </div>
            </div>
          </div>
          <div class="compare-col is-nation-b">
            <div class="compare-fact-list">
              <div class="compare-fact-row">
                <span class="compare-fact-label">${biomeB.icon} Biome</span>
                <span class="compare-fact-val" title="${escapeHtml(biomeB.fullLabel)}">${escapeHtml(biomeB.label)}</span>
              </div>
              <div class="compare-fact-row">
                <span class="compare-fact-label">🐾 Wildlife</span>
                <span class="compare-fact-val" title="${escapeHtml(wildB.full)}">${escapeHtml(wildB.short)}</span>
              </div>
              <div class="compare-fact-row">
                <span class="compare-fact-label">🍽 Cuisine</span>
                <span class="compare-fact-val" title="${escapeHtml(dishB.full)}">${escapeHtml(dishB.short)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  _renderFooterHtml(countryA, countryB) {
    if (!countryB) {
      return `
        <footer class="compare-footer is-picking">
          <button type="button" class="compare-action-btn is-nation-a" data-action="explore-country" data-iso="${escapeHtml(countryA.iso2)}">
            Explore ${escapeHtml(countryA.name)}
          </button>
        </footer>
      `;
    }
    return `
      <footer class="compare-footer">
        <button type="button" class="compare-action-btn is-nation-a" data-action="explore-country" data-iso="${escapeHtml(countryA.iso2)}">
          Explore ${escapeHtml(countryA.name)}
        </button>
        <button type="button" class="compare-action-btn is-nation-b" data-action="explore-country" data-iso="${escapeHtml(countryB.iso2)}">
          Explore ${escapeHtml(countryB.name)}
        </button>
        <button type="button" class="compare-action-btn is-secondary" data-action="change-second">
          Change Nation B
        </button>
      </footer>
    `;
  }

  // --------------------------------------------------------------------------
  // Delegated Event Handlers
  // --------------------------------------------------------------------------

  _handlePanelClickCapture(event) {
    if (performance.now() < this._suppressHeaderClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  _handlePanelClick(event) {
    const target = event?.target?.closest?.('[data-action]');
    if (!target || !this.panelEl?.contains?.(target)) return;

    const action = target.dataset?.action;
    if (!action) return;

    if (
      action === 'toggle-expand' &&
      target.classList?.contains?.('compare-sheet-handle') &&
      performance.now() < this._suppressHandleClickUntil
    ) {
      return;
    }

    switch (action) {
      case 'close':
        this.close();
        break;
      case 'swap':
        this.swap();
        break;
      case 'toggle-expand':
        this._toggleExpanded();
        break;
      case 'pick-country': {
        const iso = target.dataset?.iso;
        if (iso) this.setSecondCountry(iso);
        break;
      }
      case 'change-second':
        this._enterChangeSecondMode();
        break;
      case 'cancel-change':
        this._cancelChangeSecondMode();
        break;
      case 'clear-search': {
        this._searchQuery = '';
        this._highlightIdx = 0;
        const input = this.panelEl.querySelector?.('.compare-search-input');
        if (input) {
          input.value = '';
          input.focus?.();
        }
        this._updateSearchResultsDom();
        break;
      }
      case 'hear-lang':
        this._playSideLanguage(target.dataset?.side === 'b' ? 'b' : 'a');
        break;
      case 'play-music':
        this._playSideMusic(target.dataset?.side === 'b' ? 'b' : 'a');
        break;
      case 'explore-country': {
        const iso = target.dataset?.iso;
        const country = this._getCountry(iso);
        if (country) {
          this._stopPlayback();
          try {
            this.onExploreCountry?.(country.iso2, country);
          } catch {
            // Ignore consumer callback errors
          }
        }
        break;
      }
      default:
        break;
    }
  }

  _handlePanelInput(event) {
    const input = event?.target;
    if (!input || !input.classList?.contains?.('compare-search-input')) return;
    this._searchQuery = String(input.value || '');
    this._highlightIdx = 0;
    this._updateSearchResultsDom();
  }

  _handlePanelKeydown(event) {
    if (event?.target?.classList?.contains?.('compare-sheet-handle')) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this._toggleExpanded();
      }
      return;
    }

    const input = event?.target;
    if (!input || !input.classList?.contains?.('compare-search-input')) return;

    if (event.key === 'ArrowDown') {
      if (this._searchResults.length) {
        event.preventDefault();
        this._highlightIdx = (this._highlightIdx + 1) % this._searchResults.length;
        this._updateSearchResultsDom();
      }
    } else if (event.key === 'ArrowUp') {
      if (this._searchResults.length) {
        event.preventDefault();
        this._highlightIdx =
          (this._highlightIdx - 1 + this._searchResults.length) % this._searchResults.length;
        this._updateSearchResultsDom();
      }
    } else if (event.key === 'Enter') {
      const picked = this._searchResults[this._highlightIdx] || this._searchResults[0];
      if (picked) {
        event.preventDefault();
        this.setSecondCountry(picked.iso2);
      }
    } else if (event.key === 'Escape') {
      if (this._searchQuery) {
        event.preventDefault();
        event.stopPropagation();
        this._searchQuery = '';
        this._highlightIdx = 0;
        input.value = '';
        this._updateSearchResultsDom();
      }
    }
  }

  _handleDocumentKeydown(event) {
    if (!this._open || event?.key !== 'Escape') return;
    // If search box has text, let _handlePanelKeydown clear it on first Escape
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    if (active?.classList?.contains?.('compare-search-input') && this._searchQuery) {
      return;
    }
    this.close();
  }
}

export default CompareUI;

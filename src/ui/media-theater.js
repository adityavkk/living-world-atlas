// Media Theater & Cartographic Travel Postcard Generator for Living World Atlas.
// Renders curated Wikimedia/NASA photography, procedural Natural Earth SVG travel
// postcards, zoom lightbox, interactive landmark pins, and an offline-safe 18s Ken Burns Cultural Showcase.

import { SCALES } from '../audio/ethno-audio.js';

const BIOME_PALETTES = {
  tropical: {
    label: 'Tropical Rainforest',
    skyTop: '#082032',
    skyMid: '#145a5e',
    skyBot: '#f0b86e',
    sun: '#ffe39f',
    hillBack: '#0f3d3e',
    hillMid: '#185449',
    hillFront: '#0b2926',
    accent: '#38d9c0',
    motif: 'tropical',
    photo: 'assets/photos/biome_tropical.jpg',
    caption: 'Lush emerald primary tropical rainforest canopy and sunlit jungle ridges'
  },
  desert: {
    label: 'Arid Desert & Oasis',
    skyTop: '#161b33',
    skyMid: '#6e3b46',
    skyBot: '#e8a25d',
    sun: '#ffdfa0',
    hillBack: '#8f4c36',
    hillMid: '#b56a3c',
    hillFront: '#5c2d20',
    accent: '#e5b869',
    motif: 'desert',
    photo: 'assets/photos/biome_desert.jpg',
    caption: 'Wind-sculpted golden sand dunes of an arid desert'
  },
  alpine: {
    label: 'High Alpine Peaks & Glacial Valleys',
    skyTop: '#0a162b',
    skyMid: '#234268',
    skyBot: '#9dc5df',
    sun: '#f7f1de',
    hillBack: '#2f4b6e',
    hillMid: '#1d324d',
    hillFront: '#101d30',
    accent: '#8ecae6',
    motif: 'alpine',
    photo: 'assets/photos/biome_alpine.jpg',
    caption: 'Snow-capped high alpine ridges reflected in a glacial mountain lake'
  },
  savanna: {
    label: 'Golden Savanna',
    skyTop: '#191930',
    skyMid: '#7d4438',
    skyBot: '#f3b75c',
    sun: '#ffe08a',
    hillBack: '#663c28',
    hillMid: '#4c2d1e',
    hillFront: '#291711',
    accent: '#f2b863',
    motif: 'savanna',
    photo: 'assets/photos/biome_savanna.jpg',
    caption: 'Sun-warmed acacia grasslands and sweeping horizon plains'
  },
  mediterranean: {
    label: 'Mediterranean Coast',
    skyTop: '#0c2340',
    skyMid: '#28668a',
    skyBot: '#f2c17d',
    sun: '#fff0b8',
    hillBack: '#214e6b',
    hillMid: '#1c3e52',
    hillFront: '#122634',
    accent: '#56cfe1',
    motif: 'coastal',
    photo: 'assets/photos/biome_mediterranean.jpg',
    caption: 'Sunlit limestone cliffs overlooking azure coastal waters'
  },
  temperate: {
    label: 'Temperate Highlands & Forests',
    skyTop: '#0b1c30',
    skyMid: '#285270',
    skyBot: '#d9b584',
    sun: '#ffebb7',
    hillBack: '#1f4552',
    hillMid: '#17363d',
    hillFront: '#0d2026',
    accent: '#5ad1b6',
    motif: 'temperate',
    photo: 'assets/photos/biome_temperate.jpg',
    caption: 'Lush emerald lakes, seasonal forests, and fertile valleys'
  },
  boreal: {
    label: 'Boreal Taiga',
    skyTop: '#071424',
    skyMid: '#16384d',
    skyBot: '#5aa69d',
    sun: '#d9f7ee',
    hillBack: '#133140',
    hillMid: '#0e2633',
    hillFront: '#081822',
    accent: '#4de1c1',
    motif: 'boreal',
    photo: 'assets/photos/biome_boreal.jpg',
    caption: 'Northern evergreen taiga forests and glacial rivers'
  },
  arctic: {
    label: 'Polar & Sub-Arctic',
    skyTop: '#050e1d',
    skyMid: '#143354',
    skyBot: '#52b8b8',
    sun: '#e3f9ff',
    hillBack: '#234c6b',
    hillMid: '#16354d',
    hillFront: '#0c2033',
    accent: '#64dfdf',
    motif: 'arctic',
    photo: 'assets/photos/biome_arctic.jpg',
    caption: 'Sculpted polar icefjords beneath luminous northern skies'
  },
  steppe: {
    label: 'Temperate Steppe & Open Grasslands',
    skyTop: '#101d34',
    skyMid: '#485d7a',
    skyBot: '#dfb57b',
    sun: '#ffebba',
    hillBack: '#565548',
    hillMid: '#3d3e34',
    hillFront: '#22241f',
    accent: '#e5b869',
    motif: 'steppe',
    photo: 'assets/photos/biome_steppe.jpg',
    caption: 'Sweeping temperate steppe and open grassland horizon'
  },
  island: {
    label: 'Oceanic Island & Reef',
    skyTop: '#061c33',
    skyMid: '#106680',
    skyBot: '#74d6c4',
    sun: '#fff1b5',
    hillBack: '#0d4f63',
    hillMid: '#123e52',
    hillFront: '#072736',
    accent: '#38d9c0',
    motif: 'island',
    photo: 'assets/photos/biome_island.jpg',
    caption: 'Crystal-clear turquoise lagoon, white coral sands, and palm shoreline'
  }
};

function escapeXml(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateText(str, maxLen) {
  const s = String(str ?? '').trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, Math.max(1, maxLen - 1)).trimEnd() + '…';
}

function normalizeBiomeKey(country) {
  const raw = String(country?.biome || country?.biomeKey || '').toLowerCase();
  if (BIOME_PALETTES[raw]) return raw;
  for (const key of Object.keys(BIOME_PALETTES)) {
    if (raw.includes(key)) return key;
  }
  const lat = Math.abs(Number(country?.lat ?? 0));
  if (lat >= 62) return 'arctic';
  if (lat >= 52) return 'boreal';
  if (country?.isIsland || (Array.isArray(country?.borders) && country.borders.length === 0 && Number(country?.area || 0) < 250000)) {
    return 'island';
  }
  if (lat <= 20) return 'tropical';
  return 'temperate';
}

function formatCoords(lat, lon) {
  const la = Number(lat);
  const lo = Number(lon);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return 'GLOBAL ATLAS EDITION';
  const ns = la >= 0 ? 'N' : 'S';
  const ew = lo >= 0 ? 'E' : 'W';
  return `${Math.abs(la).toFixed(1)}° ${ns}  ·  ${Math.abs(lo).toFixed(1)}° ${ew}`;
}

function extractOuterRings(geoEntry) {
  const polys = geoEntry?.polygons || geoEntry?.rings || geoEntry?.geometry?.coordinates;
  if (!Array.isArray(polys) || polys.length === 0) return [];
  const rings = [];
  for (const item of polys) {
    if (!Array.isArray(item) || item.length === 0) continue;
    // Check if item is a ring [[lon, lat], ...] vs polygon [ring, hole, ...]
    const first = item[0];
    if (Array.isArray(first) && typeof first[0] === 'number' && typeof first[1] === 'number') {
      if (item.length >= 3) rings.push(item);
    } else if (Array.isArray(first) && Array.isArray(first[0]) && typeof first[0][0] === 'number') {
      // Take outer ring (index 0) and any sub-rings if present
      for (const sub of item) {
        if (Array.isArray(sub) && sub.length >= 3 && Array.isArray(sub[0]) && typeof sub[0][0] === 'number') {
          rings.push(sub);
        }
      }
    }
  }
  return rings;
}

function buildSilhouetteSvg(country, geoEntry, palette) {
  const boxX = 458;
  const boxY = 74;
  const boxW = 292;
  const boxH = 264;
  const cx = boxX + boxW / 2;
  const cy = boxY + boxH / 2;

  const refLon = Number.isFinite(Number(geoEntry?.centroid?.[0]))
    ? Number(geoEntry.centroid[0])
    : Number.isFinite(Number(country?.lon ?? country?.lng))
      ? Number(country.lon ?? country.lng)
      : 0;
  const refLat = Number.isFinite(Number(geoEntry?.centroid?.[1]))
    ? Number(geoEntry.centroid[1])
    : Number.isFinite(Number(country?.lat))
      ? Number(country.lat)
      : 0;

  const capLat = Number.isFinite(Number(country?.capitalLat)) ? Number(country.capitalLat) : refLat;
  const capLon = Number.isFinite(Number(country?.capitalLon)) ? Number(country.capitalLon) : refLon;

  const rings = extractOuterRings(geoEntry);
  const cosLat = Math.max(0.28, Math.cos((refLat * Math.PI) / 180));

  const unwrapLon = (lon) => {
    let d = lon - refLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return refLon + d;
  };

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const projectedRings = [];

  for (const ring of rings) {
    const pts = [];
    // Subsample huge rings cleanly for compact, crisp postcard SVG
    const step = ring.length > 260 ? Math.ceil(ring.length / 220) : 1;
    for (let i = 0; i < ring.length; i += step) {
      const p = ring[i];
      if (!Array.isArray(p) || p.length < 2) continue;
      const x = (unwrapLon(Number(p[0])) - refLon) * cosLat;
      const y = Number(p[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      pts.push([x, y]);
    }
    if (pts.length >= 3) projectedRings.push(pts);
  }

  // Include capital in bounds if close by
  const capXRaw = (unwrapLon(capLon) - refLon) * cosLat;
  const capYRaw = capLat;

  const hasValidGeo = projectedRings.length > 0 && Number.isFinite(minX) && (maxX - minX > 0.0001 || maxY - minY > 0.0001);

  let pathsMarkup = '';
  let starX = cx;
  let starY = cy;

  if (hasValidGeo) {
    const spanX = Math.max(maxX - minX, 0.25);
    const spanY = Math.max(maxY - minY, 0.25);
    const pad = 28;
    const scale = Math.min((boxW - pad * 2) / spanX, (boxH - pad * 2) / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const toSvg = (px, py) => [
      cx + (px - midX) * scale,
      cy - (py - midY) * scale
    ];

    const dParts = [];
    for (const pts of projectedRings) {
      let seg = '';
      for (let i = 0; i < pts.length; i++) {
        const [sx, sy] = toSvg(pts[i][0], pts[i][1]);
        seg += (i === 0 ? 'M' : 'L') + sx.toFixed(1) + ',' + sy.toFixed(1);
      }
      seg += 'Z';
      dParts.push(seg);
    }

    const dAttr = dParts.join(' ');
    pathsMarkup = `
      <path d="${dAttr}" fill="url(#landGold)" fill-opacity="0.28" stroke="${palette.accent}" stroke-width="4.5" stroke-opacity="0.22" stroke-linejoin="round" />
      <path d="${dAttr}" fill="url(#landGold)" fill-opacity="0.86" stroke="#fff3d1" stroke-width="1.5" stroke-linejoin="round" />
    `;

    const [sx, sy] = toSvg(capXRaw, capYRaw);
    if (sx >= boxX + 12 && sx <= boxX + boxW - 12 && sy >= boxY + 12 && sy <= boxY + boxH - 12) {
      starX = sx;
      starY = sy;
    }
  } else {
    // Graceful cartographic medallion for microstates or missing polygon
    pathsMarkup = `
      <circle cx="${cx}" cy="${cy}" r="66" fill="url(#landGold)" fill-opacity="0.16" stroke="#e5b869" stroke-width="1.2" stroke-dasharray="4 4" />
      <circle cx="${cx}" cy="${cy}" r="36" fill="url(#landGold)" fill-opacity="0.32" stroke="#fff3d1" stroke-width="1.4" />
      <circle cx="${cx}" cy="${cy}" r="14" fill="#e5b869" fill-opacity="0.85" />
    `;
  }

  const capitalName = truncateText(
    Array.isArray(country?.capital) ? country.capital[0] : (country?.capital || ''),
    18
  );

  // Five-pointed capital star path centered at (starX, starY)
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 7.2 : 3.2;
    starPts.push(`${(starX + Math.cos(ang) * r).toFixed(1)},${(starY + Math.sin(ang) * r).toFixed(1)}`);
  }

  const labelBelow = starY < boxY + boxH - 36;
  const labelY = labelBelow ? starY + 21 : starY - 14;

  return `
    <g>
      <rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="18" fill="rgba(6, 14, 28, 0.56)" stroke="rgba(229, 184, 105, 0.36)" stroke-width="1.2" />
      <line x1="${boxX}" y1="${cy}" x2="${boxX + boxW}" y2="${cy}" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <line x1="${cx}" y1="${boxY}" x2="${cx}" y2="${boxY + boxH}" stroke="rgba(244, 239, 230, 0.08)" stroke-dasharray="3 5" />
      <circle cx="${cx}" cy="${cy}" r="110" fill="none" stroke="rgba(229, 184, 105, 0.1)" stroke-width="1" />
      ${pathsMarkup}
      <circle cx="${starX.toFixed(1)}" cy="${starY.toFixed(1)}" r="13" fill="rgba(240, 109, 91, 0.25)" stroke="#f06d5b" stroke-width="1" stroke-opacity="0.7" />
      <polygon points="${starPts.join(' ')}" fill="#f06d5b" stroke="#fff7e2" stroke-width="1" />
      ${capitalName ? `<text x="${starX.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="0.8" fill="#fff3d1">${escapeXml(capitalName.toUpperCase())}</text>` : ''}
    </g>
  `;
}

function buildLandscapeSilhouette(palette) {
  switch (palette.motif) {
    case 'desert':
      return `
        <path d="M0,360 Q140,315 290,348 T600,330 T800,352 L800,520 L0,520 Z" fill="${palette.hillBack}" opacity="0.82" />
        <path d="M0,392 Q210,340 410,388 T800,374 L800,520 L0,520 Z" fill="${palette.hillMid}" opacity="0.9" />
        <path d="M0,432 Q180,398 380,430 T800,418 L800,520 L0,520 Z" fill="${palette.hillFront}" />
      `;
    case 'alpine':
    case 'arctic':
      return `
        <path d="M0,375 L95,280 L178,342 L265,250 L360,335 L468,268 L575,340 L675,272 L800,350 L800,520 L0,520 Z" fill="${palette.hillBack}" opacity="0.85" />
        <path d="M0,405 L125,328 L215,382 L322,302 L432,386 L552,320 L665,378 L800,334 L800,520 L0,520 Z" fill="${palette.hillMid}" opacity="0.92" />
        <path d="M0,438 Q220,412 430,436 T800,425 L800,520 L0,520 Z" fill="${palette.hillFront}" />
      `;
    case 'island':
    case 'coastal':
      return `
        <path d="M0,368 Q160,330 300,364 Q440,382 590,352 Q705,332 800,360 L800,520 L0,520 Z" fill="${palette.hillBack}" opacity="0.8" />
        <path d="M0,398 Q200,384 400,398 T800,395 L800,520 L0,520 Z" fill="${palette.hillMid}" opacity="0.9" />
        <path d="M0,426 Q140,416 280,426 T560,426 T800,424 L800,520 L0,520 Z" fill="${palette.hillFront}" />
        <path d="M60,412 Q180,405 310,412" stroke="${palette.accent}" stroke-width="1.4" stroke-opacity="0.45" fill="none" />
        <path d="M460,422 Q610,414 750,421" stroke="${palette.accent}" stroke-width="1.2" stroke-opacity="0.35" fill="none" />
      `;
    default:
      return `
        <path d="M0,365 Q125,310 260,348 Q390,380 520,322 Q660,285 800,345 L800,520 L0,520 Z" fill="${palette.hillBack}" opacity="0.82" />
        <path d="M0,398 Q170,352 340,386 Q510,412 680,362 L800,380 L800,520 L0,520 Z" fill="${palette.hillMid}" opacity="0.92" />
        <path d="M0,434 Q240,410 490,432 T800,422 L800,520 L0,520 Z" fill="${palette.hillFront}" />
      `;
  }
}

function getCountryField(country, keys, fallback = '') {
  if (!country) return fallback;
  for (const k of keys) {
    const parts = k.split('.');
    let cur = country;
    for (const p of parts) {
      cur = cur?.[p];
    }
    if (typeof cur === 'string' && cur.trim()) return cur.trim();
    if (cur && typeof cur === 'object' && typeof cur.name === 'string' && cur.name.trim()) return cur.name.trim();
    if (Array.isArray(cur) && cur.length > 0 && typeof cur[0] === 'string' && cur[0].trim()) return cur[0].trim();
  }
  return fallback;
}

export function generateTravelPostcardDataUrl(country, geoEntry) {
  const biomeKey = normalizeBiomeKey(country);
  const palette = BIOME_PALETTES[biomeKey] || BIOME_PALETTES.temperate;

  const name = country?.name || 'World Atlas';
  const endonym = country?.nativeName || country?.endonym || '';
  const subregion = country?.subregion || country?.continent || country?.region || 'World Heritage';
  const capital = getCountryField(country, ['capital'], 'Capital');
  const wildlife = getCountryField(country, [
    'wonder.animal', 'wonders.animal', 'wildlife.name', 'wildlife',
    'nationalAnimal', 'animal', 'wonders.wildlife', 'explorer.wildlife', 'navigator.wildlife'
  ], palette.label);
  const landmark = getCountryField(country, [
    'wonder.landmark', 'media.photoTitle', 'landmark.name', 'landmark', 'wonders.landmark',
    'wonder.unesco', 'unesco.name', 'unesco', 'navigator.landmark'
  ], subregion);

  const titleFontSize = name.length > 22 ? 30 : name.length > 15 ? 36 : 44;
  const coordsLabel = formatCoords(country?.lat, country?.lon ?? country?.lng);
  const silhouetteSvg = buildSilhouetteSvg(country, geoEntry, palette);
  const landscapeSvg = buildLandscapeSilhouette(palette);

  const badge1 = truncateText(capital, 20);
  const badge2 = truncateText(wildlife, 22);
  const badge3 = truncateText(landmark, 24);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520" role="img" aria-label="${escapeXml(name)} Cartographic Travel Postcard">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${palette.skyTop}" />
      <stop offset="56%" stop-color="${palette.skyMid}" />
      <stop offset="100%" stop-color="${palette.skyBot}" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="28%" cy="56%" r="36%">
      <stop offset="0%" stop-color="${palette.sun}" stop-opacity="0.88" />
      <stop offset="42%" stop-color="${palette.sun}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${palette.sun}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="landGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7dca1" />
      <stop offset="55%" stop-color="#e5b869" />
      <stop offset="100%" stop-color="#b88435" />
    </linearGradient>
    <linearGradient id="bottomScrim" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#050b16" stop-opacity="0" />
      <stop offset="100%" stop-color="#050b16" stop-opacity="0.86" />
    </linearGradient>
  </defs>

  <!-- Sky & Celestial Glow -->
  <rect width="800" height="520" fill="url(#skyGrad)" />
  <rect width="800" height="520" fill="url(#sunGlow)" />
  <circle cx="222" cy="285" r="46" fill="${palette.sun}" opacity="0.84" />

  <!-- Cartographic Graticule -->
  <g stroke="rgba(244, 239, 230, 0.1)" stroke-width="1" fill="none">
    <path d="M0,130 Q400,98 800,130" />
    <path d="M0,255 Q400,235 800,255" />
    <path d="M0,380 Q400,368 800,380" />
    <path d="M160,0 Q190,260 160,520" />
    <path d="M400,0 L400,520" />
    <path d="M640,0 Q610,260 640,520" />
  </g>

  <!-- Layered Biome Horizon -->
  ${landscapeSvg}
  <rect x="0" y="340" width="800" height="180" fill="url(#bottomScrim)" />

  <!-- Decorative Atlas Border Frame -->
  <rect x="18" y="18" width="764" height="484" rx="14" fill="none" stroke="rgba(229, 184, 105, 0.55)" stroke-width="1.5" />
  <rect x="26" y="26" width="748" height="468" rx="10" fill="none" stroke="rgba(244, 239, 230, 0.16)" stroke-width="1" />

  <!-- Editorial Header (Left) -->
  <text x="50" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="700" letter-spacing="2.6" fill="#e5b869">${escapeXml(subregion.toUpperCase())}</text>
  <line x1="50" y1="88" x2="178" y2="88" stroke="#e5b869" stroke-width="1.5" stroke-opacity="0.7" />
  <text x="50" y="144" font-family="Georgia, 'Times New Roman', serif" font-size="${titleFontSize}" font-weight="700" fill="#f9f5ec">${escapeXml(truncateText(name, 26))}</text>
  ${endonym && endonym !== name
    ? `<text x="50" y="178" font-family="Georgia, system-ui, serif" font-size="21" fill="rgba(244, 239, 230, 0.86)">${escapeXml(truncateText(endonym, 28))}</text>`
    : ''}
  <text x="50" y="${endonym && endonym !== name ? 212 : 182}" font-family="ui-monospace, Menlo, monospace" font-size="11.5" letter-spacing="1.4" fill="rgba(244, 239, 230, 0.68)">${escapeXml(coordsLabel)}</text>

  <!-- Subtle Compass Rose Watermark -->
  <g transform="translate(88, 294)" opacity="0.45" stroke="#e5b869" fill="none">
    <circle r="24" stroke-width="1" />
    <circle r="16" stroke-width="0.7" stroke-dasharray="2 3" />
    <polygon points="0,-24 4,-4 0,-8 -4,-4" fill="#e5b869" />
    <polygon points="0,24 4,4 0,8 -4,4" fill="rgba(244, 239, 230, 0.6)" />
    <polygon points="24,0 4,4 8,0 4,-4" fill="rgba(244, 239, 230, 0.6)" />
    <polygon points="-24,0 -4,4 -8,0 -4,-4" fill="rgba(244, 239, 230, 0.6)" />
  </g>

  <!-- Natural Earth Country Polygon Silhouette -->
  ${silhouetteSvg}

  <!-- Bottom Vintage Callout Badges -->
  <g transform="translate(48, 418)">
    <rect x="0" y="0" width="218" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="14" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">CAPITAL</text>
    <text x="14" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${escapeXml(badge1)}</text>

    <rect x="234" y="0" width="228" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(56, 217, 192, 0.32)" stroke-width="1" />
    <text x="248" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#38d9c0">WILDLIFE &amp; BIOME</text>
    <text x="248" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${escapeXml(badge2)}</text>

    <rect x="478" y="0" width="226" height="54" rx="10" fill="rgba(8, 16, 30, 0.78)" stroke="rgba(229, 184, 105, 0.34)" stroke-width="1" />
    <text x="492" y="20" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#e5b869">ICONIC WONDER</text>
    <text x="492" y="40" font-family="Georgia, serif" font-size="14.5" fill="#f4efe6">${escapeXml(badge3)}</text>
  </g>
</svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function resolveReadableScaleName(country) {
  const direct = country?.music?.scaleName || country?.scaleName;
  if (direct && typeof direct === 'string' && !direct.includes('_')) return direct.trim();
  const scaleId = country?.scaleId || country?.scale || country?.music?.scaleId || country?.music?.scale;
  if (scaleId && SCALES?.[scaleId]?.name) {
    return SCALES[scaleId].name;
  }
  const regionLabel = country?.musicRegionLabel || country?.music?.regionLabel;
  if (regionLabel) return `${regionLabel} modes`;
  return 'traditional modal scales';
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

function buildDocumentaryChapters(country, slides, depthTier, isRepresentative = false) {
  const name = country?.name || 'this nation';
  const capital = getCountryField(country, ['capital'], 'its capital');
  const region = country?.subregion || country?.continent || 'this region';
  const biomeKey = normalizeBiomeKey(country);
  const biomeLabel = country?.biomeLabel || BIOME_PALETTES[biomeKey]?.label || 'distinctive landscapes';
  const isRep = Boolean(
    isRepresentative ||
    country?.media?.isRepresentativeLandscape ||
    String(slides?.[0]?.src || '').includes('biome_')
  );
  const repPhotoCaption = slides?.[0]?.caption || `Representative regional landscape — ${BIOME_PALETTES[biomeKey]?.caption || biomeLabel.toLowerCase()}`;

  const w = country?.wonder || country?.wonders || {};
  const wildlife = getCountryField(country, [
    'wonder.animal', 'wonders.animal', 'wildlife.name', 'wildlife', 'nationalAnimal', 'animal'
  ], `${biomeLabel.toLowerCase()} fauna`);
  const cuisine = getCountryField(country, [
    'wonder.dish', 'wonders.dish', 'cuisine.name', 'cuisine', 'dish', 'food'
  ], `${name} culinary heritage`);
  const landmark = getCountryField(country, [
    'wonder.landmark', 'wonders.landmark', 'media.photoTitle', 'landmark.name', 'landmark'
  ], slides[0]?.title || name);
  const festival = getCountryField(country, [
    'wonder.festival', 'wonders.festival', 'festival'
  ], '');
  const explorerFact = getCountryField(country, [
    'wonder.explorerFact', 'wonders.explorerFact', 'didYouKnow', 'funFact'
  ], '');
  const navigatorSummary = getCountryField(country, [
    'wonder.navigatorSummary', 'wonders.navigatorSummary', 'summary'
  ], '');
  const scholarNote = getCountryField(country, [
    'wonder.scholarNote', 'wonders.scholarNote', 'scholar.summary'
  ], '');
  const unesco = getCountryField(country, [
    'wonder.unesco', 'wonders.unesco', 'unesco'
  ], '');

  const scaleName = resolveReadableScaleName(country);
  const instruments = Array.isArray(country?.instruments) && country.instruments.length
    ? country.instruments
    : Array.isArray(country?.music?.instruments)
      ? country.music.instruments
      : [];
  const leadInstrument = typeof instruments[0] === 'string'
    ? instruments[0]
    : (instruments[0]?.name || 'traditional acoustic ensembles');

  if (depthTier === 'explorer') {
    return [
      {
        label: isRep ? 'I. Nature' : 'I. Wonder',
        caption: isRep
          ? truncateText(`${repPhotoCaption}. ${explorerFact || `Explore ${name}'s ${biomeLabel.toLowerCase()} across ${region}!`}`, 175)
          : (explorerFact
              ? `${truncateText(explorerFact, 165)}`
              : `Welcome to ${name}! Explore ${landmark} — one of the most unforgettable sights in ${region}.`)
      },
      {
        label: 'II. Wildlife & Taste',
        caption: `Across ${name}'s ${biomeLabel.toLowerCase()}, watch for ${wildlife} and taste favorites like ${cuisine}!`
      },
      {
        label: 'III. Music & Map',
        caption: festival
          ? `From ${capital} to ${festival}, hear the ${leadInstrument} carry ${name}'s joyful sound.`
          : `From the capital of ${capital}, listen as the ${leadInstrument} brings ${name}'s story to life.`
      }
    ];
  }

  if (depthTier === 'scholar') {
    const areaNum = Number(country?.area || 0);
    const popNum = Number(country?.population || 0);
    const density = areaNum > 0 && popNum > 0 ? Math.round(popNum / areaNum) : null;
    const densityNote = density ? ` (${density.toLocaleString()} inhabitants/km²)` : '';
    const langFamily = country?.languageFamily ? ` within the ${country.languageFamily} linguistic sphere` : '';
    return [
      {
        label: 'I. Monograph',
        caption: isRep
          ? truncateText(`${repPhotoCaption}. ${scholarNote || `${biomeLabel} shapes the geography of ${name} in ${region}${unesco ? `, recognized via ${unesco}` : ''}.`}`, 190)
          : (scholarNote
              ? truncateText(scholarNote, 185)
              : `${landmark} anchors the architectural and cultural landscape of ${name} in ${region}${unesco ? `, recognized via ${unesco}` : ''}.`)
      },
      {
        label: 'II. Biogeography',
        caption: `Shaped by ${biomeLabel.toLowerCase()}, ${name} sustains ${wildlife} alongside gastronomic lineages exemplified by ${cuisine}${festival ? ` and seasonal rites such as ${festival}` : ''}.`
      },
      {
        label: 'III. Ethnomusicology',
        caption: `Administered from ${capital}${densityNote}${langFamily}, its sonic tradition revolves around ${scaleName} voiced on ${leadInstrument}.`
      }
    ];
  }

  // Navigator (default)
  return [
    {
      label: isRep ? 'I. Landscape' : 'I. Landmark',
      caption: isRep
        ? truncateText(`${repPhotoCaption}. ${navigatorSummary || `Journey across ${name}'s ${biomeLabel.toLowerCase()} in ${region}.`}`, 185)
        : (navigatorSummary
            ? truncateText(navigatorSummary, 175)
            : `Journey into ${name}: ${landmark} stands as a defining landmark across ${region}.`)
    },
    {
      label: 'II. Culture & Nature',
      caption: festival
        ? `Home to ${wildlife}, celebrated dishes like ${cuisine}, and vibrant traditions such as ${festival}.`
        : `Shaped by ${biomeLabel.toLowerCase()}, ${name} is celebrated for ${wildlife} and iconic flavors like ${cuisine}.`
    },
    {
      label: 'III. Soundscape',
      caption: `Centered on ${capital}, ${name}'s musical heritage resonates through ${leadInstrument} tuned in ${scaleName}.`
    }
  ];
}

export class MediaTheater {
  constructor({ ethnoAudio = null, onSelectLandmark = null } = {}) {
    this.ethnoAudio = ethnoAudio;
    this.onSelectLandmark = onSelectLandmark;
    this._timerId = null;
    this._rafId = null;
    this._playing = false;
    this._elapsedMs = 0;
    this._durationMs = 18000;
    this._lastTick = 0;
    this._activeSlideIndex = 0;
    this._slides = [];
    this._chapters = [];
    this._country = null;
    this._postcardUrl = '';
    this._container = null;
    this._lightboxEl = null;
    this._keyHandler = null;
    this._stageSwipe = null;
    this._lightboxSwipe = null;
  }

  stop() {
    this._playing = false;
    if (this._timerId) {
      clearInterval(this._timerId);
      this._timerId = null;
    }
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._stageSwipe?.abort?.();
    this._closeLightbox();
  }

  renderInto(containerEl, country, geoEntry, depthTier = 'navigator', opts = {}) {
    this.stop();
    this._stageSwipe?.destroy?.();
    this._stageSwipe = null;
    if (!containerEl || !country) return;

    const selectLandmarkCb = opts.onSelectLandmark || this.onSelectLandmark;

    this._container = containerEl;
    this._country = country;
    this._elapsedMs = 0;
    this._activeSlideIndex = 0;

    const biomeKey = normalizeBiomeKey(country);
    const biomeMeta = BIOME_PALETTES[biomeKey] || BIOME_PALETTES.temperate;
    const postcardUrl = generateTravelPostcardDataUrl(country, geoEntry);
    this._postcardUrl = postcardUrl;

    const heroSrc = country.media?.photoFile || country.media?.photo?.file || biomeMeta.photo || postcardUrl;
    const isRepresentative = Boolean(country.media?.isRepresentativeLandscape) || String(heroSrc || '').includes('biome_');
    const heroTitle = isRepresentative
      ? (country.media?.photoTitle || biomeMeta.label || 'Representative Regional Landscape')
      : (country.media?.photoTitle || country.media?.photo?.title || getCountryField(country, ['wonder.landmark', 'landmark.name', 'landmark'], country.name));
    const heroCaption = isRepresentative
      ? (country.media?.photoCaption || `Representative regional landscape — ${biomeMeta.caption}`)
      : (country.media?.photoCaption || country.media?.photo?.caption || `Iconic cultural and natural landmark of ${country.name}`);
    const heroArtist = country.media?.photoArtist || country.media?.photo?.artist || 'Wikimedia Commons / NASA';
    const heroLicense = country.media?.photoLicense || country.media?.photo?.license || 'Open License';
    const heroSourceHost = country.media?.photoSourceHost || 'Wikimedia Commons';
    const heroCredit = country.media?.photoCredit || `${heroArtist} · ${heroLicense} · ${heroSourceHost}`;

    const biomeSrc = country.media?.secondaryBiomePhoto || country.media?.biome?.file || biomeMeta.photo || postcardUrl;
    const biomeTitle = country.media?.biomeTitle || biomeMeta.label;
    const biomeCaption = country.media?.biomeCaption || biomeMeta.caption;
    const biomeCredit = country.media?.biomeCredit || country.media?.biomeArtist || 'Wikimedia Commons · CC BY-SA';

    this._slides = [
      {
        id: 'hero',
        shortLabel: isRepresentative ? 'Landscape' : 'Landmark',
        badge: isRepresentative ? 'REGIONAL LANDSCAPE · REPRESENTATIVE' : 'LANDMARK PHOTO',
        src: heroSrc,
        title: heroTitle,
        caption: heroCaption,
        credit: heroCredit,
        kbClass: 'kb-pan-right'
      }
    ];

    if (!isRepresentative) {
      this._slides.push({
        id: 'biome',
        shortLabel: 'Biome',
        badge: 'REGIONAL BIOME',
        src: biomeSrc,
        title: biomeTitle,
        caption: biomeCaption,
        credit: biomeCredit,
        kbClass: 'kb-zoom-in'
      });
    }

    this._slides.push({
      id: 'postcard',
      shortLabel: 'Postcard',
      badge: 'TRAVEL POSTCARD',
      src: postcardUrl,
      title: `${country.name} — Atlas Edition`,
      caption: `Illustrated cartographic silhouette of ${country.name} featuring its Natural Earth border and capital locator.`,
      credit: 'Living World Atlas · Natural Earth Vector Edition',
      kbClass: 'kb-pan-left'
    });

    this._chapters = buildDocumentaryChapters(country, this._slides, depthTier, isRepresentative);

    containerEl.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'media-theater';

    // 1. Main visual stage
    const stage = document.createElement('div');
    stage.className = 'media-stage';
    stage.style.touchAction = 'pan-y';

    const img = document.createElement('img');
    img.className = 'media-stage-img';
    img.alt = this._slides[0].title;
    img.decoding = 'async';
    img.draggable = false;
    this._attachSafeFallback(img, () => this._handleSlideOfflineFallback(this._activeSlideIndex));

    const badge = document.createElement('div');
    badge.className = 'media-stage-badge';
    badge.textContent = `1 / ${this._slides.length} · ${this._slides[0].badge}`;

    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'media-zoom-btn';
    zoomBtn.style.touchAction = 'manipulation';
    zoomBtn.title = 'Expand photograph';
    zoomBtn.setAttribute('aria-label', 'Expand photograph');
    zoomBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    zoomBtn.addEventListener('click', () => this._openLightbox(this._activeSlideIndex));

    // Documentary subtitle overlay (shown during Showcase playback)
    const subtitleOverlay = document.createElement('div');
    subtitleOverlay.className = 'filmstrip-subtitle-overlay';
    subtitleOverlay.hidden = true;

    const chapterTag = document.createElement('span');
    chapterTag.className = 'filmstrip-chapter-tag';
    const subtitleText = document.createElement('p');
    subtitleText.className = 'filmstrip-subtitle-text';
    subtitleOverlay.append(chapterTag, subtitleText);

    stage.append(img, badge, zoomBtn, subtitleOverlay);

    // 1-finger horizontal swipe navigation on inline gallery stage (preserves vertical dossier scroll)
    this._stageSwipe = this._attachHorizontalSwipe(stage, {
      getImageEl: () => (this._playing ? null : img),
      canSwipe: () => this._slides.length > 1,
      onSwipeNext: () => this._stepInlineSlide(1),
      onSwipePrev: () => this._stepInlineSlide(-1)
    });

    // Clean tap on gallery photograph opens fullscreen lightbox (capture guard blocks tap right after swipe)
    stage.addEventListener('click', (e) => {
      if (e.target === img) {
        this._openLightbox(this._activeSlideIndex);
      }
    });

    // Caption & attribution bar
    const captionBar = document.createElement('div');
    captionBar.className = 'media-caption-bar';
    const capTitle = document.createElement('div');
    capTitle.className = 'media-caption-title';
    const capDesc = document.createElement('div');
    capDesc.className = 'media-caption-desc';
    const capCredit = document.createElement('div');
    capCredit.className = 'media-caption-credit';
    capCredit.dataset.role = 'media-credit';
    captionBar.append(capTitle, capDesc, capCredit);

    // 2. Slide thumbnail selector strip
    const thumbsRow = document.createElement('div');
    thumbsRow.className = 'media-thumbs-row';
    thumbsRow.style.gridTemplateColumns = `repeat(${this._slides.length}, minmax(0, 1fr))`;
    const thumbImgs = [];
    const thumbBtns = this._slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'media-thumb-btn' + (idx === 0 ? ' is-active' : '');
      btn.style.touchAction = 'manipulation';
      btn.dataset.slideIndex = String(idx);
      btn.setAttribute('aria-label', `View slide ${idx + 1} of ${this._slides.length}: ${slide.shortLabel} — ${slide.title}`);
      btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');

      const tImg = document.createElement('img');
      tImg.className = 'media-thumb-img';
      tImg.alt = slide.shortLabel;
      tImg.dataset.fallbackApplied = slide.id === 'postcard' ? '1' : '0';
      this._attachSafeFallback(tImg, () => this._handleSlideOfflineFallback(idx));
      thumbImgs.push(tImg);

      const tLbl = document.createElement('span');
      tLbl.className = 'media-thumb-label';
      tLbl.textContent = slide.shortLabel;

      btn.append(tImg, tLbl);
      btn.addEventListener('click', () => {
        if (this._playing) {
          this._elapsedMs = idx * (this._durationMs / this._slides.length);
          this._lastTick = performance.now();
        }
        this._selectSlide(idx);
      });
      thumbsRow.appendChild(btn);
      return btn;
    });

    // 3. Atlas Filmstrip Documentary Player
    const filmstrip = document.createElement('div');
    filmstrip.className = 'filmstrip-card';

    const filmHead = document.createElement('div');
    filmHead.className = 'filmstrip-header';

    const filmMeta = document.createElement('div');
    filmMeta.className = 'filmstrip-meta';
    const filmEyebrow = document.createElement('span');
    filmEyebrow.className = 'filmstrip-eyebrow';
    filmEyebrow.textContent = 'ATLAS FILMSTRIP · 18S SHOWCASE';
    const filmTitle = document.createElement('div');
    filmTitle.className = 'filmstrip-title';
    filmTitle.textContent = `Cultural Documentary: ${country.name}`;
    filmMeta.append(filmEyebrow, filmTitle);

    const filmControls = document.createElement('div');
    filmControls.className = 'filmstrip-controls';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'filmstrip-play-btn';
    playBtn.style.touchAction = 'manipulation';
    playBtn.dataset.action = 'watch-showcase';
    playBtn.setAttribute('aria-label', `Watch cultural showcase for ${country.name}`);
    playBtn.innerHTML = '<span class="btn-icon">▶</span><span>Watch Showcase</span>';

    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'filmstrip-icon-btn';
    replayBtn.style.touchAction = 'manipulation';
    replayBtn.title = 'Replay Showcase';
    replayBtn.setAttribute('aria-label', 'Replay Showcase');
    replayBtn.innerHTML = '↺';

    filmControls.append(playBtn, replayBtn);
    filmHead.append(filmMeta, filmControls);

    // Chapter indicator pills + progress bar
    const progressWrap = document.createElement('div');
    progressWrap.className = 'filmstrip-progress-wrap';

    const progressTrack = document.createElement('div');
    progressTrack.className = 'filmstrip-progress-track';
    const progressFill = document.createElement('div');
    progressFill.className = 'filmstrip-progress-fill';
    progressTrack.appendChild(progressFill);

    const filmFooter = document.createElement('div');
    filmFooter.className = 'filmstrip-footer';

    const chaptersEl = document.createElement('div');
    chaptersEl.className = 'filmstrip-chapters';
    const chapterDots = this._chapters.map((ch, i) => {
      const sp = document.createElement('span');
      sp.className = 'filmstrip-chapter-pill' + (i === 0 ? ' is-current' : '');
      sp.textContent = ch.label;
      chaptersEl.appendChild(sp);
      return sp;
    });

    const timeEl = document.createElement('span');
    timeEl.className = 'filmstrip-time';
    timeEl.textContent = '0:00 / 0:18';

    filmFooter.append(chaptersEl, timeEl);
    progressWrap.append(progressTrack, filmFooter);
    filmstrip.append(filmHead, progressWrap);

    wrap.append(stage, captionBar, thumbsRow, filmstrip);

    // 4. Interactive Country Landmarks Pin Strip (fly straight to 3D pins from Gallery)
    const landmarks = Array.isArray(country.landmarks) ? country.landmarks : [];
    if (landmarks.length > 0 && typeof selectLandmarkCb === 'function') {
      const lmSection = document.createElement('div');
      lmSection.className = 'media-landmarks-card';

      const lmHead = document.createElement('div');
      lmHead.className = 'card-header-row';
      lmHead.innerHTML = `
        <span class="card-eyebrow">3D GLOBE LANDMARK PINS</span>
        <span class="card-count-badge">${landmarks.length} sight${landmarks.length === 1 ? '' : 's'}</span>
      `;

      const lmList = document.createElement('div');
      lmList.className = 'media-landmarks-list';

      landmarks.forEach((lm, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'media-landmark-btn';
        btn.style.touchAction = 'manipulation';
        btn.dataset.landmarkIndex = String(idx);
        btn.setAttribute('aria-label', `Fly to ${lm.name || `Landmark ${idx + 1}`} on 3D globe`);
        const icon = lm.icon || getLandmarkCategoryIcon(lm.category || lm.type);
        const subtitle = depthTier === 'explorer'
          ? (lm.explorerFact || lm.tagline || lm.region || lm.category || 'Tap to fly here on the 3D globe')
          : (lm.region || lm.era || lm.category || (lm.unesco ? 'UNESCO World Heritage' : 'Tap to fly to 3D pin'));
        btn.innerHTML = `
          <span class="media-lm-icon" aria-hidden="true">${icon}</span>
          <span class="media-lm-body">
            <span class="media-lm-name">${escapeXml(lm.name || `Landmark ${idx + 1}`)}${lm.unesco ? ' <span class="lm-unesco-dot" title="UNESCO Heritage">★</span>' : ''}</span>
            <span class="media-lm-sub">${escapeXml(truncateText(subtitle, 64))}</span>
          </span>
          <span class="media-lm-go" aria-hidden="true">↗</span>
        `;
        btn.addEventListener('click', () => {
          selectLandmarkCb(lm, idx);
        });
        lmList.appendChild(btn);
      });

      lmSection.append(lmHead, lmList);
      wrap.appendChild(lmSection);
    }

    containerEl.appendChild(wrap);

    this._els = {
      img,
      badge,
      capTitle,
      capDesc,
      capCredit,
      thumbBtns,
      thumbImgs,
      subtitleOverlay,
      chapterTag,
      subtitleText,
      playBtn,
      progressFill,
      chapterDots,
      timeEl,
      stage
    };

    // Load thumbnails after _els is wired so any immediate offline fallback updates stage credit cleanly
    this._slides.forEach((slide, idx) => {
      if (thumbImgs[idx]) {
        thumbImgs[idx].src = slide.src;
      }
    });

    this._selectSlide(0);

    playBtn.addEventListener('click', () => {
      if (this._playing) {
        this._pauseFilmstrip();
      } else {
        this._startFilmstrip(this._elapsedMs >= this._durationMs);
      }
    });

    replayBtn.addEventListener('click', () => {
      this._startFilmstrip(true);
    });
  }

  _getSlideDisplay(slide) {
    if (slide?._offlineFallback) {
      const name = this._country?.name || 'World Atlas';
      return {
        src: this._postcardUrl || slide.src,
        badge: 'TRAVEL POSTCARD · OFFLINE FALLBACK',
        title: `Illustrated Atlas Travel Postcard — ${name}`,
        caption: `Offline illustrated travel postcard for ${name} featuring its Natural Earth border and capital locator.`,
        credit: 'Illustrated Atlas Travel Postcard · Offline Fallback'
      };
    }
    return {
      src: slide.src,
      badge: slide.badge,
      title: slide.title,
      caption: slide.caption,
      credit: slide.credit
    };
  }

  _handleSlideOfflineFallback(index) {
    const slide = this._slides[index];
    if (!slide || slide.id === 'postcard') return;
    slide._offlineFallback = true;
    const display = this._getSlideDisplay(slide);

    if (this._els && index === this._activeSlideIndex) {
      const { img, badge, capTitle, capDesc, capCredit } = this._els;
      if (this._postcardUrl && img.src !== this._postcardUrl) {
        img.dataset.fallbackApplied = '1';
        img.src = this._postcardUrl;
      }
      img.alt = display.title;
      badge.textContent = `${index + 1} / ${this._slides.length} · ${display.badge}`;
      capTitle.textContent = display.title;
      capDesc.textContent = display.caption;
      capCredit.textContent = display.credit;
    }

    const thumbImg = this._els?.thumbImgs?.[index];
    if (thumbImg && this._postcardUrl && thumbImg.dataset.fallbackApplied !== '1') {
      thumbImg.dataset.fallbackApplied = '1';
      thumbImg.src = this._postcardUrl;
    }
  }

  _attachSafeFallback(imgEl, onFallback = null) {
    imgEl.addEventListener('error', () => {
      if (imgEl.dataset.fallbackApplied === '1') return;
      imgEl.dataset.fallbackApplied = '1';
      if (this._postcardUrl) {
        imgEl.src = this._postcardUrl;
      }
      if (typeof onFallback === 'function') {
        onFallback();
      }
    });
  }

  _updateChapterIndicator(chapterIdx) {
    if (!this._els) return;
    const safeIdx = Math.max(0, Math.min(this._chapters.length - 1, chapterIdx));
    const { chapterDots, chapterTag, subtitleText } = this._els;
    chapterDots.forEach((d, i) => d.classList.toggle('is-current', i === safeIdx));
    const chapter = this._chapters[safeIdx];
    if (chapter) {
      chapterTag.textContent = chapter.label;
      subtitleText.textContent = chapter.caption;
    }
  }

  _selectSlide(index) {
    if (!this._els || !this._slides[index]) return;
    this._activeSlideIndex = index;
    const slide = this._slides[index];
    const display = this._getSlideDisplay(slide);
    const { img, badge, capTitle, capDesc, capCredit, thumbBtns } = this._els;

    img.dataset.fallbackApplied = (slide.id === 'postcard' || slide._offlineFallback) ? '1' : '0';
    img.src = display.src;
    img.alt = display.title;
    badge.textContent = `${index + 1} / ${this._slides.length} · ${display.badge}`;

    capTitle.textContent = display.title;
    capDesc.textContent = display.caption;
    capCredit.textContent = display.credit;

    thumbBtns.forEach((b, i) => {
      b.classList.toggle('is-active', i === index);
      b.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
    const chapterIdx = this._playing
      ? Math.min(this._chapters.length - 1, Math.floor((this._elapsedMs / this._durationMs) * this._chapters.length))
      : index;
    this._updateChapterIndicator(chapterIdx);

    // Re-trigger Ken Burns animation smoothly when playing
    img.classList.remove('kb-pan-right', 'kb-zoom-in', 'kb-pan-left');
    if (this._playing) {
      void img.offsetWidth;
      img.classList.add(slide.kbClass);
    }
  }

  _stepInlineSlide(delta) {
    if (!this._slides.length || this._slides.length <= 1) return;
    const nextIdx = (this._activeSlideIndex + delta + this._slides.length) % this._slides.length;
    if (this._playing) {
      this._elapsedMs = nextIdx * (this._durationMs / this._slides.length);
      this._lastTick = performance.now();
    }
    this._selectSlide(nextIdx);
    if (!this._playing && this._els?.img) {
      this._animateSwipeEntrance(this._els.img, delta);
    }
  }

  _animateSwipeEntrance(imgEl, direction) {
    if (!imgEl) return;
    if (imgEl._swipeAnimTimer) {
      clearTimeout(imgEl._swipeAnimTimer);
      imgEl._swipeAnimTimer = null;
    }
    const startOffset = direction > 0 ? 22 : -22;
    imgEl.style.transition = 'none';
    imgEl.style.transform = `translate3d(${startOffset}px, 0, 0)`;
    imgEl.style.opacity = '0.84';
    void imgEl.offsetWidth;
    imgEl.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease';
    imgEl.style.transform = 'translate3d(0, 0, 0)';
    imgEl.style.opacity = '';
    imgEl._swipeAnimTimer = setTimeout(() => {
      imgEl._swipeAnimTimer = null;
      imgEl.style.transition = '';
      imgEl.style.transform = '';
      imgEl.style.opacity = '';
    }, 220);
  }

  _attachHorizontalSwipe(surfaceEl, {
    onSwipeNext,
    onSwipePrev,
    getImageEl = null,
    canSwipe = () => true,
    onSwipeCommitted = null
  } = {}) {
    if (!surfaceEl) return { abort: () => {}, destroy: () => {} };

    let swipe = null;
    let suppressClickUntil = 0;

    const resetImageOffset = (imgEl, animate = false) => {
      if (!imgEl) return;
      if (imgEl._swipeResetTimer) {
        clearTimeout(imgEl._swipeResetTimer);
        imgEl._swipeResetTimer = null;
      }
      if (animate) {
        imgEl.style.transition = 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)';
        imgEl.style.transform = 'translate3d(0, 0, 0)';
        imgEl._swipeResetTimer = setTimeout(() => {
          imgEl._swipeResetTimer = null;
          imgEl.style.transition = '';
          imgEl.style.transform = '';
        }, 190);
      } else {
        imgEl.style.transition = '';
        imgEl.style.transform = '';
      }
    };

    const detachActiveListeners = () => {
      if (!swipe) return;
      const s = swipe;
      swipe = null;
      if (typeof window !== 'undefined') {
        window.removeEventListener('pointermove', s.onMove);
        window.removeEventListener('pointerup', s.onEnd);
        window.removeEventListener('pointercancel', s.onEnd);
      }
      surfaceEl.removeEventListener('pointermove', s.onMove);
      surfaceEl.removeEventListener('pointerup', s.onEnd);
      surfaceEl.removeEventListener('pointercancel', s.onEnd);
      try {
        if (s.pointerId != null && surfaceEl.hasPointerCapture?.(s.pointerId)) {
          surfaceEl.releasePointerCapture(s.pointerId);
        }
      } catch {}
    };

    const onClickCapture = (e) => {
      if (performance.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onPointerDown = (e) => {
      if (!canSwipe()) return;
      // If a second finger touches down (e.g. pinch), cancel 1-finger swipe cleanly
      if (swipe) {
        const imgEl = getImageEl?.() || null;
        if (swipe.isHorizontal) resetImageOffset(imgEl, true);
        detachActiveListeners();
        return;
      }
      if (e.isPrimary === false) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target?.closest?.('button, a, input, select, textarea, [role="button"]')) return;

      const s = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        isHorizontal: false,
        lastMoveEvent: null,
        onMove: null,
        onEnd: null
      };

      const onMove = (moveEvt) => {
        if (swipe !== s) return;
        if (moveEvt === s.lastMoveEvent) return;
        s.lastMoveEvent = moveEvt;
        if (s.pointerId != null && moveEvt.pointerId != null && moveEvt.pointerId !== s.pointerId) return;

        const dx = moveEvt.clientX - s.startX;
        const dy = moveEvt.clientY - s.startY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (!s.isHorizontal) {
          // Vertical movement dominates — abort immediately so dossier scroll is never hijacked
          if (absY > 12 && absY >= absX) {
            detachActiveListeners();
            return;
          }
          if (absX > 10 && absX > absY * 1.35) {
            s.isHorizontal = true;
            try {
              if (s.pointerId != null) surfaceEl.setPointerCapture?.(s.pointerId);
            } catch {}
          } else {
            return;
          }
        }

        const imgEl = getImageEl?.() || null;
        if (imgEl) {
          if (imgEl._swipeAnimTimer) {
            clearTimeout(imgEl._swipeAnimTimer);
            imgEl._swipeAnimTimer = null;
          }
          if (imgEl._swipeResetTimer) {
            clearTimeout(imgEl._swipeResetTimer);
            imgEl._swipeResetTimer = null;
          }
          const dampDx = Math.max(-72, Math.min(72, dx * 0.35));
          imgEl.style.transition = 'none';
          imgEl.style.transform = `translate3d(${dampDx.toFixed(1)}px, 0, 0)`;
        }
        if (moveEvt.cancelable) moveEvt.preventDefault();
      };

      const onEnd = (endEvt) => {
        if (swipe !== s) return;
        if (s.pointerId != null && endEvt.pointerId != null && endEvt.pointerId !== s.pointerId) return;

        const dx = Number.isFinite(endEvt.clientX) ? endEvt.clientX - s.startX : 0;
        const dy = Number.isFinite(endEvt.clientY) ? endEvt.clientY - s.startY : 0;
        const wasHorizontal = s.isHorizontal;
        const wasCancelled = endEvt.type === 'pointercancel';
        const imgEl = getImageEl?.() || null;

        detachActiveListeners();

        const committed = !wasCancelled && Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.35;
        if (committed) {
          suppressClickUntil = performance.now() + 420;
          resetImageOffset(imgEl, false);
          onSwipeCommitted?.();
          if (dx < -42) {
            onSwipeNext?.();
          } else if (dx > 42) {
            onSwipePrev?.();
          }
          return;
        }

        if (wasHorizontal) {
          suppressClickUntil = performance.now() + 260;
          resetImageOffset(imgEl, true);
        }
      };

      s.onMove = onMove;
      s.onEnd = onEnd;
      swipe = s;

      if (typeof window !== 'undefined') {
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onEnd);
        window.addEventListener('pointercancel', onEnd);
      }
      surfaceEl.addEventListener('pointermove', onMove, { passive: false });
      surfaceEl.addEventListener('pointerup', onEnd);
      surfaceEl.addEventListener('pointercancel', onEnd);
    };

    surfaceEl.addEventListener('click', onClickCapture, true);
    surfaceEl.addEventListener('pointerdown', onPointerDown);

    const abort = () => {
      if (swipe?.isHorizontal) {
        resetImageOffset(getImageEl?.() || null, false);
      }
      detachActiveListeners();
    };

    const destroy = () => {
      abort();
      surfaceEl.removeEventListener('click', onClickCapture, true);
      surfaceEl.removeEventListener('pointerdown', onPointerDown);
    };

    return { abort, destroy };
  }

  _startFilmstrip(fromStart = false) {
    if (!this._els) return;
    if (fromStart) {
      this._elapsedMs = 0;
    }
    this._playing = true;
    this._lastTick = performance.now();

    const { playBtn, subtitleOverlay, stage, img } = this._els;
    playBtn.innerHTML = '<span class="btn-icon">❚❚</span><span>Pause</span>';
    playBtn.setAttribute('aria-label', 'Pause cultural showcase');
    playBtn.classList.add('is-playing');
    stage.classList.add('is-filmstrip-active');
    subtitleOverlay.hidden = false;

    const currentSlide = Math.min(
      this._slides.length - 1,
      Math.floor((this._elapsedMs / this._durationMs) * this._slides.length)
    );
    img.style.animationPlayState = '';
    this._selectSlide(currentSlide);
    img.classList.add(this._slides[currentSlide].kbClass);

    // Sync authentic regional melody
    try {
      this.ethnoAudio?.playTraditionalMelody?.(this._country);
    } catch {
      // Safe fallback if audio engine unavailable
    }

    const tick = (now) => {
      if (!this._playing) return;
      const dt = Math.min(250, Math.max(0, now - this._lastTick));
      this._lastTick = now;
      this._elapsedMs = Math.min(this._durationMs, this._elapsedMs + dt);

      const pct = (this._elapsedMs / this._durationMs) * 100;
      this._els.progressFill.style.width = `${pct.toFixed(2)}%`;

      const sec = Math.floor(this._elapsedMs / 1000);
      this._els.timeEl.textContent = `0:${String(sec).padStart(2, '0')} / 0:18`;

      const targetSlide = Math.min(
        this._slides.length - 1,
        Math.floor((this._elapsedMs / this._durationMs) * this._slides.length)
      );
      if (targetSlide !== this._activeSlideIndex) {
        this._selectSlide(targetSlide);
      } else {
        const targetChapter = Math.min(
          this._chapters.length - 1,
          Math.floor((this._elapsedMs / this._durationMs) * this._chapters.length)
        );
        this._updateChapterIndicator(targetChapter);
      }

      if (this._elapsedMs >= this._durationMs) {
        this._finishFilmstrip();
        return;
      }
      this._rafId = requestAnimationFrame(tick);
    };
    this._rafId = requestAnimationFrame(tick);
  }

  _pauseFilmstrip() {
    this._playing = false;
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (!this._els) return;
    this._els.playBtn.innerHTML = '<span class="btn-icon">▶</span><span>Resume</span>';
    this._els.playBtn.setAttribute('aria-label', 'Resume cultural showcase');
    this._els.playBtn.classList.remove('is-playing');
    this._els.img.style.animationPlayState = 'paused';
  }

  _finishFilmstrip() {
    this._playing = false;
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (!this._els) return;
    this._els.playBtn.innerHTML = '<span class="btn-icon">↺</span><span>Replay Showcase</span>';
    this._els.playBtn.setAttribute('aria-label', 'Replay cultural showcase');
    this._els.playBtn.classList.remove('is-playing');
    this._els.stage.classList.remove('is-filmstrip-active');
    this._els.img.classList.remove('kb-pan-right', 'kb-zoom-in', 'kb-pan-left');
    this._els.img.style.animationPlayState = '';
  }

  _openLightbox(startIndex) {
    this._closeLightbox();
    let idx = startIndex;
    let suppressBackdropCloseUntil = 0;

    const backdrop = document.createElement('div');
    backdrop.className = 'atlas-lightbox-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', `${this._country?.name || 'Atlas'} photograph viewer`);

    const card = document.createElement('div');
    card.className = 'atlas-lightbox-card';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'atlas-lightbox-close';
    closeBtn.style.touchAction = 'manipulation';
    closeBtn.title = 'Close lightbox';
    closeBtn.setAttribute('aria-label', 'Close lightbox');
    closeBtn.textContent = '×';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'atlas-lightbox-img-wrap';
    imgWrap.style.touchAction = 'pan-y';
    const img = document.createElement('img');
    img.className = 'atlas-lightbox-img';
    img.draggable = false;
    imgWrap.appendChild(img);

    const footer = document.createElement('div');
    footer.className = 'atlas-lightbox-footer';

    const info = document.createElement('div');
    info.className = 'atlas-lightbox-info';
    const titleEl = document.createElement('div');
    titleEl.className = 'atlas-lightbox-title';
    const descEl = document.createElement('div');
    descEl.className = 'atlas-lightbox-desc';
    const creditEl = document.createElement('div');
    creditEl.className = 'atlas-lightbox-credit';
    creditEl.dataset.role = 'media-credit';
    info.append(titleEl, descEl, creditEl);

    const nav = document.createElement('div');
    nav.className = 'atlas-lightbox-nav';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'atlas-lightbox-nav-btn';
    prevBtn.style.touchAction = 'manipulation';
    prevBtn.title = 'Previous photo';
    prevBtn.setAttribute('aria-label', 'Previous slide');
    prevBtn.textContent = '‹';
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'atlas-lightbox-nav-btn';
    nextBtn.style.touchAction = 'manipulation';
    nextBtn.title = 'Next photo';
    nextBtn.setAttribute('aria-label', 'Next slide');
    nextBtn.textContent = '›';
    if (this._slides.length <= 1) {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
    }
    nav.append(prevBtn, nextBtn);

    footer.append(info, nav);
    card.append(closeBtn, imgWrap, footer);
    backdrop.appendChild(card);

    const renderSlide = (direction = 0) => {
      const s = this._slides[idx];
      if (!s) return;
      const display = this._getSlideDisplay(s);
      img.dataset.fallbackApplied = (s.id === 'postcard' || s._offlineFallback) ? '1' : '0';
      img.src = display.src;
      img.alt = display.title;
      titleEl.textContent = `${display.title} (${idx + 1}/${this._slides.length})`;
      descEl.textContent = display.caption;
      creditEl.textContent = display.credit;
      if (direction !== 0) {
        this._animateSwipeEntrance(img, direction);
      }
    };

    const goStep = (delta, animate = false) => {
      if (this._slides.length <= 1) return;
      idx = (idx + delta + this._slides.length) % this._slides.length;
      renderSlide(animate ? delta : 0);
      if (!this._playing) {
        this._selectSlide(idx);
      }
    };

    this._attachSafeFallback(img, () => {
      const s = this._slides[idx];
      if (s && s.id !== 'postcard') {
        this._handleSlideOfflineFallback(idx);
        renderSlide(0);
      }
    });

    renderSlide(0);

    // 1-finger horizontal swipe navigation across fullscreen lightbox
    this._lightboxSwipe = this._attachHorizontalSwipe(card, {
      getImageEl: () => img,
      canSwipe: () => this._slides.length > 1,
      onSwipeCommitted: () => {
        suppressBackdropCloseUntil = performance.now() + 420;
      },
      onSwipeNext: () => goStep(1, true),
      onSwipePrev: () => goStep(-1, true)
    });

    prevBtn.addEventListener('click', () => goStep(-1, false));
    nextBtn.addEventListener('click', () => goStep(1, false));
    closeBtn.addEventListener('click', () => this._closeLightbox());
    backdrop.addEventListener('click', (e) => {
      if (performance.now() < suppressBackdropCloseUntil) return;
      if (e.target === backdrop) this._closeLightbox();
    });

    this._keyHandler = (e) => {
      if (e.key === 'Escape') this._closeLightbox();
      else if (e.key === 'ArrowLeft') prevBtn.click();
      else if (e.key === 'ArrowRight') nextBtn.click();
    };
    window.addEventListener('keydown', this._keyHandler);

    document.body.appendChild(backdrop);
    this._lightboxEl = backdrop;
  }

  _closeLightbox() {
    if (this._lightboxSwipe) {
      this._lightboxSwipe.destroy();
      this._lightboxSwipe = null;
    }
    if (this._keyHandler) {
      window.removeEventListener('keydown', this._keyHandler);
      this._keyHandler = null;
    }
    if (this._lightboxEl) {
      this._lightboxEl.remove();
      this._lightboxEl = null;
    }
  }
}

// Hand-Curated Zero-Contradiction Living Country World Resolver (All 197 / 197 Nations)
// Returns full bespoke museum-storybook packs for the 78 flagship nations AND assembles
// 100% hand-curated, zero-regex-chopping worlds for all 119 remaining nations from
// src/worlds/curated/* paired with real countries.json coordinates, stories, photos & audio.

import { getBiomeStoryTheme } from './art-bible.js';
import { resolveArtKey } from './art-library.js';
import { getBespokeCountryWorld } from './country-registry.js';
import { getCuratedCountrySpec } from './curated/index.js';
import { getAnchoredCuratedSea } from './curated-sea-anchors.js';

function cleanStr(val) {
  return String(val || '').replace(/\s+/g, ' ').trim();
}

function normAscii(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function titleNamesCapital(title, country) {
  const cap = cleanStr(country?.capital || '');
  if (!cap || cap.length < 4) return false;
  const tn = normAscii(title);
  const cn = normAscii(cap);
  if (tn.includes(cn)) return true;
  // Handle "City of X", "Port-au-Prince", "Santo Domingo", "N'Djamena", "Algiers" / "Banjul" etc.
  const core = cn.replace(/^city of\s+/, '').trim();
  if (core.length >= 4 && tn.includes(core)) return true;
  return false;
}

function anchorCuratedLatLon(country, title, idx, total, item = null) {
  if (Number.isFinite(Number(item?.lat)) && Number.isFinite(Number(item?.lon))) {
    return { lat: Number(item.lat), lon: Number(item.lon), source: 'explicit' };
  }
  const capLat = Number(country?.capitalLat);
  const capLon = Number(country?.capitalLon);
  if (Number.isFinite(capLat) && Number.isFinite(capLon) && titleNamesCapital(title, country)) {
    const ang = (idx / Math.max(1, total)) * Math.PI * 2;
    const jitter = Number(country?.area || 50000) < 200 ? 0.0012 : 0.02;
    return {
      lat: capLat + Math.sin(ang) * jitter,
      lon: capLon + Math.cos(ang) * jitter,
      source: 'capital'
    };
  }
  const fb = offsetLatLon(country, idx, total);
  return { ...fb, source: 'ring_fallback' };
}

function offsetLatLon(country, idx, total) {
  const baseLat = Number(country?.lat ?? 0);
  const baseLon = Number(country?.lon ?? country?.lng ?? 0);
  const area = Math.max(0.4, Number(country?.area || 50000));
  const degRadius = Math.min(6.0, Math.max(0.0025, Math.sqrt(area) * 0.0024));
  const angle = (idx / Math.max(1, total)) * Math.PI * 2 + 0.45;
  const r = degRadius * (0.42 + (idx % 2) * 0.25);
  return {
    lat: baseLat + Math.sin(angle) * r * 0.65,
    lon: baseLon + Math.cos(angle) * r
  };
}

function buildCuratedWorld(country, spec) {
  const iso2 = String(country?.iso2 || '').toUpperCase();
  const theme = getBiomeStoryTheme(country?.biome);
  const w = country?.wonder || {};
  const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];
  const instruments = Array.isArray(country?.instruments) ? country.instruments : [];
  const curatedLms = Array.isArray(spec?.landmarks) ? spec.landmarks : [];
  const transport = spec?.transport || null;

  const vignettes = [];

  // 1. Real geographic landmarks with hand-curated concise titles & exact artwork
  // For ultra-tiny microstates whose landmarks share rounded 2-decimal coords (e.g. VA at 41.90, 12.45),
  // apply a tiny <= 0.0025 deg spread so all 4 landmarks remain distinct inside the microstate!
  const isMicro = Number(country?.area || 50000) < 80;
  const microBaseLat = Number(country.capitalLat ?? country.lat ?? 0);
  const microBaseLon = Number(country.capitalLon ?? country.lon ?? 0);
  curatedLms.forEach((clm, idx) => {
    const lm = landmarks[idx] || {};
    const rawLat = Number(lm.lat ?? country.lat);
    const rawLon = Number(lm.lon ?? country.lon);
    const ang = (idx / Math.max(1, curatedLms.length)) * Math.PI * 2 + 0.5;
    const lat = isMicro ? microBaseLat + Math.sin(ang) * 0.0020 : rawLat;
    const lon = isMicro ? microBaseLon + Math.cos(ang) * 0.0024 : rawLon;
    vignettes.push({
      id: `${iso2.toLowerCase()}_lm_${idx}`,
      category: 'landmark',
      art: resolveArtKey(clm.art),
      title: cleanStr(clm.title || lm.name || 'Iconic Landmark'),
      pillTitle: cleanStr(clm.pillTitle || clm.title || ''),
      localName: cleanStr(lm.state || country.capital || country.name),
      lat,
      lon,
      coordSource: 'landmark',
      landmarkIndex: idx < landmarks.length ? idx : null,
      interaction: 'sparkle',
      story: cleanStr(lm.detail || lm.tagline || `A treasured landmark of ${country.name}.`),
      funFact: cleanStr(lm.tagline || w.unesco || `Part of ${country.name}'s rich geographic heritage.`),
      photoHint: idx === 0 ? 'hero' : null
    });
  });

  // 2. Native Wildlife
  const wildTitle = cleanStr(spec?.wildlife?.title || 'Native Wildlife');
  const pWild = anchorCuratedLatLon(country, wildTitle, 1, 7, spec?.wildlife);
  vignettes.push({
    id: `${iso2.toLowerCase()}_wildlife`,
    category: 'wildlife',
    art: resolveArtKey(spec?.wildlife?.art || 'songbird'),
    title: wildTitle,
    pillTitle: cleanStr(spec?.wildlife?.pillTitle || spec?.wildlife?.title || ''),
    localName: cleanStr(country.biomeLabel || 'Natural Habitat'),
    lat: pWild.lat,
    lon: pWild.lon,
    coordSource: pWild.source,
    interaction: 'hop',
    story: cleanStr(
      w.animal
        ? `${w.animal} thrives across the ${String(country.biomeLabel || 'diverse habitats').toLowerCase()} of ${country.name}.`
        : `Rich native wildlife inhabits ${country.name}'s ${String(country.biomeLabel || 'landscapes').toLowerCase()}.`
    ),
    funFact: cleanStr(w.explorerFact || `${country.name} protects distinctive ecosystems across ${country.subregion || country.continent}.`),
    photoHint: 'wildlife'
  });

  // 3. Signature Cuisine
  const dishTitle = cleanStr(spec?.cuisine?.title || `${country.name} Flavors`);
  const pDish = anchorCuratedLatLon(country, dishTitle, 2, 7, spec?.cuisine);
  vignettes.push({
    id: `${iso2.toLowerCase()}_cuisine`,
    category: 'cuisine',
    art: resolveArtKey(spec?.cuisine?.art || 'feast_bowl'),
    title: dishTitle,
    pillTitle: cleanStr(spec?.cuisine?.pillTitle || spec?.cuisine?.title || ''),
    localName: cleanStr(`${country.capital || country.name} Table`),
    lat: pDish.lat,
    lon: pDish.lon,
    coordSource: pDish.source,
    interaction: 'steam',
    story: cleanStr(
      w.dish
        ? `${w.dish} is a cherished culinary tradition shared with warmth across ${country.name}.`
        : `Local spices, harvests, and hospitality shape the beloved table traditions of ${country.name}.`
    ),
    funFact: cleanStr(
      country.greeting?.native
        ? `Greet friends at the table in ${country.greeting.languageName || country.officialLanguage || 'the local tongue'}: “${country.greeting.native}”`
        : `Warm hospitality is central to family meals across ${country.name}.`
    ),
    photoHint: 'cuisine'
  });

  // 4. Traditional Musical Instrument
  const primaryInst = instruments[0];
  const musicTitle = cleanStr(spec?.music?.title || 'Traditional Music');
  const pMusic = anchorCuratedLatLon(country, musicTitle, 3, 7, spec?.music);
  vignettes.push({
    id: `${iso2.toLowerCase()}_music`,
    category: 'music',
    art: resolveArtKey(spec?.music?.art || 'folk_music_notes'),
    title: musicTitle,
    pillTitle: cleanStr(spec?.music?.pillTitle || spec?.music?.title || ''),
    localName: cleanStr(primaryInst?.family || country.musicRegionLabel || 'Musical Heritage'),
    lat: pMusic.lat,
    lon: pMusic.lon,
    coordSource: pMusic.source,
    interaction: 'music',
    story: cleanStr(
      primaryInst?.shortDesc
        ? `${primaryInst.name}: ${primaryInst.shortDesc}`
        : `Melodies in the ${country.musicRegionLabel || 'traditional'} style carry stories and celebrations across ${country.name}.`
    ),
    funFact: cleanStr(
      country.musicTrack?.title
        ? `Tap Play Sound to hear ${country.name}'s traditional scale, or open the Music tab for “${country.musicTrack.title}”.`
        : `Tap Play Sound to hear an authentic musical phrase tuned to ${country.name}'s traditional scale!`
    )
  });

  // 5. Living Festival & Tradition
  const festTitle = cleanStr(spec?.festival?.title || 'Seasonal Festival');
  const pFest = anchorCuratedLatLon(country, festTitle, 4, 7, spec?.festival);
  vignettes.push({
    id: `${iso2.toLowerCase()}_festival`,
    category: 'festival',
    art: resolveArtKey(spec?.festival?.art || 'heritage_craft'),
    title: festTitle,
    pillTitle: cleanStr(spec?.festival?.pillTitle || spec?.festival?.title || ''),
    localName: 'Living Celebration',
    lat: pFest.lat,
    lon: pFest.lon,
    coordSource: pFest.source,
    interaction: 'confetti',
    story: cleanStr(
      w.festival
        ? `${w.festival} brings communities together with music, color, and joyful storytelling across ${country.name}.`
        : `Seasonal celebrations fill town squares of ${country.name} with traditional dress, music, and craft.`
    ),
    funFact: cleanStr(w.flagStory || `Discover the meaning of ${country.name}'s national colors and emblems in the story journal.`)
  });

  // 6. Cultural Legacy & Global Heritage
  const heritTitle = cleanStr(spec?.heritage?.title || `${country.name} Heritage`);
  const pFig = anchorCuratedLatLon(country, heritTitle, 5, 7, spec?.heritage);
  vignettes.push({
    id: `${iso2.toLowerCase()}_heritage`,
    category: 'figure',
    art: resolveArtKey(spec?.heritage?.art || 'museum_hall'),
    title: heritTitle,
    pillTitle: cleanStr(spec?.heritage?.pillTitle || spec?.heritage?.title || ''),
    localName: cleanStr(country.endonym || country.name),
    lat: pFig.lat,
    lon: pFig.lon,
    coordSource: pFig.source,
    interaction: 'glow',
    story: cleanStr(
      w.contribution
        ? `Cultural & global legacy of ${country.name}: ${w.contribution}.`
        : w.navigatorSummary || `${country.name} blends centuries of art, scholarship, and living craftsmanship.`
    ),
    funFact: cleanStr(w.unesco || `Official language: ${country.officialLanguage || 'Local heritage languages'}.`)
  });

  // 7. Flora & Living Landscape
  const floraTitle = cleanStr(spec?.flora?.title || 'Living Landscape');
  const pFlora = anchorCuratedLatLon(country, floraTitle, 6, 7, spec?.flora);
  vignettes.push({
    id: `${iso2.toLowerCase()}_flora`,
    category: 'flora',
    art: resolveArtKey(spec?.flora?.art || 'mountain_valley'),
    title: floraTitle,
    pillTitle: cleanStr(spec?.flora?.pillTitle || spec?.flora?.title || ''),
    localName: cleanStr(country.subregion || country.continent || ''),
    lat: pFlora.lat,
    lon: pFlora.lon,
    coordSource: pFlora.source,
    interaction: 'petals',
    story: cleanStr(
      w.navigatorSummary || `From ${country.capital || 'historic towns'} to wild horizons, ${country.name} showcases ${String(country.biomeLabel || 'distinctive landscapes').toLowerCase()}.`
    ),
    funFact: cleanStr(w.explorerFact || `Spans ${Math.round(Number(country.area || 0)).toLocaleString('en-US')} km² in ${country.subregion || country.continent}.`)
  });

  // 8. Authentic Local Vessel / Rail (ONLY when factually substantiated!)
  if (transport) {
    const transTitle = cleanStr(transport.title);
    const pTrans = anchorCuratedLatLon(country, transTitle, 0, 7, transport);
    vignettes.push({
      id: `${iso2.toLowerCase()}_journey`,
      category: 'transport',
      art: resolveArtKey(transport.art),
      title: transTitle,
      pillTitle: cleanStr(transport.pillTitle || transport.title),
      localName: `Across ${country.name}`,
      lat: pTrans.lat,
      lon: pTrans.lon,
      coordSource: pTrans.source,
      interaction: 'zoom',
      story: `Travelers explore ${country.name} along scenic ${transport.mode === 'sea' ? 'coastal waters and harbors' : 'mountain and historic city routes'} around ${country.capital || country.name}.`,
      funFact: `Switch to the 3D Earth to sail, drift by balloon, or fly a seaplane along ${country.name} yourself!`
    });
  }

  const livingRoutes = transport
    ? [{
        kind: resolveArtKey(transport.art),
        label: cleanStr(transport.title),
        points: [[0.24, 0.72], [0.50, 0.56], [0.76, 0.42]],
        speed: 0.08,
        mode: transport.mode
      }]
    : [];

  const baseGeoLabels = Array.isArray(spec?.geographyLabels) ? [...spec.geographyLabels] : [];
  if (!baseGeoLabels.some((g) => g.kind === 'sea')) {
    const seaAnchor = getAnchoredCuratedSea(country);
    if (seaAnchor) baseGeoLabels.push(seaAnchor);
  }

  return {
    iso2,
    isBespoke: false,
    isCurated: true,
    tagline: cleanStr(spec?.tagline || country.subregion || country.continent || 'Living Nation'),
    subtitle: cleanStr(w.navigatorSummary || `Living landscapes, music & stories of ${country.name}`),
    palette: {
      land: theme.land,
      landShade: theme.landShade,
      sea: theme.sea,
      seaDeep: theme.seaDeep,
      accent: theme.accent,
      secondary: theme.secondary,
      ink: theme.ink
    },
    atmosphere: {
      particle: theme.particle === 'aurora' && Math.abs(Number(country?.lat ?? 0)) < 58 ? 'snow' : theme.particle,
      birds: theme.birds,
      skyMood: theme.skyMood,
      clouds: 3
    },
    geographyLabels: baseGeoLabels,
    terrainFeatures: [],
    livingRoutes,
    tabletop3d: {
      elevationScale: 1.0,
      propTypes: theme.props3d || ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'],
      coastCraft: transport?.mode === 'sea' ? resolveArtKey(transport.art) : 'fishing_boat',
      landCraft: transport?.mode === 'rail' ? resolveArtKey(transport.art) : null,
      nightLanternColor: 0xff8c2e
    },
    vignettes
  };
}

export function resolveLivingCountryWorld(country) {
  if (!country) return null;
  const iso2 = String(country.iso2 || '').trim().toUpperCase();
  const bespoke = getBespokeCountryWorld(iso2);
  const theme = getBiomeStoryTheme(country.biome);

  if (bespoke) {
    const normalizedVignettes = (bespoke.vignettes || []).map((v, idx) => ({
      id: v.id || `${iso2.toLowerCase()}_v_${idx}`,
      category: v.category || 'landmark',
      art: resolveArtKey(v.art),
      title: cleanStr(v.title || 'Wonder'),
      pillTitle: cleanStr(v.pillTitle || ''),
      localName: cleanStr(v.localName || ''),
      lat: Number.isFinite(Number(v.lat)) ? Number(v.lat) : Number(country.lat ?? 0),
      lon: Number.isFinite(Number(v.lon)) ? Number(v.lon) : Number(country.lon ?? 0),
      x: Number.isFinite(Number(v.x)) ? Number(v.x) : null,
      y: Number.isFinite(Number(v.y)) ? Number(v.y) : null,
      landmarkIndex: Number.isInteger(v.landmarkIndex) ? v.landmarkIndex : null,
      interaction: v.interaction || null,
      story: cleanStr(v.story || ''),
      funFact: cleanStr(v.funFact || ''),
      photoHint: v.photoHint || null
    }));

    return {
      iso2,
      isBespoke: true,
      isCurated: true,
      tagline: bespoke.tagline || country.biomeLabel || country.name,
      subtitle: bespoke.subtitle || '',
      palette: {
        land: bespoke.palette?.land || theme.land,
        landShade: bespoke.palette?.landShade || theme.landShade,
        sea: bespoke.palette?.sea || theme.sea,
        seaDeep: bespoke.palette?.seaDeep || theme.seaDeep,
        accent: bespoke.palette?.accent || theme.accent,
        secondary: bespoke.palette?.secondary || theme.secondary,
        ink: bespoke.palette?.ink || theme.ink
      },
      atmosphere: {
        particle: bespoke.atmosphere?.particle || theme.particle,
        birds: bespoke.atmosphere?.birds || theme.birds,
        skyMood: bespoke.atmosphere?.skyMood || theme.skyMood,
        clouds: bespoke.atmosphere?.clouds ?? 4
      },
      geographyLabels: Array.isArray(bespoke.geographyLabels) ? bespoke.geographyLabels : [],
      terrainFeatures: Array.isArray(bespoke.terrainFeatures) ? bespoke.terrainFeatures : [],
      livingRoutes: Array.isArray(bespoke.livingRoutes) ? bespoke.livingRoutes : [],
      tabletop3d: {
        elevationScale: bespoke.tabletop3d?.elevationScale ?? 1.05,
        propTypes: bespoke.tabletop3d?.propTypes || theme.props3d,
        coastCraft: bespoke.tabletop3d?.coastCraft || 'fishing_boat',
        landCraft: bespoke.tabletop3d?.landCraft || null,
        nightLanternColor: bespoke.tabletop3d?.nightLanternColor || 0xff8c2e
      },
      vignettes: normalizedVignettes
    };
  }

  const curated = getCuratedCountrySpec(iso2);
  return buildCuratedWorld(country, curated || {
    tagline: cleanStr(country.subregion || country.continent || 'Living Nation'),
    landmarks: (country.landmarks || []).slice(0, 4).map((lm) => ({ title: cleanStr(lm.name).slice(0, 22), art: 'mountain_valley' })),
    wildlife: { title: 'Native Wildlife', art: 'songbird' },
    cuisine: { title: `${country.name} Table`, art: 'feast_bowl' },
    music: { title: 'Folk Music', art: 'folk_music_notes' },
    festival: { title: 'Cultural Festival', art: 'heritage_craft' },
    heritage: { title: `${country.name} Heritage`, art: 'museum_hall' },
    flora: { title: 'Living Landscape', art: 'forest_reserve' },
    transport: null
  });
}

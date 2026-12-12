#!/usr/bin/env node
// Living World Atlas — Wikimedia Commons Photo Attribution Hydrator (V14)
// Queries Wikimedia Commons (with English Wikipedia fallback for local files)
// via MediaWiki Action API in polite batches of 25 titles to hydrate exact
// photographer/creator names, licenses, and canonical source URLs for EVERY
// photograph in assets/photos/manifest.json AND assets/photos/wonders-manifest.json,
// and regenerates assets/photos/CREDITS.md.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const photosDir = path.join(rootDir, 'assets', 'photos');
const manifestPath = path.join(photosDir, 'manifest.json');
const wondersManifestPath = path.join(photosDir, 'wonders-manifest.json');
const creditsMdPath = path.join(photosDir, 'CREDITS.md');

const USER_AGENT = 'LivingWorldAtlas/1.5 (https://github.com/adityavkk/living-world-atlas; educational 3D atlas)';
const BATCH_SIZE = 25;
const BATCH_DELAY_MS = 900;

const FORBIDDEN_ARTIST_RE = /^(?:wikimedia\s+commons\s+contributor|unknown(?:\s+(?:author|photographer|creator))?.*|anonymous|contributor)$/i;
const FORBIDDEN_LICENSE_RE = /(?:CC\s*BY-SA\s*\/\s*Public\s*Domain|^Attribution$)/i;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeHtmlEntities(str) {
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    ndash: '–',
    mdash: '—',
    copy: '©',
    reg: '®'
  };
  return String(str || '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => named[name.toLowerCase()] ?? m);
}

function stripHtmlPreserveStructure(html) {
  if (!html) return '';
  let s = String(html);
  s = s.replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<\/li>\s*<li[^>]*>/gi, '; ');
  s = s.replace(/<\/?ul[^>]*>|<\/?ol[^>]*>|<\/?li[^>]*>/gi, ' ');
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/<\/(p|div|tr|td|th)>/gi, ' ');
  s = s.replace(/<[^>]+>/g, '');
  s = decodeHtmlEntities(s);
  return s.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function cleanArtistText(rawHtml) {
  if (!rawHtml) return '';
  let s = stripHtmlPreserveStructure(rawHtml);

  const takenByMatch = s.match(/(?:This\s+Photo\s+was\s+taken\s+by|Photography\s+captured\s+by|Photo(?:graph)?\s+by)\s+([^.;]+?)(?:\.|\s+Feel\s+free|\s*$)/i);
  if (takenByMatch) {
    s = takenByMatch[1].trim();
  }

  const creditsToMatch = s.match(/^Credits?\s+to\s+([^/]+?)(?:\s*\/\s*Wikimedia\s+Commons)?$/i);
  if (creditsToMatch) {
    s = creditsToMatch[1].trim();
  }

  const origUploaderMatch = s.match(/^Original\s+uploader\s+was\s+(.+?)(?:\s+at\s+[\w.-]+)?$/i);
  if (origUploaderMatch) {
    s = origUploaderMatch[1].trim();
  }

  // Clean Commons boilerplate: "No machine-readable author provided. X assumed (based on copyright claims)"
  const assumedMatch = s.match(/No\s+machine-readable\s+author\s+provided\.\s*(.+?)\s+assumed\s*\(based\s+on\s+copyright\s+claims\)/i);
  if (assumedMatch) {
    s = assumedMatch[1].trim();
  }

  // Strip Wikimedia signature timestamps like "19:28, 3. Jul. 2007 (CEST)" or "12:34, 5 May 2010 (UTC)"
  s = s.replace(/\s+\d{1,2}:\d{2},\s*\d{1,2}\.?\s+[A-Za-z]+\.?\s+\d{4}\s*\([A-Z]{2,5}\)/g, '');

  // Strip inline permission/license notes appended after a dash
  s = s.replace(/\s*-\s*give\s+free\s+of\s+charge\s+right.*$/i, '');
  s = s.replace(/\s*-\s*User:\s*\(WT-shared\)\s*[^\s]+\s+at\s+wts\s+wikivoyage$/i, '');

  // Clean Wikivoyage transfer boilerplate & localized/interwiki User/Benutzer prefixes
  s = s.replace(/^(?:w:[a-z-]+:)?(?:User|Benutzer|Utilisateur|Usuario):\s*(?:\(WT-shared\)\s*)?(.+?)\s+at\s+wts\s+wikivoyage$/i, '$1 (Wikivoyage)');
  s = s.replace(/^(?:w:[a-z-]+:)?(?:User|Benutzer|Utilisateur|Usuario):\s*/i, '');
  s = s.replace(/~(?:commons|en)wiki\b/gi, '');
  s = s.replace(/^©\s*/u, '');

  // Strip Wikimedia utility links in parens & numeric footnote brackets like "[1]"
  s = s.replace(/\(\s*(?:local\s*\|\s*logs\s*\|\s*global|talk(?:\s*\|\s*contribs)?|contribs)\s*\)/gi, '');
  s = s.replace(/\s*\[\d+\]/g, '');
  s = s.replace(/<[^>\s]+@[^>\s]+>/g, '');
  s = s.replace(/\bhttps?:\/\/\S+/gi, '');

  // Strip leading source filenames (including spaces/parens) from derivative work credits
  s = s.replace(/(?:^|;\s*)[^:;]+\.(?:jpe?g|png|gif|svg|tif|tiff|webp)\s*:\s*/gi, (m) =>
    m.startsWith(';') ? '; ' : ''
  );

  // Strip dangling trailing "; derivative work" without a name after it
  s = s.replace(/;\s*derivative\s+work\s*$/i, '');

  s = s.replace(/([^;:,])\s+(Derivative\s+work\s*:)/gi, '$1; $2');
  s = s.replace(/(Derivative\s+work\s*:)\s*/gi, '$1 ');

  s = s
    .replace(/\s+([,;:])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s*\)/g, '')
    .replace(/;\s*;/g, ';')
    .replace(/\s{2,}/g, ' ')
    .replace(/[,;:\s]+$/g, '')
    .trim();

  if (s.endsWith('.') && !/<a[^>]*>[^<]*\.<\/a>/i.test(String(rawHtml))) {
    s = s.slice(0, -1).trim();
  }

  if (s.length > 110) {
    s = s.slice(0, 108).replace(/[\s,;:-]+$/, '').trim();
  }

  return s;
}

function cleanLicense(extmetadata) {
  let lic = stripHtmlPreserveStructure(
    extmetadata?.LicenseShortName?.value ||
    extmetadata?.UsageTerms?.value ||
    extmetadata?.License?.value ||
    ''
  );
  if (!lic) return '';

  lic = lic
    .replace(/^CC-BY-SA-(\d+\.\d+)(.*)$/i, 'CC BY-SA $1$2')
    .replace(/^CC-BY-(\d+\.\d+)(.*)$/i, 'CC BY $1$2')
    .replace(/^CC0[- ]1\.0$/i, 'CC0')
    .replace(/^pd$/i, 'Public domain')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Enrich Wikimedia Commons' bare {{Attribution}} template into an explicit named license
  if (/^Attribution$/i.test(lic)) {
    const terms = stripHtmlPreserveStructure(extmetadata?.UsageTerms?.value || '');
    const licUrl = stripHtmlPreserveStructure(extmetadata?.LicenseUrl?.value || '');
    if (terms && !/^Attribution$/i.test(terms) && terms.length <= 64) {
      lic = terms;
    } else if (/creativecommons\.org\/licenses\/by-sa\/(\d+\.\d+)/i.test(licUrl)) {
      lic = `CC BY-SA ${licUrl.match(/by-sa\/(\d+\.\d+)/i)[1]}`;
    } else if (/creativecommons\.org\/licenses\/by\/(\d+\.\d+)/i.test(licUrl)) {
      lic = `CC BY ${licUrl.match(/by\/(\d+\.\d+)/i)[1]}`;
    } else {
      lic = 'Wikimedia Attribution (Free Use with Credit)';
    }
  }

  return lic;
}

function extractAuthorFromWikitext(wikitext) {
  if (!wikitext) return '';
  const infoAuthor = wikitext.match(/\|\s*Author\s*=\s*([^\n|{}]+)/i);
  if (infoAuthor) {
    const cleaned = infoAuthor[1]
      .replace(/\[\[:?(?:[a-z-]+:)?User:[^|\]]+\|([^\]]+)\]\]/gi, '$1')
      .replace(/\[\[:?(?:[a-z-]+:)?User:([^\]]+)\]\]/gi, '$1')
      .replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .trim();
    if (cleaned && !FORBIDDEN_ARTIST_RE.test(cleaned)) return cleaned;
  }
  const userLink = wikitext.match(/\[\[:?(?:[a-z-]+:)?[Uu]ser:([^|\]]+)(?:\|([^\]]+))?\]\]/);
  if (userLink) {
    const candidate = (userLink[2] || userLink[1] || '').replace(/_/g, ' ').trim();
    if (candidate && !FORBIDDEN_ARTIST_RE.test(candidate)) return candidate;
  }
  return '';
}

function isUsableArtist(name) {
  if (!name) return false;
  const trimmed = name.trim();
  if (!trimmed || trimmed.length < 2) return false;
  if (FORBIDDEN_ARTIST_RE.test(trimmed)) return false;
  if (/unknown\s+(?:author|photographer|creator)/i.test(trimmed)) return false;
  return true;
}

async function fetchJsonWithRetry(url, maxAttempts = 6) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json'
      }
    });
    if (res.ok) {
      return res.json();
    }
    if (res.status === 429 || res.status >= 500) {
      const retryAfter = parseFloat(res.headers.get('retry-after') || '0');
      const waitSec = retryAfter > 0
        ? Math.min(retryAfter + 2, 45)
        : Math.min(3 * Math.pow(2, attempt - 1), 30);
      console.warn(`  [retry] HTTP ${res.status} (attempt ${attempt}/${maxAttempts}), waiting ${waitSec}s...`);
      await sleep(waitSec * 1000);
      continue;
    }
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  throw new Error(`Exhausted retries for ${url}`);
}

async function queryBatch(host, titles) {
  const joined = titles.join('|');
  const url =
    `https://${host}/w/api.php?action=query&prop=imageinfo` +
    `&iiprop=extmetadata|user|url&redirects=1&format=json&titles=${encodeURIComponent(joined)}`;
  const data = await fetchJsonWithRetry(url);
  const norm = new Map((data?.query?.normalized || []).map((n) => [n.from, n.to]));
  const redir = new Map((data?.query?.redirects || []).map((r) => [r.from, r.to]));
  const pagesByTitle = new Map();
  for (const page of Object.values(data?.query?.pages || {})) {
    pagesByTitle.set(page.title, page);
  }

  const resolved = new Map();
  for (const origTitle of titles) {
    let key = origTitle;
    if (norm.has(key)) key = norm.get(key);
    if (redir.has(key)) key = redir.get(key);
    resolved.set(origTitle, pagesByTitle.get(key) || null);
  }
  return resolved;
}

async function fetchPageWikitext(host, title) {
  const url =
    `https://${host}/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main` +
    `&redirects=1&format=json&titles=${encodeURIComponent(title)}`;
  const data = await fetchJsonWithRetry(url);
  const page = Object.values(data?.query?.pages || {})[0];
  return page?.revisions?.[0]?.slots?.main?.['*'] || '';
}

async function resolveArtist(page, host) {
  const ii = page?.imageinfo?.[0];
  const ext = ii?.extmetadata || {};

  const artist = cleanArtistText(ext.Artist?.value);
  if (isUsableArtist(artist)) return artist;

  const attribution = cleanArtistText(ext.Attribution?.value);
  if (isUsableArtist(attribution)) return attribution;

  const credit = cleanArtistText(ext.Credit?.value);
  if (isUsableArtist(credit) && !/^own\s+work$/i.test(credit)) {
    return credit;
  }

  if (page?.title) {
    await sleep(250);
    const wikitext = await fetchPageWikitext(host, page.title);
    const wtAuthor = extractAuthorFromWikitext(wikitext);
    if (isUsableArtist(wtAuthor)) return wtAuthor;
  }

  const uploader = String(ii?.user || '').replace(/~(?:commons|en)wiki\b/gi, '').trim();
  if (/^own\s+work$/i.test(credit) && isUsableArtist(uploader)) {
    return uploader;
  }

  const lic = cleanLicense(ext);
  if (/public\s*domain/i.test(lic)) {
    const desc = `${ext.ImageDescription?.value || ''} ${ext.Credit?.value || ''} ${ext.ObjectName?.value || ''}`;
    if (/\bNASA\b/i.test(desc)) return 'NASA';
    if (/\b(?:USAF|United States Air Force|USGS|NOAA|U\.S\. Government|USGov|USFWS|National Park Service)\b/i.test(desc)) {
      return 'U.S. Government (Public Domain)';
    }
  }

  if (isUsableArtist(uploader) && !/bot$/i.test(uploader)) return uploader;

  return '';
}

function buildCommonsUrl(sourceFile, descriptionUrl) {
  if (descriptionUrl && /^https?:\/\//i.test(descriptionUrl)) {
    return descriptionUrl;
  }
  const normalized = String(sourceFile || '').replace(/ /g, '_');
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(normalized).replace(/%3A/g, ':').replace(/%2F/g, '/')}`;
}

function resolveSourceHost(url) {
  return String(url || '').includes('en.wikipedia.org') ? 'English Wikipedia' : 'Wikimedia Commons';
}

function regenerateCreditsMarkdown(manifest, wondersManifest) {
  const lines = [
    '# Living World Atlas — Open-Licensed Media Attribution (`CREDITS.md`)',
    '',
    '## Earth Surface Textures (`assets/textures/`)',
    '- `earth_day.jpg`, `earth_day_8k.jpg` — NASA Blue Marble Next Generation (Public Domain, Credit: NASA Earth Observatory / Visible Earth)',
    '- `relief/august-*.webp` uses the [NASA Earth Observatory Blue Marble August composite with topography and bathymetry](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/), tiled at the original 21,600 × 10,800 resolution.',
    '- `earth_night.jpg` — NASA Black Marble Earth at Night (Public Domain, Credit: NASA Earth Observatory / Suomi NPP VIIRS)',
    '- `earth_normal.jpg`, `earth_specular.jpg`, `earth_clouds.jpg` — NASA / Three.js Open Planet Textures (MIT / Public Domain)',
    '',
    '## Country & Biome Photographs (`assets/photos/`)',
    ''
  ];

  for (const key of Object.keys(manifest).sort()) {
    const m = manifest[key];
    const sourceLink = m.commonsUrl ? `[${m.sourceFile}](${m.commonsUrl})` : m.sourceFile;
    lines.push(
      `- **${key}** (\`${m.file}\`) — *${m.caption}* | Source: ${sourceLink} | Credit: ${m.artist} | License: ${m.license}`
    );
  }

  const wonderIsos = Object.keys(wondersManifest || {}).sort();
  if (wonderIsos.length > 0) {
    lines.push('');
    lines.push('## Wildlife & Cuisine Wonder Photographs (`assets/photos/wonders/`)');
    lines.push('');
    for (const iso2 of wonderIsos) {
      for (const kind of ['wildlife', 'cuisine']) {
        const w = wondersManifest[iso2]?.[kind];
        if (!w) continue;
        const sourceLabel = w.sourceFile || w.title;
        const sourceLink = w.commonsUrl ? `[${sourceLabel}](${w.commonsUrl})` : sourceLabel;
        lines.push(
          `- **${iso2} (${kind})** (\`${w.file}\`) — *${w.title}* | Source: ${sourceLink} | Credit: ${w.artist} | License: ${w.license}`
        );
      }
    }
  }

  fs.writeFileSync(creditsMdPath, lines.join('\n') + '\n', 'utf8');
}

async function resolveTitlesMap(allSourceFiles) {
  const uniqueTitles = [...new Set(allSourceFiles.filter(Boolean))];
  const commonsPages = new Map();

  for (let i = 0; i < uniqueTitles.length; i += BATCH_SIZE) {
    const batch = uniqueTitles.slice(i, i + BATCH_SIZE);
    const batchNum = Math.floor(i / BATCH_SIZE) + 1;
    const totalBatches = Math.ceil(uniqueTitles.length / BATCH_SIZE);
    console.log(`  Commons batch ${batchNum}/${totalBatches} (${batch.length} titles)...`);
    const resolved = await queryBatch('commons.wikimedia.org', batch);
    for (const [title, page] of resolved) {
      commonsPages.set(title, { page, host: 'commons.wikimedia.org' });
    }
    if (i + BATCH_SIZE < uniqueTitles.length) {
      await sleep(BATCH_DELAY_MS);
    }
  }

  const missingOnCommons = uniqueTitles.filter((t) => {
    const rec = commonsPages.get(t);
    return !rec?.page || rec.page.missing !== undefined || !rec.page.imageinfo?.length;
  });

  if (missingOnCommons.length > 0) {
    console.log(`  Checking en.wikipedia.org fallback for ${missingOnCommons.length} file(s)...`);
    for (let i = 0; i < missingOnCommons.length; i += BATCH_SIZE) {
      await sleep(BATCH_DELAY_MS);
      const batch = missingOnCommons.slice(i, i + BATCH_SIZE);
      const enResolved = await queryBatch('en.wikipedia.org', batch);
      for (const t of batch) {
        const page = enResolved.get(t);
        if (page && page.missing === undefined && page.imageinfo?.length) {
          commonsPages.set(t, { page, host: 'en.wikipedia.org' });
        }
      }
    }
  }

  return commonsPages;
}

async function main() {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing photo manifest: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const wondersManifest = fs.existsSync(wondersManifestPath)
    ? JSON.parse(fs.readFileSync(wondersManifestPath, 'utf8'))
    : {};

  const heroEntries = Object.values(manifest);
  const wonderItems = [];
  for (const [iso2, pair] of Object.entries(wondersManifest)) {
    for (const kind of ['wildlife', 'cuisine']) {
      if (pair?.[kind]) {
        wonderItems.push({ id: `${iso2}:${kind}`, entry: pair[kind] });
      }
    }
  }

  console.log(
    `Hydrating photo credits for ${heroEntries.length} hero/biome photos + ${wonderItems.length} wonder photos from Wikimedia Commons...`
  );

  const allSourceFiles = [
    ...heroEntries.map((e) => e.sourceFile),
    ...wonderItems.map((w) => w.entry.sourceFile)
  ];
  const commonsPages = await resolveTitlesMap(allSourceFiles);

  let heroHydrated = 0;
  let heroUpdated = 0;
  let wonderHydrated = 0;
  let wonderUpdated = 0;
  const failures = [];

  for (const entry of heroEntries) {
    const rec = commonsPages.get(entry.sourceFile);
    const page = rec?.page;
    const host = rec?.host || 'commons.wikimedia.org';
    const ii = page?.imageinfo?.[0];

    if (!page || page.missing !== undefined || !ii) {
      failures.push(`hero ${entry.id}: Could not resolve ${entry.sourceFile} on Commons or en.wikipedia.org`);
      continue;
    }

    const artist = await resolveArtist(page, host);
    const license = cleanLicense(ii.extmetadata);
    const commonsUrl = buildCommonsUrl(entry.sourceFile, ii.descriptionurl);

    if (!artist || FORBIDDEN_ARTIST_RE.test(artist)) {
      failures.push(`hero ${entry.id}: Invalid/placeholder artist "${artist}" for ${entry.sourceFile}`);
      continue;
    }
    if (!license || FORBIDDEN_LICENSE_RE.test(license)) {
      failures.push(`hero ${entry.id}: Invalid/placeholder license "${license}" for ${entry.sourceFile}`);
      continue;
    }

    if (entry.artist !== artist || entry.license !== license || entry.commonsUrl !== commonsUrl) {
      heroUpdated++;
    }
    entry.artist = artist;
    entry.license = license;
    entry.commonsUrl = commonsUrl;
    heroHydrated++;
  }

  for (const { id, entry } of wonderItems) {
    const rec = commonsPages.get(entry.sourceFile);
    const page = rec?.page;
    const host = rec?.host || 'commons.wikimedia.org';
    const ii = page?.imageinfo?.[0];

    if (!page || page.missing !== undefined || !ii) {
      failures.push(`wonder ${id}: Could not resolve ${entry.sourceFile} on Commons or en.wikipedia.org`);
      continue;
    }

    const artist = await resolveArtist(page, host);
    const license = cleanLicense(ii.extmetadata);
    const commonsUrl = buildCommonsUrl(entry.sourceFile, ii.descriptionurl);
    const credit = `${artist} · ${license} · ${resolveSourceHost(commonsUrl)}`;

    if (!artist || FORBIDDEN_ARTIST_RE.test(artist)) {
      failures.push(`wonder ${id}: Invalid/placeholder artist "${artist}" for ${entry.sourceFile}`);
      continue;
    }
    if (!license || FORBIDDEN_LICENSE_RE.test(license)) {
      failures.push(`wonder ${id}: Invalid/placeholder license "${license}" for ${entry.sourceFile}`);
      continue;
    }

    if (
      entry.artist !== artist ||
      entry.license !== license ||
      entry.commonsUrl !== commonsUrl ||
      entry.credit !== credit
    ) {
      wonderUpdated++;
    }
    entry.artist = artist;
    entry.license = license;
    entry.commonsUrl = commonsUrl;
    entry.credit = credit;
    wonderHydrated++;
  }

  if (failures.length > 0) {
    console.error('❌ Photo attribution hydration FAILED:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  if (fs.existsSync(wondersManifestPath) || wonderItems.length > 0) {
    fs.writeFileSync(wondersManifestPath, JSON.stringify(wondersManifest, null, 2) + '\n', 'utf8');
  }
  regenerateCreditsMarkdown(manifest, wondersManifest);

  const creditsJsonPath = path.join(photosDir, 'CREDITS.json');
  if (fs.existsSync(creditsJsonPath)) {
    const creditsJson = Object.keys(manifest)
      .sort()
      .map((id) => ({
        id,
        file: manifest[id].file,
        title: manifest[id].title,
        caption: manifest[id].caption,
        sourceFile: manifest[id].sourceFile,
        artist: manifest[id].artist,
        license: manifest[id].license,
        commonsUrl: manifest[id].commonsUrl
      }));
    fs.writeFileSync(creditsJsonPath, JSON.stringify(creditsJson, null, 2) + '\n', 'utf8');
  }

  console.log(
    `\n✅ Hydrated ${heroHydrated}/${heroEntries.length} hero/biome photos (${heroUpdated} updated) + ` +
    `${wonderHydrated}/${wonderItems.length} wonder photos (${wonderUpdated} updated) — 0 placeholder artists/licenses.`
  );
  console.log('   Updated: assets/photos/manifest.json, assets/photos/wonders-manifest.json & assets/photos/CREDITS.md');
  for (const sampleId of ['PE', 'OM', 'UY', 'TW', 'SI', 'VA', 'BT']) {
    const s = manifest[sampleId];
    if (s) {
      console.log(`   Sample ${sampleId}: ${s.artist} · ${s.license} (${s.commonsUrl})`);
    }
  }
}

main().catch((err) => {
  console.error('❌ hydrate-photo-credits failed:', err);
  process.exit(1);
});

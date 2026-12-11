#!/usr/bin/env node
// Living World Atlas — Wikimedia Commons Photo Attribution Hydrator
// Queries Wikimedia Commons (with English Wikipedia fallback for local files)
// via MediaWiki Action API in polite batches of 20 titles to hydrate exact
// photographer/creator names, licenses, and canonical source URLs for every
// photograph in assets/photos/manifest.json, and regenerates assets/photos/CREDITS.md.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const photosDir = path.join(rootDir, 'assets', 'photos');
const manifestPath = path.join(photosDir, 'manifest.json');
const creditsMdPath = path.join(photosDir, 'CREDITS.md');

const USER_AGENT = 'LivingWorldAtlas/1.0 (educational open-source atlas)';
const BATCH_SIZE = 20;
const BATCH_DELAY_MS = 1200;

const FORBIDDEN_ARTIST_RE = /^(?:wikimedia\s+commons\s+contributor|unknown(?:\s+author)?|anonymous|contributor)$/i;
const FORBIDDEN_LICENSE_RE = /CC\s*BY-SA\s*\/\s*Public\s*Domain/i;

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
  // Remove <style> / <script> blocks if any
  s = s.replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '');
  // Separate list items cleanly with semicolons
  s = s.replace(/<\/li>\s*<li[^>]*>/gi, '; ');
  s = s.replace(/<\/?ul[^>]*>|<\/?ol[^>]*>|<\/?li[^>]*>/gi, ' ');
  // Separate paragraphs, table cells, divs, line breaks with spaces
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/<\/(p|div|tr|td|th)>/gi, ' ');
  // Strip remaining inline tags without injecting spaces (preserves "Yann;" / "Shiny Things.")
  s = s.replace(/<[^>]+>/g, '');
  s = decodeHtmlEntities(s);
  return s.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function cleanArtistText(rawHtml) {
  if (!rawHtml) return '';
  let s = stripHtmlPreserveStructure(rawHtml);

  // Extract name from "This Photo was taken by <Name>. Feel free to use..."
  const takenByMatch = s.match(/This\s+Photo\s+was\s+taken\s+by\s+([^.;]+?)(?:\.|\s+Feel\s+free|\s*$)/i);
  if (takenByMatch) {
    s = takenByMatch[1].trim();
  }

  // Collapse "Original uploader was X at Y" cleanly while keeping creator name
  const origUploaderMatch = s.match(/^Original\s+uploader\s+was\s+(.+?)(?:\s+at\s+[\w.-]+)?$/i);
  if (origUploaderMatch) {
    s = origUploaderMatch[1].trim();
  }

  // Clean Wikivoyage transfer boilerplate: "User: (WT-shared) Roundtheworld at wts wikivoyage"
  s = s.replace(/^User:\s*(?:\(WT-shared\)\s*)?(.+?)\s+at\s+wts\s+wikivoyage$/i, '$1 (Wikivoyage)');
  s = s.replace(/^User:\s*/i, '');

  // Strip Wikimedia utility links in parens: "(local | logs | global)", "(talk)", "(contribs)"
  s = s.replace(/\(\s*(?:local\s*\|\s*logs\s*\|\s*global|talk(?:\s*\|\s*contribs)?|contribs)\s*\)/gi, '');

  // Strip embedded email addresses like "<wikipedia@rling.com>"
  s = s.replace(/<[^>\s]+@[^>\s]+>/g, '');

  // Strip raw inline URLs (keep photographer's name intact)
  s = s.replace(/\bhttps?:\/\/\S+/gi, '');

  // Strip leading source filenames from derivative work bullets (e.g. "Registan_-_Gusjer.jpg: Gustavo Jeronimo")
  s = s.replace(/(?:^|;\s*)[^\s:;]+\.(?:jpe?g|png|gif|svg|tif|tiff|webp)\s*:\s*/gi, (m) =>
    m.startsWith(';') ? '; ' : ''
  );

  // Ensure clean separation before "Derivative work:" when not already preceded by punctuation
  s = s.replace(/([^;:,])\s+(Derivative\s+work\s*:)/gi, '$1; $2');
  s = s.replace(/(Derivative\s+work\s*:)\s*/gi, '$1 ');

  // Normalize punctuation spacing
  s = s
    .replace(/\s+([,;:])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s*\)/g, '')
    .replace(/;\s*;/g, ';')
    .replace(/\s{2,}/g, ' ')
    .replace(/[,;:\s]+$/g, '')
    .trim();

  // Remove stray sentence-ending period added by upload bots unless part of username (e.g. "Chainwit.")
  if (s.endsWith('.') && !/<a[^>]*>[^<]*\.<\/a>/i.test(String(rawHtml))) {
    s = s.slice(0, -1).trim();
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

  // Normalize hyphenated enwiki short codes like "CC-BY-SA-3.0" -> "CC BY-SA 3.0"
  lic = lic
    .replace(/^CC-BY-SA-(\d+\.\d+)(.*)$/i, 'CC BY-SA $1$2')
    .replace(/^CC-BY-(\d+\.\d+)(.*)$/i, 'CC BY $1$2')
    .replace(/^CC0[- ]1\.0$/i, 'CC0')
    .replace(/^pd$/i, 'Public domain')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return lic;
}

function extractAuthorFromWikitext(wikitext) {
  if (!wikitext) return '';
  // 1. Check {{Information | Author = ... }}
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
  // 2. Check explicit user link like [[:en:user:Junming]] or [[User:Foo|Bar]]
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
  if (/unknown\s+author/i.test(trimmed)) return false;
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

  // 1. Primary: extmetadata.Artist
  const artist = cleanArtistText(ext.Artist?.value);
  if (isUsableArtist(artist)) return artist;

  // 2. Fallback: extmetadata.Attribution
  const attribution = cleanArtistText(ext.Attribution?.value);
  if (isUsableArtist(attribution)) return attribution;

  // 3. Fallback: extmetadata.Credit (only if it names a creator/agency rather than "Own work")
  const credit = cleanArtistText(ext.Credit?.value);
  if (isUsableArtist(credit) && !/^own\s+work$/i.test(credit)) {
    return credit;
  }

  // 4. Fallback: inspect wikitext for explicit Author / User link (e.g. pages missing {{Information}})
  if (page?.title) {
    await sleep(300);
    const wikitext = await fetchPageWikitext(host, page.title);
    const wtAuthor = extractAuthorFromWikitext(wikitext);
    if (isUsableArtist(wtAuthor)) return wtAuthor;
  }

  // 5. Fallback: uploader username when self-published ("Own work")
  const uploader = String(ii?.user || '').trim();
  if (/^own\s+work$/i.test(credit) && isUsableArtist(uploader)) {
    return uploader;
  }

  // 6. Public domain agency / anonymous fallback
  const lic = cleanLicense(ext);
  if (/public\s*domain/i.test(lic)) {
    const desc = `${ext.ImageDescription?.value || ''} ${ext.Credit?.value || ''} ${ext.ObjectName?.value || ''}`;
    if (/\bNASA\b/i.test(desc)) return 'NASA';
    if (/\b(?:USAF|United States Air Force|USGS|NOAA|U\.S\. Government|USGov)\b/i.test(desc)) {
      return 'U.S. Government (Public Domain)';
    }
    return 'Unknown photographer (Public Domain)';
  }

  // Last resort for non-PD with missing Artist metadata: uploader
  if (isUsableArtist(uploader)) return uploader;

  return '';
}

function buildCommonsUrl(sourceFile, descriptionUrl) {
  if (descriptionUrl && /^https?:\/\//i.test(descriptionUrl)) {
    return descriptionUrl;
  }
  const normalized = String(sourceFile || '').replace(/ /g, '_');
  return `https://commons.wikimedia.org/wiki/${encodeURIComponent(normalized).replace(/%3A/g, ':').replace(/%2F/g, '/')}`;
}

function regenerateCreditsMarkdown(manifest) {
  const lines = [
    '# Living World Atlas — Open-Licensed Media Attribution (`CREDITS.md`)',
    '',
    '## Earth Surface Textures (`assets/textures/`)',
    '- `earth_day.jpg`, `earth_day_8k.jpg` — NASA Blue Marble Next Generation (Public Domain, Credit: NASA Earth Observatory / Visible Earth)',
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

  fs.writeFileSync(creditsMdPath, lines.join('\n') + '\n', 'utf8');
}

async function main() {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing photo manifest: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const entries = Object.values(manifest);
  console.log(`Hydrating photo credits for ${entries.length} photos from Wikimedia Commons...`);

  const commonsPages = new Map();
  for (let i = 0; i < entries.length; i += BATCH_SIZE) {
    const batch = entries.slice(i, i + BATCH_SIZE);
    const titles = batch.map((e) => e.sourceFile);
    const batchNum = Math.floor(i / BATCH_SIZE) + 1;
    const totalBatches = Math.ceil(entries.length / BATCH_SIZE);
    console.log(`  Batch ${batchNum}/${totalBatches} (${titles.length} titles)...`);
    const resolved = await queryBatch('commons.wikimedia.org', titles);
    for (const [title, page] of resolved) {
      commonsPages.set(title, { page, host: 'commons.wikimedia.org' });
    }
    if (i + BATCH_SIZE < entries.length) {
      await sleep(BATCH_DELAY_MS);
    }
  }

  // Fallback to en.wikipedia.org for any file hosted locally there (e.g. FoP-USonly files)
  const missingOnCommons = entries.filter((e) => {
    const rec = commonsPages.get(e.sourceFile);
    return !rec?.page || rec.page.missing !== undefined || !rec.page.imageinfo?.length;
  });

  if (missingOnCommons.length > 0) {
    console.log(
      `  Checking en.wikipedia.org fallback for ${missingOnCommons.length} file(s): ${missingOnCommons.map((e) => e.id).join(', ')}`
    );
    await sleep(BATCH_DELAY_MS);
    const enResolved = await queryBatch(
      'en.wikipedia.org',
      missingOnCommons.map((e) => e.sourceFile)
    );
    for (const e of missingOnCommons) {
      const page = enResolved.get(e.sourceFile);
      if (page && page.missing === undefined && page.imageinfo?.length) {
        commonsPages.set(e.sourceFile, { page, host: 'en.wikipedia.org' });
      }
    }
  }

  let hydratedCount = 0;
  let updatedCount = 0;
  const failures = [];

  for (const entry of entries) {
    const rec = commonsPages.get(entry.sourceFile);
    const page = rec?.page;
    const host = rec?.host || 'commons.wikimedia.org';
    const ii = page?.imageinfo?.[0];

    if (!page || page.missing !== undefined || !ii) {
      failures.push(`${entry.id}: Could not resolve ${entry.sourceFile} on Commons or en.wikipedia.org`);
      continue;
    }

    const artist = await resolveArtist(page, host);
    const license = cleanLicense(ii.extmetadata);
    const commonsUrl = buildCommonsUrl(entry.sourceFile, ii.descriptionurl);

    if (!artist || FORBIDDEN_ARTIST_RE.test(artist)) {
      failures.push(`${entry.id}: Invalid/placeholder artist "${artist}" for ${entry.sourceFile}`);
      continue;
    }
    if (!license || FORBIDDEN_LICENSE_RE.test(license)) {
      failures.push(`${entry.id}: Invalid/placeholder license "${license}" for ${entry.sourceFile}`);
      continue;
    }

    if (entry.artist !== artist || entry.license !== license || entry.commonsUrl !== commonsUrl) {
      updatedCount++;
    }
    entry.artist = artist;
    entry.license = license;
    entry.commonsUrl = commonsUrl;
    hydratedCount++;
  }

  if (failures.length > 0) {
    console.error('❌ Photo attribution hydration FAILED:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  regenerateCreditsMarkdown(manifest);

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

  console.log(`\n✅ Hydrated ${hydratedCount}/${entries.length} photos (${updatedCount} updated, 0 placeholder artists/licenses).`);
  console.log(`   Updated: assets/photos/manifest.json & assets/photos/CREDITS.md`);
  for (const sampleId of ['PE', 'MN', 'JP', 'OM', 'GE', 'UZ', 'CL', 'BIOME_STEPPE']) {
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

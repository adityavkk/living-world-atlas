#!/usr/bin/env node
// Fast esbuild static build pipeline for Living World Atlas.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { arrivalMaps, arrivalURL } from '../src/globe/arrival-maps.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function copyFileSafe(src, dest) {
  if (!fs.existsSync(src)) {
    throw new Error(`Required build input missing: ${path.relative(rootDir, src)}`);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return fs.statSync(dest).size;
}

function copyFileOptional(src, dest) {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return fs.statSync(dest).size;
}

function computeBuildHash(filePaths, extraStrings = []) {
  const hash = crypto.createHash('sha256');
  for (const fp of filePaths) {
    if (fs.existsSync(fp)) {
      hash.update(fs.readFileSync(fp));
    }
  }
  for (const str of extraStrings) {
    hash.update(String(str));
  }
  return hash.digest('hex').slice(0, 8);
}

function copyDirFiltered(srcDir, destDir, predicate) {
  if (!fs.existsSync(srcDir)) return { count: 0, bytes: 0, files: [], pruned: 0 };
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  let bytes = 0;
  const files = [];
  const copiedNames = new Set();
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    if (predicate && !predicate(entry.name)) continue;
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    fs.copyFileSync(src, dest);
    count += 1;
    bytes += fs.statSync(dest).size;
    files.push(entry.name);
    copiedNames.add(entry.name);
  }
  let pruned = 0;
  for (const entry of fs.readdirSync(destDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    if (!copiedNames.has(entry.name)) {
      fs.unlinkSync(path.join(destDir, entry.name));
      pruned += 1;
    }
  }
  files.sort();
  return { count, bytes, files, pruned };
}

async function build() {
  const t0 = performance.now();
  const forcePrepare = process.argv.includes('--prepare');

  fs.mkdirSync(distDir, { recursive: true });

  // 1. Run prepare-data.js if data JSONs are missing or --prepare was passed
  const requiredDataFiles = [
    path.join(distDir, 'data', 'countries.json'),
    path.join(distDir, 'data', 'world-geo.json'),
    path.join(distDir, 'data', 'flags.json'),
    path.join(distDir, 'data', 'admin1-index.json')
  ];
  const needsData = forcePrepare || requiredDataFiles.some((f) => !fs.existsSync(f));
  if (needsData) {
    const prepareScript = path.join(rootDir, 'scripts', 'prepare-data.js');
    if (!fs.existsSync(prepareScript)) {
      throw new Error('scripts/prepare-data.js not found while dist/data/*.json is missing.');
    }
    console.log('[build] Running scripts/prepare-data.js...');
    execFileSync(process.execPath, [prepareScript], {
      cwd: rootDir,
      stdio: 'inherit'
    });
  }

  // 2. Bundle unified World Voyage Odyssey app with esbuild (single lean entry -> dist/voyage.bundle.js)
  const legacyAtlasBundle = path.join(distDir, 'atlas.bundle.js');
  if (fs.existsSync(legacyAtlasBundle)) {
    fs.unlinkSync(legacyAtlasBundle);
  }

  const voyageEntry = path.join(rootDir, 'src', 'voyage', 'voyage-main.js');
  if (!fs.existsSync(voyageEntry)) {
    throw new Error('Required build entry missing: src/voyage/voyage-main.js');
  }
  const voyageBundleOut = path.join(distDir, 'voyage.bundle.js');
  await esbuild.build({
    entryPoints: [voyageEntry],
    bundle: true,
    format: 'esm',
    minify: true,
    sourcemap: false,
    outfile: voyageBundleOut,
    target: ['es2020', 'safari15']
  });
  const voyageBundleSize = fs.statSync(voyageBundleOut).size;

  // 3. Copy static shells, CSS, PWA manifest, and PNG + SVG icons
  const cssOut = path.join(distDir, 'atlas.css');
  const atlasStyles = ['atlas.css', 'landmark-explorer.css', 'journal-places.css']
    .map(file => fs.readFileSync(path.join(rootDir, 'src', 'styles', file), 'utf8')).join('\n');
  fs.writeFileSync(cssOut, atlasStyles);
  const cssSize = Buffer.byteLength(atlasStyles);
  const indexHtmlOut = path.join(distDir, 'index.html');
  copyFileSafe(
    path.join(rootDir, 'src', 'index.html'),
    indexHtmlOut
  );
  const voyageCssOut = path.join(distDir, 'voyage.css');
  const voyageStyles = ['voyage.css', 'atlas-places.css']
    .map(file => fs.readFileSync(path.join(rootDir, 'src', 'styles', file), 'utf8')).join('\n');
  fs.writeFileSync(voyageCssOut, voyageStyles);
  const voyageCssSize = Buffer.byteLength(voyageStyles);
  const livingWorldsCssOut = path.join(distDir, 'living-worlds.css');
  const livingWorldsCssSize = copyFileSafe(
    path.join(rootDir, 'src', 'styles', 'living-worlds.css'),
    livingWorldsCssOut
  );
  const voyageHtmlOut = path.join(distDir, 'voyage.html');
  copyFileSafe(
    path.join(rootDir, 'src', 'voyage.html'),
    voyageHtmlOut
  );
  copyFileSafe(
    path.join(rootDir, 'manifest.json'),
    path.join(distDir, 'manifest.json')
  );

  // Copy PNG & SVG icons (including padded safe-zone maskable icons) cleanly into dist/
  let iconsBytes = 0;
  let iconsCount = 0;
  for (const iconName of [
    'icon-180.png',
    'icon-192.png',
    'icon-512.png',
    'icon-192-maskable.png',
    'icon-512-maskable.png',
    'icon-192.svg',
    'icon-512.svg',
    'icon-192-maskable.svg',
    'icon-512-maskable.svg'
  ]) {
    const src = path.join(rootDir, 'assets', iconName);
    const dest = path.join(distDir, iconName);
    const sz = iconName.endsWith('.svg') ? copyFileSafe(src, dest) : copyFileOptional(src, dest);
    if (sz > 0) {
      iconsBytes += sz;
      iconsCount += 1;
    }
  }

  // 4. Copy Earth textures (including progressive 8K day texture), open-licensed photos,
  // Admin-1 JSONs, and recorded audio assets (copyDirFiltered prunes stale files automatically)
  const texturesSrcDir = path.join(rootDir, 'assets', 'textures');
  const texturesDistDir = path.join(distDir, 'assets', 'textures');
  fs.mkdirSync(texturesDistDir, { recursive: true });

  const coreTextures = [
    'earth_day.jpg',
    'earth_night.jpg',
    'earth_normal.jpg',
    'earth_specular.jpg',
    'earth_clouds.jpg'
  ];
  for (const texName of coreTextures) {
    copyFileSafe(
      path.join(texturesSrcDir, texName),
      path.join(texturesDistDir, texName)
    );
  }
  const earth8kSize = copyFileOptional(
    path.join(texturesSrcDir, 'earth_day_8k.jpg'),
    path.join(texturesDistDir, 'earth_day_8k.jpg')
  );
  const textures = copyDirFiltered(
    texturesSrcDir,
    texturesDistDir,
    (name) => !name.startsWith('.')
  );
  const relief = copyDirFiltered(
    path.join(texturesSrcDir, 'relief'), path.join(texturesDistDir, 'relief'),
    name => /^august-\d{3}\.webp$/.test(name)
  );
  if (relief.count !== 128) throw new Error('Incomplete regional Blue Marble tiles');
  const chart = copyDirFiltered(
    path.join(texturesSrcDir, 'chart'), path.join(texturesDistDir, 'chart'),
    name => /^chart-\d{3}\.webp$/.test(name)
  );
  if (chart.count !== 128) throw new Error('Incomplete regional chart');
  const photos = copyDirFiltered(
    path.join(rootDir, 'assets', 'photos'),
    path.join(distDir, 'assets', 'photos'),
    (name) => /\.(jpe?g|png|webp)$/i.test(name) || name === 'CREDITS.md'
  );
  const wonderPhotos = copyDirFiltered(
    path.join(rootDir, 'assets', 'photos', 'wonders'),
    path.join(distDir, 'assets', 'photos', 'wonders'),
    (name) => /\.(jpe?g|png|webp)$/i.test(name)
  );
  const admin1 = copyDirFiltered(
    path.join(rootDir, 'assets', 'admin1'),
    path.join(distDir, 'data', 'admin1'),
    (name) => /\.json$/i.test(name) && !name.startsWith('.')
  );
  const audioMusic = copyDirFiltered(
    path.join(rootDir, 'assets', 'audio', 'music'),
    path.join(distDir, 'assets', 'audio', 'music'),
    (name) => !name.startsWith('.')
  );
  const audioGreetings = copyDirFiltered(
    path.join(rootDir, 'assets', 'audio', 'greetings'),
    path.join(distDir, 'assets', 'audio', 'greetings'),
    (name) => !name.startsWith('.')
  );
  // Remove legacy dist/assets/audio/voices/ directory if no matching source dir exists
  const legacyVoicesDistDir = path.join(distDir, 'assets', 'audio', 'voices');
  if (!fs.existsSync(path.join(rootDir, 'assets', 'audio', 'voices')) && fs.existsSync(legacyVoicesDistDir)) {
    fs.rmSync(legacyVoicesDistDir, { recursive: true, force: true });
  }
  const totalPruned =
    textures.pruned +
    photos.pruned +
    wonderPhotos.pruned +
    admin1.pruned +
    audioMusic.pruned +
    audioGreetings.pruned;
  copyFileOptional(
    path.join(rootDir, 'assets', 'audio', 'music', 'manifest.json'),
    path.join(distDir, 'data', 'audio-music.json')
  );
  copyFileOptional(
    path.join(rootDir, 'assets', 'audio', 'audio-music.json'),
    path.join(distDir, 'data', 'audio-music.json')
  );
  copyFileOptional(
    path.join(rootDir, 'assets', 'audio', 'greetings', 'manifest.json'),
    path.join(distDir, 'data', 'audio-greetings.json')
  );
  copyFileOptional(
    path.join(rootDir, 'assets', 'audio', 'audio-greetings.json'),
    path.join(distDir, 'data', 'audio-greetings.json')
  );

  // 5. Collect full planetary media precache list, compute SHA-256 8-char build hash,
  // and stamp __BUILD_HASH__ + __PRECACHE_MEDIA_URLS__ into dist/sw.js
  copyFileSafe(path.join(rootDir, 'src', 'data', 'districts.json'), path.join(distDir, 'data', 'districts.json'));
  const arrivals = Object.values(arrivalMaps).map(arrivalURL);
  const precacheMediaSet = new Set(arrivals.map(url => './'+url));
  for (const name of ['audio-music.json', 'audio-greetings.json', 'districts.json']) {
    if (fs.existsSync(path.join(distDir, 'data', name))) {
      precacheMediaSet.add(`./data/${name}`);
    }
  }
  for (const name of audioGreetings.files) {
    precacheMediaSet.add(`./assets/audio/greetings/${name}`);
  }
  for (const name of admin1.files) {
    precacheMediaSet.add(`./data/admin1/${name}`);
  }
  for (const name of photos.files) {
    if (/\.(jpe?g|png|webp)$/i.test(name)) {
      precacheMediaSet.add(`./assets/photos/${name}`);
    }
  }
  for (const name of wonderPhotos.files) {
    if (/\.(jpe?g|png|webp)$/i.test(name)) {
      precacheMediaSet.add(`./assets/photos/wonders/${name}`);
    }
  }
  for (const name of audioMusic.files) {
    precacheMediaSet.add(`./assets/audio/music/${name}`);
  }
  for (const name of chart.files) precacheMediaSet.add('./assets/textures/chart/' + name);
  for (const name of relief.files) precacheMediaSet.add('./assets/textures/relief/' + name);
  const precacheMediaUrls = Array.from(precacheMediaSet);
  const precacheMediaJson = JSON.stringify(precacheMediaUrls, null, 2);

  const swSrcPath = path.join(rootDir, 'sw.js');
  if (!fs.existsSync(swSrcPath)) {
    throw new Error('Required build input missing: sw.js');
  }
  const swRaw = fs.readFileSync(swSrcPath, 'utf8');
  if (!swRaw.includes('__PRECACHE_MEDIA_URLS__')) {
    throw new Error('sw.js is missing __PRECACHE_MEDIA_URLS__ placeholder');
  }

  const buildHash = computeBuildHash(
    [
      voyageBundleOut,
      cssOut,
      voyageCssOut,
      livingWorldsCssOut,
      indexHtmlOut,
      voyageHtmlOut,
      path.join(distDir, 'data', 'countries.json'),
      path.join(distDir, 'data', 'admin1-index.json'),
      path.join(distDir, 'data', 'audio-music.json'),
      path.join(distDir, 'data', 'audio-greetings.json'),
      ...arrivals.map(url => path.join(distDir, url)),
      ...chart.files.map(name => path.join(texturesDistDir, 'chart', name)),
      ...relief.files.map(name => path.join(texturesDistDir, 'relief', name)),
      swSrcPath
    ],
    [precacheMediaJson]
  );

  const swStamped = swRaw
    .replace(/__BUILD_HASH__/g, buildHash)
    .replace(/__PRECACHE_MEDIA_URLS__/g, () => precacheMediaJson);
  fs.writeFileSync(path.join(distDir, 'sw.js'), swStamped, 'utf8');

  // Stamp build-hash cache-busters into dist/index.html so CSS & JS always update in atomic lockstep
  const indexHtmlStamped = fs.readFileSync(indexHtmlOut, 'utf8').replace(/__BUILD_HASH__/g, buildHash);
  fs.writeFileSync(indexHtmlOut, indexHtmlStamped, 'utf8');

  // 6. Emit dist/.nojekyll for clean static hosting (e.g. GitHub Pages)
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

  // 7. Print bundle & asset summary
  const dataBytes = requiredDataFiles.reduce(
    (sum, f) => sum + (fs.existsSync(f) ? fs.statSync(f).size : 0),
    0
  );
  const elapsedMs = Math.round(performance.now() - t0);

  console.log('\nWorld Voyage Odyssey — Unified Build Summary');
  console.log('--------------------------------------------');
  console.log(`  build hash      : ${buildHash} (lwa-cache-${buildHash})`);
  console.log(`  voyage.bundle.js: ${formatBytes(voyageBundleSize)}`);
  console.log(`  atlas.css       : ${formatBytes(cssSize)}`);
  console.log(`  voyage.css      : ${formatBytes(voyageCssSize)}`);
  console.log(`  living-worlds.css: ${formatBytes(livingWorldsCssSize)}`);
  console.log(`  data/*.json     : ${formatBytes(dataBytes)} (${requiredDataFiles.length} files)`);
  console.log(`  admin1/*.json   : ${formatBytes(admin1.bytes)} (${admin1.count} files)`);
  console.log(`  audio (music)   : ${formatBytes(audioMusic.bytes)} (${audioMusic.count} files)`);
  console.log(`  audio (voices)  : ${formatBytes(audioGreetings.bytes)} (${audioGreetings.count} files)`);
  console.log(`  icons           : ${formatBytes(iconsBytes)} (${iconsCount} files)`);
  console.log(`  textures        : ${formatBytes(textures.bytes)} (${textures.count} files${earth8kSize > 0 ? `, includes earth_day_8k.jpg ${formatBytes(earth8kSize)}` : ''})`);
  console.log(`  photos & credits: ${formatBytes(photos.bytes)} (${photos.count} files)`);
  console.log(`  wonder photos   : ${formatBytes(wonderPhotos.bytes)} (${wonderPhotos.count} files)`);
  if (totalPruned > 0) {
    console.log(`  stale pruned    : ${totalPruned} orphan file(s) removed from dist/`);
  }
  console.log(`  sw media cache  : ${precacheMediaUrls.length} URLs stamped into dist/sw.js`);
  console.log(`  completed in    : ${elapsedMs} ms\n`);
}

build().catch((err) => {
  console.error('[build] Failed:', err);
  process.exit(1);
});

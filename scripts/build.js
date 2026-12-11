#!/usr/bin/env node
// Fast esbuild static build pipeline for Living World Atlas.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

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

function copyDirFiltered(srcDir, destDir, predicate) {
  if (!fs.existsSync(srcDir)) return { count: 0, bytes: 0 };
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  let bytes = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    if (predicate && !predicate(entry.name)) continue;
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    fs.copyFileSync(src, dest);
    count += 1;
    bytes += fs.statSync(dest).size;
  }
  return { count, bytes };
}

async function build() {
  const t0 = performance.now();
  const forcePrepare = process.argv.includes('--prepare');

  fs.mkdirSync(distDir, { recursive: true });

  // 1. Run prepare-data.js if data JSONs are missing or --prepare was passed
  const requiredDataFiles = [
    path.join(distDir, 'data', 'countries.json'),
    path.join(distDir, 'data', 'world-geo.json'),
    path.join(distDir, 'data', 'flags.json')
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

  // 2. Bundle JS with esbuild
  const bundleOut = path.join(distDir, 'atlas.bundle.js');
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src', 'main.js')],
    bundle: true,
    format: 'esm',
    minify: true,
    sourcemap: false,
    outfile: bundleOut,
    target: ['es2020', 'safari15']
  });
  const bundleSize = fs.statSync(bundleOut).size;

  // 3. Copy static shell, CSS, PWA manifest, service worker, and icons
  const cssSize = copyFileSafe(
    path.join(rootDir, 'src', 'styles', 'atlas.css'),
    path.join(distDir, 'atlas.css')
  );
  copyFileSafe(
    path.join(rootDir, 'src', 'index.html'),
    path.join(distDir, 'index.html')
  );
  copyFileSafe(
    path.join(rootDir, 'manifest.json'),
    path.join(distDir, 'manifest.json')
  );
  copyFileSafe(
    path.join(rootDir, 'sw.js'),
    path.join(distDir, 'sw.js')
  );
  copyFileSafe(
    path.join(rootDir, 'assets', 'icon-192.svg'),
    path.join(distDir, 'icon-192.svg')
  );
  copyFileSafe(
    path.join(rootDir, 'assets', 'icon-512.svg'),
    path.join(distDir, 'icon-512.svg')
  );

  // 4. Copy Earth textures & open-licensed country/biome photos
  const textures = copyDirFiltered(
    path.join(rootDir, 'assets', 'textures'),
    path.join(distDir, 'assets', 'textures'),
    (name) => !name.startsWith('.')
  );
  const photos = copyDirFiltered(
    path.join(rootDir, 'assets', 'photos'),
    path.join(distDir, 'assets', 'photos'),
    (name) => /\.(jpe?g|png|webp)$/i.test(name) || name === 'CREDITS.md'
  );

  // 5. Emit dist/.nojekyll for clean static hosting (e.g. GitHub Pages)
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

  // 6. Print bundle & asset summary
  const dataBytes = requiredDataFiles.reduce(
    (sum, f) => sum + (fs.existsSync(f) ? fs.statSync(f).size : 0),
    0
  );
  const elapsedMs = Math.round(performance.now() - t0);

  console.log('\nLiving World Atlas — Build Summary');
  console.log('----------------------------------');
  console.log(`  atlas.bundle.js : ${formatBytes(bundleSize)}`);
  console.log(`  atlas.css       : ${formatBytes(cssSize)}`);
  console.log(`  data/*.json     : ${formatBytes(dataBytes)} (${requiredDataFiles.length} files)`);
  console.log(`  textures        : ${formatBytes(textures.bytes)} (${textures.count} files)`);
  console.log(`  photos & credits: ${formatBytes(photos.bytes)} (${photos.count} files)`);
  console.log(`  completed in    : ${elapsedMs} ms\n`);
}

build().catch((err) => {
  console.error('[build] Failed:', err);
  process.exit(1);
});

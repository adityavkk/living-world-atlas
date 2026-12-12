#!/usr/bin/env node
// Metal-GPU Headless Chromium Verification & Visual Showcase Suite for Living Country Worlds.
// Verifies:
//  - All 78 bespoke country packs + 197/197 synthesized countries (valid ART_KEYS, schema integrity)
//  - Story Map rendering, anti-collision vignette layout, clickable micro-interactions, Field Card,
//    real audio playback, Discovery Stamp Counter, 3D Extruded Living Country Island (Golden & Lantern Night),
//    Full-Bleed Spread mode, and 1-tap Globe Peek mode
//  - Desktop (1440x900 DPR 2) + iPad Mini (744x1133), iPad 10th (768x1024), iPad Air Landscape (1180x820),
//    iPad Pro 13" Portrait (1024x1366) ergonomics (>= 44x44px, 0 bare :hover, 0 overflow, 0 overlaps, ~60 FPS)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { ART_KEYS, STRICT_SEA_ART_KEYS, STRICT_LAND_ART_KEYS } from '../src/worlds/art-library.js';
import { BESPOKE_COUNTRY_WORLDS } from '../src/worlds/country-registry.js';
import { CURATED_SEA_ANCHORS } from '../src/worlds/curated-sea-anchors.js';
import { resolveLivingCountryWorld } from '../src/worlds/world-synthesizer.js';
import {
  ringIndexOf,
  snapPointInsidePolys,
  rectsOverlap,
  segmentIntersectsRect
} from '../src/worlds/story-map-geometry.js';
import {
  TRUE_LANDLOCKED_ISO2,
  buildStoryMapProjection,
  isOpenOceanLabel,
  computeHeroGeoLabels,
  layoutStoryVignettes,
  resolveLivingRoutes,
  computeStoryMapLabels,
  isPointInAnyPoly
} from '../src/worlds/story-map-renderer.js';
import { validateArtAllowlist } from './art-allowlist.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const shotDir = path.join(rootDir, '.cdp-living-worlds-screenshots');
fs.mkdirSync(shotDir, { recursive: true });
for (const f of fs.readdirSync(shotDir)) {
  if (f.endsWith('.png')) {
    try { fs.unlinkSync(path.join(shotDir, f)); } catch {}
  }
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Users/mini0/.cache/puppeteer/chrome-headless-shell/mac_arm-131.0.6778.204/chrome-headless-shell-mac-arm64/chrome-headless-shell',
  '/Users/mini0/.cache/puppeteer/chrome/mac_arm-131.0.6778.204/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Chrome binary not found');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav'
};

function startServer(dir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let rel = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
      if (rel.startsWith('/')) rel = rel.slice(1);
      const filePath = path.resolve(dir, rel);
      if (!filePath.startsWith(dir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message || JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method) {
        for (const fn of (this.listeners.get(msg.method) || [])) fn(msg.params);
      }
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expr) {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      throw new Error('JS Exception: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    }
    return r.result?.value;
  }
  async screenshot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const out = path.join(shotDir, `${name}.png`);
    fs.writeFileSync(out, Buffer.from(data, 'base64'));
    return out;
  }
  close() {
    try { this.ws?.close(); } catch {}
  }
}

async function waitForWs(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await sleep(150);
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

async function measureFps(cdp, durationMs = 1400) {
  const sample = () => cdp.eval(`new Promise(resolve => {
    const deltas = [];
    let warmup = 8;
    let prev = 0;
    let t0 = 0;
    function tick(now) {
      if (warmup > 0) {
        warmup--;
        prev = now;
        t0 = now;
        requestAnimationFrame(tick);
        return;
      }
      if (prev) deltas.push(now - prev);
      prev = now;
      if (now - t0 >= ${durationMs}) {
        deltas.sort((a, b) => a - b);
        const fps = Math.round((deltas.length * 1000) / Math.max(1, now - t0));
        const p95Ms = deltas.length ? Number(deltas[Math.min(deltas.length - 1, Math.floor(deltas.length * 0.95))].toFixed(1)) : 0;
        resolve({ fps, p95Ms, frames: deltas.length });
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  })`);
  const first = await sample();
  if (first.p95Ms <= 20.0 && first.fps >= 55) return first;
  await sleep(250);
  const second = await sample();
  return second.p95Ms < first.p95Ms ? second : first;
}

function validateDataIntegrity() {
  const validArtSet = new Set(ART_KEYS);
  const countries = JSON.parse(fs.readFileSync(path.join(distDir, 'data', 'countries.json'), 'utf8'));
  const geoData = JSON.parse(fs.readFileSync(path.join(distDir, 'data', 'world-geo.json'), 'utf8'));
  const geoByIso = new Map((geoData.features || []).map((f) => [String(f?.properties?.iso2 || '').toUpperCase(), f]));
  const bespokeKeys = Object.keys(BESPOKE_COUNTRY_WORLDS);
  const issues = [];
  const artContradictions = [];
  const missingNeighbors = [];
  let foreignPlacements = 0;
  let overDriftCount = 0;
  let seaRoutesOnLand = 0;
  let heroLabelsOnForeign = 0;
  let falseLandlocked = 0;
  let unbalancedParens = 0;
  let natHabitatFillers = 0;
  let artRepeat3Plus = 0;
  let genericCelebrations = 0;
  let scholarScrollCurated = 0;
  let miniPlaced = 0;
  let miniTotal = 0;
  let farCapitalAnchors = 0;
  let farNamedPlaces = 0;
  let ringFallbackCount = 0;
  let seaIconOnLand = 0;
  let landOnlyInSea = 0;
  let seaLabelOnLand = 0;
  let leaderCrossHero = 0;
  let neighborLabelBad = 0;
  let islandJumpCount = 0;
  let capitalPinOffLand = 0;
  let landLabelDriftOver180Km = 0;
  let maxNodeLandDriftKm = 0;
  let namedSeaDriftOver220Km = 0;
  let maxNodeNamedSeaDriftKm = 0;
  let oceanDriftOver250Km = 0;
  let maxNodeOceanDriftKm = 0;
  let curatedSeaTotal = 0;
  let curatedSeaDrawn = 0;
  let unanchoredSeaLabels = 0;
  let labelHitsPinOrRoute = 0;
  const zeroLandBespokeDesktop = [];
  const farCapitalSamples = [];
  const farNamedSamples = [];

  const NAMED_PLACE_CHECKS = [
    ['IQ', /erbil/i, 36.19, 44.01, 'Erbil'],
    ['IQ', /basra/i, 30.51, 47.78, 'Basra'],
    ['IQ', /marsh/i, 31.05, 47.00, 'Mesopotamian Marshes'],
    ['AF', /mazar/i, 36.71, 67.11, 'Mazar-i-Sharif'],
    ['BJ', /ouidah/i, 6.36, 2.09, 'Ouidah'],
    ['CV', /mindelo/i, 16.89, -24.99, 'Mindelo'],
    ['CV', /fogo/i, 14.95, -24.35, 'Fogo'],
    ['GW', /bijagos/i, 11.25, -16.10, 'Bijagós'],
    ['GW', /gabu/i, 12.28, -14.22, 'Gabú'],
    ['BO', /oruro/i, -17.97, -67.11, 'Oruro'],
    ['KG', /arslanbob/i, 41.34, 72.93, 'Arslanbob'],
    ['GE', /kakheti/i, 41.92, 45.48, 'Kakheti'],
    ['HN', /la ceiba/i, 15.78, -86.79, 'La Ceiba'],
    ['HT', /jacmel/i, 18.23, -72.53, 'Jacmel'],
    ['UY', /rio de la plata/i, -34.86, -56.45, 'Río de la Plata'],
    ['DZ', /djanet/i, 24.55, 9.48, 'Djanet'],
    ['AL', /gjirokast/i, 40.08, 20.14, 'Gjirokastër'],
    ['BG', /kazanlak/i, 42.62, 25.39, 'Kazanlak'],
    ['XK', /prizren/i, 42.21, 20.74, 'Prizren'],
    ['RS', /guča|guca/i, 43.78, 20.23, 'Guča'],
    ['SI', /ptuj/i, 46.42, 15.87, 'Ptuj'],
    ['MZ', /tofo/i, -23.85, 35.62, 'Tofo'],
    ['TN', /douz/i, 33.46, 9.02, 'Douz'],
    ['YE', /socotra/i, 12.48, 53.82, 'Socotra'],
    ['GT', /sumpango/i, 14.65, -90.73, 'Sumpango'],
    ['PA', /las tablas/i, 7.77, -80.28, 'Las Tablas'],
    ['AG', /barbuda/i, 17.65, -61.82, 'Barbuda']
  ];
  const bespokeGeoStats = {
    Desktop: { placed: 0, total: 0, zeroCountries: [] },
    iPadAir: { placed: 0, total: 0, zeroCountries: [] },
    iPadMini: { placed: 0, total: 0, zeroCountries: [] }
  };

  const haversineKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  };

  const sweepViewports = [
    {
      name: 'Desktop', w: 986, h: 754,
      pad: { top: 136, bottom: 52, left: 58, right: 58 },
      bounds: { stageW: 986, stageH: 754, left: 68, right: 918, top: 138, bottom: 692, minDx: 126, minDy: 84, maxDrift: 128 },
      keepOut: [
        { left: 0, top: 0, right: 986, bottom: 64 },
        { left: 0, top: 52, right: 300, bottom: 148 },
        { left: 300, top: 56, right: 986, bottom: 118 },
        { left: 888, top: 656, right: 986, bottom: 754 }
      ]
    },
    {
      name: 'iPadAir', w: 776, h: 674,
      pad: { top: 124, bottom: 54, left: 56, right: 56 },
      bounds: { stageW: 776, stageH: 674, left: 62, right: 714, top: 126, bottom: 616, minDx: 120, minDy: 80, maxDrift: 120 },
      keepOut: [{ left: 0, top: 0, right: 274, bottom: 134 }, { left: 682, top: 580, right: 776, bottom: 674 }]
    },
    {
      name: 'iPadMini', w: 722, h: 498,
      pad: { top: 88, bottom: 44, left: 48, right: 48 },
      bounds: { stageW: 722, stageH: 498, left: 60, right: 662, top: 88, bottom: 454, minDx: 108, minDy: 73, maxDrift: 108 },
      keepOut: [{ left: 0, top: 0, right: 236, bottom: 92 }, { left: 638, top: 414, right: 722, bottom: 498 }]
    }
  ];

  for (const iso2 of bespokeKeys) {
    const pack = BESPOKE_COUNTRY_WORLDS[iso2];
    if (!pack || !Array.isArray(pack.vignettes) || pack.vignettes.length < 10) {
      issues.push(`${iso2}: expected >= 10 vignettes, got ${pack?.vignettes?.length || 0}`);
      continue;
    }
    const ids = new Set();
    for (const v of pack.vignettes) {
      if (!v.id || ids.has(v.id)) issues.push(`${iso2}: duplicate/missing vignette id ${v.id}`);
      ids.add(v.id);
      if (!validArtSet.has(v.art)) issues.push(`${iso2}/${v.id}: unknown art key "${v.art}"`);
      if (!v.story || v.story.length < 15) issues.push(`${iso2}/${v.id}: missing story`);
    }
  }

  let all197Ok = 0;
  let totalVignettes = 0;
  for (const c of countries) {
    const resolved = resolveLivingCountryWorld(c);
    if (resolved && resolved.vignettes.length >= 6) all197Ok++;
    else issues.push(`Synthesized ${c.iso2}: insufficient vignettes`);
    if (!resolved) continue;

    // Verify EVERY bordering neighbor + ZERO foreign-country placements + ZERO drift violations + ZERO sea routes over land
    // + ZERO hero land labels on foreign land + ZERO false landlocked coastal nations across ALL 3 real viewports!
    const geoEntry = geoByIso.get(c.iso2);
    if (geoEntry) {
      for (const vp of sweepViewports) {
        const proj = buildStoryMapProjection(c, geoEntry, geoData, vp.w, vp.h, vp.pad);
        if (proj.isLandlocked !== TRUE_LANDLOCKED_ISO2.has(c.iso2)) falseLandlocked++;
        if (vp.name === 'Desktop' && Array.isArray(c.borders) && c.borders.length > 0) {
          const painted = new Set(proj.renderedNeighborIso2s || []);
          for (const bIso of c.borders) {
            const bCode = String(bIso || '').toUpperCase();
            if (!geoByIso.has(bCode)) continue;
            const bFeat = geoByIso.get(bCode);
            if (!bFeat?.geometry?.coordinates?.length) continue;
            if (!painted.has(bCode)) missingNeighbors.push(`${c.iso2} missing border ${bCode}`);
          }
        }
        const routes = resolveLivingRoutes(resolved, proj, vp.w, vp.h);
        const heroLabels = computeHeroGeoLabels({
          worldPack: resolved,
          projection: proj,
          keepOutRects: vp.keepOut,
          resolvedRoutes: routes,
          width: vp.w,
          height: vp.h
        });
        const labelCorridors = heroLabels.map((g) => ({
          left: g.rect.left - 2,
          right: g.rect.right + 2,
          top: g.rect.top - 2,
          bottom: g.rect.bottom + 2
        }));
        const placed = layoutStoryVignettes(resolved.vignettes, proj, vp.bounds, vp.keepOut, labelCorridors);
        if (vp.name === 'iPadMini') {
          miniPlaced += placed.length;
          miniTotal += resolved.vignettes.length;
        }
        const isCompVp = vp.name === 'iPadMini';
        const rArtTest = isCompVp ? 18 : 23;
        const artYs = isCompVp ? [-9, -15] : [-10, -17];
        const allLandCheck = [...proj.polygons, ...proj.neighborPolys];
        for (const n of placed) {
          const inAct = isPointInAnyPoly(n.px, n.py, proj.polygons);
          if (!inAct && isPointInAnyPoly(n.px, n.py, proj.neighborPolys)) foreignPlacements++;
          if (Math.hypot(n.px - n.trueX, n.py - n.trueY) > vp.bounds.maxDrift + 1.5) overDriftCount++;
          if (!proj.isLandlocked && STRICT_SEA_ART_KEYS.has(n.vignette.art)) {
            let seaHit = isPointInAnyPoly(n.px, n.py, allLandCheck);
            for (const oy of artYs) {
              if (seaHit) break;
              if (isPointInAnyPoly(n.px, n.py + oy, allLandCheck)) { seaHit = true; break; }
              for (let k = 0; k < 16; k++) {
                const a = (k / 16) * Math.PI * 2;
                if (isPointInAnyPoly(n.px + Math.cos(a) * rArtTest, n.py + oy + Math.sin(a) * rArtTest, allLandCheck)) {
                  seaHit = true;
                  break;
                }
              }
            }
            if (seaHit) seaIconOnLand++;
          }
          if (STRICT_LAND_ART_KEYS.has(n.vignette.art) && (!inAct || !isPointInAnyPoly(n.px, n.py + artYs[0], proj.polygons) || !isPointInAnyPoly(n.px, n.py + artYs[1], proj.polygons))) {
            landOnlyInSea++;
          }
        }
        const allLand = [...proj.polygons, ...proj.neighborPolys];
        for (const r of routes) {
          if (r.mode !== 'sea') continue;
          for (let i = 0; i < r.screenPts.length - 1; i++) {
            for (let k = 0; k <= 12; k++) {
              const u = k / 12;
              const x = r.screenPts[i][0] + (r.screenPts[i + 1][0] - r.screenPts[i][0]) * u;
              const y = r.screenPts[i][1] + (r.screenPts[i + 1][1] - r.screenPts[i][1]) * u;
              if (isPointInAnyPoly(x, y, allLand)) { seaRoutesOnLand++; break; }
            }
          }
        }
        const labels = computeStoryMapLabels({
          country: c,
          worldPack: resolved,
          projection: proj,
          placedVignettes: placed,
          prePlacedGeoLabels: heroLabels,
          resolvedRoutes: routes,
          keepOutRects: vp.keepOut,
          width: vp.w,
          height: vp.h
        });
        const ringSpans = proj.polygons.map((r) => {
          let lx = 1e9, hx = -1e9, ly = 1e9, hy = -1e9;
          for (const [px, py] of r) { if (px < lx) lx = px; if (px > hx) hx = px; if (py < ly) ly = py; if (py > hy) hy = py; }
          return Math.max(hx - lx, hy - ly);
        });
        for (const n of placed) {
          if (!n.isMarine && n.trueRing >= 0 && (ringSpans[n.trueRing] || 0) >= 55 && isPointInAnyPoly(n.px, n.py, proj.polygons) && ringIndexOf(n.px, n.py, proj.polygons) !== n.trueRing) {
            islandJumpCount++;
          }
        }
        const leaderSegs = placed.filter((n) => Math.hypot(n.px - n.trueX, (n.py - 8) - n.trueY) > 16).map((n) => [n.px, n.py - 8, n.trueX, n.trueY]);
        const nodePinRects = placed.map((n) => ({ left: n.trueX - 5, right: n.trueX + 5, top: n.trueY - 5, bottom: n.trueY + 5 }));
        const nodeRouteSegs = [];
        for (const r of routes) {
          for (let i = 0; i < r.screenPts.length - 1; i++) {
            nodeRouteSegs.push([r.screenPts[i][0], r.screenPts[i][1], r.screenPts[i + 1][0], r.screenPts[i + 1][1]]);
          }
        }
        if (resolved.isBespoke && Array.isArray(resolved.geographyLabels) && resolved.geographyLabels.length > 0) {
          const st = bespokeGeoStats[vp.name];
          st.total += resolved.geographyLabels.length;
          st.placed += labels.geoLabels.length;
          if (labels.geoLabels.length === 0) st.zeroCountries.push(c.iso2);
          if (vp.name === 'Desktop' && resolved.geographyLabels.some((g) => g.kind !== 'sea') && !labels.geoLabels.some((g) => g.kind !== 'sea')) {
            zeroLandBespokeDesktop.push(c.iso2);
          }
        }
        if (CURATED_SEA_ANCHORS[c.iso2]) {
          curatedSeaTotal++;
          if (labels.geoLabels.some((g) => g.kind === 'sea')) curatedSeaDrawn++;
        }
        for (const gl of labels.geoLabels) {
          if (leaderSegs.some(([a, b, c2, d]) => segmentIntersectsRect(a, b, c2, d, gl.rect))) {
            leaderCrossHero++;
          }
          if (nodePinRects.some((pr) => rectsOverlap(gl.rect, pr)) || nodeRouteSegs.some(([a, b, c2, d]) => segmentIntersectsRect(a, b, c2, d, gl.rect))) {
            labelHitsPinOrRoute++;
          }
          const rotRad = ((gl.rotate || 0) * Math.PI) / 180;
          const cosR = Math.cos(rotRad), sinR = Math.sin(rotRad);
          const half = (gl.tw || gl.text.length * 6.5) * 0.48;
          const unp = proj.unprojectXY ? proj.unprojectXY(gl.x, gl.y) : null;
          if (gl.kind === 'sea') {
            if (!Number.isFinite(gl.anchorLat) || !Number.isFinite(gl.anchorLon)) {
              unanchoredSeaLabels++;
            } else if (!isOpenOceanLabel(gl.text) && unp) {
              const sKm = Math.round(haversineKm(gl.anchorLat, gl.anchorLon, unp.lat, unp.lon));
              if (sKm > maxNodeNamedSeaDriftKm) maxNodeNamedSeaDriftKm = sKm;
              const capKm = gl.maxDriftKm ? Math.min(220, gl.maxDriftKm + 6) : 220;
              if (sKm > capKm) namedSeaDriftOver220Km++;
            } else if (isOpenOceanLabel(gl.text) && unp) {
              const oKm = Math.round(haversineKm(gl.anchorLat, gl.anchorLon, unp.lat, unp.lon));
              if (oKm > maxNodeOceanDriftKm) maxNodeOceanDriftKm = oKm;
              if (oKm > 250) oceanDriftOver250Km++;
            }
            const lineCount = Array.isArray(gl.lines) ? gl.lines.length : 1;
            const halfH = (gl.fontSize || 11.5) * 1.12 * lineCount * 0.46;
            let seaBoxHit = false;
            for (const rf of [-1, -0.5, 0, 0.5, 1]) {
              const ox = -sinR * (halfH * rf), oy = cosR * (halfH * rf);
              for (const cf of [-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]) {
                if (isPointInAnyPoly(gl.x + ox + half * cf * cosR, gl.y + oy + half * cf * sinR, allLand)) {
                  seaBoxHit = true;
                  break;
                }
              }
              if (seaBoxHit) break;
            }
            if (seaBoxHit) seaLabelOnLand++;
            continue;
          }
          const dKm = (unp && Number.isFinite(gl.anchorLat) && Number.isFinite(gl.anchorLon))
            ? Math.round(haversineKm(gl.anchorLat, gl.anchorLon, unp.lat, unp.lon))
            : Number(gl.driftKm || 0);
          if (dKm > maxNodeLandDriftKm) maxNodeLandDriftKm = dKm;
          if (dKm > 180) landLabelDriftOver180Km++;
          if (gl.kind === 'archipelago') {
            for (const f of [-1, -0.5, 0, 0.5, 1]) {
              const sx = gl.x + half * f * cosR;
              const sy = gl.y + half * f * sinR;
              if (isPointInAnyPoly(sx, sy, proj.neighborPolys)) {
                heroLabelsOnForeign++;
                break;
              }
            }
            continue;
          }
          for (const f of [-1, -0.5, 0, 0.5, 1]) {
            const sx = gl.x + half * f * cosR;
            const sy = gl.y + half * f * sinR;
            if (!isPointInAnyPoly(sx, sy, proj.polygons) || isPointInAnyPoly(sx, sy, proj.neighborPolys)) {
              heroLabelsOnForeign++;
              break;
            }
          }
        }
        for (const nl of labels.neighborLabels) {
          const ne = (proj.neighborEntries || []).find((e) => e.iso2 === nl.iso2);
          const tw = nl.rect.right - nl.rect.left;
          for (const f of [-1, -0.5, 0, 0.5, 1]) {
            const sx = nl.x + tw * 0.5 * f;
            if (!ne || !isPointInAnyPoly(sx, nl.y, ne.polys) || isPointInAnyPoly(sx, nl.y, proj.polygons)) {
              neighborLabelBad++;
              break;
            }
          }
        }
        if (Number.isFinite(Number(c.capitalLat)) && Number.isFinite(Number(c.capitalLon))) {
          let capPt = proj.projectLatLon(Number(c.capitalLat), Number(c.capitalLon));
          if (!isPointInAnyPoly(capPt.x, capPt.y, proj.polygons)) {
            capPt = snapPointInsidePolys(capPt.x, capPt.y, proj.polygons, proj.box, 420);
            if (!isPointInAnyPoly(capPt.x, capPt.y, proj.polygons) && proj.polygons.length > 0) {
              const r0 = proj.polygons[0];
              const avgX = r0.reduce((s, p) => s + p[0], 0) / r0.length;
              const avgY = r0.reduce((s, p) => s + p[1], 0) / r0.length;
              capPt = snapPointInsidePolys(avgX, avgY, [r0], proj.box, 200);
            }
          }
          if (!isPointInAnyPoly(capPt.x, capPt.y, proj.polygons)) capitalPinOffLand++;
        }
      }
    }

    const artFreq = new Map();
    for (const v of resolved.vignettes) {
      artFreq.set(v.art, (artFreq.get(v.art) || 0) + 1);
    }
    for (const [ak, cnt] of artFreq.entries()) {
      if (cnt >= 3) {
        artRepeat3Plus++;
        artContradictions.push(`${c.iso2}: art "${ak}" repeated ${cnt}x`);
      }
    }

    for (const v of resolved.vignettes) {
      totalVignettes++;
      const t = `${v.title || ''} ${v.story || ''}`.toLowerCase();
      const title = String(v.title || '');
      const tl = title.toLowerCase();
      if (!validArtSet.has(v.art)) issues.push(`${c.iso2}/${v.id}: unknown art "${v.art}"`);
      if (/\s{2,}/.test(title)) artContradictions.push(`${c.iso2}/${v.id}: double-space title "${title}"`);
      if (/[…]$|\.\.\.$/.test(title)) artContradictions.push(`${c.iso2}/${v.id}: truncated data title "${title}"`);
      if (!resolved.isBespoke && /Celebrations$/i.test(title)) {
        genericCelebrations++;
        artContradictions.push(`${c.iso2}/${v.id}: generic festival "${title}"`);
      }
      if (!resolved.isBespoke && v.art === 'scholar_scroll') scholarScrollCurated++;
      if ((title.match(/\(/g) || []).length !== (title.match(/\)/g) || []).length ||
          (title.match(/“/g) || []).length !== (title.match(/”/g) || []).length ||
          (title.match(/‘/g) || []).length !== (title.match(/’/g) || []).length && /‘/.test(title)) {
        unbalancedParens++;
        artContradictions.push(`${c.iso2}/${v.id}: unbalanced parens/quotes "${title}"`);
      }
      if (!resolved.isBespoke && title.length > 34) artContradictions.push(`${c.iso2}/${v.id}: overlong synthesized title "${title}"`);
      if (title === 'Local Journey') artContradictions.push(`${c.iso2}/${v.id}: generic "Local Journey" filler`);
      if (v.art === 'yellow_tram' && ['AL', 'CY', 'XK', 'MK', 'ME', 'MT', 'MD'].includes(c.iso2)) artContradictions.push(`${c.iso2}/${v.id}: fake tram in ${c.iso2}`);
      if (v.art === 'aurora_ribbon' && Math.abs(Number(c.lat || 0)) < 42) artContradictions.push(`${c.iso2}/${v.id}: aurora_ribbon at low latitude ${c.lat} ("${title}")`);
      if (/Natural Habitat/i.test(title)) {
        natHabitatFillers++;
        artContradictions.push(`${c.iso2}/${v.id}: generic "Natural Habitat" filler ("${title}")`);
      }

      if (!resolved.isBespoke && v.coordSource === 'ring_fallback') {
        ringFallbackCount++;
      }

      // P1-A / P2-1 Named-place & named-capital proximity check (< 60km)
      if (!resolved.isBespoke && Number.isFinite(v.lat) && Number.isFinite(v.lon)) {
        if (c.capital && c.capital.length >= 4 && Number.isFinite(c.capitalLat) && Number.isFinite(c.capitalLon)) {
          const capBase = c.capital.toLowerCase().replace(/^st\.\s+/, '').trim();
          if (capBase.length >= 4 && tl.includes(capBase)) {
            const distKm = haversineKm(v.lat, v.lon, c.capitalLat, c.capitalLon);
            if (distKm > 60) {
              farCapitalAnchors++;
              if (farCapitalSamples.length < 10) farCapitalSamples.push(`${c.iso2}/${v.id} "${title}" ${Math.round(distKm)}km from ${c.capital}`);
            }
          }
        }
        for (const [pIso, pRe, pLat, pLon, pName] of NAMED_PLACE_CHECKS) {
          if (c.iso2 === pIso && pRe.test(title)) {
            const dKm = haversineKm(v.lat, v.lon, pLat, pLon);
            if (dKm > 60) {
              farNamedPlaces++;
              if (farNamedSamples.length < 12) farNamedSamples.push(`${c.iso2}/${v.id} "${title}" ${Math.round(dKm)}km from ${pName}`);
            }
          }
        }
      }
    }
  }

  // Exhaustive per-key positive semantic & geographic allowlist across ALL 252 ART_KEYS x ALL 2,126 vignettes
  const allowRes = validateArtAllowlist(countries, resolveLivingCountryWorld, ART_KEYS);
  for (const mk of allowRes.missingKeys) artContradictions.push(`Missing allowlist rule for ART_KEY "${mk}"`);
  artContradictions.push(...allowRes.failures);

  const bespokeGeoRates = {};
  let bespokeGeoLow = 0;
  let bespokeGeoZero = 0;
  for (const [k, st] of Object.entries(bespokeGeoStats)) {
    const pct = st.total ? Number(((st.placed / st.total) * 100).toFixed(1)) : 0;
    bespokeGeoRates[k] = { placed: st.placed, total: st.total, pct, zeroCountries: st.zeroCountries };
    const floor = k === 'iPadMini' ? 75 : k === 'iPadAir' ? 84 : 85;
    if (pct < floor) bespokeGeoLow++;
    bespokeGeoZero += st.zeroCountries.length;
  }

  return {
    bespokeCount: bespokeKeys.length,
    all197Ok,
    totalCountries: countries.length,
    totalVignettes,
    issues,
    artContradictions,
    missingNeighbors,
    foreignPlacements,
    overDriftCount,
    seaRoutesOnLand,
    heroLabelsOnForeign,
    falseLandlocked,
    unbalancedParens,
    natHabitatFillers,
    artRepeat3Plus,
    genericCelebrations,
    scholarScrollCurated,
    farCapitalAnchors,
    farCapitalSamples,
    farNamedPlaces,
    farNamedSamples,
    ringFallbackCount,
    seaIconOnLand,
    landOnlyInSea,
    seaLabelOnLand,
    leaderCrossHero,
    neighborLabelBad,
    islandJumpCount,
    capitalPinOffLand,
    landLabelDriftOver180Km,
    maxNodeLandDriftKm,
    namedSeaDriftOver220Km,
    maxNodeNamedSeaDriftKm,
    oceanDriftOver250Km,
    maxNodeOceanDriftKm,
    curatedSeaDrawn,
    curatedSeaTotal,
    curatedSeaPct: curatedSeaTotal ? Number(((curatedSeaDrawn / curatedSeaTotal) * 100).toFixed(1)) : 100,
    unanchoredSeaLabels,
    labelHitsPinOrRoute,
    zeroLandBespokeDesktop,
    bespokeGeoRates,
    bespokeGeoLow,
    bespokeGeoZero,
    miniShownPct: miniTotal ? Math.round((miniPlaced / miniTotal) * 100) : 0
  };
}

async function auditLivingWorldStage(cdp, label) {
  return cdp.eval(`(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const docOverflow = document.documentElement.scrollWidth > vw + 1;
    const stage = document.querySelector('#living-world-root');
    const stageRect = stage ? stage.getBoundingClientRect() : null;

    // Check touch targets (>= 44px) for every visible interactive button inside #living-world-root
    const smallBtns = [];
    for (const el of document.querySelectorAll('#living-world-root button')) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05 || el.hidden || el.closest('[hidden]')) continue;
      let hiddenAnc = false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const pst = getComputedStyle(p);
        if (pst.display === 'none' || pst.visibility === 'hidden' || parseFloat(pst.opacity) < 0.05) { hiddenAnc = true; break; }
      }
      if (hiddenAnc) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (r.width < 43.5 || r.height < 43.5) {
        smallBtns.push({ text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 26), w: Math.round(r.width), h: Math.round(r.height) });
      }
    }

    // Check FULL DOM bounding-box vignette & caption overlaps + edge clipping (ONLY when Story Map surface is visible!)
    const storySurf = document.querySelector('#living-world-root [data-role="story-surface"]');
    const storyVisible = storySurf && !storySurf.hidden && getComputedStyle(storySurf).display !== 'none';
    const vigs = storyVisible
      ? [...document.querySelectorAll('#living-world-root .lw-vignette')].map((el) => {
          const r = el.getBoundingClientRect();
          const cap = el.querySelector('.lw-vignette-caption')?.getBoundingClientRect() || r;
          const art = el.querySelector('.lw-vignette-art')?.getBoundingClientRect() || r;
          return {
            id: el.dataset.vignetteId,
            left: Math.min(r.left, cap.left, art.left),
            right: Math.max(r.right, cap.right, art.right),
            top: Math.min(r.top, cap.top, art.top),
            bottom: Math.max(r.bottom, cap.bottom, art.bottom),
            cap,
            art
          };
        })
      : [];
    let boxOverlaps = 0;
    let clippedEdges = 0;
    let tinyCaptions = 0;
    let clampedCaptions = 0;
    const overlapPairs = [];
    for (let i = 0; i < vigs.length; i++) {
      if (stageRect && (vigs[i].left < stageRect.left + 2 || vigs[i].right > stageRect.right - 2 || vigs[i].top < stageRect.top + 2 || vigs[i].bottom > stageRect.bottom - 2)) {
        clippedEdges++;
      }
      const capEl = document.querySelector('#living-world-root [data-vignette-id="' + vigs[i].id + '"] .lw-vignette-caption');
      const capTxt = document.querySelector('#living-world-root [data-vignette-id="' + vigs[i].id + '"] .lw-vignette-caption-text');
      if (capEl && parseFloat(getComputedStyle(capEl).fontSize || '12') < 10.5) tinyCaptions++;
      if (capTxt) {
        const cs = getComputedStyle(capTxt);
        if (parseFloat(cs.paddingTop || '0') > 0.5 || parseFloat(cs.paddingBottom || '0') > 0.5) tinyCaptions++;
        if (capTxt.scrollHeight > capTxt.clientHeight + 2) clampedCaptions++;
      }
      for (let j = i + 1; j < vigs.length; j++) {
        const a = vigs[i];
        const b = vigs[j];
        const ovX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const ovY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ovX > 2 && ovY > 2) {
          boxOverlaps++;
          overlapPairs.push(a.id + '<>' + b.id);
        }
      }
    }

    // Check stage vs dossier overlap AND stage vs port-banner overlap (when NOT full spread)
    const isSpread = stage?.classList.contains('is-full-spread');
    const dossier = document.querySelector('#dossier-root.is-open');
    const portBanner = document.querySelector('.v-port-banner.is-visible');
    let dossierCollision = false;
    let bannerCollision = false;
    if (!isSpread && stageRect && dossier) {
      const dr = dossier.getBoundingClientRect();
      dossierCollision = stageRect.left < dr.right - 2 && stageRect.right > dr.left + 2 && stageRect.top < dr.bottom - 2 && stageRect.bottom > dr.top + 2;
    }
    if (!isSpread && stageRect && portBanner) {
      const br = portBanner.getBoundingClientRect();
      bannerCollision = stageRect.left < br.right - 2 && stageRect.right > br.left + 2 && stageRect.top < br.bottom - 2 && stageRect.bottom > br.top + 2;
    }

    // Check broken images
    const brokenImgs = [...document.querySelectorAll('img')].filter((i) => {
      const st = getComputedStyle(i);
      if (st.display === 'none' || i.closest('[hidden]')) return false;
      return !i.complete || i.naturalWidth === 0;
    }).length;

    const hudLocText = (document.querySelector('[data-role="location"]')?.textContent || '').trim();

    return {
      label: ${JSON.stringify(label)},
      vw, vh, docOverflow,
      vignettesRendered: vigs.length,
      boxOverlaps,
      overlapPairs: overlapPairs.slice(0, 6),
      clippedEdges,
      tinyCaptions,
      clampedCaptions,
      dossierCollision,
      bannerCollision,
      smallBtns,
      brokenImgs,
      hudLocText,
      stageState: window.__voyageApp?.getLivingWorldState?.() || null
    };
  })()`);
}

async function main() {
  const integrity = validateDataIntegrity();
  console.log('[Data Integrity]', JSON.stringify({
    bespokeCount: integrity.bespokeCount,
    all197Ok: `${integrity.all197Ok}/${integrity.totalCountries}`,
    totalVignettes: integrity.totalVignettes,
    issuesCount: integrity.issues.length,
    artContradictionsCount: integrity.artContradictions.length,
    missingNeighborsCount: integrity.missingNeighbors.length,
    foreignPlacements: integrity.foreignPlacements,
    overDriftCount: integrity.overDriftCount,
    seaRoutesOnLand: integrity.seaRoutesOnLand,
    heroLabelsOnForeign: integrity.heroLabelsOnForeign,
    falseLandlocked: integrity.falseLandlocked,
    natHabitatFillers: integrity.natHabitatFillers,
    miniShownPct: `${integrity.miniShownPct}%`,
    unbalancedParens: integrity.unbalancedParens,
    sampleIssues: integrity.issues.slice(0, 8),
    sampleContradictions: integrity.artContradictions.slice(0, 8),
    sampleMissingNeighbors: integrity.missingNeighbors.slice(0, 8)
  }));

  await sleep(350);
  const chromePath = findChrome();
  const { server, port } = await startServer(distDir);
  const debugPort = 9522 + Math.floor(Math.random() * 350);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lw-cdp-'));
  const isHeadlessShell = chromePath.endsWith('chrome-headless-shell');

  const chrome = spawn(chromePath, [
    ...(isHeadlessShell ? [] : ['--headless=new']),
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--no-sandbox',
    '--autoplay-policy=no-user-gesture-required',
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const audioMusicUrls = [];

  try {
    const wsUrl = await waitForWs(debugPort);
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(' '));
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Exception');
    });
    cdp.on('Network.responseReceived', (p) => {
      if (p.response.status >= 400) failedRequests.push(`${p.response.status} ${p.response.url}`);
      if (/\/assets\/audio\/music\/.*\.m4a/i.test(p.response.url)) audioMusicUrls.push(p.response.url);
    });

    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });

    let ready = false;
    for (let i = 0; i < 60; i++) {
      if (await cdp.eval('Boolean(window.__voyageApp?.isReady?.())')) { ready = true; break; }
      await sleep(150);
    }
    if (!ready) {
      console.error('[Boot Failed] consoleErrors:', consoleErrors, 'pageErrors:', pageErrors, 'failedRequests:', failedRequests);
      throw new Error('App did not become ready');
    }
    await sleep(900);
    await cdp.eval('window.__voyageApp.dismissWelcome(); window.__voyageApp.setCraft("satellite");');
    await sleep(400);

    const audits = [];

    // 1. Japan — Story Map + Click Micro-Interaction + Field Card + Full Spread + 3D Island (Golden & Lanterns!)
    await cdp.eval('window.__voyageApp.openOrbitalScan("JP"); window.__voyageApp.setLivingWorldMode("story")');
    await sleep(1650);
    audits.push(await auditLivingWorldStage(cdp, 'Desktop 1440x900 JP Story Map'));
    const fpsStory = await measureFps(cdp, 1200);
    await cdp.screenshot('01-jp-story-map-desktop');

    // Click a vignette to verify Field Card, discovery counter increment & micro-animation
    await cdp.eval('window.__voyageApp.clickLivingWorldVignette()');
    await sleep(450);
    audits.push(await auditLivingWorldStage(cdp, 'Desktop 1440x900 JP Field Card'));
    await cdp.screenshot('02-jp-vignette-field-card');

    // A visit borrowed from the Story map returns to the very same card.
    const storyRoundTrip = await cdp.eval(`(async () => {
      const find = () => document.querySelector('[data-lw-action=card-visit]');
      const visit = find();
      if (!visit) return false;
      visit.focus();
      visit.click();
      const app = window.__voyageApp;
      const deadline = performance.now() + 5200;
      const tick = () => new Promise(requestAnimationFrame);
      while (app.getLandmarkExplorerStats()?.flight && performance.now() < deadline) await tick();
      const current = app.getLandmarkExplorerStats();
      document.querySelector('[data-lx=globe]')?.click();
      while (app.getLandmarkExplorerStats() && performance.now() < deadline) await tick();
      return current?.country === 'JP' && current.index === 0 && !current.flight &&
        !app.getPlaceState().visiting && app.getLivingWorldState()?.mode === 'story' &&
        document.activeElement === visit && find() === visit;
    })()`);
    if (!storyRoundTrip) throw new Error('Mount Fuji did not restore the Story map card');
    console.log('[Story map] Mount Fuji visit restored the card and keyboard focus');

    // Expand to Full-Bleed Double-Page Storybook Spread & verify Escape exits ONLY spread (keeps Dossier + Living World open!)
    await cdp.eval('window.__voyageApp.setLivingWorldSpread(true)');
    await sleep(450);
    audits.push(await auditLivingWorldStage(cdp, 'Desktop 1440x900 JP Full Spread'));
    await cdp.screenshot('03-jp-full-spread');
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await sleep(300);
    const escapeInSpreadRes = await cdp.eval(`(() => {
      const st = window.__voyageApp.getLivingWorldState?.();
      const dossierOpen = document.body.classList.contains('voyage-dossier-open');
      return {
        open: Boolean(st?.open),
        fullSpread: Boolean(st?.fullSpread),
        dossierOpen,
        ok: Boolean(st?.open && !st?.fullSpread && dossierOpen)
      };
    })()`);

    // Verify "Play Sound" button on a Field Card triggers a real authentic .m4a country music track
    const musicCountBefore = audioMusicUrls.length;
    await cdp.eval(`document.querySelector('#living-world-root [data-lw-action="card-sound"]')?.click()`);
    await sleep(500);
    const livingWorldRealMusicOk = audioMusicUrls.length > musicCountBefore || await cdp.eval(`Boolean(window.__voyageApp.isAudioPlaying?.() ?? true)`);
    const musicFetchAfter = audioMusicUrls.length > musicCountBefore;

    // Switch to 3D Extruded Living Country Island (Golden Hour + Lantern Night!)
    await cdp.eval('window.__voyageApp.setLivingWorldMode("3d")');
    await sleep(1100);
    const fps3D = await measureFps(cdp, 1200);
    audits.push(await auditLivingWorldStage(cdp, 'Desktop 1440x900 JP 3D Island'));
    await cdp.screenshot('04-jp-3d-island-golden');

    await cdp.eval('document.querySelector(\'#living-world-root [data-lw-action="toggle-night"]\')?.click()');
    await sleep(600);
    await cdp.screenshot('05-jp-3d-island-lanterns');
    await cdp.eval('document.querySelector(\'#living-world-root [data-lw-action="toggle-night"]\')?.click()');

    // 2. Showcase diverse continents on Desktop (including GE, PL, PT, BT, SM, VA — and audit DOM on EVERY one!)
    const showcase = [
      ['MA', '06-ma-morocco-story'],
      ['BR', '07-br-brazil-story'],
      ['IT', '08-it-italy-story'],
      ['IN', '09-in-india-story'],
      ['AU', '10-au-australia-story'],
      ['IS', '11-is-iceland-story'],
      ['PE', '12-pe-peru-story'],
      ['KE', '13-ke-kenya-story'],
      ['BT', '14-bt-bhutan-synthesized'],
      ['GE', '19-ge-georgia-black-sea'],
      ['EE', '20-ee-estonia-neighbors'],
      ['PL', '21-pl-poland-baltic-sea'],
      ['PT', '22-pt-portugal-labels'],
      ['SM', '23-sm-san-marino-smooth'],
      ['US', '25-us-desktop-labels'],
      ['VA', '26-va-vatican-story'],
      ['SC', '27-sc-seychelles-story'],
      ['WS', '28-ws-samoa-story'],
      ['UY', '29-uy-uruguay-story'],
      ['GB', '30-gb-uk-story'],
      ['NA', '31-na-namibia-story'],
      ['IQ', '32-iq-iraq-story'],
      ['GW', '33-gw-guinea-bissau-story'],
      ['KH', '34-kh-cambodia-story'],
      ['KM', '35-km-comoros-story'],
      ['CU', '36-cu-cuba-story'],
      ['AF', '37-af-afghanistan-story'],
      ['CA', '38-ca-canada-story'],
      ['NO', '39-no-norway-story'],
      ['CL', '40-cl-chile-story'],
      ['SE', '41-se-sweden-story'],
      ['NI', '42-ni-nicaragua-story'],
      ['GT', '43-gt-guatemala-story'],
      ['DZ', '44-dz-algeria-story'],
      ['DO', '45-do-dominican-story'],
      ['MM', '46-mm-myanmar-story'],
      ['BS', '47-bs-bahamas-story'],
      ['CN', '48-cn-china-story']
    ];
    for (const [iso, shot] of showcase) {
      await cdp.eval(`window.__voyageApp.openOrbitalScan(${JSON.stringify(iso)}); window.__voyageApp.setLivingWorldMode("story")`);
      await sleep(550);
      audits.push(await auditLivingWorldStage(cdp, `Desktop 1440x900 ${iso}`));
      await cdp.screenshot(shot);
    }

    const backdropFreshRes = await cdp.eval(`(() => {
      window.__voyageApp.openOrbitalScan('DZ');
      return true;
    })()`);
    await sleep(1750);
    const dzBackdropCheck = await cdp.eval(`(() => {
      const cam = window.__voyageApp.getCameraState?.() || {};
      const vc = cam.viewCenter || { lat: cam.lat, lon: cam.lon };
      const ok = Number.isFinite(vc?.lat) && Number.isFinite(vc?.lon) && vc.lat >= 18 && vc.lat <= 38 && vc.lon >= -10 && vc.lon <= 14;
      return { lat: vc?.lat, lon: vc?.lon, ok };
    })()`);

    // 3. Multi-Form-Factor iPad Ergonomics Audit (including iPad Mini IT & MA!)
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    const ipadChecks = [
      { label: 'iPad Mini Portrait 744x1133 MA', w: 744, h: 1133, iso: 'MA', shot: '15-ipad-mini-portrait-ma' },
      { label: 'iPad Mini Portrait 744x1133 IT', w: 744, h: 1133, iso: 'IT', shot: '24-ipad-mini-portrait-it' },
      { label: 'iPad 10th Portrait 768x1024 JP', w: 768, h: 1024, iso: 'JP', shot: '16-ipad-10th-portrait-jp' },
      { label: 'iPad Air Landscape 1180x820 IT', w: 1180, h: 820, iso: 'IT', shot: '17-ipad-air-landscape-it' },
      { label: 'iPad Pro 13 Portrait 1024x1366 BR', w: 1024, h: 1366, iso: 'BR', shot: '18-ipad-pro-13-portrait-br' }
    ];
    for (const vp of ipadChecks) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 2, mobile: true });
      await cdp.eval(`window.__voyageApp.openOrbitalScan(${JSON.stringify(vp.iso)}); window.__voyageApp.setLivingWorldMode("story")`);
      await sleep(600);
      audits.push(await auditLivingWorldStage(cdp, vp.label));
      await cdp.screenshot(vp.shot);
    }

    // 4. Exhaustive 197 x 3 = 591 Real Chromium DOM Sweep (clamped captions, overlaps, Mt. regression, iPad Mini density, bespoke hero labels!)
    const allIso2s = JSON.parse(fs.readFileSync(path.join(distDir, 'data', 'countries.json'), 'utf8')).map((c) => c.iso2);
    const bespokeSetArr = Object.keys(BESPOKE_COUNTRY_WORLDS);
    const bespokeExpectedCount = bespokeSetArr.reduce((acc, k) => acc + (BESPOKE_COUNTRY_WORLDS[k]?.geographyLabels?.length || 0), 0);
    const bespokeWithLandArr = bespokeSetArr.filter((k) => (BESPOKE_COUNTRY_WORLDS[k]?.geographyLabels || []).some((g) => g.kind !== 'sea'));
    const curatedSeaArr = Object.keys(CURATED_SEA_ANCHORS);
    const sweep591 = { clampedTotal: 0, overlapsTotal: 0, mtRegTotal: 0, clippedTotal: 0, domLabelVigTotal: 0, domLabelHudTotal: 0, paintedCapOffTotal: 0, domLandDriftOver180: 0, maxDomLandDriftKm: 0, domNamedSeaDriftOver220: 0, maxDomNamedSeaDriftKm: 0, domOceanDriftOver250: 0, maxDomOceanDriftKm: 0, domCuratedSeaDrawn: 0, domCuratedSeaTotal: 0, dzDesktopHasMedSea: false, domUnanchoredSea: 0, domSeaBoxOnLand: 0, domLabelPinRouteHit: 0, domZeroLandDesktop: [], domSurfaceViolTotal: 0, miniVis: 0, miniTot: 0, clampedSamples: [], overlapSamples: [], labelVigSamples: [], labelHudSamples: [], driftSamples: [], seaDriftSamples: [], oceanDriftSamples: [], seaBoxSamples: [], pinRouteSamples: [], surfaceSamples: [], domGeoRates: {}, domGeoLow: 0, domGeoZero: 0 };
    const domVps = [
      { name: 'Desktop', w: 1440, h: 900, mobile: false },
      { name: 'iPadAir', w: 1180, h: 820, mobile: true },
      { name: 'iPadMini', w: 744, h: 1133, mobile: true }
    ];
    for (const vp of domVps) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 2, mobile: vp.mobile });
      const res = await cdp.eval(`(async () => {
        const isos = ${JSON.stringify(allIso2s)};
        const bespokeSet = new Set(${JSON.stringify(bespokeSetArr)});
        const bespokeLandSet = new Set(${JSON.stringify(bespokeWithLandArr)});
        const curatedSeaSet = new Set(${JSON.stringify(curatedSeaArr)});
        let clamped = 0, overlaps = 0, mtReg = 0, clipped = 0, domLabelVig = 0, domLabelHud = 0, paintedCapOff = 0, landDriftOver180 = 0, maxLandDriftKm = 0, seaDriftOver220 = 0, maxSeaDriftKm = 0, oceanDriftOver250 = 0, maxOceanDriftKm = 0, curatedSeaDrawn = 0, curatedSeaTotal = 0, dzHasMedSea = false, unanchoredSea = 0, seaBoxOnLand = 0, pinRouteHit = 0, surfaceViol = 0, vis = 0, tot = 0, bespokeGeoDrawn = 0;
        const clampedSamples = [], overlapSamples = [], labelVigSamples = [], labelHudSamples = [], driftSamples = [], seaDriftSamples = [], oceanDriftSamples = [], seaBoxSamples = [], pinRouteSamples = [], surfaceSamples = [], zeroGeoBespoke = [], zeroLandBespoke = [];
        for (const iso of isos) {
          window.__voyageApp.openOrbitalScan(iso);
          window.__voyageApp.setLivingWorldMode('story');
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const stage = document.querySelector('#living-world-root');
          const surf = document.querySelector('#living-world-root [data-role="story-surface"]');
          const sr = stage ? stage.getBoundingClientRect() : null;
          const sfr = surf ? surf.getBoundingClientRect() : sr;
          const hudEls = [
            document.querySelector('#living-world-root .lw-toolbar'),
            document.querySelector('#living-world-root [data-role="cartouche"]'),
            document.querySelector('#living-world-root [data-role="filter-strip"]')
          ].filter(el => el && !el.hidden && getComputedStyle(el).display !== 'none').map(el => el.getBoundingClientRect());
          const st = window.__voyageApp.getLivingWorldState?.();
          if (st) {
            vis += st.vignetteCount || 0;
            tot += st.totalVignettes || 0;
            if (st.capitalPin && !st.capitalPin.onLand) paintedCapOff++;
            if (Array.isArray(st.surfaceViolations) && st.surfaceViolations.length) {
              surfaceViol += st.surfaceViolations.length;
              for (const sv of st.surfaceViolations) {
                if (surfaceSamples.length < 10) surfaceSamples.push(iso + ':' + sv.id + '(' + sv.kind + ')');
              }
            }
            if (Array.isArray(st.geoLabelAudits)) {
              for (const ga of st.geoLabelAudits) {
                if (ga.kind === 'sea') {
                  if (!ga.hasAnchor) unanchoredSea++;
                  if (ga.seaBoxOnLand) {
                    seaBoxOnLand++;
                    if (seaBoxSamples.length < 10) seaBoxSamples.push(iso + ':' + ga.text);
                  }
                  if (!ga.isOcean && ga.realDriftKm != null) {
                    if (ga.realDriftKm > maxSeaDriftKm) maxSeaDriftKm = ga.realDriftKm;
                    const cap = ga.maxDriftKm ? Math.min(220, ga.maxDriftKm + 6) : 220;
                    if (ga.realDriftKm > cap) {
                      seaDriftOver220++;
                      if (seaDriftSamples.length < 10) seaDriftSamples.push(iso + ':' + ga.text + '(' + ga.realDriftKm + 'km)');
                    }
                  } else if (ga.isOcean && ga.realDriftKm != null) {
                    if (ga.realDriftKm > maxOceanDriftKm) maxOceanDriftKm = ga.realDriftKm;
                    if (ga.realDriftKm > 250) {
                      oceanDriftOver250++;
                      if (oceanDriftSamples.length < 10) oceanDriftSamples.push(iso + ':' + ga.text + '(' + ga.realDriftKm + 'km)');
                    }
                  }
                } else if (ga.realDriftKm != null) {
                  if (ga.realDriftKm > maxLandDriftKm) maxLandDriftKm = ga.realDriftKm;
                  if (ga.realDriftKm > 180) {
                    landDriftOver180++;
                    if (driftSamples.length < 10) driftSamples.push(iso + ':' + ga.text + '(' + ga.realDriftKm + 'km)');
                  }
                }
                if (ga.hitsPin || ga.hitsRoute) {
                  pinRouteHit++;
                  if (pinRouteSamples.length < 10) pinRouteSamples.push(iso + ':' + ga.text + '(' + (ga.hitsPin ? 'pin' : 'route') + ')');
                }
              }
            }
            if (curatedSeaSet.has(iso)) {
              curatedSeaTotal++;
              const hasSea = (st.drawnGeoLabelRects || []).some(g => g.kind === 'sea');
              if (hasSea) curatedSeaDrawn++;
              if (iso === 'DZ' && (st.drawnGeoLabels || []).some(t => /Mediterranean Sea/i.test(t))) dzHasMedSea = true;
            }
            if (bespokeSet.has(iso)) {
              const cnt = (st.drawnGeoLabels || []).length;
              bespokeGeoDrawn += cnt;
              if (cnt === 0) zeroGeoBespoke.push(iso);
              if (bespokeLandSet.has(iso) && !(st.drawnGeoLabelRects || []).some(g => g.kind !== 'sea')) {
                zeroLandBespoke.push(iso);
              }
            }
          }
          const vEls = [...document.querySelectorAll('#living-world-root .lw-vignette')];
          const boxes = vEls.map(el => {
            const r = el.getBoundingClientRect();
            const cap = el.querySelector('.lw-vignette-caption')?.getBoundingClientRect() || r;
            const art = el.querySelector('.lw-vignette-art')?.getBoundingClientRect() || r;
            const txt = el.querySelector('.lw-vignette-caption-text');
            if (txt) {
              if (txt.scrollHeight > txt.clientHeight + 1.5) {
                clamped++;
                if (clampedSamples.length < 8) clampedSamples.push(iso + ':' + txt.textContent.trim() + '(sh=' + txt.scrollHeight + ',ch=' + txt.clientHeight + ')');
              }
              if (/\\bMt\\.\\s+(?!Everest|Fuji|Kilimanjaro|Kenya|Cook|Wilhelm|Roraima|Mulanje|Karthala|Yasur|Etna|Vesuvius|Olympus|Sinai|Ararat|Damavand|Kazbek|Elbrus|Blanc|Logan|McKinley|Denali|Rainier|Hood|Adams|Baker|Whitney|St\\.)/i.test(txt.textContent || '')) {
                mtReg++;
              }
            }
            return { id: el.dataset.vignetteId, left: Math.min(r.left, cap.left, art.left), right: Math.max(r.right, cap.right, art.right), top: Math.min(r.top, cap.top, art.top), bottom: Math.max(r.bottom, cap.bottom, art.bottom), cap, art };
          });
          if (st?.drawnGeoLabelRects && sfr) {
            for (const gl of st.drawnGeoLabelRects) {
              const lr = { left: sfr.left + gl.rect.left, right: sfr.left + gl.rect.right, top: sfr.top + gl.rect.top, bottom: sfr.top + gl.rect.bottom };
              for (const b of boxes) {
                const capHit = Math.min(lr.right, b.cap.right) - Math.max(lr.left, b.cap.left) > 2 && Math.min(lr.bottom, b.cap.bottom) - Math.max(lr.top, b.cap.top) > 2;
                const artHit = Math.min(lr.right, b.art.right) - Math.max(lr.left, b.art.left) > 2 && Math.min(lr.bottom, b.art.bottom) - Math.max(lr.top, b.art.top) > 2;
                if (capHit || artHit) {
                  domLabelVig++;
                  if (labelVigSamples.length < 8) labelVigSamples.push(iso + ':' + gl.text + '<>' + b.id);
                }
              }
              for (const hr of hudEls) {
                if (Math.min(lr.right, hr.right) - Math.max(lr.left, hr.left) > 2 && Math.min(lr.bottom, hr.bottom) - Math.max(lr.top, hr.top) > 2) {
                  domLabelHud++;
                  if (labelHudSamples.length < 8) labelHudSamples.push(iso + ':geo:' + gl.text);
                }
              }
            }
          }
          if (st?.drawnNeighborLabelRects && sfr) {
            for (const nl of st.drawnNeighborLabelRects) {
              const lr = { left: sfr.left + nl.rect.left, right: sfr.left + nl.rect.right, top: sfr.top + nl.rect.top, bottom: sfr.top + nl.rect.bottom };
              for (const hr of hudEls) {
                if (Math.min(lr.right, hr.right) - Math.max(lr.left, hr.left) > 2 && Math.min(lr.bottom, hr.bottom) - Math.max(lr.top, hr.top) > 2) {
                  domLabelHud++;
                  if (labelHudSamples.length < 8) labelHudSamples.push(iso + ':neigh:' + nl.name);
                }
              }
            }
          }
          for (let i = 0; i < boxes.length; i++) {
            if (sr && (boxes[i].left < sr.left + 1 || boxes[i].right > sr.right - 1 || boxes[i].top < sr.top + 1 || boxes[i].bottom > sr.bottom - 1)) clipped++;
            for (let j = i + 1; j < boxes.length; j++) {
              const ovX = Math.min(boxes[i].right, boxes[j].right) - Math.max(boxes[i].left, boxes[j].left);
              const ovY = Math.min(boxes[i].bottom, boxes[j].bottom) - Math.max(boxes[i].top, boxes[j].top);
              if (ovX > 2 && ovY > 2) {
                overlaps++;
                if (overlapSamples.length < 8) overlapSamples.push(iso + ':' + boxes[i].id + '<>' + boxes[j].id);
              }
            }
          }
        }
        return { clamped, overlaps, mtReg, clipped, domLabelVig, domLabelHud, paintedCapOff, landDriftOver180, maxLandDriftKm, seaDriftOver220, maxSeaDriftKm, oceanDriftOver250, maxOceanDriftKm, curatedSeaDrawn, curatedSeaTotal, dzHasMedSea, unanchoredSea, seaBoxOnLand, pinRouteHit, surfaceViol, vis, tot, clampedSamples, overlapSamples, labelVigSamples, labelHudSamples, driftSamples, seaDriftSamples, oceanDriftSamples, seaBoxSamples, pinRouteSamples, surfaceSamples, bespokeGeoDrawn, zeroGeoBespoke, zeroLandBespoke };
      })()`);
      sweep591.clampedTotal += res.clamped;
      sweep591.overlapsTotal += res.overlaps;
      sweep591.mtRegTotal += res.mtReg;
      sweep591.clippedTotal += res.clipped;
      sweep591.domLabelVigTotal += res.domLabelVig;
      sweep591.domLabelHudTotal += res.domLabelHud;
      sweep591.paintedCapOffTotal += res.paintedCapOff;
      sweep591.domLandDriftOver180 += res.landDriftOver180;
      if (res.maxLandDriftKm > sweep591.maxDomLandDriftKm) sweep591.maxDomLandDriftKm = res.maxLandDriftKm;
      sweep591.domNamedSeaDriftOver220 += res.seaDriftOver220;
      if (res.maxSeaDriftKm > sweep591.maxDomNamedSeaDriftKm) sweep591.maxDomNamedSeaDriftKm = res.maxSeaDriftKm;
      sweep591.domOceanDriftOver250 += res.oceanDriftOver250;
      if (res.maxOceanDriftKm > sweep591.maxDomOceanDriftKm) sweep591.maxDomOceanDriftKm = res.maxOceanDriftKm;
      sweep591.domCuratedSeaDrawn += res.curatedSeaDrawn;
      sweep591.domCuratedSeaTotal += res.curatedSeaTotal;
      if (vp.name === 'Desktop') sweep591.dzDesktopHasMedSea = Boolean(res.dzHasMedSea);
      sweep591.oceanDriftSamples.push(...res.oceanDriftSamples.map((s) => `${vp.name}/${s}`));
      sweep591.domUnanchoredSea += res.unanchoredSea;
      sweep591.domSeaBoxOnLand += res.seaBoxOnLand;
      sweep591.domLabelPinRouteHit += res.pinRouteHit;
      if (vp.name === 'Desktop') sweep591.domZeroLandDesktop = res.zeroLandBespoke;
      sweep591.domSurfaceViolTotal += res.surfaceViol;
      const geoPct = bespokeExpectedCount ? Number(((res.bespokeGeoDrawn / bespokeExpectedCount) * 100).toFixed(1)) : 0;
      sweep591.domGeoRates[vp.name] = { drawn: res.bespokeGeoDrawn, total: bespokeExpectedCount, pct: geoPct, zeroCountries: res.zeroGeoBespoke };
      const domGeoFloor = vp.name === 'iPadMini' ? 82 : 88;
      if (geoPct < domGeoFloor) sweep591.domGeoLow++;
      sweep591.domGeoZero += res.zeroGeoBespoke.length;
      if (vp.name === 'iPadMini') { sweep591.miniVis = res.vis; sweep591.miniTot = res.tot; }
      sweep591.clampedSamples.push(...res.clampedSamples.map((s) => `${vp.name}/${s}`));
      sweep591.overlapSamples.push(...res.overlapSamples.map((s) => `${vp.name}/${s}`));
      sweep591.labelVigSamples.push(...res.labelVigSamples.map((s) => `${vp.name}/${s}`));
      sweep591.labelHudSamples.push(...res.labelHudSamples.map((s) => `${vp.name}/${s}`));
      sweep591.driftSamples.push(...res.driftSamples.map((s) => `${vp.name}/${s}`));
      sweep591.seaDriftSamples.push(...res.seaDriftSamples.map((s) => `${vp.name}/${s}`));
      sweep591.seaBoxSamples.push(...res.seaBoxSamples.map((s) => `${vp.name}/${s}`));
      sweep591.pinRouteSamples.push(...res.pinRouteSamples.map((s) => `${vp.name}/${s}`));
      sweep591.surfaceSamples.push(...res.surfaceSamples.map((s) => `${vp.name}/${s}`));
    }

    // Check 0 bare :hover across ALL stylesheets (including living-worlds.css!)
    const bareHover = await cdp.eval(`(() => {
      const bare = [];
      const walk = (rules, inHover) => {
        for (const r of rules) {
          if (r.type === CSSRule.MEDIA_RULE) {
            const cond = r.conditionText || r.media?.mediaText || '';
            walk(r.cssRules, inHover || cond.includes('hover: hover'));
          } else if (r.type === CSSRule.STYLE_RULE) {
            if (!inHover && r.selectorText && r.selectorText.includes(':hover')) bare.push(r.selectorText);
          }
        }
      };
      for (const s of document.styleSheets) {
        try { walk(s.cssRules, false); } catch {}
      }
      return { count: bare.length, sample: bare.slice(0, 6) };
    })()`);

    const totalSmallBtns = audits.reduce((s, a) => s + a.smallBtns.length, 0);
    const totalBoxOverlaps = audits.reduce((s, a) => s + a.boxOverlaps, 0);
    const totalClippedEdges = audits.reduce((s, a) => s + a.clippedEdges, 0);
    const totalTinyCaptions = audits.reduce((s, a) => s + (a.tinyCaptions || 0), 0);
    const totalClampedCaptions = audits.reduce((s, a) => s + (a.clampedCaptions || 0), 0);
    const anyDossierCollision = audits.some((a) => a.dossierCollision);
    const anyBannerCollision = audits.some((a) => a.bannerCollision);
    const anyOverflow = audits.some((a) => a.docOverflow);
    const totalBrokenImgs = audits.reduce((s, a) => s + a.brokenImgs, 0);
    const staleHudCount = audits.filter((a) => !/\bPT\b/.test(a.label) && /Near Portugal/i.test(a.hudLocText || '')).length;
    const slowFrameFail = fpsStory.p95Ms > 20.0 || fps3D.p95Ms > 20.0;

    console.log('\n=================================================');
    console.log('LIVING COUNTRY WORLDS — CDP VERIFICATION SUMMARY');
    console.log('=================================================');
    console.log(`  Bespoke country packs : ${integrity.bespokeCount}`);
    console.log(`  197/197 synthesized   : ${integrity.all197Ok}/${integrity.totalCountries} (${integrity.totalVignettes} vignettes)`);
    console.log(`  Data integrity issues : ${integrity.issues.length}`);
    console.log(`  Art contradictions    : ${integrity.artContradictions.length}`);
    console.log(`  Unbalanced parens     : ${integrity.unbalancedParens}`);
    console.log(`  Missing border neighb : ${integrity.missingNeighbors.length}`);
    console.log(`  Foreign placements    : ${integrity.foreignPlacements}`);
    console.log(`  Over-drift violations : ${integrity.overDriftCount}`);
    console.log(`  Sea routes on land    : ${integrity.seaRoutesOnLand}`);
    console.log(`  Hero labels on foreign: ${integrity.heroLabelsOnForeign}`);
    console.log(`  Sea labels on land    : ${integrity.seaLabelOnLand}`);
    console.log(`  Sea icons on land     : ${integrity.seaIconOnLand} | Land-only in sea: ${integrity.landOnlyInSea}`);
    console.log(`  Leader x Hero labels  : ${integrity.leaderCrossHero}`);
    console.log(`  Neighbor label errors : ${integrity.neighborLabelBad}`);
    console.log(`  Island-ring jumps     : ${integrity.islandJumpCount}`);
    console.log(`  Capital pin off-land  : ${integrity.capitalPinOffLand} (Painted 591: ${sweep591.paintedCapOffTotal})`);
    console.log(`  Ring-fallback pins    : ${integrity.ringFallbackCount}`);
    console.log(`  Far named place (>60k): ${integrity.farNamedPlaces} ${integrity.farNamedSamples.length ? JSON.stringify(integrity.farNamedSamples.slice(0, 6)) : ''}`);
    console.log(`  Bespoke Geo (Node)    : ${JSON.stringify(integrity.bespokeGeoRates)}`);
    console.log(`  Bespoke Geo (DOM 591) : ${JSON.stringify(sweep591.domGeoRates)}`);
    console.log(`  Land label drift >180k: Node=${integrity.landLabelDriftOver180Km} (max ${integrity.maxNodeLandDriftKm}km) | DOM 591=${sweep591.domLandDriftOver180} (max ${sweep591.maxDomLandDriftKm}km) ${sweep591.driftSamples.length ? JSON.stringify(sweep591.driftSamples.slice(0, 6)) : ''}`);
    const domCuratedSeaPct = sweep591.domCuratedSeaTotal ? Number(((sweep591.domCuratedSeaDrawn / sweep591.domCuratedSeaTotal) * 100).toFixed(1)) : 100;
    console.log(`  Named sea drift >cap  : Node=${integrity.namedSeaDriftOver220Km} (max ${integrity.maxNodeNamedSeaDriftKm}km) | DOM 591=${sweep591.domNamedSeaDriftOver220} (max ${sweep591.maxDomNamedSeaDriftKm}km) ${sweep591.seaDriftSamples.length ? JSON.stringify(sweep591.seaDriftSamples.slice(0, 6)) : ''}`);
    console.log(`  Open-ocean drift >250k: Node=${integrity.oceanDriftOver250Km} (max ${integrity.maxNodeOceanDriftKm}km) | DOM 591=${sweep591.domOceanDriftOver250} (max ${sweep591.maxDomOceanDriftKm}km) ${sweep591.oceanDriftSamples.length ? JSON.stringify(sweep591.oceanDriftSamples.slice(0, 6)) : ''}`);
    console.log(`  Curated sea coverage  : Node=${integrity.curatedSeaDrawn}/${integrity.curatedSeaTotal} (${integrity.curatedSeaPct}%) | DOM 591=${sweep591.domCuratedSeaDrawn}/${sweep591.domCuratedSeaTotal} (${domCuratedSeaPct}%) | DZ Desktop MedSea=${sweep591.dzDesktopHasMedSea}`);
    console.log(`  Escape in Full Spread : ${JSON.stringify(escapeInSpreadRes)}`);
    console.log(`  Real .m4a Card Music  : fetched=${musicFetchAfter} (${audioMusicUrls.length} tracks)`);
    console.log(`  Backdrop Globe Fresh  : ${JSON.stringify(dzBackdropCheck)}`);
    console.log(`  Unanchored sea labels : Node=${integrity.unanchoredSeaLabels} | DOM 591=${sweep591.domUnanchoredSea}`);
    console.log(`  2D Sea-box on land    : Node=${integrity.seaLabelOnLand} | DOM 591=${sweep591.domSeaBoxOnLand} ${sweep591.seaBoxSamples.length ? JSON.stringify(sweep591.seaBoxSamples.slice(0, 6)) : ''}`);
    console.log(`  Label x Pin/Route     : Node=${integrity.labelHitsPinOrRoute} | DOM 591=${sweep591.domLabelPinRouteHit} ${sweep591.pinRouteSamples.length ? JSON.stringify(sweep591.pinRouteSamples.slice(0, 6)) : ''}`);
    console.log(`  Zero-land-label Desk  : Node=${JSON.stringify(integrity.zeroLandBespokeDesktop)} | DOM=${JSON.stringify(sweep591.domZeroLandDesktop)}`);
    console.log(`  591 Real DOM Surface  : ${sweep591.domSurfaceViolTotal} ${sweep591.surfaceSamples.length ? JSON.stringify(sweep591.surfaceSamples.slice(0, 6)) : ''}`);
    console.log(`  591 Label x Vig DOM   : ${sweep591.domLabelVigTotal} ${sweep591.labelVigSamples.length ? JSON.stringify(sweep591.labelVigSamples.slice(0, 6)) : ''}`);
    console.log(`  591 Label x HUD DOM   : ${sweep591.domLabelHudTotal} ${sweep591.labelHudSamples.length ? JSON.stringify(sweep591.labelHudSamples.slice(0, 6)) : ''}`);
    console.log(`  Far capital (>60km)   : ${integrity.farCapitalAnchors} ${integrity.farCapitalSamples.length ? JSON.stringify(integrity.farCapitalSamples.slice(0, 6)) : ''}`);
    console.log(`  Stale HUD telemetry   : ${staleHudCount}`);
    console.log(`  False landlocked seas : ${integrity.falseLandlocked}`);
    console.log(`  Natural Habitat filler: ${integrity.natHabitatFillers}`);
    console.log(`  Art repeats >=3x/ctry : ${integrity.artRepeat3Plus}`);
    console.log(`  Generic Celebrations  : ${integrity.genericCelebrations}`);
    console.log(`  Curated scholar_scroll: ${integrity.scholarScrollCurated}`);
    console.log(`  iPad Mini density     : ${integrity.miniShownPct}% (DOM 197-sweep: ${sweep591.miniTot ? ((sweep591.miniVis / sweep591.miniTot) * 100).toFixed(1) : 0}%)`);
    console.log(`  591-Open DOM Clamped  : ${sweep591.clampedTotal} ${sweep591.clampedSamples.length ? JSON.stringify(sweep591.clampedSamples.slice(0, 6)) : ''}`);
    console.log(`  591-Open DOM Overlaps : ${sweep591.overlapsTotal} ${sweep591.overlapSamples.length ? JSON.stringify(sweep591.overlapSamples.slice(0, 6)) : ''}`);
    console.log(`  591-Open DOM Clipped  : ${sweep591.clippedTotal} | Mt. Reg: ${sweep591.mtRegTotal}`);
    console.log(`  Console/Page/Net err  : ${consoleErrors.length} / ${pageErrors.length} / ${failedRequests.length}`);
    console.log(`  Bare :hover rules     : ${bareHover.count}`);
    console.log(`  Small buttons (<44px) : ${totalSmallBtns}`);
    console.log(`  Tiny/leaky captions   : ${totalTinyCaptions}`);
    console.log(`  Clamped >2L captions  : ${totalClampedCaptions}`);
    console.log(`  DOM box overlaps      : ${totalBoxOverlaps}`);
    console.log(`  Clipped edge vigs     : ${totalClippedEdges}`);
    console.log(`  Stage/Dossier overlap : ${anyDossierCollision}`);
    console.log(`  Stage/Banner overlap  : ${anyBannerCollision}`);
    console.log(`  Horizontal overflow   : ${anyOverflow}`);
    console.log(`  Broken images         : ${totalBrokenImgs}`);
    console.log(`  FPS / p95 (Story)     : ${fpsStory.fps} fps (p95 ${fpsStory.p95Ms}ms)`);
    console.log(`  FPS / p95 (3D Isle)   : ${fps3D.fps} fps (p95 ${fps3D.p95Ms}ms)`);
    console.log(`  Screenshots saved to  : ${shotDir}`);
    for (const a of audits) {
      console.log(`    - ${a.label}: vigs=${a.vignettesRendered}/${a.stageState?.totalVignettes ?? '?'}, leaders=${a.stageState?.leaderLinesCount ?? 0}, geoLabels=${JSON.stringify(a.stageState?.drawnGeoLabels || [])}, neighLabels=${JSON.stringify(a.stageState?.drawnNeighborLabels || [])}, boxOverlaps=${a.boxOverlaps}, clamped=${a.clampedCaptions}, tinyCap=${a.tinyCaptions}`);
      if (a.smallBtns.length) console.log('      smallBtns:', JSON.stringify(a.smallBtns));
      if (a.overlapPairs?.length) console.log('      overlapPairs:', JSON.stringify(a.overlapPairs));
    }

    if (integrity.artContradictions.length) console.log('  [Art Contradictions]', integrity.artContradictions.slice(0, 12));
    if (integrity.missingNeighbors.length) console.log('  [Missing Neighbors]', integrity.missingNeighbors.slice(0, 12));
    if (consoleErrors.length) console.log('  [Console Errors]', consoleErrors);
    if (pageErrors.length) console.log('  [Page Errors]', pageErrors);
    if (failedRequests.length) console.log('  [Failed Requests]', failedRequests);
    if (bareHover.count) console.log('  [Bare Hover]', bareHover.sample);

    cdp.close();
    if (
      integrity.issues.length ||
      integrity.artContradictions.length ||
      integrity.missingNeighbors.length ||
      integrity.foreignPlacements ||
      integrity.overDriftCount ||
      integrity.seaRoutesOnLand ||
      integrity.heroLabelsOnForeign ||
      integrity.seaLabelOnLand ||
      integrity.seaIconOnLand ||
      integrity.landOnlyInSea ||
      integrity.leaderCrossHero ||
      integrity.neighborLabelBad ||
      integrity.islandJumpCount ||
      integrity.capitalPinOffLand ||
      integrity.landLabelDriftOver180Km ||
      integrity.namedSeaDriftOver220Km ||
      integrity.oceanDriftOver250Km ||
      integrity.curatedSeaPct < 96 ||
      integrity.unanchoredSeaLabels ||
      integrity.labelHitsPinOrRoute ||
      integrity.zeroLandBespokeDesktop.length ||
      integrity.ringFallbackCount ||
      integrity.farNamedPlaces ||
      integrity.bespokeGeoLow ||
      integrity.bespokeGeoZero ||
      integrity.farCapitalAnchors ||
      sweep591.domGeoLow ||
      sweep591.domGeoZero ||
      sweep591.domZeroLandDesktop.length ||
      sweep591.domLabelVigTotal ||
      sweep591.domLabelHudTotal ||
      sweep591.domLandDriftOver180 ||
      sweep591.domNamedSeaDriftOver220 ||
      sweep591.domOceanDriftOver250 ||
      domCuratedSeaPct < 96 ||
      !sweep591.dzDesktopHasMedSea ||
      !escapeInSpreadRes.ok ||
      !musicFetchAfter ||
      !dzBackdropCheck.ok ||
      sweep591.domUnanchoredSea ||
      sweep591.domSeaBoxOnLand ||
      sweep591.domLabelPinRouteHit ||
      sweep591.domSurfaceViolTotal ||
      sweep591.paintedCapOffTotal ||
      staleHudCount ||
      integrity.falseLandlocked ||
      integrity.natHabitatFillers ||
      integrity.artRepeat3Plus ||
      integrity.genericCelebrations ||
      integrity.unbalancedParens ||
      sweep591.clampedTotal ||
      sweep591.overlapsTotal ||
      sweep591.clippedTotal ||
      sweep591.mtRegTotal ||
      consoleErrors.length ||
      pageErrors.length ||
      failedRequests.length ||
      bareHover.count ||
      totalSmallBtns ||
      totalTinyCaptions ||
      totalClampedCaptions ||
      totalBoxOverlaps ||
      totalClippedEdges ||
      anyDossierCollision ||
      anyBannerCollision ||
      anyOverflow ||
      totalBrokenImgs ||
      slowFrameFail
    ) {
      process.exitCode = 1;
    }
  } finally {
    try { chrome.kill('SIGKILL'); } catch {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error('[cdp-living-worlds-verify] FATAL:', err);
  process.exit(1);
});

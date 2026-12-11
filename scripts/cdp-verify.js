#!/usr/bin/env node
// Real Metal-GPU Headless Chromium CDP Verification Harness for Living World Atlas.
// Serves dist/ over localhost, drives Desktop (1440x900), iPad Landscape (1024x768),
// and iPad Portrait (768x1024) viewports, clicks real projected globe coordinates
// (including microstates!), tests lenses, depth levels, audio synthesis, quests,
// pinch zoom, captures real PNG screenshots into .cdp-screenshots/, and checks
// for 0 console errors, 0 page errors, 0 broken images, and smooth FPS.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  extractLandmarkHeritageClue,
  extractNatureCultureClue,
  extractLanguageBorderClue,
  extractDailyMusicClue,
  extractMusicClue
} from '../src/game/passport-quests.js';
import { getLandmarkModelInfo } from '../src/globe/landmark-models.js';

function readJpegDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) { offset++; continue; }
    while (offset < buf.length && buf[offset] === 0xff) offset++;
    if (offset >= buf.length) break;
    const marker = buf[offset++];
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buf.length) break;
    const len = buf.readUInt16BE(offset);
    if (len < 2 || offset + len > buf.length) break;
    if (
      marker === 0xc0 || marker === 0xc1 || marker === 0xc2 || marker === 0xc3 ||
      marker === 0xc5 || marker === 0xc6 || marker === 0xc7 || marker === 0xc9 ||
      marker === 0xca || marker === 0xcb || marker === 0xcd || marker === 0xce || marker === 0xcf
    ) {
      return { height: buf.readUInt16BE(offset + 3), width: buf.readUInt16BE(offset + 5) };
    }
    offset += len;
  }
  return null;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const shotDir = path.join(rootDir, '.cdp-screenshots');
fs.mkdirSync(shotDir, { recursive: true });

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Users/mini0/.cache/puppeteer/chrome-headless-shell/mac_arm-131.0.6778.204/chrome-headless-shell-mac-arm64/chrome-headless-shell',
  '/Users/mini0/.cache/puppeteer/chrome/mac_arm-131.0.6778.204/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium'
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Chrome binary not found. Checked: ' + CHROME_CANDIDATES.join(', '));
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
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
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
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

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
        const list = this.listeners.get(msg.method) || [];
        for (const fn of list) fn(msg.params);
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
    const r = await this.send('Runtime.evaluate', {
      expression: expr,
      awaitPromise: true,
      returnByValue: true
    });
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
  async click(x, y) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none' });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }
  async drag(x1, y1, x2, y2, steps = 12) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x1, y: y1, button: 'none' });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x1, y: y1, button: 'left', clickCount: 1 });
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      await this.send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
        button: 'left',
        buttons: 1
      });
      await sleep(16);
    }
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x2, y: y2, button: 'left', clickCount: 1 });
  }
  async touchStart(touchPoints) {
    await this.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: touchPoints.map((p, idx) => ({
        x: Math.round(p.x),
        y: Math.round(p.y),
        id: p.id ?? (idx + 1),
        radiusX: p.radiusX ?? 12,
        radiusY: p.radiusY ?? 12,
        force: p.force ?? 1
      }))
    });
  }
  async touchMove(touchPoints) {
    await this.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: touchPoints.map((p, idx) => ({
        x: Math.round(p.x),
        y: Math.round(p.y),
        id: p.id ?? (idx + 1),
        radiusX: p.radiusX ?? 12,
        radiusY: p.radiusY ?? 12,
        force: p.force ?? 1
      }))
    });
  }
  async touchEnd(touchPoints = []) {
    await this.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: touchPoints.map((p, idx) => ({
        x: Math.round(p.x),
        y: Math.round(p.y),
        id: p.id ?? (idx + 1),
        radiusX: p.radiusX ?? 12,
        radiusY: p.radiusY ?? 12,
        force: p.force ?? 0
      }))
    });
  }
  async touchDrag(x1, y1, x2, y2, steps = 12, stepDelayMs = 16) {
    await this.touchStart([{ x: x1, y: y1, id: 1 }]);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      await this.touchMove([{
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
        id: 1
      }]);
      if (stepDelayMs > 0) await sleep(stepDelayMs);
    }
    await this.touchEnd([]);
  }
  async setTabletViewport(width, height, deviceScaleFactor = 2) {
    const isLandscape = width > height;
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor,
      mobile: true,
      screenOrientation: {
        type: isLandscape ? 'landscapePrimary' : 'portraitPrimary',
        angle: isLandscape ? 90 : 0
      }
    });
    await this.send('Emulation.setTouchEmulationEnabled', {
      enabled: true,
      maxTouchPoints: 5
    });
    await this.eval(`(() => { window.dispatchEvent(new Event('resize')); })()`);
    await sleep(420);
  }
  close() {
    try { this.ws?.close(); } catch {}
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function waitForWs(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await sleep(150);
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

async function main() {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/index.html not found. Run `npm run build` first.');
  }
  const chromePath = findChrome();
  const { server, port } = await startServer(distDir);
  const debugPort = 9222 + Math.floor(Math.random() * 500);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lwa-cdp-'));

  const isHeadlessShell = chromePath.endsWith('chrome-headless-shell');
  const chromeArgs = [
    ...(isHeadlessShell ? [] : ['--headless=new']),
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--no-sandbox',
    '--autoplay-policy=no-user-gesture-required',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,900',
    'about:blank'
  ];
  const chrome = spawn(chromePath, chromeArgs, { stdio: 'ignore' });

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    const wsUrl = await waitForWs(debugPort);
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Log.enable');

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        consoleErrors.push(p.args.map(a => a.value ?? a.description).join(' '));
      }
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Unknown exception');
    });
    cdp.on('Log.entryAdded', (p) => {
      if (p.entry?.level === 'error') consoleErrors.push(p.entry.text);
    });
    cdp.on('Network.loadingFailed', (p) => {
      if (!p.canceled) failedRequests.push(`${p.errorText} (${p.type})`);
    });

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440, height: 900, deviceScaleFactor: 2, mobile: false
    });

    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html` });
    await sleep(3000);

    // Wait until __ATLAS__ reports ready
    const ready = await cdp.eval(`(async () => {
      for (let i = 0; i < 60; i++) {
        if (window.__ATLAS__ && window.__ATLAS__.isReady && window.__ATLAS__.isReady()) return true;
        await new Promise(r => setTimeout(r, 150));
      }
      return false;
    })()`);

    const shots = [];
    const report = { ready, viewports: {}, checks: {}, consoleErrors, pageErrors, failedRequests };

    if (!ready) {
      shots.push(await cdp.screenshot('00-not-ready'));
      console.log(JSON.stringify({ ...report, shots }, null, 2));
      process.exit(1);
    }

    // 1. Desktop Hero Screenshot
    await sleep(800);
    shots.push(await cdp.screenshot('01-desktop-hero'));

    // Measure FPS & WebGL renderer info
    report.checks.webgl = await cdp.eval(`(() => {
      const c = document.querySelector('canvas');
      const gl = c && (c.getContext('webgl2') || c.getContext('webgl'));
      const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
      return {
        canvasW: c?.width, canvasH: c?.height,
        renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown',
        state: window.__ATLAS__.getState()
      };
    })()`);

    const measureFps = () => cdp.eval(`new Promise(res => {
      let frames = 0; const t0 = performance.now();
      function step() {
        frames++;
        const elapsed = performance.now() - t0;
        if (elapsed >= 1200) res(Math.round(frames * 1000 / elapsed));
        else requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    })`);

    report.checks.fps = await measureFps();

    // 1b. Static Data Audit (R6 P1-1 + R7 P2-2/P2-3/P2-5):
    //     - Verify 0 placeholder photo credits in dist/data/countries.json & PE credits Draceane + CC BY-SA 4.0
    //     - Verify PY scale is NOT caribbean_major & PY track is paraguayan_guitar (studio_demo)
    //     - Verify OM photoCredit cites English Wikipedia (not Wikimedia Commons)
    const staticCountriesRaw = JSON.parse(fs.readFileSync(path.join(distDir, 'data', 'countries.json'), 'utf8'));
    const staticCountriesList = Array.isArray(staticCountriesRaw)
      ? staticCountriesRaw
      : (staticCountriesRaw.countries || Object.values(staticCountriesRaw));

    report.checks.photoCredits = (() => {
      const placeholders = [];
      let peCredit = '';
      for (const c of staticCountriesList) {
        const blob = JSON.stringify(c);
        if (blob.includes('Wikimedia Commons Contributor') || blob.includes('CC BY-SA / Public Domain')) {
          placeholders.push(c.iso2 || c.name || 'unknown');
        }
        if (String(c.iso2 || '').toUpperCase() === 'PE') {
          peCredit = c?.media?.photoCredit || [c?.media?.photoArtist, c?.media?.photoLicense]
            .filter(Boolean)
            .join(' · ');
        }
      }
      const peOk = /Draceane/i.test(peCredit) && /CC BY-SA 4\.0/i.test(peCredit);
      return {
        totalCountries: staticCountriesList.length,
        placeholderCount: placeholders.length,
        placeholders: placeholders.slice(0, 10),
        peCredit,
        peOk,
        ok: placeholders.length === 0 && peOk
      };
    })();

    report.checks.paraguayMusic = (() => {
      const py = staticCountriesList.find((c) => String(c.iso2 || '').toUpperCase() === 'PY');
      const scaleId = py?.scaleId || py?.scale || py?.music?.scaleId || py?.music?.scale || '';
      const track = py?.musicTrack || py?.music?.track || null;
      const trackId = String(track?.id || track?.trackId || '');
      const trackFile = String(track?.file || '');
      const authenticity = String(track?.authenticity || '');
      const scaleOk = Boolean(scaleId) && scaleId !== 'caribbean_major';
      const trackOk = (trackId === 'paraguayan_guitar' || /paraguayan_guitar/i.test(trackFile)) && (authenticity === 'archival_disc' || authenticity === 'studio_demo');
      return {
        scaleId,
        trackId,
        trackFile,
        authenticity,
        scaleOk,
        trackOk,
        ok: scaleOk && trackOk
      };
    })();

    report.checks.omanWikipediaCredit = (() => {
      const om = staticCountriesList.find((c) => String(c.iso2 || '').toUpperCase() === 'OM');
      const photoCredit = String(om?.media?.photoCredit || '');
      const citesEnglishWikipedia = /English Wikipedia/i.test(photoCredit);
      const citesWikimediaCommons = /Wikimedia Commons/i.test(photoCredit);
      return {
        photoCredit,
        citesEnglishWikipedia,
        citesWikimediaCommons,
        ok: citesEnglishWikipedia && !citesWikimediaCommons
      };
    })();

    // 1c. V11 Gate: Zero Malformed UNESCO / Mystery / Daily Clues across ALL 197 nations
    //     Checks both runtime window.__LWA_DEBUG__ (if exposed) and passport-quests.js generators
    //     for 0 unmatched parentheses and 0 double "UNESCO: UNESCO" strings.
    report.checks.unescoCluesAudit = await (async () => {
      const hasUnbalancedParens = (str) => {
        let depth = 0;
        for (const ch of String(str || '')) {
          if (ch === '(') depth++;
          else if (ch === ')') {
            depth--;
            if (depth < 0) return true;
          }
        }
        return depth !== 0;
      };
      const hasDoubleUnesco = (str) => /UNESCO\s*:\s*UNESCO\b/i.test(String(str || ''));

      const runtimeClues = await cdp.eval(`(() => {
        const dbg = window.__LWA_DEBUG__ || window.__ATLAS__ || null;
        if (dbg && typeof dbg.getAllMysteryClues === 'function') {
          return dbg.getAllMysteryClues();
        }
        if (dbg && typeof dbg.auditMysteryClues === 'function') {
          return { audited: dbg.auditMysteryClues() };
        }
        return null;
      })()`);

      const unmatchedParens = [];
      const doubleUnesco = [];

      if (runtimeClues && Array.isArray(runtimeClues) && runtimeClues.length >= 195) {
        for (const entry of runtimeClues) {
          const iso2 = entry.iso2 || entry.code || '??';
          const fields = entry.clues && typeof entry.clues === 'object' ? entry.clues : entry;
          for (const [k, v] of Object.entries(fields)) {
            if (typeof v !== 'string') continue;
            if (hasUnbalancedParens(v)) unmatchedParens.push({ iso2, field: k, clue: v });
            if (hasDoubleUnesco(v)) doubleUnesco.push({ iso2, field: k, clue: v });
          }
        }
      } else {
        for (const c of staticCountriesList) {
          const iso2 = String(c.iso2 || c.code || '??').toUpperCase();
          const clues = {
            landmarkHeritage: extractLandmarkHeritageClue(c),
            natureCulture: extractNatureCultureClue(c),
            languageBorder: extractLanguageBorderClue(c),
            dailyMusic: extractDailyMusicClue(c),
            music: extractMusicClue(c)
          };
          for (const [field, clue] of Object.entries(clues)) {
            if (hasUnbalancedParens(clue)) unmatchedParens.push({ iso2, field, clue });
            if (hasDoubleUnesco(clue)) doubleUnesco.push({ iso2, field, clue });
          }
        }
      }

      return {
        source: runtimeClues && Array.isArray(runtimeClues) ? 'runtime' : 'module',
        totalCountries: staticCountriesList.length,
        unmatchedParenCount: unmatchedParens.length,
        doubleUnescoCount: doubleUnesco.length,
        sampleUnmatchedParens: unmatchedParens.slice(0, 8),
        sampleDoubleUnesco: doubleUnesco.slice(0, 8),
        ok: staticCountriesList.length >= 195 && unmatchedParens.length === 0 && doubleUnesco.length === 0
      };
    })();

    // 2. Real drag spin test (verify 1:1 trackball feel, NOT 244 deg wild spin!)
    const beforeCam = await cdp.eval(`window.__ATLAS__.getState().camera`);
    await cdp.drag(540, 450, 740, 410, 14);
    await sleep(600);
    const afterCam = await cdp.eval(`window.__ATLAS__.getState().camera`);
    const dragDeltaLon = Math.abs((afterCam?.lon ?? 0) - (beforeCam?.lon ?? 0));
    report.checks.dragMovedGlobe = dragDeltaLon > 3 && dragDeltaLon < 70;
    report.checks.dragDeltaLon = Math.round(dragDeltaLon * 10) / 10;

    // 2b. Verify surrounding-country picking + Crimea->UA + Full Western Sahara (6 pts)->null + Morocco (2 pts)->MA!
    const surroundTests = [
      { label: 'Rome', lat: 41.89, lon: 12.49, expect: 'IT' },
      { label: 'Nice', lat: 43.71, lon: 7.26, expect: 'FR' },
      { label: 'JohorBahru', lat: 1.49, lon: 103.74, expect: 'MY' },
      { label: 'Simferopol_Crimea', lat: 44.95, lon: 34.10, expect: 'UA' },
      { label: 'Sevastopol_Crimea', lat: 44.62, lon: 33.52, expect: 'UA' },
      { label: 'WSahara_Laayoune', lat: 27.15, lon: -13.20, expect: null },
      { label: 'WSahara_Smara', lat: 26.74, lon: -11.67, expect: null },
      { label: 'WSahara_Boujdour', lat: 26.13, lon: -14.48, expect: null },
      { label: 'WSahara_Dakhla', lat: 23.71, lon: -15.94, expect: null },
      { label: 'WSahara_Dakhla_Coastal', lat: 23.70, lon: -15.94, expect: null },
      { label: 'WSahara_Aousserd', lat: 22.55, lon: -14.33, expect: null },
      { label: 'WSahara_EasternStrip', lat: 24.20, lon: -13.10, expect: null },
      { label: 'Morocco_Marrakech', lat: 31.63, lon: -7.98, expect: 'MA' },
      { label: 'Morocco_TanTan', lat: 28.44, lon: -11.10, expect: 'MA' },
      { label: 'Mauritania_Nouadhibou', lat: 20.93, lon: -17.03, expect: 'MR' },
      { label: 'Spain_Ceuta', lat: 35.889, lon: -5.321, expect: 'ES' },
      { label: 'Spain_Melilla', lat: 35.292, lon: -2.938, expect: 'ES' },
      { label: 'Morocco_Tetouan', lat: 35.57, lon: -5.37, expect: 'MA' },
      { label: 'Morocco_Nador', lat: 35.17, lon: -2.93, expect: 'MA' }
    ];
    report.checks.surroundingPicks = [];
    for (const s of surroundTests) {
      const picked = await cdp.eval(`(async () => {
        window.__ATLAS__.focusLatLonImmediate(${s.lat}, ${s.lon}, 15);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const pt = window.__ATLAS__.projectLatLon(${s.lat}, ${s.lon});
        return pt?.visible ? window.__ATLAS__.pickAtScreen(pt.x, pt.y) : null;
      })()`);
      report.checks.surroundingPicks.push({ ...s, picked, ok: picked === s.expect });
    }

    // 2c. R6 P2-3 & P2-4: Real click/tap on Western Sahara (Laayoune + Dakhla coastal 23.70, -15.94)
    //     must display the "Western Sahara — Disputed Territory" toast while keeping selectedIso2 === null!
    await cdp.eval(`window.__ATLAS__.closeDossier()`);
    report.checks.westernSaharaTap = [];
    for (const wsPt of [
      { label: 'Laayoune', lat: 27.15, lon: -13.20 },
      { label: 'Dakhla', lat: 23.70, lon: -15.94 }
    ]) {
      const proj = await cdp.eval(`(async () => {
        const stack = document.querySelector('[data-role="toast-stack"]');
        if (stack) stack.innerHTML = '';
        window.__ATLAS__.focusLatLonImmediate(${wsPt.lat}, ${wsPt.lon}, 15);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        return window.__ATLAS__.projectLatLon(${wsPt.lat}, ${wsPt.lon});
      })()`);
      if (proj && proj.visible) {
        await cdp.click(proj.x, proj.y);
        await sleep(300);
        const res = await cdp.eval(`(() => ({
          selectedIso2: window.__ATLAS__.getState().selectedIso2,
          toastTitle: document.querySelector('.atlas-toast-title')?.textContent?.trim() || null,
          toastSub: document.querySelector('.atlas-toast-sub')?.textContent?.trim() || null
        }))()`);
        const ok = res.selectedIso2 === null && /Western Sahara\s*—\s*Disputed Territory/i.test(res.toastTitle || '');
        report.checks.westernSaharaTap.push({ ...wsPt, ...res, ok });
        // Wait past TouchController's 320ms double-tap window before clicking center pixel again
        await sleep(420);
      } else {
        report.checks.westernSaharaTap.push({ ...wsPt, ok: false, reason: 'not visible' });
      }
    }
    // Wait past TouchController's double-tap window before clicking center pixel on a new country
    await sleep(450);

    // 3. Real click picking test across diverse continents + microstate!
    const pickTargets = [
      { iso2: 'JP', name: 'Japan' },
      { iso2: 'BR', name: 'Brazil' },
      { iso2: 'EG', name: 'Egypt' },
      { iso2: 'SG', name: 'Singapore' },
      { iso2: 'IS', name: 'Iceland' },
      { iso2: 'IN', name: 'India' }
    ];
    report.checks.picking = [];
    for (const t of pickTargets) {
      // Rotate globe cleanly so the target country faces camera, then real-click its projected screen coordinates!
      const pt = await cdp.eval(`(async () => {
        const c = window.__ATLAS__.getCountry('${t.iso2}');
        if (!c) return null;
        window.__ATLAS__.focusLatLonImmediate(c.lat, c.lon, c.area < 20000 ? 15 : 22);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        return window.__ATLAS__.projectLatLon(c.lat, c.lon);
      })()`);
      if (pt && pt.visible) {
        await cdp.click(pt.x, pt.y);
        await sleep(500);
        const sel = await cdp.eval(`window.__ATLAS__.getState().selectedIso2`);
        report.checks.picking.push({ target: t.iso2, clickedAt: [Math.round(pt.x), Math.round(pt.y)], picked: sel, ok: sel === t.iso2 });
      } else {
        report.checks.picking.push({ target: t.iso2, ok: false, reason: 'not visible' });
      }
    }

    // 4. Open Japan Dossier -> verify Admin-1 Prefectures, 3D Landmark Pins, Spotlight Card, Dossier overflow & Real Audio
    await cdp.eval(`window.__ATLAS__.selectCountry('JP')`);
    await sleep(1400);
    report.checks.japanDetail = await cdp.eval(`window.__ATLAS__.getCountryDetailState()`);
    // R7 P2-1: Full Native Greeting Match on Japan (JP)
    report.checks.japanFullGreeting = await cdp.eval(`(() => {
      const nativeEl = document.querySelector('.greeting-native');
      const scopeEl = document.querySelector('[data-role="voice-provenance-scope"], .audio-provenance-scope');
      const nativeText = nativeEl?.textContent?.trim() || '';
      const scopeText = scopeEl?.textContent?.trim() || '';
      const hasFullNative = nativeText.includes('日本の文化と伝統音楽を探検しよう');
      const hasSpokenScope = /Spoken in audio:/i.test(scopeText) && scopeText.includes('こんにちは！');
      return { ok: hasFullNative && hasSpokenScope, nativeText, scopeText, hasFullNative, hasSpokenScope };
    })()`);
    report.checks.dossierOverflowX = await cdp.eval(`(() => {
      const p = document.querySelector('.dossier-panel') || document.querySelector('#dossier-root');
      return p ? (p.scrollWidth > p.clientWidth + 1) : false;
    })()`);
    shots.push(await cdp.screenshot('02-desktop-japan-dossier'));

    // Click Landmark #0 (Mount Fuji!) to test Landmark Spotlight Card on the 3D globe!
    await cdp.eval(`window.__ATLAS__.selectLandmark(0)`);
    await sleep(900);
    shots.push(await cdp.screenshot('02b-desktop-japan-landmark-spotlight'));
    await cdp.eval(`window.__ATLAS__.closeLandmarkSpotlight?.()`);

    // Click Hear Language + Play Melody + Instrument pad (wait slightly for .m4a decode!)
    report.checks.audio = await cdp.eval(`(async () => {
      const hearBtn = document.querySelector('[data-action="hear-language"]');
      if (hearBtn) hearBtn.click();
      await new Promise(r => setTimeout(r, 600));
      const playBtn = document.querySelector('[data-action="play-melody"]');
      if (playBtn) playBtn.click();
      await new Promise(r => setTimeout(r, 700));
      const pad = document.querySelector('.scale-pad-btn');
      if (pad) pad.click();
      await new Promise(r => setTimeout(r, 250));
      return window.__ATLAS__.getAudioStatus();
    })()`);

    // Switch to Music/Media tab & Scholar depth
    await cdp.eval(`(() => {
      document.querySelector('[data-depth="scholar"]')?.click();
      document.querySelector('[data-dossier-tab="music"]')?.click();
    })()`);
    await sleep(400);
    shots.push(await cdp.screenshot('03-desktop-music-studio-scholar'));

    // Switch to Media / Documentary tab & verify 0 broken images
    await cdp.eval(`document.querySelector('[data-dossier-tab="media"]')?.click()`);
    await sleep(500);
    report.checks.images = await cdp.eval(`(() => {
      const imgs = [...document.querySelectorAll('img')];
      const broken = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(i => i.src);
      return { total: imgs.length, broken };
    })()`);
    shots.push(await cdp.screenshot('04-desktop-media-theater'));

    // 4b. Test Italy zoom (20 Regions + Vatican/San Marino callout pearls) + Korea Pyeongjo music + Machu Picchu Search Enter!
    await cdp.eval(`window.__ATLAS__.selectCountry('IT')`);
    await sleep(1100);
    shots.push(await cdp.screenshot('02c-desktop-italy-enclaves'));

    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('KR');
      document.querySelector('[data-depth="scholar"]')?.click();
    })()`);
    await sleep(700);
    await cdp.eval(`document.querySelector('[data-dossier-tab="music"]')?.click()`);
    await sleep(400);
    shots.push(await cdp.screenshot('03b-desktop-korea-music'));

    // Search "Machu Picchu" + Enter -> verify Peru & Landmark Spotlight opens automatically!
    report.checks.landmarkSearchEnter = await cdp.eval(`(async () => {
      const inp = document.querySelector('#atlas-search');
      if (!inp) return { ok: false, reason: 'no search input' };
      inp.focus();
      inp.value = 'Machu Picchu';
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => setTimeout(r, 120));
      inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      await new Promise(r => setTimeout(r, 600));
      const det = window.__ATLAS__.getCountryDetailState();
      return { ok: det.iso2 === 'PE' && det.spotlightOpen === true, iso2: det.iso2, spotlightOpen: det.spotlightOpen, landmark: det.activeLandmark?.name };
    })()`);

    // 4c. Major Cities & Western Sahara Search Assertions (Mumbai->IN, Sevastopol->UA, Western Sahara & Laayoune->EH disputed)
    report.checks.cityAndDisputedSearch = await cdp.eval(`(async () => {
      const inp = document.querySelector('#atlas-search');
      if (!inp) return [{ ok: false, reason: 'no search input' }];
      const runQuery = async (query) => {
        inp.focus();
        inp.value = query;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 120));
        const firstBtn = document.querySelector('[data-role="search-results"] .search-result-item');
        const kind = firstBtn?.dataset?.resultKind || null;
        const iso2Attr = firstBtn?.dataset?.iso2 || null;
        const dispId = firstBtn?.dataset?.disputedId || null;
        const topText = firstBtn?.textContent?.replace(/\\s+/g, ' ').trim() || '';
        const toastCountDuringSearch = document.querySelectorAll('.atlas-toast').length;
        inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        await new Promise(r => setTimeout(r, 450));
        const selectedIso2 = window.__ATLAS__.getState().selectedIso2;
        const toastTitle = document.querySelector('.atlas-toast-title')?.textContent?.trim() || null;
        return { query, kind, iso2Attr, dispId, topText, selectedIso2, toastTitle, toastCountDuringSearch };
      };

      const mumbai = await runQuery('Mumbai');
      mumbai.ok = mumbai.kind === 'city' && mumbai.iso2Attr === 'IN' && mumbai.selectedIso2 === 'IN' && mumbai.toastCountDuringSearch === 0;

      const sevastopol = await runQuery('Sevastopol');
      sevastopol.ok = sevastopol.kind === 'city' && sevastopol.iso2Attr === 'UA' && sevastopol.selectedIso2 === 'UA' && sevastopol.toastCountDuringSearch === 0;

      // Select Morocco first to confirm Western Sahara search closes any open country dossier!
      window.__ATLAS__.selectCountry('MA');
      await new Promise(r => setTimeout(r, 250));
      const ws = await runQuery('Western Sahara');
      ws.ok = ws.kind === 'disputed' && ws.dispId === 'EH' && ws.selectedIso2 === null && /Western Sahara/i.test(ws.toastTitle || '') && ws.toastCountDuringSearch === 0;

      window.__ATLAS__.selectCountry('MA');
      await new Promise(r => setTimeout(r, 250));
      const laayoune = await runQuery('Laayoune');
      laayoune.ok = laayoune.kind === 'disputed' && laayoune.dispId === 'EH' && laayoune.selectedIso2 === null && /Western Sahara/i.test(laayoune.toastTitle || '') && laayoune.toastCountDuringSearch === 0;

      // R6 P2-7: Admin-1 subdivision search ("Crimea" -> Ukraine UA)
      window.__ATLAS__.closeDossier();
      await new Promise(r => setTimeout(r, 150));
      const crimea = await runQuery('Crimea');
      crimea.ok = crimea.kind === 'admin1' && crimea.iso2Attr === 'UA' && crimea.selectedIso2 === 'UA' && crimea.toastCountDuringSearch === 0;

      return [mumbai, sevastopol, ws, laayoune, crimea];
    })()`);

    // 4d. R7 P2-4: English Exonym Admin-1 Search Assertions (Bavaria->DE, Sicily->IT, Catalonia->ES, Lombardy->IT)
    report.checks.admin1ExonymSearch = await cdp.eval(`(async () => {
      const inp = document.querySelector('#atlas-search');
      if (!inp) return [{ ok: false, reason: 'no search input' }];
      const targets = [
        { query: 'Bavaria', expectIso2: 'DE' },
        { query: 'Sicily', expectIso2: 'IT' },
        { query: 'Catalonia', expectIso2: 'ES' },
        { query: 'Lombardy', expectIso2: 'IT' }
      ];
      const results = [];
      for (const t of targets) {
        window.__ATLAS__.closeDossier();
        await new Promise(r => setTimeout(r, 120));
        inp.focus();
        inp.value = t.query;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 140));
        const firstBtn = document.querySelector('[data-role="search-results"] .search-result-item');
        const kind = firstBtn?.dataset?.resultKind || null;
        const iso2Attr = firstBtn?.dataset?.iso2 || null;
        const topText = firstBtn?.textContent?.replace(/\\s+/g, ' ').trim() || '';
        const toastCountDuringSearch = document.querySelectorAll('.atlas-toast').length;
        inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        await new Promise(r => setTimeout(r, 420));
        const selectedIso2 = window.__ATLAS__.getState().selectedIso2;
        const ok =
          kind === 'admin1' &&
          iso2Attr === t.expectIso2 &&
          selectedIso2 === t.expectIso2 &&
          toastCountDuringSearch === 0;
        results.push({ query: t.query, expectIso2: t.expectIso2, kind, iso2Attr, topText, selectedIso2, ok });
      }
      return results;
    })()`);

    // 5. Switch Data Lenses (Political, Languages, Musical Regions)
    await cdp.eval(`(() => {
      window.__ATLAS__.closeLandmarkSpotlight?.();
      window.__ATLAS__.closeDossier();
      window.__ATLAS__.setLens('political');
      window.__ATLAS__.focusLatLonImmediate(22, 18, 25);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('05-desktop-lens-political'));

    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('languages');
      window.__ATLAS__.focusLatLonImmediate(8, 22, 25);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06b-desktop-lens-languages'));

    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('timezones');
      window.__ATLAS__.focusLatLonImmediate(20, 15, 25);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06c-desktop-lens-timezones'));

    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.selectCountry('FJ');
      window.__ATLAS__.focusLatLonImmediate(-18.2, 178.4, 12.6);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06d-desktop-fiji-close'));

    // Test Crimea/Ukraine 27 regions & FR->KE luminous 3D travel arc tube + Western Sahara hatch!
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('UA');
      window.__ATLAS__.focusLatLonImmediate(46.5, 33.8, 15.0);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06e-desktop-ukraine-crimea'));

    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('FR');
    })()`);
    await sleep(300);
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('KE');
      window.__ATLAS__.focusLatLonImmediate(22, 20, 24.0);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06f-desktop-travel-arc-fr-ke'));
    await cdp.eval(`window.__ATLAS__.closeDossier()`);

    // 06g: Egypt -> Senegal razor-sharp travel arc across bright Sahara sand
    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.selectCountry('EG');
    })()`);
    await sleep(300);
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('SN');
      window.__ATLAS__.focusLatLonImmediate(20.5, 7.5, 22.5);
    })()`);
    await sleep(1100);
    shots.push(await cdp.screenshot('06g-desktop-arc-eg-sn'));
    await cdp.eval(`window.__ATLAS__.closeDossier()`);

    // 06h: Political lens centered on Morocco + full hatched Western Sahara
    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('political');
      window.__ATLAS__.focusLatLonImmediate(27.5, -10.0, 15.8);
    })()`);
    await sleep(700);
    shots.push(await cdp.screenshot('06h-desktop-morocco-wsahara'));

    // 06i (R6 P2-6 + P2-4): Verify Desktop 1440x900 Political lens Legend vs Toast non-overlap
    //     (with Dossier OPEN for tightest layout!) + Disputed Territory legend swatch present!
    const wsClickPt = await cdp.eval(`(async () => {
      window.__ATLAS__.setLens('political');
      window.__ATLAS__.selectCountry('MA');
      await new Promise(r => setTimeout(r, 400));
      window.__ATLAS__.focusLatLonImmediate(27.15, -13.20, 15.8);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return window.__ATLAS__.projectLatLon(27.15, -13.20);
    })()`);
    if (wsClickPt && wsClickPt.visible) {
      await cdp.click(wsClickPt.x, wsClickPt.y);
      await sleep(350);
    }
    report.checks.desktopToastLegendClearance = await cdp.eval(`(() => {
      const legend = document.querySelector('.atlas-lens-legend, [data-role="lens-legend"]');
      const toast = document.querySelector('.atlas-toast');
      const legendRect = legend ? legend.getBoundingClientRect() : null;
      const toastRect = toast ? toast.getBoundingClientRect() : null;
      const hasDisputedSwatch = Boolean(
        legend?.querySelector('.legend-swatch-disputed') &&
        /Disputed Territory/i.test(legend?.textContent || '')
      );
      const gapPx = (legendRect && toastRect) ? Math.round(toastRect.left - legendRect.right) : null;
      const ok = Boolean(
        legendRect && legendRect.width > 0 &&
        toastRect && toastRect.width > 0 &&
        toastRect.left >= legendRect.right + 8 &&
        hasDisputedSwatch
      );
      return {
        ok,
        hasDisputedSwatch,
        legendRight: legendRect ? Math.round(legendRect.right) : null,
        toastLeft: toastRect ? Math.round(toastRect.left) : null,
        gapPx
      };
    })()`);
    await cdp.eval(`window.__ATLAS__.closeDossier()`);

    // 06i (R7 P1-1): Egypt (EG) True RTL Arabic Word Order Verification + Screenshot
    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.selectCountry('EG');
      document.querySelector('[data-dossier-tab="overview"]')?.click();
    })()`);
    await sleep(1100);
    report.checks.egyptRtlGreeting = await cdp.eval(`(() => {
      const el = document.querySelector('.greeting-native');
      const words = [...document.querySelectorAll('.greeting-native .karaoke-word')];
      if (!el || words.length < 2) {
        return { ok: false, reason: 'missing greeting-native or words', wordCount: words.length };
      }
      const dirAttr = el.getAttribute('dir');
      const computedDir = getComputedStyle(el).direction;
      const wordDisplay = getComputedStyle(words[0]).display;
      const rects = words.map((w) => {
        const r = w.getBoundingClientRect();
        return {
          text: w.textContent,
          left: Math.round(r.left * 10) / 10,
          right: Math.round(r.right * 10) / 10,
          top: Math.round(r.top * 10) / 10
        };
      });
      const first = rects[0];
      const second = rects[1];
      const last = rects[rects.length - 1];
      let sameLineRtlOk = true;
      for (let i = 1; i < rects.length; i++) {
        if (Math.abs(rects[i].top - rects[i - 1].top) < 8) {
          if (!(rects[i - 1].left > rects[i].left)) sameLineRtlOk = false;
        }
      }
      const firstRightOfSecond = first.left > second.left;
      const firstRightOfLast = first.left > last.left;
      const ok =
        dirAttr === 'rtl' &&
        computedDir === 'rtl' &&
        wordDisplay === 'inline' &&
        firstRightOfSecond &&
        firstRightOfLast &&
        sameLineRtlOk;
      return {
        ok,
        dirAttr,
        computedDir,
        wordDisplay,
        wordCount: words.length,
        first,
        second,
        last,
        firstRightOfSecond,
        firstRightOfLast,
        sameLineRtlOk
      };
    })()`);
    shots.push(await cdp.screenshot('06i-desktop-egypt-rtl'));

    // 06j (V14 upgraded): Uruguay (UY) now has dedicated Colonia del Sacramento photo + Chivito cuisine photo (197/197 coverage!)
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('UY');
    })()`);
    await sleep(700);
    await cdp.eval(`document.querySelector('[data-dossier-tab="media"]')?.click()`);
    await sleep(800);
    report.checks.uruguayGallery = await cdp.eval(`(() => {
      const badgeEl = document.querySelector('.media-stage-badge');
      const badgeText = badgeEl?.textContent?.trim() || '';
      const thumbs = [...document.querySelectorAll('.media-thumb-btn')];
      const slideCount = thumbs.length;
      const thumbLabels = thumbs.map((t) => t.textContent.replace(/\\s+/g, ' ').trim());
      const imgs = [...document.querySelectorAll('[data-dossier-panel="media"] img')];
      const broken = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((i) => i.src);
      const hasRepresentative = /REPRESENTATIVE/i.test(badgeText);
      const hasLandmarkPhoto = /LANDMARK PHOTO/i.test(badgeText);
      const ok = hasLandmarkPhoto && !hasRepresentative && slideCount >= 3 && broken.length === 0;
      return { ok, badgeText, slideCount, thumbLabels, broken, hasRepresentative, hasLandmarkPhoto };
    })()`);
    shots.push(await cdp.screenshot('06j-desktop-uruguay-gallery'));

    // 06k (V14 Visual & 3D Models Showcase Gate):
    //     Verify 197/197 dedicated hero photos + 120 wonder photos, bespoke 3D globe models
    //     (Eiffel Tower FR, Giza Pyramids EG, Mt Fuji JP), interactive 3D Diorama turntable,
    //     real SVG silhouette toggle, full-bleed Hero Banner, and photo-backed Wonders tab!
    const v14Visual3D = await (async () => {
      const countriesData = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'data', 'countries.json'), 'utf8'));
      const arr = Array.isArray(countriesData) ? countriesData : countriesData.countries;
      const dedicatedHeroes = arr.filter(c => c.media && c.media.isRepresentativeLandscape === false).length;
      const wildlifePhotos = arr.filter(c => c.media?.wonderPhotos?.wildlife?.file).length;
      const cuisinePhotos = arr.filter(c => c.media?.wonderPhotos?.cuisine?.file).length;

      await cdp.eval(`window.__ATLAS__.selectCountry('FR')`);
      await sleep(700);
      await cdp.eval(`document.querySelector('[data-dossier-tab="overview"]')?.click()`);
      await sleep(500);
      const frModels = await cdp.eval(`window.__ATLAS__.getActiveLandmarkModels?.() || []`);
      shots.push(await cdp.screenshot('v14-desktop-france-3d-globe'));

      await cdp.eval(`window.__ATLAS__.selectCountry('JP')`);
      await sleep(700);
      await cdp.eval(`document.querySelector('[data-dossier-tab="overview"]')?.click()`);
      await sleep(500);
      const jpState = await cdp.eval(`(() => {
        const models = window.__ATLAS__.getActiveLandmarkModels?.() || [];
        const diorama = window.__ATLAS__.getDioramaStats?.() || null;
        const heroImg = document.querySelector('.dossier-hero-banner img, .dossier-hero-photo');
        const heroLoaded = Boolean(heroImg && heroImg.complete && heroImg.naturalWidth > 0);
        const dioramaCanvas = document.querySelector('.diorama-canvas-host canvas, .diorama-canvas-wrap canvas, .dossier-diorama-stage canvas');
        const cr = dioramaCanvas?.getBoundingClientRect();
        const chips = [...document.querySelectorAll('.landmark-chip')];
        const hasRealIcons = chips.some(c => /[🏔🦁🏙🎭]/.test(c.textContent));
        return {
          models,
          diorama,
          heroLoaded,
          dioramaCanvasSize: cr ? { w: Math.round(cr.width), h: Math.round(cr.height) } : null,
          chipCount: chips.length,
          hasRealIcons
        };
      })()`);
      shots.push(await cdp.screenshot('v14-desktop-japan-overview-3d'));

      // Toggle Silhouette Map mode and confirm real GeoJSON vector <path d="M...">
      const silhouetteOk = await cdp.eval(`(() => {
        const mapBtn = document.querySelector('[data-diorama-mode="map"], [data-stage-mode="map"], [data-action="stage-map"]');
        if (mapBtn) mapBtn.click();
        const svgPath = document.querySelector('.dossier-minimap-svg path, .diorama-minimap path, .dossier-silhouette-svg path, .diorama-map-view svg path');
        const dAttr = svgPath?.getAttribute('d') || '';
        const modelBtn = document.querySelector('[data-diorama-mode="3d"], [data-stage-mode="3d"], [data-action="stage-3d"]');
        if (modelBtn) modelBtn.click();
        return dAttr.startsWith('M') && dAttr.length > 20;
      })()`);

      // Switch to Wonders tab and check real wildlife & cuisine photography
      await cdp.eval(`document.querySelector('[data-dossier-tab="wonders"]')?.click()`);
      await sleep(600);
      const wondersPhotosCheck = await cdp.eval(`(() => {
        const imgs = [...document.querySelectorAll('[data-dossier-panel="wonders"] img')];
        const loaded = imgs.filter(i => i.complete && i.naturalWidth > 0).length;
        const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
        return { totalImgs: imgs.length, loaded, broken };
      })()`);
      shots.push(await cdp.screenshot('v14-desktop-japan-wonders'));

      await cdp.eval(`document.querySelector('[data-dossier-tab="overview"]')?.click()`);
      await sleep(250);

      const hasEiffel = frModels.some(m => m.modelId === 'eiffel_tower' && m.isBespoke);
      const hasFuji = jpState.models.some(m => m.modelId === 'mount_fuji' && m.isBespoke);
      const ok =
        dedicatedHeroes === 197 &&
        wildlifePhotos >= 50 &&
        cuisinePhotos >= 50 &&
        hasEiffel &&
        hasFuji &&
        Boolean(jpState.diorama?.mounted && jpState.diorama?.webglReady) &&
        jpState.heroLoaded &&
        Boolean(jpState.dioramaCanvasSize && jpState.dioramaCanvasSize.w > 120 && jpState.dioramaCanvasSize.h > 100) &&
        jpState.hasRealIcons &&
        silhouetteOk &&
        wondersPhotosCheck.loaded >= 2 &&
        wondersPhotosCheck.broken.length === 0;
      return {
        ok,
        dedicatedHeroes,
        wildlifePhotos,
        cuisinePhotos,
        hasEiffel,
        hasFuji,
        diorama: jpState.diorama,
        dioramaCanvasSize: jpState.dioramaCanvasSize,
        heroLoaded: jpState.heroLoaded,
        hasRealIcons: jpState.hasRealIcons,
        silhouetteOk,
        wondersPhotosCheck
      };
    })();
    report.checks.v14Visual3D = v14Visual3D;

    // 06l (V15 Masterpiece 3D Sculptures, Oblique Globe, Zero-Overlap Chrome, 988-Landmark Audit & HD Photos):
    const v15VisualAudit = await (async () => {
      const countriesData = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'data', 'countries.json'), 'utf8'));
      const arr = Array.isArray(countriesData) ? countriesData : countriesData.countries;

      // 1) 988-landmark archetype & zero-contradiction audit
      const subSaharanRegions = new Set([
        'Eastern Africa', 'Middle Africa', 'Southern Africa', 'Western Africa'
      ]);
      const baobabViolations = [];
      const coralViolations = [];
      const volcanoMisses = [];
      const spotlightCheck = {};
      let totalLandmarks = 0;

      for (const c of arr) {
        const sub = c.subregion || '';
        const isSubSaharan = subSaharanRegions.has(sub) || c.iso2 === 'MG';
        for (const lm of (c.landmarks || [])) {
          totalLandmarks++;
          const info = getLandmarkModelInfo(lm, c);
          const nm = lm.name || '';
          const lat = typeof lm.lat === 'number' ? lm.lat : (c.lat || 0);
          if (info.archetype === 'baobab_savanna' && !isSubSaharan) {
            baobabViolations.push({ iso2: c.iso2, name: nm, subregion: sub });
          }
          if (
            info.archetype === 'coral_atoll' &&
            (Math.abs(lat) > 36 || (/glacier|volcan|jeddah|al-balad|historic/i.test(nm) && !/\batoll\b/i.test(nm)))
          ) {
            coralViolations.push({ iso2: c.iso2, name: nm, lat });
          }
          if (/\bvolcano\b/i.test(nm) && !info.isBespoke && info.archetype !== 'volcano_peak') {
            volcanoMisses.push({ iso2: c.iso2, name: nm, archetype: info.archetype });
          }
          if (/vatnaj|kirkjufell|soufri[eè]re|historic jeddah|salar de uyuni|guilin|gunung mulu|[šs]kocjan|pont du gard|chambord/i.test(nm)) {
            spotlightCheck[`${c.iso2}:${nm}`] = { modelId: info.modelId, archetype: info.archetype, isBespoke: info.isBespoke };
          }
        }
      }

      // 2) Hero photo orientation & resolution + wonder photo orientation + license audit
      const portraitHeroes = [];
      const narrowHeroes = [];
      const portraitWonders = [];
      const bareAttributionLicenses = [];
      let heroesGe800 = 0;
      let frHeroDims = null;
      let wonderPhotoCount = 0;
      let countriesWithWonder = 0;
      for (const c of arr) {
        const heroFile = c.media?.heroFile || c.media?.heroPhoto || `assets/photos/${c.iso2.toLowerCase()}.jpg`;
        const fullPath = path.join(distDir, heroFile.replace(/^\.?\//, ''));
        if (fs.existsSync(fullPath)) {
          const dims = readJpegDimensions(fullPath);
          if (dims) {
            if (dims.height > dims.width) portraitHeroes.push({ iso2: c.iso2, ...dims });
            if (dims.width < 800 || dims.width / dims.height < 1.24) narrowHeroes.push({ iso2: c.iso2, ...dims });
            if (dims.width >= 800) heroesGe800++;
            if (c.iso2 === 'FR') frHeroDims = dims;
          }
        }
        const heroLic = String(c.media?.heroCredit?.license || '').trim();
        if (/^Attribution$/i.test(heroLic)) bareAttributionLicenses.push({ iso2: c.iso2, slot: 'hero', license: heroLic });
        const wp = c.media?.wonderPhotos || {};
        for (const kind of ['wildlife', 'cuisine']) {
          const entry = wp[kind];
          if (entry?.file) {
            wonderPhotoCount++;
            const wPath = path.join(distDir, entry.file.replace(/^\.?\//, ''));
            if (fs.existsSync(wPath)) {
              const wd = readJpegDimensions(wPath);
              if (wd && wd.height > wd.width) portraitWonders.push({ iso2: c.iso2, kind, ...wd });
            }
            const wLic = String(entry.credit?.license || '').trim();
            if (/^Attribution$/i.test(wLic)) bareAttributionLicenses.push({ iso2: c.iso2, slot: kind, license: wLic });
          }
        }
        if (wp.wildlife?.file || wp.cuisine?.file) countriesWithWonder++;
      }

      // 2b) V16 Round 15 P1-C specific landmark regression assertions
      const v16SpotlightExpect = [
        { iso2: 'SN', re: /saint-louis/i, bad: ['coral_atoll'] },
        { iso2: 'SN', re: /gor[eé]e/i, bad: ['coral_atoll'] },
        { iso2: 'NG', re: /lekki/i, bad: ['coral_atoll'] },
        { iso2: 'TT', re: /pitch lake/i, expectModel: 'pitch_lake' },
        { iso2: 'PH', re: /chocolate hills/i, expectModel: 'chocolate_hills' },
        { iso2: 'YE', re: /socotra/i, expectModel: 'socotra_dragons' },
        { iso2: 'SC', re: /morne seychellois/i, bad: ['coral_atoll'] },
        { iso2: 'MU', re: /le morne/i, bad: ['coral_atoll'] },
        { iso2: 'UG', re: /bwindi/i, expectArch: 'rainforest_canopy' },
        { iso2: 'BI', re: /kibira/i, expectArch: 'rainforest_canopy' },
        { iso2: 'TM', re: /darvaza/i, expectModel: 'darvaza_crater' },
        { iso2: 'HT', re: /citadelle/i, expectArch: 'fortress_castle' },
        { iso2: 'UA', re: /kamianets/i, expectArch: 'fortress_castle' },
        { iso2: 'ER', re: /filfil/i, expectArch: 'rainforest_canopy' },
        // V17 Round 16 P1-2 specific landmark regression assertions
        { iso2: 'PS', re: /battir/i, expectArch: 'rainforest_canopy' },
        { iso2: 'GH', re: /cape coast|elmina/i, expectArch: 'fortress_castle' },
        { iso2: 'NE', re: /w national park/i, expectArch: 'baobab_savanna' },
        { iso2: 'AU', re: /kakadu/i, bad: ['desert_arch_dunes'] },
        { iso2: 'GM', re: /abuko/i, expectArch: 'rainforest_canopy' },
        { iso2: 'EC', re: /gal[aá]pagos/i, expectArch: 'volcano_peak' },
        { iso2: 'WS', re: /to-sua|alofaaga/i, bad: ['coral_atoll'] },
        { iso2: 'UZ', re: /margilan/i, bad: ['steppe_yurt'] },
        { iso2: 'PW', re: /belau national museum/i, bad: ['coastal_lighthouse'] },
        { iso2: 'SM', re: /cesta tower|three towers/i, expectArch: 'fortress_castle' }
      ];
      const v16ArchetypeFails = [];
      for (const spec of v16SpotlightExpect) {
        const c = arr.find(x => x.iso2 === spec.iso2);
        const lm = c?.landmarks?.find(l => spec.re.test(l.name || ''));
        if (!lm) { v16ArchetypeFails.push({ spec, reason: 'landmark not found' }); continue; }
        const info = getLandmarkModelInfo(lm, c);
        if (spec.expectModel && info.modelId !== spec.expectModel) {
          v16ArchetypeFails.push({ iso2: spec.iso2, name: lm.name, got: info, expectModel: spec.expectModel });
        }
        if (spec.expectArch && info.archetype !== spec.expectArch) {
          v16ArchetypeFails.push({ iso2: spec.iso2, name: lm.name, got: info, expectArch: spec.expectArch });
        }
        if (spec.bad && spec.bad.includes(info.archetype)) {
          v16ArchetypeFails.push({ iso2: spec.iso2, name: lm.name, got: info, bad: spec.bad });
        }
      }

      // 3) Visual close-up captures & live checks across key countries (IT, AU, EG, FR, PE, JP)
      const inspectDioramaChrome = () => cdp.eval(`(() => {
        const rectOverlap = (a, b) => {
          if (!a || !b) return 0;
          const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
          const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          return Math.round(ox * oy);
        };
        const stage = document.querySelector('.diorama-stage-frame')?.getBoundingClientRect();
        const pill = document.querySelector('.diorama-model-pill')?.getBoundingClientRect();
        const fly = document.querySelector('.diorama-fly-btn')?.getBoundingClientRect();
        const pillText = document.querySelector('.diorama-model-pill')?.textContent?.replace(/\\s+/g, ' ').trim() || '';
        const cam = window.__ATLAS__.getState()?.camera || null;
        const stats = window.__ATLAS__.getDioramaStats?.() || null;
        return {
          pillStageOverlap: rectOverlap(pill, stage),
          flyStageOverlap: rectOverlap(fly, stage),
          stageH: stage ? Math.round(stage.height) : 0,
          pillText,
          tiltDeg: cam?.tiltDeg ?? null,
          camDist: cam?.distance ?? null,
          modelId: stats?.modelId ?? null,
          isBespoke: Boolean(stats?.isBespoke)
        };
      })()`);

      const showcaseSamples = {};
      for (const sample of [
        { iso2: 'IT', shot: 'v15-desktop-colosseum', lmIdx: 0 },
        { iso2: 'AU', shot: 'v15-desktop-sydney-opera', lmIdx: 0 },
        { iso2: 'EG', shot: 'v15-desktop-giza-pyramids', lmIdx: 0 },
        { iso2: 'PE', shot: 'v15-desktop-machu-picchu', lmIdx: 0 },
        { iso2: 'FR', shot: 'v15-desktop-france-eiffel-oblique', lmIdx: 0 }
      ]) {
        await cdp.eval(`(() => {
          window.__ATLAS__.selectCountry(${JSON.stringify(sample.iso2)});
          document.querySelector('[data-dossier-tab="overview"]')?.click();
        })()`);
        await sleep(1400);
        await cdp.eval(`document.querySelector('.diorama-showcase-card')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
        await sleep(300);
        showcaseSamples[sample.iso2] = await inspectDioramaChrome();
        shots.push(await cdp.screenshot(sample.shot));
      }

      // Check France Hero Banner at top of dossier + Map mode (zero overlap & clean Silhouette Map badge!)
      await cdp.eval(`(() => {
        const body = document.querySelector('.dossier-body');
        if (body) body.scrollTop = 0;
      })()`);
      await sleep(250);
      shots.push(await cdp.screenshot('v15-desktop-france-hero-top'));

      await cdp.eval(`(() => {
        document.querySelector('[data-diorama-mode="map"]')?.click();
        document.querySelector('.diorama-showcase-card')?.scrollIntoView({ block: 'center', behavior: 'instant' });
      })()`);
      await sleep(350);
      const frMapMode = await inspectDioramaChrome();
      shots.push(await cdp.screenshot('v15-desktop-france-map-clean'));
      await cdp.eval(`document.querySelector('[data-diorama-mode="3d"]')?.click()`);
      await sleep(250);

      // Select Japan and zoom closer to verify Mount Fuji oblique 3/4 view + label clearance
      await cdp.eval(`(() => {
        window.__ATLAS__.selectCountry('JP');
        document.querySelector('[data-dossier-tab="overview"]')?.click();
      })()`);
      await sleep(800);
      await cdp.eval(`window.__ATLAS__.selectLandmark(0)`);
      await sleep(950);
      showcaseSamples.JP_landmark = await inspectDioramaChrome();
      shots.push(await cdp.screenshot('v15-desktop-japan-fuji-oblique'));
      await cdp.eval(`window.__ATLAS__.closeLandmarkSpotlight?.()`);
      await sleep(200);

      // V16/V17 Close-Up Oblique Landmark & Rebuilt Sculpture Captures (Cairo/Giza, Paris/Eiffel, Rome/Colosseum, Etna, Great Wall, Stonehenge, Darvaza, Bwindi)
      for (const cap of [
        { iso2: 'EG', selectLm: 0, shot: 'v16-desktop-egypt-giza-landmark' },
        { iso2: 'FR', selectLm: 0, shot: 'v16-desktop-france-eiffel-landmark' },
        { iso2: 'IT', selectLm: 0, shot: 'v16-desktop-italy-colosseum-landmark' },
        { iso2: 'IT', selectLm: 4, shot: 'v17-desktop-mount-etna' },
        { iso2: 'CN', selectLm: null, shot: 'v16-desktop-great-wall' },
        { iso2: 'GB', selectLm: null, shot: 'v16-desktop-stonehenge' },
        { iso2: 'TM', selectLm: 1, shot: 'v16-desktop-darvaza-crater' },
        { iso2: 'UG', selectLm: null, shot: 'v16-desktop-bwindi-rainforest' }
      ]) {
        await cdp.eval(`(() => {
          window.__ATLAS__.selectCountry(${JSON.stringify(cap.iso2)});
          document.querySelector('[data-dossier-tab="overview"]')?.click();
        })()`);
        await sleep(750);
        if (cap.selectLm !== null) {
          await cdp.eval(`window.__ATLAS__.selectLandmark(${cap.selectLm})`);
          await sleep(900);
          showcaseSamples[`${cap.iso2}_landmark`] = await inspectDioramaChrome();
        } else {
          await cdp.eval(`document.querySelector('.diorama-showcase-card')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
          await sleep(250);
        }
        shots.push(await cdp.screenshot(cap.shot));
        if (cap.selectLm !== null) {
          await cdp.eval(`window.__ATLAS__.closeLandmarkSpotlight?.()`);
          await sleep(150);
        }
      }

      // Check 0 bare :hover rules in loaded stylesheets
      const bareHoverCount = await cdp.eval(`(() => {
        let count = 0;
        const walk = (rules, inHoverMedia) => {
          for (const r of rules) {
            if (r.type === 1) {
              if (!inHoverMedia && r.selectorText && /:hover\\b/.test(r.selectorText)) count++;
            } else if (r.cssRules) {
              const cond = (r.conditionText || r.media?.mediaText || '');
              walk(r.cssRules, inHoverMedia || /hover:\\s*hover/.test(cond));
            }
          }
        };
        for (const sheet of document.styleSheets) {
          try { walk(sheet.cssRules, false); } catch {}
        }
        return count;
      })()`);

      const chromeZeroOverlap =
        Object.values(showcaseSamples).every(s => s.pillStageOverlap === 0 && s.flyStageOverlap === 0) &&
        frMapMode.pillStageOverlap === 0 &&
        frMapMode.flyStageOverlap === 0;
      const mapBadgeClean = /Silhouette Map/i.test(frMapMode.pillText) && !/3D Model/i.test(frMapMode.pillText);
      const obliqueTiltActive =
        (showcaseSamples.FR?.tiltDeg ?? 0) > 10 &&
        (showcaseSamples.JP_landmark?.tiltDeg ?? 0) >= 30 &&
        (showcaseSamples.EG_landmark?.tiltDeg ?? 0) >= 30;

      const ok =
        totalLandmarks >= 980 &&
        baobabViolations.length === 0 &&
        coralViolations.length === 0 &&
        volcanoMisses.length === 0 &&
        v16ArchetypeFails.length === 0 &&
        portraitHeroes.length === 0 &&
        narrowHeroes.length === 0 &&
        portraitWonders.length === 0 &&
        bareAttributionLicenses.length === 0 &&
        heroesGe800 === 197 &&
        Boolean(frHeroDims && frHeroDims.width >= 900 && frHeroDims.width > frHeroDims.height) &&
        wonderPhotoCount >= 220 &&
        countriesWithWonder >= 150 &&
        chromeZeroOverlap &&
        mapBadgeClean &&
        obliqueTiltActive &&
        bareHoverCount === 0;

      return {
        ok,
        totalLandmarks,
        baobabViolations,
        coralViolations,
        volcanoMisses,
        v16ArchetypeFails,
        spotlightCheck,
        portraitHeroes,
        narrowHeroes,
        portraitWonders,
        bareAttributionLicenses,
        heroesGe800,
        frHeroDims,
        wonderPhotoCount,
        countriesWithWonder,
        chromeZeroOverlap,
        mapBadgeClean,
        frMapPillText: frMapMode.pillText,
        obliqueTiltActive,
        bareHoverCount,
        showcaseSamples
      };
    })();
    report.checks.v15VisualAudit = v15VisualAudit;

    await cdp.eval(`window.__ATLAS__.closeDossier()`);

    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('music');
      window.__ATLAS__.focusLatLonImmediate(25, 78, 25);
    })()`);
    await sleep(700);
    report.checks.musicLegendMultiCol = await cdp.eval(`(() => {
      const leg = document.querySelector('.atlas-lens-legend');
      const swatches = [...document.querySelectorAll('.atlas-lens-legend .legend-swatch')];
      const topbar = document.querySelector('.atlas-topbar');
      const tbRect = topbar?.getBoundingClientRect();
      const legRect = leg?.getBoundingClientRect();
      return {
        isMultiCol: Boolean(leg?.classList.contains('is-multi-col')),
        swatchCount: swatches.length,
        notClippedY: leg ? leg.scrollHeight <= leg.clientHeight + 2 : false,
        topbarVisible: Boolean(tbRect && tbRect.width > 500 && tbRect.height >= 44),
        ok: Boolean(leg?.classList.contains('is-multi-col') && swatches.length >= 14 && (leg.scrollHeight <= leg.clientHeight + 2) && tbRect && tbRect.width > 500)
      };
    })()`);
    shots.push(await cdp.screenshot('06-desktop-lens-music'));

    // 6. Open Passport & Quests
    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.openModal('passport');
    })()`);
    await sleep(500);
    shots.push(await cdp.screenshot('07-desktop-passport'));

    await cdp.eval(`window.__ATLAS__.openModal('quests')`);
    await sleep(500);
    shots.push(await cdp.screenshot('08-desktop-quests'));
    await cdp.eval(`window.__ATLAS__.closeModal()`);

    // 6b. AAA v9/v10 Visual, Performance & Gameplay Showcase Verification
    // (a) Night Mode Boot View + Iceland Mid/Close Aurora 60 FPS Hard Benchmarks (DPR 2, 1440x900)
    await cdp.eval(`(() => {
      window.__ATLAS__.closeModal?.();
      window.__ATLAS__.closeDossier?.();
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.setFogOfWar(false);
      window.__ATLAS__.setSunMode('night');
      window.__ATLAS__.focusLatLonImmediate(22, 12, 24);
    })()`);
    await sleep(850);
    report.checks.nightBootFps = await measureFps();

    await cdp.eval(`window.__ATLAS__.focusLatLonImmediate(64, -18, 20)`);
    await sleep(450);
    report.checks.nightIcelandFps = await measureFps();
    shots.push(await cdp.screenshot('11-desktop-night-aurora'));

    await cdp.eval(`window.__ATLAS__.focusLatLonImmediate(64, -18, 12.6)`);
    await sleep(450);
    report.checks.nightIcelandCloseFps = await measureFps();
    shots.push(await cdp.screenshot('11b-desktop-night-iceland-close'));

    // V16 P1-B Gate: Dossier + 3D Diorama Open FPS on Iceland (Night) & Italy (Daylight) >= 55 FPS!
    await cdp.eval(`window.__ATLAS__.selectCountry('IS')`);
    await sleep(900);
    const icelandDossierOpenFps = await measureFps();
    await cdp.eval(`(() => { window.__ATLAS__.setSunMode('daylight'); window.__ATLAS__.selectCountry('IT'); })()`);
    await sleep(900);
    const italyDossierOpenFps = await measureFps();
    await cdp.eval(`window.__ATLAS__.closeDossier?.()`);
    await sleep(300);
    report.checks.v16DossierOpenFps = {
      icelandNight: icelandDossierOpenFps,
      italyDaylight: italyDossierOpenFps,
      ok: icelandDossierOpenFps >= 55 && italyDossierOpenFps >= 55
    };

    // (b) Antique Parchment Fog-of-War 60 FPS Benchmark + Cloud-Free Parchment Screenshot
    await cdp.eval(`(() => {
      window.__ATLAS__.setSunMode('daylight');
      window.__ATLAS__.setFogOfWar(true);
      window.__ATLAS__.focusLatLonImmediate(22, 16, 23.5);
    })()`);
    await sleep(850);
    report.checks.fogOfWarFps = await measureFps();
    shots.push(await cdp.screenshot('12-desktop-parchment-fog'));
    await cdp.eval(`window.__ATLAS__.setFogOfWar(false)`);

    // (b2) V11 Gate: Dense Europe Close-Zoom FPS Gate (lat: 48.5, lon: 11.0, dist: 15.0)
    //      on Desktop DPR 2 across Daylight, Night, and Fog-of-War (>= 55 FPS!)
    await cdp.eval(`(() => {
      window.__ATLAS__.closeModal?.();
      window.__ATLAS__.closeDossier?.();
      window.__ATLAS__.closeCompare?.();
      window.__ATLAS__.setLens('satellite');
      window.__ATLAS__.setFogOfWar(false);
      window.__ATLAS__.setSunMode('daylight');
      window.__ATLAS__.focusLatLonImmediate(48.5, 11.0, 15.0);
    })()`);
    await sleep(600);
    const europeCloseDaylight = await measureFps();

    await cdp.eval(`(() => {
      window.__ATLAS__.setFogOfWar(false);
      window.__ATLAS__.setSunMode('night');
      window.__ATLAS__.focusLatLonImmediate(48.5, 11.0, 15.0);
    })()`);
    await sleep(600);
    const europeCloseNight = await measureFps();

    await cdp.eval(`(() => {
      window.__ATLAS__.setSunMode('daylight');
      window.__ATLAS__.setFogOfWar(true);
      window.__ATLAS__.focusLatLonImmediate(48.5, 11.0, 15.0);
    })()`);
    await sleep(600);
    const europeCloseFog = await measureFps();
    await cdp.eval(`(() => {
      window.__ATLAS__.setFogOfWar(false);
      window.__ATLAS__.setSunMode('daylight');
    })()`);
    report.checks.europeCloseFps = {
      daylight: europeCloseDaylight,
      night: europeCloseNight,
      fogOfWar: europeCloseFog,
      ok: europeCloseDaylight >= 55 && europeCloseNight >= 55 && europeCloseFog >= 55
    };

    // (c) Brazil Authentic Scale, 4-Tier Archival Disc, Live Harmonic Visualizer & Guided Motif
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('BR');
    })()`);
    await sleep(700);
    await cdp.eval(`document.querySelector('[data-dossier-tab="music"]')?.click()`);
    await sleep(600);
    report.checks.brazilAAA = await cdp.eval(`(() => {
      const panel = document.querySelector('[data-dossier-panel="music"]');
      const txt = panel?.textContent || '';
      const badge = document.querySelector('[data-role="music-provenance-badge"]')?.textContent?.trim() || '';
      const hasViz = Boolean(document.querySelector('[data-role="music-visualizer"]'));
      const hasMotif = Boolean(document.querySelector('[data-role="motif-box"]'));
      const hasSambaScale = /Brazilian Samba/i.test(txt) && !/Trinidadian steelpan/i.test(txt);
      const isArchivalDisc = /Historical Archive Disc/i.test(badge);
      return { ok: hasViz && hasMotif && hasSambaScale && isArchivalDisc, badge, hasViz, hasMotif, hasSambaScale, isArchivalDisc };
    })()`);
    shots.push(await cdp.screenshot('13-desktop-brazil-music'));

    // (d) Morocco Mixed-Script RTL <bdi dir="ltr"> + Left-Aligned Endonym + Spain 17+2 Badge
    await cdp.eval(`(() => {
      window.__ATLAS__.selectCountry('MA');
      document.querySelector('[data-dossier-tab="overview"]')?.click();
    })()`);
    await sleep(650);
    report.checks.moroccoBdiAndEndonym = await cdp.eval(`(() => {
      const bdi = document.querySelector('.greeting-native bdi.rtl-latin-clause');
      const endonym = document.querySelector('.dossier-endonym');
      const title = document.querySelector('.dossier-title, .dossier-country-name');
      const hasGreetingViz = Boolean(document.querySelector('[data-role="greeting-visualizer"]'));
      const eRect = endonym?.getBoundingClientRect();
      const tRect = title?.getBoundingClientRect();
      const endonymAlignedLeft = Boolean(eRect && tRect && Math.abs(eRect.left - tRect.left) < 24);
      const ok = Boolean(bdi && bdi.getAttribute('dir') === 'ltr' && /Lmeghrib/i.test(bdi.textContent || '') && endonymAlignedLeft && hasGreetingViz);
      return { ok, bdiText: bdi?.textContent?.trim() || null, endonymAlignedLeft, hasGreetingViz };
    })()`);
    shots.push(await cdp.screenshot('17-desktop-morocco-rtl'));

    await cdp.eval(`window.__ATLAS__.selectCountry('ES')`);
    await sleep(550);
    report.checks.spainBadge = await cdp.eval(`(() => {
      const txt = document.querySelector('[data-role="admin1-count-badge"]')?.textContent?.trim() || '';
      return { ok: /17 Communities & 2 Cities/i.test(txt), txt };
    })()`);

    // (e) Side-by-Side Nation Comparison (JP vs BR) + Geodesic Bridge
    await cdp.eval(`window.__ATLAS__.compareCountries('JP', 'BR')`);
    await sleep(900);
    report.checks.compareUI = await cdp.eval(`(() => {
      const st = window.__ATLAS__.getCompareState();
      const panel = document.querySelector('.compare-panel.is-open');
      const txt = panel?.textContent || '';
      const ok = Boolean(st?.open && st.isoA === 'JP' && st.isoB === 'BR' && st.distanceKm > 15000 && /22\\.5|larger/i.test(txt));
      return { ok, state: st };
    })()`);
    shots.push(await cdp.screenshot('14-desktop-compare-jp-br'));
    await cdp.eval(`window.__ATLAS__.closeCompare()`);

    // (f) Curated Voyager Expedition (Silk Road) + Final-Stop Above-the-Fold Button Fit Assertion
    await cdp.eval(`window.__ATLAS__.startExpedition('silk_road')`);
    await sleep(900);
    report.checks.expedition = await cdp.eval(`(() => {
      const st = window.__ATLAS__.getActiveExpedition();
      const card = document.querySelector('.expedition-card');
      return { ok: Boolean(st && st.id === 'silk_road' && card), id: st?.id || null, stop: st?.activeIndex ?? st?.activeStopIndex ?? null };
    })()`);
    shots.push(await cdp.screenshot('15-desktop-expedition-silkroad'));

    await cdp.eval(`(() => {
      for (let i = 0; i < 4; i++) window.__ATLAS__.advanceExpedition();
    })()`);
    await sleep(500);
    report.checks.expeditionFinalStopFit = await cdp.eval(`(() => {
      const st = window.__ATLAS__.getActiveExpedition();
      const card = document.querySelector('.expedition-card');
      const exitBtn = card?.querySelector('[data-pq-banner="exp-exit"]');
      const cardRect = card?.getBoundingClientRect() || null;
      const exitRect = exitBtn?.getBoundingClientRect() || null;
      const stopIdx = st?.activeIndex ?? st?.activeStopIndex ?? null;
      const totalStops = st?.totalStops ?? null;
      const hasMedallion = Boolean(card?.querySelector('.pq-exp-medallion-win'));
      const fitsCard = Boolean(cardRect && exitRect && exitRect.bottom <= cardRect.bottom + 2);
      const fitsViewport = Boolean(exitRect && exitRect.bottom <= window.innerHeight + 1);
      return {
        ok: Boolean(
          st &&
          totalStops > 0 &&
          stopIdx === totalStops - 1 &&
          hasMedallion &&
          fitsCard &&
          fitsViewport
        ),
        stopIdx,
        totalStops,
        hasMedallion,
        cardBottom: cardRect ? Math.round(cardRect.bottom) : null,
        exitBtnBottom: exitRect ? Math.round(exitRect.bottom) : null,
        scrollHeight: card?.scrollHeight ?? null,
        clientHeight: card?.clientHeight ?? null,
        fitsCard,
        fitsViewport
      };
    })()`);
    shots.push(await cdp.screenshot('15b-desktop-expedition-silkroad-final'));
    await cdp.eval(`window.__ATLAS__.exitExpedition()`);

    // (g) Daily World Discovery Challenge (also verifies P2-3 clean teardown from Expedition!)
    await cdp.eval(`window.__ATLAS__.startDailyChallenge()`);
    await sleep(500);
    report.checks.dailyChallenge = await cdp.eval(`(() => {
      const st = window.__ATLAS__.getDailyState();
      const banner = document.querySelector('#quest-banner-root .quest-banner');
      const appState = window.__ATLAS__.getState?.() || {};
      const cleanSelection = appState.selectedIso2 === null || appState.selectedIso2 === undefined;
      return {
        ok: Boolean(st?.date && banner && cleanSelection),
        date: st?.date || null,
        selectedIso2: appState.selectedIso2 ?? null,
        cleanSelection
      };
    })()`);
    shots.push(await cdp.screenshot('16-desktop-daily-challenge'));
    await cdp.eval(`window.__ATLAS__.cancelQuest?.()`);
    await cdp.eval(`document.querySelector('[data-action="cancel-quest"], .quest-cancel-btn, .quest-exit-btn')?.click()`);

    // (h) Keyboard Shortcuts Modal
    await cdp.eval(`window.__ATLAS__.openShortcuts()`);
    await sleep(350);
    shots.push(await cdp.screenshot('18-desktop-shortcuts'));
    await cdp.eval(`window.__ATLAS__.closeShortcuts()`);

    // 7. iPad Landscape (1024x768)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1024, height: 768, deviceScaleFactor: 2, mobile: true
    });
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await sleep(500);
    await cdp.eval(`window.__ATLAS__.selectCountry('PE')`);
    await sleep(1000);
    shots.push(await cdp.screenshot('09-ipad-landscape'));

    // Verify 44px touch targets, no horizontal overflow & toast dismissed on search in iPad Landscape
    report.viewports.ipadLandscape = await cdp.eval(`(async () => {
      const btns = [...document.querySelectorAll('button:not([hidden])')].filter(b => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(b).visibility !== 'hidden';
      });
      const small = btns.filter(b => {
        const r = b.getBoundingClientRect();
        return r.width < 40 || r.height < 40;
      }).map(b => ({ text: b.textContent.trim().slice(0, 24), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }));

      // Verify opening search dismisses any passport toast cleanly
      const inp = document.querySelector('#atlas-search');
      let toastHiddenOnSearch = true;
      if (inp) {
        inp.focus();
        inp.value = 'Mumbai';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 120));
        toastHiddenOnSearch = document.querySelectorAll('.atlas-toast').length === 0;
        inp.value = '';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.blur();
      }
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        totalButtons: btns.length,
        sub40Buttons: small.slice(0, 12),
        toastHiddenOnSearch
      };
    })()`);

    // 8. iPad Portrait (768x1024)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 768, height: 1024, deviceScaleFactor: 2, mobile: true
    });
    await sleep(600);
    await cdp.eval(`window.__ATLAS__.selectCountry('EG')`);
    await sleep(1000);
    shots.push(await cdp.screenshot('10-ipad-portrait'));
    await cdp.eval(`window.__ATLAS__.selectLandmark(0)`);
    await sleep(700);
    shots.push(await cdp.screenshot('10b-ipad-portrait-spotlight'));

    report.viewports.ipadPortrait = await cdp.eval(`(async () => {
      const btns = [...document.querySelectorAll('button:not([hidden])')].filter(b => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(b).visibility !== 'hidden';
      });
      const small = btns.filter(b => {
        const r = b.getBoundingClientRect();
        return r.width < 40 || r.height < 40;
      }).map(b => ({ text: b.textContent.trim().slice(0, 24), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }));

      // Verify starting Border-Hop quest dismisses any passport toast so quest header is never covered
      window.__ATLAS__.startQuest('borderhop');
      await new Promise(r => setTimeout(r, 200));
      const questBannerRect = document.querySelector('#quest-banner-root .quest-banner')?.getBoundingClientRect() || null;
      const toastRect = document.querySelector('.atlas-toast')?.getBoundingClientRect() || null;
      const toastCoversQuest = Boolean(
        questBannerRect && toastRect &&
        toastRect.right > questBannerRect.left && toastRect.left < questBannerRect.right &&
        toastRect.bottom > questBannerRect.top && toastRect.top < questBannerRect.bottom
      );

      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        totalButtons: btns.length,
        sub40Buttons: small.slice(0, 12),
        toastCoversQuest
      };
    })()`);

    // =========================================================================
    // 9. P1 Multi-iPad & Tablet Verification Suite (All 5 Canonical Tablets)
    //    hasTouch: true + pointer: coarse + deviceScaleFactor: 2
    //    - iPad Mini Portrait (744×1133)
    //    - iPad 10th-Gen Portrait (768×1024) + Real Finger-Drag, Scale Pad & Gallery Swipe Gestures
    //    - iPad Air Landscape (1180×820)
    //    - iPad Pro 13" Landscape (1366×1024)
    //    - iPad Pro 13" Portrait (1024×1366)
    // =========================================================================

    const auditTabletStage = (stageLabel) => cdp.eval(`(() => {
      const stage = ${JSON.stringify(stageLabel)};
      const btns = [...document.querySelectorAll('button:not([hidden])')].filter((b) => {
        if (b.closest('[hidden]')) return false;
        const cs = getComputedStyle(b);
        if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      const sub44 = [];
      for (const b of btns) {
        const r = b.getBoundingClientRect();
        if (r.width < 43.9 || r.height < 43.9) {
          const cls = [...b.classList].slice(0, 3).map((c) => '.' + c).join('');
          const act = b.dataset?.action
            ? '[data-action="' + b.dataset.action + '"]'
            : b.dataset?.pqAction
              ? '[data-pq-action="' + b.dataset.pqAction + '"]'
              : b.dataset?.pqBanner
                ? '[data-pq-banner="' + b.dataset.pqBanner + '"]'
                : b.dataset?.dossierTab
                  ? '[data-dossier-tab="' + b.dataset.dossierTab + '"]'
                  : '';
          sub44.push({
            stage,
            selector: 'button' + cls + act,
            text: b.textContent.replace(/\\s+/g, ' ').trim().slice(0, 32),
            w: Math.round(r.width * 10) / 10,
            h: Math.round(r.height * 10) / 10
          });
        }
      }
      const searchEl = document.querySelector('#atlas-search');
      const searchFontPx = searchEl ? parseFloat(getComputedStyle(searchEl).fontSize) : 0;
      const compareSearchEl = document.querySelector('.compare-search-input');
      const compareSearchVisible = Boolean(
        compareSearchEl &&
        !compareSearchEl.closest('[hidden]') &&
        compareSearchEl.getBoundingClientRect().height > 0
      );
      const compareSearchFontPx = compareSearchVisible
        ? parseFloat(getComputedStyle(compareSearchEl).fontSize)
        : null;
      return {
        stage,
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
        coarsePointer: window.matchMedia('(pointer: coarse)').matches,
        hoverNone: window.matchMedia('(hover: none)').matches,
        totalButtons: btns.length,
        sub44,
        searchFontPx,
        compareSearchFontPx
      };
    })()`);

    const inspectPanelLayoutMode = (panelSelector, handleSelector) => cdp.eval(`(() => {
      const panel = document.querySelector(${JSON.stringify(panelSelector)});
      const handle = document.querySelector(${JSON.stringify(handleSelector)});
      if (!panel) return { found: false, mode: 'none' };
      const r = panel.getBoundingClientRect();
      const handleVisible = Boolean(handle && getComputedStyle(handle).display !== 'none' && handle.getBoundingClientRect().height >= 40);
      const isBottomSheet = Boolean(
        handleVisible &&
        r.width >= window.innerWidth - 40 &&
        r.bottom >= window.innerHeight - 36 &&
        r.top > window.innerHeight * 0.14
      );
      const isSideDrawer = Boolean(
        !handleVisible &&
        r.width < window.innerWidth * 0.55 &&
        r.top <= 115 &&
        r.right >= window.innerWidth - 36
      );
      return {
        found: true,
        handleVisible,
        isExpanded: panel.classList.contains('is-expanded'),
        rect: {
          left: Math.round(r.left),
          top: Math.round(r.top),
          right: Math.round(r.right),
          bottom: Math.round(r.bottom),
          width: Math.round(r.width),
          height: Math.round(r.height)
        },
        mode: isBottomSheet ? 'bottom-sheet' : (isSideDrawer ? 'side-drawer' : 'unknown')
      };
    })()`);

    const resetTabletOverlays = () => cdp.eval(`(() => {
      document.querySelector('[data-pq-banner="stop-quest"], [data-pq-banner="exp-exit"], [data-pq-banner="tour-exit"]')?.click();
      window.__ATLAS__.exitExpedition?.();
      window.__ATLAS__.closeModal?.();
      window.__ATLAS__.closeShortcuts?.();
      window.__ATLAS__.closeLandmarkSpotlight?.();
      window.__ATLAS__.closeCompare?.();
      window.__ATLAS__.closeDossier?.();
    })()`);

    report.viewports.tablets = {};
    const allTabletSub44 = [];

    const runTabletFormFactor = async ({
      key,
      label,
      width,
      height,
      expectMode,
      fullModalAudit = false,
      shotType = null
    }) => {
      await resetTabletOverlays();
      await cdp.setTabletViewport(width, height, 2);

      const stages = [];
      const recordStage = async (name) => {
        const res = await auditTabletStage(name);
        stages.push({
          stage: res.stage,
          overflowX: res.overflowX,
          totalButtons: res.totalButtons,
          sub44Count: res.sub44.length,
          searchFontPx: res.searchFontPx,
          compareSearchFontPx: res.compareSearchFontPx
        });
        for (const v of res.sub44) {
          allTabletSub44.push({ viewport: key, ...v });
        }
        return res;
      };

      // Stage 1: Main HUD
      const hudRes = await recordStage('hud');

      // Stage 2: Dossier Open (Overview)
      await cdp.eval(`(() => {
        window.__ATLAS__.selectCountry('JP');
        document.querySelector('[data-dossier-tab="overview"]')?.click();
      })()`);
      await sleep(750);
      const dossierMode = await inspectPanelLayoutMode('#dossier-root.dossier-drawer, .dossier-drawer', '.dossier-sheet-handle');
      await recordStage('dossier-overview');

      if (shotType === 'mini-dossier') {
        shots.push(await cdp.screenshot('v11-ipad-mini-portrait'));
      } else if (shotType === 'air-dossier') {
        shots.push(await cdp.screenshot('v11-ipad-air-landscape'));
      } else if (shotType === 'pro13-portrait-expanded') {
        await cdp.eval(`document.querySelector('.dossier-expand-btn')?.click()`);
        await sleep(450);
        const expandedMode = await inspectPanelLayoutMode('#dossier-root.dossier-drawer, .dossier-drawer', '.dossier-sheet-handle');
        shots.push(await cdp.screenshot('v11-ipad-pro13-portrait'));
        dossierMode.expandedHeight = expandedMode.rect?.height || 0;
        dossierMode.expandedOk = Boolean(expandedMode.isExpanded && expandedMode.rect?.height > (dossierMode.rect?.height || 0) + 150);
        await cdp.eval(`document.querySelector('.dossier-expand-btn')?.click()`);
        await sleep(300);
      }

      // Stage 3: Scale Studio (Music tab)
      await cdp.eval(`document.querySelector('[data-dossier-tab="music"]')?.click()`);
      await sleep(350);
      await recordStage('dossier-music');

      // Stage 4: Gallery (Media tab)
      await cdp.eval(`document.querySelector('[data-dossier-tab="media"]')?.click()`);
      await sleep(400);
      await recordStage('dossier-gallery');

      // Stage 5: Compare Two Nations
      await cdp.eval(`window.__ATLAS__.compareCountries('JP', 'BR')`);
      await sleep(700);
      const compareMode = await inspectPanelLayoutMode('.compare-panel', '.compare-sheet-handle');
      await recordStage('compare-open');

      if (shotType === 'pro13-landscape-compare') {
        shots.push(await cdp.screenshot('v11-ipad-pro13-landscape'));
      }

      // Briefly open Compare second-nation picker to audit .compare-search-input >= 16px
      await cdp.eval(`document.querySelector('[data-action="change-second"]')?.click()`);
      await sleep(250);
      const comparePickerRes = await recordStage('compare-picker');
      await cdp.eval(`window.__ATLAS__.closeCompare()`);
      await sleep(250);

      // Optional full modal & banner audit (Passport, Expeditions, Daily Challenge)
      if (fullModalAudit) {
        await cdp.eval(`window.__ATLAS__.openModal('passport')`);
        await sleep(400);
        await recordStage('modal-passport');

        await cdp.eval(`window.__ATLAS__.openModal('expeditions')`);
        await sleep(400);
        await recordStage('modal-expeditions');

        await cdp.eval(`window.__ATLAS__.openModal('quests', 'daily')`);
        await sleep(400);
        await recordStage('modal-daily');
        await cdp.eval(`window.__ATLAS__.closeModal()`);
        await sleep(200);

        await cdp.eval(`window.__ATLAS__.startDailyChallenge()`);
        await sleep(400);
        await recordStage('banner-daily-challenge');
        await resetTabletOverlays();
        await sleep(200);
      }

      const anyOverflowX = stages.some((s) => s.overflowX);
      const anySub44 = stages.some((s) => s.sub44Count > 0);
      const searchFontOk =
        hudRes.searchFontPx >= 16 &&
        (comparePickerRes.compareSearchFontPx === null || comparePickerRes.compareSearchFontPx >= 16);
      const layoutModeOk =
        dossierMode.mode === expectMode &&
        compareMode.mode === expectMode &&
        (shotType !== 'pro13-portrait-expanded' || Boolean(dossierMode.expandedOk));

      report.viewports.tablets[key] = {
        label,
        width,
        height,
        expectMode,
        coarsePointer: hudRes.coarsePointer,
        hoverNone: hudRes.hoverNone,
        searchFontPx: hudRes.searchFontPx,
        compareSearchFontPx: comparePickerRes.compareSearchFontPx,
        dossierMode,
        compareMode,
        anyOverflowX,
        anySub44,
        searchFontOk,
        layoutModeOk,
        stages,
        ok: !anyOverflowX && !anySub44 && searchFontOk && layoutModeOk
      };
    };

    // 9a. Run all 5 canonical tablet form factors
    await runTabletFormFactor({
      key: 'ipadMiniPortrait',
      label: 'iPad Mini Portrait (744×1133)',
      width: 744,
      height: 1133,
      expectMode: 'bottom-sheet',
      fullModalAudit: true,
      shotType: 'mini-dossier'
    });

    await runTabletFormFactor({
      key: 'ipad10Portrait',
      label: 'iPad 10th-Gen Portrait (768×1024)',
      width: 768,
      height: 1024,
      expectMode: 'bottom-sheet',
      fullModalAudit: false
    });

    // 9b. Real Interactive Tablet Gesture Tests on iPad 10th-Gen Portrait (768×1024)
    await resetTabletOverlays();
    await sleep(300);

    // Gesture 1: Real Finger-Drag Bottom Sheet (Drag UP -> Expand, Drag DOWN -> Compact, Flick DOWN -> Close)
    const bottomSheetDrag = await (async () => {
      await cdp.eval(`(() => {
        window.__ATLAS__.selectCountry('JP');
        document.querySelector('[data-dossier-tab="overview"]')?.click();
      })()`);
      await sleep(650);

      const initial = await cdp.eval(`(() => {
        const drawer = document.querySelector('#dossier-root.dossier-drawer, .dossier-drawer');
        const handle = document.querySelector('.dossier-sheet-handle');
        const dr = drawer?.getBoundingClientRect();
        const hr = handle?.getBoundingClientRect();
        return {
          open: Boolean(drawer?.classList.contains('is-open')),
          expanded: Boolean(drawer?.classList.contains('is-expanded')),
          height: dr ? Math.round(dr.height) : 0,
          handleCx: hr ? Math.round(hr.left + hr.width / 2) : 0,
          handleCy: hr ? Math.round(hr.top + hr.height / 2) : 0,
          handleH: hr ? Math.round(hr.height) : 0
        };
      })()`);

      if (!initial.open || initial.handleH < 40) {
        return { ok: false, reason: 'sheet not open or handle missing', initial };
      }

      // Drag UP from handle to expand
      await cdp.touchDrag(initial.handleCx, initial.handleCy, initial.handleCx, Math.max(90, initial.handleCy - 290), 14, 16);
      await sleep(420);

      const afterUp = await cdp.eval(`(() => {
        const drawer = document.querySelector('#dossier-root.dossier-drawer, .dossier-drawer');
        const handle = document.querySelector('.dossier-sheet-handle');
        const dr = drawer?.getBoundingClientRect();
        const hr = handle?.getBoundingClientRect();
        return {
          open: Boolean(drawer?.classList.contains('is-open')),
          expanded: Boolean(drawer?.classList.contains('is-expanded')),
          height: dr ? Math.round(dr.height) : 0,
          handleCx: hr ? Math.round(hr.left + hr.width / 2) : 0,
          handleCy: hr ? Math.round(hr.top + hr.height / 2) : 0
        };
      })()`);

      // Drag DOWN smoothly from expanded handle back to compact half-sheet (controlled speed < 0.65 px/ms)
      await cdp.touchDrag(afterUp.handleCx, afterUp.handleCy, afterUp.handleCx, afterUp.handleCy + 320, 22, 32);
      await sleep(420);

      const afterDown = await cdp.eval(`(() => {
        const drawer = document.querySelector('#dossier-root.dossier-drawer, .dossier-drawer');
        const handle = document.querySelector('.dossier-sheet-handle');
        const dr = drawer?.getBoundingClientRect();
        const hr = handle?.getBoundingClientRect();
        return {
          open: Boolean(drawer?.classList.contains('is-open')),
          expanded: Boolean(drawer?.classList.contains('is-expanded')),
          height: dr ? Math.round(dr.height) : 0,
          handleCx: hr ? Math.round(hr.left + hr.width / 2) : 0,
          handleCy: hr ? Math.round(hr.top + hr.height / 2) : 0
        };
      })()`);

      // Flick DOWN near bottom to dismiss dossier cleanly
      await cdp.touchDrag(afterDown.handleCx, afterDown.handleCy, afterDown.handleCx, 1004, 6, 8);
      await sleep(450);

      const afterDismiss = await cdp.eval(`(() => {
        const drawer = document.querySelector('#dossier-root.dossier-drawer, .dossier-drawer');
        return {
          open: Boolean(drawer?.classList.contains('is-open')),
          expanded: Boolean(drawer?.classList.contains('is-expanded')),
          selectedIso2: window.__ATLAS__.getState().selectedIso2
        };
      })()`);

      const expandOk = afterUp.open && afterUp.expanded && afterUp.height > initial.height + 120;
      const collapseOk = afterDown.open && !afterDown.expanded && afterDown.height < afterUp.height - 120;
      const dismissOk = !afterDismiss.open && afterDismiss.selectedIso2 === null;
      return {
        ok: expandOk && collapseOk && dismissOk,
        expandOk,
        collapseOk,
        dismissOk,
        initial,
        afterUp,
        afterDown,
        afterDismiss
      };
    })();

    // Gesture 2: Zero-Latency Multi-Touch Scale Pad Test (triggers immediately on pointerdown, NO click!)
    const scalePadZeroLatency = await (async () => {
      await cdp.eval(`(() => {
        window.__ATLAS__.selectCountry('JP');
      })()`);
      await sleep(500);
      await cdp.eval(`(() => {
        document.querySelector('.dossier-expand-btn')?.click();
        document.querySelector('[data-dossier-tab="music"]')?.click();
      })()`);
      await sleep(450);

      const setup = await cdp.eval(`(() => {
        const pad0 = document.querySelector('.scale-pad-btn[data-pad-index="0"]');
        const pad2 = document.querySelector('.scale-pad-btn[data-pad-index="2"]');
        if (!pad0 || !pad2) return null;
        pad0.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r0 = pad0.getBoundingClientRect();
        const r2 = pad2.getBoundingClientRect();
        return {
          notesBefore: window.__ATLAS__.getAudioStatus()?.ethno?.notesPlayed ?? 0,
          x0: Math.round(r0.left + r0.width / 2),
          y0: Math.round(r0.top + r0.height / 2),
          x2: Math.round(r2.left + r2.width / 2),
          y2: Math.round(r2.top + r2.height / 2)
        };
      })()`);

      if (!setup) return { ok: false, reason: 'scale pads not found' };

      // Dispatch ONLY touchStart (pointerdown) — NO touchEnd / NO click yet!
      await cdp.touchStart([{ x: setup.x0, y: setup.y0, id: 1 }]);
      await sleep(50);

      const afterFirstDown = await cdp.eval(`(() => {
        const pad0 = document.querySelector('.scale-pad-btn[data-pad-index="0"]');
        return {
          pressed0: Boolean(pad0?.classList.contains('is-pressed')),
          notesAfter1: window.__ATLAS__.getAudioStatus()?.ethno?.notesPlayed ?? 0
        };
      })()`);

      // Multi-touch chord: add 2nd finger on pad 2 while finger 1 is still held!
      await cdp.touchStart([
        { x: setup.x0, y: setup.y0, id: 1 },
        { x: setup.x2, y: setup.y2, id: 2 }
      ]);
      await sleep(50);

      const afterSecondDown = await cdp.eval(`(() => {
        const pad2 = document.querySelector('.scale-pad-btn[data-pad-index="2"]');
        return {
          pressed2: Boolean(pad2?.classList.contains('is-pressed')),
          notesAfter2: window.__ATLAS__.getAudioStatus()?.ethno?.notesPlayed ?? 0
        };
      })()`);

      await cdp.touchEnd([]);
      await sleep(120);

      const singlePadInstantOk =
        afterFirstDown.pressed0 && afterFirstDown.notesAfter1 > setup.notesBefore;
      const multiTouchOk =
        afterSecondDown.pressed2 && afterSecondDown.notesAfter2 > afterFirstDown.notesAfter1;
      return {
        ok: singlePadInstantOk,
        singlePadInstantOk,
        multiTouchOk,
        notesBefore: setup.notesBefore,
        ...afterFirstDown,
        ...afterSecondDown
      };
    })();

    // Gesture 3: Gallery Horizontal Touch Swipe Test (dx = -96 advances photo index cleanly!)
    const gallerySwipe = await (async () => {
      await cdp.eval(`document.querySelector('[data-dossier-tab="media"]')?.click()`);
      await sleep(450);

      const before = await cdp.eval(`(() => {
        const stage = document.querySelector('.media-stage');
        if (!stage) return null;
        stage.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r = stage.getBoundingClientRect();
        const activeBtn = document.querySelector('.media-thumb-btn.is-active');
        const thumbs = document.querySelectorAll('.media-thumb-btn').length;
        return {
          slideCount: thumbs,
          activeIdx: activeBtn ? Number(activeBtn.dataset.slideIndex) : -1,
          badge: document.querySelector('.media-stage-badge')?.textContent?.trim() || '',
          cx: Math.round(r.left + r.width / 2),
          cy: Math.round(r.top + r.height / 2)
        };
      })()`);

      if (!before || before.slideCount < 2) {
        return { ok: false, reason: 'gallery stage missing or < 2 slides', before };
      }

      // Swipe LEFT (dx = -96) -> advance from slide 0 to slide 1
      await cdp.touchDrag(before.cx + 48, before.cy, before.cx - 48, before.cy, 10, 14);
      await sleep(300);

      const afterLeft = await cdp.eval(`(() => {
        const activeBtn = document.querySelector('.media-thumb-btn.is-active');
        return {
          activeIdx: activeBtn ? Number(activeBtn.dataset.slideIndex) : -1,
          badge: document.querySelector('.media-stage-badge')?.textContent?.trim() || ''
        };
      })()`);

      // Swipe RIGHT (dx = +96) -> return from slide 1 to slide 0
      await cdp.touchDrag(before.cx - 48, before.cy, before.cx + 48, before.cy, 10, 14);
      await sleep(300);

      const afterRight = await cdp.eval(`(() => {
        const activeBtn = document.querySelector('.media-thumb-btn.is-active');
        return {
          activeIdx: activeBtn ? Number(activeBtn.dataset.slideIndex) : -1,
          badge: document.querySelector('.media-stage-badge')?.textContent?.trim() || ''
        };
      })()`);

      const ok = before.activeIdx === 0 && afterLeft.activeIdx === 1 && afterRight.activeIdx === 0;
      return { ok, before, afterLeft, afterRight };
    })();

    // Gesture 4 (V15 P1-1 Gate): iPad Portrait native pan-y vertical scroll starting DIRECTLY
    // over the 3D diorama <canvas>, PLUS horizontal finger drag spinning the 3D turntable!
    const dioramaPanYAndSpin = await (async () => {
      await cdp.eval(`(() => {
        window.__ATLAS__.selectCountry('FR');
        document.querySelector('[data-dossier-tab="overview"]')?.click();
      })()`);
      await sleep(750);

      const setup = await cdp.eval(`(() => {
        const drawer = document.querySelector('.dossier-drawer');
        if (drawer && !drawer.classList.contains('is-expanded')) {
          document.querySelector('.dossier-expand-btn')?.click();
        }
        const body = document.querySelector('.dossier-scroll-body, .dossier-body');
        if (body) body.scrollTop = 0;
        const host = document.querySelector('.diorama-canvas-host');
        const canvas = host?.querySelector('canvas');
        const cr = canvas?.getBoundingClientRect();
        return {
          hostTouchAction: host ? getComputedStyle(host).touchAction : null,
          canvasTouchAction: canvas ? getComputedStyle(canvas).touchAction : null,
          scrollTopBefore: body ? Math.round(body.scrollTop) : -1,
          maxScroll: body ? Math.round(body.scrollHeight - body.clientHeight) : 0,
          cx: cr ? Math.round(cr.left + cr.width / 2) : 0,
          cy: cr ? Math.round(cr.top + cr.height / 2) : 0,
          w: cr ? Math.round(cr.width) : 0,
          h: cr ? Math.round(cr.height) : 0
        };
      })()`);
      await sleep(420);

      // Re-measure canvas center after sheet expansion transition finishes
      const coords = await cdp.eval(`(() => {
        const body = document.querySelector('.dossier-scroll-body, .dossier-body');
        if (body) body.scrollTop = 0;
        const host = document.querySelector('.diorama-canvas-host');
        const canvas = host?.querySelector('canvas');
        const cr = canvas?.getBoundingClientRect();
        return {
          hostTouchAction: host ? getComputedStyle(host).touchAction : null,
          canvasTouchAction: canvas ? getComputedStyle(canvas).touchAction : null,
          scrollTopBefore: body ? Math.round(body.scrollTop) : -1,
          cx: cr ? Math.round(cr.left + cr.width / 2) : 0,
          cy: cr ? Math.round(cr.top + cr.height / 2) : 0,
          w: cr ? Math.round(cr.width) : 0,
          h: cr ? Math.round(cr.height) : 0
        };
      })()`);

      if (!coords.w || !coords.h) {
        return { ok: false, reason: 'diorama canvas not visible', setup, coords };
      }

      // 1) Real Chromium compositor touch scroll gesture starting DIRECTLY on the 3D diorama canvas!
      await cdp.send('Input.synthesizeScrollGesture', {
        x: coords.cx,
        y: coords.cy,
        yDistance: -220,
        xDistance: 0,
        gestureSourceType: 'touch',
        speed: 800
      });
      await sleep(350);

      const scrollTopAfter = await cdp.eval(`Math.round(document.querySelector('.dossier-scroll-body, .dossier-body')?.scrollTop ?? -1)`);
      const scrollDelta = scrollTopAfter - coords.scrollTopBefore;

      // 2) Reset scroll to top and perform a real horizontal finger drag across the diorama to spin it!
      await cdp.eval(`(() => { const b = document.querySelector('.dossier-scroll-body, .dossier-body'); if (b) b.scrollTop = 0; })()`);
      await sleep(220);
      const yawBefore = await cdp.eval(`window.__ATLAS__.getDioramaStats?.()?.yaw ?? null`);
      await cdp.touchDrag(coords.cx - 80, coords.cy, coords.cx + 80, coords.cy, 12, 16);
      await sleep(180);
      const yawAfter = await cdp.eval(`window.__ATLAS__.getDioramaStats?.()?.yaw ?? null`);
      const yawDelta = (yawBefore !== null && yawAfter !== null) ? Math.abs(yawAfter - yawBefore) : 0;

      // Restore compact sheet
      await cdp.eval(`(() => {
        const drawer = document.querySelector('.dossier-drawer');
        if (drawer?.classList.contains('is-expanded')) document.querySelector('.dossier-expand-btn')?.click();
      })()`);
      await sleep(250);

      const ok =
        coords.hostTouchAction === 'pan-y' &&
        coords.canvasTouchAction === 'pan-y' &&
        scrollDelta > 60 &&
        yawDelta > 0.3;

      return {
        ok,
        hostTouchAction: coords.hostTouchAction,
        canvasTouchAction: coords.canvasTouchAction,
        scrollTopBefore: coords.scrollTopBefore,
        scrollTopAfter,
        scrollDelta,
        yawBefore,
        yawAfter,
        yawDelta: Math.round(yawDelta * 1000) / 1000
      };
    })();

    report.checks.tabletGestures = {
      bottomSheetDrag,
      scalePadZeroLatency,
      gallerySwipe,
      dioramaPanYAndSpin
    };

    // 9c. Remaining 3 canonical tablet form factors + fresh screenshots
    await runTabletFormFactor({
      key: 'ipadAirLandscape',
      label: 'iPad Air Landscape (1180×820)',
      width: 1180,
      height: 820,
      expectMode: 'side-drawer',
      fullModalAudit: false,
      shotType: 'air-dossier'
    });

    await runTabletFormFactor({
      key: 'ipadPro13Landscape',
      label: 'iPad Pro 13" Landscape (1366×1024)',
      width: 1366,
      height: 1024,
      expectMode: 'side-drawer',
      fullModalAudit: true,
      shotType: 'pro13-landscape-compare'
    });

    await runTabletFormFactor({
      key: 'ipadPro13Portrait',
      label: 'iPad Pro 13" Portrait (1024×1366)',
      width: 1024,
      height: 1366,
      expectMode: 'bottom-sheet',
      fullModalAudit: false,
      shotType: 'pro13-portrait-expanded'
    });

    // 9d. V12 P1-1 & P2-4 Regression Gates:
    //     - Portrait Expanded Dossier + Landmark Spotlight (both auto-collapse on chip tap AND defensive manual re-expand!)
    //     - iPad Mini Portrait Political Lens Legend vs Passport Toast clearance (0px overlap!)
    const v12PortraitChecks = await (async () => {
      const spotlightResults = [];
      for (const vp of [
        { name: 'ipadMiniPortrait', width: 744, height: 1133, takeShot: true },
        { name: 'ipadPro13Portrait', width: 1024, height: 1366, takeShot: false }
      ]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width, height: vp.height, deviceScaleFactor: 2, mobile: true
        });
        await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
        await resetTabletOverlays();
        await sleep(300);
        await cdp.eval(`window.__ATLAS__.selectCountry('JP')`);
        await sleep(500);
        // Step 1: Expand Dossier sheet to 80dvh via real toggle button
        await cdp.eval(`(() => {
          const btn = document.querySelector('.dossier-expand-btn, [data-action="toggle-expand"]');
          if (btn && !document.querySelector('.dossier-drawer.is-expanded')) btn.click();
        })()`);
        await sleep(450);

        const wasExpandedBeforeChip = await cdp.eval(`Boolean(document.querySelector('.dossier-drawer.is-expanded'))`);

        // Step 2: Tap a landmark chip inside the expanded sheet -> must auto-collapse to half-peek with 0px overlap!
        await cdp.eval(`(() => {
          const chip = document.querySelector('.landmark-chip');
          chip?.scrollIntoView({ block: 'center', behavior: 'instant' });
          chip?.click();
        })()`);
        await sleep(500);

        const afterChipTap = await cdp.eval(`(() => {
          const sheet = document.querySelector('.dossier-drawer');
          const spot = document.querySelector('.landmark-spotlight:not([hidden])');
          const sr = sheet?.getBoundingClientRect();
          const lr = spot?.getBoundingClientRect();
          const expanded = Boolean(sheet?.classList.contains('is-expanded'));
          const overlapY = sr && lr ? Math.max(0, Math.round(lr.bottom - sr.top)) : -1;
          return { expanded, hasSpotlight: Boolean(spot), overlapY, spotBottom: lr ? Math.round(lr.bottom) : null, sheetTop: sr ? Math.round(sr.top) : null };
        })()`);

        // Step 3: Manually re-expand sheet while Spotlight stays open -> compact bar must clear topbar, sheet, handle & nav!
        await cdp.eval(`(() => {
          const btn = document.querySelector('.dossier-expand-btn, [data-action="toggle-expand"]');
          if (btn && !document.querySelector('.dossier-drawer.is-expanded')) btn.click();
        })()`);
        await sleep(450);

        if (vp.takeShot) {
          shots.push(await cdp.screenshot('v12-ipad-mini-expanded-spotlight'));
        }

        const afterManualReExpand = await cdp.eval(`(() => {
          const sheet = document.querySelector('.dossier-drawer');
          const spot = document.querySelector('.landmark-spotlight:not([hidden])');
          const nav = document.querySelector('.atlas-nav-controls');
          const topbar = document.querySelector('.atlas-topbar');
          const sr = sheet?.getBoundingClientRect();
          const lr = spot?.getBoundingClientRect();
          const nr = nav?.getBoundingClientRect();
          const tr = topbar?.getBoundingClientRect();
          const btns = spot ? [...spot.querySelectorAll('button')] : [];
          const minBtn = btns.reduce((acc, b) => {
            const r = b.getBoundingClientRect();
            return Math.min(acc, Math.round(r.width), Math.round(r.height));
          }, 999);
          const overlapSheet = sr && lr ? Math.max(0, Math.round(lr.bottom - sr.top)) : -1;
          const overlapNav = nr && lr && lr.bottom > nr.top && lr.top < nr.bottom ? Math.max(0, Math.round(lr.right - nr.left)) : 0;
          const overlapTopbar = tr && lr ? Math.max(0, Math.round(tr.bottom - lr.top)) : -1;
          return {
            expanded: Boolean(sheet?.classList.contains('is-expanded')),
            overlapSheet,
            overlapNav,
            overlapTopbar,
            minBtnPx: btns.length ? minBtn : null,
            spotRect: lr ? { left: Math.round(lr.left), top: Math.round(lr.top), right: Math.round(lr.right), bottom: Math.round(lr.bottom), height: Math.round(lr.height) } : null,
            sheetTop: sr ? Math.round(sr.top) : null,
            navLeft: nr ? Math.round(nr.left) : null
          };
        })()`);

        const ok =
          wasExpandedBeforeChip &&
          afterChipTap.hasSpotlight &&
          !afterChipTap.expanded &&
          afterChipTap.overlapY === 0 &&
          afterManualReExpand.expanded &&
          afterManualReExpand.overlapSheet === 0 &&
          afterManualReExpand.overlapNav === 0 &&
          afterManualReExpand.overlapTopbar === 0 &&
          (afterManualReExpand.minBtnPx === null || afterManualReExpand.minBtnPx >= 44);
        spotlightResults.push({ viewport: vp.name, ok, wasExpandedBeforeChip, afterChipTap, afterManualReExpand });
      }

      // P2-4: iPad Mini Portrait (744x1133) Political Lens Legend vs Passport Toast clearance
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: 744, height: 1133, deviceScaleFactor: 2, mobile: true
      });
      await resetTabletOverlays();
      await sleep(250);
      await cdp.eval(`(() => {
        window.__ATLAS__.setLens('political');
        window.__ATLAS__.selectCountry('FR');
      })()`);
      await sleep(500);
      // Show a fresh passport toast explicitly via DOM/controller if FR was already visited
      const toastLegend = await cdp.eval(`(() => {
        let stack = document.querySelector('.atlas-toast-stack');
        if (stack && !stack.children.length) {
          const t = document.createElement('div');
          t.className = 'atlas-toast';
          t.innerHTML = '<span class="atlas-toast-icon">🛂</span><div class="atlas-toast-body"><div class="atlas-toast-title">France Stamped!</div><div class="atlas-toast-sub">Passport updated</div></div>';
          stack.appendChild(t);
        }
        const leg = document.querySelector('.atlas-lens-legend:not([hidden])');
        const lr = leg?.getBoundingClientRect();
        const tr = stack?.getBoundingClientRect();
        const overlapX = lr && tr ? Math.max(0, Math.min(lr.right, tr.right) - Math.max(lr.left, tr.left)) : 0;
        const overlapY = lr && tr ? Math.max(0, Math.min(lr.bottom, tr.bottom) - Math.max(lr.top, tr.top)) : 0;
        const overlaps = overlapX > 0 && overlapY > 0;
        return {
          ok: Boolean(lr && tr && !overlaps && tr.right <= 744),
          overlaps,
          overlapX: Math.round(overlapX),
          overlapY: Math.round(overlapY),
          legendRect: lr ? { left: Math.round(lr.left), right: Math.round(lr.right), top: Math.round(lr.top), bottom: Math.round(lr.bottom) } : null,
          toastRect: tr ? { left: Math.round(tr.left), right: Math.round(tr.right), top: Math.round(tr.top), bottom: Math.round(tr.bottom) } : null
        };
      })()`);

      // P2-1 & P2-2: Verify 0 mid-word truncations and Taiwan Heritage label across all 197 nations
      const countriesData = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist', 'data', 'countries.json'), 'utf8'));
      const countryArr = Array.isArray(countriesData) ? countriesData : countriesData.countries;
      let midWordCount = 0;
      let twUsesUnesco = false;
      for (const c of countryArr) {
        const clue = extractLandmarkHeritageClue(c);
        if (c.iso2 === 'TW' && /\bUNESCO:/i.test(clue)) twUsesUnesco = true;
        if (clue.includes('…')) {
          const rawAll = [c.wonder?.unesco || '', c.wonder?.landmark || '', ...(c.landmarks || []).map(l => l.name || '')].join(' ');
          for (const seg of clue.split(' · ').filter(s => s.includes('…'))) {
            const m = seg.match(/([^\s·]+)…/);
            if (m) {
              const frag = m[1].replace(/^(?:UNESCO|Heritage):\s*/i, '');
              const esc = frag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              if (!new RegExp(`(?:^|[^\\p{L}\\p{N}])${esc}(?:$|[^\\p{L}\\p{N}])`, 'u').test(rawAll)) {
                midWordCount++;
              }
            }
          }
        }
      }
      const unescoWordBoundary = { ok: midWordCount === 0 && !twUsesUnesco, midWordCount, twUsesUnesco };

      await cdp.eval(`window.__ATLAS__.setLens('satellite')`);
      await resetTabletOverlays();

      // 9e. V13 P1-1 & P1-2 Gate: Real-Touch Quest Banner (Mystery + Border Hop) + Expanded Sheet +
      //     Compact Spotlight + Horizontal Nav Controls + Drag Handle elementFromPoint verification
      //     across ALL 4 portrait iPad sizes (744x1133, 768x1024, 820x1180, 1024x1366)!
      const questExpandedResults = [];
      for (const vp of [
        { name: 'ipadMiniPortrait', width: 744, height: 1133, shotQuest: 'mystery', shotName: 'v13-ipad-mini-mystery-expanded-spotlight' },
        { name: 'ipad10Portrait', width: 768, height: 1024, shotQuest: 'borderhop', shotName: 'v13-ipad-768-borderhop-expanded-spotlight' },
        { name: 'ipadAirPortrait', width: 820, height: 1180, shotQuest: null, shotName: null },
        { name: 'ipadPro13Portrait', width: 1024, height: 1366, shotQuest: null, shotName: null }
      ]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width, height: vp.height, deviceScaleFactor: 2, mobile: true
        });
        await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

        for (const questMode of ['mystery', 'borderhop']) {
          await resetTabletOverlays();
          await sleep(220);
          await cdp.eval(`window.__ATLAS__.startQuest('${questMode}')`);
          await sleep(320);
          await cdp.eval(`window.__ATLAS__.selectCountry('JP')`);
          await sleep(450);

          // Real touch drag handle UP to expand
          const h1 = await cdp.eval(`(() => {
            const r = document.querySelector('.dossier-sheet-handle')?.getBoundingClientRect();
            return r ? { cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2) } : null;
          })()`);
          if (h1) {
            await cdp.touchDrag(h1.cx, h1.cy, h1.cx, Math.max(80, h1.cy - 280), 10, 14);
            await sleep(450);
          }

          // Tap a landmark chip inside Overview -> must auto-collapse sheet to half-peek
          await cdp.eval(`(() => {
            const chip = document.querySelector('.landmark-chip');
            chip?.scrollIntoView({ block: 'center', behavior: 'instant' });
            chip?.click();
          })()`);
          await sleep(450);

          // Real touch drag handle UP again while BOTH Quest Banner AND Spotlight are open!
          const h2 = await cdp.eval(`(() => {
            const r = document.querySelector('.dossier-sheet-handle')?.getBoundingClientRect();
            return r ? { cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2) } : null;
          })()`);
          if (h2) {
            await cdp.touchDrag(h2.cx, h2.cy, h2.cx, Math.max(80, h2.cy - 280), 10, 14);
            await sleep(480);
          }

          if (vp.shotQuest === questMode && vp.shotName) {
            shots.push(await cdp.screenshot(vp.shotName));
          }

          const check = await cdp.eval(`(() => {
            const rectOverlap = (a, b) => {
              if (!a || !b) return 0;
              const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
              const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
              return Math.round(ox * oy);
            };
            const isTopmost = (el) => {
              const r = el.getBoundingClientRect();
              if (r.width <= 0 || r.height <= 0) return false;
              const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return Boolean(top && (top === el || el.contains(top)));
            };

            const banner = document.querySelector('#quest-banner-root .quest-banner');
            const sheet = document.querySelector('.dossier-drawer');
            const handle = document.querySelector('.dossier-sheet-handle');
            const spot = document.querySelector('.landmark-spotlight:not([hidden])');
            const nav = document.querySelector('.atlas-nav-controls');

            const br = banner?.getBoundingClientRect();
            const sr = sheet?.getBoundingClientRect();
            const hr = handle?.getBoundingClientRect();
            const lr = spot?.getBoundingClientRect();
            const nr = nav?.getBoundingClientRect();

            const bannerBtns = banner ? [...banner.querySelectorAll('button:not([hidden])')].filter(b => b.getBoundingClientRect().width > 0) : [];
            const spotBtns = spot ? [...spot.querySelectorAll('button:not([hidden])')].filter(b => b.getBoundingClientRect().width > 0) : [];
            const navBtns = nav ? [...nav.querySelectorAll('button:not([hidden])')].filter(b => b.getBoundingClientRect().width > 0) : [];

            const blockedBannerBtns = bannerBtns.filter(b => !isTopmost(b)).map(b => b.textContent.trim().slice(0, 20));
            const blockedSpotBtns = spotBtns.filter(b => !isTopmost(b)).map(b => b.textContent.trim().slice(0, 20));
            const blockedNavBtns = navBtns.filter(b => !isTopmost(b)).map(b => b.getAttribute('aria-label') || b.textContent.trim());

            let handleHits = 0;
            if (hr) {
              for (const frac of [0.25, 0.5, 0.75]) {
                const top = document.elementFromPoint(hr.left + hr.width * frac, hr.top + hr.height / 2);
                if (top && (top === handle || handle.contains(top) || (sheet && sheet.contains(top)))) {
                  handleHits++;
                }
              }
            }

            const overlaps = {
              bannerSpot: rectOverlap(br, lr),
              bannerNav: rectOverlap(br, nr),
              bannerSheet: rectOverlap(br, sr),
              spotSheet: rectOverlap(lr, sr),
              spotNav: rectOverlap(lr, nr)
            };
            const allZeroOverlap = Object.values(overlaps).every(v => v === 0);
            const expanded = Boolean(sheet?.classList.contains('is-expanded'));

            return {
              ok: Boolean(
                banner && sheet && spot && nav && expanded &&
                allZeroOverlap &&
                blockedBannerBtns.length === 0 &&
                blockedSpotBtns.length === 0 &&
                blockedNavBtns.length === 0 &&
                handleHits === 3
              ),
              expanded,
              overlaps,
              blockedBannerBtns,
              blockedSpotBtns,
              blockedNavBtns,
              handleHits,
              bannerBottom: br ? Math.round(br.bottom) : null,
              spotTop: lr ? Math.round(lr.top) : null,
              spotBottom: lr ? Math.round(lr.bottom) : null,
              navTop: nr ? Math.round(nr.top) : null,
              sheetTop: sr ? Math.round(sr.top) : null
            };
          })()`);

          questExpandedResults.push({ viewport: vp.name, questMode, ...check });
        }
      }
      await resetTabletOverlays();

      return {
        ok:
          spotlightResults.every(r => r.ok) &&
          toastLegend.ok &&
          unescoWordBoundary.ok &&
          questExpandedResults.every(r => r.ok),
        spotlightResults,
        toastLegend,
        unescoWordBoundary,
        questExpandedResults
      };
    })();
    report.checks.v12PortraitAndClues = v12PortraitChecks;

    report.checks.tabletSub44Violations = allTabletSub44;
    report.checks.tabletSuiteOk =
      allTabletSub44.length === 0 &&
      Object.values(report.viewports.tablets).every((v) => v.ok);

    if (allTabletSub44.length > 0) {
      console.error('[V11 Tablet Audit] Sub-44px button violations:', JSON.stringify(allTabletSub44, null, 2));
    }

    const allSurroundingOk = report.checks.surroundingPicks.every((p) => p.ok);
    const allWsTapOk = Array.isArray(report.checks.westernSaharaTap) && report.checks.westernSaharaTap.length >= 2 && report.checks.westernSaharaTap.every((w) => w.ok);
    const allSearchOk = Array.isArray(report.checks.cityAndDisputedSearch) && report.checks.cityAndDisputedSearch.every((s) => s.ok);
    const allExonymOk = Array.isArray(report.checks.admin1ExonymSearch) && report.checks.admin1ExonymSearch.length >= 4 && report.checks.admin1ExonymSearch.every((s) => s.ok);
    const allToastOk = Boolean(report.viewports.ipadLandscape?.toastHiddenOnSearch) && !report.viewports.ipadPortrait?.toastCoversQuest;
    const photoCreditsOk = Boolean(report.checks.photoCredits?.ok);
    const desktopToastLegendOk = Boolean(report.checks.desktopToastLegendClearance?.ok);
    const egyptRtlOk = Boolean(report.checks.egyptRtlGreeting?.ok);
    const uruguayGalleryOk = Boolean(report.checks.uruguayGallery?.ok);
    const japanFullGreetingOk = Boolean(report.checks.japanFullGreeting?.ok);
    const paraguayMusicOk = Boolean(report.checks.paraguayMusic?.ok);
    const omanCreditOk = Boolean(report.checks.omanWikipediaCredit?.ok);
    report.checks.v6AssertionsOk = allSurroundingOk && allSearchOk && allToastOk;
    report.checks.v7AssertionsOk =
      report.checks.v6AssertionsOk &&
      allWsTapOk &&
      photoCreditsOk &&
      desktopToastLegendOk;
    report.checks.v8AssertionsOk =
      report.checks.v7AssertionsOk &&
      allExonymOk &&
      egyptRtlOk &&
      uruguayGalleryOk &&
      japanFullGreetingOk &&
      paraguayMusicOk &&
      omanCreditOk;
    report.checks.v9AssertionsOk =
      report.checks.v8AssertionsOk &&
      report.checks.fps >= 55 &&
      Boolean(report.checks.musicLegendMultiCol?.ok) &&
      Boolean(report.checks.brazilAAA?.ok) &&
      Boolean(report.checks.moroccoBdiAndEndonym?.ok) &&
      Boolean(report.checks.spainBadge?.ok) &&
      Boolean(report.checks.compareUI?.ok) &&
      Boolean(report.checks.expedition?.ok) &&
      Boolean(report.checks.dailyChallenge?.ok);
    report.checks.v10AssertionsOk =
      report.checks.v9AssertionsOk &&
      report.checks.nightBootFps >= 55 &&
      report.checks.nightIcelandFps >= 55 &&
      report.checks.nightIcelandCloseFps >= 55 &&
      report.checks.fogOfWarFps >= 55 &&
      Boolean(report.checks.expeditionFinalStopFit?.ok);
    report.checks.v11AssertionsOk =
      report.checks.v10AssertionsOk &&
      Boolean(report.checks.unescoCluesAudit?.ok) &&
      Boolean(report.checks.europeCloseFps?.ok) &&
      Boolean(report.checks.tabletSuiteOk) &&
      Boolean(report.checks.tabletGestures?.bottomSheetDrag?.ok) &&
      Boolean(report.checks.tabletGestures?.scalePadZeroLatency?.ok) &&
      Boolean(report.checks.tabletGestures?.gallerySwipe?.ok);
    report.checks.v12AssertionsOk =
      report.checks.v11AssertionsOk &&
      Boolean(report.checks.v12PortraitAndClues?.ok);
    report.checks.v14AssertionsOk =
      report.checks.v12AssertionsOk &&
      Boolean(report.checks.v14Visual3D?.ok);
    report.checks.v15AssertionsOk =
      report.checks.v14AssertionsOk &&
      Boolean(report.checks.v15VisualAudit?.ok) &&
      Boolean(report.checks.tabletGestures?.dioramaPanYAndSpin?.ok) &&
      Boolean(report.checks.v16DossierOpenFps?.ok);

    cdp.close();
    console.log(JSON.stringify({ ...report, shots }, null, 2));
    if (consoleErrors.length || pageErrors.length || failedRequests.length || !report.checks.v15AssertionsOk) {
      process.exitCode = 1;
    }
  } finally {
    chrome.kill('SIGTERM');
    server.close();
    await sleep(250);
    try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 80 }); } catch {}
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

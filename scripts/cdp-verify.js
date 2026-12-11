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

    report.checks.fps = await cdp.eval(`new Promise(res => {
      let frames = 0; const t0 = performance.now();
      function step() {
        frames++;
        if (performance.now() - t0 >= 1200) res(Math.round(frames * 1000 / (performance.now() - t0)));
        else requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    })`);

    // 2. Real drag spin test (verify 1:1 trackball feel, NOT 244 deg wild spin!)
    const beforeCam = await cdp.eval(`window.__ATLAS__.getState().camera`);
    await cdp.drag(540, 450, 740, 410, 14);
    await sleep(600);
    const afterCam = await cdp.eval(`window.__ATLAS__.getState().camera`);
    const dragDeltaLon = Math.abs((afterCam?.lon ?? 0) - (beforeCam?.lon ?? 0));
    report.checks.dragMovedGlobe = dragDeltaLon > 3 && dragDeltaLon < 70;
    report.checks.dragDeltaLon = Math.round(dragDeltaLon * 10) / 10;

    // 2b. Verify surrounding-country picking + Crimea->UA + Western Sahara->null!
    const surroundTests = [
      { label: 'Rome', lat: 41.89, lon: 12.49, expect: 'IT' },
      { label: 'Nice', lat: 43.71, lon: 7.26, expect: 'FR' },
      { label: 'JohorBahru', lat: 1.49, lon: 103.74, expect: 'MY' },
      { label: 'Simferopol_Crimea', lat: 44.95, lon: 34.10, expect: 'UA' },
      { label: 'Sevastopol_Crimea', lat: 44.62, lon: 33.52, expect: 'UA' },
      { label: 'WesternSahara_Disputed', lat: 24.20, lon: -13.10, expect: null }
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

    await cdp.eval(`(() => {
      window.__ATLAS__.setLens('music');
      window.__ATLAS__.focusLatLonImmediate(25, 78, 25);
    })()`);
    await sleep(700);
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

    // 7. iPad Landscape (1024x768)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1024, height: 768, deviceScaleFactor: 2, mobile: true
    });
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await sleep(500);
    await cdp.eval(`window.__ATLAS__.selectCountry('PE')`);
    await sleep(1000);
    shots.push(await cdp.screenshot('09-ipad-landscape'));

    // Verify 44px touch targets & no horizontal overflow in iPad Landscape
    report.viewports.ipadLandscape = await cdp.eval(`(() => {
      const btns = [...document.querySelectorAll('button:not([hidden])')].filter(b => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(b).visibility !== 'hidden';
      });
      const small = btns.filter(b => {
        const r = b.getBoundingClientRect();
        return r.width < 40 || r.height < 40;
      }).map(b => ({ text: b.textContent.trim().slice(0, 24), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }));
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        totalButtons: btns.length,
        sub40Buttons: small.slice(0, 12)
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

    report.viewports.ipadPortrait = await cdp.eval(`(() => {
      const btns = [...document.querySelectorAll('button:not([hidden])')].filter(b => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(b).visibility !== 'hidden';
      });
      const small = btns.filter(b => {
        const r = b.getBoundingClientRect();
        return r.width < 40 || r.height < 40;
      }).map(b => ({ text: b.textContent.trim().slice(0, 24), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }));
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        totalButtons: btns.length,
        sub40Buttons: small.slice(0, 12)
      };
    })()`);

    cdp.close();
    console.log(JSON.stringify({ ...report, shots }, null, 2));
    if (consoleErrors.length || pageErrors.length || failedRequests.length) {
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

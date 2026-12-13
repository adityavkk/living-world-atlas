#!/usr/bin/env node
// Real Metal-GPU Headless Chromium CDP Verification Suite for World Voyage Odyssey.
// Exercises Desktop (1440x900 DPR 2), iPad Landscape (1024x768 DPR 2 touch), and
// iPad Portrait (768x1024 DPR 2 touch), piloting Ship, Hot-Air Balloon, and Seaplane,
// verifying Port Arrival Journal (real voice, real music, real photos, Admin-1),
// Fog-of-War live trail unfurling, Night Polar Aurora, Captain's Logbook, Grand Voyages,
// HUD non-overlap, >= 44px touch targets, >= 85% open-world canvas ratio, FPS, and PWA cache.

import http from 'node:http';
import { checkSceneZoom } from './check-scene-zoom.js';
import { checkCityTours } from './check-city-tours.js';
import { checkNewYorkSurvey } from './harbour-streaks.js';
import fs from 'node:fs';
import { waitForWs } from '../scripts/chrome-endpoint.js';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const shotDir = path.join(rootDir, '.cdp-voyage-screenshots');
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
  throw new Error('Chrome binary not found.');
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
  '.opus': 'audio/opus',
  '.wav': 'audio/wav',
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
  async keyHold(key, code, durationMs = 700) {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code });
    await sleep(durationMs);
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code });
  }
  // Chromium needs the native key code and text to activate a focused button.
  async pressEnter() {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  }
  async keyTap(key, code) {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code });
    await sleep(60);
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code });
  }
  close() {
    try { this.ws?.close(); } catch {}
  }
}

async function measureFps(cdp, durationMs = 1400) {
  return cdp.eval(`new Promise(resolve => {
    let frames = 0;
    const t0 = performance.now();
    function tick(now) {
      frames++;
      if (now - t0 >= ${durationMs}) {
        resolve(Math.round((frames * 1000) / (now - t0)));
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  })`);
}

async function checkPhoneGestures(cdp, stats) {
  const gesture = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  const swipe = async (x, y, dx, dy) => {
    await gesture('touchStart', [{ x, y, id: 1 }]);
    for (let i = 1; i <= 4; i++) {
      await gesture('touchMove', [{ x: x + dx * i / 4, y: y + dy * i / 4, id: 1 }]);
    }
    await gesture('touchEnd', []);
  };
  const sheet = () => cdp.eval(`(() => {
    const handle = document.querySelector('.lx-handle');
    const { x, y, width, height } = handle.getBoundingClientRect();
    return { x: x + width / 2, y: y + height / 2, open: handle.getAttribute('aria-expanded') === 'true' };
  })()`);
  const collapsed = await sheet();
  if (collapsed.open) throw new Error('A short landscape screen should open with the sheet folded');
  const pageable = await cdp.eval(`(() => {
    const pager = document.querySelector('.lx-pager');
    return pager.querySelector('span').offsetWidth > 0 && ['prev','next'].every(name => {
      const button = pager.querySelector('[data-lx="' + name + '"]');
      const rect = button.getBoundingClientRect();
      return rect.width >= 44 && rect.height >= 44 &&
        button.contains(document.elementFromPoint(rect.x + rect.width/2, rect.y + rect.height/2));
    });
  })()`);
  if (!pageable) throw new Error('Folded landscape view lost its landmark counter or navigation buttons');
  await swipe(collapsed.x, collapsed.y, 0, -72);
  await sleep(300);
  const expanded = await sheet();
  if (!expanded.open) throw new Error('Swipe up did not open the place sheet');
  const contextVisible = await cdp.eval(`['.lx-kicker', '.lx-line', '.lx-pager span'].every(selector => {
    const el = document.querySelector(selector);
    return el.textContent.trim() && el.getBoundingClientRect().height > 0 && el.scrollHeight <= el.clientHeight + 1;
  })`);
  const coverage = await cdp.eval(`(() => {
    const { width, height } = document.querySelector('.lx-place').getBoundingClientRect();
    return width * height / (innerWidth * innerHeight);
  })()`);
  if (coverage > .15) throw new Error('Expanded landscape card obscures too much of the viewport');
  console.log('[Landscape card] viewport coverage', (coverage * 100).toFixed(1) + '%');
  if (!contextVisible) throw new Error('Expanded landscape sheet lost its location or description');
  await checkLocationContrast(cdp);
  await cdp.screenshot('explorer-sheet-expanded');
  await swipe(expanded.x, expanded.y, 0, 66);
  await sleep(280);
  if ((await sheet()).open) throw new Error('Swipe down did not fold the place sheet');
  const start = await stats();
  await swipe(351, 153, 80, 22);
  const up = await stats();
  await sleep(180);
  const drift = await stats();
  await sleep(750);
  const settled = await stats();
  await sleep(220);
  const end = await stats();
  const moved = Math.abs(up.yaw - start.yaw);
  const glide = Math.abs(drift.yaw - up.yaw);
  const residual = Math.abs(end.yaw - settled.yaw);
  console.log('[Phone landscape sheet and inertial orbit]', { expanded: expanded.open, moved, glide, residual });
  if (moved < 0.2 || glide < 0.004 || residual > 0.006) throw new Error('Touch orbit did not move, glide and settle');
}

// Measure rendered sRGB styles against an opaque backing. A translucent
// panel could otherwise pass while the same text disappears over snow.
async function checkLocationContrast(cdp) {
  const result = await cdp.eval(`(() => {
    const text = document.querySelector('.lx-place .lx-kicker');
    function luminance(rgb) {
      const [r,g,b,alpha=1] = rgb.match(/[0-9.]+/g).map(Number);
      if (alpha !== 1) throw new Error('Translucent location label');
      const linear = x => x <= 10.31475 ? x/3294.6 : ((x/255+0.055)/1.055)**2.4;
      return 0.2126*linear(r) + 0.7152*linear(g) + 0.0722*linear(b);
    }
    const style = getComputedStyle(text);
    const a = luminance(style.color), b = luminance(style.backgroundColor);
    const ratio = (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
    return { width: innerWidth, visible: !!text.offsetWidth, ratio: Number(ratio.toFixed(2)) };
  })()`);
  console.log('[Explorer location contrast]',result);
  if (!result.visible || !(result.ratio >= 4.5)) throw new Error('Location label contrast failed');
}

// Exercise real mouse/touch input on the full-window canvas. Inspect the
// camera as well as the buttons so a broken input binding fails verification.
async function waitForVoyageReturn(cdp) {
  // The night climb spends longer in cloud. Check the actual handoff,
  // including ownership of the canvas, with a bounded animation deadline.
  const elapsed = await cdp.eval(`new Promise(resolve => {
    const start = performance.now();
    function check() {
      const ms = performance.now() - start;
      if (ms > 2000) return resolve(null);
      if (!window.__voyageApp.getPlaceState().visiting &&
          document.querySelector('#globe-container > canvas') &&
          !document.querySelector('.landmark-explorer')) return resolve(Math.round(ms));
      requestAnimationFrame(check);
    }
    check();
  })`);
  if (elapsed === null) throw new Error('Voyage return did not finish within two seconds');
  console.log('[Voyage canvas restored]', elapsed, 'ms');
}

async function checkLandmarkExplorer(cdp, touch) {
  const stats = () => cdp.eval('window.__voyageApp.getLandmarkExplorerStats()');
  const click = id => cdp.eval(`document.querySelector('[data-lx="${id}"]').click()`);
  // Wait for the satellite to finish its own journey before measuring
  // whether a visit preserves a resting map pose.
  await cdp.eval(`new Promise(resolve => {
    const until = performance.now() + 3000;
    function settle() {
      if (!window.__voyageApp.getCameraState().flying || performance.now() > until) return resolve(true);
      requestAnimationFrame(settle);
    }
    settle();
  })`);
  const before = await cdp.eval(`(() => {
    const app = window.__voyageApp;
    window.__atlasCanvas = document.querySelector('#globe-container > canvas');
    document.querySelector('[data-action="inspect-model"][aria-expanded="false"]')?.click();
    return { state: app.getState(), camera: app.getCameraState(), book: app.getLogbookSummary(), mode: app.getLivingWorldState().mode };
  })()`);
  if (before.camera.flying || before.mode !== 'globe') throw new Error('The journal covered Earth with a second map');
  await cdp.eval('document.querySelector(".diorama-explore").click()');
  const entering = await cdp.eval(`(() => {
    const state = window.__voyageApp.getLandmarkExplorerStats();
    return { distance: state.distance, flight: state.flight,
      hidden: getComputedStyle(document.querySelector('.lx-foot')).visibility === 'hidden' };
  })()`);
  if (entering.flight && entering.distance > 1.85 && !entering.hidden)
    throw new Error('Visit controls obscured the Earth approach');
  // The scenic control becomes usable after the opening descent settles.
  // Test the visible button, including first-use shader compilation on touch.
  const ready = await cdp.eval(`new Promise(resolve => {
    const until = performance.now() + 4500;
    function check() {
      const button = document.querySelector('[data-lx="viewpoint"]');
      const state = window.__voyageApp.getLandmarkExplorerStats();
      if (state && !state.flight && !state.orbital) {
        const tools = document.querySelector('[data-lx="tools"]');
        if (tools?.offsetWidth && tools.getAttribute('aria-expanded') === 'false') tools.click();
        if (button?.offsetHeight) return resolve(true);
      }
      if (performance.now() >= until) return resolve(false);
      requestAnimationFrame(check);
    }
    check();
  })`);
  if (!ready) throw new Error('Scenic control unavailable after arrival ' + JSON.stringify(await stats()));
  if (await cdp.eval(`getComputedStyle(document.querySelector('.lx-foot')).visibility !== 'visible'`))
    throw new Error('Visit controls missing on the ground');
  const start = await stats();
  if (!start || start.total !== 988) throw new Error('Landmark explorer did not open');
  await checkLocationContrast(cdp);
  await click('viewpoint');
  await sleep(830);
  const scenic = await stats();
  if (await cdp.eval(`document.querySelector('#lx-description').textContent.includes('..')`)) {
    throw new Error('Repeated punctuation in landmark description');
  }
  if (Math.abs(scenic.pitch + .085) > .004 || Math.abs(scenic.target[1] - .142) > .001 ||
      scenic.distance >= start.distance) throw new Error('Scenic viewpoint failed ' + JSON.stringify(scenic));
  // Check the visitor can restore a personal camera position after a
  // scenic detour, even if they pan while at the alternate viewpoint.
  const key = async (key,shiftKey=false) => {
    const event={key,code:key==='v'?'KeyV':key,modifiers:shiftKey?8:0};
    await cdp.send('Input.dispatchKeyEvent',{type:'keyDown',...event});
    await cdp.send('Input.dispatchKeyEvent',{type:'keyUp',...event});
  };
  const pressed = () => cdp.eval(`document.querySelector('[data-lx="viewpoint"]').getAttribute('aria-pressed')`);
  const scenicName = () => cdp.eval(`document.querySelector('[data-lx="viewpoint"]').getAttribute('aria-label')`);
  if(await pressed()!=='true' || await scenicName()!=='Scenic viewpoint (V)')throw new Error('Scenic selection not announced');
  await key('v');
  await sleep(750);
  await key('ArrowRight');
  await key('ArrowUp',true);
  await click('in');
  await sleep(780);
  const personal=await stats();
  await click('viewpoint');
  await sleep(580);
  await key('ArrowLeft',true);
  await click('viewpoint');
  await sleep(770);
  const restoredCamera=await stats();
  if (await pressed()!=='false' || await scenicName()!=='Scenic viewpoint (V)' || Math.abs(personal.yaw-start.yaw)<.01 ||
      Math.abs(restoredCamera.pitch-personal.pitch)>.003 || Math.abs(restoredCamera.yaw-personal.yaw)>.003 ||
      Math.abs(restoredCamera.distance-personal.distance)>.003 ||
      restoredCamera.target.some((p,i)=>Math.abs(p-personal.target[i])>.0001))
    throw new Error('Lost user framing '+JSON.stringify({personal,restoredCamera}));
  await click('reset');
  if (await cdp.eval("document.querySelector('.landmark-explorer').classList.contains('lx-tools')")) await click('tools');
  await sleep(720);
  console.log('[Scenic viewpoint]', { touch, pitch: scenic.pitch, distance: scenic.distance, restored:true });
  await click('play');
  const { fps, p95 } = await cdp.eval(`new Promise(resolve => {
    const frames = [];
    let last;
    function sample(now) {
      if (last != null) frames.push(now - last);
      last = now;
      if (frames.length < 72) return requestAnimationFrame(sample);
      const fps = Math.round(1000 * frames.length / frames.reduce((a, b) => a + b));
      const p95 = frames.sort((a, b) => a - b)[Math.ceil(frames.length * .95) - 1];
      resolve({ fps, p95: Number(p95.toFixed(2)) });
    }
    requestAnimationFrame(sample);
  })`);
  if (fps < 55 || p95 > 25) throw new Error('Explorer frame budget exceeded ' + JSON.stringify({ fps, p95 }));
  if ((await stats()).yaw === start.yaw) throw new Error('Scenic orbit did not move');
  await click('reset');
  await click('search');
  await cdp.keyTap('ArrowDown', 'ArrowDown');
  const nearby = await cdp.eval(`[...document.querySelectorAll('.v-place-search .v-gaz-sub')].map(n => n.textContent)`);
  if (!nearby.some(text => text.includes('Belgium') && text.includes('km'))) throw new Error('Missing nearby sites');
  if (!touch) await cdp.screenshot('journey-nearby');
  for (const [key, edge] of [['End','last'],['Home','first']]) {
    await cdp.keyTap(key,key);
    if (!await cdp.eval(`document.activeElement === document.querySelector('.v-place-search button[data-visit-iso]:${edge}-of-type')`)) {
      throw new Error('Nearby keyboard navigation failed on ' + key);
    }
  }
  await cdp.keyTap('Escape', 'Escape');
  if (!await cdp.eval("document.activeElement.matches('.lx-stage[aria-keyshortcuts]')")) {
    throw new Error('Explorer did not restore keyboard focus after Nearby');
  }
  console.log('[Nearby keyboard] End, Home, Escape and focus restoration passed');
  await click('search');
  await cdp.keyTap('ArrowDown','ArrowDown');
  await cdp.pressEnter();
  await sleep(1080);
  const local = await stats();
  if (local.view !== 'chaillot' || local.flight || local.index !== start.index ||
      Math.abs(local.target[2]+.63) > .001 ||
      !await cdp.eval(`document.activeElement.matches('.lx-stage') &&
        document.querySelector('.landmark-explorer canvas') === window.__atlasCanvas &&
        document.querySelector('#lx-name').textContent === 'Palais de Chaillot'`)) {
    throw Error('Nearby view lost the camera, parent visit or keyboard focus');
  }
  await click('next');
  if (!await cdp.eval(`getComputedStyle(document.querySelector('.lx-place')).visibility === 'hidden' &&
      document.querySelector('#lx-name').textContent === 'Palais de Chaillot'`)) {
    throw Error('Destination was announced before the camera got there');
  }
  await sleep(1140);
  const second = await stats();
  if (second.view !== 'invalides' || second.index !== start.index ||
      !await cdp.eval(`document.querySelector('.lx-pager span').textContent === '2 / 3' &&
        document.querySelector('#lx-name').textContent === 'Les Invalides' &&
        document.querySelector('[data-lx=next]').ariaLabel === 'Next sight in Paris'`)) {
    throw Error('City navigation lost the sight number, place or parent landmark');
  }
  console.log('[City views] Caption deferred and sight number updated on arrival');
  await cdp.keyTap('Home','Home');
  await sleep(1180);
  const home = await stats();
  if (home.view || home.flight || home.index !== start.index ||
      !await cdp.eval("document.querySelector('#lx-name').textContent.includes('Eiffel')")) {
    throw Error('Home did not return to the Eiffel Tower');
  }
  console.log('[City views] Keyboard visit and return inside the same Paris scene passed');
  if (touch) {
    // Drive real touch events through the canvas, including movement small
    // enough to count as jitter but long enough in total to resemble a drag.
    const stroke = async path => {
      const point = (type, dx, dy) => cdp.send('Input.dispatchTouchEvent',
        {type, touchPoints:[{x:340+dx, y:480+dy, id:4}]});
      await point('touchStart',0,0);
      for (const [x,y] of path) await point('touchMove',x,y);
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    };
    const jitter = [[6,4],[-7,-3],[8,5]];
    const visible = () => cdp.eval("document.querySelector('.lx-foot').offsetWidth>0");
    await sleep(720);
    const initial = await stats();
    await stroke(jitter);
    await stroke([[4,-5],[-6,6]]);
    await sleep(550);
    const doubled = await stats();
    if (doubled.distance >= .85*initial.distance || !await visible())
      throw new Error('Double tap with finger drift failed to zoom or hid controls');
    await click('reset');
    await sleep(720);
    await stroke([[18,0],[6,0],[0,0]]);
    await sleep(410);
    if (!await visible()) throw new Error('Returning drag mistaken for a tap');
    await click('reset');
    await sleep(720);
    const beforeTap = await stats();
    await cdp.eval(`(() => {
      const stage = document.querySelector('.lx-stage');
      const trace = window.__tapTrace = {travel:0, maxRadius:0};
      let x = 340, y = 480;
      const track = e => {
        trace.travel += Math.hypot(e.clientX-x, e.clientY-y);
        x = e.clientX;
        y = e.clientY;
        trace.maxRadius = Math.max(trace.maxRadius, Math.hypot(x-340,y-480));
      };
      stage.addEventListener('pointermove', track);
      stage.addEventListener('pointerup', () => stage.removeEventListener('pointermove',track), {once:true});
    })()`);
    await stroke(jitter);
    await sleep(420);
    const afterTap = await stats();
    const trace = await cdp.eval('window.__tapTrace');
    if (trace.maxRadius < 6 || trace.maxRadius > 10 || trace.travel < 15)
      throw new Error('Touch jitter did not reach the canvas ' + JSON.stringify(trace));
    if (['yaw','pitch','distance'].some(k => Math.abs(afterTap[k]-beforeTap[k])>.001))
      throw new Error('Finger drift moved the camera or triggered inertia');
    console.log('[Touch controls] Wobble, double tap and returning drag passed', {
      ...trace, zoom: doubled.distance/initial.distance
    });
  } else {
    const pointer = async (delta, emitMove = true) => {
      const send = (type,x,buttons) => cdp.send('Input.dispatchMouseEvent',
        {type,x,y:390,button:'left',buttons,clickCount:1});
      await send('mousePressed',690,1);
      if (delta && emitMove) await send('mouseMoved',690+delta,1);
      await send('mouseReleased',690+delta,0);
    };
    // Let the previous reset or viewport resize finish easing.
    await sleep(650);
    const beforeRelease = await stats();
    await pointer(14, false);
    const initial = await stats();
    if (Math.abs(initial.yaw-beforeRelease.yaw)<.0001)
      throw new Error('Camera lost a drag between move samples');
    await pointer(4);
    await pointer(0);
    await sleep(450);
    const dragged = await stats();
    if (Math.abs(dragged.distance-initial.distance)>.001 || Math.abs(dragged.yaw-initial.yaw)<.0001)
      throw new Error('Short drag followed by click should only orbit');
    if (!await cdp.eval("document.querySelector('.lx-foot').offsetWidth>0"))
      throw new Error('Desktop click or short drag hid the controls');
    await pointer(0);
    await pointer(0);
    await sleep(540);
    if ((await stats()).distance >= .85*initial.distance) throw new Error('Double click did not zoom');
    console.log('[Desktop controls] drag then click orbits, double click zooms, controls stay visible');
    await cdp.keyTap('h','KeyH');
  }
  const clear = () => cdp.eval(`document.querySelector('.lx-foot').offsetWidth===0 &&
    document.querySelector('[data-lx=restore]').offsetWidth>=44 && document.activeElement.matches('.lx-stage')`);
  if (!await clear()) throw new Error('Cannot hide explorer controls');
  await cdp.screenshot(touch ? 'explorer-clean-touch' : 'explorer-clean-desktop');
  if (touch) await click('restore');
  else await cdp.keyTap('Escape','Escape');
  if (await clear() || !await cdp.eval("document.querySelector('.lx-foot').offsetWidth>0"))
    throw new Error('Explorer controls not restored');
  console.log('[Full view] Controls hidden and restored', { touch });
  if (touch) {
    const gesture = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
    await gesture('touchStart', [{ x: 300, y: 500, id: 1 }, { x: 450, y: 500, id: 2 }]);
    await gesture('touchMove', [{ x: 265, y: 535, id: 1 }, { x: 545, y: 535, id: 2 }]);
    await gesture('touchEnd', []);
  } else {
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 690, y: 390, button: 'left', clickCount: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 810, y: 450, buttons: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 810, y: 450, button: 'left' });
    await click('pan');
    await cdp.keyTap('ArrowRight', 'ArrowRight');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 715, y: 455, deltaX: 0, deltaY: -240 });
  }
  await click('light');
  await sleep(450);
  const zoomed = await stats();
  await click('reset');
  await click('globe');
  await waitForVoyageReturn(cdp);
  const earth = await cdp.eval(`(() => {
    const app = window.__voyageApp;
    return { sameCanvas: window.__atlasCanvas === document.querySelector('#globe-container > canvas'),
      ...app.getPlaceState(), camera: app.getCameraState(), state: app.getState(), book: app.getLogbookSummary() };
  })()`);
  if (!earth.sameCanvas || earth.visiting || earth.journal !== 'FR' || earth.selected?.index !== start.index ||
      earth.state.craft !== before.state.craft || earth.book.visitedCount !== before.book.visitedCount ||
      earth.state.sunMode !== (zoomed.night ? 'night' : 'daylight') ||
      Math.abs(earth.camera.orbitDistance - before.camera.orbitDistance) > .01 ||
      Math.abs(earth.camera.viewCenter.lat - before.camera.viewCenter.lat) > .01 ||
      Math.abs(earth.camera.viewCenter.lon - before.camera.viewCenter.lon) > .01) {
    throw new Error('Visit did not restore the voyage ' + JSON.stringify({before, earth}));
  }
  await cdp.screenshot(touch ? 'journey-touch-journal' : 'journey-journal');
  await cdp.eval('document.querySelector(".diorama-explore").click()');
  const approached = await cdp.eval(`new Promise(resolve => {
    const until = performance.now()+3000;
    function check() {
      if (window.__voyageApp.getLandmarkExplorerStats()?.approach > .7) return resolve(true);
      if (performance.now()>until) return resolve(false);
      requestAnimationFrame(check);
    }
    check();
  })`);
  if (!approached) throw new Error('Skipped the regional approach');
  await cdp.screenshot('explorer-approach');
  await sleep(1500);
  await click('search');
  await cdp.keyTap('Escape','Escape');
  if (!(await stats()) || await cdp.eval("!!document.querySelector('.v-place-search[open]')")) {
    throw new Error('Cancelling search lost the active visit');
  }
  await click('search');
  await cdp.eval('document.querySelector(".v-place-search [data-scope=landmarks]").click()');
  if (await cdp.eval('document.querySelectorAll(".v-place-search [data-visit-iso]").length') !== start.total) {
    throw new Error('Incomplete accessible site list');
  }
  await cdp.eval(`(() => {
    const input = document.querySelector('.v-place-search [data-role=gazetteer-search]');
    input.value = 'Ha Long Bay';
    input.dispatchEvent(new Event('input'));
  })()`);
  await cdp.eval('new Promise(resolve => requestAnimationFrame(() => resolve(true)))');
  const spoken = await cdp.eval('document.querySelector(".v-place-search [data-role=search-status]").textContent');
  if (spoken !== '1 result') throw new Error('Incorrect accessible search count ' + spoken);
  await cdp.eval('document.querySelector(".v-place-search [data-visit-iso=VN]").click()');
  await sleep(2300);
  const next = await stats();
  if (!await cdp.eval(`document.querySelector('[data-lx=globe] span').textContent === 'Journal'`)) {
    throw new Error('Cross-country visit lost its return context');
  }
  await cdp.screenshot(touch ? 'explorer-touch' : 'explorer-mouse');
  if (touch) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(450);
    const portrait = await cdp.eval(`(() => {
      const sheet=document.querySelector('.lx-place').getBoundingClientRect();
      const buttons=[...document.querySelectorAll('.lx-pager button, .lx-top button, .lx-right button')];
      if (document.querySelector('.lx-right').offsetWidth) throw new Error('Camera tray left open');
      const obscured=buttons.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width && (r.width<44 || r.height<44 || r.left<0 || r.right>innerWidth ||
          !el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)));
      }).map(el=>el.dataset.lx);
      return {coverage:sheet.width*sheet.height/(innerWidth*innerHeight),obscured};
    })()`);
    console.log('[Phone portrait controls]',portrait);
    if(portrait.coverage>.14 || portrait.obscured.length)throw Error('Portrait controls failed '+JSON.stringify(portrait));
    await cdp.screenshot('explorer-phone');
    await click('tools');
    const accessible = await cdp.eval(`[...document.querySelectorAll('.lx-right button:not([hidden])')].every(el=>{
      const r=el.getBoundingClientRect();
      return r.width>=44 && r.height>=44 && el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    })`);
    if (!accessible) throw new Error('Phone camera controls obscured');
    await cdp.screenshot('explorer-phone-tools');
    await click('tools');
    // Reading a result should magnify the page. On the same phone a
    // pinch over the scene should move only the camera.
    const pinch = async () => {
      await cdp.send('Input.synthesizePinchGesture', {
        x:195, y:435, scaleFactor:2, gestureSourceType:'touch', relativeSpeed:550
      });
      await sleep(500);
      return cdp.eval('visualViewport.scale');
    };
    await click('search');
    await sleep(450);
    const readingScale = await pinch();
    await cdp.send('Emulation.setPageScaleFactor', {pageScaleFactor:1});
    await cdp.keyTap('Escape','Escape');
    await sleep(500);
    const beforePinch = await stats();
    const sceneScale = await pinch();
    const zoom = (await stats()).distance / beforePinch.distance;
    console.log('[Phone pinch]', {readingScale, sceneScale, zoom});
    if (readingScale < 1.8 || sceneScale !== 1 || !(zoom < .9)) throw Error('Pinch routing failed');
    await click('reset');
    await sleep(720);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 812, height: 375, deviceScaleFactor: 2, mobile: true });
    await sleep(550);
    await cdp.screenshot('explorer-mobile-landscape');
    await checkPhoneGestures(cdp, stats);
    const fits = await cdp.eval(`[...document.querySelectorAll('.landmark-explorer button')].every(button => {
      const r = button.getBoundingClientRect();
      return !r.width || (r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight);
    })`);
    if (!fits) throw new Error('Landscape controls are clipped or too small');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 744, height: 1133, deviceScaleFactor: 2, mobile: true });
    await sleep(300);
  }
  await cdp.keyTap('Escape', 'Escape');
  await waitForVoyageReturn(cdp);
  const restored = await cdp.eval(`Boolean(document.querySelector('#globe-container > canvas') &&
    !document.querySelector('.landmark-explorer') && window.__voyageApp.getDioramaStats().mounted)`);
  const ok = zoomed.distance < start.distance * 0.88 && zoomed.night !== start.night &&
    zoomed.target.some((n, i) => Math.abs(n - start.target[i]) > 0.001) &&
    (touch || (zoomed.yaw !== start.yaw && zoomed.pitch !== start.pitch)) &&
    earth.sameCanvas && next.modelId === 'ha_long_bay' && !next.orbital && restored;
  console.log('[Landmark explorer]', { touch, fps, p95, ok });
  if (!ok) throw new Error(JSON.stringify({ start, zoomed, earth, next, restored }));
  return { fps, p95 };
}

async function checkJournalPicker(cdp) {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(420);
  const getIndex = () => cdp.eval('window.__voyageApp.getPlaceState().selected?.index');
  const start = await getIndex();
  const point = await cdp.eval(`(() => {
    const r = document.querySelector('.journal-places [data-place-step="1"]').getBoundingClientRect();
    return { x: r.x + r.width/2, y: r.y + r.height/2 };
  })()`);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(420);
  const next = await getIndex();
  await cdp.eval(`document.querySelector('.journal-places [data-place-step="-1"]').focus()`);
  await cdp.pressEnter();
  const previous = await getIndex();
  const choose = index => cdp.eval(`(() => {
    const picker = document.querySelector('.journal-places select');
    picker.value = "${index}";
    picker.dispatchEvent(new Event('change', { bubbles: true }));
    return window.__voyageApp.getPlaceState().selected?.index;
  })()`);
  const chosen = await choose(next);
  console.log('[Journal touch, Enter and menu]', { start, next, previous, chosen });
  if (!Number.isInteger(start) || !Number.isInteger(next) || next === start || previous !== start || chosen !== next) {
    throw new Error('Phone landmark chooser lost the selected place or closed its journal');
  }
  await choose(start);
  const tabs = await cdp.eval(`(() => {
    const first = new Map();
    for (const id of ['music','media','wonders','music','media','wonders','overview']) {
      document.querySelector('[data-dossier-tab="'+id+'"]').click();
      const panel = document.querySelector('[data-dossier-panel="'+id+'"]');
      if (panel.hidden || !panel.firstElementChild ||
          (first.has(id) && panel.firstElementChild !== first.get(id))) return false;
      first.set(id,panel.firstElementChild);
    }
    return true;
  })()`);
  if (!tabs || await getIndex() !== start) throw Error('Changing tabs lost the journal panel or selection');
  console.log('[Journal] All four panels populated and reused with selection intact');
}

async function expandCraftPicker(cdp) {
  const point = await cdp.eval(`(() => {
    const picker = document.querySelector('.v-craft-picker[aria-expanded="false"]');
    const r = picker?.getBoundingClientRect();
    if (!r || r.width < 44 || r.height < 44 || document.querySelector('.v-craft-segment').offsetWidth) return null;
    return { x: r.left+r.width/2, y: r.top+r.height/2 };
  })()`);
  if (!point) throw Error('Expected a single compact travel control');
  await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[point]});
  await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]});
  await sleep(180);
}

async function checkAtlasPlaces(cdp) {
  await cdp.eval('window.__voyageApp.closePort()');
  for (const width of [320, 360, 390]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: 740, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    const point = await cdp.eval(`(() => {
      const rect = document.querySelector('.v-settings-toggle').getBoundingClientRect();
      return { x: rect.x+rect.width/2, y: rect.y+rect.height/2 };
    })()`);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(200);
    if (await cdp.eval("document.querySelector('.v-compass-bar').checkVisibility({visibilityProperty:true})")) {
      throw new Error('Phone compass visible under open menu');
    }
    if (!await cdp.eval("document.activeElement.matches('.v-settings-toggle')")) {
      throw Error('Open menu left keyboard focus on a background control');
    }
    const tools = await cdp.eval(`[...document.querySelectorAll('.v-settings-panel button:not([hidden])')].map(button => {
      const r = button.getBoundingClientRect();
      return r.width >= 44 && r.height >= 44 && button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    })`);
    await cdp.keyTap('Escape','Escape');
    const restored = await cdp.eval(`document.activeElement === document.querySelector('.v-settings-toggle[aria-expanded="false"]')`);
    console.log('[Phone settings]',width,tools,restored);
    const count = await cdp.eval(`document.body.classList.contains('is-satellite-mode') ? 5 : 6`);
    if (tools.length !== count || !tools.every(Boolean) || !restored) throw new Error('Phone menu unreachable');
    await expandCraftPicker(cdp);
    const clutter = await cdp.eval(`['.v-compass-bar', '.v-arrival-pill'].some(s =>
      document.querySelector(s).checkVisibility({visibilityProperty:true}))`);
    if (clutter) throw Error('Phone craft chooser competes with travel instruments');
    const dock = await cdp.eval(`[...document.querySelectorAll('.v-craft-btn')].map(button => {
      const r = button.getBoundingClientRect();
      const label = button.querySelector('.v-craft-label');
      const text = label.getBoundingClientRect();
      return { name: label.textContent, ok: r.width >= 44 && r.height >= 44 &&
        text.left >= 0 && text.right <= innerWidth && text.width > 0 &&
        label.scrollWidth <= label.clientWidth + 1 &&
        button.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)) };
    })`);
    console.log('[Phone craft dock]', width, dock);
    if (dock.map(item => item.name).join() !== 'Caravel,Balloon,Seaplane,Satellite' || dock.some(item => !item.ok)) {
      throw new Error('Clipped or unreachable craft control');
    }
    await cdp.keyTap('Escape','Escape');
    if (!await cdp.eval(`document.activeElement.matches('.v-craft-picker[aria-expanded="false"]')`)) {
      throw Error('Craft picker failed to restore focus');
    }
  }
  // With the voyage controls showing, Enter belongs to the open dialog.
  await cdp.eval(`document.querySelector('[data-action="open-search"]').click()`);
  await sleep(220);
  if (!await cdp.eval(`document.querySelector('.v-place-search[open]')?.contains(document.activeElement) &&
    !document.querySelector('.v-bottom-dock').checkVisibility({opacityProperty:true})`)) {
    throw new Error('Search lost focus or left the voyage shortcut visible');
  }
  // A late scene preparation must not open an abandoned result. A cold
  // visit can be superseded by either a new query or closing the picker.
  const preparing = await cdp.eval(`(() => {
    if (!window.requestIdleCallback || navigator.deviceMemory <= 2) return false;
    const dialog = document.querySelector('.v-place-search[open]');
    const input = dialog.querySelector('input');
    for (const term of ['Taj Mahal','Eiffel Tower']) {
      input.value = term;
      input.dispatchEvent(new Event('input'));
      dialog.querySelector('[data-visit-iso]').click();
      if (!dialog.open) throw Error('Cold search was not cancellable');
    }
    return true;
  })()`);
  await cdp.keyTap('Escape','Escape');
  await sleep(preparing ? 750 : 180);
  if (await cdp.eval(`!!document.querySelector('.v-place-search[open], .landmark-explorer[open]') ||
    window.__voyageApp.getPlaceState().visiting`)) {
    throw new Error('A cancelled search took over the voyage');
  }
  console.log('[Search] Restored voyage after closing', preparing ? 'two pending results' : 'search');
  // Start from a wide country view, then rotate into a phone sheet without
  // closing the journal. Both the controls and the selected place survive.
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  await sleep(400);
  await cdp.eval(`window.__atlasNav = ['.v-topbar','.v-craft-bar'].map(s => document.querySelector(s));
    window.__voyageApp.openOrbitalScan('US'); true`);
  await sleep(1700);
  for (const [width, height] of [[360, 740], [320, 670], [390, 844], [430, 932]]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
    await sleep(300);
    await sleep(width === 360 ? 2000 : 480);
    const journal = await cdp.eval(`(() => {
      const drawer = document.querySelector('#dossier-root').getBoundingClientRect();
      const title = document.querySelector('#dossier-root .dossier-title');
      const titleFits = title.scrollWidth <= title.clientWidth &&
        title.offsetHeight <= Math.ceil(parseFloat(getComputedStyle(title).lineHeight));
      const place = window.__voyageApp.projectPlace(36.1069, -112.1129);
      const targets = [...document.querySelectorAll('.diorama-explore, .journal-places :is(select, button), .place-tools button, .v-craft-picker, .dossier-expand-btn, .dossier-close-btn')];
      const clipped = targets.filter(el => {
        const r = el.getBoundingClientRect();
        return r.width < 44 || r.height < 44 || r.left < 0 || r.top < 0 ||
          r.right > innerWidth || r.bottom > innerHeight;
      }).map(el => el.className || el.tagName);
      const nav = [...document.querySelectorAll('.v-craft-picker, .v-top-left > button, .v-top-right > button')];
      for (const el of nav) {
        const b = el.getBoundingClientRect();
        if (b.width < 44 || b.height < 44 || !el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))) {
          clipped.push(el.dataset.action || el.dataset.craft);
        }
      }
      const sameNodes = ['.v-topbar','.v-craft-bar'].every((s,i) =>
        window.__atlasNav[i] && window.__atlasNav[i] === document.querySelector(s));
      return { sameNodes, titleFits, coverage: drawer.height / innerHeight, controls: targets.length, nav: nav.length, clipped,
        inFrame: place.visible && place.x > 22 && place.x < innerWidth-22 && place.y > 72 && place.y < drawer.top-22 };
    })()`);
    console.log('[Phone country journal]', width, journal);
    if (!journal.sameNodes || !journal.titleFits || journal.coverage > .38 || journal.controls < 8 || journal.nav !== 3 || journal.clipped.length || !journal.inFrame) {
      throw new Error('Country journal obscured the Grand Canyon or its controls');
    }
    await expandCraftPicker(cdp);
    const usable = await cdp.eval(`[...document.querySelectorAll('.v-craft-btn')].filter(button => {
      const b=button.getBoundingClientRect();
      return b.width>=44 && b.height>=44 && button.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
    }).length`);
    if (usable!==4) throw Error('Journal craft menu is obstructed');
    await cdp.keyTap('Escape','Escape');
    if (!await cdp.eval(`document.activeElement.matches('.v-craft-picker[aria-expanded="false"]')`)) {
      throw Error('Journal craft menu lost focus');
    }
  }
  await cdp.eval(`document.querySelector('[data-action="open-living-world"]').click()`);
  await sleep(500);
  for (const [width, height] of [[430, 932], [360, 740], [390, 844]]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
    await sleep(360);
    let soundStyle;
    for (const id of ['us_statue_liberty', 'us_gumbo']) {
      await cdp.eval(`document.querySelector('[data-vignette-id="${id}"]').click()`);
      await sleep(480);
      const story = await cdp.eval(`(() => {
        const pin = document.querySelector('.lw-vignette.is-selected');
        const marker = pin.getBoundingClientRect();
        const caption = pin.querySelector('.lw-vignette-caption').getBoundingClientRect();
        const card = document.querySelector('.lw-field-card').getBoundingClientRect();
        const actions = [...document.querySelectorAll('.lw-card-actions button')];
        const close = document.querySelector('.lw-card-close');
        const title = document.querySelector('.lw-card-title').getBoundingClientRect();
        const tag = document.querySelector('.lw-card-top').getBoundingClientRect();
        const widths = actions.map(el => el.getBoundingClientRect().width);
        const balanced = Math.max(...widths) - Math.min(...widths) <= 1;
        const expected = pin.dataset.vignetteId === 'us_gumbo' ? 'card-sound,card-next' : 'card-visit,card-sound,card-next';
        const relevant = actions.map(el => el.dataset.lwAction).join(',') === expected;
        const tools = ['next-undiscovered','toggle-spread'].map(name =>
          document.querySelector('.lw-toolbar [data-lw-action="'+name+'"]'));
        const reachable = tools.every(el => {
          const b = el.getBoundingClientRect();
          const icon = el.querySelector('svg').getBoundingClientRect();
          return icon.width >= 20 && icon.height >= 20 && el.getAttribute('aria-label') &&
            b.width >= 44 && b.height >= 44 && b.left >= 0 && b.right <= innerWidth &&
            el.contains(document.elementFromPoint(b.x + b.width/2, b.y + b.height/2));
        });
        const usable = relevant && reachable && balanced && title.top - tag.bottom <= 8 && [...actions, close].every(el => {
          const b = el.getBoundingClientRect();
          return b.width >= 44 && b.height >= 44 && b.top >= card.top && b.bottom <= card.bottom &&
            el.contains(document.elementFromPoint(b.x + b.width/2, b.y + b.height/2));
        });
        const sound = getComputedStyle(actions.find(el => el.dataset.lwAction === 'card-sound'));
        return { soundStyle: [sound.background, sound.color, sound.border].join('|'),
          id: pin.dataset.vignetteId, buttons: actions.length, order: actions.map(el => el.dataset.lwAction), usable,
          clearance: Math.max(caption.top-marker.bottom,marker.top-caption.bottom) };
      })()`);
      soundStyle ??= story.soundStyle;
      if (soundStyle !== story.soundStyle) throw Error('Sound appearance changed across story cards');
      console.log('[Story caption and controls]', width, story);
      if (story.id !== id || !story.usable || story.clearance < 5) {
        throw Error('Clipped story actions or misplaced caption on ' + id);
      }
    }
  }
  await cdp.eval(`document.querySelector('[data-lw-mode="globe"]').click()`);
  await sleep(360);
  await cdp.eval(`window.__voyageApp.closePort();
    if (!['.v-topbar','.v-craft-bar'].every((s,i) => window.__atlasNav[i] === document.querySelector(s))) {
      throw new Error('Closing the journal recreated the atlas controls');
    }
    delete window.__atlasNav;
    window.__voyageApp.flySatelliteTo(47, 9, 29);
    window.__voyageApp.setPlacesLayer(true)`);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(450);
  const toolbar = await cdp.eval(`(() => {
    const visible = () => [...document.querySelectorAll('.v-orbital-strip button')]
      .filter(el => el.offsetWidth).map(el => el.textContent.trim());
    const closed = visible();
    document.querySelector('.v-layers-toggle').click();
    return { closed, open: visible() };
  })()`);
  if (toolbar.closed.join() !== 'Places,Layers' ||
      !['Earth', 'Compare', 'Radio', 'Quests', 'Surprise'].every(name => toolbar.open.includes(name))) {
    throw new Error('Phone map tools lost labels ' + JSON.stringify(toolbar));
  }
  await cdp.keyTap('Escape', 'Escape');
  if (!await cdp.eval(`document.querySelector('.v-layers-toggle').getAttribute('aria-expanded') === 'false'`)) {
    throw new Error('Escape did not dismiss map layers');
  }
  console.log('[Phone map tools]', toolbar);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  await sleep(2000);
  // Hit an actual count on the settled globe, including across device
  // pixel ratios, and ensure every member is offered in the chooser.
  const badge = await cdp.eval(`(() => {
    const counts = [...document.querySelectorAll('.lx-counts:not([hidden]) span:not([hidden])')];
    return counts.map(el => {
      const r = el.getBoundingClientRect();
      return { x: r.x + r.width/2, y: r.y + r.height/2, n: Number(el.textContent) };
    }).filter(p => Math.hypot(p.x-720,p.y-450) < 325).sort((a,b) => b.n-a.n)[0];
  })()`);
  const clusterStyle = await cdp.eval(`(() => {
    const pins = [...document.querySelectorAll('.lx-counts:not([hidden]) span:not([hidden])')];
    return { dots: pins.filter(el => el.classList.contains('lx-small-cluster')).length,
      counts: pins.filter(el => !el.classList.contains('lx-small-cluster')).length };
  })()`);
  if (!clusterStyle.dots || !clusterStyle.counts || clusterStyle.counts>8)
    throw new Error('Unexpected whole-Earth markers '+JSON.stringify(clusterStyle));
  console.log('[Earth markers]',clusterStyle);
  if (!(badge?.n > 1)) throw new Error('Missing globe clusters');
  for (const type of ['mousePressed', 'mouseReleased']) {
    await cdp.send('Input.dispatchMouseEvent', { type, x: badge.x, y: badge.y, button: 'left', clickCount: 1 });
  }
  const offered = await cdp.eval(`document.querySelectorAll('.atlas-places-picker:not([hidden]) [data-place]').length`);
  if (offered !== badge.n) throw new Error('Marker count and chooser disagree ' + JSON.stringify({badge, offered}));
  await sleep(200);
  const selected = await cdp.eval(`(() => {
    const active=document.querySelector('.lx-counts .lx-selected:not([hidden])');
    return !!active && document.querySelector('#atlas-places-heading').textContent.startsWith(active.textContent+' ');
  })()`);
  if (!selected) throw new Error('Cluster highlight missing or mismatched');
  if (!await cdp.eval(`['.v-arrival-pill', '.v-compass-bar'].every(s =>
      getComputedStyle(document.querySelector(s)).visibility === 'hidden')`)) {
    throw new Error('Unrelated country prompt above marker group');
  }
  console.log('[Earth cluster]', { count: badge.n, offered, selected });
  await cdp.screenshot('explorer-cluster');
  await cdp.keyTap('Escape', 'Escape');
  if (await cdp.eval(`!document.querySelector('.atlas-places-picker').hidden`)) throw new Error('Place list did not close');
  // During a zoom, compare the physical ends of the callouts against
  // the catalogue coordinates projected by the atlas camera.
  const tracking = await cdp.eval(`(async () => {
    const data = await (await fetch('./data/countries.json')).json();
    const sites = data.flatMap(c => c.landmarks);
    window.__voyageApp.flySatelliteTo(48.858, 2.294, 12.6);
    let maxError = 0, anchors = 0, frames = 0;
    for (let i=0;i<120;i++) {
      await new Promise(requestAnimationFrame);
      const labels = document.querySelectorAll('.lx-regions:not([hidden]) button:not([hidden])');
      if (labels.length) frames++;
      for (const tag of labels) {
        const site = sites[Number(tag.dataset.region)];
        const {x,y} = window.__voyageApp.projectPlace(site.lat,site.lon);
        const r = tag.getBoundingClientRect();
        const line = parseFloat(getComputedStyle(tag,'::after').height);
        maxError = Math.max(maxError, Math.hypot(x-(r.left+r.width/2), y-(r.bottom+line+1)));
        anchors++;
      }
    }
    return { anchors, frames, maxError };
  })()`);
  console.log('[Regional label tracking in CSS pixels]', tracking);
  if (!(tracking.frames >= 5 && tracking.maxError < 2)) throw new Error('Atlas leader lines drifted');
  const regional = await cdp.screenshot('explorer-regional');
  if (fs.statSync(regional).size < 1024) throw new Error('Empty regional screenshot');
  await cdp.eval(`document.querySelector('.atlas-places .lx-regions button:not([hidden])').click();
    document.querySelector('.atlas-places-picker:not([hidden]) [data-place]')?.click()`);
  await sleep(1400);
  const result = await cdp.eval('window.__voyageApp.getPlaceState()');
  if (!result.selected || result.selected.iso2 !== result.journal || result.visiting || result.layerVisible) {
    throw new Error('Place did not open in the journal ' + JSON.stringify(result));
  }
  await cdp.screenshot('journey-selected');
  await cdp.eval('window.__voyageApp.setPlacesLayer(false);window.__voyageApp.closePort()');
}

// Exercise reduced motion and the actual low-cost renderer after closing and
// reopening the journal preview. Restore every emulation override afterward.
async function checkConstrainedExplorer(cdp) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  try {
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await cdp.eval(`Object.defineProperty(navigator, 'deviceMemory', { configurable: true, value: 2 });
      document.querySelector('.diorama-explore').click()`);
    await sleep(500);
    const stats = () => cdp.eval('window.__voyageApp.getLandmarkExplorerStats()');
    const start = await stats();
    await cdp.screenshot('explorer-low');
    if (start.quality !== 0 || start.shadowSize !== 0 || start.flight || start.orbital) {
      throw new Error('Low-memory or reduced-motion mode was ignored');
    }
    await cdp.eval(`document.querySelector('[data-lx="next"]').click()`);
    await sleep(360);
    const next = await stats();
    if (next.modelId === start.modelId || next.flight || next.orbital) throw new Error('Reduced-motion navigation failed');
    const fps = await measureFps(cdp, 1200);
    await cdp.eval(`for (let i=0;i<12 && document.querySelector('.landmark-explorer');i++)
      document.querySelector('[data-lx="out"]').click()`);
    if (await stats()) throw new Error('Zoom out did not return to the atlas with reduced motion');
    console.log('[Explorer 4x CPU throttle, 2 GB, reduced motion]', { fps, quality: start.quality });
    // Repeat with motion enabled. Include the actual dense cloud frames
    // in the sample rather than measuring the settled orbit after arrival.
    await cdp.send('Emulation.setEmulatedMedia', { features: [] });
    await sleep(180);
    const flight = await cdp.eval(`new Promise(resolve => {
      const start = performance.now();
      document.querySelector('.diorama-explore').click();
      let first, frames = 0, clouds = 0, steps, last;
      const intervals = [];
      function measure(now) {
        const state = window.__voyageApp.getLandmarkExplorerStats();
        if (!state || !state.flight || now - start > 4500) {
          const p95 = intervals.sort((a, b) => a - b)[Math.ceil(intervals.length * 0.95) - 1];
          resolve({ fps: Math.round(frames * 1000 / (now - first)), p95, clouds, steps, quality: state?.quality, startupMs: Math.round(first - start), arrived: state && !state.flight });
          return;
        }
        if (state.opening) return requestAnimationFrame(measure);
        if (last != null) intervals.push(now - last);
        last = now;
        first ??= now;
        if (state.distance > 1.34 && state.distance < 2.35) {
          clouds++;
          steps = state.cloudSteps;
        }
        frames++;
        requestAnimationFrame(measure);
      }
      requestAnimationFrame(measure);
    })`);
    console.log('[Constrained animated flight]', flight);
    if (!(flight.arrived && flight.startupMs < 1250 && flight.fps >= 55 && flight.p95 <= 25 && flight.clouds > 0 && flight.steps === 4)) {
      throw new Error('Constrained flight missed its budget: ' + JSON.stringify(flight));
    }
    await cdp.keyTap('Escape', 'Escape');
    await waitForVoyageReturn(cdp);
    return flight;
  } finally {
    await cdp.eval('delete navigator.deviceMemory');
    await cdp.send('Emulation.setEmulatedMedia', { features: [] });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  }
}

async function auditLayout(cdp, label) {
  return cdp.eval(`(() => {
    const viewport = document.querySelector('meta[name="viewport"]').content;
    if (/user-scalable=(no|0)|maximum-scale=1(?![0-9])/i.test(viewport)) {
      throw new Error('The journal and search must allow browser zoom');
    }
    const search = document.querySelector('#voyage-hud [data-action="open-search"]');
    if (!search.getAttribute('aria-label')?.startsWith(search.textContent.trim())) {
      throw new Error('Spoken search name must start with its visible label');
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const docOverflow = document.documentElement.scrollWidth > vw + 1;

    function rectOf(sel) {
      const el = document.querySelector(sel);
      if (!el) return null;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) return null;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return null;
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
    }
    function overlaps(a, b) {
      if (!a || !b) return false;
      return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
    }

    const leftCluster = rectOf('.v-top-left');
    const centerCompass = rectOf('.v-compass-bar');
    const rightCluster = rectOf('.v-top-right');
    const orbitalStrip = rectOf('[data-role="orbital-strip"]');
    const lensLegend = rectOf('[data-role="lens-legend"]');
    const bottomDock = rectOf('.v-bottom-dock');
    const rudder = rectOf('.v-rudder-wrap.is-visible');
    const arrival = rectOf('.v-arrival-pill.is-visible');

    const collisions = [];
    if (overlaps(leftCluster, centerCompass)) collisions.push('top-left vs compass');
    if (overlaps(centerCompass, rightCluster)) collisions.push('compass vs top-right');
    if (overlaps(leftCluster, rightCluster)) collisions.push('top-left vs top-right');
    if (overlaps(rudder, bottomDock)) collisions.push('rudder vs bottom-dock');
    if (overlaps(orbitalStrip, leftCluster)) collisions.push('orbital-strip vs top-left');
    if (overlaps(orbitalStrip, centerCompass)) collisions.push('orbital-strip vs compass');
    if (overlaps(orbitalStrip, rightCluster)) collisions.push('orbital-strip vs top-right');
    if (overlaps(orbitalStrip, bottomDock)) collisions.push('orbital-strip vs bottom-dock');
    if (overlaps(lensLegend, bottomDock)) collisions.push('lens-legend vs bottom-dock');

    // Measure HUD area ratio (verify >= 85% pure open world at low altitude!)
    const hudZones = [leftCluster, centerCompass, rightCluster, orbitalStrip, lensLegend, bottomDock, rudder].filter(Boolean);
    const hudArea = hudZones.reduce((s, r) => s + r.width * r.height, 0);
    const openWorldPct = Number(((1 - hudArea / (vw * vh)) * 100).toFixed(1));

    // Check interactive HUD button touch target sizes (>= 44px)
    const smallButtons = [];
    const hudBtns = document.querySelectorAll('#voyage-hud button, #voyage-hud a');
    for (const el of hudBtns) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05 || el.hidden || el.closest('[hidden]')) continue;
      // Skip buttons inside opacity:0 pointer-events:none containers (e.g. orbital strip in low-alt mode)
      let hiddenAnc = false;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const pst = getComputedStyle(p);
        if (pst.display === 'none' || pst.visibility === 'hidden' || parseFloat(pst.opacity) < 0.05) { hiddenAnc = true; break; }
      }
      if (hiddenAnc) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (r.width < 43.5 || r.height < 43.5) {
        smallButtons.push({
          text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28),
          w: Math.round(r.width),
          h: Math.round(r.height)
        });
      }
    }

    // Check broken images
    const brokenImgs = [];
    for (const img of document.querySelectorAll('img')) {
      const st = getComputedStyle(img);
      if (st.display === 'none' || img.closest('[hidden]')) continue;
      if (!img.complete || img.naturalWidth === 0) {
        brokenImgs.push(img.getAttribute('src') || 'unknown');
      }
    }

    return { label: ${JSON.stringify(label)}, vw, vh, docOverflow, collisions, openWorldPct, smallButtons, brokenImgs };
  })()`);
}

async function main() {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/index.html not found. Run `npm run build` first.');
  }

  const chromePath = findChrome();
  const { server, port } = await startServer(distDir);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'voyage-cdp-'));
  const isHeadlessShell = chromePath.endsWith('chrome-headless-shell');

  const chromeArgs = [
    ...(isHeadlessShell ? [] : ['--headless=new']),
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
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
    const wsUrl = await waitForWs(userDataDir);
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(' '));
      }
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Exception');
    });
    cdp.on('Network.responseReceived', (p) => {
      if (p.response.status >= 400) {
        failedRequests.push(`${p.response.status} ${p.response.url}`);
      }
    });
    cdp.on('Network.loadingFailed', (p) => {
      if (!p.canceled) failedRequests.push(`FAILED ${p.errorText}`);
    });

    // -------------------------------------------------------------------------
    // 1. Desktop 1440x900 DPR 2
    // -------------------------------------------------------------------------
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });

    // Wait for __voyageApp.isReady()
    for (let i = 0; i < 60; i++) {
      const ready = await cdp.eval('Boolean(window.__voyageApp?.isReady?.())');
      if (ready) break;
      await sleep(150);
    }
    // Wait briefly for 8K Earth texture stream & initial WebGL frames
    await sleep(1200);
    await cdp.eval('window.__voyageApp.resetLogbook()');
    await sleep(300);

    const bootInfo = await cdp.eval(`({
      countries: window.__voyageApp.getCountriesCount(),
      landmarks: window.__voyageApp.getLandmarksCount(),
      state: window.__voyageApp.getState(),
      cam: window.__voyageApp.getCameraState()
    })`);
    console.log('[Boot]', JSON.stringify(bootInfo));

    // Shot 1: Welcome view over sunlit Atlantic / Strait of Gibraltar
    await cdp.screenshot('01-welcome-gibraltar');

    // Dismiss Welcome & sail real Caravel smoothly through Atlantic toward Strait of Gibraltar!
    await cdp.eval('window.__voyageApp.dismissWelcome()');
    await sleep(200);
    await cdp.eval(`window.__voyageApp.stepSimulation(55, { throttle: 1, steer: 0, climb: 0, boost: true })`);
    await cdp.keyHold('w', 'KeyW', 450);
    const shipState = await cdp.eval(`({
      state: window.__voyageApp.getState(),
      sense: {
        loc: window.__voyageApp.getSense()?.locationTitle,
        sub: window.__voyageApp.getSense()?.locationSubtitle,
        port: window.__voyageApp.getSense()?.nearbyPort?.country?.name || null
      }
    })`);
    console.log('[Ship Sailing]', JSON.stringify({ lat: shipState.state.lat.toFixed(2), lon: shipState.state.lon.toFixed(2), spdKt: Math.round(shipState.state.speedKt), sense: shipState.sense }));

    const desktopLayout = await auditLayout(cdp, 'Desktop 1440x900');
    console.log('[Layout Desktop]', JSON.stringify(desktopLayout));
    const fpsDaylight = await measureFps(cdp, 1200);
    console.log('[FPS Daylight]', fpsDaylight);
    // Keep active sailing headway right before capturing 02 so the foamy V-wake gleams cleanly!
    await cdp.eval(`window.__voyageApp.stepSimulation(28, { throttle: 1, steer: 0.08, climb: 0, boost: true })`);
    await cdp.screenshot('02-ship-sailing-gibraltar');

    // Shot 3: Drop Anchor via Enter key -> Port Arrival Journal + test REAL voice & REAL music!
    await cdp.keyTap('Enter', 'Enter');
    await sleep(900);
    const portInfo = await cdp.eval(`(() => {
      const dossierOpen = document.querySelector('#dossier-root')?.classList.contains('is-open');
      const title = document.querySelector('#dossier-root .dossier-country-name, #dossier-root h2')?.textContent?.trim() || '';
      const imgs = [...document.querySelectorAll('#dossier-root img')].map(i => ({
        alt: i.alt, ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth
      }));
      const speakBtn = document.querySelector('#dossier-root [data-action="hear-language"]');
      if (speakBtn) speakBtn.click();
      return { dossierOpen, title, imgsCount: imgs.length, brokenImgs: imgs.filter(i => !i.ok), hasSpeakBtn: Boolean(speakBtn) };
    })()`);
    await sleep(700);
    const speechStatus = await cdp.eval('window.__voyageApp.getSpeechStatus()');
    const musicTrigger = await cdp.eval(`(() => {
      const musicBtn = document.querySelector('#dossier-root [data-action="play-melody"]');
      if (musicBtn) musicBtn.click();
      return Boolean(musicBtn);
    })()`);
    await sleep(500);
    const audioStatus = await cdp.eval('window.__voyageApp.getAudioStatus()');
    console.log('[Port Journal]', JSON.stringify({ ...portInfo, speechStatus: { calls: speechStatus?.speechCalls, mode: speechStatus?.lastMode, source: speechStatus?.voiceSource, speaker: speechStatus?.speaker }, musicTrigger, audioPlaying: audioStatus?.playingMelody }));
    await cdp.screenshot('03-port-journal-spain');

    // Close port cleanly via Escape
    await cdp.keyTap('Escape', 'Escape');
    await sleep(450);

    // Shot 4: Hot-Air Balloon over Himalayas / Nepal with climb & burner glow
    await cdp.keyTap('2', 'Digit2');
    await cdp.eval(`window.__voyageApp.teleportTo(27.8, 86.2, { headingDeg: 78, craft: 'balloon' })`);
    await cdp.eval(`window.__voyageApp.stepSimulation(45, { throttle: 1, steer: 0.15, climb: 1, boost: false })`);
    await sleep(400);
    const balloonState = await cdp.eval('window.__voyageApp.getState()');
    console.log('[Balloon Himalayas]', JSON.stringify({ lat: balloonState.lat.toFixed(2), lon: balloonState.lon.toFixed(2), altKm: balloonState.altitudeKm.toFixed(2), belt: balloonState.wind?.beltName }));
    await cdp.screenshot('04-balloon-himalayas');

    // Shot 5: Explorer Seaplane banking over Mount Fuji / Japan with twin wingtip contrails
    await cdp.keyTap('3', 'Digit3');
    await cdp.eval(`window.__voyageApp.teleportTo(34.6, 137.4, { headingDeg: 58, craft: 'plane' })`);
    await cdp.eval(`window.__voyageApp.stepSimulation(38, { throttle: 1, steer: 0.55, climb: 0.2, boost: true })`);
    await sleep(350);
    const planeState = await cdp.eval('window.__voyageApp.getState()');
    console.log('[Seaplane Fuji]', JSON.stringify({ lat: planeState.lat.toFixed(2), lon: planeState.lon.toFixed(2), bankDeg: (planeState.bankAngleRad * 57.3).toFixed(1), spdKt: Math.round(planeState.speedKt) }));
    await cdp.screenshot('05-seaplane-fuji-banking');

    // Also dock in Japan so Logbook has 2 rich stamps!
    await cdp.eval(`window.__voyageApp.openPortForIso2('JP')`);
    await sleep(500);
    await cdp.eval(`window.__voyageApp.closePort()`);
    await sleep(300);

    // Shot 6: Parchment Fog-of-War + Orbital Chart View showing live painted route & unfurled trail
    await cdp.eval(`window.__voyageApp.setFogOfWar(true); window.__voyageApp.setCameraMode('orbit');`);
    await sleep(1100);
    const fpsFog = await measureFps(cdp, 1200);
    console.log('[FPS Fog-of-War Orbit]', fpsFog);
    await cdp.screenshot('06-fog-of-war-orbit');
    await cdp.eval(`window.__voyageApp.setFogOfWar(false); window.__voyageApp.setCameraMode('follow');`);
    await sleep(500);

    // Shot 7: Night Aurora & Polar Horizons Grand Voyage over Iceland / Norway
    await cdp.eval(`window.__voyageApp.startVoyage('aurora_polar')`);
    await cdp.eval(`window.__voyageApp.stepSimulation(35, { throttle: 1, steer: 0.1, climb: 0, boost: false })`);
    await sleep(900);
    const fpsNight = await measureFps(cdp, 1200);
    console.log('[FPS Night Aurora]', fpsNight);
    await cdp.screenshot('07-night-aurora-iceland');

    // Shot 8: Captain's Logbook Drawer
    await cdp.eval(`window.__voyageApp.setSunMode('daylight'); window.__voyageApp.openLogbook();`);
    await sleep(450);
    const logbookSummary = await cdp.eval('window.__voyageApp.getLogbookSummary()');
    console.log('[Logbook Summary]', JSON.stringify({
      totalKm: Math.round(logbookSummary.totalKm),
      visited: logbookSummary.visitedCount,
      rank: logbookSummary.rank?.name,
      entries: logbookSummary.journalEntries?.length
    }));
    await cdp.screenshot('08-captains-logbook');

    // Shot 9: Curated Grand Voyages Drawer
    await cdp.eval(`window.__voyageApp.openVoyages()`);
    await sleep(400);
    await cdp.screenshot('09-grand-voyages');
    await cdp.eval(`window.__voyageApp.closeDrawer(); window.__voyageApp.clearVoyage();`);
    await sleep(300);

    // -------------------------------------------------------------------------
    // 2. Multi-Form-Factor iPad & Tablet P1 Suite (ALL 9 iPad Sizes, DPR 2 Touch!)
    // -------------------------------------------------------------------------
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

    const IPAD_VIEWPORTS = [
      { name: 'iPad Mini Portrait 744x1133', w: 744, h: 1133, shot: '12a-ipad-mini-portrait' },
      { name: 'iPad Mini Landscape 1133x744', w: 1133, h: 744, shot: null },
      { name: 'iPad 10th Portrait 768x1024', w: 768, h: 1024, shot: '12-ipad-portrait-voyage' },
      { name: 'iPad Air Portrait 820x1180', w: 820, h: 1180, shot: null },
      { name: 'iPad 10th Landscape 1024x768', w: 1024, h: 768, shot: '10-ipad-landscape-voyage' },
      { name: 'iPad Air Landscape 1180x820', w: 1180, h: 820, shot: null },
      { name: 'iPad Pro 11 Portrait 834x1194', w: 834, h: 1194, shot: null },
      { name: 'iPad Pro 11 Landscape 1194x834', w: 1194, h: 834, shot: null },
      { name: 'iPad Pro 12.9 Landscape 1366x1024', w: 1366, h: 1024, shot: '10b-ipad-pro-13-landscape' }
    ];

    const ipadLayouts = [];
    for (const vp of IPAD_VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.w,
        height: vp.h,
        deviceScaleFactor: 2,
        mobile: true
      });
      await cdp.eval(`
        window.__voyageApp.teleportTo(36.0, -5.8, { headingDeg: 85, craft: 'ship' });
        window.__voyageApp.setRudderVisible(true);
        window.__voyageApp.stepSimulation(22, { throttle: 1, steer: 0.05, climb: 0, boost: true });
      `);
      await sleep(320);
      const lay = await auditLayout(cdp, vp.name);
      ipadLayouts.push(lay);
      console.log(`[Layout ${vp.name}]`, JSON.stringify(lay));
      if (vp.shot) {
        await cdp.screenshot(vp.shot);
      }
    }

    // Verify iPad Landscape Port Journal (1024x768)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 2, mobile: true });
    await sleep(250);
    await cdp.eval(`window.__voyageApp.openPortForIso2('MA')`);
    await sleep(550);
    await cdp.screenshot('11-ipad-landscape-port');
    await cdp.eval(`window.__voyageApp.closePort()`);
    await sleep(250);

    // Verify iPad Portrait Port Journal + REAL Finger-Follow Swipe-to-Expand & Dismiss + Input 16px check (768x1024)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 2, mobile: true });
    await sleep(250);
    await cdp.eval(`window.__voyageApp.openPortForIso2('IT')`);
    await sleep(550);
    await cdp.screenshot('13-ipad-portrait-port');

    // Test real pointer swipe UP on .dossier-sheet-handle to expand, then swipe DOWN to collapse
    const swipeCheck = await cdp.eval(`(async () => {
      const handle = document.querySelector('#dossier-root .dossier-sheet-handle');
      const root = document.querySelector('#dossier-root');
      if (!handle || !root) return { ok: false, reason: 'missing handle' };
      const r = handle.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const beforeExpanded = root.classList.contains('is-expanded');
      handle.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy, bubbles: true }));
      handle.dispatchEvent(new PointerEvent('pointermove', { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy - 160, bubbles: true }));
      handle.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy - 160, bubbles: true }));
      const afterUpExpanded = root.classList.contains('is-expanded');
      // Now swipe down to collapse
      const r2 = handle.getBoundingClientRect();
      const cy2 = r2.top + r2.height / 2;
      handle.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 8, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy2, bubbles: true }));
      handle.dispatchEvent(new PointerEvent('pointermove', { pointerId: 8, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy2 + 220, bubbles: true }));
      handle.dispatchEvent(new PointerEvent('pointerup', { pointerId: 8, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: cy2 + 220, bubbles: true }));
      const afterDownExpanded = root.classList.contains('is-expanded');
      return { ok: !beforeExpanded && afterUpExpanded && !afterDownExpanded, beforeExpanded, afterUpExpanded, afterDownExpanded };
    })()`);
    console.log('[iPad Portrait Swipe Sheet]', JSON.stringify(swipeCheck));
    await cdp.eval(`window.__voyageApp.closePort()`);
    await sleep(250);

    // Check Logbook 197-Nation Gazetteer input font-size >= 16px + P1-2 Portrait Drawer Swipe Parity
    const drawerChecks = await cdp.eval(`(() => {
      window.__voyageApp.openLogbook();
      const tab = document.querySelector('#voyage-drawer-root .v-drawer-tab[data-log-tab="gazetteer"]');
      if (tab) tab.click();
      // Query live drawer & grabber AFTER tab re-render!
      const drawer = document.querySelector('#voyage-drawer-root .v-drawer');
      const grab = document.querySelector('#voyage-drawer-root .v-sheet-grabber');
      const inp = document.querySelector('#voyage-drawer-root .v-search-input');
      const fs = inp ? parseFloat(getComputedStyle(inp).fontSize) : 0;

      // P1-2: Swipe UP -> expanded; Swipe UP again -> STILL expanded; Swipe DOWN -> compact (still open); Swipe DOWN again -> closed
      const swipe = (pid, dy) => {
        const r = grab.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        grab.dispatchEvent(new PointerEvent('pointerdown', { pointerId: pid, pointerType: 'touch', clientX: cx, clientY: cy, bubbles: true }));
        grab.dispatchEvent(new PointerEvent('pointermove', { pointerId: pid, pointerType: 'touch', clientX: cx, clientY: cy + dy, bubbles: true }));
        grab.dispatchEvent(new PointerEvent('pointerup', { pointerId: pid, pointerType: 'touch', clientX: cx, clientY: cy + dy, bubbles: true }));
      };
      swipe(21, -85);
      const exp1 = drawer.classList.contains('is-sheet-expanded');
      swipe(22, -85);
      const exp2 = drawer.classList.contains('is-sheet-expanded');
      swipe(23, 95);
      const afterDown1Exp = drawer.classList.contains('is-sheet-expanded');
      const afterDown1Open = Boolean(document.querySelector('#voyage-drawer-root .v-drawer-backdrop.is-open'));
      swipe(24, 120);
      const afterDown2Open = Boolean(document.querySelector('#voyage-drawer-root .v-drawer-backdrop.is-open'));
      window.__voyageApp.closeDrawer();
      return {
        inputOk: fs >= 16,
        fontSizePx: fs,
        p12Ok: exp1 && exp2 && !afterDown1Exp && afterDown1Open && !afterDown2Open,
        exp1, exp2, afterDown1Exp, afterDown1Open, afterDown2Open
      };
    })()`);
    console.log('[iPad Gazetteer 16px & P1-2 Swipe]', JSON.stringify(drawerChecks));
    await sleep(300);

    // P1-1: Real touch tap Ship -> Balloon on iPad Portrait must land on 'balloon' (never 'plane')!
    await cdp.eval(`window.__voyageApp.setCraft('ship')`);
    await sleep(150);
    await expandCraftPicker(cdp);
    const balloonRect = await cdp.eval(`(() => {
      const b = document.querySelector('#voyage-hud [data-craft="balloon"]');
      const r = b.getBoundingClientRect();
      return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
    })()`);
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: balloonRect.x, y: balloonRect.y, id: 1 }]
    });
    await sleep(40);
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: []
    });
    await sleep(250);
    const p11Craft = await cdp.eval(`window.__voyageApp.getState().craft`);
    const p11Ok = p11Craft === 'balloon';
    console.log('[P1-1 Touch Ship->Balloon]', JSON.stringify({ p11Ok, craft: p11Craft }));

    // P1-3: CSSOM audit verifying 0 bare :hover rules across ALL stylesheets (atlas.css + voyage.css)!
    const p13HoverCheck = await cdp.eval(`(() => {
      const bare = [];
      const walk = (rules, inHoverMedia) => {
        for (const r of rules) {
          if (r.type === CSSRule.MEDIA_RULE) {
            const cond = r.conditionText || r.media?.mediaText || '';
            walk(r.cssRules, inHoverMedia || cond.includes('hover: hover'));
          } else if (r.type === CSSRule.STYLE_RULE) {
            if (!inHoverMedia && r.selectorText && r.selectorText.includes(':hover')) {
              bare.push(r.selectorText);
            }
          }
        }
      };
      for (const sheet of document.styleSheets) {
        try { walk(sheet.cssRules, false); } catch {}
      }
      return { ok: bare.length === 0, bareCount: bare.length, sample: bare.slice(0, 5) };
    })()`);
    console.log('[P1-3 Bare Hover Audit]', JSON.stringify(p13HoverCheck));

    // P1-4 & P2-D: Ship Amapá Brazil coastline test — calm coastal stop on W-only (0 kt, no rogue U-turn), instant escape when steering toward open sea!
    const p14SnagCheck = await cdp.eval(`(() => {
      window.__voyageApp.teleportTo(3.0, -49.6, { headingDeg: 231, craft: 'ship' });
      const coast = window.__voyageApp.stepSimulation(150, { throttle: 1, steer: 0, climb: 0, boost: false });
      const calmAtCoast = Math.round(coast.state.speedKt) === 0;
      const p1 = { lat: coast.state.lat, lon: coast.state.lon };
      // Turn right ~180° toward open Atlantic (NE ~53°), then sail straight into open sea
      window.__voyageApp.stepSimulation(165, { throttle: 0.3, steer: 1, climb: 0, boost: false });
      const escape = window.__voyageApp.stepSimulation(60, { throttle: 1, steer: 0, climb: 0, boost: false });
      const movedDeg = Math.hypot(escape.state.lat - p1.lat, escape.state.lon - p1.lon);
      return { ok: calmAtCoast && movedDeg > 0.65, calmAtCoast, coastKt: Math.round(coast.state.speedKt), movedDeg: Number(movedDeg.toFixed(3)), escapeKt: Math.round(escape.state.speedKt) };
    })()`);
    console.log('[P1-4/P2-D Amapa Calm Stop + Turn-Out]', JSON.stringify(p14SnagCheck));

    // P1-NEW: Gazetteer unvisited Preview MUST NOT stamp or claim false arrival!
    const p1NewCheck = await cdp.eval(`(() => {
      window.__voyageApp.teleportTo(36.4, -9.8, { headingDeg: 108, craft: 'ship' });
      const beforeCount = window.__voyageApp.getLogbookSummary().visitedCount;
      window.__voyageApp.openLogbook();
      const tab = document.querySelector('#voyage-drawer-root .v-drawer-tab[data-log-tab="gazetteer"]');
      if (tab) tab.click();
      const inp = document.querySelector('#voyage-drawer-root .v-search-input');
      if (inp) {
        inp.value = 'Mongolia';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const btn = document.querySelector('#voyage-drawer-root [data-port-iso="MN"]');
      const btnText = btn?.textContent?.trim() || '';
      if (btn) btn.click();
      const afterCount = window.__voyageApp.getLogbookSummary().visitedCount;
      const bannerText = document.querySelector('#voyage-hud [data-role="port-banner-text"]')?.textContent?.trim() || '';
      window.__voyageApp.closePort();
      return {
        ok: beforeCount === afterCount && /Preview/i.test(btnText) && /Preview/i.test(bannerText) && !/Arrived via/i.test(bannerText),
        beforeCount, afterCount, btnText, bannerText
      };
    })()`);
    console.log('[P1-NEW Gazetteer Preview Honesty]', JSON.stringify(p1NewCheck));

    // P2-B: fastChartToCountry('KE') puts Ship in Kenyan waters where docking opens Kenya (NOT Somalia)!
    const p2bKenyaCheck = await cdp.eval(`(() => {
      window.__voyageApp.setCraft('ship');
      window.__voyageApp.fastChartToCountry('KE');
      const sense = window.__voyageApp.getSense();
      const portIso = sense?.nearbyPort?.iso2 || sense?.dockableCountry?.iso2 || null;
      return { ok: portIso === 'KE', portIso, loc: sense?.locationTitle, sub: sense?.locationSubtitle };
    })()`);
    console.log('[P2-B Kenya Own-Coast Chart]', JSON.stringify(p2bKenyaCheck));

    // P2-1: iPad Pro 12.9" (1366x1024 DPR 2) Night Polar & Fog Orbit FPS check!
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 1024, deviceScaleFactor: 2, mobile: true });
    await cdp.eval(`window.__voyageApp.setSunMode('night'); window.__voyageApp.teleportTo(65.5, -18.5, { headingDeg: 75, craft: 'plane' });`);
    await sleep(900);
    const fpsIpadProNight = await measureFps(cdp, 1200);
    await cdp.eval(`window.__voyageApp.setSunMode('daylight'); window.__voyageApp.setFogOfWar(true); window.__voyageApp.setCameraMode('orbit');`);
    await sleep(1100);
    const fpsIpadProFog = await measureFps(cdp, 1200);
    await cdp.eval(`window.__voyageApp.setFogOfWar(false); window.__voyageApp.setCraft('ship');`);
    console.log('[P2-1 iPad Pro 12.9 FPS]', JSON.stringify({ night: fpsIpadProNight, fogOrbit: fpsIpadProFog }));

    // -------------------------------------------------------------------------
    // 3b. Unified 4th Vantage — 🛰️ Satellite ("Uber View") Checks (Desktop + iPad Mini Portrait)
    // -------------------------------------------------------------------------
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    await cdp.eval(`window.__voyageApp.setSunMode('daylight'); window.__voyageApp.setCraft('satellite');`);
    await sleep(600);
    await cdp.screenshot('14-desktop-satellite-uber-view');
    const satDesktopLayout = await auditLayout(cdp, 'Desktop 1440x900 Satellite');
    console.log('[Layout Desktop Satellite]', JSON.stringify(satDesktopLayout));

    // Test Data Lenses + Orbital Scan + 3D Diorama + Descend Here + Compare + Quest!
    await cdp.eval(`window.__voyageApp.setLens('political');`);
    await sleep(350);
    await cdp.screenshot('15-desktop-satellite-political-lens');
    const satFeatures = await cdp.eval(`(async () => {
      const lensNow = window.__voyageApp.getLens();
      const legEl = document.querySelector('[data-role="lens-legend"]');
      const legendVis = Boolean(legEl && !legEl.hidden && getComputedStyle(legEl).display !== 'none' && parseFloat(getComputedStyle(legEl).opacity) > 0.5);
      window.__voyageApp.setLens('satellite');
      const before = window.__voyageApp.getLogbookSummary();
      window.__voyageApp.openOrbitalScan('JP');
      await new Promise(r => setTimeout(r, 700));
      const bannerTxt = document.querySelector('[data-role="port-banner-text"]')?.textContent?.trim() || '';
      const ship = document.querySelector('.v-craft-btn[data-craft="ship"]');
      const hasDescendBtn = !!ship?.offsetWidth && !ship.disabled && ship.getAttribute('aria-label')?.includes('Japan');
      const afterScan = window.__voyageApp.getLogbookSummary();
      const landmarks3d = window.__voyageApp.getActiveLandmarkModels?.()?.length || 0;
      const jpBroken = [...document.querySelectorAll('#dossier-root img')].filter(i => !i.complete || i.naturalWidth === 0).length;

      // Use the same dock as the voyage, launching at the selected country.
      ship.click();
      await new Promise(r => setTimeout(r, 400));
      const descendedCraft = window.__voyageApp.getState().craft;
      const descendedLoc = window.__voyageApp.getSense()?.nearbyPort?.iso2 || window.__voyageApp.getSense()?.currentCountry?.iso2 || null;

      // Test Compare Two Nations (auto-ascends to Satellite!)
      window.__voyageApp.openCompare('JP', 'FR');
      await new Promise(r => setTimeout(r, 450));
      const compareOpen = Boolean(window.__voyageApp.getCompareState?.()?.open);
      const compareCraft = window.__voyageApp.getState().craft;
      window.__voyageApp.closeCompare();

      // Test Quest (Mystery Country)
      window.__voyageApp.startChallenge('mystery');
      await new Promise(r => setTimeout(r, 400));
      const questActive = document.body.classList.contains('quest-active');
      const exitBtn = document.querySelector('#quest-banner-root [data-pq-banner="stop-quest"], #quest-banner-root [data-pq-banner="exp-exit"]');
      if (exitBtn) exitBtn.click();
      await new Promise(r => setTimeout(r, 300));
      const questExited = !document.body.classList.contains('quest-active');

      return {
        ok: lensNow === 'political' && legendVis && /Orbital Scan/i.test(bannerTxt) && hasDescendBtn && afterScan.visitedCount === before.visitedCount && afterScan.orbitalScanCount >= 1 && jpBroken === 0 && descendedCraft !== 'satellite' && descendedLoc === 'JP' && compareOpen && compareCraft === 'satellite' && questActive && questExited,
        lensNow, legendVis, bannerTxt, hasDescendBtn,
        visitedUnchanged: afterScan.visitedCount === before.visitedCount,
        orbitalScanCount: afterScan.orbitalScanCount,
        landmarks3d, jpBroken, descendedCraft, descendedLoc, compareOpen, compareCraft, questActive, questExited
      };
    })()`);
    console.log('[Unified Satellite Uber-View]', JSON.stringify(satFeatures));

    // iPad Mini Portrait (744x1133) Satellite layout audit!
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 744, height: 1133, deviceScaleFactor: 2, mobile: true });
    await cdp.eval(`window.__voyageApp.setCraft('satellite');`);
    await sleep(500);
    await cdp.screenshot('16-ipad-mini-portrait-satellite');
    const satMiniLayout = await auditLayout(cdp, 'iPad Mini Portrait 744x1133 Satellite');
    console.log('[Layout iPad Mini Satellite]', JSON.stringify(satMiniLayout));
    await cdp.eval("window.__voyageApp.openOrbitalScan('FR'); true");
    await sleep(650);
    const explorerTouch = await checkLandmarkExplorer(cdp, true);
    await checkJournalPicker(cdp);
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(300);
    const explorerDesktop = await checkLandmarkExplorer(cdp, false);
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    const flight = await checkConstrainedExplorer(cdp);
    await checkAtlasPlaces(cdp);
    await cdp.keyTap('Escape', 'Escape');
    await cdp.eval(`window.__voyageApp.setCraft('ship');`);
    await sleep(300);

    await checkCityTours(cdp, waitForVoyageReturn);
    await checkSceneZoom(cdp, waitForVoyageReturn);
    await checkNewYorkSurvey(cdp);
    await waitForVoyageReturn(cdp);

    // -------------------------------------------------------------------------
    // 4. Service Worker Full Planetary Offline Precache + P1-5 Reload Persistence + P2-6 Offline Unvisited Country
    // -------------------------------------------------------------------------
    const swCheck = await cdp.eval(`(async () => {
      if (!('serviceWorker' in navigator)) return { supported: false };
      const reg = await navigator.serviceWorker.ready;
      const keys = await caches.keys();
      const cache = keys.length ? await caches.open(keys[0]) : null;
      const cachedUrls = cache ? (await cache.keys()).map(r => new URL(r.url).pathname) : [];
      return {
        supported: true,
        active: Boolean(reg?.active),
        cacheName: keys[0] || null,
        hasVoyageHtml: cachedUrls.some(u => u.endsWith('/voyage.html')),
        hasVoyageBundle: cachedUrls.some(u => u.endsWith('/voyage.bundle.js')),
        hasVoyageCss: cachedUrls.some(u => u.endsWith('/voyage.css')),
        hasJpPhoto: cachedUrls.some(u => u.endsWith('/assets/photos/jp.jpg')),
        hasJpAdmin1: cachedUrls.some(u => u.endsWith('/data/admin1/JP.json')),
        hasJpVoice: cachedUrls.some(u => u.endsWith('/assets/audio/greetings/greet_jp.m4a')),
        chartTiles: cachedUrls.filter(u => u.includes('/assets/textures/chart/')).length,
        reliefTiles: cachedUrls.filter(u => u.includes('/assets/textures/relief/')).length,
        totalCached: cachedUrls.length
      };
    })()`);
    console.log('[PWA Offline Check]', JSON.stringify(swCheck));
    if (swCheck.reliefTiles !== 128 || swCheck.chartTiles !== 128) throw new Error('Incomplete offline Earth imagery');

    // P1-5 & P2-6: Save position at (4.4, -32.0), go OFFLINE, reload voyage.html, verify saved position restored AND open unvisited Brazil/Peru offline with 0 503s!
    await cdp.eval(`window.__voyageApp.teleportTo(4.4, -32.0, { headingDeg: 145, craft: 'ship' })`);
    await sleep(250);
    await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    await cdp.send('Page.reload', { ignoreCache: false });
    for (let i = 0; i < 60; i++) {
      const ready = await cdp.eval('Boolean(window.__voyageApp?.isReady?.())');
      if (ready) break;
      await sleep(150);
    }
    await sleep(600);
    const p15ReloadCheck = await cdp.eval(`(() => {
      const st = window.__voyageApp.getState();
      const ok = Math.abs(st.lat - 4.4) < 0.25 && Math.abs(st.lon - (-32.0)) < 0.25 && st.craft === 'ship';
      return { ok, lat: Number(st.lat.toFixed(2)), lon: Number(st.lon.toFixed(2)), craft: st.craft };
    })()`);
    console.log('[P1-5 Offline Reload Position Restore]', JSON.stringify(p15ReloadCheck));

    const p26OfflineCountry = await cdp.eval(`(async () => {
      window.__voyageApp.openPortForIso2('PE');
      await new Promise(r => setTimeout(r, 700));
      const speakBtn = document.querySelector('#dossier-root [data-action="hear-language"]');
      if (speakBtn) speakBtn.click();
      await new Promise(r => setTimeout(r, 600));
      const speech = window.__voyageApp.getSpeechStatus();
      const imgs = [...document.querySelectorAll('#dossier-root img')];
      const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).length;
      window.__voyageApp.closePort();
      return {
        ok: broken === 0 && speech?.lastMode === 'recorded-voice',
        brokenImgs: broken,
        speechMode: speech?.lastMode,
        voiceSource: speech?.voiceSource
      };
    })()`);
    console.log('[P2-6 Offline Unvisited Country PE]', JSON.stringify(p26OfflineCountry));
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

    // Summary & strict assertions
    const allLayouts = [desktopLayout, satDesktopLayout, satMiniLayout, ...ipadLayouts];
    const totalCollisions = allLayouts.reduce((s, l) => s + l.collisions.length, 0);
    const totalSmallBtns = allLayouts.reduce((s, l) => s + l.smallButtons.length, 0);
    const totalBrokenImgs = allLayouts.reduce((s, l) => s + l.brokenImgs.length, 0);
    const anyOverflow = allLayouts.some((l) => l.docOverflow);

    console.log('\n================================================');
    console.log('WORLD VOYAGE ODYSSEY — CDP VERIFICATION SUMMARY');
    console.log('================================================');
    console.log(`  Viewports tested : ${allLayouts.length} (Desktop + all 9 iPad form factors)`);
    console.log(`  Console errors   : ${consoleErrors.length}`);
    console.log(`  Page errors      : ${pageErrors.length}`);
    console.log(`  Failed requests  : ${failedRequests.length}`);
    console.log(`  HUD collisions   : ${totalCollisions}`);
    console.log(`  Small buttons    : ${totalSmallBtns}`);
    console.log(`  Broken images    : ${totalBrokenImgs}`);
    console.log(`  Doc overflow     : ${anyOverflow}`);
    console.log(`  P1-1 Touch Craft : ${p11Ok} (${p11Craft})`);
    console.log(`  P1-2 Sheet Swipe : ${drawerChecks.p12Ok} | Port Swipe: ${swipeCheck.ok}`);
    console.log(`  P1-3 Bare Hover  : ${p13HoverCheck.bareCount} (${p13HoverCheck.ok})`);
    console.log(`  P1-4/P2-D Coast  : ${p14SnagCheck.ok} (coast ${p14SnagCheck.coastKt}kt -> escape ${p14SnagCheck.movedDeg}°)`);
    console.log(`  P1-NEW Preview   : ${p1NewCheck.ok} (${p1NewCheck.btnText})`);
    console.log(`  P2-B Kenya Coast : ${p2bKenyaCheck.ok} (${p2bKenyaCheck.portIso})`);
    console.log(`  P1-5 Pos Restore : ${p15ReloadCheck.ok} (${p15ReloadCheck.lat}, ${p15ReloadCheck.lon})`);
    console.log(`  P2-6 Offline PE  : ${p26OfflineCountry.ok} (${p26OfflineCountry.speechMode})`);
    console.log(`  16px input OK    : ${drawerChecks.inputOk} (${drawerChecks.fontSizePx}px)`);
    console.log(`  Explorer desktop : ${explorerDesktop.fps} FPS, p95 ${explorerDesktop.p95} ms`);
    console.log(`  Explorer touch   : ${explorerTouch.fps} FPS, p95 ${explorerTouch.p95} ms`);
    console.log(`  Explorer flight  : ${flight.fps} FPS, p95 ${flight.p95.toFixed(1)} ms (4x CPU, 2 GB emulated)`);
    console.log(`  Desktop FPS      : ${fpsDaylight} / ${fpsFog} / ${fpsNight}`);
    console.log(`  iPad Pro 13 FPS  : Night ${fpsIpadProNight} / Fog ${fpsIpadProFog}`);
    console.log(`  Satellite Uber   : ${satFeatures.ok} (3D landmarks=${satFeatures.landmarks3d}, descend=${satFeatures.descendedCraft}/${satFeatures.descendedLoc})`);
    console.log(`  PWA Cached URLs  : ${swCheck.totalCached}`);
    console.log(`  Screenshots dir  : ${shotDir}`);

    if (consoleErrors.length) console.log('  [Console Errors]', consoleErrors);
    if (pageErrors.length) console.log('  [Page Errors]', pageErrors);
    if (failedRequests.length) console.log('  [Failed Requests]', failedRequests);

    cdp.close();

    if (
      consoleErrors.length ||
      pageErrors.length ||
      failedRequests.length ||
      totalCollisions ||
      totalSmallBtns ||
      anyOverflow ||
      totalBrokenImgs ||
      !swipeCheck.ok ||
      !drawerChecks.inputOk ||
      !drawerChecks.p12Ok ||
      !p11Ok ||
      !p13HoverCheck.ok ||
      !p14SnagCheck.ok ||
      !p1NewCheck.ok ||
      !p2bKenyaCheck.ok ||
      !p15ReloadCheck.ok ||
      !p26OfflineCountry.ok ||
      !satFeatures.ok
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
  console.error('[cdp-voyage-verify] FATAL:', err);
  process.exit(1);
});

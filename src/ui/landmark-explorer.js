import * as THREE from 'three';
import { LandmarkWorld } from '../globe/landmark-world.js';

const paths = {
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.3 5.7L22 22',
  close: 'M5 5l14 14M5 19 19 5',
  light: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  reset: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  orbit: 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 13c-3-8 18-8 19-1 .5 5-8 7-14 5m3-3-4 3 4 3',
  pan: 'M12 2v20M2 12h20M9 5l3-3 3 3M5 9l-3 3 3 3M9 19l3 3 3-3m4-10 3 3-3 3',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  next: 'm9 5 7 7-7 7', prev: 'm15 5-7 7 7 7',
  in: 'M4 12h16M12 4v16', out: 'M4 12h16',
  play: 'M6 4v16l14-8Z', pause: 'M8 5v14m8-14v14',
  surprise: 'M11 4c.7 5.4 2.6 7.3 8 8-5.4.7-7.3 2.6-8 8-.7-5.4-2.6-7.3-8-8 5.4-.7 7.3-2.6 8-8ZM19 2v5m-2.5-2.5h5',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.3'
};

function icon(name) {
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

function button(id, label, text = '') {
  return `<button type="button" data-lx="${id}" title="${label}" aria-label="${label}">${icon(id)}${text ? '<span>' + text + '</span>' : ''}</button>`;
}

function markup() {
  return `
    <div class="lx-stage" tabindex="0" role="application" aria-label="3D landmark. Drag to orbit, Shift drag to pan. Use plus and minus to zoom, arrows to rotate, Home to reset."></div>
    <span class="lx-marker" hidden></span>
    <div class="lx-top">
      ${button('search', 'Find a landmark', 'Find a landmark')}
      ${button('surprise', 'Surprise me')}
      ${button('light', 'Night view')}
      ${button('close', 'Return to journal')}
    </div>
    <aside class="lx-search" hidden>
      <input type="search" placeholder="Landmark or country" aria-label="Landmark or country" autocomplete="off">
      <div class="lx-results"></div>
    </aside>
    <div class="lx-right">
      <button type="button" data-lx="north" title="Face north" aria-label="Face north">
        <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="20" stroke="#ffffff6b" stroke-dasharray="1 3.19" fill="none"/>
        <path d="M22 5 29 22 22 19 15 22Z" fill="#ff8169"/><path d="M22 39 29 22 22 25 15 22Z" fill="white"/></svg>
      </button>
      ${button('reset', 'Return to landmark')}
      <div class="lx-group">${button('in', 'Zoom in')}${button('out', 'Zoom out')}</div>
    </div>
    <div class="lx-foot">
      <div class="lx-place" aria-live="polite">
        <div class="lx-kicker"></div>
        <h2 id="lx-name"></h2>
        <p class="lx-line"></p>
        <div class="lx-details" hidden></div>
        <div class="lx-pager">
          ${button('prev', 'Previous landmark')}<span></span>${button('next', 'Next landmark')}
          ${button('info', 'About this place')}
        </div>
      </div>
      <div class="lx-nav">
        <div class="lx-group">
          ${button('orbit', 'Orbit and tilt', 'Orbit')}${button('pan', 'Pan the view', 'Pan')}
          ${button('play', 'Start scenic orbit')}${button('globe', 'View Earth', 'Earth')}
        </div>
        <small class="lx-hint"></small>
      </div>
    </div>
    <span class="lx-credit">Illustrated 3D · NASA Earth</span>`;
}

function searchKey(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

function coordinates(lm) {
  return `${Math.abs(lm.lat).toFixed(2)}°${lm.lat < 0 ? 'S' : 'N'}  ${Math.abs(lm.lon).toFixed(2)}°${lm.lon < 0 ? 'W' : 'E'}`;
}

export function openLandmarkExplorer(globe, countries, country, index, night, onExit) {
  const sites = countries.flatMap(c => (c.landmarks || []).map((landmark, i) => ({
    country: c, landmark, i, key: searchKey(landmark.name + ' ' + c.name)
  })));
  const start = sites.findIndex(site => site.country.iso2 === country.iso2 && site.i === index);
  if (start < 0) { onExit(); return null; }
  const world = new LandmarkWorld(globe, sites, Boolean(night));
  const dialog = document.createElement('dialog');
  dialog.className = 'landmark-explorer';
  dialog.setAttribute('aria-labelledby', 'lx-name');
  dialog.innerHTML = markup();
  const find = selector => dialog.querySelector(selector);
  const control = id => find(`[data-lx="${id}"]`);
  const marker = find('.lx-marker');
  const stage = find('.lx-stage'), panel = find('.lx-search'), input = find('input');
  const details = find('.lx-details'), compass = find('[data-lx="north"] svg');
  const canvas = globe.renderer.domElement;
  const origin = canvas.parentElement;
  const before = canvas.nextSibling;
  const shadows = globe.renderer.shadowMap;
  const previousShadow = { enabled: shadows.enabled, type: shadows.type };
  const prior = document.activeElement;
  const fingers = new Map();
  let mode = 'orbit', closed = false, lastState = '', lastTap;
  const resize = () => world.resize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight));
  const observer = new ResizeObserver(resize);

  function close() {
    if (closed) return;
    closed = true;
    observer.disconnect();
    globe.setLandmarkPresentation(null);
    Object.assign(shadows, previousShadow);
    origin.insertBefore(canvas, before);
    world.dispose();
    dialog.close();
    dialog.remove();
    prior?.focus?.({ preventScroll: true });
    onExit();
  }

  function showSite(id, initial = false) {
    panel.hidden = details.hidden = true;
    control('info').setAttribute('aria-expanded', 'false');
    control('search').setAttribute('aria-expanded', 'false');
    mode = 'orbit';
    world.select(id, initial);
    const site = sites[id];
    const { landmark, country: place } = site;
    find('.lx-kicker').textContent = place.name + '   /   ' + coordinates(landmark);
    find('h2').textContent = landmark.name;
    find('.lx-line').textContent = landmark.tagline || '';
    find('.lx-pager span').textContent = (site.i + 1) + ' / ' + place.landmarks.length;
    details.textContent = landmark.detail || landmark.tagline || landmark.name;
    stage.focus({ preventScroll: true });
  }

  function results() {
    const query = searchKey(input.value.trim());
    const list = find('.lx-results');
    list.replaceChildren();
    sites.forEach((site, i) => {
      if (query ? !site.key.includes(query) : site.country !== sites[world.index].country) return;
      const row = document.createElement('button');
      row.type = 'button';
      row.dataset.site = i;
      row.textContent = site.landmark.name;
      const caption = document.createElement('small');
      caption.textContent = site.country.name;
      row.append(caption);
      list.append(row);
    });
    if (!list.children.length) list.textContent = 'No matching landmarks';
    list.scrollTop = 0;
  }

  function toggleSearch() {
    panel.hidden = !panel.hidden;
    control('search').setAttribute('aria-expanded', String(!panel.hidden));
    if (panel.hidden) stage.focus({ preventScroll: true });
    else {
      input.value = '';
      results();
      input.focus();
    }
  }

  function zoom(factor, x, y) {
    const next = world.zoomBy(factor, x, y);
    if (next != null) showSite(next);
  }

  function action(id) {
    const site = sites[world.index], count = site.country.landmarks.length;
    switch (id) {
      case 'close': return close();
      case 'search': return toggleSearch();
      case 'info':
        details.hidden = !details.hidden;
        control('info').setAttribute('aria-expanded', String(!details.hidden));
        return;
      case 'prev': case 'next':
        return showSite(world.index - site.i + (site.i + (id === 'next' ? 1 : -1) + count) % count);
      case 'surprise': return showSite((world.index + 1 + Math.floor(Math.random() * (sites.length - 1))) % sites.length);
      case 'light': world.setLight(!world.night); break;
      case 'north':
        world.spin = false;
        world.yaw = 0;
        world.free = false;
        break;
      case 'in': zoom(0.68); break;
      case 'out': zoom(1 / 0.68); break;
      case 'globe':
        world.stopFlight();
        if (world.orbital) world.reset();
        else { world.zoom = world.far; world.spin = false; }
        break;
      case 'reset': world.reset(); mode = 'orbit'; break;
      case 'play': world.spin = !world.spin; break;
      case 'orbit': case 'pan': mode = id; world.spin = false; break;
    }
  }

  function setButton(id, glyph, label, caption = '') {
    const el = control(id);
    el.title = label;
    el.setAttribute('aria-label', label);
    el.innerHTML = icon(glyph) + (caption ? '<span>' + caption + '</span>' : '');
  }

  function draw(renderer, dt) {
    world.draw(renderer, dt);
    const orbital = world.orbital && !world.flight;
    if (!orbital) marker.hidden = true;
    compass.style.transform = `rotate(${orbital ? 0 : world.yaw}rad)`;
    const state = [orbital, world.spin, world.night, mode].join();
    if (state === lastState) return;
    lastState = state;
    dialog.classList.toggle('lx-orbital', orbital);
    dialog.classList.toggle('lx-panning', mode === 'pan');
    for (const id of ['orbit', 'pan']) control(id).setAttribute('aria-pressed', String(mode === id));
    setButton('light', world.night ? 'sun' : 'light', world.night ? 'Day view' : 'Night view');
    setButton('play', world.spin ? 'pause' : 'play', world.spin ? 'Pause scenic orbit' : 'Start scenic orbit');
    setButton('globe', orbital ? 'reset' : 'globe', orbital ? 'Return to landmark' : 'View Earth', orbital ? 'Landmark' : 'Earth');
    find('.lx-hint').textContent = orbital ? 'Drag Earth · Pick a dot to fly in' :
      matchMedia('(pointer: coarse)').matches ? 'Pinch to zoom · Two fingers to pan' : 'Scroll to zoom · Shift + drag to pan';
  }

  dialog.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (btn?.dataset.site != null) showSite(Number(btn.dataset.site));
    else if (btn?.dataset.lx) action(btn.dataset.lx);
  });
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  input.addEventListener('input', results);
  dialog.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      if (!panel.hidden) toggleSearch();
      else close();
      return;
    }
    if (e.target === input) {
      if (e.key === 'Enter') find('.lx-results button')?.click();
      return;
    }
    const keys = { '+': 'in', '=': 'in', '-': 'out', Home: 'reset', '/': 'search', g: 'globe' };
    const arrows = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] };
    if (keys[e.key]) action(keys[e.key]);
    else if (arrows[e.key]) {
      if (mode === 'pan' || e.shiftKey) world.pan(...arrows[e.key]);
      else world.orbit(...arrows[e.key]);
    } else return;
    e.preventDefault();
  });
  dialog.addEventListener('keyup', e => e.stopPropagation());
  stage.addEventListener('contextmenu', e => e.preventDefault());
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    marker.hidden = true;
    const pixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? world.height : 1);
    zoom(Math.exp(THREE.MathUtils.clamp(pixels * (e.ctrlKey ? 0.012 : 0.0019), -0.6, 0.6)), e.clientX, e.clientY);
  }, { passive: false });

  stage.addEventListener('pointerdown', e => {
    if (!panel.hidden) { toggleSearch(); return; }
    marker.hidden = true;
    stage.setPointerCapture(e.pointerId);
    world.spin = false;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: 0, pan: e.button !== 0 || e.shiftKey });
    if (fingers.size > 1) for (const finger of fingers.values()) finger.moved = Infinity;
  });
  stage.addEventListener('pointermove', e => {
    const finger = fingers.get(e.pointerId);
    if (!finger) {
      if (world.orbital && !world.flight && e.pointerType === 'mouse') {
        const i = world.pick(e.clientX, e.clientY);
        marker.hidden = i < 0;
        if (i >= 0) {
          marker.textContent = sites[i].landmark.name;
          marker.style.left = Math.max(8, Math.min(world.width - marker.offsetWidth - 8, e.clientX + 14)) + 'px';
          marker.style.top = Math.max(8, e.clientY - marker.offsetHeight - 9) + 'px';
        }
      }
      return;
    }
    const dx = e.clientX - finger.x, dy = e.clientY - finger.y;
    finger.moved += Math.hypot(dx, dy);
    if (fingers.size === 2) {
      const other = [...fingers.values()].find(p => p !== finger);
      const oldSpan = Math.hypot(finger.x - other.x, finger.y - other.y);
      const span = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      if (span > 8 && oldSpan > 8) {
        world.pan(dx / 2, dy / 2);
        zoom(oldSpan / span, (e.clientX + other.x) / 2, (e.clientY + other.y) / 2);
      }
    } else if (fingers.size === 1 && finger.moved > 3) {
      if (mode === 'pan' || finger.pan || e.shiftKey) world.pan(dx, dy);
      else world.orbit(dx, dy);
    }
    finger.x = e.clientX;
    finger.y = e.clientY;
  });

  stage.addEventListener('pointerleave', () => { marker.hidden = true; });
  stage.addEventListener('pointerup', e => {
    const finger = fingers.get(e.pointerId);
    fingers.delete(e.pointerId);
    if (!finger || finger.moved > 6 || e.button !== 0) return;
    const { clientX: x, clientY: y, timeStamp: t } = e;
    if (world.orbital) {
      const next = world.pick(x, y);
      if (next >= 0) showSite(next);
    } else if (lastTap && t - lastTap.t < 320 && Math.hypot(x - lastTap.x, y - lastTap.y) < 25) {
      zoom(0.46, x, y);
      lastTap = null;
    } else lastTap = { x, y, t };
  });
  for (const event of ['pointercancel', 'lostpointercapture']) {
    stage.addEventListener(event, e => fingers.delete(e.pointerId));
  }

  try {
    document.body.append(dialog);
    dialog.prepend(canvas);
    dialog.showModal();
    resize();
    observer.observe(stage);
    showSite(start, true);
    shadows.enabled = true;
    shadows.type = THREE.PCFSoftShadowMap;
    globe.setLandmarkPresentation(draw);
  } catch (error) {
    close();
    throw error;
  }
  return {
    close,
    getStats: () => ({
      modelId: world.model.modelId,
      country: sites[world.index].country.iso2,
      total: sites.length,
      distance: world.distance,
      yaw: world.yaw,
      pitch: world.pitch,
      target: world.target.toArray(),
      orbital: world.orbital,
      night: world.night
    })
  };
}

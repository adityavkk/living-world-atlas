import * as THREE from 'three';
import { mapType } from './landmark-map-type.js';
import { globeClusters } from './landmark-clusters.js';
import { regionLabels } from './landmark-region-labels.js';
import { LandmarkWorld } from '../globe/landmark-world.js';

const paths = {
  restore: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M9 12h6',
  nearby: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20ZM17 6l-3 8-8 4 4-9Z',
  tools: 'M3 8h8m4 0h6M3 16h3m4 0h11M15 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 16a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.3 5.7L22 22',
  close: 'M5 5l14 14M5 19 19 5',
  light: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  viewpoint: 'M3 6h4l2-3h6l2 3h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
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
    ${button('restore', 'Show controls (H)')}
    <div class="lx-map-type" hidden aria-hidden="true"></div>
    <div class="lx-counts" hidden aria-hidden="true"></div>
    <div class="lx-regions" hidden></div>
    <span class="lx-marker" hidden></span>
    <div class="lx-limit" role="status" hidden>Choose a dot to explore its landscape</div>
    <div class="lx-top">
      ${button('search', 'Find a landmark', 'Find a landmark')}
      ${button('nearby', 'Landmarks nearby', 'Nearby')}
      ${button('surprise', 'Surprise me')}
      ${button('light', 'Night view')}
      ${button('close', 'Return to journal')}
    </div>
    <span class="lx-announcement" role="status" aria-live="polite" aria-atomic="true"></span>
    <aside class="lx-search" hidden>
      <div class="lx-list-title"></div>
      <input type="search" placeholder="Landmark or country" aria-label="Landmark or country" autocomplete="off">
      <div class="lx-results" aria-label="Landmarks"></div>
    </aside>
    <div class="lx-right">
      ${button('tools', 'Zoom and compass controls')}
      <button type="button" data-lx="north" title="Face north" aria-label="Face north">
        <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="20" stroke="#ffffff6b" stroke-dasharray="1 3.19" fill="none"/>
        <path d="M22 5 29 22 22 19 15 22Z" fill="#ff8169"/><path d="M22 39 29 22 22 25 15 22Z" fill="white"/></svg>
      </button>
      ${button('reset', 'Return to landmark')}
      ${button('viewpoint', 'Scenic viewpoint (V)')}
      <div class="lx-group">${button('in', 'Zoom in')}${button('out', 'Zoom out')}</div>
    </div>
    <div class="lx-foot">
      <div class="lx-place" aria-live="polite">
        <button type="button" class="lx-handle" aria-label="Collapse place information" aria-expanded="true"></button>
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
    <span id="lx-description" hidden></span>
    <a hidden class="lx-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener"><span>© OpenStreetMap contributors</span></a>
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
  const labelMap = mapType(find('.lx-map-type'), world, countries);
  const clusters = globeClusters(find('.lx-counts'), world);
  const labelRegions = regionLabels(find('.lx-regions'), world, sites);
  const marker = find('.lx-marker'), limit = find('.lx-limit');
  control('tools').setAttribute('aria-expanded', 'false');
  function toggleTools(open) {
    dialog.classList.toggle('lx-tools', open);
    control('tools').setAttribute('aria-expanded', String(open));
  }
  const title = find('.lx-list-title'), handle = find('.lx-handle');
  const stage = find('.lx-stage'), panel = find('.lx-search'), input = find('input');
  const details = find('.lx-details'), compass = find('[data-lx="north"] svg');
  const canvas = globe.renderer.domElement;
  const origin = canvas.parentElement;
  const before = canvas.nextSibling;
  const shadows = globe.renderer.shadowMap;
  const previousShadow = { enabled: shadows.enabled, type: shadows.type };
  const prior = document.activeElement;
  const fingers = new Map();
  let listMode = '', choices = [];
  let mode = 'orbit', closed = false, lastState = '', lastTap;
  let shortView = false;
  const resize = () => {
    world.resize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight));
    const short = stage.clientHeight <= 560;
    if (short !== shortView) collapse(short);
    shortView = short;
  };
  const observer = new ResizeObserver(resize);

  // A single tap clears the view. Defer it through the double-tap
  // interval so a zoom, second finger or drag can cancel the pending tap.
  let announcementFrame, tapTimer;
  function cancelTap() {
    clearTimeout(tapTimer);
    lastTap = null;
  }
  function clearView(active) {
    cancelTap();
    if (dialog.classList.contains('lx-clear') === active) return;
    dialog.classList.toggle('lx-clear', active);
    stage.focus({preventScroll:true});
    find('.lx-announcement').textContent = active ? 'Controls hidden. Use the restore button or press H.' : 'Controls visible.';
  }
  function close() {
    if (closed) return;
    closed = true;
    cancelTap();
    cancelAnimationFrame(announcementFrame);
    clearTimeout(holdTimer);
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

  function collapse(folded) {
    dialog.classList.toggle('lx-folded', folded);
    handle.setAttribute('aria-expanded', String(!folded));
    handle.setAttribute('aria-label', (folded ? 'Show' : 'Collapse') + ' place information');
  }

  function showSite(id, initial = false) {
    clearView(false);
    if (!panel.hidden) hideList();
    if (initial) arrive(id, true);
    else world.flyTo(() => arrive(id, false));
  }

  function arrive(id, initial) {
    collapse(shortView);
    toggleTools(false);
    control('nearby').setAttribute('aria-expanded', 'false');
    panel.hidden = details.hidden = true;
    control('info').setAttribute('aria-expanded', 'false');
    control('search').setAttribute('aria-expanded', 'false');
    mode = 'orbit';
    world.select(id, initial);
    const site = sites[id];
    const { landmark, country: place } = site;
    find('.lx-kicker').textContent = place.name + '   /   ' + coordinates(landmark);
    find('h2').textContent = landmark.name;
    const composite = ['shibuya','taipei_101','thimphu','pristina'].includes(world.land.mapped) || ['burj_khalifa','petronas_towers','bayterek','brandenburg_gate','taj_mahal','odesa_opera','vigan_street','wat_arun','hagia_sophia','qaboos_mosque'].includes(world.model.modelId) || /Beirut Corniche/.test(landmark.name);
    const scaleNote = /^León Cathedral/.test(landmark.name)
      ? 'This view brings together two separate World Heritage sites, León Cathedral and the ruins of León Viejo.'
      : composite ? 'This illustration brings separate sites together in one view.' : '';
    find('#lx-description').textContent = [landmark.name, place.name, world.model.label,
      landmark.tagline, world.land.description || 'Illustrated ' + world.land.biome + ' landscape.', scaleNote]
      .filter(Boolean).map(text => /[.!?]$/.test(text.trim()) ? text.trim() : text.trim() + '.').join(' ');
    stage.setAttribute('aria-describedby', 'lx-description');
    stage.setAttribute('aria-keyshortcuts', 'ArrowUp ArrowDown ArrowLeft ArrowRight Shift+ArrowUp Shift+ArrowDown Shift+ArrowLeft Shift+ArrowRight Home G H /'+(world.viewpoint?' V':''));
    stage.setAttribute('aria-label','3D landmark. Arrows orbit, Shift and arrows pan, plus and minus zoom. Home resets, G switches to Earth, slash searches. Tap or press H to hide or show controls.'+
      (world.viewpoint?' V switches between the scenic viewpoint and your previous view.':''));
    find('.lx-line').textContent = landmark.tagline || '';
    find('.lx-map-credit span').textContent = (composite ? 'Composite view · ' : '') + '© OpenStreetMap contributors';
    find('.lx-pager span').textContent = (site.i + 1) + ' / ' + place.landmarks.length;
    details.scrollTop = 0;
    details.textContent = landmark.detail || landmark.tagline || landmark.name;
    if (scaleNote && !world.land.mapped) details.append(' ' + scaleNote);
    if (world.land.mapped) {
      const note = document.createElement('p');
      note.textContent = (composite ? 'Composite view. ' : '') +
        'Mapped streets and buildings with illustrated surroundings and scale. ';
      for (const [name, url] of [
        ['© OpenStreetMap contributors', 'https://www.openstreetmap.org/copyright'],
        ['OpenFreeMap', 'https://openfreemap.org/'],
        ['© OpenMapTiles', 'https://openmaptiles.org/'],
        ['District data (ODbL 1.0)', './data/districts.json']
      ]) {
        const link = document.createElement('a');
        link.href = url;
        link.textContent = name;
        if (url.startsWith('.')) link.download = 'districts.json';
        else { link.target = '_blank'; link.rel = 'noopener'; }
        if (note.childElementCount) note.append(' · ');
        note.append(link);
      }
      details.append(note);
    }
    if (panel.hidden) stage.focus({ preventScroll: true });
  }

  const resultList = find('.lx-results');
  const updateFade = () => resultList.classList.toggle('lx-more',
    resultList.scrollHeight - resultList.scrollTop > resultList.clientHeight + 1);
  resultList.addEventListener('scroll', updateFade, { passive: true });
  function results() {
    const query = searchKey(input.value.trim());
    const list = find('.lx-results');
    const rows = document.createDocumentFragment();
    for (const { index, km } of choices) {
      const site = sites[index];
      if (query && !site.key.includes(query)) continue;
      const row = document.createElement('button');
      row.type = 'button';
      row.dataset.site = index;
      row.textContent = site.landmark.name;
      const caption = document.createElement('small');
      caption.textContent = site.country.name + (km == null ? '' : ' · ' + km.toLocaleString() + ' km');
      row.append(caption);
      rows.append(row);
    }
    list.replaceChildren(rows);
    const announcement = find('.lx-announcement');
    announcement.textContent = '';
    cancelAnimationFrame(announcementFrame);
    announcementFrame = requestAnimationFrame(() => {
      updateFade();
      const count = list.children.length;
      const scope = listMode === 'search' ? '' : title.textContent + '. ';
      announcement.textContent = scope + (count === 1 ? '1 result' : count + ' results');
    });
    if (!list.children.length) list.textContent = 'No matching landmarks';
    list.scrollTop = 0;
  }

  function hideList() {
    cancelAnimationFrame(announcementFrame);
    panel.hidden = true;
    find('.lx-place').hidden = false;
    clusters.highlight(null);
    control('search').setAttribute('aria-expanded', 'false');
    control('nearby').setAttribute('aria-expanded', 'false');
    stage.focus({ preventScroll: true });
  }

  function toggleSearch(kind = 'search', hits) {
    if (world.departure) world.stopFlight();
    if (!panel.hidden && listMode === kind) return hideList();
    details.hidden = true;
    control('info').setAttribute('aria-expanded', 'false');
    marker.hidden = true;
    clusters.highlight(kind==='cluster' ? hits : null);
    delete title.dataset.count;
    listMode = kind;
    find('.lx-place').hidden = kind === 'cluster';
    panel.hidden = false;
    for (const key of ['search', 'nearby']) control(key).setAttribute('aria-expanded', String(kind === key));
    input.value = '';
    input.hidden = kind !== 'search';
    if (kind === 'cluster') {
      title.textContent = 'Choose a landmark here';
      title.dataset.count=String(hits.length);
      choices = hits;
    } else if (kind === 'nearby') {
      title.textContent = 'Near ' + sites[world.index].landmark.name;
      const positions = world.dots.geometry.attributes.position;
      const origin = new THREE.Vector3().fromBufferAttribute(positions, world.index);
      const point = new THREE.Vector3();
      choices = sites.map((site, index) => ({
        index, km: Math.round(origin.angleTo(point.fromBufferAttribute(positions, index)) * 6371)
      })).filter(hit => hit.index !== world.index).sort((a, b) => a.km - b.km).slice(0, 12);
    } else {
      title.textContent = 'All landmarks · ' + sites.length;
      choices = sites.map((site, index) => ({ index }));
    }
    results();
    (input.hidden ? find('.lx-results button') : input)?.focus({ preventScroll: true });
  }

  function zoom(factor, x, y) {
    world.impulse.set(0, 0);
    const next = world.zoomBy(factor, x, y);
    if (next != null) showSite(next);
  }

  function action(id) {
    cancelTap();
    if (id === 'restore') return clearView(false);
    if (id === 'clear') {
      if (!world.orbital && !world.flight && panel.hidden && details.hidden) clearView(!dialog.classList.contains('lx-clear'));
      return;
    }
    if (['nearby','search','globe','info'].includes(id)) clearView(false);
    const site = sites[world.index], count = site.country.landmarks.length;
    world.impulse.set(0, 0);
    if (id !== 'nearby' && id !== 'search' && !panel.hidden) hideList();
    if (['north', 'play', 'pan', 'orbit'].includes(id)) world.framing = false;
    switch (id) {
      case 'close': return close();
      case 'tools': return toggleTools(!dialog.classList.contains('lx-tools'));
      case 'search': case 'nearby': return toggleSearch(id);
      case 'info':
        collapse(false);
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
      case 'viewpoint': world.goToViewpoint(); mode = 'orbit'; break;
      case 'reset': world.reset(true); mode = 'orbit'; break;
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
    if (world.adapt(renderer, dt)) globe.setLandmarkPresentation(draw, world.quality.pixelRatio);
    // Hold the establishing shot while the browser resizes the drawing
    // buffer and uploads the atlas. A drag can interrupt it immediately.
    if (world.flight && world.opening > 0) {
      world.opening--;
      if (world.opening < 3 && dt < 0.023) world.opening = 0;
      world.draw(renderer, 0);
    } else {
      world.opening = 0;
      world.draw(renderer, dt);
    }
    limit.hidden = !world.zoomNotice;
    if (world.zoomNotice && limit.textContent !== world.zoomNotice) limit.textContent = world.zoomNotice;
    const orbital = world.orbital && !world.flight;
    if (orbital && dialog.classList.contains('lx-clear')) clearView(false);
    const regional = orbital && world.distance < 8 && panel.hidden;
    if (regional) clusters.draw(false);
    const occupied = labelRegions(regional);
    if (!regional) clusters.draw(orbital && world.distance >= 8);
    labelMap(panel.hidden, occupied);
    if (!orbital) marker.hidden = true;
    compass.style.transform = `rotate(${orbital ? 0 : world.yaw}rad)`;
    const closeUp = !orbital && world.distance < world.home * 0.79;
    const state = [orbital, world.spin, world.night, mode, closeUp, world.index, world.flight, panel.hidden, !!world.beforeScenic].join();
    if (state === lastState) return;
    lastState = state;
    const scenic = control('viewpoint');
    scenic.hidden = !world.viewpoint || orbital || world.flight;
    scenic.setAttribute('aria-pressed', String(!!world.beforeScenic));
    scenic.title = world.beforeScenic ? 'Restore previous view (V)' : 'Scenic viewpoint (V)';
    find('.lx-map-credit').hidden = !world.land.mapped || orbital || !panel.hidden;
    if (closeUp && !dialog.classList.contains('lx-closeup') && details.hidden) collapse(true);
    if (!closeUp && dialog.classList.contains('lx-closeup')) collapse(shortView);
    dialog.classList.toggle('lx-closeup', closeUp);
    dialog.classList.toggle('lx-orbital', orbital);
    dialog.classList.toggle('lx-panning', mode === 'pan');
    for (const id of ['orbit', 'pan']) control(id).setAttribute('aria-pressed', String(mode === id));
    setButton('light', world.night ? 'sun' : 'light', world.night ? 'Day view' : 'Night view');
    setButton('play', world.spin ? 'pause' : 'play', world.spin ? 'Pause scenic orbit' : 'Start scenic orbit');
    setButton('globe', orbital ? 'reset' : 'globe', orbital ? 'Return to landmark' : 'View Earth', orbital ? 'Landmark' : 'Earth');
    find('.lx-hint').textContent = orbital ? 'Drag Earth · Pick a dot to fly in' :
      matchMedia('(pointer: coarse)').matches ? 'Pinch to zoom · Two fingers to pan · Tap to hide controls' : 'Scroll to zoom · Shift + drag to pan · H hides controls';
  }

  // Give icon-only controls a touch equivalent of desktop hover help.
  let holdTimer, heldButton, holdX, holdY;
  dialog.addEventListener('pointerdown', e => {
    clearTimeout(holdTimer);
    heldButton = null;
    const button = e.target.closest('button[title]');
    if (e.pointerType !== 'touch' || !button) return;
    holdX = e.clientX;
    holdY = e.clientY;
    holdTimer = setTimeout(() => {
      heldButton = button;
      world.notifyLimit(button.title, 0);
    }, 550);
  });
  dialog.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' && Math.hypot(e.clientX - holdX, e.clientY - holdY) > 10) clearTimeout(holdTimer);
  });
  for (const name of ['pointerup', 'pointercancel']) {
    dialog.addEventListener(name, () => clearTimeout(holdTimer));
  }
  let dragStart, swiped = false;
  handle.addEventListener('pointerdown', e => {
    dragStart = e.clientY;
    swiped = false;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointerup', e => {
    const dy = e.clientY - dragStart;
    if (Math.abs(dy) > 9) { collapse(dy > 0); swiped = true; }
  });
  handle.addEventListener('click', e => {
    if (!e.detail || !swiped) collapse(!dialog.classList.contains('lx-folded'));
    swiped = false;
  });
  dialog.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (btn && btn === heldButton) { heldButton = null; return; }
    if (btn?.dataset.region != null) {
      const i = Number(btn.dataset.region);
      const hits = world.hits(world.projections[2 * i], world.projections[2 * i + 1], true);
      if (hits.length > 1) toggleSearch('cluster', hits);
      else showSite(i);
    } else if (btn?.dataset.site != null) showSite(Number(btn.dataset.site));
    else if (btn?.dataset.lx) action(btn.dataset.lx);
  });
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  input.addEventListener('input', results);
  dialog.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      if (dialog.classList.contains('lx-clear')) clearView(false);
      else if (!panel.hidden) hideList();
      else if (!details.hidden) action('info');
      else if (dialog.classList.contains('lx-tools')) toggleTools(false);
      else close();
      return;
    }
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!panel.hidden && e.target.closest('[data-site]') && ['Home','End'].includes(e.key)) {
      e.preventDefault();
      (e.key==='Home'?resultList.firstElementChild:resultList.lastElementChild)?.focus();
      return;
    }
    if (!panel.hidden && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
      const row = e.target.closest('[data-site]');
      const next = e.key === 'ArrowDown' ? (row ? row.nextElementSibling : find('.lx-results button')) :
        row?.previousElementSibling || (input.hidden ? null : input);
      next?.focus();
      e.preventDefault();
      return;
    }
    if (e.target === input) {
      if (e.key === 'Enter') find('.lx-results button')?.click();
      return;
    }
    if (!panel.hidden || !details.hidden) return;
    if (e.repeat && e.code === 'KeyH') return;
    const keys = { h: 'clear', H: 'clear', '+': 'in', '=': 'in', '-': 'out', Home: 'reset', v: 'viewpoint', '/': 'search', g: 'globe' };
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
    cancelTap();
    marker.hidden = true;
    const pixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? world.height : 1);
    zoom(Math.exp(THREE.MathUtils.clamp(pixels * (e.ctrlKey ? 0.012 : 0.0019), -0.6, 0.6)), e.clientX, e.clientY);
  }, { passive: false });

  // Finger jitter can trace a long path within a small circle. Track the
  // furthest excursion from contact so a drag cannot turn back into a tap.
  function trackMovement(finger, e) {
    finger.moved = Math.max(finger.moved, Math.hypot(e.clientX - finger.startX, e.clientY - finger.startY));
    if (finger.moved > finger.slop && lastTap) cancelTap();
  }
  stage.addEventListener('pointerdown', e => {
    if (!panel.hidden) { hideList(); return; }
    world.impulse.set(0, 0);
    marker.hidden = true;
    toggleTools(false);
    clearTimeout(tapTimer);
    stage.setPointerCapture(e.pointerId);
    world.spin = false;
    fingers.set(e.pointerId, {
      x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY,
      started: e.timeStamp, moved: 0, slop: e.pointerType === 'touch' ? 10 : 3,
      pan: e.button !== 0 || e.shiftKey
    });
    if (fingers.size > 1) {
      cancelTap();
      for (const finger of fingers.values()) finger.moved = Infinity;
    }
  });
  stage.addEventListener('pointermove', e => {
    const finger = fingers.get(e.pointerId);
    if (!finger) {
      if (world.orbital && !world.flight && e.pointerType === 'mouse') {
        const group = clusters.pick(e.clientX, e.clientY, false);
        const i = group ? group[0].index : world.pick(e.clientX, e.clientY);
        marker.hidden = i < 0;
        if (i >= 0) {
          marker.textContent = group ? sites[i].landmark.name.split(' & ')[0] +
            ' and ' + (group.length - 1) + ' more' : sites[i].landmark.name;
          marker.style.left = Math.max(8, Math.min(world.width - marker.offsetWidth - 8, e.clientX + 14)) + 'px';
          marker.style.top = Math.max(8, e.clientY - marker.offsetHeight - 9) + 'px';
        }
      }
      return;
    }
    const dx = e.clientX - finger.x, dy = e.clientY - finger.y;
    const elapsed = Math.max(8, e.timeStamp - (finger.last ?? e.timeStamp - 16));
    finger.last = e.timeStamp;
    finger.vx = dx * 16 / elapsed;
    finger.vy = dy * 16 / elapsed;
    trackMovement(finger, e);
    if (fingers.size === 2) {
      const other = [...fingers.values()].find(p => p !== finger);
      const oldSpan = Math.hypot(finger.x - other.x, finger.y - other.y);
      const span = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      if (span > 8 && oldSpan > 8) {
        world.pan(dx / 2, dy / 2);
        zoom(oldSpan / span, (e.clientX + other.x) / 2, (e.clientY + other.y) / 2);
      }
    } else if (fingers.size === 1 && finger.moved > finger.slop) {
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
    if (!finger) return;
    if (finger.moved > Math.max(6, finger.slop) && Number.isFinite(finger.moved) && e.timeStamp - finger.last < 65) {
      world.coast(finger.vx, finger.vy, mode === 'pan' || finger.pan || e.shiftKey);
    }
    trackMovement(finger, e);
    if (e.button !== 0 || finger.moved > finger.slop || e.timeStamp - finger.started > 550) {
      cancelTap();
      return;
    }
    const { startX: x, startY: y } = finger;
    const t = e.timeStamp;
    if (world.orbital) {
      const group = clusters.pick(x, y, e.pointerType === 'touch');
      if (group) return toggleSearch('cluster', group);
      const hits = world.hits(x, y, e.pointerType === 'touch');
      if (!hits.length) return;
      const nearest = hits[0];
      const current = nearest.index === world.index && nearest.d < 6 ** 2;
      if (!current && hits.length > 1 && hits[1].d < nearest.d + 12 ** 2) toggleSearch('cluster', hits);
      else showSite(nearest.index);
    } else if (lastTap?.type === e.pointerType && finger.started - lastTap.t < 320 && Math.hypot(x - lastTap.x, y - lastTap.y) < 25) {
      zoom(0.46, x, y);
      cancelTap();
    } else if (details.hidden && !world.flight) {
      cancelTap();
      lastTap = { x, y, t, type: e.pointerType };
      if (e.pointerType === 'touch') tapTimer = setTimeout(() => action('clear'), 330);
    }
  });
  for (const event of ['pointercancel', 'lostpointercapture']) {
    stage.addEventListener(event, e => { if (fingers.delete(e.pointerId)) cancelTap(); });
  }

  try {
    document.body.append(dialog);
    dialog.prepend(canvas);
    dialog.showModal();
    resize();
    observer.observe(stage);
    showSite(start, true);
    shadows.enabled = world.sun.castShadow = world.quality.level > 0;
    shadows.type = THREE.PCFSoftShadowMap;
    globe.setLandmarkPresentation(draw, world.quality.pixelRatio);
    world.opening = world.flight ? 4 : 0;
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
      resources: { ...globe.renderer.info.memory },
      neighbors: world.cache.size,
      flight: world.flight,
      opening: world.opening > 0,
      approach: world.uniforms.approach.value,
      cloudSteps: world.uniforms.cloudSteps.value,
      shadowSize: world.quality.shadowSize,
      quality: world.quality.level,
      distance: world.distance,
      yaw: world.yaw,
      pitch: world.pitch,
      target: world.target.toArray(),
      orbital: world.orbital,
      night: world.night
    })
  };
}

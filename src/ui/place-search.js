import { cityViews } from '../globe/city-views.js';

// Use the same IDs in search, maps and the journal. A regional or landmark
// result must not change identity when a different sort order is applied.
export function searchKey(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/[đð]/g, 'd')
    .replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/ß/g, 'ss')
    .replace(/[’‘']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function placeIndex(countries) {
  const nations = [], landmarks = [];
  for (const [iso, country] of countries) {
    const name = searchKey(country.name);
    const fields = [country.capital, country.endonym, country.romanizedEndonym,
      country.officialName, country.region, country.subregion, country.officialLanguage]
      .map(searchKey).filter(Boolean);
    nations.push({ iso, country, name, fields });
    country.landmarks?.forEach((landmark, index) => {
      landmarks.push({
        iso, country, landmark, index, name: searchKey(landmark.name),
        fields: [name, searchKey(landmark.state), iso.toLowerCase()].filter(Boolean)
      });
    });
  }
  const views = landmarks.flatMap(site => cityViews(site.iso, site.landmark).map(view => ({
    ...site, view, name: searchKey(view.name), fields: [...site.fields, searchKey(view.city)]
  })));
  return { nations, landmarks, views };
}

// Prefer a named place to a broader match on its country or region.
// Allow multiple terms in any order, e.g. "France eiffel".
function relevance(name, fields, query, terms) {
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  if (name.includes(query)) return 2;
  if (terms.every(term => name.includes(term))) return 3;
  if (terms.every(term => name.includes(term) || fields.some(field => field.includes(term)))) return 4;
  return Infinity;
}

export function findPlaces(index, regions, value, scope = 'all', visited = new Set(), scanned = new Set()) {
  const query = searchKey(value);
  const terms = query.split(' ');
  const groups = [];
  function add(key, rows, score, limit, secondary = () => 0) {
    if (scope !== 'all' && scope !== key) return;
    const results = [];
    for (const row of rows) {
      const rank = score(row);
      if (Number.isFinite(rank)) results.push({ row, rank, order: secondary(row) });
    }
    if (!results.length) return;
    results.sort((a, b) => a.rank - b.rank || a.order - b.order || a.row.name.localeCompare(b.row.name));
    const take = scope === 'all' ? limit : key === 'regions' ? 100 : results.length;
    groups.push({
      key, rank: results[0].rank, total: results.length,
      rows: results.slice(0, take).map(r => r.row)
    });
  }
  add('countries', index.nations, r => r.iso.toLowerCase() === query ? 0 :
    relevance(r.name, r.fields, query, terms), query ? 32 : 10,
    r => visited.has(r.iso) ? 0 : scanned.has(r.iso) ? 1 : 2);
  const places = query.length >= 3 && index.views ? index.landmarks.concat(index.views) : index.landmarks;
  add('landmarks', places, r => relevance(r.name, r.fields, query, terms), query ? 36 : 10);
  if (query.length >= 2 || scope === 'regions') {
    add('regions', regions, r => relevance(r.nameNorm, [], query, terms), 24);
  }
  return groups.sort((a, b) => a.rank - b.rank);
}

export function navigateResults(event, input, list) {
  if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target === input && event.key === 'Enter') {
    event.preventDefault();
    if (searchKey(input.value)) list.querySelector('button')?.click();
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const editing = event.target === input;
  if (editing && ['Home', 'End'].includes(event.key)) return;
  if (!editing && !list.contains(event.target)) return;
  event.preventDefault();
  const buttons = [...list.querySelectorAll('button')];
  const i = buttons.indexOf(event.target);
  const last = buttons.length - 1;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? last :
    event.key === 'ArrowUp' ? (editing ? last : i - 1) : Math.min(last, i + 1);
  (buttons[next] || input).focus();
}

// A native modal sits above either the globe or the local landmark. Closing
// it restores the original view and focus without rebuilding that view.
export function createPlaceSearch(root, initialQuery, { render, choose, cancel, preview }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'v-place-search';
  dialog.setAttribute('aria-label', 'Find a place');
  dialog.innerHTML = `
    <div class="v-place-fields">
      <div class="v-place-entry">
        <input type="search" class="v-search-input" data-role="gazetteer-search" autofocus autocomplete="off"
          aria-label="Search countries, capitals, landmarks and regions" placeholder="Find a place…" enterkeyhint="search" />
        <button type="button" class="v-drawer-close" data-close-search aria-label="Close search">Close</button>
      </div>
      <div class="v-place-scope" role="group" aria-label="Search in">
        <button type="button" data-scope="all" aria-pressed="true">All</button>
        <button type="button" data-scope="landmarks" aria-pressed="false">Landmarks</button>
        <button type="button" data-scope="countries" aria-pressed="false">Countries</button>
        <button type="button" data-scope="regions" aria-pressed="false">Regions</button>
      </div>
      <div role="status" data-role="search-status" aria-atomic="true"></div>
    </div>
    <div class="v-gazetteer-list" data-role="gazetteer-list"></div>`;
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('.v-gazetteer-list');
  const status = dialog.querySelector('[role="status"]');
  const tabs = dialog.querySelectorAll('[data-scope]');
  let scope = 'all', candidate, ready, pending;
  // Keep Search responsive while the renderer finishes a cold scene.
  // Edits, Escape and closing the dialog invalidate the pending choice.
  async function selectResult(button) {
    if (button === candidate && ready) {
      if (pending) return;
      pending = button;
      const action = button.querySelector('.v-visit-action');
      action.textContent = 'Opening…';
      status.textContent = 'Opening ' + button.querySelector('.v-gaz-name').textContent;
      let timer;
      await Promise.race([ready, new Promise(resolve => { timer = setTimeout(resolve, 650); })]);
      clearTimeout(timer);
      if (!dialog.open || pending !== button) return;
      pending = null;
    }
    candidate = null;
    choose(button);
  }
  input.value = initialQuery || '';
  function refresh() {
    pending = null;
    const { html, count, total, nearby } = render(input.value, scope);
    list.innerHTML = html;
    list.scrollTop = 0;
    if (preview) {
      const row = total === 1 && list.querySelector('[data-visit-iso]');
      if (row) ready = preview(row.dataset.visitIso, Number(row.dataset.visitIndex));
      else if (candidate) preview();
      candidate = row;
    }
    status.textContent = nearby ? count + ' places to explore. Type to search worldwide.' :
      scope === 'all' && !input.value.trim() ? 'Search by name or choose a category to browse.' :
      count < total ? 'Showing ' + count + ' of ' + total + ' matches' :
      count === 1 ? '1 result' : count + ' results';
  }
  input.addEventListener('input', refresh);
  dialog.addEventListener('cancel', e => { e.preventDefault(); cancel(); });
  dialog.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape' && !e.isComposing) { e.preventDefault(); cancel(); }
    else navigateResults(e, input, list);
  });
  dialog.addEventListener('keyup', e => e.stopPropagation());
  dialog.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (button?.matches('[data-close-search]')) return cancel();
    if (button?.dataset.scope) {
      scope = button.dataset.scope;
      for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab === button));
      refresh();
      if (e.pointerType !== 'touch') input.focus({ preventScroll: true });
    } else if (button && list.contains(button)) {
      selectResult(button);
    } else if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cancel();
    }
  });
  const viewport = window.visualViewport;
  function fit() {
    if (!viewport) return;
    dialog.style.setProperty('--search-height', viewport.height + 'px');
    dialog.style.setProperty('--search-offset', viewport.offsetTop + 'px');
  }
  refresh();
  root.append(dialog);
  dialog.showModal();
  fit();
  viewport?.addEventListener('resize', fit);
  viewport?.addEventListener('scroll', fit);
  return {
    refreshRegions() {
      if (scope !== 'regions' && (scope !== 'all' || searchKey(input.value).length < 2)) return;
      // Never replace a focused result while keyboard navigation is underway.
      if (!pending && !list.contains(document.activeElement)) refresh();
    },
    focus: () => input.focus(),
    close() {
      pending = null;
      if (candidate) preview();
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      dialog.close();
      dialog.remove();
    }
  };
}

// The empty search at ground level is the nearby list. As soon as the
// traveller types, the same field and keyboard navigation search the atlas.
function closestPlaces(index, { origin, selected }) {
  const rad = Math.PI / 180;
  const rows = index.landmarks.filter(row => row.landmark !== origin).map(row => {
    const { lat, lon } = row.landmark;
    const h = Math.sin((lat - origin.lat) * rad / 2) ** 2 +
      Math.cos(origin.lat * rad) * Math.cos(lat * rad) * Math.sin((lon - origin.lon) * rad / 2) ** 2;
    return { ...row, km: Math.round(12742 * Math.asin(Math.min(1, Math.sqrt(h)))) };
  }).sort((a, b) => a.km - b.km).slice(0, 12);
  const results = [{ key: 'landmarks', rows, total: rows.length, nearby: true }];
  const local = index.views.filter(item => item.landmark === origin && item.view.id !== selected);
  if (selected) local.unshift(index.landmarks.find(item => item.landmark === origin));
  if (local.length) results.unshift({ key: 'views', city: local.find(row => row.view)?.view.city, rows: local, total: local.length, nearby: true });
  return results;
}

export function renderPlaceResults(index, regions, value, scope, visitedSet, scannedSet,
  { nearby, isSatellite, escapeHtml, flag }) {
  const groups = nearby && !value.trim() && scope === 'all' ? closestPlaces(index, nearby) : findPlaces(index, regions, value, scope, visitedSet, scannedSet);
  const rows = key => groups.find(g => g.key === key)?.rows ?? [];
  const filteredNations = rows('countries').map(row => row.country);
  const matchedRegions = rows('regions');
  const navLabel = isSatellite ? 'Fly' : 'Chart';
  const placeRow = ({ iso, country, landmark, index, km, view }) => {
    const context = view ? [view.city, country.name].join(' · ') : [landmark.state, country.name, km == null ? '' : km.toLocaleString() + ' km'].filter(Boolean).join(' · ');
    return `
      <button type="button" class="v-gaz-row is-landmark" data-visit-iso="${escapeHtml(iso)}" data-visit-index="${index}"${view ? ' data-view="' + escapeHtml(view.id) + '"' : ''}>
        <span class="v-stamp-info">
          <span class="v-gaz-name">${escapeHtml(view?.name ?? landmark.name)}</span>
          <span class="v-gaz-sub">${escapeHtml(context)}</span>
        </span>
        <span class="v-visit-action">${view ? 'View' : 'Visit'} <span aria-hidden="true">↗</span></span>
      </button>
    `;
  };
  const landmarkRows = rows('landmarks').map(placeRow).join('');

  const nationRows = filteredNations
    .map((c) => {
      const iso = String(c.iso2 || '').toUpperCase();
      const name = c.name || iso;
      const isVisited = visitedSet.has(iso);
      const isScanned = !isVisited && scannedSet.has(iso);
      const sub = [c.capital, c.region].filter(Boolean).join(' · ');

      const badgeSuffix = isVisited ? ' ✓' : isScanned ? ' · Scanned' : '';
      const rowStateCls = isVisited ? 'is-visited' : isScanned ? 'is-scanned' : '';
      const portBtnCls = isVisited
        ? 'v-mini-btn is-accent'
        : isScanned
          ? 'v-mini-btn is-orbital'
          : 'v-mini-btn';
      const portBtnLabel = isSatellite ? 'Open' : isVisited
        ? 'Journal'
        : isScanned
          ? 'Scan'
          : 'Preview';
      const portBtnTitle = isSatellite ? `Open ${name} on Earth` : isVisited
        ? `Open Field-Stamped Journal for ${name}`
        : isScanned
          ? `Open Orbital Scan for ${name} (descend to earn Field Stamp)`
          : `Preview ${name} (travel there to earn Field Stamp)`;
      const navTitle = isSatellite ? `Fly orbital view to ${name}` : `Chart course to ${name}`;

      return `
        <div class="v-gaz-row ${rowStateCls}">
          <div class="v-gaz-info">
            <div class="v-gaz-flag">${flag(iso, name)}</div>
            <div class="v-stamp-info">
              <div class="v-gaz-name">${escapeHtml(name)}${badgeSuffix}</div>
              <div class="v-gaz-sub">${escapeHtml(sub || iso)}</div>
            </div>
          </div>
          <div class="v-gaz-btns">
            ${isSatellite ? '' : `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(iso)}" aria-label="${escapeHtml(navTitle)}" title="${escapeHtml(navTitle)}">${navLabel}</button>`}
            <button type="button" class="${portBtnCls}" data-port-iso="${escapeHtml(iso)}" aria-label="${escapeHtml(portBtnTitle)}" title="${escapeHtml(portBtnTitle)}">${portBtnLabel}</button>
          </div>
        </div>
      `;
    })
    .join('');

  const regionRows = matchedRegions.length
    ? `
      ${matchedRegions.map((adm) => {
        const hasCoords = Number.isFinite(adm.lat) && Number.isFinite(adm.lon);
        const goBtn = hasCoords
          ? `<button type="button" class="v-mini-btn" data-steer-lat="${adm.lat}" data-steer-lon="${adm.lon}" data-steer-label="${escapeHtml(`${adm.name}, ${adm.countryName}`)}" data-region-iso="${escapeHtml(adm.iso2)}" title="${escapeHtml(`${isSatellite ? 'Fly to' : 'Steer to'} ${adm.name}`)}">${isSatellite ? 'Fly' : 'Steer'}</button>`
          : `<button type="button" class="v-mini-btn" data-chart-iso="${escapeHtml(adm.iso2)}">${navLabel}</button>`;
        return `
          <div class="v-gaz-row is-region" role="group" aria-label="${escapeHtml(adm.name)}, ${escapeHtml(adm.countryName)}">
            <div class="v-gaz-info">
              <div class="v-gaz-flag">${flag(adm.iso2, adm.countryName)}</div>
              <div class="v-stamp-info">
                <div class="v-gaz-name">${escapeHtml(adm.name)}</div>
                <div class="v-gaz-sub">${escapeHtml(adm.type)} · ${escapeHtml(adm.countryName)}</div>
              </div>
            </div>
            <div class="v-gaz-btns">
              ${goBtn}
              <button type="button" class="v-mini-btn" data-port-iso="${escapeHtml(adm.iso2)}" title="Open ${escapeHtml(adm.countryName)}">${escapeHtml(adm.iso2)}</button>
            </div>
          </div>
        `;
      }).join('')}
    `
    : '';

  const labels = {
    views: 'Explore ' + escapeHtml(groups[0]?.city || 'this scene'),
    landmarks: groups[0]?.nearby ? 'Further afield · nearest first' : 'Landmarks',
    countries: 'Countries', regions: 'Regions'
  };
  const markup = { views: rows('views').map(placeRow).join(''), countries: nationRows, landmarks: landmarkRows, regions: regionRows };
  const html = groups.map(({ key, total }) =>
    `<div class="v-gaz-divider" role="heading" aria-level="3">${labels[key]} · ${total}</div>${markup[key]}`
  ).join('') || '<div class="v-empty-vellum">No matching places. Try a different name or spelling.</div>';
  return {
    html, nearby: groups[0]?.nearby,
    count: groups.reduce((n, group) => n + group.rows.length, 0),
    total: groups.reduce((n, group) => n + group.total, 0)
  };
}

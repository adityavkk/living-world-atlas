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
  return { nations, landmarks };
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
  add('landmarks', index.landmarks, r => relevance(r.name, r.fields, query, terms), query ? 36 : 10);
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
export function createPlaceSearch(root, initialQuery, { render, choose, cancel }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'v-place-search';
  dialog.setAttribute('aria-label', 'Find a place');
  dialog.innerHTML = `
    <div class="v-place-fields">
      <div class="v-place-entry">
        <input type="search" class="v-search-input" data-role="gazetteer-search" autofocus autocomplete="off"
          aria-label="Search countries, capitals, landmarks and regions" placeholder="Find a place…" enterkeyhint="search" />
        <button type="button" class="v-drawer-close" data-close-search aria-label="Close search">×</button>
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
  let scope = 'all';
  input.value = initialQuery || '';
  function refresh() {
    const { html, count, total } = render(input.value, scope);
    list.innerHTML = html;
    list.scrollTop = 0;
    status.textContent = scope === 'all' && !input.value.trim() ? 'Search by name or choose a category to browse.' :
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
    } else if (button && list.contains(button)) choose(button);
    else if (e.target === dialog) {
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
      if (!list.contains(document.activeElement)) refresh();
    },
    focus: () => input.focus(),
    close() {
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      dialog.close();
      dialog.remove();
    }
  };
}

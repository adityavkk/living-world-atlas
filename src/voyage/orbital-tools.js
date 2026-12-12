export const orbitalToolbar = `
<div class="v-orbital-strip" data-role="orbital-strip" role="toolbar" aria-label="Orbital Data Lenses and Instruments">
  <div id="v-orbital-lenses" class="v-orbital-group v-orbital-lenses" role="group" aria-label="Planetary Data Lenses">
    <button type="button" class="v-orbital-btn is-active" data-lens="satellite" aria-pressed="true" title="Natural Satellite Earth">
      <span class="v-orbital-label">Earth</span>
    </button>
    <button type="button" class="v-orbital-btn" data-lens="political" aria-pressed="false" title="Political Borders Lens">
      <span class="v-orbital-label">Political</span>
    </button>
    <button type="button" class="v-orbital-btn" data-lens="languages" aria-pressed="false" title="World Languages Lens">
      <span class="v-orbital-label">Languages</span>
    </button>
    <button type="button" class="v-orbital-btn" data-lens="music" aria-pressed="false" title="World Music Traditions Lens">
      <span class="v-orbital-label">Music</span>
    </button>
    <button type="button" class="v-orbital-btn" data-lens="timezones" aria-pressed="false" title="Global Time Zones Lens">
      <span class="v-orbital-label">Time</span>
    </button>
  </div>
  <span class="v-orbital-sep" aria-hidden="true"></span>
  <div class="v-orbital-group v-orbital-tools" role="group" aria-label="Map controls">
    <button type="button" class="v-orbital-btn v-layers-toggle" aria-expanded="false" aria-controls="v-orbital-lenses v-orbital-actions">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
        <path d="m2 7 10-5 10 5-10 5Z M2 12l10 5 10-5 M2 17l10 5 10-5"/>
      </svg>
      Layers
    </button>
  </div>
  <div id="v-orbital-actions" class="v-orbital-group v-orbital-actions" role="group" aria-label="Orbital instruments">
    <button type="button" class="v-orbital-btn" data-action="open-compare" title="Compare Two Nations side by side">
      <span class="v-orbital-label">Compare</span>
    </button>
    <button type="button" class="v-orbital-btn" data-action="toggle-radio" aria-pressed="false" title="World Radio Spin — listen to regional music as you orbit">
      <span class="v-orbital-label" data-role="radio-label">Radio</span>
    </button>
    <button type="button" class="v-orbital-btn" data-action="open-quests" title="Daily Challenge, Mystery Country, Border Hop &amp; Expeditions">
      <span class="v-orbital-label">Quests</span>
    </button>
    <button type="button" class="v-orbital-btn" data-action="surprise-destination" title="Fly to a Surprise Destination on Earth">
      <span class="v-orbital-label">Surprise</span>
    </button>
  </div>
</div>`;

// Keep a single set of controls and the same keyboard order as the visual layout.
export function bindOrbitalToolbar(strip) {
  const tools = strip.querySelector('.v-orbital-tools');
  const toggle = strip.querySelector('.v-layers-toggle');
  const listeners = new AbortController();
  const { signal } = listeners;

  function setOpen(open) {
    strip.classList.toggle('layers-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  function close() {
    if (strip.classList.contains('layers-open')) setOpen(false);
  }

  strip.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === toggle) {
      setOpen(!strip.classList.contains('layers-open'));
    } else {
      close();
      if (!tools.contains(button)) toggle.focus({ preventScroll: true });
    }
  }, { signal });

  function dismissOutside(event) {
    if (!strip.contains(event.target)) close();
  }

  document.addEventListener('pointerdown', dismissOutside, { capture: true, signal });
  document.addEventListener('focusin', dismissOutside, { signal });
  window.addEventListener('keydown', event => {
    if (strip.contains(event.target) && (event.key === 'Enter' || event.key === ' ')) {
      event.stopPropagation();
    }
    if (event.key !== 'Escape' || !strip.classList.contains('layers-open')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    close();
    toggle.focus({ preventScroll: true });
  }, { capture: true, signal });
  strip.prepend(tools);
  return { close, dispose: () => listeners.abort() };
}

// Use the same controls at every width. On a phone only the three
// secondary display and sound settings fold into a disclosure.
export function bindVoyageSettings(header) {
  const toggle = header.querySelector('.v-settings-toggle');
  const panel = header.querySelector('.v-settings-panel');
  const listeners = new AbortController();
  const {signal} = listeners;
  const narrow = matchMedia('(max-width: 560px)');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
  }
  function dismiss(event) {
    if (toggle.getAttribute('aria-expanded') === 'true' && !panel.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  }
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'), {signal});
  narrow.addEventListener('change', () => setOpen(false), {signal});
  document.addEventListener('pointerdown', dismiss, {capture:true,signal});
  document.addEventListener('focusin', dismiss, {signal});
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setOpen(false);
    toggle.focus({preventScroll:true});
  }, {capture:true,signal});
  return () => listeners.abort();
}

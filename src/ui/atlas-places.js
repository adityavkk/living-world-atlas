import { BufferAttribute, BufferGeometry, Matrix4, Points, ShaderMaterial, Vector3, Vector4 } from 'three';
import { GLOBE_RADIUS, latLonToVec3 } from '../globe/globe-engine.js';
import { scenePicker } from '../voyage/scene-zoom.js';
import { landmarkCaption } from '../globe/landmark-caption.js';
import { globeClusters } from './landmark-clusters.js';
import { regionLabels } from './landmark-region-labels.js';
import { mapType } from './landmark-map-type.js';

// One draw call attached to the atlas Earth. Project exactly the same vertices
// for the picker, badge groups and label leaders, including during zoom.
function markerLayer(globe, sites) {
  const { camera, earthMesh: earth, renderer, containerEl } = globe.getWorldRefs();
  const geometry = new BufferGeometry();
  const positions = new BufferAttribute(new Float32Array(sites.length * 3), 3);
  sites.forEach(({ landmark }, index) => {
    latLonToVec3(landmark.lat, landmark.lon).toArray(positions.array, index * 3);
  });
  geometry.setAttribute('position', positions);
  geometry.setAttribute('occluded', new BufferAttribute(new Uint8Array(sites.length), 1));
  const uniforms = { dotSize: { value: 10 }, selected: { value: -1 }, safe: { value: new Vector4() } };
  const dots = new Points(geometry, new ShaderMaterial({
    uniforms, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `
      attribute float occluded;
      uniform float dotSize, selected;
      uniform vec4 safe;
      varying float pin, facing;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        pin = abs(float(gl_VertexID) - selected) < .5 ? 1. : 0.;
        facing = dot(normalize(normalMatrix * position), normalize(-p.xyz));
        if (occluded > .5 && pin < .5) facing = -1.;
        gl_PointSize = dotSize * (1. + pin * .75);
        gl_Position = projectionMatrix * p;
        vec2 uv = gl_Position.xy / gl_Position.w;
        if (any(lessThan(uv, safe.xy)) || any(greaterThan(uv, safe.zw))) facing = -1.;
      }`,
    fragmentShader: `
      varying float pin, facing;
      void main() {
        float r = length(gl_PointCoord - .5);
        if (r > .5 || facing < .01) discard;
        vec3 ink = mix(vec3(.47, 1., .91), vec3(1., .79, .32), pin);
        gl_FragColor = vec4(mix(ink, vec3(.02,.09,.15), smoothstep(.25,.34,r)), 1. - smoothstep(.4,.5,r));
      }`
  }));
  dots.name = 'Atlas places';
  dots.renderOrder = 100;
  dots.visible = false;
  earth.add(dots);

  const projections = new Float32Array(2 * sites.length);
  const viewKey = new Matrix4(), next = new Matrix4(), eye = new Vector3(), point = new Vector3();
  const world = {
    earth, camera, sites, dots, projections, viewKey, far: 16, index: -1,
    projectMarkers() {
      const width = containerEl.clientWidth, height = containerEl.clientHeight;
      next.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(earth.matrixWorld);
      uniforms.dotSize.value = renderer.getPixelRatio() * 10;
      if (width === world.width && height === world.height && next.equals(viewKey)) return;
      viewKey.copy(next);
      world.width = width;
      world.height = height;
      world.topInset = width <= 600 ? 122 : 130;
      world.bottomInset = 90;
      // Use the same safe area for projected IDs, cluster badges and
      // GPU point sprites. Hidden dots must not intercept map gestures.
      const left = 15, right = width - left;
      const top = world.topInset + 13, bottom = height - world.bottomInset - 13;
      uniforms.safe.value.set(2*left/width-1, 1-2*bottom/height, 2*right/width-1, 1-2*top/height);
      earth.worldToLocal(eye.copy(camera.position));
      world.distance = eye.length() - GLOBE_RADIUS;
      world.horizonPixels = height * camera.projectionMatrix.elements[5] * GLOBE_RADIUS /
        (2 * Math.sqrt(Math.max(0.01, eye.lengthSq() - GLOBE_RADIUS ** 2)));
      for (let i = 0; i < sites.length; i++) {
        point.fromBufferAttribute(positions, i);
        if (point.dot(eye) - point.lengthSq() <= .01 * GLOBE_RADIUS * point.distanceTo(eye)) {
          projections[2 * i] = projections[2 * i + 1] = Infinity;
          continue;
        }
        point.applyMatrix4(next);
        const x = (point.x + 1) * width / 2, y = (1 - point.y) * height / 2;
        const visible = x >= left && x <= right && y >= top && y <= bottom;
        projections[2*i] = visible ? x : Infinity;
        projections[2*i+1] = visible ? y : Infinity;
      }
    },
    hits(x, y, touch) {
      const hits = [];
      const radius = touch ? 22 : 13;
      for (let i = 0; i < sites.length; i++) {
        const d = (projections[i * 2] - x) ** 2 + (projections[i * 2 + 1] - y) ** 2;
        if (d < radius ** 2) hits.push({ index: i, d });
      }
      return hits.sort((a, b) => a.d - b.d);
    }
  };
  return world;
}

export function createAtlasPlaces(globe, countries, { onSelect, onLabelWheel, onLabelTouch }) {
  const sites = countries.flatMap(country => (country.landmarks || []).map((landmark, index) =>
    ({ country, landmark, index })));
  const world = markerLayer(globe, sites);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.hidden = true;
  toggle.className = 'v-orbital-btn';
  toggle.dataset.atlasPlaces = '';
  toggle.setAttribute('role', 'switch');
  toggle.setAttribute('aria-checked', 'false');
  toggle.setAttribute('aria-label', 'Places');
  toggle.title = 'Show landmark markers on Earth';
  toggle.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/></svg><span class="v-orbital-label">Places</span>`;
  document.querySelector('.v-orbital-tools').prepend(toggle);
  const layer = document.createElement('div');
  layer.className = 'atlas-places';
  layer.hidden = true;
  layer.innerHTML = `<div class="lx-map-type" hidden aria-hidden="true"></div>
    <div class="lx-counts" hidden aria-hidden="true"></div>
    <div class="lx-regions" hidden></div>
    <section class="atlas-places-picker" aria-labelledby="atlas-places-heading" hidden>
      <header><h2 id="atlas-places-heading" aria-live="polite"></h2>
        <button type="button" aria-label="Close places list">×</button></header>
      <div class="atlas-places-results"></div>
    </section>`;
  document.body.append(layer);
  const find = selector => layer.querySelector(selector);
  const picker = find('.atlas-places-picker');
  const results = find('.atlas-places-results');
  const clusters = globeClusters(find('.lx-counts'), world);
  const regions = regionLabels(find('.lx-regions'), world, sites);
  const labels = mapType(find('.lx-map-type'), world, countries);
  let enabled = false, available = false, currentCountry, currentIndex;

  function closeList(restore) {
    if (picker.hidden) return;
    picker.hidden = true;
    clusters.highlight(null);
    results.replaceChildren();
    if (restore) toggle.focus({ preventScroll: true });
  }

  function choose(index) {
    closeList(false);
    const site = sites[index];
    onSelect(site.country, site.index);
  }

  function offer(hits, browse = false) {
    if (!hits?.length) return false;
    if (!browse && hits.length === 1) {
      choose(hits[0].index);
      return true;
    }
    clusters.highlight(browse ? null : hits);
    picker.hidden = false;
    // A badge is anchored at one catalogue site. Sort all other members by
    // great-circle distance from it, even near the poles or date line.
    const origin = sites[hits[0].index].landmark;
    const anchor = latLonToVec3(origin.lat, origin.lon, 1);
    const ordered = browse ? hits : hits.map(({ index }) => {
      const { lat, lon } = sites[index].landmark;
      return { index, km: anchor.angleTo(latLonToVec3(lat, lon, 1)) * 6371 };
    }).sort((a, b) => a.km - b.km);
    find('h2').textContent = hits.length + (browse ? ' places in view' : ' places by distance from ' + landmarkCaption(origin.name.split(' — ')[0], 30));
    results.replaceChildren(...ordered.map(({ index, km }) => {
      const { country, landmark } = sites[index];
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.place = index;
      button.textContent = landmark.name;
      const subtitle = document.createElement('small');
      subtitle.textContent = country.name + (browse ? '' : index === hits[0].index ? ' · Starting point' :
        ' · ' + Math.round(km).toLocaleString() + ' km away');
      button.append(subtitle);
      return button;
    }));
    results.scrollTop = 0;
    results.firstChild.focus({ preventScroll: true });
    return true;
  }

  function browseVisible() {
    const { width, height, projections } = world;
    const hits = [];
    for (let i = 0; i < sites.length; i++) {
      const x = projections[2 * i], y = projections[2 * i + 1];
      if (x >= 0 && x < width && y >= 0 && y < height) {
        hits.push({ index: i, d: (x - width / 2) ** 2 + (y - height / 2) ** 2 });
      }
    }
    offer(hits.sort((a, b) => a.d - b.d), true);
  }

  function update(allowed, country, index) {
    if (available !== !!allowed) {
      available = !!allowed;
      toggle.hidden = !available;
    }
    const active = available && enabled;
    if (world.dots.visible !== active) {
      layer.hidden = !active;
      world.dots.visible = active;
      document.body.classList.toggle('atlas-places-active', active);
      if (!active) closeList(false);
    }
    if (currentCountry !== country || currentIndex !== index) {
      currentCountry = country;
      currentIndex = index;
      const iso = country?.iso2 || country;
      world.index = iso ? sites.findIndex(s => s.country.iso2 === iso && s.index === index) : -1;
      world.dots.material.uniforms.selected.value = world.index;
    }
    if (!active) return;
    world.projectMarkers();
    const regional = world.distance <= 6;
    // Clear the outgoing mask before rendering the incoming level.
    if (regional) {
      clusters.draw(false);
      labels(true, regions(true));
    } else {
      regions(false);
      labels(false);
      clusters.draw(true);
    }
  }

  function setActive(value) {
    enabled = !!value;
    toggle.setAttribute('aria-checked', String(enabled));
    toggle.title = enabled ? 'Hide places · Down arrow to browse' : 'Show landmark markers on Earth';
    update(available, currentCountry, currentIndex);
  }

  function pick(x, y, touch) {
    if (layer.hidden) return false;
    if (touch) {
      const label = document.elementFromPoint(x,y)?.closest('[data-region]');
      if (label && layer.contains(label)) return pickLabel(label);
    }
    const hits = clusters.pick(x, y, touch) || world.hits(x, y, touch);
    if (offer(hits)) return true;
    if (picker.hidden) return false;
    closeList(true);
    return true;
  }

  toggle.addEventListener('click', event => {
    setActive(!enabled);
    if (enabled && event.detail === 0) browseVisible();
  });
  toggle.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    event.stopPropagation();
    setActive(true);
    browseVisible();
  });
  find('header button').addEventListener('click', () => closeList(true));
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-place]');
    if (button) choose(Number(button.dataset.place));
  });
  const names = find('.lx-regions');
  function pickLabel(button) {
    const i = Number(button.dataset.region);
    return offer(world.hits(world.projections[2*i], world.projections[2*i+1], true));
  }
  names.addEventListener('click', event => {
    const button = event.target.closest('[data-region]');
    if (button) pickLabel(button);
  });
  names.addEventListener('pointerdown', onLabelTouch);
  names.addEventListener('wheel', event => {
    const button = event.target.closest('[data-region]');
    if (!button) return;
    const i = Number(button.dataset.region);
    onLabelWheel(event, world.projections[2*i], world.projections[2*i+1]);
  }, {passive:false});
  function onKey(event) {
    // The flight controller otherwise interprets Enter as "Scan nation".
    if ((event.key === 'Enter' || event.key === ' ') &&
        (event.target === toggle || layer.contains(event.target))) {
      event.stopPropagation();
      return;
    }
    if (picker.hidden) return;
    if (event.key === 'Escape') {
      event.stopPropagation();
      event.preventDefault();
      closeList(true);
    } else if (results.contains(event.target)) {
      const next = { ArrowDown: event.target.nextElementSibling, ArrowUp: event.target.previousElementSibling,
        Home: results.firstElementChild, End: results.lastElementChild }[event.key];
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.stopPropagation();
      event.preventDefault();
      next?.focus();
    }
  }
  window.addEventListener('keydown', onKey, true);

  return {
    update, pick, setActive,
    nearest: scenePicker(sites),
    get browsingList() { return !picker.hidden; },
    get enabled() { return enabled; },
    get active() { return !layer.hidden; },
    dispose() {
      setActive(false);
      window.removeEventListener('keydown', onKey, true);
      layer.remove();
      toggle.remove();
      world.dots.removeFromParent();
      world.dots.geometry.dispose();
      world.dots.material.dispose();
    }
  };
}

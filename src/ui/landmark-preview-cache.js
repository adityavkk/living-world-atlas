import { PCFSoftShadowMap, WebGLRenderTarget } from 'three';
import { LandmarkWorld } from '../globe/landmark-world.js';

export function visitSites(countries) {
  return countries.flatMap(country => (country.landmarks || []).map((landmark, i) => ({
    country, landmark, i
  })));
}

// The journal owns at most one speculative scene. Navigation either takes
// ownership of that exact scene (even mid-build) or cancels and releases it.
export class JournalPreview {
  schedule(globe, countries, country, index, night) {
    const site = country?.landmarks?.[index];
    if (this.site === site) return;
    this.clear();
    if (!site || !window.requestIdleCallback || !globe?.renderer || navigator.deviceMemory <= 2) return;
    this.site = site;
    const prepare = () => {
      const sites = visitSites(countries);
      const id = sites.findIndex(s => s.landmark === site);
      if (id < 0) return;
      const world = this.world = new LandmarkWorld(globe, sites, night);
      const parts = world.siteSteps(id);
      world.preparing = { index:id, parts };
      const advance = () => {
        const step = parts.next();
        if (!step.done) return later(advance);
        world.preparing = null;
        world.cache.set(id, step.value);
        // Let the globe draw between program compilation, texture uploads
        // and the first reflection. Every stage leaves the renderer usable.
        const warm = stages => {
          const stage = stages.shift();
          later(() => {
            primeView(globe.renderer, world, step.value, stage);
            if (stages.length) warm(stages);
            else if (stage === 'planet') {
              this.timer = setTimeout(() => warm(['map', 'mirror', 'street']), 300);
            }
          });
        };
        warm(['screen', 'offscreen', 'planet']);
      };
      later(advance);
    };
    const later = fn => {
      this.idle = requestIdleCallback(deadline => {
        if (this.site !== site) return;
        if (deadline.timeRemaining() < 5) return later(fn);
        try { fn(); } catch (error) {
          this.clear();
          console.warn('Could not prepare landmark in advance',error);
        }
      });
    };
    this.timer = setTimeout(() => later(prepare), 320);
  }

  take(site) {
    const world = site === this.site ? this.world : null;
    if (world) this.world = null;
    this.clear();
    return world;
  }

  clear() {
    clearTimeout(this.timer);
    if (this.idle) cancelIdleCallback(this.idle);
    this.world?.dispose();
    this.site = this.world = this.idle = null;
  }
}

// Draw into a private target to prime the district and its water reflection
// without touching the live globe's framebuffer, camera or shadow settings.
function primeView(renderer, world, entry, stage) {
  const target = renderer.getRenderTarget();
  const {enabled, type} = renderer.shadowMap;
  const buffer = new WebGLRenderTarget(2,2);
  const {scene, camera, site, quality, mirror} = world;
  try {
    renderer.shadowMap.enabled = world.sun.castShadow = quality.level > 0;
    renderer.shadowMap.type = PCFSoftShadowMap;
    camera.position.set(0,.38,.58);
    camera.lookAt(0,.08,0);
    camera.updateMatrixWorld();
    site.add(entry.root);
    if (stage === 'screen') return renderer.compile(scene,camera);
    renderer.setRenderTarget(buffer);
    if (stage === 'offscreen') return renderer.compile(scene,camera);
    if (stage === 'planet') {
      renderer.shadowMap.enabled = false;
      const {earthMesh, scene:planet} = world.route;
      if (earthMesh) renderer.compile(earthMesh,camera,planet);
      return;
    }
    if (stage === 'map') {
      renderer.setRenderTarget(world.route.buffer);
      renderer.shadowMap.enabled = false;
      return renderer.render(world.route.scene, world.route.camera);
    }
    if (stage === 'mirror') return mirror.draw(renderer,scene,camera,entry.land.surface,quality.level);
    renderer.render(scene,camera);
    world.prepared = true;
  } finally {
    site.remove(entry.root);
    renderer.setRenderTarget(target);
    Object.assign(renderer.shadowMap,{enabled,type});
    buffer.dispose();
  }
}

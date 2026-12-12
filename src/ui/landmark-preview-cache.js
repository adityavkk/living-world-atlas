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
        later(() => {
          primeView(globe.renderer, world, step.value, true);
          // Give parallel GPU compilers time to finish linking before the
          // first draw reads uniforms. Cancel this work on any navigation.
          this.timer = setTimeout(() => later(() => primeView(globe.renderer, world, step.value)), 300);
        });
      };
      later(advance);
    };
    const later = fn => {
      this.idle = requestIdleCallback(() => {
        if (this.site !== site) return;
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
function primeView(renderer, world, entry, compileOnly = false) {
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
    if (compileOnly) {
      renderer.compile(scene,camera);
      renderer.setRenderTarget(buffer);
      renderer.compile(scene,camera);
      renderer.shadowMap.enabled = false;
      const {earthMesh, scene:planet} = world.route;
      if (earthMesh) renderer.compile(earthMesh,camera,planet);
      return;
    }
    // Exercise the same sRGB attachment as the cloud pass before the
    // flight. Some drivers only build the final pipeline at first draw.
    renderer.setRenderTarget(world.route.buffer);
    renderer.shadowMap.enabled = false;
    renderer.render(world.route.scene, world.route.camera);
    renderer.shadowMap.enabled = quality.level > 0;
    renderer.setRenderTarget(buffer);
    mirror.draw(renderer,scene,camera,entry.land.surface,quality.level);
    renderer.render(scene,camera);
    world.prepared = true;
  } finally {
    site.remove(entry.root);
    renderer.setRenderTarget(target);
    Object.assign(renderer.shadowMap,{enabled,type});
    buffer.dispose();
  }
}

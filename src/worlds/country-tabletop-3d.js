// Interactive 3D Extruded Living Country Island Controller
// Manages Three.js renderer lifecycle, orbit camera, raycast tap-to-inspect, Golden Hour /
// Lantern Night lighting transitions, and 60 FPS ambient animation loop.

import * as THREE from 'three';
import { clamp, buildCountryIslandScene } from './tabletop-3d-island.js';

const DPR_CAP = 1.75;

export class CountryTabletop3D {
  constructor({ onSelectVignette = null } = {}) {
    this.onSelectVignette = onSelectVignette;
    this.hostEl = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;

    this.rootGroup = null;
    this.worldGroup = null;
    this.waterMesh = null;
    this.waterMat = null;

    this.pickables = [];
    this.animatedBirds = [];
    this.animatedClouds = [];
    this.animatedBoats = [];
    this.animatedTrain = null;
    this.floatingLanterns = [];
    this._lanternGeos = null;
    this._lanternGlowTex = null;
    this.lanternMaterials = [];
    this.nightMaterials = [];
    this.activeLandmarks = [];
    this.ripples = [];

    this._yaw = -0.35;
    this._pitch = 0.58;
    this._zoom = 1.0;
    this._velYaw = 0;
    this._dragging = false;
    this._dragMoved = false;
    this._downX = 0;
    this._downY = 0;
    this._lastX = 0;
    this._lastY = 0;

    this._nightMode = false;
    this._nightFactor = 0;
    this._running = false;
    this._rafId = 0;
    this._lastNow = 0;
    this._elapsed = 0;
    this._countryIso2 = null;

    this._raycaster = new THREE.Raycaster();
    this._pointerNdc = new THREE.Vector2();
    this._resizeObserver = null;

    this._boundPointerDown = this._onPointerDown.bind(this);
    this._boundPointerMove = this._onPointerMove.bind(this);
    this._boundPointerUp = this._onPointerUp.bind(this);
    this._boundWheel = this._onWheel.bind(this);
    this._boundTick = this._tick.bind(this);
  }

  _ensureScene() {
    if (this.renderer) return;
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.domElement.className = 'lw-3d-canvas';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1.4, 0.1, 35);

    this.hemiLight = new THREE.HemisphereLight(0xffe9b5, 0x677c88, 1.18);
    this.keyLight = new THREE.DirectionalLight(0xffcf78, 2.24);
    this.keyLight.position.set(3.4, 4.8, 3.8);
    this.rimLight = new THREE.DirectionalLight(0xff9e44, 1.08);
    this.rimLight.position.set(-4.2, 2.6, -3.5);
    this.scene.add(this.hemiLight, this.keyLight, this.rimLight);

    this.rootGroup = new THREE.Group();
    this.worldGroup = new THREE.Group();
    this.rootGroup.add(this.worldGroup);
    this.scene.add(this.rootGroup);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this._boundPointerDown);
    window.addEventListener('pointermove', this._boundPointerMove);
    window.addEventListener('pointerup', this._boundPointerUp);
    window.addEventListener('pointercancel', this._boundPointerUp);
    dom.addEventListener('wheel', this._boundWheel, { passive: false });
  }

  mount(hostEl) {
    if (!hostEl) return;
    this._ensureScene();
    if (this.hostEl !== hostEl) {
      this.hostEl = hostEl;
      hostEl.innerHTML = '';
      hostEl.appendChild(this.renderer.domElement);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      if (typeof ResizeObserver !== 'undefined') {
        this._resizeObserver = new ResizeObserver(() => this.resize());
        this._resizeObserver.observe(hostEl);
      }
    }
    this.resize();
  }

  resize() {
    if (!this.hostEl || !this.renderer || !this.camera) return;
    const rect = this.hostEl.getBoundingClientRect();
    const w = Math.max(160, Math.round(rect.width));
    const h = Math.max(160, Math.round(rect.height));
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setNightMode(isNight) { this._nightMode = Boolean(isNight); }
  getNightMode() { return this._nightMode; }

  _clearWorld() {
    for (const lm of this.activeLandmarks) {
      if (Array.isArray(lm?.nightMaterials)) {
        for (const mat of lm.nightMaterials) {
          if (mat && mat.userData?.sharedAsset === false) {
            try { mat.dispose(); } catch {}
          }
        }
      }
    }
    this.activeLandmarks = [];
    this.pickables = [];
    this.animatedBirds = [];
    this.animatedClouds = [];
    this.animatedBoats = [];
    this.animatedTrain = null;
    for (const fl of this.floatingLanterns) {
      try { fl.mat?.dispose?.(); } catch {}
      try { fl.capMat?.dispose?.(); } catch {}
      try { fl.haloMat?.dispose?.(); } catch {}
    }
    this.floatingLanterns = [];
    if (this._lanternGlowTex) {
      try { this._lanternGlowTex.dispose(); } catch {}
      this._lanternGlowTex = null;
    }
    if (this._lanternGeos) {
      for (const g of this._lanternGeos) {
        try { g?.dispose?.(); } catch {}
      }
      this._lanternGeos = null;
    }
    this.lanternMaterials = [];
    this.nightMaterials = [];
    this.ripples = [];

    if (this.worldGroup) {
      while (this.worldGroup.children.length > 0) {
        const ch = this.worldGroup.children.pop();
        this.worldGroup.remove(ch);
        if (ch.userData?.ownGeometry) ch.geometry?.dispose?.();
        if (ch.userData?.ownMaterial) {
          ch.material?.map?.dispose?.();
          ch.material?.dispose?.();
        }
      }
    }
  }

  loadCountryWorld(country, geoEntry, worldPack) {
    this._ensureScene();
    this._clearWorld();
    this._countryIso2 = country?.iso2 || null;

    const built = buildCountryIslandScene(this.worldGroup, country, geoEntry, worldPack);
    this.waterMesh = built.waterMesh;
    this.waterMat = built.waterMat;
    this.activeLandmarks = built.activeLandmarks;
    this.pickables = built.pickables;
    this.animatedBirds = built.animatedBirds;
    this.animatedClouds = built.animatedClouds;
    this.animatedBoats = built.animatedBoats;
    this.animatedTrain = built.animatedTrain;
    this.floatingLanterns = built.floatingLanterns;
    this._lanternGeos = built.lanternGeos;
    this._lanternGlowTex = built.lanternGlowTex;
    this.lanternMaterials = built.lanternMaterials;
    this.nightMaterials = built.nightMaterials;

    this._yaw = -0.35;
    this._pitch = 0.58;
    this._zoom = 1.0;
    this._velYaw = 0.08;
    this._updateCamera();
  }

  _spawnRipple(x, y, z) {
    const geo = new THREE.RingGeometry(0.12, 0.16, 28);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xf7d682,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y + 0.03, z);
    mesh.userData = { ownGeometry: true, ownMaterial: true };
    this.worldGroup.add(mesh);
    this.ripples.push({ mesh, age: 0, dur: 0.65 });
  }

  _onPointerDown(e) {
    if (!this._running) return;
    this._dragging = true;
    this._dragMoved = false;
    this._downX = e.clientX;
    this._downY = e.clientY;
    this._lastX = e.clientX;
    this._lastY = e.clientY;
    this._velYaw = 0;
  }

  _onPointerMove(e) {
    if (!this._dragging || !this._running) return;
    const dx = e.clientX - this._lastX;
    const dy = e.clientY - this._lastY;
    this._lastX = e.clientX;
    this._lastY = e.clientY;
    if (Math.hypot(e.clientX - this._downX, e.clientY - this._downY) > 6) this._dragMoved = true;
    this._yaw -= dx * 0.0085;
    this._pitch = clamp(this._pitch + dy * 0.006, 0.28, 1.22);
    this._velYaw = -dx * 0.0055;
  }

  _onPointerUp(e) {
    if (!this._dragging) return;
    const wasTap = !this._dragMoved;
    this._dragging = false;
    if (wasTap && this._running && this.renderer?.domElement) {
      this._handleTapPick(e.clientX, e.clientY);
    }
  }

  _onWheel(e) {
    if (!this._running) return;
    e.preventDefault();
    this._zoom = clamp(this._zoom + e.deltaY * 0.001, 0.68, 1.55);
  }

  _handleTapPick(clientX, clientY) {
    if (!this.pickables.length || !this.renderer) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this._pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this._pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this._raycaster.setFromCamera(this._pointerNdc, this.camera);

    const hits = this._raycaster.intersectObjects(this.pickables.map((p) => p.meshRoot), true);
    if (hits.length > 0) {
      let cur = hits[0].object;
      while (cur && !cur.userData?.vignette && cur.parent) cur = cur.parent;
      const picked = this.pickables.find((p) => p.meshRoot === cur);
      if (picked) {
        picked.bounceT = 1.0;
        this._spawnRipple(picked.meshRoot.position.x, picked.baseY, picked.meshRoot.position.z);
        this.onSelectVignette?.(picked.vignette);
      }
    }
  }

  triggerFocusLandmark(landmarkIndex) {
    const found = this.pickables.find((p) => p.vignette?.landmarkIndex === landmarkIndex) || this.pickables[0];
    if (!found) return;
    found.bounceT = 1.0;
    this._spawnRipple(found.meshRoot.position.x, found.baseY, found.meshRoot.position.z);
  }

  _updateCamera() {
    if (!this.camera) return;
    const dist = 3.72 * this._zoom;
    const cx = Math.cos(this._pitch) * Math.sin(this._yaw) * dist;
    const cy = Math.sin(this._pitch) * dist + 0.10;
    const cz = Math.cos(this._pitch) * Math.cos(this._yaw) * dist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(0, 0.14, 0);
  }

  _updateLighting(dt) {
    const target = this._nightMode ? 1 : 0;
    this._nightFactor += (target - this._nightFactor) * Math.min(1, dt * 4.5);
    const n = this._nightFactor;

    this.hemiLight.color.setRGB(1.0 - n * 0.66, 0.91 - n * 0.48, 0.71 + n * 0.10);
    this.hemiLight.intensity = 1.18 - n * 0.62;
    this.keyLight.color.setRGB(1.0 - n * 0.46, 0.81 - n * 0.24, 0.47 + n * 0.46);
    this.keyLight.intensity = 2.24 - n * 1.32;
    this.rimLight.color.setRGB(1.0, 0.62 + n * 0.08, 0.27 + n * 0.08);
    this.rimLight.intensity = 1.08 + n * 0.34;

    if (this.waterMat) {
      this.waterMat.color.setRGB(1.0 - n * 0.68, 1.0 - n * 0.56, 1.0 - n * 0.30);
      this.waterMat.emissive?.setRGB?.(n * 0.04, n * 0.08, n * 0.16);
    }
    for (const mat of this.lanternMaterials) mat.emissiveIntensity = 0.45 + n * 2.4;
    for (const mat of this.nightMaterials) {
      const dayE = mat.userData?.dayEmissive ?? 0.25;
      const nightE = mat.userData?.nightEmissive ?? 2.15;
      mat.emissiveIntensity = dayE + (nightE - dayE) * n;
    }
  }

  _tick(now) {
    if (!this._running) return;
    this._rafId = requestAnimationFrame(this._boundTick);

    const reduced = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    const rawDt = Math.min(0.05, Math.max(0.004, (now - (this._lastNow || now)) / 1000));
    const dt = reduced ? 0.0001 : rawDt;
    this._lastNow = now;
    if (!reduced) this._elapsed += rawDt;

    if (!this._dragging && !reduced) {
      this._yaw += (this._velYaw + 0.09) * rawDt;
      this._velYaw *= Math.exp(-3.8 * rawDt);
    }

    this._updateCamera();
    this._updateLighting(rawDt);

    for (const p of this.pickables) {
      if (p.bounceT > 0) {
        p.bounceT = Math.max(0, p.bounceT - dt * 2.4);
        p.meshRoot.scale.setScalar(1 + Math.sin(p.bounceT * Math.PI) * 0.22);
        p.meshRoot.position.y = p.baseY + Math.sin(p.bounceT * Math.PI) * 0.09;
      }
    }

    for (const b of this.animatedBoats) {
      const a = b.phase + this._elapsed * b.speed;
      b.mesh.position.set(Math.cos(a) * b.orbitR, 0.008 + Math.sin(this._elapsed * 2.4 + b.phase) * 0.008, Math.sin(a) * b.orbitR);
      b.mesh.rotation.y = -a + Math.PI / 2;
      b.mesh.rotation.z = Math.sin(this._elapsed * 2.1 + b.phase) * 0.07;
    }

    if (this.animatedTrain) {
      const t = this._elapsed * 0.42;
      const x = Math.cos(t) * this.animatedTrain.rx;
      const z = Math.sin(t) * this.animatedTrain.rz;
      this.animatedTrain.mesh.position.set(x, this.animatedTrain.y, z);
      this.animatedTrain.mesh.rotation.y = Math.atan2(-Math.cos(t) * this.animatedTrain.rz, -Math.sin(t) * this.animatedTrain.rx);
    }

    for (const c of this.animatedClouds) {
      const a = c.angle + this._elapsed * c.speed;
      c.mesh.position.set(Math.cos(a) * c.dist, c.baseY + Math.sin(this._elapsed * 0.9 + c.angle) * 0.03, Math.sin(a) * c.dist);
    }

    for (const b of this.animatedBirds) {
      const a = b.angle + this._elapsed * b.speed;
      b.mesh.position.set(Math.cos(a) * b.dist, b.y + Math.sin(this._elapsed * 2 + b.flapOffset) * 0.04, Math.sin(a) * b.dist);
      b.mesh.rotation.y = -a + Math.PI / 2;
      const flap = Math.sin(this._elapsed * 8.5 + b.flapOffset) * 0.42;
      if (b.mesh.userData.leftWing) b.mesh.userData.leftWing.rotation.z = flap;
      if (b.mesh.userData.rightWing) b.mesh.userData.rightWing.rotation.z = -flap;
    }

    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.age += dt;
      const u = rp.age / rp.dur;
      if (u >= 1) {
        this.worldGroup.remove(rp.mesh);
        rp.mesh.geometry?.dispose?.();
        rp.mesh.material?.dispose?.();
        this.ripples.splice(i, 1);
      } else {
        rp.mesh.scale.setScalar(1 + u * 2.8);
        rp.mesh.material.opacity = (1 - u) * 0.85;
      }
    }

    const nf = this._nightFactor;
    for (const fl of this.floatingLanterns) {
      fl.mat.opacity = Math.max(0, (nf - 0.08) * 1.08);
      if (fl.capMat) fl.capMat.opacity = Math.max(0, (nf - 0.12) * 1.05);
      if (fl.haloMat) fl.haloMat.opacity = Math.max(0, (nf - 0.08) * 0.88);
      const a = fl.angle + this._elapsed * 0.14;
      fl.mesh.position.set(
        Math.cos(a) * fl.dist,
        fl.baseY + Math.sin(this._elapsed * 1.4 + fl.phase) * 0.08,
        Math.sin(a) * fl.dist
      );
    }

    this.renderer.render(this.scene, this.camera);
  }

  resume() {
    if (this._running) return;
    this._running = true;
    this._lastNow = performance.now();
    this.resize();
    this._rafId = requestAnimationFrame(this._boundTick);
  }

  pause() {
    this._running = false;
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = 0;
    }
  }

  dispose() {
    this.pause();
    this._clearWorld();
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this.renderer?.domElement) {
      this.renderer.domElement.removeEventListener('pointerdown', this._boundPointerDown);
      this.renderer.domElement.removeEventListener('wheel', this._boundWheel);
    }
    window.removeEventListener('pointermove', this._boundPointerMove);
    window.removeEventListener('pointerup', this._boundPointerUp);
    window.removeEventListener('pointercancel', this._boundPointerUp);
    this.renderer?.dispose?.();
    this.renderer = null;
  }
}

import * as THREE from 'three';
import { batchTurntable } from '../globe/models/batching.js';
import { createLandmarkModel, createBiomePlinth } from '../globe/landmark-models.js';
import {
  BASE_EMISSIVE_INTENSITY,
  CAMERA_FOV,
  SIN_ELEV,
  COS_ELEV,
  TAN_HALF_FOV_Y,
  DEFAULT_PLINTH_RADIUS,
  DEFAULT_PLINTH_BOTTOM_Y,
  DAY_KEY_COLOR,
  NIGHT_KEY_COLOR,
  DAY_HEMI_SKY,
  NIGHT_HEMI_SKY,
  DAY_HEMI_GROUND,
  NIGHT_HEMI_GROUND,
  DAY_FILL_COLOR,
  NIGHT_FILL_COLOR,
  DAY_RIM_COLOR,
  NIGHT_RIM_COLOR,
  NIGHT_AURA_TINT,
  BIOME_AURA_COLORS,
  DEFAULT_AURA_HEX,
  POP_DURATION_MS,
  DIORAMA_DPR_CAP,
  DIORAMA_DPR_CAP_COMPACT,
  COMPACT_VIEWPORT_BREAKPOINT,
  HERO_SHOWCASE_YAW,
  clamp,
  lerp,
  resolveBiomeKey,
  measurePlinthBounds,
  safeModelInfo,
  createContactShadowTexture,
  createPlinthAuraTexture
} from './diorama-settings.js';

export const studioMethods = {
  // ---------------------------------------------------------------------------
  // Lazy Single WebGL Context & Studio Scene Setup
  // ---------------------------------------------------------------------------

  _computeTargetDpr() {
    if (typeof window === 'undefined') return 1;
    const viewportW = window.innerWidth || COMPACT_VIEWPORT_BREAKPOINT;
    const viewportCap = viewportW >= COMPACT_VIEWPORT_BREAKPOINT
      ? DIORAMA_DPR_CAP
      : DIORAMA_DPR_CAP_COMPACT;
    const cap = this._hasCustomDprMax ? Math.min(this._dprMax, viewportCap) : viewportCap;
    return Math.min(window.devicePixelRatio || 1, cap);
  },

  _ensureRenderer() {
    if (this._renderer && this._webglReady) return true;
    if (this._webglAttempted && !this._webglReady) return false;
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      this._webglAttempted = true;
      this._webglReady = false;
      return false;
    }

    this._webglAttempted = true;

    try {
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        stencil: false,
        powerPreference: 'default'
      });

      this._dpr = this._computeTargetDpr();
      renderer.setPixelRatio(this._dpr);
      renderer.setSize(this._width, this._height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const dom = renderer.domElement;
      dom.className = 'landmark-diorama-canvas';
      dom.style.width = '100%';
      dom.style.height = '100%';
      dom.style.display = 'block';
      dom.style.touchAction = 'pan-y';
      dom.style.userSelect = 'none';
      dom.style.webkitUserSelect = 'none';
      dom.style.webkitTouchCallout = 'none';
      dom.style.cursor = 'grab';
      dom.style.outline = 'none';
      dom.tabIndex = 0;
      dom.setAttribute('role', 'img');
      dom.setAttribute('aria-label', 'Interactive 3D landmark diorama — drag horizontally to rotate, tap to bounce');

      dom.addEventListener('pointerdown', this._onPointerDown, { passive: true });
      dom.addEventListener('pointermove', this._onPointerMove, { passive: true });
      dom.addEventListener('pointerup', this._onPointerUp, { passive: true });
      dom.addEventListener('pointercancel', this._onPointerCancel, { passive: true });
      dom.addEventListener('lostpointercapture', this._onLostPointerCapture, { passive: true });
      dom.addEventListener('keydown', this._onKeyDown);
      dom.addEventListener('webglcontextlost', this._onContextLost, false);
      dom.addEventListener('webglcontextrestored', this._onContextRestored, false);

      this._renderer = renderer;
      this._initStudioScene();
      this._webglReady = true;
      this._contextLost = false;
      return true;
    } catch {
      this._renderer = null;
      this._webglReady = false;
      this._contextLost = false;
      return false;
    }
  },

  _initStudioScene() {
    this._scene = new THREE.Scene();

    const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
    this._camera = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 20);

    // Warm museum gallery lighting rig (key + luminous hemisphere + cool front-fill + golden rim)
    this._keyLight = new THREE.DirectionalLight(0xfff6e2, 2.0);
    this._keyLight.position.set(1.45, 2.25, 1.65);
    this._keyLight.castShadow = true;
    const shadow = this._keyLight.shadow;
    shadow.mapSize.set(512, 512);
    Object.assign(shadow.camera, { left: -0.27, right: 0.27, bottom: -0.27, top: 0.39, near: 2.5, far: 3.6 });
    shadow.camera.updateProjectionMatrix();
    shadow.bias = -0.0003;
    shadow.normalBias = 0.0007;
    this._scene.add(this._keyLight);

    this._hemiLight = new THREE.HemisphereLight(0xf2f7ff, 0xbd9677, 1.15);
    this._scene.add(this._hemiLight);

    this._fillLight = new THREE.DirectionalLight(0xd8e8ff, 0.55);
    this._fillLight.position.set(-1.05, 0.72, 1.85);
    this._scene.add(this._fillLight);

    this._rimLight = new THREE.DirectionalLight(0xffe1a8, 0.72);
    this._rimLight.position.set(-1.35, 1.15, -1.65);
    this._scene.add(this._rimLight);

    // Subtle warm monument spill that gently wakes in moonlit night mode
    this._nightGlowLight = new THREE.PointLight(0xffbe6b, 0, 0.95, 2);
    this._nightGlowLight.position.set(0, 0.13, 0.29);
    this._scene.add(this._nightGlowLight);

    // Diorama stage hierarchy
    this._stageGroup = new THREE.Group();
    this._stageGroup.name = 'diorama-stage';
    this._scene.add(this._stageGroup);

    // Soft glowing ambient plinth aura ring (owned by viewer)
    this._auraTexture = createPlinthAuraTexture();
    const auraGeo = new THREE.PlaneGeometry(1, 1);
    const auraMat = new THREE.MeshBasicMaterial({
      map: this._auraTexture,
      color: this._biomeAuraColor.clone(),
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this._auraMesh = new THREE.Mesh(auraGeo, auraMat);
    this._auraMesh.rotation.x = -Math.PI * 0.5;
    this._auraMesh.position.y = this._plinthBounds.bottomY + 0.006;
    const initAuraScale = this._plinthBounds.radius * 2.95;
    this._auraMesh.scale.set(initAuraScale, initAuraScale, 1);
    this._auraMesh.renderOrder = 0;
    this._stageGroup.add(this._auraMesh);

    // Rotatable turntable holding plinth + shadow + miniature landmark
    this._turntableGroup = new THREE.Group();
    this._turntableGroup.name = 'diorama-turntable';
    this._turntableGroup.rotation.y = this._turntableYaw;
    this._stageGroup.add(this._turntableGroup);

    this._plinthSlot = new THREE.Group();
    this._plinthSlot.name = 'diorama-plinth-slot';
    this._turntableGroup.add(this._plinthSlot);

    // Subtle floating contact shadow ring seated on top of the biome plinth (owned by viewer)
    this._shadowTexture = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: this._shadowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    this._shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    this._shadowMesh.rotation.x = -Math.PI * 0.5;
    this._shadowMesh.position.y = 0.0025;
    this._shadowMesh.scale.set(0.28, 0.28, 1);
    this._shadowMesh.renderOrder = 1;
    this._turntableGroup.add(this._shadowMesh);

    this._modelSlot = new THREE.Group();
    this._modelSlot.name = 'diorama-model-slot';
    this._turntableGroup.add(this._modelSlot);

    this._applyLighting(this._nightBlend);
    this._applyCamera(true);
  },

  // ---------------------------------------------------------------------------
  // Model & Biome Plinth Swapping (Zero Shared-Asset Disposal!)
  // ---------------------------------------------------------------------------

  _clearGroupChildren(group) {
    if (!group) return;
    group.traverse(mesh => {
      if (!mesh.isMesh) return;
      if (!mesh.geometry.userData.sharedAsset) mesh.geometry.dispose();
      if (!mesh.material.userData.sharedAsset) mesh.material.dispose();
    });
    group.clear();
  },

  _restoreNightMaterialsToBase() {
    if (!Array.isArray(this._nightMaterials) || this._nightMaterials.length === 0) return;
    for (const mat of this._nightMaterials) {
      if (!mat || !('emissiveIntensity' in mat)) continue;
      if (BASE_EMISSIVE_INTENSITY.has(mat)) {
        mat.emissiveIntensity = BASE_EMISSIVE_INTENSITY.get(mat);
      }
    }
  },

  _buildSceneForCurrentLandmark({ animatePop = true } = {}) {
    if (!this._webglReady || !this._turntableGroup) return;

    const biome = resolveBiomeKey(this._landmark, this._country);
    const auraHex = BIOME_AURA_COLORS[biome] ?? DEFAULT_AURA_HEX;
    this._biomeAuraColor.setHex(auraHex);

    // 1. Swap biome plinth if biome changed or not yet populated
    if (biome !== this._currentBiome || this._plinthSlot.children.length === 0) {
      this._clearGroupChildren(this._plinthSlot);
      let builtPlinth = null;
      try {
        const plinth = createBiomePlinth(biome, this._country, { detail: 'diorama' });
        if (plinth && plinth.isObject3D) {
          this._plinthSlot.add(batchTurntable(plinth));
          builtPlinth = plinth;
        }
      } catch {
        // Guard against unexpected plinth construction errors
      }
      this._plinthBounds = measurePlinthBounds(builtPlinth);
      if (this._auraMesh) {
        this._auraMesh.position.y = this._plinthBounds.bottomY + 0.006;
        const auraScale = this._plinthBounds.radius * 2.95;
        this._auraMesh.scale.set(auraScale, auraScale, 1);
      }
      this._currentBiome = biome;
    }

    // 2. Restore previous model's pooled night materials before swapping
    this._restoreNightMaterialsToBase();
    this._clearGroupChildren(this._modelSlot);
    this._nightMaterials = [];

    // 3. Create new diorama landmark model via landmark-models.js
    let built = null;
    try {
      built = createLandmarkModel(this._landmark, this._country, { detail: 'diorama' });
    } catch {
      built = null;
    }

    if (built && built.group && built.group.isObject3D) {
      this._modelSlot.add(batchTurntable(built.group));
    }

    const fallbackInfo = safeModelInfo(this._landmark, this._country);
    this._modelMeta = {
      modelId: built?.modelId ?? fallbackInfo.modelId ?? null,
      archetype: built?.archetype ?? fallbackInfo.archetype ?? null,
      label: built?.label || fallbackInfo.label || this._landmark?.name || this._country?.name || 'Landmark',
      isBespoke: Boolean(built?.isBespoke ?? fallbackInfo.isBespoke)
    };

    const topY = Number.isFinite(built?.topY) && built.topY > 0.04 ? built.topY : 0.30;
    const radius = Number.isFinite(built?.radius) && built.radius > 0.02 ? built.radius : 0.11;
    this._modelBounds = { topY, radius };

    // Capture night materials & cache their authored daytime emissiveIntensity once
    if (Array.isArray(built?.nightMaterials)) {
      const seen = new Set();
      for (const mat of built.nightMaterials) {
        if (!mat || seen.has(mat) || !('emissiveIntensity' in mat)) continue;
        seen.add(mat);
        if (!BASE_EMISSIVE_INTENSITY.has(mat)) {
          const baseVal = Number.isFinite(mat.emissiveIntensity) ? mat.emissiveIntensity : 0;
          BASE_EMISSIVE_INTENSITY.set(mat, baseVal);
        }
        this._nightMaterials.push(mat);
      }
    }

    // Scale contact shadow neatly to model footprint while keeping inside the plinth top
    if (this._shadowMesh) {
      const shadowDiameter = clamp(radius * 2.45, 0.16, this._plinthBounds.radius * 1.72);
      this._shadowMesh.scale.set(shadowDiameter, shadowDiameter, 1);
    }

    // Update accessible canvas label with landmark name
    if (this._renderer?.domElement) {
      const title = this._modelMeta.label || 'Landmark';
      this._renderer.domElement.setAttribute(
        'aria-label',
        `${title} 3D miniature diorama — drag horizontally to spin, tap to bounce`
      );
    }

    // Recompute auto-framing for new model dimensions
    const isFirstModel = !this._hasHydratedModel;
    this._hasHydratedModel = true;
    this._updateCameraFramingTarget(isFirstModel);

    // Apply current lighting & night material glow immediately
    this._applyLighting(this._nightBlend);
    this._applyNightMaterials(this._nightBlend);

    // Reset bounce & kick off 360ms spring-pop entrance animation when swapping landmarks
    this._bounceAnim.active = false;
    this._yawVelocity = 0;
    this._turntableYaw = built && !built.isBespoke
      ? [0.27, -0.53, 0.64, -0.22, 0.46, -0.68][built.form] : HERO_SHOWCASE_YAW;

    if (animatePop) {
      this._popAnim.active = true;
      this._popAnim.startMs = performance.now();
      this._popAnim.durationMs = POP_DURATION_MS;
      this._modelSlot.scale.set(0.01, 0.01, 0.01);
    } else {
      this._popAnim.active = false;
      this._modelSlot.scale.set(1, 1, 1);
    }

    this._turntableGroup.rotation.y = this._turntableYaw;
    this._needsRender = true;
  },

  // ---------------------------------------------------------------------------
  // Auto-Framing Camera & Museum Studio Lighting
  // ---------------------------------------------------------------------------

  _computeTargetCameraPose() {
    const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
    const topY = clamp(this._modelBounds.topY || 0.30, 0.14, 0.65);
    const radius = clamp(this._modelBounds.radius || 0.11, 0.05, 0.32);
    const plinthRadius = clamp(this._plinthBounds?.radius || DEFAULT_PLINTH_RADIUS, 0.14, 0.34);
    const plinthBottomY = clamp(this._plinthBounds?.bottomY ?? DEFAULT_PLINTH_BOTTOM_Y, -0.14, -0.02);

    // Solve for the distance and look-at height where the back rim of the
    // summit at peak bounce and the near edge of the plinth both fit. The
    // projected high point is on the far side of a wide canyon or stadium.
    const topLimit = TAN_HALF_FOV_Y * 0.97;
    const bottomLimit = TAN_HALF_FOV_Y * 0.86;
    const topSlope = COS_ELEV / topLimit + SIN_ELEV;
    const bottomSlope = COS_ELEV / bottomLimit - SIN_ELEV;
    const summit = topY * 1.14 * topSlope + radius * (SIN_ELEV / topLimit - COS_ELEV);
    const foot = -plinthBottomY * bottomSlope + plinthRadius * (SIN_ELEV / bottomLimit + COS_ELEV);
    const idealTargetY = clamp((summit - foot) / (topSlope + bottomSlope), -0.04, 0.28);
    const distY = summit - idealTargetY * topSlope;
    const distBottom = foot + idealTargetY * bottomSlope;

    // Horizontal safety framing for narrower stages so plinth & wide facades never clip sideways
    const halfWidth = Math.max(plinthRadius * 1.08, radius * 1.18);
    const tanHalfFovX = TAN_HALF_FOV_Y * Math.max(aspect, 0.55);
    const fillX = 0.86;
    const distX = halfWidth / (tanHalfFovX * fillX) + plinthRadius * COS_ELEV * 0.35;

    const idealDist = clamp(Math.max(distY, distBottom, distX), 0.62, 1.85);
    return { dist: idealDist, targetY: idealTargetY };
  },

  _updateCameraFramingTarget(snapImmediately = false) {
    const { dist: idealDist, targetY: idealTargetY } = this._computeTargetCameraPose();

    this._camTargetDist = idealDist;
    this._camTargetTargetY = idealTargetY;

    if (snapImmediately) {
      this._camCurDist = idealDist;
      this._camCurTargetY = idealTargetY;
      this._camTransitionActive = false;
      this._applyCamera(true);
    } else {
      this._camTransitionActive =
        Math.abs(this._camCurDist - idealDist) > 0.002 ||
        Math.abs(this._camCurTargetY - idealTargetY) > 0.002;
    }
  },

  _applyCamera(updateProjection = false) {
    if (!this._camera) return;

    if (updateProjection) {
      const aspect = Math.max(this._width, 1) / Math.max(this._height, 1);
      if (Math.abs(this._camera.aspect - aspect) > 1e-4) {
        this._camera.aspect = aspect;
        this._camera.updateProjectionMatrix();
      }
    }

    const d = this._camCurDist;
    const targetY = this._camCurTargetY;
    this._camera.position.set(0, targetY + d * SIN_ELEV, d * COS_ELEV);
    this._camera.lookAt(0, targetY, 0);
  },

  _applyLighting(blend) {
    const t = clamp(blend, 0, 1);

    if (this._keyLight) {
      this._keyLight.color.copy(DAY_KEY_COLOR).lerp(NIGHT_KEY_COLOR, t);
      this._keyLight.intensity = lerp(2.35, 1.52, t);
    }

    if (this._hemiLight) {
      this._hemiLight.color.copy(DAY_HEMI_SKY).lerp(NIGHT_HEMI_SKY, t);
      this._hemiLight.groundColor.copy(DAY_HEMI_GROUND).lerp(NIGHT_HEMI_GROUND, t);
      this._hemiLight.intensity = lerp(1.10, 0.88, t);
    }

    if (this._fillLight) {
      this._fillLight.color.copy(DAY_FILL_COLOR).lerp(NIGHT_FILL_COLOR, t);
      this._fillLight.intensity = lerp(0.49, 0.52, t);
    }

    if (this._rimLight) {
      this._rimLight.color.copy(DAY_RIM_COLOR).lerp(NIGHT_RIM_COLOR, t);
      this._rimLight.intensity = lerp(1.34, 1.42, t);
    }

    if (this._nightGlowLight) {
      const hasGlowingWindows = this._nightMaterials.length > 0;
      this._nightGlowLight.intensity = t * (hasGlowingWindows ? 0.012 : 0.002);
    }

    if (this._renderer) {
      this._renderer.toneMappingExposure = lerp(1.12, 1.16, t);
    }

    if (this._auraMesh?.material) {
      this._tmpAuraColor.copy(this._biomeAuraColor).lerp(NIGHT_AURA_TINT, t * 0.45);
      this._auraMesh.material.color.copy(this._tmpAuraColor);
      const pulse = 1 + 0.06 * Math.sin(this._pulsePhase);
      this._auraMesh.material.opacity = lerp(0.16, 0.27, t) * pulse;
    }
  },

  _applyNightMaterials(blend) {
    if (!this._nightMaterials.length) return;
    const t = clamp(blend, 0, 1);
    for (const mat of this._nightMaterials) {
      if (!mat || !('emissiveIntensity' in mat)) continue;
      const base = BASE_EMISSIVE_INTENSITY.has(mat) ? BASE_EMISSIVE_INTENSITY.get(mat) : 0;
      const nightTarget = Math.max(base, mat.userData.nightEmissive ?? 1.15);
      mat.emissiveIntensity = lerp(base, nightTarget, t);
    }
  }
};

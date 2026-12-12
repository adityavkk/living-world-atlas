import * as THREE from 'three';
import { resolveLandmarkPlinthBiome, getLandmarkModelInfo } from '../globe/landmark-models.js';

// Remember each pooled material's authored daytime emissiveIntensity on first sight
// so night-mode glowing ramps never permanently mutate shared assets from landmark-models.js.
export const BASE_EMISSIVE_INTENSITY = new WeakMap();

export const DEG2RAD = Math.PI / 180;
export const CAMERA_FOV = 34;
export const CAMERA_ELEVATION_RAD = Math.PI / 7.5; // Reveal courtyards, riverbeds and planted terraces.
export const SIN_ELEV = Math.sin(CAMERA_ELEVATION_RAD);
export const COS_ELEV = Math.cos(CAMERA_ELEVATION_RAD);
export const TAN_HALF_FOV_Y = Math.tan((CAMERA_FOV * 0.5) * DEG2RAD);

export const DEFAULT_PLINTH_RADIUS = 0.210;
export const DEFAULT_PLINTH_BOTTOM_Y = -0.048;

// Warm Museum Gallery Day & Moonlit Night Lighting Palettes (pre-allocated for zero per-frame GC)
export const DAY_KEY_COLOR = new THREE.Color(0xfff6e2);
export const NIGHT_KEY_COLOR = new THREE.Color(0x9dbbff);
export const DAY_HEMI_SKY = new THREE.Color(0xf2f7ff);
export const NIGHT_HEMI_SKY = new THREE.Color(0x5875a9);
export const DAY_HEMI_GROUND = new THREE.Color(0xbd9677);
export const NIGHT_HEMI_GROUND = new THREE.Color(0x463c50);
export const DAY_FILL_COLOR = new THREE.Color(0xd8e8ff);
export const NIGHT_FILL_COLOR = new THREE.Color(0x7894ce);
export const DAY_RIM_COLOR = new THREE.Color(0xffe1a8);
export const NIGHT_RIM_COLOR = new THREE.Color(0x7aa8f5);
export const NIGHT_AURA_TINT = new THREE.Color(0x7aa8f5);

export const BIOME_AURA_COLORS = {
  tropical: 0x34d399,
  desert: 0xf5b962,
  savanna: 0xe8b04b,
  alpine: 0x8ec5ff,
  temperate: 0x7dd3a8,
  boreal: 0x67d0c4,
  mediterranean: 0xf0c27b,
  island: 0x38d9c0,
  steppe: 0xdcb879,
  arctic: 0x93d5ff
};

export const DEFAULT_AURA_HEX = 0xe5b869;

export const POP_DURATION_MS = 360;
export const BOUNCE_DURATION_MS = 460;
export const DIORAMA_DPR_CAP = 1.5;
export const DIORAMA_DPR_CAP_COMPACT = 1.6;
export const COMPACT_VIEWPORT_BREAKPOINT = 1024;
export const IDLE_FRAME_INTERVAL_MS = 0; // Follow display refresh while the globe has frame time to spare.
export const CONTENTION_RAF_GAP_MS = 17.5; // Main frame delta > 17.5ms (< 57.1 FPS) triggers immediate GPU contention backoff
export const CONTENTION_IDLE_INTERVAL_MS = 32; // Back off passive spin during camera flights or GPU contention.
export const CONTENTION_HOLD_MS = 650; // Hysteresis window so backoff persists across skipped frames until 60 FPS locks in
export const GLOBE_FLY_HOLD_MS = 1300; // Matches main globe flyToLatLon duration after country/landmark selection
export const GLOBE_INTERACT_HOLD_MS = 900; // Covers main globe drag/wheel + inertia settle
export const INERTIA_DAMPING = 4.2;
export const NIGHT_TRANSITION_SPEED = 3.2; // ~350–450ms smooth studio lighting transition
export const HERO_SHOWCASE_YAW = -0.32;

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function resolveBiomeKey(landmark, country) {
  const raw = country?.biome || country?.primaryBiome || landmark?.biome || 'temperate';
  return resolveLandmarkPlinthBiome(landmark, country, raw);
}

export function measurePlinthBounds(plinth) {
  if (!plinth || !plinth.isObject3D) {
    return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
  }
  try {
    plinth.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(plinth);
    if (box.isEmpty()) {
      return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
    }
    const rx = Math.max(Math.abs(box.min.x), Math.abs(box.max.x));
    const rz = Math.max(Math.abs(box.min.z), Math.abs(box.max.z));
    return {
      radius: clamp(Math.max(rx, rz), 0.14, 0.34),
      bottomY: clamp(box.min.y, -0.14, -0.02)
    };
  } catch {
    return { radius: DEFAULT_PLINTH_RADIUS, bottomY: DEFAULT_PLINTH_BOTTOM_Y };
  }
}

export function safeModelInfo(landmark, country) {
  try {
    if (typeof getLandmarkModelInfo === 'function') {
      const info = getLandmarkModelInfo(landmark, country);
      if (info && typeof info === 'object') {
        return {
          modelId: info.modelId || null,
          archetype: info.archetype || null,
          label: info.label || landmark?.name || country?.name || 'Landmark',
          isBespoke: Boolean(info.isBespoke)
        };
      }
    }
  } catch {
    // Fallback cleanly below
  }
  return {
    modelId: null,
    archetype: null,
    label: landmark?.name || country?.name || 'Landmark',
    isBespoke: false
  };
}

/**
 * Generates a soft anti-aliased radial contact-shadow CanvasTexture (128x128).
 * Owned by LandmarkDioramaViewer and disposed in viewer.dispose().
 */
export function createContactShadowTexture() {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, size * 0.04, half, half, half);
  grad.addColorStop(0.0, 'rgba(6, 10, 22, 0.54)');
  grad.addColorStop(0.42, 'rgba(6, 10, 22, 0.34)');
  grad.addColorStop(0.74, 'rgba(8, 13, 28, 0.12)');
  grad.addColorStop(1.0, 'rgba(8, 13, 28, 0.0)');

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft glowing museum turntable aura ring CanvasTexture (192x192).
 * Owned by LandmarkDioramaViewer and disposed in viewer.dispose().
 */
export function createPlinthAuraTexture() {
  if (typeof document === 'undefined') return null;
  const size = 192;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, size * 0.18, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
  grad.addColorStop(0.50, 'rgba(255, 255, 255, 0.06)');
  grad.addColorStop(0.64, 'rgba(255, 255, 255, 0.42)');
  grad.addColorStop(0.69, 'rgba(255, 255, 255, 0.72)');
  grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.28)');
  grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.07)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Evaluates the 360ms entrance spring-pop curve: 0.01 -> 1.10 -> 1.0.
 */
export function evalSpringPopScale(progress) {
  const t = clamp(progress, 0, 1);
  if (t >= 1) return 1;
  if (t < 0.62) {
    const u = t / 0.62;
    const ease = 1 - Math.pow(1 - u, 3);
    return 0.01 + 1.09 * ease;
  }
  const v = (t - 0.62) / 0.38;
  return 1.0 + 0.10 * Math.cos(v * Math.PI * 1.5) * Math.pow(1 - v, 1.35);
}

/**
 * Evaluates the tap spring-bounce curve: 1.0 -> 1.14 -> 0.96 -> 1.0 (C1-smooth).
 */
export function evalBounceScaleY(progress) {
  const t = clamp(progress, 0, 1);
  if (t >= 1) return 1;
  if (t < 0.32) {
    const u = t / 0.32;
    return 1.0 + 0.14 * Math.sin(u * Math.PI * 0.5);
  }
  if (t < 0.68) {
    const u = (t - 0.32) / 0.36;
    return 1.05 + 0.09 * Math.cos(u * Math.PI);
  }
  const u = (t - 0.68) / 0.32;
  return 0.98 - 0.02 * Math.cos(u * Math.PI);
}

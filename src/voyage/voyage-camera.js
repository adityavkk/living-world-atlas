import * as THREE from 'three';
import {
  GLOBE_RADIUS,
  latLonToVec3,
  vec3ToLatLon,
  haversineKm,
  compassBearing
} from '../globe/globe-engine.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

// CRITICAL SAFETY INVARIANT: strictly outside ATMO_RADIUS (10.65) so Rayleigh limb NEVER clips or inverts
export const MIN_CAMERA_RADIUS = GLOBE_RADIUS + 0.92; // 10.92

const FOLLOW_ZOOM_MIN = 0.75;
const FOLLOW_ZOOM_MAX = 4.2;
const FOLLOW_ZOOM_DEFAULT = 1.0;

const ORBIT_DIST_MIN = 11.5;
const ORBIT_DIST_MAX = 34.0;
const ORBIT_DIST_DEFAULT = 20.0;

const ORBIT_PITCH_MIN = -0.32;
const ORBIT_PITCH_MAX = 0.62;
const ORBIT_RELAX_IDLE_SEC = 2.2;
const ZOOM_OUT_ASCENT_COOLDOWN_MS = 1200;

const CRAFT_CAMERA_PROFILES = Object.freeze({
  ship: Object.freeze({
    backDist: 1.12,
    radialLift: 0.88,
    lookAhead: 1.45,
    lookMix: 0.36
  }),
  balloon: Object.freeze({
    backDist: 1.32,
    radialLift: 1.08,
    lookAhead: 1.65,
    lookMix: 0.36
  }),
  plane: Object.freeze({
    backDist: 1.48,
    radialLift: 1.04,
    lookAhead: 2.05,
    lookMix: 0.34
  }),
  satellite: Object.freeze({
    backDist: 2.2,
    radialLift: 1.6,
    lookAhead: 2.4,
    lookMix: 0.25
  })
});

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function wrapDeg(deg) {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

function wrapLon(lon) {
  let l = ((lon + 180) % 360 + 360) % 360 - 180;
  if (l === 180) l = -180;
  return l;
}

function wrapDeltaLon(lonA, lonB) {
  let d = lonA - lonB;
  if (d > 180) d -= 360;
  else if (d < -180) d += 360;
  return d;
}

function wrapRad(rad) {
  let r = (rad + Math.PI) % (Math.PI * 2);
  if (r < 0) r += Math.PI * 2;
  return r - Math.PI;
}

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

/**
 * Allocation-free spherical-to-Cartesian matching globe-engine.js latLonToVec3 exactly.
 */
function latLonToVec3Into(lat, lon, radius, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return out.set(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
}

/**
 * Allocation-free Cartesian-to-spherical matching globe-engine.js vec3ToLatLon exactly.
 */
function vec3ToLatLonInto(v, out) {
  const r = v.length() || 1;
  out.lat = Math.asin(clamp(v.y / r, -1, 1)) * RAD2DEG;
  out.lon = Math.atan2(-v.z, v.x) * RAD2DEG;
  return out;
}

/**
 * Build local spherical tangent frame at unit vector `up` (zero allocations).
 */
function buildTangentFrame(up, outEast, outNorth) {
  const ex = up.z;
  const ez = -up.x;
  const eLen = Math.hypot(ex, ez);
  if (eLen > 1e-5) {
    outEast.set(ex / eLen, 0, ez / eLen);
  } else {
    outEast.set(0, 0, -1);
  }
  outNorth.crossVectors(up, outEast).normalize();
}

export class VoyageCamera {
  /**
   * @param {object|null} globeEngine GlobeEngine instance exposing setCustomCameraPose & setViewportOffset
   * @param {object} [opts]
   */
  constructor(globeEngine, opts = {}) {
    this._globe = globeEngine || null;

    this._mode = opts.mode === 'orbit' ? 'orbit' : 'follow';
    this._zoomLevel = clamp(
      Number.isFinite(opts.zoomLevel) ? opts.zoomLevel : FOLLOW_ZOOM_DEFAULT,
      FOLLOW_ZOOM_MIN,
      FOLLOW_ZOOM_MAX
    );
    this._smoothZoomLevel = this._zoomLevel;

    this._orbitDist = clamp(
      Number.isFinite(opts.orbitDist) ? opts.orbitDist : ORBIT_DIST_DEFAULT,
      ORBIT_DIST_MIN,
      ORBIT_DIST_MAX
    );
    this._smoothOrbitDist = this._orbitDist;

    // Follow-mode orbit offset (relaxes softly back to 0 after 2.2s idle while moving forward)
    this._orbitYawRad = 0;
    this._orbitPitchRad = 0;
    this._dragIdleSec = ORBIT_RELAX_IDLE_SEC;

    // Orbit-mode free chart pan offset relative to craft (lat, lon)
    this._orbitLatOffset = 0;
    this._orbitLonOffset = 0;
    this._orbitFlyTarget = null;
    this._lastCraftLat = 0;
    this._lastCraftLon = 0;

    // Seamless zoom-out ascent callback (Follow max zoom -> Orbital Satellite vantage)
    this._onZoomOutToSatellite =
      typeof opts.onZoomOutToSatellite === 'function' ? opts.onZoomOutToSatellite : null;
    this._lastZoomOutAscentMs = -Infinity;

    // Smoothly blended craft framing profile so switching Ship <-> Balloon <-> Plane glides seamlessly
    this._curBackDist = CRAFT_CAMERA_PROFILES.ship.backDist;
    this._curRadialLift = CRAFT_CAMERA_PROFILES.ship.radialLift;
    this._curLookAhead = CRAFT_CAMERA_PROFILES.ship.lookAhead;
    this._curLookMix = CRAFT_CAMERA_PROFILES.ship.lookMix;

    this._dossierOpen = false;
    this._portNorthBlend = 0;
    this._initialized = false;

    // Pre-allocated vectors & scratch objects (ZERO per-frame GC allocations)
    this._up = new THREE.Vector3(0, 1, 0);
    this._east = new THREE.Vector3(0, 0, -1);
    this._north = new THREE.Vector3(0, 1, 0);
    this._forward = new THREE.Vector3(0, 1, 0);
    this._right = new THREE.Vector3(0, 0, -1);
    this._viewForward = new THREE.Vector3(0, 1, 0);
    this._craftPos = new THREE.Vector3();
    this._surfaceAhead = new THREE.Vector3();

    this._desiredPos = new THREE.Vector3(MIN_CAMERA_RADIUS, 0, 0);
    this._desiredTarget = new THREE.Vector3();
    this._desiredUp = new THREE.Vector3(0, 1, 0);

    this._camPos = new THREE.Vector3(MIN_CAMERA_RADIUS, 0, 0);
    this._camTarget = new THREE.Vector3();
    this._camUp = new THREE.Vector3(0, 1, 0);

    this._curDir = new THREE.Vector3();
    this._desDir = new THREE.Vector3();
    this._tmpVec = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
    this._camRight = new THREE.Vector3();
    this._camTrueUp = new THREE.Vector3();
    this._projVec = new THREE.Vector3();
    this._worldNorthUp = new THREE.Vector3(0, 1, 0);

    this._scratchLL = { lat: 0, lon: 0 };
    this._orbitViewLat = 0;
    this._orbitViewLon = 0;
    this._orbitEffDist = ORBIT_DIST_DEFAULT;
    this._orbitTiltRad = 0;
    this._smoothOrbitTiltRad = 0;
    this._orbitSurfacePt = new THREE.Vector3();
    this._orbitViewDir = new THREE.Vector3();
    this._orbitEast = new THREE.Vector3();
    this._orbitNorth = new THREE.Vector3();
    this._camMeta = {
      camLat: 0,
      camLon: 0,
      camDist: MIN_CAMERA_RADIUS,
      lat: null,
      lon: null,
      dist: null,
      tiltRad: 0,
      allowAmbientLandmarks: false
    };
  }

  /**
   * Switch camera mode ('follow' | 'orbit').
   */
  setMode(mode) {
    if (mode !== 'follow' && mode !== 'orbit') return this._mode;
    if (this._mode === mode) return this._mode;
    this._mode = mode;

    if (mode === 'orbit') {
      // Center Orbital Chart cleanly over the craft at balanced global overview distance
      this._orbitLatOffset = 0;
      this._orbitLonOffset = 0;
      if (this._orbitDist < 17.5 || this._orbitDist > 24.0) {
        this._orbitDist = ORBIT_DIST_DEFAULT;
      }
    } else {
      // Returning to curved-horizon follow behind craft
      this._orbitFlyTarget = null;
      this._orbitYawRad = 0;
      this._orbitPitchRad = 0;
      this._smoothOrbitTiltRad = 0;
      this._dragIdleSec = ORBIT_RELAX_IDLE_SEC;
    }
    return this._mode;
  }

  /**
   * Register or update the seamless zoom-out ascent callback (Follow max zoom -> Satellite).
   */
  setOnZoomOutToSatellite(fn) {
    this._onZoomOutToSatellite = typeof fn === 'function' ? fn : null;
  }

  /**
   * Toggle between 'follow' and 'orbit' modes and return the newly active mode.
   */
  toggleMode() {
    return this.setMode(this._mode === 'follow' ? 'orbit' : 'follow');
  }

  /**
   * Return current camera mode ('follow' | 'orbit').
   */
  getMode() {
    return this._mode;
  }

  /**
   * Apply pointer drag delta (CSS pixels) to orbit around the craft (follow mode)
   * or freely pan around the globe (orbit / Satellite mode).
   * Immediately cancels any active orbital fly-to animation so user dragging always wins.
   */
  applyOrbitDrag(dxPx, dyPx) {
    const dx = Number.isFinite(dxPx) ? dxPx : 0;
    const dy = Number.isFinite(dyPx) ? dyPx : 0;
    if (dx === 0 && dy === 0) return;

    this._orbitFlyTarget = null;

    if (this._mode === 'follow') {
      this._orbitYawRad = wrapRad(this._orbitYawRad - dx * 0.0055);
      this._orbitPitchRad = clamp(
        this._orbitPitchRad + dy * 0.0042,
        ORBIT_PITCH_MIN,
        ORBIT_PITCH_MAX
      );
      this._dragIdleSec = 0;
    } else {
      const altFactor = clamp((this._orbitDist - GLOBE_RADIUS) / 14, 0.25, 2.0);
      const degPerPx = 0.22 * altFactor;
      this._orbitLonOffset = wrapLon(this._orbitLonOffset - dx * degPerPx);
      const curViewLat = clamp(this._lastCraftLat + this._orbitLatOffset, -82, 82);
      const nextViewLat = clamp(curViewLat + dy * degPerPx, -82, 82);
      this._orbitLatOffset = nextViewLat - this._lastCraftLat;
    }
  }

  /**
   * Reset user orbit/pan offset immediately.
   */
  resetOrbitOffset() {
    this._orbitFlyTarget = null;
    this._orbitYawRad = 0;
    this._orbitPitchRad = 0;
    this._orbitLatOffset = 0;
    this._orbitLonOffset = 0;
    this._dragIdleSec = ORBIT_RELAX_IDLE_SEC;
  }

  /**
   * Smoothly animate orbital camera view center (and optional distance) toward (lat, lon)
   * in Satellite / orbit mode (used for clicked nations, Search, Surprise, or Compare bridge).
   */
  flyToLatLon(lat, lon, targetDist = null) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    this._orbitFlyTarget = {
      lat: clamp(lat, -82, 82),
      lon: wrapLon(lon),
      dist:
        targetDist !== null && Number.isFinite(targetDist)
          ? clamp(targetDist, ORBIT_DIST_MIN, ORBIT_DIST_MAX)
          : null
    };
  }

  /**
   * Cancel any active orbital fly-to animation.
   */
  cancelFly() {
    this._orbitFlyTarget = null;
  }

  /**
   * True when an animated orbital fly-to transition is currently in progress.
   */
  isFlying() {
    return this._orbitFlyTarget !== null;
  }

  /**
   * Return the geographic Earth point currently centered in view.
   * In 'orbit' / Satellite mode this is the orbital camera's centered lat/lon;
   * in 'follow' mode this is the craft's lat/lon.
   */
  getViewCenterLatLon(craftState = null) {
    const baseLat =
      craftState && Number.isFinite(craftState.lat) ? craftState.lat : this._lastCraftLat;
    const baseLon =
      craftState && Number.isFinite(craftState.lon) ? craftState.lon : this._lastCraftLon;
    if (this._mode === 'orbit') {
      return {
        lat: clamp(baseLat + this._orbitLatOffset, -82, 82),
        lon: wrapLon(baseLon + this._orbitLonOffset)
      };
    }
    return {
      lat: baseLat,
      lon: wrapLon(baseLon)
    };
  }

  /**
   * Smoothly reset yaw/pitch orientation toward North-aligned framing.
   */
  resetNorth() {
    this._orbitYawRad = 0;
    this._orbitPitchRad = 0;
    this._dragIdleSec = ORBIT_RELAX_IDLE_SEC;
  }

  /**
   * Multiplicative zoom helper (factor < 1 zooms closer, factor > 1 zooms further out).
   */
  zoomBy(factor) {
    this.applyZoomFactor(factor);
  }

  /**
   * Multiplicative zoom adjustment (ratio < 1 zooms closer, ratio > 1 zooms further out,
   * matching TouchController's Apple Maps logarithmic pinch convention).
   * In Follow mode, zooming past FOLLOW_ZOOM_MAX seamlessly ascends into Orbital Satellite.
   */
  applyZoomFactor(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    if (this._mode === 'follow') {
      const wasAtMax = this._zoomLevel >= FOLLOW_ZOOM_MAX - 0.05;
      this._zoomLevel = clamp(this._zoomLevel * ratio, FOLLOW_ZOOM_MIN, FOLLOW_ZOOM_MAX);
      if (ratio > 1.01 && wasAtMax && !this._dossierOpen && this._onZoomOutToSatellite) {
        const now = nowMs();
        if (now - this._lastZoomOutAscentMs >= ZOOM_OUT_ASCENT_COOLDOWN_MS) {
          this._lastZoomOutAscentMs = now;
          try {
            this._onZoomOutToSatellite();
          } catch {
            // Never allow callback errors to break zoom handling
          }
          if (this._mode === 'orbit') {
            this._zoomLevel = FOLLOW_ZOOM_DEFAULT;
          }
        }
      }
    } else {
      if (this._orbitFlyTarget) {
        this._orbitFlyTarget.dist = null;
      }
      this._orbitDist = clamp(this._orbitDist * ratio, ORBIT_DIST_MIN, ORBIT_DIST_MAX);
    }
  }

  /**
   * Set follow-mode zoom level directly (clamped to [0.75, 4.2]).
   */
  setZoomLevel(z) {
    if (!Number.isFinite(z)) return this._zoomLevel;
    this._zoomLevel = clamp(z, FOLLOW_ZOOM_MIN, FOLLOW_ZOOM_MAX);
    return this._zoomLevel;
  }

  /**
   * Get current follow-mode zoom level.
   */
  getZoomLevel() {
    return this._zoomLevel;
  }

  /**
   * Set orbital chart distance directly (clamped to [11.5, 34.0]).
   */
  setOrbitDistance(dist) {
    if (!Number.isFinite(dist)) return this._orbitDist;
    this._orbitDist = clamp(dist, ORBIT_DIST_MIN, ORBIT_DIST_MAX);
    return this._orbitDist;
  }

  /**
   * Get current orbital chart distance.
   */
  getOrbitDistance() {
    return this._orbitDist;
  }

  /**
   * Sync Dossier / Port Journal open state to GlobeEngine's perspective viewport offset
   * so the anchored/landed craft stays framed cleanly in the unobstructed canvas area
   * across Desktop (1440x900), iPad Landscape (1024x768), and iPad Portrait (768x1024).
   */
  setDossierOpen(isOpen, viewportW, viewportH) {
    this._dossierOpen = Boolean(isOpen);
    if (!this._globe || typeof this._globe.setViewportOffset !== 'function') return;

    if (!this._dossierOpen) {
      this._globe.setViewportOffset(0, 0);
      return;
    }

    const w = Number.isFinite(viewportW)
      ? viewportW
      : typeof window !== 'undefined'
        ? window.innerWidth
        : 1440;
    const h = Number.isFinite(viewportH)
      ? viewportH
      : typeof window !== 'undefined'
        ? window.innerHeight
        : 900;

    // Matches Living World Atlas DossierUI.getLayoutOffsets():
    // Three.js camera.setViewOffset(+dx, +dy) shifts the rendered world LEFT (+dx) and UP (+dy)
    if (w <= 860) {
      // iPad Portrait / narrow bottom sheet (~47% height) -> lift craft cleanly into upper canvas
      const dyPx = Math.round(h * 0.47 * 0.45);
      this._globe.setViewportOffset(0, dyPx);
    } else if (w <= 1100) {
      // iPad Landscape right drawer -> shift craft left into open canvas
      this._globe.setViewportOffset(186, -14);
    } else {
      // Desktop right drawer -> shift craft left into open canvas
      this._globe.setViewportOffset(212, -14);
    }
  }

  /**
   * Compute desired & damped camera pose for the current frame and push it to GlobeEngine.
   * ZERO per-frame GC allocations!
   *
   * @param {object} craftState State returned by VoyagePhysics.getState()
   * @param {number} dt Frame delta seconds
   * @param {object} [opts] Optional `{ immediate: boolean }`
   * @returns {{ camLat: number, camLon: number, camDist: number }}
   */
  update(craftState, dt, opts) {
    if (!craftState) return this._camMeta;

    const immediate = Boolean(opts && opts.immediate) || !this._initialized;
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.1);

    const lat = Number.isFinite(craftState.lat) ? craftState.lat : 0;
    const lon = Number.isFinite(craftState.lon) ? craftState.lon : 0;
    const headingDeg = Number.isFinite(craftState.headingDeg) ? craftState.headingDeg : 0;
    const altitude = Number.isFinite(craftState.altitude) ? craftState.altitude : 0.025;
    const craftRadius = GLOBE_RADIUS + altitude;

    this._lastCraftLat = lat;
    this._lastCraftLon = lon;

    // Satellite vantage IS the Orbital Uber-View: keep camera natively synced to 'orbit'
    if (craftState.craft === 'satellite' && this._mode !== 'orbit') {
      this.setMode('orbit');
    }

    // Smooth animated orbital flight toward clicked country / Search / Surprise / Compare target
    if (this._mode === 'orbit' && this._orbitFlyTarget) {
      const flyTarget = this._orbitFlyTarget;
      const curViewLat = clamp(lat + this._orbitLatOffset, -82, 82);
      const curViewLon = wrapLon(lon + this._orbitLonOffset);
      const dLat = flyTarget.lat - curViewLat;
      const dLon = wrapDeltaLon(flyTarget.lon, curViewLon);
      const flyAlpha = immediate ? 1 : 1 - Math.exp(-5.2 * safeDt);

      const nextViewLat = clamp(curViewLat + dLat * flyAlpha, -82, 82);
      const nextViewLon = wrapLon(curViewLon + dLon * flyAlpha);
      this._orbitLatOffset = nextViewLat - lat;
      this._orbitLonOffset = wrapLon(nextViewLon - lon);

      if (flyTarget.dist !== null) {
        this._orbitDist = clamp(
          this._orbitDist + (flyTarget.dist - this._orbitDist) * flyAlpha,
          ORBIT_DIST_MIN,
          ORBIT_DIST_MAX
        );
      }

      const remLat = flyTarget.lat - nextViewLat;
      const remLon = wrapDeltaLon(flyTarget.lon, nextViewLon);
      const remDeg = Math.hypot(remLat, remLon);
      const distDone =
        flyTarget.dist === null || Math.abs(flyTarget.dist - this._orbitDist) <= 0.08;
      if (immediate || (remDeg <= 0.15 && distDone)) {
        this._orbitLatOffset = flyTarget.lat - lat;
        this._orbitLonOffset = wrapLon(flyTarget.lon - lon);
        if (flyTarget.dist !== null) {
          this._orbitDist = flyTarget.dist;
        }
        this._orbitFlyTarget = null;
      }
    }

    // Smooth zoom & craft framing parameters
    const zoomLerp = immediate ? 1 : 1 - Math.exp(-9.0 * safeDt);
    this._smoothZoomLevel += (this._zoomLevel - this._smoothZoomLevel) * zoomLerp;
    this._smoothOrbitDist += (this._orbitDist - this._smoothOrbitDist) * zoomLerp;

    const profile = CRAFT_CAMERA_PROFILES[craftState.craft] || CRAFT_CAMERA_PROFILES.ship;
    const profileLerp = immediate ? 1 : 1 - Math.exp(-5.0 * safeDt);
    this._curBackDist += (profile.backDist - this._curBackDist) * profileLerp;
    this._curRadialLift += (profile.radialLift - this._curRadialLift) * profileLerp;
    this._curLookAhead += (profile.lookAhead - this._curLookAhead) * profileLerp;
    this._curLookMix += (profile.lookMix - this._curLookMix) * profileLerp;

    // Smoothly blend toward North-Up coastal diorama framing when Port Arrival Journal is open
    const portTarget = this._dossierOpen ? 1 : 0;
    const portAlpha = immediate ? 1 : 1 - Math.exp(-4.5 * safeDt);
    this._portNorthBlend += (portTarget - this._portNorthBlend) * portAlpha;
    if (!this._dossierOpen && this._portNorthBlend < 1e-4) this._portNorthBlend = 0;
    if (this._dossierOpen && this._portNorthBlend > 1 - 1e-4) this._portNorthBlend = 1;

    // Build craft local spherical orthonormal frame (zero GC)
    latLonToVec3Into(lat, lon, 1, this._up).normalize();
    buildTangentFrame(this._up, this._east, this._north);

    const hdgRad = headingDeg * DEG2RAD;
    this._forward
      .copy(this._north)
      .multiplyScalar(Math.cos(hdgRad))
      .addScaledVector(this._east, Math.sin(hdgRad))
      .normalize();
    this._right.crossVectors(this._forward, this._up).normalize();
    this._craftPos.copy(this._up).multiplyScalar(craftRadius);

    if (this._mode === 'follow') {
      this._computeFollowDesiredPose(craftState, craftRadius, safeDt);
    } else {
      this._computeOrbitDesiredPose(lat, lon, safeDt, immediate);
    }

    // Clamp desired camera radius strictly outside Rayleigh atmosphere (ATMO_RADIUS = 10.65)
    this._enforceMinRadius(this._desiredPos, this._up);

    // Smooth damping without chord-dipping through Earth or atmosphere
    if (immediate || safeDt <= 0) {
      this._camPos.copy(this._desiredPos);
      this._camTarget.copy(this._desiredTarget);
      this._camUp.copy(this._desiredUp).normalize();
      this._initialized = true;
    } else {
      const posRate = this._mode === 'orbit' ? 6.5 : 8.2;
      const targetRate = this._mode === 'orbit' ? 7.0 : 9.5;
      const upRate = this._mode === 'orbit' ? 6.0 : 7.8;

      const posAlpha = 1 - Math.exp(-posRate * safeDt);
      const targetAlpha = 1 - Math.exp(-targetRate * safeDt);
      const upAlpha = 1 - Math.exp(-upRate * safeDt);

      // Separate spherical direction + radius interpolation prevents chord dipping on large turns/transitions
      const curR = this._camPos.length() || MIN_CAMERA_RADIUS;
      const desR = this._desiredPos.length() || MIN_CAMERA_RADIUS;
      this._curDir.copy(this._camPos).multiplyScalar(1 / curR);
      this._desDir.copy(this._desiredPos).multiplyScalar(1 / desR);

      const dot = this._curDir.dot(this._desDir);
      if (dot < -0.995) {
        // Near-antipodal teleport safeguard: nudge sideways before normalizing
        this._curDir.addScaledVector(this._north, 0.05).normalize();
      }
      this._curDir.lerp(this._desDir, posAlpha).normalize();
      const nextR = Math.max(MIN_CAMERA_RADIUS, curR + (desR - curR) * posAlpha);
      this._camPos.copy(this._curDir).multiplyScalar(nextR);

      this._camTarget.lerp(this._desiredTarget, targetAlpha);
      this._camUp.lerp(this._desiredUp, upAlpha);
      if (this._camUp.lengthSq() < 1e-6) {
        this._camUp.copy(this._desiredUp);
      }
      this._camUp.normalize();
    }

    // Final hard safety invariant guarantee on every rendered frame
    this._enforceMinRadius(this._camPos, this._up);

    // Populate pre-allocated camera metadata and push pose to GlobeEngine
    vec3ToLatLonInto(this._camPos, this._scratchLL);
    this._camMeta.camLat = this._scratchLL.lat;
    this._camMeta.camLon = this._scratchLL.lon;
    this._camMeta.camDist = this._camPos.length();
    if (this._mode === 'orbit') {
      this._camMeta.lat = this._orbitViewLat;
      this._camMeta.lon = this._orbitViewLon;
      this._camMeta.dist = this._orbitEffDist;
      this._camMeta.tiltRad = this._orbitTiltRad;
      this._camMeta.allowAmbientLandmarks = true;
    } else {
      this._camMeta.lat = null;
      this._camMeta.lon = null;
      this._camMeta.dist = null;
      this._camMeta.tiltRad = 0;
      this._camMeta.allowAmbientLandmarks = false;
    }

    if (this._globe && typeof this._globe.setCustomCameraPose === 'function') {
      this._globe.setCustomCameraPose(
        this._camPos,
        this._camTarget,
        this._camUp,
        this._camMeta
      );
    }

    return this._camMeta;
  }

  _computeFollowDesiredPose(craftState, craftRadius, dt) {
    // Gentle self-centering of orbit offset after 2.2s idle when craft is moving forward
    this._dragIdleSec += dt;
    const isMovingForward =
      !craftState.anchored &&
      !this._dossierOpen &&
      ((craftState.speedDegPerSec || 0) > 0.25 || (craftState.throttle || 0) > 0.1);

    if (this._dragIdleSec >= ORBIT_RELAX_IDLE_SEC && isMovingForward) {
      const yawDecay = Math.exp(-1.6 * dt);
      const pitchDecay = Math.exp(-1.2 * dt);
      this._orbitYawRad *= yawDecay;
      this._orbitPitchRad *= pitchDecay;
      if (Math.abs(this._orbitYawRad) < 1e-4) this._orbitYawRad = 0;
      if (Math.abs(this._orbitPitchRad) < 1e-4) this._orbitPitchRad = 0;
    }

    // Effective view forward: craft heading (+ orbit yaw) smoothly blended toward due North (0 rad)
    // when Port Arrival Journal is open so coastal charts rotate right-side-up (North-Up)
    const craftHdgRad =
      (Number.isFinite(craftState.headingDeg) ? craftState.headingDeg : 0) * DEG2RAD;
    const followHdgRad = craftHdgRad + this._orbitYawRad;
    const portBlend = this._portNorthBlend;
    const deltaToNorthRad = wrapRad(-followHdgRad);
    const effViewHdgRad = followHdgRad + deltaToNorthRad * portBlend;

    this._viewForward
      .copy(this._north)
      .multiplyScalar(Math.cos(effViewHdgRad))
      .addScaledVector(this._east, Math.sin(effViewHdgRad))
      .normalize();

    // Smooth zoom curve: [0.75..1.35] cinematic curved-horizon follow -> [1.35..4.2] high overview
    // Slightly elevated scenic diorama framing (radialLift * 1.38, backDist * 1.18) when Port Journal is open
    const z = this._smoothZoomLevel;
    const liftScale = z < 1 ? 0.78 + 0.22 * ((z - FOLLOW_ZOOM_MIN) / (1 - FOLLOW_ZOOM_MIN)) : Math.pow(z, 1.38);
    const backScale = z < 1 ? 0.8 + 0.2 * ((z - FOLLOW_ZOOM_MIN) / (1 - FOLLOW_ZOOM_MIN)) : Math.pow(z, 1.12);

    const portBackMult = 1 + 0.18 * portBlend;
    const portLiftMult = 1 + 0.38 * portBlend;
    const baseBack = this._curBackDist * backScale * portBackMult;
    const baseLift = this._curRadialLift * liftScale * portLiftMult;

    // Apply user pitch orbit offset safely in elevation angle
    const offsetHypot = Math.hypot(baseBack, baseLift);
    const baseElev = Math.atan2(baseLift, baseBack);
    const elev = clamp(baseElev + this._orbitPitchRad * (1 - portBlend), 0.22, 1.38);
    const effBack = offsetHypot * Math.cos(elev);
    const effLift = offsetHypot * Math.sin(elev);

    this._desiredPos
      .copy(this._craftPos)
      .addScaledVector(this._viewForward, -effBack)
      .addScaledVector(this._up, effLift);

    // Look target blended cleanly along the curved sphere ahead so craft sits in the lower-third hero zone
    // and Earth's curved Rayleigh horizon sweeps gracefully across the upper third
    const lookArcRad = (this._curLookAhead * Math.min(1.5, 0.85 + 0.15 * z)) / craftRadius;
    this._surfaceAhead
      .copy(this._up)
      .multiplyScalar(Math.cos(lookArcRad) * craftRadius)
      .addScaledVector(this._viewForward, Math.sin(lookArcRad) * craftRadius);

    const highZoomT = clamp((z - 1.35) / (FOLLOW_ZOOM_MAX - 1.35), 0, 1);
    const effLookMix = this._curLookMix * (1 - 0.55 * highZoomT) * (1 - 0.45 * portBlend);
    this._desiredTarget.copy(this._craftPos).lerp(this._surfaceAhead, effLookMix);

    // Local outward spherical normal P_hat as camera up -> zero polar gimbal lock
    this._desiredUp.copy(this._up);
  }

  _computeOrbitDesiredPose(craftLat, craftLon, dt = 0, immediate = false) {
    const viewLat = clamp(craftLat + this._orbitLatOffset, -82, 82);
    const viewLon = wrapLon(craftLon + this._orbitLonOffset);

    // Subtle portrait breathing boost so the entire curved Earth fits gracefully on iPad Portrait.
    // Keep pre-portrait logical zoom distance (`tiltDist`) separate from portrait-inflated `effDist`
    // so iPad Portrait gets the EXACT same dramatic oblique country tilt & ~35–37° landmark tilt as Desktop!
    const hasSelectedLm = Boolean(this._globe?.selectedLandmark);
    const hasDetailCountry = Boolean(this._globe?._detailIso2 || this._globe?.selectedIso2);
    const tiltDist = this._smoothOrbitDist;
    let effDist = tiltDist;
    if (typeof window !== 'undefined' && window.innerHeight > 0) {
      const aspect = window.innerWidth / window.innerHeight;
      if (aspect < 0.95) {
        const portraitFactor = 1 / Math.max(aspect, 0.76);
        if (hasDetailCountry || hasSelectedLm) {
          // Scale altitude above Earth's surface (not Earth-center radius) so compact nations
          // (CH, CZ, SK, MK, AT, etc.) stay richly zoomed on iPad Portrait (~12.7–14.1 instead of
          // being pushed out to 16.5–18.6) while huge continents stay < 20.4 (keeping detail active)
          // and far manual zoom blends smoothly to full-globe framing.
          const alt = Math.max(0.65, tiltDist - GLOBE_RADIUS);
          const effBoost = Math.min(
            portraitFactor,
            1.22 - 0.10 * clamp((tiltDist - 14.0) / 5.2, 0, 1)
          );
          const closeEff = GLOBE_RADIUS + alt * effBoost;
          const farEff = tiltDist * portraitFactor;
          const farBlend = clamp((tiltDist - 19.2) / 3.5, 0, 1);
          effDist = clamp(closeEff + (farEff - closeEff) * farBlend, ORBIT_DIST_MIN, ORBIT_DIST_MAX);
        } else {
          effDist = clamp(effDist * portraitFactor, ORBIT_DIST_MIN, ORBIT_DIST_MAX);
        }
      }
    }

    this._orbitViewLat = viewLat;
    this._orbitViewLon = viewLon;
    this._orbitEffDist = effDist;

    // C1-continuous oblique 3/4 aerial tilt:
    // - Free global space orbit (!hasDetailCountry && !hasSelectedLm): strictly 0° at tiltDist >= 21.8,
    //   ramping smoothly up to 18° on close free zoom.
    // - Focused/scanned country (hasDetailCountry): extended scan tilt envelope up to tiltDist < 24.0
    //   with a smooth 16.0° oblique tilt floor below 21.5 (ramping up to 26.5° on tighter scans including
    //   closer 11.65–13.0 small-nation framing, and fading C1-continuously to 0° over [21.5, 24.0]) so
    //   EVERY scanned country — microstates, small, medium, and large continents (17.9°) — stays cleanly
    //   in 16°–26.5° on both Desktop and iPad Portrait!
    // - Focused 3D landmark (hasSelectedLm): ~35–37° diorama tilt, fading smoothly over [21.5, 24.0].
    const polarDamp = clamp((84 - Math.abs(viewLat)) / 12, 0, 1);
    let targetTiltRad = 0;
    if (hasSelectedLm || hasDetailCountry) {
      if (tiltDist < 24.0) {
        const u = clamp((21.5 - tiltDist) / (21.5 - 13.0), 0, 1);
        const t = u * u * (3 - 2 * u);
        const maxTiltDeg = hasSelectedLm ? 37.0 : 26.5;
        const floorTiltDeg = 16.0;
        const rawTiltDeg = floorTiltDeg + (maxTiltDeg - floorTiltDeg) * t;
        const f = clamp((tiltDist - 21.5) / (24.0 - 21.5), 0, 1);
        const farFade = 1 - f * f * (3 - 2 * f);
        targetTiltRad = rawTiltDeg * farFade * polarDamp * DEG2RAD;
      }
    } else if (tiltDist < 21.8) {
      const u = clamp((21.8 - tiltDist) / (21.8 - 13.0), 0, 1);
      const t = u * u * (3 - 2 * u);
      targetTiltRad = t * polarDamp * 18.0 * DEG2RAD;
    }

    if (immediate || dt <= 0) {
      this._smoothOrbitTiltRad = targetTiltRad;
    } else {
      const tiltAlpha = 1 - Math.exp(-7.5 * dt);
      this._smoothOrbitTiltRad += (targetTiltRad - this._smoothOrbitTiltRad) * tiltAlpha;
      if (Math.abs(targetTiltRad - this._smoothOrbitTiltRad) < 1e-4) {
        this._smoothOrbitTiltRad = targetTiltRad;
      }
    }
    const tiltRad = this._smoothOrbitTiltRad;
    this._orbitTiltRad = tiltRad;

    if (tiltRad < 1e-4) {
      latLonToVec3Into(viewLat, viewLon, effDist, this._desiredPos);
      this._desiredTarget.set(0, 0, 0);
      this._desiredUp.copy(this._worldNorthUp);
      return;
    }

    latLonToVec3Into(viewLat, viewLon, 1, this._orbitViewDir).normalize();
    buildTangentFrame(this._orbitViewDir, this._orbitEast, this._orbitNorth);
    this._orbitSurfacePt.copy(this._orbitViewDir).multiplyScalar(GLOBE_RADIUS);

    const alt = Math.max(0.65, effDist - GLOBE_RADIUS);
    this._desiredPos
      .copy(this._orbitSurfacePt)
      .addScaledVector(this._orbitViewDir, alt * Math.cos(tiltRad))
      .addScaledVector(this._orbitNorth, -alt * Math.sin(tiltRad));
    this._desiredTarget.copy(this._orbitSurfacePt);
    this._desiredUp.copy(this._orbitNorth);
  }

  _enforceMinRadius(vec, fallbackDir) {
    const r = vec.length();
    if (r < MIN_CAMERA_RADIUS) {
      if (r > 1e-5) {
        vec.multiplyScalar(MIN_CAMERA_RADIUS / r);
      } else {
        vec.copy(fallbackDir).normalize().multiplyScalar(MIN_CAMERA_RADIUS);
      }
    }
  }

  /**
   * Returns the camera's screen-up compass heading in degrees [0, 360) at the craft's location,
   * so analog thumbstick steering always matches the visible screen orientation in BOTH
   * Follow mode (including dragged orbit offsets) and North-up Orbital Chart mode.
   * ZERO per-frame allocations!
   */
  getCameraForwardHeadingDeg(craftState) {
    if (!craftState) return 0;

    // In Orbital Chart mode (North-up), screen-up is exact North (0 deg)
    if (this._mode === 'orbit' && !this._initialized) {
      return 0;
    }

    const lat = Number.isFinite(craftState.lat) ? craftState.lat : 0;
    const lon = Number.isFinite(craftState.lon) ? craftState.lon : 0;
    const fallbackHdg = Number.isFinite(craftState.headingDeg)
      ? wrapDeg(craftState.headingDeg + this._orbitYawRad * RAD2DEG)
      : 0;

    if (!this._initialized) {
      return fallbackHdg;
    }

    latLonToVec3Into(lat, lon, 1, this._tmpVec).normalize();
    buildTangentFrame(this._tmpVec, this._east, this._north);

    // Compute camera forward and true orthonormal screen-up vectors
    this._camFwd.subVectors(this._camTarget, this._camPos);
    if (this._camFwd.lengthSq() < 1e-8) {
      return this._mode === 'orbit' ? 0 : fallbackHdg;
    }
    this._camFwd.normalize();

    if (this._mode === 'orbit') {
      // Project true screen-up onto craft tangent plane (gives exact 0 deg North-up!)
      this._camRight.crossVectors(this._camFwd, this._camUp);
      if (this._camRight.lengthSq() < 1e-8) return 0;
      this._camRight.normalize();
      this._camTrueUp.crossVectors(this._camRight, this._camFwd).normalize();
      this._projVec
        .copy(this._camTrueUp)
        .addScaledVector(this._tmpVec, -this._camTrueUp.dot(this._tmpVec));
      if (this._projVec.lengthSq() < 1e-6) return 0;
      return wrapDeg(
        Math.atan2(this._projVec.dot(this._east), this._projVec.dot(this._north)) * RAD2DEG
      );
    }

    // In Follow mode: project camera look forward onto craft tangent plane; fall back to screen-up when looking straight down
    this._projVec
      .copy(this._camFwd)
      .addScaledVector(this._tmpVec, -this._camFwd.dot(this._tmpVec));
    if (this._projVec.lengthSq() < 1e-4) {
      this._camRight.crossVectors(this._camFwd, this._camUp);
      if (this._camRight.lengthSq() < 1e-8) return fallbackHdg;
      this._camRight.normalize();
      this._camTrueUp.crossVectors(this._camRight, this._camFwd).normalize();
      this._projVec
        .copy(this._camTrueUp)
        .addScaledVector(this._tmpVec, -this._camTrueUp.dot(this._tmpVec));
      if (this._projVec.lengthSq() < 1e-6) return fallbackHdg;
    }

    return wrapDeg(
      Math.atan2(this._projVec.dot(this._east), this._projVec.dot(this._north)) * RAD2DEG
    );
  }
}

export { GLOBE_RADIUS, latLonToVec3, vec3ToLatLon, haversineKm, compassBearing };

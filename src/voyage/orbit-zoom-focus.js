import * as THREE from 'three';
import { GLOBE_RADIUS } from '../globe/globe-engine.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export const ORBIT_LAT_CLAMP = 82;

// Horizon grazing protection:
// - ndot = normal.dot(toCam) is 1.0 at nadir, ~0.45 at ~89% of globe silhouette radius,
//   ~0.22 at ~97.5% of limb radius, and 0.0 at the horizon tangent.
// - Below HORIZON_MIN_DOT we fall back cleanly to centered zoom (zero limb whip/jump).
// - Between MIN and FULL we taper smoothly with C1 smoothstep.
export const HORIZON_PICK_MIN_DOT = 0.22;
export const HORIZON_PICK_FULL_DOT = 0.45;
export const HORIZON_SOLVED_MIN_DOT = 0.18;
export const HORIZON_SOLVED_FULL_DOT = 0.40;

const WORLD_NORTH_UP = new THREE.Vector3(0, 1, 0);

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function wrapLon(lon) {
  let l = (((lon + 180) % 360) + 360) % 360 - 180;
  if (l === 180) l = -180;
  return l;
}

export function wrapDeltaLon(lonA, lonB) {
  let d = lonA - lonB;
  if (d > 180) d -= 360;
  else if (d < -180) d += 360;
  return d;
}

export function latLonToVec3Into(lat, lon, radius, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return out.set(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
}

export function vec3ToLatLonInto(v, out) {
  const r = v.length() || 1;
  out.lat = Math.asin(clamp(v.y / r, -1, 1)) * RAD2DEG;
  out.lon = Math.atan2(-v.z, v.x) * RAD2DEG;
  return out;
}

export function buildTangentFrame(up, outEast, outNorth) {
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

/**
 * Compute portrait-adjusted effective orbital distance from logical pre-portrait distance.
 * Shared between VoyageCamera._computeOrbitDesiredPose and OrbitZoomSolver so landscape
 * and portrait projections match exactly.
 */
export function computeOrbitEffectiveDist(
  tiltDist,
  hasDetailCountry,
  hasSelectedLm,
  aspect,
  minDist = 11.5,
  maxDist = 34.0
) {
  let effDist = tiltDist;
  if (Number.isFinite(aspect) && aspect > 0 && aspect < 0.95) {
    const portraitFactor = 1 / Math.max(aspect, 0.76);
    if (hasDetailCountry || hasSelectedLm) {
      const alt = Math.max(0.65, tiltDist - GLOBE_RADIUS);
      const effBoost = Math.min(
        portraitFactor,
        1.22 - 0.10 * clamp((tiltDist - 14.0) / 5.2, 0, 1)
      );
      const closeEff = GLOBE_RADIUS + alt * effBoost;
      const farEff = tiltDist * portraitFactor;
      const farBlend = clamp((tiltDist - 19.2) / 3.5, 0, 1);
      effDist = clamp(closeEff + (farEff - closeEff) * farBlend, minDist, maxDist);
    } else {
      effDist = clamp(effDist * portraitFactor, minDist, maxDist);
    }
  }
  return effDist;
}

/**
 * Compute C1-continuous oblique 3/4 aerial tilt angle (radians) from logical pre-portrait distance.
 */
export function computeOrbitTargetTiltRad(
  tiltDist,
  viewLat,
  hasDetailCountry,
  hasSelectedLm
) {
  const polarDamp = clamp((84 - Math.abs(viewLat)) / 12, 0, 1);
  if (hasSelectedLm || hasDetailCountry) {
    if (tiltDist < 24.0) {
      const u = clamp((21.5 - tiltDist) / (21.5 - 13.0), 0, 1);
      const t = u * u * (3 - 2 * u);
      const maxTiltDeg = hasSelectedLm ? 37.0 : 26.5;
      const floorTiltDeg = 16.0;
      const rawTiltDeg = floorTiltDeg + (maxTiltDeg - floorTiltDeg) * t;
      const f = clamp((tiltDist - 21.5) / (24.0 - 21.5), 0, 1);
      const farFade = 1 - f * f * (3 - 2 * f);
      return rawTiltDeg * farFade * polarDamp * DEG2RAD;
    }
    return 0;
  }
  if (tiltDist < 21.8) {
    const u = clamp((21.8 - tiltDist) / (21.8 - 13.0), 0, 1);
    const t = u * u * (3 - 2 * u);
    return t * polarDamp * 18.0 * DEG2RAD;
  }
  return 0;
}

/**
 * Compute exact orbital camera pose vectors (position, target, up) with zero allocations.
 */
export function computeOrbitPoseVectors(
  viewLat,
  viewLon,
  effDist,
  tiltRad,
  minCameraRadius,
  outPos,
  outTarget,
  outUp,
  scratch
) {
  if (tiltRad < 1e-4) {
    latLonToVec3Into(viewLat, viewLon, effDist, outPos);
    outTarget.set(0, 0, 0);
    outUp.copy(WORLD_NORTH_UP);
  } else {
    const dir = latLonToVec3Into(viewLat, viewLon, 1, scratch.dir).normalize();
    buildTangentFrame(dir, scratch.east, scratch.north);
    scratch.surfacePt.copy(dir).multiplyScalar(GLOBE_RADIUS);

    const alt = Math.max(0.65, effDist - GLOBE_RADIUS);
    outPos
      .copy(scratch.surfacePt)
      .addScaledVector(dir, alt * Math.cos(tiltRad))
      .addScaledVector(scratch.north, -alt * Math.sin(tiltRad));
    outTarget.copy(scratch.surfacePt);
    outUp.copy(scratch.north);
  }

  const r = outPos.length();
  if (r < minCameraRadius) {
    if (r > 1e-5) {
      outPos.multiplyScalar(minCameraRadius / r);
    } else {
      latLonToVec3Into(viewLat, viewLon, minCameraRadius, outPos);
    }
  }
}

/**
 * Convert viewport CSS pixel coordinates (clientX, clientY) to Three.js NDC [-1, 1]^2
 * using the canvas container rect in CSS pixels.
 */
export function clientToNdcInto(clientX, clientY, rect, out) {
  if (!rect || !Number.isFinite(rect.width) || !Number.isFinite(rect.height)) return null;
  if (rect.width <= 0 || rect.height <= 0) return null;
  if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;
  const left = Number.isFinite(rect.left) ? rect.left : 0;
  const top = Number.isFinite(rect.top) ? rect.top : 0;
  const ndcX = ((clientX - left) / rect.width) * 2 - 1;
  const ndcY = -((clientY - top) / rect.height) * 2 + 1;
  if (ndcX < -1 || ndcX > 1 || ndcY < -1 || ndcY > 1) return null;
  out.x = ndcX;
  out.y = ndcY;
  return out;
}

/**
 * Allocation-free cursor/pinch-focused orbital zoom solver.
 * Handles raycasting the rendered camera (respecting active setViewOffset & oblique tilt)
 * and solving the orbital view center (viewLat, viewLon) that keeps a surface anchor point
 * fixed at a target screen NDC coordinate across distance & tilt changes.
 */
export class OrbitZoomSolver {
  constructor() {
    this._raycaster = new THREE.Raycaster();
    this._sphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), GLOBE_RADIUS);
    this._ndc2 = new THREE.Vector2();
    this._cam = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 420);

    this._hitPt = new THREE.Vector3();
    this._normal = new THREE.Vector3();
    this._toCam = new THREE.Vector3();
    this._anchorNormal = new THREE.Vector3();
    this._pos = new THREE.Vector3();
    this._target = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._proj = new THREE.Vector3();
    this._scratchPose = {
      dir: new THREE.Vector3(),
      east: new THREE.Vector3(),
      north: new THREE.Vector3(),
      surfacePt: new THREE.Vector3()
    };

    this._f0 = { x: 0, y: 0, ok: false, dot: 0 };
    this._fLat = { x: 0, y: 0, ok: false, dot: 0 };
    this._fLon = { x: 0, y: 0, ok: false, dot: 0 };
    this._fTry = { x: 0, y: 0, ok: false, dot: 0 };
    this._ll = { lat: 0, lon: 0 };
    this._vecA = new THREE.Vector3();
    this._vecB = new THREE.Vector3();
  }

  /**
   * Copy projection matrix (including any active setViewOffset) from a source Three.js camera,
   * or build a default 42 deg perspective projection from aspect ratio when no camera exists.
   */
  syncProjection(sourceCamera, fallbackAspect = 16 / 9) {
    if (sourceCamera && sourceCamera.projectionMatrix) {
      this._cam.projectionMatrix.copy(sourceCamera.projectionMatrix);
      if (sourceCamera.projectionMatrixInverse) {
        this._cam.projectionMatrixInverse.copy(sourceCamera.projectionMatrixInverse);
      } else {
        this._cam.projectionMatrixInverse.copy(this._cam.projectionMatrix).invert();
      }
      if (Number.isFinite(sourceCamera.fov)) this._cam.fov = sourceCamera.fov;
      if (Number.isFinite(sourceCamera.aspect)) this._cam.aspect = sourceCamera.aspect;
      if (Number.isFinite(sourceCamera.near)) this._cam.near = sourceCamera.near;
      if (Number.isFinite(sourceCamera.far)) this._cam.far = sourceCamera.far;
      return;
    }

    const safeAspect = Number.isFinite(fallbackAspect) && fallbackAspect > 0 ? fallbackAspect : 16 / 9;
    this._cam.fov = 42;
    this._cam.aspect = safeAspect;
    this._cam.near = 0.08;
    this._cam.far = 420;
    this._cam.clearViewOffset();
    this._cam.updateProjectionMatrix();
  }

  /**
   * Raycast NDC (ndcX, ndcY) through the currently rendered camera against the Earth sphere.
   * Populates `out` with `{ hit, lat, lon, ndot, weight, point }` and returns `out`.
   */
  pickAnchorAtNdc(sourceCamera, fallbackPose, fallbackAspect, ndcX, ndcY, out) {
    out.hit = false;
    out.ndot = 0;
    out.weight = 0;

    this.syncProjection(sourceCamera, fallbackAspect);

    if (sourceCamera && sourceCamera.position && sourceCamera.matrixWorld) {
      if (typeof sourceCamera.updateMatrixWorld === 'function') {
        sourceCamera.updateMatrixWorld();
      }
      this._cam.position.copy(sourceCamera.position);
      this._cam.quaternion.copy(sourceCamera.quaternion);
      this._cam.scale.copy(sourceCamera.scale);
      this._cam.matrixWorld.copy(sourceCamera.matrixWorld);
      this._cam.matrixWorldInverse.copy(sourceCamera.matrixWorld).invert();
    } else if (fallbackPose) {
      this._cam.position.copy(fallbackPose.pos);
      this._cam.up.copy(fallbackPose.up);
      this._cam.lookAt(fallbackPose.target);
      this._cam.updateMatrixWorld(true);
    } else {
      return out;
    }

    this._ndc2.set(ndcX, ndcY);
    this._raycaster.setFromCamera(this._ndc2, this._cam);
    if (!this._raycaster.ray.intersectSphere(this._sphere, this._hitPt)) {
      return out;
    }

    this._normal.copy(this._hitPt).normalize();
    this._toCam.copy(this._cam.position).sub(this._hitPt).normalize();
    const ndot = this._normal.dot(this._toCam);
    const weight = smoothstep(HORIZON_PICK_MIN_DOT, HORIZON_PICK_FULL_DOT, ndot);

    vec3ToLatLonInto(this._hitPt, this._ll);
    out.hit = true;
    out.lat = this._ll.lat;
    out.lon = this._ll.lon;
    out.ndot = ndot;
    out.weight = weight;
    out.point.copy(this._hitPt);
    return out;
  }

  /**
   * Project `anchorVec` (on sphere R = GLOBE_RADIUS) into NDC under a candidate orbital pose.
   */
  _evalProject(viewLat, viewLon, anchorVec, anchorNormal, params, out) {
    const tiltRad =
      params.fixedTiltRad !== null && params.fixedTiltRad !== undefined
        ? params.fixedTiltRad
        : computeOrbitTargetTiltRad(
            params.tiltDist,
            viewLat,
            params.hasDetailCountry,
            params.hasSelectedLm
          );

    computeOrbitPoseVectors(
      viewLat,
      viewLon,
      params.effDist,
      tiltRad,
      params.minCameraRadius,
      this._pos,
      this._target,
      this._up,
      this._scratchPose
    );

    this._cam.position.copy(this._pos);
    this._cam.up.copy(this._up);
    this._cam.lookAt(this._target);
    this._cam.updateMatrixWorld(true);
    this._cam.matrixWorldInverse.copy(this._cam.matrixWorld).invert();

    this._toCam.copy(this._pos).sub(anchorVec).normalize();
    out.dot = anchorNormal.dot(this._toCam);

    this._proj.copy(anchorVec).applyMatrix4(this._cam.matrixWorldInverse);
    if (this._proj.z >= -0.01) {
      out.ok = false;
      out.x = 0;
      out.y = 0;
      return out;
    }

    this._proj.applyMatrix4(this._cam.projectionMatrix);
    if (!Number.isFinite(this._proj.x) || !Number.isFinite(this._proj.y)) {
      out.ok = false;
      out.x = 0;
      out.y = 0;
      return out;
    }

    out.ok = true;
    out.x = this._proj.x;
    out.y = this._proj.y;
    return out;
  }

  /**
   * Solve for the orbital view center `(lat, lon)` that projects `anchorVec` onto `(targetNdcX, targetNdcY)`
   * under the specified orbital distance, tilt, and camera projection matrix.
   * Populates and returns `out`: `{ converged, lat, lon, errNdc, solvedDot, solvedWeight }`.
   */
  solveViewCenter(
    anchorVec,
    targetNdcX,
    targetNdcY,
    seedLat,
    seedLon,
    params,
    out
  ) {
    out.converged = false;
    out.lat = clamp(seedLat, -ORBIT_LAT_CLAMP, ORBIT_LAT_CLAMP);
    out.lon = wrapLon(seedLon);
    out.errNdc = Infinity;
    out.solvedDot = 0;
    out.solvedWeight = 0;

    this._anchorNormal.copy(anchorVec).normalize();

    let lat = out.lat;
    let lon = out.lon;
    const maxIters = params.maxIters || 6;

    this._evalProject(lat, lon, anchorVec, this._anchorNormal, params, this._f0);
    if (!this._f0.ok) return out;

    let rx = this._f0.x - targetNdcX;
    let ry = this._f0.y - targetNdcY;
    let errSq = rx * rx + ry * ry;

    for (let iter = 0; iter < maxIters; iter++) {
      if (errSq < 1e-10) break;

      const hLat = lat > ORBIT_LAT_CLAMP - 0.05 ? -0.02 : 0.02;
      const cosLat = Math.max(0.15, Math.cos(lat * DEG2RAD));
      const hLon = 0.02 / cosLat;

      this._evalProject(lat + hLat, lon, anchorVec, this._anchorNormal, params, this._fLat);
      this._evalProject(lat, wrapLon(lon + hLon), anchorVec, this._anchorNormal, params, this._fLon);
      if (!this._fLat.ok || !this._fLon.ok) break;

      const j00 = (this._fLat.x - this._f0.x) / hLat;
      const j10 = (this._fLat.y - this._f0.y) / hLat;
      const j01 = (this._fLon.x - this._f0.x) / hLon;
      const j11 = (this._fLon.y - this._f0.y) / hLon;
      const det = j00 * j11 - j01 * j10;
      if (Math.abs(det) < 1e-10) break;

      let dLat = -(j11 * rx - j01 * ry) / det;
      let dLon = -(-j10 * rx + j00 * ry) / det;

      // Keep each Newton step bounded so it never jumps across the antipode
      const maxLonStep = 28 / cosLat;
      dLat = clamp(dLat, -22, 22);
      dLon = clamp(dLon, -maxLonStep, maxLonStep);

      let accepted = false;
      let alpha = 1.0;
      for (let ls = 0; ls < 4; ls++) {
        const tryLat = clamp(lat + dLat * alpha, -ORBIT_LAT_CLAMP, ORBIT_LAT_CLAMP);
        const tryLon = wrapLon(lon + dLon * alpha);
        this._evalProject(tryLat, tryLon, anchorVec, this._anchorNormal, params, this._fTry);
        if (this._fTry.ok) {
          const trx = this._fTry.x - targetNdcX;
          const tryY = this._fTry.y - targetNdcY;
          const tryErrSq = trx * trx + tryY * tryY;
          if (tryErrSq < errSq || tryErrSq < 1e-10) {
            lat = tryLat;
            lon = tryLon;
            this._f0.x = this._fTry.x;
            this._f0.y = this._fTry.y;
            this._f0.ok = true;
            this._f0.dot = this._fTry.dot;
            rx = trx;
            ry = tryY;
            errSq = tryErrSq;
            accepted = true;
            break;
          }
        }
        alpha *= 0.5;
      }

      if (!accepted) break;
    }

    const errNdc = Math.sqrt(errSq);
    const solvedDot = this._f0.dot;
    const solvedWeight = smoothstep(HORIZON_SOLVED_MIN_DOT, HORIZON_SOLVED_FULL_DOT, solvedDot);
    const atLatClamp = Math.abs(lat) >= ORBIT_LAT_CLAMP - 0.05;
    const converged =
      solvedDot >= HORIZON_SOLVED_MIN_DOT &&
      (errNdc <= 0.02 || (atLatClamp && errNdc <= 0.12));

    out.converged = converged;
    out.lat = lat;
    out.lon = lon;
    out.errNdc = errNdc;
    out.solvedDot = solvedDot;
    out.solvedWeight = converged ? solvedWeight : 0;
    return out;
  }

  /**
   * Compute spherical angular separation (degrees) between two (lat, lon) pairs (zero GC).
   */
  angularDistanceDeg(latA, lonA, latB, lonB) {
    latLonToVec3Into(latA, lonA, 1, this._vecA);
    latLonToVec3Into(latB, lonB, 1, this._vecB);
    return Math.acos(clamp(this._vecA.dot(this._vecB), -1, 1)) * RAD2DEG;
  }
}

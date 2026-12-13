import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

import {
  VoyageCamera,
  ORBIT_DIST_MIN,
  ORBIT_DIST_MAX,
  ORBIT_DIST_DEFAULT,
  MIN_CAMERA_RADIUS,
  GLOBE_RADIUS,
  latLonToVec3,
  vec3ToLatLon,
  haversineKm
} from '../src/voyage/voyage-camera.js';

/**
 * Minimal realistic GlobeEngine camera/projection harness matching GlobeEngine's
 * exact setCustomCameraPose, setViewOffset, projectLatLon, and raycastLatLon math.
 */
function createMockGlobe({
  width = 1440,
  height = 900,
  rectLeft = 0,
  rectTop = 0,
  viewOffsetX = 0,
  viewOffsetY = 0,
  selectedIso2 = null,
  selectedLandmark = null
} = {}) {
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.08, 420);
  if (Math.abs(viewOffsetX) >= 0.2 || Math.abs(viewOffsetY) >= 0.2) {
    camera.setViewOffset(width, height, viewOffsetX, viewOffsetY, width, height);
  }
  camera.updateProjectionMatrix();

  const raycaster = new THREE.Raycaster();
  const sphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), GLOBE_RADIUS);
  const hitPt = new THREE.Vector3();

  const globe = {
    _width: width,
    _height: height,
    camera,
    selectedIso2,
    _detailIso2: selectedIso2,
    selectedLandmark,
    camLat: 0,
    camLon: 0,
    camDist: 20,
    viewportOffsetCalls: [],
    containerEl: {
      getBoundingClientRect() {
        return { left: rectLeft, top: rectTop, width, height };
      }
    },
    setViewportOffset(dx, dy) {
      this.viewportOffsetCalls.push({ dx, dy });
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        camera.clearViewOffset();
      } else {
        camera.setViewOffset(width, height, dx, dy, width, height);
      }
      camera.updateProjectionMatrix();
    },
    setCustomCameraPose(pos, target, up, meta = {}) {
      camera.position.copy(pos);
      camera.up.copy(up).normalize();
      camera.lookAt(target);
      camera.updateMatrixWorld(true);
      if (meta.lat != null) this.camLat = meta.lat;
      if (meta.lon != null) this.camLon = meta.lon;
      if (meta.dist != null) this.camDist = meta.dist;
    },
    projectToClient(lat, lon) {
      camera.updateMatrixWorld(true);
      const pt = latLonToVec3(lat, lon, GLOBE_RADIUS);
      const normal = pt.clone().normalize();
      const toCam = camera.position.clone().sub(pt).normalize();
      const ndot = normal.dot(toCam);
      const proj = pt.clone().project(camera);
      return {
        clientX: rectLeft + (proj.x * 0.5 + 0.5) * width,
        clientY: rectTop + (-proj.y * 0.5 + 0.5) * height,
        ndcX: proj.x,
        ndcY: proj.y,
        ndot,
        visible: ndot > 0.01 && proj.z >= -1 && proj.z <= 1
      };
    },
    raycastLatLon(clientX, clientY, minDot = 0.02) {
      const ndcX = ((clientX - rectLeft) / width) * 2 - 1;
      const ndcY = -((clientY - rectTop) / height) * 2 + 1;
      camera.updateMatrixWorld(true);
      raycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);
      if (!raycaster.ray.intersectSphere(sphere, hitPt)) return null;
      const normal = hitPt.clone().normalize();
      const toCam = camera.position.clone().sub(hitPt).normalize();
      if (normal.dot(toCam) < minDot) return null;
      return vec3ToLatLon(hitPt);
    }
  };
  return globe;
}

function makeSatelliteState(lat = 44.0, lon = 9.0) {
  return {
    craft: 'satellite',
    lat,
    lon,
    headingDeg: 0,
    altitude: 0.65,
    anchored: false,
    speedDegPerSec: 0,
    throttle: 0
  };
}

function stepFrames(cam, state, count, dt = 1 / 60, onFrame = null) {
  for (let i = 0; i < count; i++) {
    cam.update(state, dt);
    if (onFrame) onFrame(i);
  }
}

test('distance query API & exported bounds', () => {
  const globe = createMockGlobe();
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 20 });

  assert.equal(ORBIT_DIST_MIN, 11.5);
  assert.equal(ORBIT_DIST_MAX, 34.0);
  assert.equal(ORBIT_DIST_DEFAULT, 20.0);
  assert.equal(cam.getMinOrbitDistance(), 11.5);
  assert.equal(cam.getMaxOrbitDistance(), 34.0);
  assert.deepEqual(cam.getOrbitDistanceBounds(), {
    min: 11.5,
    max: 34.0,
    default: 20.0
  });
  assert.equal(cam.isAtMinOrbitDistance(), false);

  cam.setOrbitDistance(11.5);
  assert.equal(cam.getOrbitDistance(), 11.5);
  assert.equal(cam.isAtMinOrbitDistance(), true);
  assert.equal(cam.isAtMinOrbitDistance(0), true);
});

test('desktop cursor-focused zoom retains off-center Paris across 60 FPS damping and reaches min distance', () => {
  const PARIS = { lat: 48.8566, lon: 2.3522 };
  const globe = createMockGlobe({ width: 1440, height: 900, rectLeft: 40, rectTop: 24 });
  const state = makeSatelliteState(40.0, 14.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 24.0 });
  cam.update(state, 1 / 60, { immediate: true });

  const startProj = globe.projectToClient(PARIS.lat, PARIS.lon);
  assert.equal(startProj.visible, true);
  assert.ok(startProj.ndot > 0.7, `expected Paris comfortably on disc, got ndot=${startProj.ndot}`);

  const { clientX, clientY } = startProj;
  let maxTransientPx = 0;
  let overflowHitKm = null;

  for (let tick = 0; tick < 12; tick++) {
    const prevDist = cam.getOrbitDistance();
    cam.applyZoomFactor(0.88, clientX, clientY);
    const overflow = Math.log(cam.getOrbitDistance() / (prevDist * 0.88));
    if (overflow > 0 && overflowHitKm === null) {
      const hit = globe.raycastLatLon(clientX, clientY);
      assert.ok(hit, 'raycast at cursor must hit globe on overflow');
      overflowHitKm = haversineKm(hit.lat, hit.lon, PARIS.lat, PARIS.lon);
    }
    stepFrames(cam, state, 3, 1 / 60, () => {
      const p = globe.projectToClient(PARIS.lat, PARIS.lon);
      const errPx = Math.hypot(p.clientX - clientX, p.clientY - clientY);
      if (errPx > maxTransientPx) maxTransientPx = errPx;
    });
  }

  // Let damping settle completely
  stepFrames(cam, state, 120, 1 / 60, () => {
    const p = globe.projectToClient(PARIS.lat, PARIS.lon);
    const errPx = Math.hypot(p.clientX - clientX, p.clientY - clientY);
    if (errPx > maxTransientPx) maxTransientPx = errPx;
  });

  const endProj = globe.projectToClient(PARIS.lat, PARIS.lon);
  const finalErrPx = Math.hypot(endProj.clientX - clientX, endProj.clientY - clientY);
  const finalHit = globe.raycastLatLon(clientX, clientY);
  const finalHitKm = haversineKm(finalHit.lat, finalHit.lon, PARIS.lat, PARIS.lon);

  console.log(
    `[Paris desktop zoom] maxTransientPx=${maxTransientPx.toFixed(2)} finalErrPx=${finalErrPx.toFixed(3)} overflowHitKm=${overflowHitKm?.toFixed(1)} finalHitKm=${finalHitKm.toFixed(2)}`
  );

  assert.equal(cam.isAtMinOrbitDistance(), true);
  assert.ok(finalErrPx < 0.1, `final pixel drift too large: ${finalErrPx}`);
  assert.ok(maxTransientPx < 1.0, `transient pixel drift too large: ${maxTransientPx}`);
  assert.ok(overflowHitKm !== null && overflowHitKm < 2, `overflow raycast drifted ${overflowHitKm} km from Paris`);
  assert.ok(finalHitKm < 0.5, `settled raycast drifted ${finalHitKm} km from Paris`);

  // Extra zoom-in ticks at min distance must not cause lateral drift
  const centerBeforeExtra = cam.getViewCenterLatLon(state);
  cam.applyZoomFactor(0.82, clientX, clientY);
  cam.applyZoomFactor(0.82, clientX, clientY);
  const centerAfterExtra = cam.getViewCenterLatLon(state);
  assert.equal(centerAfterExtra.lat, centerBeforeExtra.lat);
  assert.equal(centerAfterExtra.lon, centerBeforeExtra.lon);
});

test('same-frame rapid wheel burst before update() retains anchor without drift', () => {
  const TOKYO = { lat: 35.6762, lon: 139.6503 };
  const globe = createMockGlobe({ width: 1280, height: 800 });
  const state = makeSatelliteState(28.0, 128.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 23.0 });
  cam.update(state, 1 / 60, { immediate: true });

  const { clientX, clientY } = globe.projectToClient(TOKYO.lat, TOKYO.lon);

  // Fire 5 wheel ticks in the SAME frame (no update() in between!)
  for (let i = 0; i < 5; i++) {
    cam.applyZoomFactor(0.88, { clientX, clientY });
  }
  cam.update(state, 1 / 60, { immediate: true });

  const endProj = globe.projectToClient(TOKYO.lat, TOKYO.lon);
  const errPx = Math.hypot(endProj.clientX - clientX, endProj.clientY - clientY);
  assert.ok(errPx < 0.5, `same-frame burst drift too large: ${errPx}px`);
});

test('iPad Portrait (aspect < 0.95) pinch-focused zoom accounts for portrait effective distance', () => {
  const ROME = { lat: 41.9028, lon: 12.4964 };
  const globe = createMockGlobe({ width: 768, height: 1024 });
  const state = makeSatelliteState(46.0, 4.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 22.0 });
  cam.update(state, 1 / 60, { immediate: true });

  const { clientX, clientY } = globe.projectToClient(ROME.lat, ROME.lon);
  let maxTransientPx = 0;

  for (let i = 0; i < 10; i++) {
    cam.zoomBy(0.92, clientX, clientY);
    stepFrames(cam, state, 2, 1 / 60, () => {
      const p = globe.projectToClient(ROME.lat, ROME.lon);
      const errPx = Math.hypot(p.clientX - clientX, p.clientY - clientY);
      if (errPx > maxTransientPx) maxTransientPx = errPx;
    });
  }
  stepFrames(cam, state, 120, 1 / 60);

  const endProj = globe.projectToClient(ROME.lat, ROME.lon);
  const finalErrPx = Math.hypot(endProj.clientX - clientX, endProj.clientY - clientY);
  console.log(
    `[Rome iPad portrait] maxTransientPx=${maxTransientPx.toFixed(2)} finalErrPx=${finalErrPx.toFixed(3)}`
  );
  assert.ok(finalErrPx < 0.1, `portrait final drift too large: ${finalErrPx}px`);
  assert.ok(maxTransientPx < 1.0, `portrait transient drift too large: ${maxTransientPx}px`);
});

test('country dossier open (setViewOffset + oblique country tilt) retains cursor point accurately', () => {
  const PARIS = { lat: 48.8566, lon: 2.3522 };
  const globe = createMockGlobe({
    width: 1440,
    height: 900,
    viewOffsetX: 212,
    viewOffsetY: -14,
    selectedIso2: 'FR'
  });
  const state = makeSatelliteState(46.6, 2.2);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 16.5 });
  cam.setDossierOpen(true, 1440, 900);
  cam.update(state, 1 / 60, { immediate: true });

  const { clientX, clientY } = globe.projectToClient(PARIS.lat, PARIS.lon);
  let maxTransientPx = 0;

  for (let i = 0; i < 6; i++) {
    cam.applyZoomFactor(0.92, clientX, clientY);
    stepFrames(cam, state, 3, 1 / 60, () => {
      const p = globe.projectToClient(PARIS.lat, PARIS.lon);
      const errPx = Math.hypot(p.clientX - clientX, p.clientY - clientY);
      if (errPx > maxTransientPx) maxTransientPx = errPx;
    });
  }
  stepFrames(cam, state, 120, 1 / 60);

  const endProj = globe.projectToClient(PARIS.lat, PARIS.lon);
  const finalErrPx = Math.hypot(endProj.clientX - clientX, endProj.clientY - clientY);
  console.log(
    `[Paris dossier+tilt] maxTransientPx=${maxTransientPx.toFixed(2)} finalErrPx=${finalErrPx.toFixed(3)}`
  );
  assert.ok(finalErrPx < 0.1, `dossier+tilt final drift too large: ${finalErrPx}px`);
  assert.ok(maxTransientPx < 1.0, `dossier+tilt transient drift too large: ${maxTransientPx}px`);
});

test('keyboard / HUD zoom without clientX/clientY stays strictly centered', () => {
  const globe = createMockGlobe();
  const state = makeSatelliteState(35.0, 10.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 22.0 });
  cam.update(state, 1 / 60, { immediate: true });

  const before = cam.getViewCenterLatLon(state);
  cam.applyZoomFactor(0.78);
  cam.zoomBy(0.78);
  cam.applyZoomFactor(1.28);
  stepFrames(cam, state, 60, 1 / 60);

  const after = cam.getViewCenterLatLon(state);
  assert.equal(after.lat, before.lat);
  assert.equal(after.lon, before.lon);
});

test('horizon / limb safety and outer-space miss never jump', () => {
  const globe = createMockGlobe({ width: 1440, height: 900 });
  const state = makeSatelliteState(0, 0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 24.0 });
  cam.update(state, 1 / 60, { immediate: true });

  // 1. Outer space corner misses sphere -> centered zoom
  const c0 = cam.getViewCenterLatLon(state);
  cam.applyZoomFactor(0.85, 20, 20);
  const c1 = cam.getViewCenterLatLon(state);
  assert.equal(c1.lat, c0.lat);
  assert.equal(c1.lon, c0.lon);
  assert.ok(cam.getOrbitDistance() < 24.0);

  // 2. Extreme grazing limb (ndot < 0.22) -> centered zoom (zero jump)
  cam.setOrbitDistance(24.0);
  cam.update(state, 1 / 60, { immediate: true });
  // Find a point near the limb with 0.08 < ndot < 0.19
  let limbClient = null;
  for (let lon = 55; lon <= 68; lon += 0.25) {
    const p = globe.projectToClient(0, lon);
    if (p.visible && p.ndot > 0.08 && p.ndot < 0.19) {
      limbClient = p;
      break;
    }
  }
  assert.ok(limbClient, 'should find a grazing limb screen coordinate');
  const beforeLimb = cam.getViewCenterLatLon(state);
  cam.applyZoomFactor(0.85, limbClient.clientX, limbClient.clientY);
  const afterLimb = cam.getViewCenterLatLon(state);
  assert.equal(afterLimb.lat, beforeLimb.lat);
  assert.equal(afterLimb.lon, beforeLimb.lon);

  // 3. Zooming OUT while cursor is near edge degrades smoothly without wild jump
  cam.setOrbitDistance(14.0);
  cam.update(state, 1 / 60, { immediate: true });
  const nearEdge = globe.projectToClient(0, 26);
  let prevCenter = cam.getViewCenterLatLon(state);
  for (let i = 0; i < 12; i++) {
    cam.applyZoomFactor(1.12, nearEdge.clientX, nearEdge.clientY);
    stepFrames(cam, state, 2, 1 / 60);
    const curCenter = cam.getViewCenterLatLon(state);
    const jumpDeg = Math.hypot(curCenter.lat - prevCenter.lat, curCenter.lon - prevCenter.lon);
    assert.ok(jumpDeg < 8, `unexpected zoom-out jump of ${jumpDeg} deg at step ${i}`);
    prevCenter = curCenter;
  }
});

test('antimeridian (±180°) and high latitude cursor zoom work seamlessly', () => {
  // Antimeridian: centered on 174°E, cursor over Samoa (-13.8, -171.8) across ±180°
  const SAMOA = { lat: -13.83, lon: -171.76 };
  const globe = createMockGlobe({ width: 1280, height: 800 });
  const state = makeSatelliteState(-16.0, 176.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 21.0 });
  cam.update(state, 1 / 60, { immediate: true });

  const { clientX, clientY } = globe.projectToClient(SAMOA.lat, SAMOA.lon);
  for (let i = 0; i < 6; i++) {
    cam.applyZoomFactor(0.9, clientX, clientY);
    stepFrames(cam, state, 2, 1 / 60);
  }
  stepFrames(cam, state, 120, 1 / 60);
  const endSamoa = globe.projectToClient(SAMOA.lat, SAMOA.lon);
  const errSamoa = Math.hypot(endSamoa.clientX - clientX, endSamoa.clientY - clientY);
  assert.ok(errSamoa < 0.75, `antimeridian drift too large: ${errSamoa}px`);

  // High latitude: Reykjavik (64.15, -21.94)
  const REYKJAVIK = { lat: 64.1466, lon: -21.9426 };
  const stateNorth = makeSatelliteState(58.0, -12.0);
  cam.resetOrbitOffset();
  cam.setOrbitDistance(20.0);
  cam.update(stateNorth, 1 / 60, { immediate: true });
  const rStart = globe.projectToClient(REYKJAVIK.lat, REYKJAVIK.lon);
  for (let i = 0; i < 6; i++) {
    cam.applyZoomFactor(0.9, rStart.clientX, rStart.clientY);
    stepFrames(cam, stateNorth, 2, 1 / 60);
  }
  stepFrames(cam, stateNorth, 120, 1 / 60);
  const rEnd = globe.projectToClient(REYKJAVIK.lat, REYKJAVIK.lon);
  const errReyk = Math.hypot(rEnd.clientX - rStart.clientX, rEnd.clientY - rStart.clientY);
  assert.ok(errReyk < 0.75, `high-latitude drift too large: ${errReyk}px`);
});

test('preserves ship follow zoom, zoom-out-to-satellite ascent, country fly-to, and drag handoff', () => {
  const globe = createMockGlobe();
  let ascended = 0;
  const shipState = {
    craft: 'ship',
    lat: 36.1,
    lon: -5.3,
    headingDeg: 90,
    altitude: 0.025,
    anchored: false,
    speedDegPerSec: 1.0,
    throttle: 0.5
  };
  const cam = new VoyageCamera(globe, {
    mode: 'follow',
    onZoomOutToSatellite: () => {
      ascended += 1;
      cam.setMode('orbit');
    }
  });
  cam.update(shipState, 1 / 60, { immediate: true });

  // Ship follow mode ignores screen coords and adjusts follow zoom level
  cam.applyZoomFactor(0.85, 200, 150);
  assert.equal(cam.getMode(), 'follow');
  assert.ok(cam.getZoomLevel() < 1.0);

  // Zooming out past FOLLOW_ZOOM_MAX ascends cleanly into orbit centered on ship
  cam.setZoomLevel(4.2);
  cam.applyZoomFactor(1.2, 200, 150);
  assert.equal(ascended, 1);
  assert.equal(cam.getMode(), 'orbit');
  assert.equal(cam.getZoomLevel(), 1.0);
  const satCenter = cam.getViewCenterLatLon(shipState);
  assert.ok(Math.abs(satCenter.lat - shipState.lat) < 1e-6);
  assert.ok(Math.abs(satCenter.lon - shipState.lon) < 1e-6);

  // Country fly-to + keyboard zoom keeps flying to country lat/lon while respecting user dist
  const satState = makeSatelliteState(36.1, -5.3);
  cam.update(satState, 1 / 60, { immediate: true });
  cam.flyToLatLon(48.85, 2.35, 14.0);
  assert.equal(cam.isFlying(), true);
  cam.applyZoomFactor(0.85); // keyboard zoom
  assert.equal(cam.isFlying(), true);
  stepFrames(cam, satState, 120, 1 / 60);
  const arrived = cam.getViewCenterLatLon(satState);
  assert.ok(haversineKm(arrived.lat, arrived.lon, 48.85, 2.35) < 35);

  // Dragging mid-zoom commits visible center without jumping back or forward
  const offCenter = globe.projectToClient(46.0, 6.0);
  cam.applyZoomFactor(0.85, offCenter.clientX, offCenter.clientY);
  stepFrames(cam, satState, 3, 1 / 60);
  const beforeDrag = { lat: globe.camLat, lon: globe.camLon };
  cam.applyOrbitDrag(2, 0);
  const afterDrag = cam.getViewCenterLatLon(satState);
  assert.ok(
    Math.hypot(afterDrag.lat - beforeDrag.lat, afterDrag.lon - beforeDrag.lon) < 1.5,
    'starting drag mid-zoom should not jump away from visible center'
  );

  // Minimum camera radius safety invariant always holds
  assert.ok(globe.camera.position.length() >= MIN_CAMERA_RADIUS - 1e-6);
});

test('starting cursor zoom mid-drag or mid-flyTo has zero first-frame snap and settles on target', () => {
  const PARIS = { lat: 48.8566, lon: 2.3522 };
  const globe = createMockGlobe({ width: 1440, height: 900 });
  const state = makeSatelliteState(40.0, 12.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 20.0 });
  cam.update(state, 1 / 60, { immediate: true });

  // 1. Mid-drag: create substantial damping lag between _camPos and _desiredPos
  cam.applyOrbitDrag(120, -60);
  stepFrames(cam, state, 2, 1 / 60);
  const camPosBefore = globe.camera.position.clone();
  const parisScreen = globe.projectToClient(PARIS.lat, PARIS.lon);
  assert.equal(parisScreen.visible, true);

  cam.applyZoomFactor(0.88, parisScreen.clientX, parisScreen.clientY);
  cam.update(state, 1 / 60);
  const firstFrameJump = globe.camera.position.distanceTo(camPosBefore);
  assert.ok(firstFrameJump < 0.65, `mid-drag zoom first-frame jump too large: ${firstFrameJump}`);

  stepFrames(cam, state, 120, 1 / 60);
  const parisSettled = globe.projectToClient(PARIS.lat, PARIS.lon);
  const errPx = Math.hypot(parisSettled.clientX - parisScreen.clientX, parisSettled.clientY - parisScreen.clientY);
  assert.ok(errPx < 0.25, `mid-drag zoom settled drift too large: ${errPx}px`);

  // 2. Mid-flyTo: cursor zoom cancels fly-to cleanly with zero jump
  cam.flyToLatLon(35.0, 25.0, 18.0);
  stepFrames(cam, state, 5, 1 / 60);
  assert.equal(cam.isFlying(), true);
  const camPosBeforeFlyZoom = globe.camera.position.clone();
  const parisDuringFly = globe.projectToClient(PARIS.lat, PARIS.lon);
  cam.applyZoomFactor(0.88, parisDuringFly.clientX, parisDuringFly.clientY);
  assert.equal(cam.isFlying(), false);
  cam.update(state, 1 / 60);
  const flyZoomJump = globe.camera.position.distanceTo(camPosBeforeFlyZoom);
  assert.ok(flyZoomJump < 0.75, `mid-flyTo zoom first-frame jump too large: ${flyZoomJump}`);
  stepFrames(cam, state, 120, 1 / 60);
  const parisAfterFly = globe.projectToClient(PARIS.lat, PARIS.lon);
  const flyErrPx = Math.hypot(
    parisAfterFly.clientX - parisDuringFly.clientX,
    parisAfterFly.clientY - parisDuringFly.clientY
  );
  assert.ok(flyErrPx < 0.25, `mid-flyTo zoom settled drift too large: ${flyErrPx}px`);
});

test('moving cursor to a new city mid-session re-anchors to new city without dragging previous one', () => {
  const PARIS = { lat: 48.8566, lon: 2.3522 };
  const ROME = { lat: 41.9028, lon: 12.4964 };
  const globe = createMockGlobe({ width: 1440, height: 900 });
  const state = makeSatelliteState(45.0, 7.0);
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 22.0 });
  cam.update(state, 1 / 60, { immediate: true });

  // Zoom 3 ticks on Paris
  const parisPt = globe.projectToClient(PARIS.lat, PARIS.lon);
  for (let i = 0; i < 3; i++) {
    cam.applyZoomFactor(0.92, parisPt.clientX, parisPt.clientY);
    stepFrames(cam, state, 2, 1 / 60);
  }

  // Immediately move cursor to Rome (> 2.5px away, still within 260ms) and zoom 4 ticks
  const romePt = globe.projectToClient(ROME.lat, ROME.lon);
  assert.ok(Math.hypot(romePt.clientX - parisPt.clientX, romePt.clientY - parisPt.clientY) > 30);
  for (let i = 0; i < 4; i++) {
    cam.applyZoomFactor(0.92, romePt.clientX, romePt.clientY);
    stepFrames(cam, state, 2, 1 / 60);
  }
  stepFrames(cam, state, 120, 1 / 60);

  const romeEnd = globe.projectToClient(ROME.lat, ROME.lon);
  const errRomePx = Math.hypot(romeEnd.clientX - romePt.clientX, romeEnd.clientY - romePt.clientY);
  assert.ok(errRomePx < 0.25, `re-anchored Rome drift too large: ${errRomePx}px`);
});

test('null globe fallback, invalid args, and satellite craft movement behave safely', () => {
  const camNoGlobe = new VoyageCamera(null, { mode: 'orbit', orbitDist: 20.0 });
  const state = makeSatelliteState(40.0, 10.0);

  // Before first update: safely falls back to centered zoom without throwing
  camNoGlobe.applyZoomFactor(0.9, 500, 300);
  assert.ok(Math.abs(camNoGlobe.getOrbitDistance() - 18.0) < 1e-6);

  // Invalid ratios / NaN coords are safely ignored or centered
  camNoGlobe.applyZoomFactor(NaN, 500, 300);
  camNoGlobe.applyZoomFactor(0, 500, 300);
  camNoGlobe.applyZoomFactor(-1, 500, 300);
  assert.ok(Math.abs(camNoGlobe.getOrbitDistance() - 18.0) < 1e-6);

  camNoGlobe.update(state, 1 / 60, { immediate: true });
  const beforeInvalidCoords = camNoGlobe.getViewCenterLatLon(state);
  camNoGlobe.applyZoomFactor(0.9, NaN, 300);
  const afterInvalidCoords = camNoGlobe.getViewCenterLatLon(state);
  assert.equal(afterInvalidCoords.lat, beforeInvalidCoords.lat);
  assert.equal(afterInvalidCoords.lon, beforeInvalidCoords.lon);

  // Craft movement releases active zoom anchor cleanly
  const globe = createMockGlobe({ width: 1280, height: 800 });
  const cam = new VoyageCamera(globe, { mode: 'orbit', orbitDist: 20.0 });
  cam.update(state, 1 / 60, { immediate: true });
  const pt = globe.projectToClient(45.0, 15.0);
  cam.applyZoomFactor(0.85, pt.clientX, pt.clientY);
  stepFrames(cam, state, 2, 1 / 60);
  // Simulate WASD movement / teleport of satellite craft
  const movedState = makeSatelliteState(42.0, 13.0);
  stepFrames(cam, movedState, 60, 1 / 60);
  const movedCenter = cam.getViewCenterLatLon(movedState);
  assert.ok(Number.isFinite(movedCenter.lat) && Number.isFinite(movedCenter.lon));
});

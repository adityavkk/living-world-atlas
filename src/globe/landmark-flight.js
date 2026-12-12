import { YAMUNA_APPROACH } from './river-courses.js';
import { harbourHeight, harbourOf, harbourProjection, paris } from './harbour-flight.js';
import * as THREE from 'three';
import { BAY_KM_PER_UNIT } from './tonkin-coast.js';
import { GLOBE_RADIUS } from './globe-engine.js';

const { lerp, smoothstep } = THREE.MathUtils;

// Keep the relief and the street plan in the same projection as the
// valley narrows. Beyond the visible reach the atlas fills the
// viewport and the local camera can stay inside its normal depth budget.
export function valleyScale(distance) {
  return 2 ** (5.8 * smoothstep(distance, 2.01, 2.35) ** 2.05);
}

export function floodplainLift(distance) {
  return 1.10*smoothstep(distance,1.70,2.10);
}

// Allow the camera to slow as it reaches the billows. The rate is in
// world units per second so a close home view cannot rush through them.
export function arrivalDistance(distance, target, dt) {
  const next = distance * (target / distance) ** (1 - Math.exp(-dt * 5.8));
  if (distance <= 1.15 || next >= 2.35) return next;
  const speed = 1.29 + 1.06 * smoothstep(distance, 2.04, 2.35)
    + 4.47 * (1 - smoothstep(distance, 1.23, 1.68));
  return Math.max(next, Math.min(distance, 2.35) - speed * Math.min(dt, .033));
}

// Both exits take the same route up. The cubic lift from the user's
// camera meets the constant climb through the deck at matching velocity.
export function departureDistance(start, elapsed, returning = false) {
  const speed = 1.32;
  const lift = Math.min(.235, Math.max(0, (1.62 - start) / speed));
  if (elapsed < lift) {
    const t = elapsed / lift;
    return lerp(start, 1.62, smoothstep(t, 0, 1)) - speed * lift * t * t * (1 - t);
  }
  const d = Math.max(1.62, start) + speed * (elapsed - lift);
  if (!returning) return Math.min(2.35, d);
  if (d <= 2.35) return d;
  // Carry excess time through the crossing. The eye is still climbing
  // when the arc to the saved viewpoint starts to turn.
  const t = (d - 2.35) / speed;
  return Math.min(3.48, 2.35 + t * (speed + 2.85 * t));
}

// Borrow the live voyage scene for the high part of a flight. Only the
// temporary camera moves. The pilot's pose and projection survive the trip.
export class LandmarkFlight {
  constructor({ scene, camera, mapSymbols = [], mapOutlines = [], regionalImagery, earthMesh, nightLighting, cloudOpacity }) {
    this.cloudOpacity = cloudOpacity;
    this.imagery = regionalImagery;
    this.nightLighting = nightLighting;
    this.earthMesh = earthMesh;
    this.scene = scene;
    this.mapSymbols = mapSymbols;
    this.mapOutlines = mapOutlines;
    this.origin = camera;
    this.camera = camera.clone();
    this.buffer = new THREE.WebGLRenderTarget(1, 1, { colorSpace: THREE.SRGBColorSpace });
    this.size = new THREE.Vector2();
    this.surface = { value: 0 };
  }

  pose(local, frame, back, night) {
    const { camera, origin } = this;
    const basis = frame.clone().invert();
    // Dive along the destination normal into the detailed regional map.
    // Both directions pass through the same geographic footprint.
    // Let the last part of the vertical climb overlap the great-circle
    // turn. Its range approaches the old ceiling without stopping there.
    const distance = local.position.length();
    const d = distance <= 2.18 ? distance : 2.18 - .17 * Math.expm1((2.18-distance)/.17);
    const descent = 1 - smoothstep(d, 1.94, 2.65)
      + 1.08 * (1 - smoothstep(d, 1.83, night ? 2.30 : 2.105));
    const inset = this.imagery?.uniforms?.uArrivalTile?.value.z ?? 0;
    const span = this.imagery?.uniforms?.uArrivalSpan?.value ?? 5;
    // Enter the wider map earlier and give its inner neighbourhood
    // another step of magnification before the illustrated streets emerge.
    const wide = smoothstep(span, 5, 9);
    const dive = (.75 + .36*wide) * inset *
      (1 - smoothstep(d, 1.84, night ? 2.23 + .07*wide : 2.04 + .065*wide));
    const regionalRange = d * 1.16 * Math.exp(-1.45 * (descent + dive));
    // Keep one map scale while the silhouettes resolve into limestone.
    const bay = this.imagery?.destination === 'ha_long_bay';
    const approach = bay ? 1 - smoothstep(d,2.07,2.26) : 0;
    const range = lerp(regionalRange,d*BAY_KM_PER_UNIT*GLOBE_RADIUS/6371,approach);

    // The regional lights have a coarser footprint than the local street maps.
    // Ease into their resolution limit before individual texels fill the bay.
    const floor = night ? .26*(1-inset)*(1-approach) : 0;
    camera.position.copy(local.position).setLength(Math.hypot(range,floor));
    camera.position.y += GLOBE_RADIUS;
    camera.position.applyQuaternion(basis);
    camera.quaternion.multiplyQuaternions(basis, local.quaternion);
    // A wide floodplain chart covers the entire river basin. Close on
    // the central reach before looking through the clouds at its banks.
    const agra = this.imagery?.destination === 'taj_mahal';
    const closeReach = night ? 0 : (agra ? 1 - smoothstep(distance,2.185,2.35) : wide * inset * (1 - smoothstep(d,2.035,2.26)));
    // Match the scale of the raised floodplain eye before the local
    // district is visible. The wide chart otherwise spans several rivers.
    const kmPerUnit = 2.45;
    const localHeight = d + floodplainLift(d);
    const finalZoom = range * (6371 / GLOBE_RADIUS) / (localHeight * kmPerUnit);
    camera.zoom = Math.max(1,finalZoom) ** closeReach;
    const port = harbourOf(this.imagery?.destination);
    if (port && distance < 2.35) {
      const heightKm = harbourHeight(distance,port) * port.km;
      const mappedZoom = Math.hypot(range, floor) * (6371 / GLOBE_RADIUS) / heightKm;
      camera.zoom = mappedZoom ** (1 - smoothstep(distance,2.235,2.35));
    }
    camera.fov = local.fov;
    camera.aspect = local.aspect;
    // The regional dive can approach within .04 of the sphere. Keep
    // the lower edge of the tilted field beyond the near plane.
    camera.near = Math.min(origin.near, .3 * (camera.position.length() - GLOBE_RADIUS));
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    // The garden axis sits south of the river. Frame the bend across
    // the upper third as the local camera opens onto that same reach.
    if (closeReach > 0) {
      camera.projectionMatrix.elements[9] -= .31 * closeReach;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    if (back <= 0) return;
    // Stay above the sphere even when the selected site is antipodal.
    const from = camera.position.clone().normalize();
    const to = origin.position.clone().normalize();
    const arc = new THREE.Quaternion().setFromUnitVectors(from, to);
    const turn = new THREE.Quaternion().slerp(arc, back);
    const lift = 6 * Math.max(0, .995 - from.dot(to)) * Math.sin(Math.PI * back);
    const radius = lerp(camera.position.length(), origin.position.length(), back) + lift;
    camera.position.copy(from).applyQuaternion(turn).multiplyScalar(radius);
    camera.quaternion.premultiply(arc).slerp(origin.quaternion, back)
      .premultiply(arc.invert()).premultiply(turn);
    const projection = camera.projectionMatrix.elements;
    for (let i = 0; i < 16; i++) projection[i] = lerp(projection[i], origin.projectionMatrix.elements[i], back);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  draw(renderer, local, frame, distance, back, night) {
    // Both views are available along the moving front of the cloud.
    // Each ray reaches just one surface, depending on the cloud height.
    // Let the real karst towers break through as soon as the globe
    // reaches the scale of the bay, on the same tilted camera.
    const bay = this.imagery?.destination === 'ha_long_bay';
    this.surface.value = smoothstep(distance, 1.735, bay ? 2.17 : 2.035);
    if (this.surface.value <= 0) return false;
    this.pose(local, frame, back, night);
    this.range = this.camera.position.length() - GLOBE_RADIUS;
    // Only allocate an intermediate image in the cloud deck. High above
    // it, draw the normal globe directly. On the ground skip it altogether.
    const port = harbourOf(this.imagery?.destination);
    if (port === paris) this.range /= this.camera.zoom;
    const floodplain = !night && this.imagery?.destination === 'taj_mahal';
    const direct = night && !port ? this.surface.value === 1 : distance >= (floodplain ? YAMUNA_APPROACH : 2.35);
    const shadows = renderer.shadowMap.enabled;
    const target = renderer.getRenderTarget();
    const symbols = this.mapSymbols.flatMap(group => group.children.filter(item => item.isGroup && item.visible));
    const sizes = symbols.map(item => item.scale.clone());
    // At harbour scale the atlas coastline cuts across the detailed
    // islands. Include provincial lines loaded after the flight started.
    const lines = this.mapOutlines.concat(this.mapSymbols.flatMap(group =>
      group.children.filter(item => item.isLine)));
    const opacities = lines.map(line => line.material.opacity);
    // Keep the night hemisphere facing the travelling camera even when
    // the destination is on the other side of Earth from the ship.
    const lighting = night && this.nightLighting?.();
    const sun = lighting?.length ? lighting[0].uSunDir.value.clone() : null;
    const chart = this.imagery?.uniforms;
    const inset = chart?.uArrivalTile?.value;
    const opacity = inset?.z;
    const district = chart?.uHarbour?.value;
    const cloud = night && this.cloudOpacity;
    const opacityAbove = cloud?.value;
    try {
      if (port && district) {
        const strength = 1-(port === paris ? smoothstep(distance,2.075,2.21) : smoothstep(distance,2.18,2.34));
        // Paris uses physical view height to carry the street lighting
        // into the coarser region independently of screen resolution.
        district.set(.5+port.lon/360,.5+port.lat/180,port.yaw ? strength : -strength,
          port === paris ? harbourHeight(distance,port)*port.km : 0);
      }
      // Close to the surface a single orbital cloud texel can hide a
      // whole harbour. Hand cloud shading over to the local sky here.
      if (cloud) cloud.value *= smoothstep(this.range, .22, 1.08);
      // The wide chart spans several meanders outside the illustrated
      // district. Retire those lines before the nearer banks emerge.
      if (!night && inset && chart.uArrivalSpan?.value > 5) {
        inset.z *= smoothstep(distance, 1.995, 2.152) * (.40 + .60*smoothstep(distance,2.235,2.35));
      }
      if (sun) {
        const turn = new THREE.Quaternion().setFromUnitVectors(
          this.origin.position.clone().normalize(), this.camera.position.clone().normalize());
        for (const uniforms of lighting) uniforms.uSunDir.value.copy(sun).applyQuaternion(turn);
      }
      const outline = smoothstep(this.range, .36, 1.08);
      lines.forEach(line => { line.material.opacity *= outline; });
      // Shrink raised pins into their map positions before crossing the clouds.
      const scale = Math.max(.0001, smoothstep(back, .47, .98));
      symbols.forEach(item => item.scale.multiplyScalar(scale));
      renderer.shadowMap.enabled = false;
      if (!direct) {
        renderer.getDrawingBufferSize(this.size);
        if (port && chart?.uHarbourPlane) {
          harbourProjection(chart.uHarbourPlane.value, port, local, distance, this.size);
        }
        if (this.buffer.width !== this.size.x || this.buffer.height !== this.size.y) {
          this.buffer.setSize(this.size.x, this.size.y);
        }
        renderer.setRenderTarget(this.buffer);
      }
      renderer.render(this.scene, this.camera);
    } finally {
      if (port && district) district.set(0,0,0,0);
      if (cloud) cloud.value = opacityAbove;
      if (inset) inset.z = opacity;
      if (sun) for (const uniforms of lighting) uniforms.uSunDir.value.copy(sun);
      if (!direct) renderer.setRenderTarget(target);
      symbols.forEach((item, i) => item.scale.copy(sizes[i]));
      lines.forEach((line,i) => { line.material.opacity = opacities[i]; });
      renderer.shadowMap.enabled = shadows;
    }
    return direct;
  }

  dispose() {
    this.buffer.dispose();
  }
}

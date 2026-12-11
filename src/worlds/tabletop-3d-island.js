// 3D Extruded Living Country Island Geometry, Biome Props, Landmarks & Lantern Builders
// Extracted from country-tabletop-3d.js so each module stays concise and focused.

import * as THREE from 'three';
import { createLandmarkModel } from '../globe/landmark-models.js';
import { extractOuterRings } from '../ui/media-theater.js';
import {
  createMiniTree3D,
  createMiniBoat3D,
  createMiniTrain3D,
  createMiniCloud3D,
  createMiniBird3D
} from './world-props-3d.js';

const DEG2RAD = Math.PI / 180;
export const ISLAND_RADIUS = 1.55;
export const ISLAND_THICKNESS = 0.14;

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function hexToInt(hexStr, fallback = 0xcbd8a8) {
  if (typeof hexStr === 'number') return hexStr;
  const clean = String(hexStr || '').replace('#', '').trim();
  if (/^[0-9a-f]{6}$/i.test(clean)) return parseInt(clean, 16);
  return fallback;
}

/**
 * Projects outer GeoJSON rings of a country cleanly into a centered tabletop square [-1.35..1.35].
 */
export function projectCountryRingsToTabletop(country, geoEntry) {
  const rawRings = extractOuterRings(geoEntry);
  const refLat = Number(country?.lat ?? 0);
  const refLon = Number(country?.lon ?? country?.lng ?? 0);
  const cosLat = Math.max(0.28, Math.cos(refLat * DEG2RAD));

  const unwrapLon = (lon) => {
    let d = lon - refLon;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return refLon + d;
  };

  if (!rawRings.length) {
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      pts.push([Math.cos(a) * 0.95, Math.sin(a) * 0.72]);
    }
    return {
      shapes: [pts],
      projectLatLon: (lat, lon) => ({
        x: clamp((unwrapLon(lon) - refLon) * cosLat * 0.65, -0.78, 0.78),
        z: clamp(-(lat - refLat) * 0.65, -0.58, 0.58)
      }),
      bounds: { minX: -0.95, maxX: 0.95, minY: -0.72, maxY: 0.72 }
    };
  }

  const scored = [];
  for (const ring of rawRings) {
    if (!Array.isArray(ring) || ring.length < 3) continue;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const pts = [];
    const step = ring.length > 140 ? Math.ceil(ring.length / 110) : 1;
    for (let i = 0; i < ring.length; i += step) {
      const p = ring[i];
      if (!Array.isArray(p) || p.length < 2) continue;
      const x = (unwrapLon(p[0]) - refLon) * cosLat;
      const y = p[1] - refLat;
      pts.push([x, y]);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (pts.length < 3) continue;
    const area = Math.max(0.0001, (maxX - minX) * (maxY - minY));
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    scored.push({ pts, minX, maxX, minY, maxY, area, distFromCenter: Math.hypot(cx, cy) });
  }

  scored.sort((a, b) => b.area - a.area);
  const largest = scored[0];
  const kept = scored
    .filter((r, idx) => idx === 0 || (r.area >= largest.area * 0.012 && r.distFromCenter < Math.max(24, (largest.maxX - largest.minX) * 1.9)))
    .slice(0, 7);

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const r of kept) {
    if (r.minX < minX) minX = r.minX;
    if (r.maxX > maxX) maxX = r.maxX;
    if (r.minY < minY) minY = r.minY;
    if (r.maxY > maxY) maxY = r.maxY;
  }

  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const span = Math.max(0.08, maxX - minX, maxY - minY);
  const scale = (ISLAND_RADIUS * 1.62) / span;
  const shapes = kept.map((r) => r.pts.map(([x, y]) => [(x - cx) * scale, (y - cy) * scale]));

  const projectLatLon = (lat, lon) => {
    const px = ((unwrapLon(lon) - refLon) * cosLat - cx) * scale;
    const py = ((lat - refLat) - cy) * scale;
    return {
      x: clamp(px, -ISLAND_RADIUS * 0.96, ISLAND_RADIUS * 0.96),
      z: clamp(-py, -ISLAND_RADIUS * 0.96, ISLAND_RADIUS * 0.96)
    };
  };

  return {
    shapes,
    projectLatLon,
    bounds: {
      minX: (minX - cx) * scale,
      maxX: (maxX - cx) * scale,
      minY: (minY - cy) * scale,
      maxY: (maxY - cy) * scale
    }
  };
}

function createWaterDiscTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half * 0.88, half * 0.82, 10, half, half, half);
  grad.addColorStop(0, '#D4ECE5');
  grad.addColorStop(0.45, '#8BC2C9');
  grad.addColorStop(0.84, '#5E98AD');
  grad.addColorStop(1, 'rgba(94, 152, 173, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const sunGrad = ctx.createRadialGradient(half * 0.68, half * 0.58, 4, half * 0.68, half * 0.58, half * 0.52);
  sunGrad.addColorStop(0, 'rgba(255, 232, 168, 0.42)');
  sunGrad.addColorStop(1, 'rgba(255, 224, 148, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(78, 56, 41, 0.09)';
  ctx.lineWidth = 1.2;
  for (const r of [56, 86, 110]) {
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLanternGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const h = size * 0.5;
  const grad = ctx.createRadialGradient(h, h, 2, h, h, h);
  grad.addColorStop(0, 'rgba(255, 224, 128, 0.92)');
  grad.addColorStop(0.32, 'rgba(255, 148, 42, 0.52)');
  grad.addColorStop(0.68, 'rgba(255, 96, 18, 0.16)');
  grad.addColorStop(1, 'rgba(255, 80, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function isPointInRing2D(px, py, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function isPointInAnyRing2D(px, py, shapes) {
  for (const ring of shapes) {
    if (ring.length >= 3 && isPointInRing2D(px, py, ring)) return true;
  }
  return false;
}

/**
 * Populates a 3D country island scene inside `worldGroup` and returns live animated handles.
 */
export function buildCountryIslandScene(worldGroup, country, geoEntry, worldPack) {
  const palette = worldPack?.palette || {};
  const landHex = hexToInt(palette.land, 0xcbd8a8);
  const sideHex = hexToInt(palette.landShade, 0x998162);
  const accentHex = hexToInt(palette.accent, 0xd45242);

  const activeLandmarks = [];
  const pickables = [];
  const animatedBirds = [];
  const animatedClouds = [];
  const animatedBoats = [];
  const floatingLanterns = [];
  const lanternMaterials = [];
  const nightMaterials = [];
  let animatedTrain = null;

  // 1. Soft watercolor ocean disc beneath the sculpted island
  const waterTex = createWaterDiscTexture();
  const waterGeo = new THREE.CircleGeometry(ISLAND_RADIUS * 1.65, 48);
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    roughness: 0.42,
    metalness: 0.06,
    transparent: true,
    opacity: 0.96
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.y = -0.02;
  waterMesh.userData = { ownGeometry: true, ownMaterial: true };
  worldGroup.add(waterMesh);

  // 2. Sculpted bevelled extruded country landmass
  const proj = projectCountryRingsToTabletop(country, geoEntry);
  const topMat = new THREE.MeshStandardMaterial({ color: landHex, roughness: 0.78, metalness: 0.02, flatShading: true });
  const sideMat = new THREE.MeshStandardMaterial({ color: sideHex, roughness: 0.85, metalness: 0.02, flatShading: true });

  for (const ringPts of proj.shapes) {
    if (ringPts.length < 3) continue;
    const shape = new THREE.Shape();
    shape.moveTo(ringPts[0][0], ringPts[0][1]);
    for (let i = 1; i < ringPts.length; i++) shape.lineTo(ringPts[i][0], ringPts[i][1]);
    shape.closePath();

    try {
      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: ISLAND_THICKNESS,
        bevelEnabled: true,
        bevelThickness: 0.026,
        bevelSize: 0.024,
        bevelSegments: 2,
        curveSegments: 4
      });
      extrudeGeo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(extrudeGeo, [topMat, sideMat]);
      mesh.position.y = 0;
      mesh.userData = { ownGeometry: true, ownMaterial: true };
      worldGroup.add(mesh);
    } catch {}
  }

  const landTopY = ISLAND_THICKNESS + 0.026;

  // 3. Place ALL country 3D landmarks
  const landmarks = Array.isArray(country?.landmarks) ? country.landmarks : [];
  const placedPoints = [];
  const vignetteByLmIdx = new Map();
  for (const v of (worldPack?.vignettes || [])) {
    if (Number.isInteger(v.landmarkIndex)) vignetteByLmIdx.set(v.landmarkIndex, v);
  }
  const landmarkVignettes = (worldPack?.vignettes || []).filter((v) => v.category === 'landmark');

  landmarks.slice(0, 6).forEach((lm, idx) => {
    const p = proj.projectLatLon(Number(lm.lat ?? country.lat), Number(lm.lon ?? country.lon));
    let x = p.x;
    let z = p.z;
    for (let tries = 0; tries < 10; tries++) {
      if (!placedPoints.some((q) => Math.hypot(q.x - x, q.z - z) < 0.34)) break;
      const angle = idx * 1.7 + tries * 0.9;
      x = clamp(x + Math.cos(angle) * 0.14, -1.15, 1.15);
      z = clamp(z + Math.sin(angle) * 0.14, -1.15, 1.15);
    }
    placedPoints.push({ x, z });

    try {
      const holder = new THREE.Group();
      holder.position.set(x, landTopY, z);

      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.135, 0.15, 0.022, 16),
        new THREE.MeshStandardMaterial({ color: 0xf0e4ca, roughness: 0.62, metalness: 0.04 })
      );
      pad.position.y = 0.011;
      pad.userData = { ownGeometry: true, ownMaterial: true };
      holder.add(pad);

      const rim = new THREE.Mesh(
        new THREE.RingGeometry(0.14, 0.165, 24),
        new THREE.MeshBasicMaterial({ color: 0xe5b869, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
      );
      rim.rotation.x = -Math.PI / 2;
      rim.position.y = 0.024;
      rim.userData = { ownGeometry: true, ownMaterial: true };
      holder.add(rim);

      const built = createLandmarkModel(lm, country, { detail: 'diorama', scale: 1.0 });
      if (built?.group) {
        built.group.position.y = 0.022;
        built.group.scale.setScalar(0.95);
        holder.add(built.group);
        activeLandmarks.push(built);
        if (Array.isArray(built.nightMaterials)) nightMaterials.push(...built.nightMaterials);
      }

      const linkedVig = vignetteByLmIdx.get(idx) || landmarkVignettes[idx] || {
        id: `lm3d_${idx}`,
        category: 'landmark',
        art: 'castle_keep',
        title: lm.name,
        localName: lm.state || country?.name || '',
        story: lm.detail || lm.tagline || `Iconic landmark of ${country?.name}.`,
        funFact: lm.tagline || 'Drag to admire this sculpted 3D miniature from every angle!',
        landmarkIndex: idx
      };

      holder.userData.vignette = linkedVig;
      worldGroup.add(holder);
      pickables.push({ meshRoot: holder, vignette: linkedVig, baseY: landTopY, bounceT: 0 });
    } catch {}
  });

  // 4. Sculpted 3D biome trees, peaks, cottages & lanterns strictly ON dry land
  const propTypes = worldPack?.tabletop3d?.propTypes || ['oak_tree', 'pine_tree', 'cottage_mini', 'lantern_post'];
  const seedBase = (country?.iso2 || 'XX').charCodeAt(0) * 31 + ((country?.iso2 || 'XX').charCodeAt(1) || 7);
  let propCount = 0;
  for (let i = 0; i < 160 && propCount < 14; i++) {
    const s1 = Math.sin(seedBase + i * 12.9898) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(seedBase + i * 78.233) * 43758.5453;
    const r2 = s2 - Math.floor(s2);
    const sx = proj.bounds.minX + r1 * (proj.bounds.maxX - proj.bounds.minX);
    const sy = proj.bounds.minY + r2 * (proj.bounds.maxY - proj.bounds.minY);
    if (!isPointInAnyRing2D(sx, sy, proj.shapes)) continue;
    const px = sx;
    const pz = -sy;
    if (placedPoints.some((q) => Math.hypot(q.x - px, q.z - pz) < 0.24)) continue;
    placedPoints.push({ x: px, z: pz });

    const prop = createMiniTree3D(propTypes[propCount % propTypes.length], 0.85 + r1 * 0.32);
    prop.position.set(px, landTopY, pz);
    prop.rotation.y = r2 * Math.PI * 2;
    prop.traverse((node) => {
      if (node.material?.userData?.isTabletopLantern) lanternMaterials.push(node.material);
    });
    worldGroup.add(prop);
    propCount++;
  }

  // 5. Coastal gliding 3D miniature boats
  const coastCraft = worldPack?.tabletop3d?.coastCraft || 'fishing_boat';
  for (let b = 0; b < 2; b++) {
    const boat = createMiniBoat3D(coastCraft, accentHex);
    boat.scale.setScalar(1.05);
    worldGroup.add(boat);
    animatedBoats.push({ mesh: boat, orbitR: ISLAND_RADIUS * (1.16 + b * 0.22), phase: b * Math.PI + 0.6, speed: 0.16 - b * 0.04 });
  }

  // 6. Optional overland miniature train
  if (worldPack?.tabletop3d?.landCraft) {
    const train = createMiniTrain3D(accentHex);
    train.position.set(0, landTopY + 0.008, 0);
    worldGroup.add(train);
    animatedTrain = {
      mesh: train,
      rx: Math.max(0.35, (proj.bounds.maxX - proj.bounds.minX) * 0.32),
      rz: Math.max(0.28, (proj.bounds.maxY - proj.bounds.minY) * 0.28),
      y: landTopY + 0.006
    };
  }

  // 7. Drifting clouds & orbiting birds
  for (let c = 0; c < 4; c++) {
    const cloud = createMiniCloud3D(0.95 + (c % 2) * 0.3);
    const angle = (c / 4) * Math.PI * 2 + 0.4;
    const dist = 1.15 + (c % 2) * 0.45;
    cloud.position.set(Math.cos(angle) * dist, 0.78 + (c % 3) * 0.12, Math.sin(angle) * dist);
    worldGroup.add(cloud);
    animatedClouds.push({ mesh: cloud, angle, dist, baseY: cloud.position.y, speed: 0.055 + c * 0.01 });
  }

  for (let k = 0; k < 5; k++) {
    const bird = createMiniBird3D(k % 2 === 0 ? 0xfaf6ee : 0xf4d8c8);
    worldGroup.add(bird);
    animatedBirds.push({
      mesh: bird,
      angle: (k / 5) * Math.PI * 2,
      dist: 0.75 + (k % 3) * 0.28,
      y: 0.56 + (k % 2) * 0.14,
      speed: 0.42 + k * 0.05,
      flapOffset: k * 1.4
    });
  }

  // 8. Fiery glowing paper sky lanterns
  const lanternHex = worldPack?.tabletop3d?.nightLanternColor || 0xff7b1c;
  const bodyGeo = new THREE.CylinderGeometry(0.024, 0.017, 0.056, 12);
  const capGeo = new THREE.CylinderGeometry(0.014, 0.025, 0.012, 12);
  const lanternGeos = [bodyGeo, capGeo];
  const lanternGlowTex = createLanternGlowTexture();
  for (let l = 0; l < 10; l++) {
    const grp = new THREE.Group();
    const lMat = new THREE.MeshBasicMaterial({ color: 0xffb236, transparent: true, opacity: 0.0 });
    const capMat = new THREE.MeshBasicMaterial({ color: 0x4b2612, transparent: true, opacity: 0.0 });
    const haloMat = new THREE.SpriteMaterial({
      map: lanternGlowTex,
      color: lanternHex,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const body = new THREE.Mesh(bodyGeo, lMat);
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 0.032;
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(0.28, 0.28, 1);
    grp.add(body, cap, halo);

    const a = (l / 10) * Math.PI * 2 + 0.3;
    const dist = 0.42 + (l % 3) * 0.42;
    grp.position.set(Math.cos(a) * dist, 0.36 + (l % 4) * 0.16, Math.sin(a) * dist);
    grp.userData = { ownGeometry: false, ownMaterial: false };
    worldGroup.add(grp);
    floatingLanterns.push({ mesh: grp, mat: lMat, capMat, haloMat, angle: a, dist, baseY: grp.position.y, phase: l * 1.1 });
  }

  return {
    waterMesh,
    waterMat,
    activeLandmarks,
    pickables,
    animatedBirds,
    animatedClouds,
    animatedBoats,
    animatedTrain,
    floatingLanterns,
    lanternGeos,
    lanternGlowTex,
    lanternMaterials,
    nightMaterials
  };
}

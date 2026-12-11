// Tactile Sculpted 3D Miniature Props for the Living Country 3D Tabletop Island
// Inspired by Tiny Glade, Dorfromantik, Monument Valley, and Barefoot World Atlas.
// Uses lightweight low-poly geometries & warm matte PBR materials for locked 60 FPS on Metal/iPad.

import * as THREE from 'three';

const MAT_CACHE = new Map();

function getPropMat(key, opts) {
  if (MAT_CACHE.has(key)) return MAT_CACHE.get(key);
  const mat = new THREE.MeshStandardMaterial({
    roughness: 0.72,
    metalness: 0.04,
    flatShading: true,
    ...opts
  });
  MAT_CACHE.set(key, mat);
  return mat;
}

export function createMiniTree3D(kind = 'oak_tree', scale = 1) {
  const g = new THREE.Group();
  const trunkMat = getPropMat('trunk', { color: 0x7d5840, roughness: 0.82 });

  if (kind === 'sakura_tree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.09, 6), trunkMat);
    trunk.position.y = 0.045;
    g.add(trunk);
    const pink1 = getPropMat('sakura1', { color: 0xf6b8ca, emissive: 0x3b1a26, emissiveIntensity: 0.08 });
    const pink2 = getPropMat('sakura2', { color: 0xfad4df, emissive: 0x3b1a26, emissiveIntensity: 0.06 });
    const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), pink1);
    c1.position.set(0, 0.115, 0);
    const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.04, 0), pink2);
    c2.position.set(0.036, 0.1, 0.02);
    const c3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.038, 0), pink1);
    c3.position.set(-0.035, 0.098, -0.015);
    g.add(c1, c2, c3);
  } else if (kind === 'pine_tree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.016, 0.06, 5), trunkMat);
    trunk.position.y = 0.03;
    const pineMat = getPropMat('pine', { color: 0x3d7a55 });
    const cone1 = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 6), pineMat);
    cone1.position.y = 0.085;
    const cone2 = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.075, 6), pineMat);
    cone2.position.y = 0.135;
    g.add(trunk, cone1, cone2);
  } else if (kind === 'cypress_tree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.04, 5), trunkMat);
    trunk.position.y = 0.02;
    const cypMat = getPropMat('cypress', { color: 0x48764a });
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.145, 7), cypMat);
    body.position.y = 0.105;
    g.add(trunk, body);
  } else if (kind === 'palm_tree' || kind === 'date_palm') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.016, 0.12, 6), trunkMat);
    trunk.position.y = 0.06;
    trunk.rotation.z = 0.12;
    g.add(trunk);
    const frondMat = getPropMat('palm', { color: 0x5c9c59 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.01, 0.02), frondMat);
      frond.position.set(Math.cos(a) * 0.032 - 0.006, 0.122, Math.sin(a) * 0.032);
      frond.rotation.y = -a;
      frond.rotation.z = -0.35;
      g.add(frond);
    }
  } else if (kind === 'baobab_tree') {
    const bTrunk = getPropMat('baobabTrunk', { color: 0xb0805a });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.04, 0.11, 7), bTrunk);
    trunk.position.y = 0.055;
    const crownMat = getPropMat('acacia', { color: 0x6f9a56 });
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.05, 0.03, 7), crownMat);
    top.position.y = 0.125;
    g.add(trunk, top);
  } else if (kind === 'acacia_tree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.015, 0.1, 5), trunkMat);
    trunk.position.y = 0.05;
    const crownMat = getPropMat('acacia', { color: 0x6f9a56 });
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.055, 0.024, 7), crownMat);
    canopy.position.y = 0.11;
    g.add(trunk, canopy);
  } else if (kind === 'cactus') {
    const cMat = getPropMat('cactus', { color: 0x568d52 });
    const main = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.12, 6), cMat);
    main.position.y = 0.06;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.05, 5), cMat);
    arm.position.set(0.024, 0.075, 0);
    g.add(main, arm);
  } else if (kind === 'snow_peak' || kind === 'glacier_peak') {
    const rockMat = getPropMat('peakRock', { color: 0x7c8a96 });
    const snowMat = getPropMat('peakSnow', { color: 0xf7f8fa, roughness: 0.5 });
    const base = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.17, 6), rockMat);
    base.position.y = 0.085;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.075, 6), snowMat);
    cap.position.y = 0.136;
    g.add(base, cap);
  } else if (kind === 'sand_dune') {
    const duneMat = getPropMat('dune', { color: 0xe6be7a });
    const dune = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.055, 6), duneMat);
    dune.scale.set(1.3, 0.8, 0.85);
    dune.position.y = 0.022;
    g.add(dune);
  } else if (kind === 'cottage_mini' || kind === 'villa_mini' || kind === 'chalet_mini' || kind === 'cabin_mini') {
    const wallColor = kind === 'cabin_mini' ? 0xb5493b : 0xf4ece0;
    const roofColor = kind === 'villa_mini' ? 0xc96244 : kind === 'chalet_mini' ? 0x6f523d : 0xc65848;
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.052, 0.058),
      getPropMat(`wall_${wallColor}`, { color: wallColor })
    );
    wall.position.y = 0.026;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.058, 0.046, 4),
      getPropMat(`roof_${roofColor}`, { color: roofColor })
    );
    roof.position.y = 0.074;
    roof.rotation.y = Math.PI * 0.25;
    g.add(wall, roof);
  } else if (kind === 'lantern_post') {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.085, 5), trunkMat);
    post.position.y = 0.042;
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a0,
      emissive: 0xff9b3a,
      emissiveIntensity: 0.45,
      roughness: 0.3
    });
    glowMat.userData.isTabletopLantern = true;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), glowMat);
    lamp.position.y = 0.095;
    g.add(post, lamp);
  } else {
    // Warm storybook oak / olive / maple tree
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.07, 5), trunkMat);
    trunk.position.y = 0.035;
    const leafColor = kind === 'olive_tree' ? 0x8ea367 : 0x689c5a;
    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.052, 0),
      getPropMat(`leaf_${leafColor}`, { color: leafColor })
    );
    crown.position.y = 0.095;
    g.add(trunk, crown);
  }

  g.scale.setScalar(scale);
  return g;
}

export function createMiniBoat3D(kind = 'fishing_boat', accentHex = 0xd45242) {
  const g = new THREE.Group();
  const hullMat = getPropMat(`boatHull_${kind}`, {
    color: kind === 'gondola_boat' ? 0x3b3532 : 0x99623b
  });
  const sailMat = getPropMat(`boatSail_${accentHex}`, {
    color: kind === 'chinese_junk' ? accentHex : 0xfbf4e4,
    side: THREE.DoubleSide
  });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.042), hullMat);
  hull.position.y = 0.013;
  const prow = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.045, 4), hullMat);
  prow.rotation.z = -Math.PI / 2;
  prow.position.set(0.072, 0.016, 0);
  g.add(hull, prow);

  if (kind !== 'gondola_boat') {
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.005, 0.11, 5),
      getPropMat('mast', { color: 0x6b472f })
    );
    mast.position.y = 0.068;
    const sail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.095, 3), sailMat);
    sail.position.set(0.01, 0.072, 0);
    sail.scale.set(0.35, 1, 1);
    g.add(mast, sail);
  } else {
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 0.025, 0.03),
      getPropMat('gondolaCabin', { color: 0xc94e44 })
    );
    cabin.position.set(0, 0.032, 0);
    g.add(cabin);
  }
  return g;
}

export function createMiniTrain3D(accentHex = 0x3b79a8) {
  const g = new THREE.Group();
  const bodyMat = getPropMat(`train_${accentHex}`, { color: 0xfaf6ee });
  const stripeMat = getPropMat(`trainStripe_${accentHex}`, { color: accentHex });
  const car = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, 0.034), bodyMat);
  car.position.y = 0.02;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.01, 0.036), stripeMat);
  stripe.position.y = 0.018;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.038, 6), bodyMat);
  nose.rotation.z = -Math.PI / 2;
  nose.position.set(0.076, 0.018, 0);
  g.add(car, stripe, nose);
  return g;
}

export function createMiniCloud3D(scale = 1) {
  const g = new THREE.Group();
  const mat = getPropMat('cloud', { color: 0xfffbf2, roughness: 0.92, transparent: true, opacity: 0.88 });
  const p1 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 7), mat);
  const p2 = new THREE.Mesh(new THREE.SphereGeometry(0.056, 8, 7), mat);
  p2.position.set(0.065, -0.012, 0.01);
  const p3 = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 7), mat);
  p3.position.set(-0.06, -0.014, -0.01);
  g.add(p1, p2, p3);
  g.scale.set(scale * 1.15, scale * 0.65, scale * 0.85);
  return g;
}

export function createMiniBird3D(colorHex = 0xfaf6ee) {
  const g = new THREE.Group();
  const mat = getPropMat(`bird_${colorHex}`, { color: colorHex, side: THREE.DoubleSide });
  const leftWing = new THREE.Mesh(new THREE.PlaneGeometry(0.042, 0.018), mat);
  leftWing.position.set(-0.02, 0, 0);
  leftWing.rotation.x = -Math.PI / 2;
  const rightWing = new THREE.Mesh(new THREE.PlaneGeometry(0.042, 0.018), mat);
  rightWing.position.set(0.02, 0, 0);
  rightWing.rotation.x = -Math.PI / 2;
  g.add(leftWing, rightWing);
  g.userData.leftWing = leftWing;
  g.userData.rightWing = rightWing;
  return g;
}

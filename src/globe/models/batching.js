import * as THREE from 'three';
import { bakeSkyVisibility } from './occlusion.js';

// Flatten local transforms, including mirrored components. Globe batches share a
// vertex palette, while the viewer retains an independent PBR finish per batch.
export function mergeMeshBucketToGeometry(meshes, vertexColors = true, packFinish = false) {
  let totalVerts = 0;
  for (let i = 0; i < meshes.length; i++) {
    const g = meshes[i].geometry;
    if (!g || !g.attributes?.position) continue;
    totalVerts += g.index ? g.index.count : g.attributes.position.count;
  }
  if (totalVerts === 0) return null;

  const posOut = new Float32Array(totalVerts * 3);
  const normOut = new Float32Array(totalVerts * 3);
  // A material batch already supplies its base colour. In that case
  // preserve only the authored per-vertex tint, including indexed meshes.
  const painted = !vertexColors && meshes.some(mesh=>mesh.geometry?.attributes.color);
  const colOut = vertexColors || painted ? new Float32Array(totalVerts * 3) : null;
  // The opaque globe batch keeps the two PBR coefficients in two bytes per vertex.
  const finish = packFinish ? new Uint8Array(totalVerts * 2) : null;
  const vPos = new THREE.Vector3();
  const vNorm = new THREE.Vector3();
  const normMat = new THREE.Matrix3();
  let cursor = 0;

  for (let i = 0; i < meshes.length; i++) {
    const mesh = meshes[i];
    const g = mesh.geometry;
    if (!g || !g.attributes?.position) continue;
    if (!g.attributes.normal) g.computeVertexNormals();

    const posAttr = g.attributes.position;
    const normAttr = g.attributes.normal;
    const idxAttr = g.index;
    const count = idxAttr ? idxAttr.count : posAttr.count;
    const mat = mesh.material;
    const tint = g.attributes.color;
    const col = !vertexColors ? { r: 1, g: 1, b: 1 } : mat?.color || { r: 0.85, g: 0.82, b: 0.76 };
    const cr = col.r;
    const cg = col.g;
    const cb = col.b;
    const roughness = Math.round(mat.roughness * 255);
    const metalness = Math.round(mat.metalness * 255);
    const flipped = mesh.matrixWorld.determinant() < 0;
    normMat.getNormalMatrix(mesh.matrixWorld);

    for (let k = 0; k < count; k += 3) {
      const i0 = idxAttr ? idxAttr.getX(k) : k;
      const i1 = idxAttr ? idxAttr.getX(flipped ? k + 2 : k + 1) : (flipped ? k + 2 : k + 1);
      const i2 = idxAttr ? idxAttr.getX(flipped ? k + 1 : k + 2) : (flipped ? k + 1 : k + 2);

      for (let t = 0; t < 3; t++) {
        const vi = t === 0 ? i0 : t === 1 ? i1 : i2;
        vPos.fromBufferAttribute(posAttr, vi).applyMatrix4(mesh.matrixWorld);
        vNorm.fromBufferAttribute(normAttr, vi).applyMatrix3(normMat).normalize();
        const o = cursor * 3;
        posOut[o] = vPos.x;
        posOut[o + 1] = vPos.y;
        posOut[o + 2] = vPos.z;
        normOut[o] = vNorm.x;
        normOut[o + 1] = vNorm.y;
        normOut[o + 2] = vNorm.z;
        if (colOut) {
          colOut[o] = tint ? cr * tint.getX(vi) : cr;
          colOut[o + 1] = tint ? cg * tint.getY(vi) : cg;
          colOut[o + 2] = tint ? cb * tint.getZ(vi) : cb;
        }
        if (finish) {
          finish[cursor * 2] = roughness;
          finish[cursor * 2 + 1] = metalness;
        }
        cursor++;
      }
    }
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(posOut, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normOut, 3));
  if (colOut) merged.setAttribute('color', new THREE.BufferAttribute(colOut, 3));
  if (finish) {
    merged.setAttribute('surface', new THREE.BufferAttribute(finish, 2, true));
    bakeSkyVisibility([merged]);
  }
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  merged.userData.sharedAsset = vertexColors;
  return merged;
}

// A turntable owns its transient buffers. Source geometries and static materials
// stay in their pools, and window emission remains independent between viewers.
export function batchTurntable(group) {
  const parts = batchTurntableSteps(group);
  let step;
  do step = parts.next(); while (!step.done);
  return step.value;
}

export function* batchTurntableSteps(group) {
  group.updateMatrixWorld(true);
  const buckets = new Map();
  group.traverse(mesh => {
    if (!mesh.isMesh) return;
    if (!buckets.has(mesh.material)) buckets.set(mesh.material, []);
    buckets.get(mesh.material).push(mesh);
  });
  group.clear();
  yield;
  let vertices = 0;
  for (const [material, meshes] of buckets) {
    const geometry = mergeMeshBucketToGeometry(meshes, false);
    if (!geometry) continue;
    const batch = new THREE.Mesh(geometry, material);
    batch.castShadow = !material.userData.isNightGlow;
    batch.receiveShadow = true;
    group.add(batch);
    vertices += geometry.attributes.position.count;
    if (vertices >= 45000) {
      yield;
      vertices = 0;
    }
  }
  if (group.userData.modelId) {
    yield;
    bakeSkyVisibility(group.children.filter(mesh => mesh.castShadow).map(mesh => mesh.geometry));
  }
  return group;
}

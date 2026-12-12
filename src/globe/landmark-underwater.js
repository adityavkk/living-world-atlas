import * as THREE from 'three';
import { mergeMeshBucketToGeometry } from './models/batching.js';

const { sin, cos, hypot } = Math;
const { smoothstep } = THREE.MathUtils;

function seabed(ground, level, time, random) {
  const { position, color } = ground.geometry.attributes;
  const sand = new THREE.Color(0xbad7bf), deep = new THREE.Color(0x17637b), tint = new THREE.Color();
  function heightAt(x, z) {
    const shelf = smoothstep(hypot(x, z), 0.11, 0.46);
    return level + 0.003 + shelf * (0.014 * sin(32 * x + 15 * z) * cos(27 * z) + 0.007 * sin(44 * z - x * 9));
  }
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    position.setY(i, heightAt(x, z));
    const depth = smoothstep(hypot(x, z) + 0.035 * cos(32 * x) * sin(27 * z), 0.06, 0.38);
    tint.copy(sand).lerp(deep, depth).multiplyScalar(0.87 + 0.12 * random()).toArray(color.array, i * 3);
  }
  ground.geometry.computeVertexNormals();
  ground.material.customProgramCacheKey = () => 'reef-sand';
  ground.material.onBeforeCompile = shader => {
    shader.uniforms.currentTime = time;
    shader.vertexShader = 'varying vec2 bed;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nbed = position.xz;');
    shader.fragmentShader = 'varying vec2 bed; uniform float currentTime;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
      float t = currentTime * .49;
      vec2 q = bed * 103.;
      q += .67 * sin(q.yx * .84 + t) + .41 * cos(q * 1.42 - t);
      vec2 waves = sin(q + .41 * cos(q.yx * 1.84 - t));
      float net = abs(waves.x + waves.y + .48 * sin(dot(q,vec2(.63,-1.18)) + t));
      float glint = (1. - smoothstep(.0, .24, net)) * (1. - smoothstep(.13, .57, length(bed)));
      float ripple = sin(440. * bed.y + 2.6 * sin(72. * bed.x + 35. * bed.y));
      float clarity = 1. - smoothstep(.001, .006, length(fwidth(bed)));
      diffuseColor.rgb *= .91 + clarity * (.055 * ripple + vec3(.22,.46,.51) * glint);`);
  };
  return heightAt;
}

// A single instanced rock mesh forms both the weathered outcrops and the
// stacks of plate coral. Curved grass blades share a second draw call.
function reefEdge(group, heightAt, random, quality, garden) {
  const count = [45, 82, 124][quality];
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1),
    new THREE.MeshStandardMaterial({ roughness: 1 }), count * 8);
  const blade = new THREE.PlaneGeometry(1, 1, 1, 6);
  const v = blade.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const h = v.getY(i) + 0.5;
    v.setXYZ(i, v.getX(i) * (1 - h * h), h, h * (0.22 + 0.12 * sin(7 * h)));
  }
  blade.computeVertexNormals();
  const grass = new THREE.InstancedMesh(blade, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), count * 9);
  const part = new THREE.Object3D(), tint = new THREE.Color();
  function place(mesh, index, color, x, y, z, w, h, d, yaw) {
    part.position.set(x, y, z);
    part.scale.set(w, h, d);
    part.rotation.y = yaw;
    part.updateMatrix();
    mesh.setMatrixAt(index, part.matrix);
    mesh.setColorAt(index, tint.set(color).multiplyScalar(0.7 + random() * 0.45));
  }
  for (let i = 0; i < count; i++) {
    const a = i * 2.4, r = (garden ? 0.107 : 0.132) + random() ** 1.4 * 0.54;
    const x = r * cos(a), z = r * sin(a);
    const size = (0.009 + random() * 0.016) * (0.57 + 2.9 * smoothstep(r, 0.14, 0.48));
    const y = heightAt(x, z);
    const coral = [0xe79563, 0xab6280, 0xd6ac68, 0x448b81][i % 4];
    for (let j = 0; j < 8; j++) {
      const b = j * 2.4 + a, plate = j > 3 && i % 3 !== 0;
      const radius = size * (plate ? 0.58 - 0.06 * (j - 4) : 1.25 - 0.13 * j);
      const step = size * (plate ? 0.26 : 0.43 * j);
      place(rocks, i * 8 + j, plate ? coral : j % 2 ? 0x43757a : 0x517e73,
        x + step * sin(b), y + (plate ? size * (0.49 + (j - 4) * 0.16) : 0), z + step * cos(b),
        radius, radius * (plate ? 0.23 : 0.52), radius * 0.87, b);
    }
    const gx = x + size * cos(a), gz = z + size * sin(a);
    for (let j = 0; j < 9; j++) {
      const h = size * (0.72 + 1.48 * random());
      place(grass, i * 9 + j, j % 2 ? 0x348776 : 0x6aa967, gx, heightAt(gx, gz) - 0.004,
        gz, size * 0.22, h, h, j * 2.4 + a);
    }
  }
  rocks.receiveShadow = rocks.castShadow = grass.receiveShadow = true;
  group.add(rocks, grass);
}

function swimmers(group, sculpture) {
  const fish = new Map();
  sculpture.updateMatrixWorld(true);
  for (const part of sculpture.children) {
    const id = part.userData.swimmer;
    if (id === undefined) continue;
    if (!fish.has(id)) fish.set(id, []);
    fish.get(id).push(part);
  }
  return Array.from(fish.values(), parts => {
    const geometry = mergeMeshBucketToGeometry(parts);
    geometry.userData.sharedAsset = false;
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true }));
    const centre = geometry.boundingBox.getCenter(new THREE.Vector3());
    geometry.translate(-centre.x, -centre.y, -centre.z);
    mesh.position.copy(centre);
    mesh.castShadow = mesh.receiveShadow = true;
    sculpture.remove(...parts);
    group.add(mesh);
    return { mesh, centre };
  });
}

export function underwaterSetting({ group, ground, seaLevel, variant, random, quality, sculpture }) {
  const time = { value: 0 };
  const heightAt = seabed(ground, seaLevel, time, random);
  reefEdge(group, heightAt, random, quality, variant === 'sculpture_garden');
  const school = swimmers(group, sculpture);
  const particles = new THREE.BufferGeometry();
  const coords = [];
  for (let i = 0; i < 780 + quality * 720; i++) {
    coords.push(random() - 0.5, random() * 0.41, random() - 0.5);
  }
  particles.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  const snow = new THREE.Points(particles, new THREE.PointsMaterial({
    size: 0.0015, color: 0xa7faff, transparent: true, opacity: 0.37,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  snow.material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <fog_vertex>',
      '#include <fog_vertex>\ngl_PointSize = min(gl_PointSize, 6.);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.a *= 1. - smoothstep(.06, .5, length(gl_PointCoord - .5));
      #ifdef USE_FOG
        diffuseColor.a *= smoothstep(.04, .17, vFogDepth);
      #endif`);
  };
  group.add(snow);
  function update(seconds) {
    time.value = seconds;
    snow.position.set(0.017 * sin(seconds * 0.21), 0.009 * cos(seconds * 0.35), 0);
    snow.rotation.y = seconds * 0.019;
    school.forEach(({ mesh, centre }, i) => {
      const t = seconds * 0.57 + i * 0.84;
      mesh.position.set(centre.x * 0.54 + 0.018 * sin(t), centre.y + 0.006 * sin(2 * t), centre.z + 0.009 * cos(t));
      mesh.rotation.y = Math.atan2(sin(t) * 0.5, cos(t)) + 0.09 * sin(9 * t);
    });
  }
  update.heightAt = heightAt;
  return update;
}

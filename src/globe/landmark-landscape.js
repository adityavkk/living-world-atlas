// An illustrated setting for the sculptures. Heights are in the same local
// units as the builders, not surveyed elevations or real building footprints.
import { districtStyle, addDistrict } from './landmark-districts.js';
import { backdrops } from './landmark-backdrops.js';
import * as THREE from 'three';
import { resolveLandmarkPlinthBiome } from './landmark-models.js';

const { sin, cos, hypot, max, min, abs } = Math;
const { smoothstep, lerp } = THREE.MathUtils;

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A loose formation banking around the site. The birds glide between wingbeats.
function makeFlock() {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  for (const side of [-1, 1]) {
    positions.push(0, 0, -0.004, side * 0.01, 0.002, -0.001, 0, 0, 0.007,
      side * 0.01, 0.002, -0.001, side * 0.017, 0, 0.006, 0, 0, 0.007);
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.MeshBasicMaterial({ color: 0x213649, side: THREE.DoubleSide });
  const flock = new THREE.InstancedMesh(geometry, material, 7);
  flock.frustumCulled = false;
  const pose = new THREE.Object3D();
  function fly(time) {
    const angle = time * 0.092 - 0.34;
    for (let i = 0; i < flock.count; i++) {
      const a = angle - i * 0.026;
      const r = 0.94 + 0.043 * i * (i % 2 === 0 ? 1 : -1);
      pose.position.set(sin(a) * r, 0.325 + 0.021 * sin(time * 0.77 + i * 7), -cos(a) * r);
      pose.rotation.set(0, -a - Math.PI / 2, 0.32 * sin(time + i * 0.48), 'YXZ');
      pose.scale.y = 1.8 + 1.6 * sin(time * 9 + 5 * i) * max(0, cos(time * 1.7 + i));
      pose.updateMatrix();
      flock.setMatrixAt(i, pose.matrix);
    }
    flock.instanceMatrix.needsUpdate = true;
  }
  return { flock, fly };
}

// Share the same continuous relief between the ground and the scenery placed
// on it. Builders seat their terrain on a thin, wide cylinder. Continue its
// surface into the surroundings while keeping masonry steps above ground.
export function makeLandscape(landmark, country, model, quality = 2) {
  const { modelId, group: sculpture } = model;
  const foot = sculpture.children[0];
  const bounds = foot?.geometry?.boundingBox;
  const disc = foot?.geometry?.type === 'CylinderGeometry' && bounds &&
    bounds.max.x * foot.scale.x > 0.11 && abs(foot.position.y) < 0.0001 && bounds.max.y * foot.scale.y < 0.034;
  const level = disc ? bounds.max.y * (foot.matrixAutoUpdate ? foot.scale.y : foot.matrix.elements[5]) * sculpture.scale.y : 0;
  const material = disc ? foot.material.name : '';
  const waterBase = ['turquoise', 'oceanDeep', 'glacierDeep'].includes(material);
  const soil = ['emerald', 'olive', 'savannaGrass', 'sandLight', 'forestDark', 'steppeGrass', 'snow'].includes(material);
  // The turntable needs a self-contained foot. In the explorer, replace
  // its flat caps with the continuous terrain and animated water surfaces.
  const caps = [];
  if (disc && (waterBase || soil)) {
    caps.push(foot);
    if (waterBase) for (const layer of [...sculpture.children]) {
      const box = layer.geometry?.boundingBox;
      if (layer.geometry?.type === 'CylinderGeometry' && box?.max.x >= 0.065 &&
          layer.position.y < 0.018 && box.max.y < 0.01 &&
          ['turquoise', 'oceanDeep', 'saltMirror'].includes(layer.material.name)) caps.push(layer);
    }
  }
  const biome = resolveLandmarkPlinthBiome(landmark, country);
  let seed = Math.round((landmark.lat + 90) * 10000 + (landmark.lon + 180) * 100);
  if (!model.isBespoke) {
    for (const letter of landmark.name) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619);
  }
  const random = seededRandom(seed);
  const zambianBank = modelId === 'victoria_iguazu_falls' && country.iso2 === 'ZM';
  const bearing = zambianBank ? -0.76 : model.isBespoke ? 0.38 : (random() < 0.5 ? -1 : 1) * (0.08 + random() * 0.65);
  const tilt = zambianBank ? 14 : model.isBespoke ? 0 : random() * 15 - 2;
  const relief = model.isBespoke ? 1 : 0.74 + random() * 0.56;
  const foliage = model.isBespoke ? 1 : 0.63 + random() * 0.47;
  const polar = /arctic|polar/.test(biome);
  const adobe = modelId === 'adobe_citadel';
  const dry = /desert|dunes/.test(biome) || (adobe && biome === 'alpine');
  const alpine = model.variant?.startsWith('alpine_');
  const mountain = !dry && (polar || biome === 'alpine');
  const savanna = /savanna|steppe/.test(biome);
  const shoreline = /coast|island|dunes/.test(biome);
  const bridge = /tower_bridge|golden_gate/.test(modelId);
  const canyon = modelId === 'grand_canyon';
  const atoll = waterBase && /atoll|barrier_reef|great_blue_hole|fongafale/.test(modelId) &&
    !/mountains|granite|jellyfish lake|lake tegano/i.test(landmark.name);
  const port = model.variant === 'quayside' || adobe && /\bport\b|riverfront|pearling|beach|lamu|zanzibar|algiers|doha|jeddah/i.test(landmark.name);
  const paris = modelId === 'eiffel_tower', sydney = modelId === 'sydney_opera', agra = modelId === 'taj_mahal';
  const coast = shoreline || waterBase || bridge || port;
  const urbanMosque = modelId === 'mosque_minaret' && !/minaret of jam|kunya-urgench/i.test(landmark.name);
  const town = urbanMosque || modelId === 'colonial_plaza' || landmark.kind === 'city' || /statue_liberty|christ_redeemer|golden_gate|burj_khalifa|dubrovnik|venice_campanile/.test(modelId) ||
    (adobe ? !/ruins|cliffs?|valley|tombs|archaeological|ancient|fortresses/i.test(landmark.name) :
    !mountain && !dry && !savanna && (
      /eiffel|palace|cathedral|tower_bridge|sydney_opera|colosseum|sagrada|st_basils|hagia_sophia|skyline|historic_hall|big_ben|burj_|petronas|duomo/.test(modelId)));
  const plaza = !adobe && !coast && !dry && !mountain && !savanna && (town ||
    /temple|mahal|mosque|pagoda|plaza|parthenon/.test(modelId));
  const seaLevel = waterBase ? level + 0.00016 : 0.0003;
  const phase = random() * Math.PI * 2;
  const group = new THREE.Group();
  const river = paris || agra || /giza_pyramids|karnak_temple|abu_simbel|st_basils/.test(modelId);
  const bay = /christ_redeemer|statue_liberty|golden_gate|table_mountain/.test(modelId);
  const sea = coast || canyon || river || bay;
  const density = [0.48, 0.8, 1][quality];
  const style = districtStyle(country, landmark, modelId, biome);
  const windows = { value: 0 };

  function height(x, z) {
    const r = hypot(x, z);
    const waves = sin(7 * x + phase + 2 * sin(4 * z)) * cos(6 * z + phase)
      + 0.46 * cos(16 * x - 9 * z + phase) + 0.22 * sin(38 * z + 21 * x + phase)
      + 0.08 * cos(83 * x - 31 * z);
    const foothills = smoothstep(r, 0.19, 0.64);
    const ridge = smoothstep(r, 0.43, 1.15);
    let y = 0.0001 + foothills * (0.022 + 0.022 * waves * relief)
      + ridge * (mountain ? 0.29 : dry ? 0.095 : town || plaza ? 0.05 : 0.112) * (0.91 + waves * 0.56);
    if (style === 'blue') {
      y += (0.104 * smoothstep(-z, 0.1, 0.56) + 0.159 * ridge) * (0.92 + 0.34 * waves);
    } else if (river) {
      const offset = paris || agra ? 0.315 : modelId === 'st_basils' ? 0.415 : 0.327;
      const bank = abs(z + offset - 0.052 * sin(x * 4));
      y = lerp(-0.031, y + 0.016, smoothstep(bank, 0.058, 0.087));
    } else if (sydney) {
      const bank = max(abs(x + 0.374) - 0.297, abs(z + 0.421) - 0.128);
      const headland = abs(x + 0.374) - 0.27 - 0.38 * abs(z + 0.421);
      const bay = max(min(r - 0.4 + 0.064 * waves, bank), min(headland, 0.13 - abs(z + 0.421)));
      y = lerp(-0.029, 0.024 + 0.53 * y, smoothstep(bay, 0, 0.173));
      y = max(y, 0.066 * smoothstep(abs(x + 0.374), 0.275, 0.406) *
        (1 - smoothstep(abs(z + 0.421), 0.036, 0.137)));
      // Seat the two approaches on raised headlands all the way to the
      // abutments. The cross-section smooths out into the surrounding hills.
      const end = abs(abs(x + 0.374) - 0.444);
      const promontory = (1 - smoothstep(end, 0.061, 0.157)) * (1 - smoothstep(abs(z + 0.421), 0.052, 0.142));
      y = max(y, -0.029 + 0.1 * promontory);
    } else if (canyon) {
      const delta = abs(x - 0.066 * sin(10 * (z - Math.sign(z) * 0.154)) * smoothstep(r, 0.155, 0.32));
      // Continue the outward ledges into an undulating plateau while
      // preserving the river cleft and the eroded faces of the sculpture.
      const talus = smoothstep(r, 0.105, 0.175) * smoothstep(abs(x), 0.027, 0.14);
      const mesa = (0.094 + 0.022 * waves + 0.009 * sin(77 * z + waves * 2)) * talus;
      y = lerp(-0.014, max(y + 0.015 + 0.042 * foothills, mesa),
        smoothstep(delta, 0.018, 0.036 + 0.042 * foothills));
    } else if (atoll) {
      // Low, broken ribbons of sand around an open lagoon.
      const rim = abs(r - 0.72 - 0.13 * waves);
      y = seaLevel - 0.026 + 0.052 * (1 - smoothstep(rim, 0.01, 0.16)) * smoothstep(waves, -0.48, 0.46);
    } else if (port && waterBase) {
      const quay = 0.015 - z - max(0, x - 0.1) * 0.46 + 0.019 * waves * foothills;
      y = lerp(-0.022, y + 0.021, smoothstep(quay, -0.031, 0.054));
    } else if (port) {
      y = lerp(y + 0.018, -0.042, smoothstep(x - z * 0.45 + 0.04 * waves, 0.24, 0.34));
    } else if (bay && !bridge) {
      const inlet = r - 0.445 + 0.117 * waves;
      y = lerp(-0.028, y + 0.043 + waves * 0.035, smoothstep(inlet, 0, 0.127));
      if (!waterBase && !disc) y = lerp(0.003, y, smoothstep(r, 0.145, 0.21));
    } else if (modelId === 'golden_gate') {
      const bank = abs(x) - 0.12 - 0.15 * abs(z) + 0.046 * waves * foothills;
      y = lerp(-0.018, 0.046 + y, smoothstep(bank, -0.015, 0.021));
    } else if (bridge || waterBase) {
      const bank = bridge ? abs(x) - 0.139 + 0.022 * sin(z * 15) :
        shoreline ? r - 0.38 + 0.12 * waves : r - 0.175 + 0.026 * waves;
      const shore = bridge ? smoothstep(bank, -0.012, 0.045) :
        smoothstep(bank, 0, shoreline ? 0.24 : 0.1) * smoothstep(r, 0.16, 0.235);
      y = lerp(-0.032, seaLevel + max(0.008, y + 0.02 + (town ? 0.014 : 0.042) * waves), shore);
    } else if (shoreline) {
      y += lerp(0.003, -0.075, smoothstep(r + 0.036 * waves, 0.185, 0.315));
    }
    if (alpine) {
      // Slopes continue out of the former turntable rim. Preserve the
      // central valley floor and blend into the distant ridges unevenly.
      const apron = smoothstep(r + 0.015 * waves, 0.089, 0.151);
      const saddle = 0.008 + 0.037 * apron * (1 + 0.44 * waves);
      y = lerp(saddle, y, smoothstep(r, 0.17, 0.39));
    } else if (disc && !waterBase && !canyon) {
      y = lerp(soil ? level + 0.00016 : min(0.008, level * 0.72), y, smoothstep(r, 0.16, 0.238));
    }
    return y;
  }

  const base = new THREE.Color(polar ? 0xb2d7ea : mountain ? 0x658373 : dry ? 0xd6a56c :
    savanna ? 0xbaa353 : biome === 'tropical' ? 0x397556 : 0x719651);
  if (!model.isBespoke) base.offsetHSL((random() - 0.5) * 0.034, (random() - 0.5) * 0.098, (random() - 0.5) * 0.087);
  const high = new THREE.Color(mountain ? 0x677586 : dry ? 0xb36646 : savanna ? 0x907549 : 0x395e54);
  const snow = new THREE.Color(0xf1f8ff), sand = new THREE.Color(0xe5ca94);
  const tint = new THREE.Color();
  const segments = quality === 0 && !canyon ? 128 : 180;
  const terrain = new THREE.PlaneGeometry(5.6, 5.6, segments, segments);
  terrain.rotateX(-Math.PI / 2);
  const p = terrain.attributes.position;
  const colors = new Float32Array(p.count * 3);
  // Concentrate samples near the site, keeping the distant peaks inexpensive.
  const warp = a => a * (0.28 + 0.72 * abs(a) / 2.8);
  for (let i = 0; i < p.count; i++) {
    const x = warp(p.getX(i)), z = warp(p.getZ(i)), r = hypot(x, z);
    const y = height(x, z);
    p.setXYZ(i, x, y, z);
    tint.copy(base).lerp(high, smoothstep(y, 0.025, mountain ? 0.28 : 0.155));
    if (mountain) tint.lerp(snow, smoothstep(y + 0.028 * sin(28 * x + 13 * z), polar ? 0.02 : 0.23, polar ? 0.15 : 0.34));
    if (sea && y < seaLevel + (paris || agra ? 0.004 : 0.01)) tint.lerp(sand, 0.84);
    if (soil) tint.lerp(foot.material.color, 1 - smoothstep(r + sin(x * 33 + phase) * cos(z * 51) * 0.028, 0.086, 0.29));
    tint.multiplyScalar(0.92 + 0.07 * sin(x * 47) * cos(z * 64) + random() * 0.106);
    tint.toArray(colors, i * 3);
  }
  terrain.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrain.computeVertexNormals();
  const ground = new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }));
  // Evaluate paths per fragment so they stay smooth even grazing the ground.
  ground.material.customProgramCacheKey = () => plaza ? 'avenues' : 'outdoors';
  ground.material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 terrainXZ;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nterrainXZ = position.xz;');
    shader.fragmentShader = 'varying vec2 terrainXZ;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
      vec2 p = terrainXZ;
      float r = length(p);
      ${plaza ? `
        float trail = min(min(abs(p.x),abs(p.y)),abs(r-.184));
        float edge = max(.00045,fwidth(trail));
        vec3 gravel = mix(vec3(.58,.51,.39),vec3(.82,.76,.63),smoothstep(.010,.012,trail));
        diffuseColor.rgb = mix(diffuseColor.rgb,gravel,
          (1.-smoothstep(.013-edge,.013+edge,trail))*(1.-smoothstep(.36,.48,r)));` : ''}
      float detail = sin(p.y*133.+sin(p.x*54.))*cos(p.x*121.-p.y*56.);
      float grit = fract(sin(dot(floor(p*680.),vec2(13.14,94.23)))*1635.51)-.5;
      diffuseColor.rgb *= .98 + .042*detail + .14*grit*(1.-smoothstep(.0004,.002,length(fwidth(p))));`);
  };
  ground.receiveShadow = true;
  group.add(ground);

  const time = { value: 0 };
  if (sea) {
    const water = new THREE.MeshStandardMaterial({
      color: canyon ? 0x29acb1 : biome === 'island' || modelId === 'ha_long_bay' ? 0x1aabb2 : 0x217fa6,
      roughness: 0.26, metalness: 0.12
    });
    water.onBeforeCompile = shader => {
      shader.uniforms.waveTime = time;
      shader.vertexShader = 'varying vec2 seaUV;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nseaUV = position.xy;');
      shader.fragmentShader = 'uniform float waveTime; varying vec2 seaUV;\n' + shader.fragmentShader.replace(
        '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec2 q = seaUV * 80.;
        float wave = sin(q.y * 2.8 + 2. * sin(q.x * .48 + waveTime) + waveTime);
        float ripple = sin(q.y * 4. - q.x + 1.4 * waveTime + 1.7 * cos(q.x * 1.6));
        float vis = 1. - smoothstep(.6, 2.6, length(fwidth(q)));
        vec3 perturb = vec3(.042 * ripple, 0., .07 * wave + .036 * ripple);
        normal = normalize(normal + mat3(viewMatrix) * perturb * vis);
        float sheen = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.64,.84,.94), sheen * .65);
        diffuseColor.rgb += vis * smoothstep(1.67, 2., wave + ripple) * .11;`);
    };
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), water);
    lake.rotation.x = -Math.PI / 2;
    lake.position.y = canyon ? 0.0136 : seaLevel;
    lake.receiveShadow = true;
    group.add(lake);
  }

  // Scatter repeated geometry as instances, with individual scales and tints.
  const kinds = new Map();
  const dummy = new THREE.Object3D();
  function put(kind, color, x, y, z, w, h, d, yaw = 0, roll = 0) {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, yaw, roll);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    if (!kinds.has(kind)) kinds.set(kind, []);
    kinds.get(kind).push([dummy.matrix.clone(), new THREE.Color(color)]);
  }

  backdrops[modelId]?.(put, height, seaLevel);
  if (alpine) {
    // Clusters of talus and pines straddle the grass and exposed rock.
    for (let i = 0; i < 115 * density; i++) {
      const a = random() * Math.PI * 2, r = 0.12 + 0.15 * random();
      const x = sin(a) * r, z = cos(a) * r;
      if (z > 0 && abs(x) < 0.056) continue;
      const y = height(x, z), size = 0.005 + random() * 0.01;
      if (i % 3) put('rock', i % 2 ? 0x868476 : 0x738169, x, y, z, size * 1.4, size * 1.08, size, a);
      else {
        put('pine', 0x183f32, x, y + size, z, size * 0.72, size * 3.35, size * 0.72);
        put('pine', 0x32705c, x, y + size * 1.98, z, size * 0.55, size * 2.8, size * 0.55);
      }
    }
  }
  const forest = modelId === 'rainforest_canopy' || model.variant === 'mangrove';
  const pines = mountain || /boreal/.test(biome) || modelId === 'coastal_dunes';
  const greens = savanna ? [0x6d803f, 0x7f8b36, 0x455c2a] :
    [0x254c3a, 0x346d42, 0x579348, 0x437652, 0x719e4a];
  const pick = list => list[Math.floor(random() * list.length)];
  for (let i = 0; i < (forest ? 1350 : 850) * density * foliage; i++) {
    const a = random() * Math.PI * 2, r = 0.186 + random() ** 1.55 * 1.57;
    const x = sin(a) * r, z = cos(a) * r, y = height(x, z);
    if (sea && y < seaLevel + 0.008) continue;
    if (r < 0.35 && (abs(x) < 0.077 || abs(z) < 0.063 || r < 0.207)) continue;
    const size = (forest ? 1.78 : 1) * (0.005 + 0.012 * random()) * smoothstep(r, 0.14, 0.32);
    if (dry || polar || y > 0.215 || (mountain && random() < 0.21)) {
      put('rock', dry ? pick([0xae6d46, 0xc27b4a, 0xe9bf83]) : y > 0.31 || polar ? 0xe9f6ff : 0x78808a,
        x, y, z, size * 1.52, size * (0.56 + random()), size, a);
    } else if (!(town && r > 0.32 && style !== 'blue') && (!savanna || random() < 0.27)) {
      const h = size * (savanna ? 1.65 : 2.15);
      put('trunk', 0x60432c, x, y + h * 0.32, z, size * 0.17, h, size * 0.17);
      if (pines) {
        put('pine', 0x1e483a, x, y + h * 0.72, z, size * 0.72, h * 1.13, size * 0.72);
        put('pine', 0x34684c, x, y + h * 1.06, z, size * 0.5, h, size * 0.5);
      } else {
        const w = savanna ? 1.55 : 1;
        put('crown', pick(greens), x, y + h, z, size * w, size / w, size * w, a);
        put('crown', pick(greens), x + size * 0.6, y + h * 0.89, z, size * 0.74, size * 0.63, size * 0.76, a);
      }
    }
  }

  if (town) addDistrict(style, { put, pick, random, phase, height, sea, seaLevel, id: modelId, density });

  for (const [kind, parts] of kinds) {
    const geometry = kind === 'pine' ? new THREE.ConeGeometry(1, 1, 7) :
      kind === 'sail' ? new THREE.ConeGeometry(1, 1, 3) :
      kind === 'hull' ? new THREE.DodecahedronGeometry(1, 0) :
      kind === 'mansard' ? new THREE.CylinderGeometry(0.65, 1, 1, 4) :
      kind === 'turret' ? new THREE.CylinderGeometry(0.94, 1, 1, 12) :
      kind === 'roof' ? new THREE.CylinderGeometry(0.33, 1, 1, 4) :
      kind === 'rock' || kind === 'crown' ? new THREE.IcosahedronGeometry(1, 0) :
      new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.89 });
    if (kind === 'block' || kind === 'house') {
      const historic = kind === 'house';
      material.customProgramCacheKey = () => kind;
      // Scale the window grid with the building. Only the lit panes emit at night.
      material.onBeforeCompile = shader => {
        shader.uniforms.lit = windows;
        shader.vertexShader = 'varying vec3 facade;\n' + shader.vertexShader.replace(
          '#include <begin_vertex>', `#include <begin_vertex>
          facade = vec3(uv.x*${historic ? '2.' : '4.'}, (uv.y-1.)*length(instanceMatrix[1].xyz)*${historic ? '48.' : '87.'}, instanceMatrix[3].x*41.);`);
        shader.fragmentShader = 'varying vec3 facade; uniform float lit;\n' + shader.fragmentShader.replace(
          '#include <color_fragment>', `#include <color_fragment>
          vec2 grid = abs(fract(facade.xy)-.5);
          vec2 aa = min(fwidth(facade.xy),vec2(.22));
          vec2 pane = 1.-smoothstep(vec2(${historic ? '.095,.13' : '.2,.25'})-aa,vec2(${historic ? '.095,.13' : '.2,.25'})+aa,grid);
          float mask = pane.x*pane.y;
          diffuseColor.rgb *= 1.-.76*mask;
          float on = step(.52,fract(sin(dot(floor(facade),vec3(3.71,14.13,51.25)))*234.87));
          totalEmissiveRadiance += mask*on*lit*vec3(1.,.54,.19);`);
      };
    }
    const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
    parts.forEach(([matrix, color], i) => { mesh.setMatrixAt(i, matrix); mesh.setColorAt(i, color); });
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }

  const birds = mountain || dry ? null : makeFlock();
  if (birds) group.add(birds.flock);
  return { group, caps, biome, bearing, tilt, district: town ? style : null, heightAt: (x, z) => max(height(x, z), sea ? (canyon ? 0.0136 : seaLevel) : 0),
    update(seconds, night) {
      if (birds) {
        birds.flock.visible = !night;
        if (!night) birds.fly(seconds);
      }
      time.value = seconds;
      windows.value = Number(night);
    }
  };
}

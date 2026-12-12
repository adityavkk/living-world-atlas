import * as THREE from 'three';

const { smoothstep, lerp } = THREE.MathUtils;
const { abs, sin, max } = Math;
// Open out the great curtain horizontally in the full-scale landscape.
// The same local axes drive the sculpture, plateau, mist and upstream reach.
export const semonkongWidth = 1.74;
export const zambeziScale = new THREE.Vector3(2.55, 0.59, 1);

// Two surfaces are needed at the falls. The low channel flows out through
// the gorge and a ribbon of upstream water feeds the brink from the plateau.
export function fallsRelief(x, z, waves, ground, victoria, gorge, form) {
  if (!victoria && !gorge && form === 6) {
    // Kpatawee's broad plunge pool narrows to a winding stream downstream.
    const downstream = smoothstep(z, 0.083, 0.25);
    const channel = abs(x - downstream * (0.051 * sin(z * 12) + waves * 0.021));
    const shore = smoothstep(channel, 0.097 - 0.068 * downstream, 0.16 - 0.072 * downstream);
    const rear = smoothstep(-z, 0.051, 0.111);
    const shelf = 0.13 + 0.007 * Math.tanh(x / 0.019);
    const hill = max(ground, 0.081 + waves * 0.026);
    const crest = lerp(shelf, hill, smoothstep(Math.hypot(x, z), 0.11, 0.27));
    const side = lerp(hill, crest, smoothstep(-z, 0.012, 0.085));
    return lerp(lerp(-0.018, side, shore), crest, rear);
  }
  if (!victoria && form === 8) {
    // Semonkong. Continue the amphitheatre lip into the highveld. The
    // northern shelf stays level with the stream feeding the single drop.
    x /= semonkongWidth;
    const r = Math.hypot(x, z);
    const inset = smoothstep(r, 0.087, 0.119);
    const fringe = smoothstep(r, 0.13, 0.31);
    const crest = 0.244 + fringe * (0.031 * waves + 0.012 * sin(z * 41));
    const opening = smoothstep(z, -0.015, 0.145);
    const ravine = smoothstep(abs(x - 0.037*sin(z*11)*fringe), 0.032, 0.109 + fringe * 0.047);
    const side = 1 - opening * (1 - ravine);
    const highveld = lerp(crest, max(ground, 0.164 + waves*0.04), smoothstep(r,0.32,0.7));
    const shelf = lerp(highveld, 0.033 + waves * 0.02, smoothstep(z,0.013,0.26));
    return lerp(-0.02, shelf, inset * side);
  }
  // Keep the downstream slot narrow while the main fall spans the plateau.
  if (victoria) x /= lerp(zambeziScale.x, 1, smoothstep(z, 0.072, 0.26));
  const spread = smoothstep(z, 0.14, 0.46);
  const bend = spread * (0.094 * sin(z * 14) + 0.046 * waves);
  const width = 0.028 + spread * (0.02 + 0.009 * sin(z * 55));
  const bank = smoothstep(abs(x - bend), width, width + 0.031 + 0.04 * spread);
  const side = smoothstep(abs(x), victoria ? 0.087 : 0.048, 0.146);
  const upstream = smoothstep(-z, 0.037, 0.116);
  const foothill = smoothstep(z, 0.027, 0.139);
  const erosion = 0.011 * sin(x * 49 + waves * 1.5) * sin(z * 68 + waves) + 0.016 * waves;
  const shoulder = (victoria ? 0.117 : 0.073) + erosion;
  const canyon = max(ground + 0.039, 0.067 + 0.02 * waves + 0.024 * spread);
  const front = lerp(-0.021, canyon, bank * foothill);
  const rear = victoria ? 0.168 + smoothstep(abs(x + 0.038 * sin(z * 12)), 0.091, 0.145) *
    (0.023 + erosion) : (form === 2 ? 0.028 : 0.083) + erosion;
  const edge = side * (1 - foothill) * (1 - upstream);
  const plate = lerp(front, max(ground, shoulder), edge);
  const y = lerp(plate, max(rear, ground + 0.018), upstream);
  if (gorge && z < 0) return lerp(-0.016, y, smoothstep(abs(x - 0.051 * sin(12 * z) * upstream), 0.019, 0.064));
  return victoria ? lerp(y * zambeziScale.y, y, smoothstep(z, 0.11, 0.44)) : y;
}

export function zambezi(group, put, height, random, quality) {
  const points = [], colors = [], indices = [];
  const rows = 76, across = 12;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const center = 0.038 * sin(12 * (0.08 + t)) * smoothstep(t, 0, 0.24);
    const width = 0.097 + 0.032 * smoothstep(t, 0, 0.26) + 0.009 * sin(27 * t);
    for (let j = 0; j <= across; j++) {
      const u = 2 * j / across - 1;
      const x = center + u * width;
      const mouth = -0.078 + 3.6 * x * x + 0.006 * sin(54 * x);
      const z = mouth * (1 - smoothstep(t, 0, 0.23)) - t * 1.26;
      points.push(x, 0.1717 + 0.00032 * sin(374 * t + j), z);
      const sheen = sin(j * 42 + 33 * t) * 0.032;
      colors.push(0.031 + sheen, 0.39 + sheen, 0.42 + sheen);
      if (i && j) {
        const a = i * (across + 1) + j;
        indices.push(a - across - 2, a - across - 1, a, a - across - 2, a, a - 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const river = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.33 }));
  river.scale.copy(zambeziScale);
  river.receiveShadow = true;
  group.add(river);

  // The rainforest wraps around the cataract on both banks.
  for (let i = 0; i < (quality ? 200 : 80); i++) {
    const side = i % 2 ? 1 : -1;
    const z = 0.134 - random() * 0.56;
    const x = (side * (0.131 + random() * 0.136) - 0.038 * sin(z * 12)) * zambeziScale.x;
    const y = height(x, z);
    if (y < 0.029 || (y > 0.09 && y < 0.102)) continue;
    const r = 0.006 + random() * 0.009;
    put('crown', i % 3 ? 0x2c653a : 0x517c36, x, y + r * 0.16, z, r, r * 1.12, r);
  }

  return fallsMist(group, quality, true);
}

export function fallsMist(group, quality, victoria = false) {
  // One small, instanced spray pass. Use a soft radial falloff without a
  // texture, and let the rock face occlude the mist on the reverse view.
  const count = victoria ? (quality ? 146 : 64) : (quality ? 68 : 36);
  const mist = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 origin=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        origin.xy+=position.xy*instanceMatrix[0].x;
        gl_Position=projectionMatrix*origin;
      }`,
    fragmentShader: `varying vec2 v;
      void main(){gl_FragColor=vec4(.83,.96,1.,.105*(1.-smoothstep(.0,.25,dot(v,v))));}`
  }), count);
  mist.frustumCulled = false;
  group.add(mist);
  const matrix = new THREE.Matrix4();
  return time => {
    for (let i = 0; i < count; i++) {
      const age = (i * 0.633 + time * (0.29 + 0.046 * (i % 4))) % 1;
      const size = (victoria ? 0.063 : 0.034) * sin(age * Math.PI);
      matrix.makeScale(size, size, size);
      if (victoria) {
        const x = sin(i * 4.17) * 0.089 + age * 0.02;
        matrix.setPosition(x * zambeziScale.x, 0.012 + age * age * 0.076, 0.036 + 3.6 * x * x);
      } else {
        const spread = 0.007 + age * 0.026;
        matrix.setPosition(sin(i * 4.17) * spread, 0.012 + age * age * (0.046 + 0.024 * sin(i)),
          -0.027 + spread * sin(i * 1.3) * 0.62);
      }
      mist.setMatrixAt(i, matrix);
    }
    mist.instanceMatrix.needsUpdate = true;
  };
}

export function harborFront(put, random, seaLevel, height) {
  for (let i = 0; i < 9; i++) {
    const x = (random() - 0.5) * 1.12, z = -0.39 - random() * 0.32;
    const y = seaLevel + 0.004;
    const yaw = random() * 1.5;
    // Test the hull, bow and stern against the rendered terrain. The
    // coast can lie on either side of a town or bend around a headland.
    if ([0,.026,-.026].some(d=>height(x+d*Math.cos(yaw),z-d*Math.sin(yaw))>=seaLevel)) continue;
    put('hull', i % 2 ? 0xf6f2e4 : 0x96472c, x, y, z, 0.025, 0.007, 0.009, yaw);
    put('mast', 0x584734, x, y + 0.027, z, 0.0014, 0.057, 0.0014);
    put('sail', 0xffeed2, x, y + 0.027, z, 0.015, 0.05, 0.0031, yaw);
  }
}

// Braid broad spillways into the low floodplain around the wetland models.
export function deltaRelief(x, z, waves, ground, form) {
  const r = Math.hypot(x,z);
  if (form === 6) {
    const bank = abs(x+0.036*waves) + 0.31*abs(z) - 0.178;
    const ridge = smoothstep(abs(x), 0.33, 0.86);
    return lerp(-0.018, 0.036+0.012*waves+ridge*(0.145+0.084*waves), smoothstep(bank,0,0.056));
  }
  const bend = x + 0.11*sin(6*z + form) + 0.042*waves;
  const split = 0.19 + 0.084*sin(z*7 + form*1.4);
  const distance = Math.min(abs(bend)-0.065, abs(bend-split)-0.033,
    abs(bend+split*1.48)-0.027, abs(z + 0.09*sin(x*14 + form))-0.029);
  const bank = smoothstep(distance,-0.02,0.047)*smoothstep(r,0.146,0.237);
  const level = lerp(-0.016,0.029+0.007*waves,bank);
  return lerp(level,ground+0.016,smoothstep(r,0.65,1.56));
}

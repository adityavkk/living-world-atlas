import { BufferGeometry, Color, Float32BufferAttribute, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import { fjordProfile, fjordShore } from './models/norwegian-coast.js';

const { max, min, abs, sin, cos, hypot } = Math;
const { lerp, smoothstep } = MathUtils;

// Follow the two river axes through the peninsula. At Vat Phou the carved
// procession faces the river plain beneath the backdrop of Phou Khao.
export function laoValley(x, z, waves, ground, luang) {
  const r = hypot(x, z);
  const river = luang ? abs(z + 0.292 + 0.098 * sin(x * 4.7)) - 0.074 :
    abs(x + 0.309 + sin(z * 5.5) * 0.064) - 0.057;
  const namKhan = abs(x - 0.244 - 0.071 * sin(7 * z)) - 0.036;
  const bank = luang && z > -0.36 ? min(river, namKhan) : river;
  const shoulder = smoothstep(-z, 0.085, 0.46) * (1 - smoothstep(abs(x - 0.16), 0.08, 0.56));
  const peak = 0.41 * shoulder * (0.88 + 0.16 * waves) * (1 - smoothstep(-z, 0.45, 0.87));
  const highlands = (0.18 + 0.095 * waves) * smoothstep(r, 0.45, 0.94);
  const y = max(ground + 0.017, highlands, luang ? 0 : peak);
  // Keep a low floodplain beside the water even where the highlands meet
  // the river. A single steep interpolation there made triangular sand spurs.
  const floodplain = lerp(-0.019, 0.017, smoothstep(bank, -0.027, 0.045));
  return lerp(floodplain, y, smoothstep(bank, 0.025, 0.132));
}

export function alongMekong(put, height, luang, random) {
  const tiles = [0x8d4639, 0xb45a35, 0x5b4b3e, 0xad7052];
  for (let i = 0; i < (luang ? 340 : 76); i++) {
    const x = (random() - 0.5) * 1.52, z = (random() - 0.56) * 1.14;
    const y = height(x, z);
    if (hypot(x,z) < 0.194 || y < 0.012 || y > 0.075 || abs(x) < 0.08) continue;
    if (height(x + 0.021, z) < 0.012 || height(x - 0.021, z) < 0.012 ||
        height(x, z + 0.021) < 0.012 || height(x, z - 0.021) < 0.012) continue;
    const h = 0.014 + 0.01 * random(), yaw = luang ? -0.35 * cos(4.7 * x) : -0.19;
    const w = 0.022 + random() * 0.016;
    put('house', i % 4 ? 0xe0be90 : 0xf2dfb5, x, y + (h - 0.012) / 2, z, w, h + 0.012, 0.025, yaw);
    put('roof', tiles[i % 4], x, y + h + 0.005, z, w * 0.85, 0.016, 0.023, yaw + Math.PI / 4);
  }
  // Slender longboats leave the riverbanks clear.
  for (let i = -3; i <= 3; i++) {
    const x = luang ? i * 0.134 : -0.309 - sin(i * 0.67) * 0.064;
    const z = luang ? -0.292 - 0.098 * sin(x * 4.7) : i * 0.122;
    const yaw = luang ? 0.45 * cos(4.7*x) : Math.PI / 2 + 0.34 * cos(z*5.5);
    put('hull', 0x5a3022, x, 0.001, z, 0.038, 0.006, 0.0075, yaw);
    put('canopy', i % 2 ? 0xf5c875 : 0xac4531, x, 0.008, z, 0.032, 0.006, 0.012, yaw);
  }
  for (const side of [-1,1]) for (let i = 0; i < 8; i++) {
    const x = side * (luang ? 0.14 : 0.036), z = 0.1 + 0.024 * i;
    const y = height(x, z);
    if (y < 0.01) continue;
    if (luang) {
      put('trunk', 0x6a503a, x, y + 0.015, z, 0.004, 0.038, 0.004);
      put('crown', 0x45784c, x, y + 0.033, z, 0.018, 0.024, 0.021);
    } else {
      put('turret', 0xa87950, x, y + 0.008, z, 0.004, 0.023, 0.004);
      put('rock', 0xcfab80, x, y + 0.021, z, 0.005, 0.007, 0.005);
    }
  }
}

// The fjord narrows between the cliffs. Keep the toe of each slope inside
// the hero mesh so the water never wraps behind a detached pinnacle.
export function norwegianCoast(x, z, waves, y, fjord) {
  if (fjord) {
    const left = fjordShore(-1, z) - x, right = x - fjordShore(1, z);
    const ledge = max(left, right);
    const opening = right > left ? 0.105 * smoothstep(z, -0.02, 0.155) : 0;
    const ridge = 0.164 + 0.026 * waves + 0.017 * cos(35 * z) - opening;
    return lerp(-0.019, max(y, ridge), smoothstep(ledge, 0.019, 0.104));
  }
  const bend = smoothstep(abs(z), 0.13, 0.75) * 0.122 * sin(z * 8);
  const ledge = abs(x - bend) - 0.15 + 0.012 * waves;
  const rock = 0.076 + 0.029 * waves + 0.025 * cos(35 * z) - 0.062 * smoothstep(z, 0.024, 0.138);
  return lerp(-0.019, max(y, rock), smoothstep(ledge, -0.011, 0.17));
}

// Replace the miniature's short, tapered banks with an unbroken pair of
// fluted rock walls. The ferry, cascades and whitewater stay in the sculpture.
export function addFjordCliffs(group, put, quality, sculpture, caps) {
  for (const mesh of sculpture.children) if (mesh.userData.fjordBank) caps.push(mesh);
  const positions = [], colors = [], tint = new Color();
  const snow = new Color(0xe8f2fc);
  const stone = [0x687382, 0x4e596a, 0x78828d, 0x596376, 0x515e6c, 0x737e86, 0x626c79, 0x879299];
  for (const side of [-1, 1]) {
    let previous;
    for (let i = -160; i <= 160; i += (quality || abs(i) < 26) ? 1 : 2) {
      const row = fjordProfile(side, i);
      const [x, y, z] = row[8];
      const rise = 0.036 + 0.024 * sin(31*z + side) + 0.013 * cos(82*z);
      // Continue over a broken turf shoulder and sink into the mountain.
      row.push([x + side * 0.026, y + rise * 0.36, z],
        [x + side * 0.073, y + rise, z],
        [x + side * 0.139, y * 0.67 + rise, z],
        [x + side * 0.22, -0.023, z]);
      const fade = 1 - smoothstep(abs(z), 0.64, 0.8);
      for (const point of row) point[1] = lerp(-0.023, point[1], fade);
      const grove = sin(i * 0.36 + side) + cos(i * 0.91);
      if (previous) for (let k = 0; k < row.length - 1; k++) {
        const a = previous[k], b = previous[k+1], c = row[k], d = row[k+1];
        if (side > 0) positions.push(...a, ...c, ...b, ...c, ...d, ...b);
        else positions.push(...a, ...b, ...c, ...c, ...b, ...d);
        const moss = k >= 8 || (k === 1 && grove > -0.85) || (k === 5 && grove > 1.14);
        const seam = sin(i * 0.28 + k * 0.44) + cos(i * 0.49 - k * 0.37);
        const rock = seam > 1.29 ? 0x858d98 : seam < -1.16 ? 0x495564 : stone[k];
        tint.setHex(moss ? k >= 8 ? 0x466951 : 0x275042 : rock);
        tint.multiplyScalar(0.94 + 0.16 * cos(i * 0.62 + k * 0.49) + 0.07 * sin(i * 16));
        if (k >= 7) tint.lerp(snow, smoothstep(a[1] + 0.014 * grove, 0.242, 0.312));
        for (let j = 0; j < 6; j++) colors.push(tint.r, tint.g, tint.b);
      }
      previous = row;
      if (fade < 1) continue;
      if (grove > -0.47 && (side > 0 || abs(i) > 14)) {
        const [tx] = row[1];
        const size = 0.004 + 0.002 * sin(i * 5);
        put('rock', 0x586474, tx - side * 0.005, 0.012, z, size * 1.4, size, size, i);
      }
      for (const k of [2, 8, 9, 10]) {
        if (grove + sin(i * 5 + k) < (quality ? 0.14 : 1.16)) continue;
        if (side < 0 && abs(i) <= 13 && i % 2 === 0 && k <= 8) continue;
        const [tx, ty] = row[k];
        if (ty > 0.246) continue;
        const h = (k === 2 ? 0.011 : 0.019) * (1 + 0.39 * sin(i * 33 + k));
        put('pine', 0x163d36, tx, ty + h * 0.29, z, h * 0.29, h, h * 0.29);
        put('pine', 0x32604a, tx, ty + h * 0.65, z, h * 0.21, h * 0.82, h * 0.21);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const cliffs = new Mesh(geometry, new MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }));
  cliffs.castShadow = cliffs.receiveShadow = true;
  group.add(cliffs);
}

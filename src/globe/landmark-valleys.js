import { MathUtils } from 'three';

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
  return lerp(-0.029, y, smoothstep(bank, -0.012, 0.033));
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
  const bend = smoothstep(abs(z), 0.13, 0.75) * 0.122 * sin(z * 8);
  if (fjord) {
    // Match the slant of the waterfall face and open the near bank toward the viewer.
    const near = 1 - smoothstep(abs(z), 0.088, 0.232);
    const left = lerp(bend - 0.069, -0.029 - 0.51 * z, near);
    const right = lerp(bend + 0.092, 0.065 + 0.15 * z, near);
    const ledge = max(left - x, x - right) + 0.007 * waves;
    const ridge = 0.159 + 0.026 * waves + 0.017 * cos(35 * z)
      - 0.081 * smoothstep(z, 0.034, 0.151);
    return lerp(-0.019, max(y, ridge), smoothstep(ledge, -0.004, 0.061));
  }
  const ledge = abs(x - bend) - 0.15 + 0.012 * waves;
  const rock = 0.076 + 0.029 * waves + 0.025 * cos(35 * z) - 0.062 * smoothstep(z, 0.024, 0.138);
  return lerp(-0.019, max(y, rock), smoothstep(ledge, -0.011, 0.17));
}

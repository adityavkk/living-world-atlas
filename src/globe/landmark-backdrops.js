import { seine } from './landmark-districts.js';

// Secondary landmarks are drawn with the landscape's shared instance batches.
// Their coordinates are local to the composition, in the sculptors' units.
export function riverCrossings(put) {
  for (const x of [-0.426, 0, 0.426]) {
    const z = seine(x);
    put('quay', 0xb7ae9d, x, 0.017, z, 0.044, 0.008, 0.204);
    for (const s of [-1, 1]) {
      put('quay', 0xd8cbae, x + s * 0.021, 0.023, z, 0.004, 0.006, 0.204);
      for (const t of [-1, 1]) {
        put('quay', 0xb0a292, x, 0, z + t * 0.034, 0.046, 0.036, 0.009);
        put('quay', 0xb0a292, x + s * 0.019, 0.026, z + t * 0.076, 0.008, 0.018, 0.008);
      }
    }
  }
  for (const x of [-0.18, 0.246]) {
    const z = seine(x), yaw = -Math.atan((seine(x + 0.001) - seine(x - 0.001)) / 0.002);
    put('quay', 0x294358, x, 0.002, z, 0.061, 0.007, 0.016, yaw);
    put('quay', 0xfff7e6, x, 0.008, z, 0.046, 0.006, 0.014, yaw);
    put('quay', 0x6a8faa, x, 0.0115, z, 0.039, 0.002, 0.012, yaw);
  }
}

export function harbourBridge(put) {
  const center = -0.374, z = -0.421, iron = 0x394552;
  const arch = (x, upper) => 0.048 + (upper ? 0.136 : 0.112) * (1 - x * x);
  function beam(x, y, u, v, depth, thickness) {
    put('girder', iron, center + (x + u) / 2, (y + v) / 2, depth,
      Math.hypot(x - u, y - v) + thickness / 2, thickness, thickness, 0, Math.atan2(v - y, u - x));
  }
  put('girder', iron, center, 0.066, z, 0.812, 0.012, 0.058);
  // Sandstone abutments and approach viaducts bite into both headlands.
  for (const s of [-1, 1]) {
    put('girder', 0xad997a, center + s * 0.387, 0.024, z, 0.074, 0.078, 0.078);
    put('girder', 0xd6bf9d, center + s * 0.387, 0.061, z, 0.079, 0.009, 0.082);
    const depth = z + s * 0.023;
    for (const sign of [-1, 1]) {
      const x = center + sign * 0.27;
      put('girder', 0xb4a894, x, 0.062, depth, 0.036, 0.146, 0.029);
      put('girder', 0xe0cfb4, x, 0.134, depth, 0.041, 0.007, 0.034);
      put('girder', iron, x, 0.116, depth, 0.017, 0.015, 0.031);
      for (const a of [0.315, 0.367, 0.4]) put('girder', iron, center + sign * a, 0.03, depth, 0.009, 0.067, 0.009);
    }
    for (let i = 0; i < 24; i++) {
      const a = i / 12 - 1, b = (i + 1) / 12 - 1, x = a * 0.25, u = b * 0.25;
      for (const top of [true, false]) beam(x, arch(a, top), u, arch(b, top), depth, 0.006);
      beam(x, arch(a, i % 2), u, arch(b, !(i % 2)), depth, 0.003);
      if (i > 0) beam(x, 0.071, x, arch(a, false), depth, 0.0023);
    }
  }
}

export function agraRamparts(put, height) {
  // Continue the sculpture's marble channel through the four garden courts.
  const marble = 0xf8e8cd, stone = 0xc98365, water = 0x49b5c6;
  const pad = (color, x, z, w, d, top) => put('terrace', color, x, top-0.001, z, w, 0.002, d);
  pad(stone, 0, 0.29, 0.439, 0.029, 0.0102);
  pad(marble, 0, 0.29, 0.424, 0.016, 0.011);
  pad(water, 0, 0.29, 0.399, 0.011, 0.0114);
  pad(marble, 0, 0.296, 0.041, 0.373, 0.0112);
  pad(water, 0, 0.296, 0.029, 0.374, 0.012);
  pad(marble, 0, 0.29, 0.083, 0.076, 0.013);
  pad(water, 0, 0.29, 0.065, 0.061, 0.0135);
  for (let i = 0; i < 21; i++) {
    const z = 0.115 + i*0.0175;
    const h = i === 10 ? 0.014 : 0.005;
    put('turret', 0xc8f5ff, 0, 0.012 + h/2, z, 0.001, h, 0.001);
    put('turret', 0x98e3ed, 0, i === 10 ? 0.0136 : 0.0121, z, h*0.76, 0.0003, h*0.76);
  }
  for (const side of [-1, 1]) {
    pad(stone, side*0.046, 0.297, 0.012, 0.375, 0.0108);
    for (let i = 0; i < 24; i++) {
      const z = 0.115 + i*0.0155;
      if (Math.abs(z-0.29) < 0.04) continue;
      put('crown', i%2 ? 0x16432d : 0x245d37, side*0.03, 0.021, z, 0.005, 0.015, 0.005);
    }
    for (const z of [0.191, 0.389]) {
      const x = side*0.132;
      pad(0x639848, x, z, 0.146, 0.151, 0.0096);
      for (const edge of [-1, 1]) {
        put('terrace', 0x305f32, x+edge*0.073, 0.012, z, 0.004, 0.007, 0.152);
        put('terrace', 0x326635, x, 0.012, z+edge*0.075, 0.144, 0.007, 0.004);
        for (let j = -2; j <= 2; j++) {
          const u = x+edge*0.052, v = z+j*0.029;
          put('trunk', 0x64412e, u, 0.018, v, 0.003, 0.02, 0.003);
          put('crown', j%2 ? 0x387743 : 0x558841, u, 0.03, v, 0.014, 0.014, 0.015);
        }
      }
      pad(0xe9c79c, x, z, 0.14, 0.006, 0.0101);
      pad(0xe9c79c, x, z, 0.006, 0.145, 0.0102);
    }
    put('rampart', 0xa74732, side*0.223, 0.017, 0.19, 0.01, 0.023, 0.585);
    for (const z of [-0.09, 0.29, 0.48]) {
      put('turret', 0xb3492d, side*0.223, 0.025, z, 0.02, 0.04, 0.02);
      put('turret', marble, side*0.223, 0.045, z, 0.022, 0.004, 0.022);
      put('crown', marble, side*0.223, 0.048, z, 0.016, 0.013, 0.016);
    }
  }

  // Carry each section of the fort down into the far bank of the Yamuna.
  for (let i = 0; i < 12; i++) {
    const x = -0.69 + i*0.045, z = -0.56 + 0.0081*Math.abs(i-6);
    const y = height(x, z);
    put('rampart', 0xb45839, x, y+0.014, z, 0.052, 0.14, 0.072);
    if (i % 3 === 0) {
      put('turret', 0x913b22, x, y+0.018, z+0.037, 0.032, 0.18, 0.032);
      put('turret', 0xe2bd95, x, y+0.109, z+0.037, 0.034, 0.009, 0.034);
    }
    for (const off of [-0.015, 0, 0.015]) put('rampart', 0xb45839, x+off, y+0.087, z+0.032, 0.009, 0.009, 0.009);
  }
}

export function mervEarthworks(put, height, random) {
  // Broken mudbrick enclosures surrounding the corrugated Great Kyz Kala.
  for (const [cx, cz, w, d] of [[-0.24,-0.13,0.09,0.15], [0.245,-0.095,0.102,0.117], [0.036,-0.339,0.237,0.061]]) {
    for (const side of [-1, 1]) for (let j = -6; j <= 6; j++) {
      const x = cx + j*w/6, z = cz + side*d;
      const h = 0.022 + random()*0.028;
      put('ruin', 0xbb7947, x, height(x,z), z, w*0.178, h, 0.016);
      const u = cx+side*w, v = cz+j*d/6;
      put('ruin', 0xd89e64, u, height(u,v), v, 0.019, h*1.2, d*0.176);
      if (j%3 === 0) put('turret', 0xba7843, u, height(u,v), v, 0.014, h*1.68, 0.014);
    }
    const y = height(cx, cz);
    put('ruin', 0xcf8b4b, cx, y+0.015, cz, 0.075, 0.067, 0.064);
    for (let i = -3; i <= 3; i++) {
      put('turret', 0xd29254, cx+i*0.011, y+0.017, cz+0.029, 0.006, 0.061, 0.006);
    }
  }
}

function forum(put, height) {
  for (const [x, z, n] of [[-0.32, -0.3, 6], [0.12, -0.39, 4], [-0.23, -0.44, 3]]) {
    const y = height(x, z) + 0.016;
    put('rampart', 0xcab892, x, y - 0.023, z, n * 0.033 + 0.03, 0.046, 0.063);
    for (let i = 0; i < n; i++) {
      const u = x + (i - n / 2 + 0.5) * 0.033;
      put('turret', 0xe3d9c3, u, y + 0.047, z, 0.009, 0.094, 0.009);
      put('rampart', 0xf6ead6, u, y + 0.095, z, 0.024, 0.007, 0.024);
    }
    put('rampart', 0xd8c3a0, x, y + 0.104, z, n * 0.033, 0.011, 0.024);
  }
}

function flotilla(put, height, seaLevel) {
  for (const [x, z] of [[-0.212, -0.061], [0.176, -0.128], [-0.277, 0.161], [0.314, -0.144], [0.12, -0.33]]) {
    if (height(x, z) > seaLevel - 0.006) continue;
    put('hull', 0x78462f, x, seaLevel, z, 0.026, 0.006, 0.009);
    put('girder', 0x483327, x, seaLevel + 0.022, z, 0.001, 0.05, 0.001);
    put('sail', 0xf5e7cf, x - 0.007, seaLevel + 0.025, z, 0.017, 0.036, 0.003, 0, -0.24);
  }
}

function ramparts(put, height) {
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.034, z = -0.26 - 0.14 * Math.abs(x), y = height(x, z);
    put('rampart', 0xab4a32, x, y + 0.021, z, 0.035, 0.06, 0.018);
    for (const d of [-0.01, 0.01]) put('rampart', 0xb45539, x + d, y + 0.055, z, 0.008, 0.01, 0.015);
    if (i % 4) continue;
    put('rampart', 0xb85538, x, y + 0.041, z, 0.044, 0.104, 0.038);
    put('roof', 0x286959, x, y + 0.115, z, 0.038, 0.053, 0.038, Math.PI / 4);
    put('girder', 0xf3d169, x, y + 0.147, z, 0.003, 0.02, 0.003);
  }
}

function grove(put, height, level, blossoms) {
  for (let i = 0; i < 17; i++) for (const side of [-1, 1]) {
    const x = side * (0.196 + 0.02 * Math.sin(i * 0.51)), z = i * 0.029 - 0.27;
    const y = height(x, z);
    if (y < level) continue;
    put('trunk', 0x76532f, x, y + 0.013, z, 0.004, 0.035, 0.004);
    const tint = blossoms ? (i % 2 ? 0xeaa4ad : 0xffd9d1) : (i % 2 ? 0x416446 : 0x224832);
    put('crown', tint, x, y + 0.041, z, blossoms ? 0.027 : 0.011, blossoms ? 0.021 : 0.039, blossoms ? 0.024 : 0.011);
  }
}

function oasis(put, height, level) {
  for (let i = 0; i < 19; i++) {
    const x = 0.47 * Math.sin(i * 7.6), z = -0.433 - 0.047 * Math.sin(x * 4) - (i % 3) * 0.021;
    const y = height(x, z);
    if (y < level) continue;
    put('trunk', 0x845c3e, x, y + 0.022, z, 0.004, 0.046, 0.004);
    for (let j = 0; j < 4; j++) put('crown', j % 2 ? 0x76833a : 0x5e7536, x, y + 0.045, z, 0.026, 0.006, 0.007, j * 0.79, 0.21);
  }
}

function redwoodCoast(put, height, seaLevel) {
  flotilla(put, height, seaLevel);
  for (let i = 0; i < 68; i++) {
    const x = -0.23 - 0.34 * Math.abs(Math.sin(i * 6.87));
    const z = 0.34 * Math.cos(i * 7.9) - 0.158;
    const y = height(x, z);
    if (y < seaLevel || Math.abs(z) < 0.034) continue;
    const h = 0.055 + 0.049 * Math.sin(i * 2.4) ** 2;
    put('trunk', 0x744331, x, y + h * 0.24, z, 0.005, h * 0.64, 0.005);
    for (let j = 0; j < 3; j++) {
      const r = h * (0.19 - 0.033 * j);
      put('pine', j === 2 ? 0x356a53 : 0x254c38, x, y + h * (0.45 + j * 0.2), z, r, h * 0.49, r);
    }
  }
}

const sakura = (put, height, level) => grove(put, height, level, true);
export const backdrops = {
  eiffel_tower: riverCrossings, sydney_opera: harbourBridge, taj_mahal: agraRamparts,
  colosseum: forum, parthenon: forum, leptis_magna: forum, knossos: forum,
  st_basils: ramparts, giza_pyramids: oasis, karnak_temple: oasis, abu_simbel: oasis,
  japanese_pagoda: sakura, mount_fuji: sakura, korean_palace: sakura,
  vatican_gardens: grove, florence_duomo: grove, alhambra: grove, chateau_chambord: grove,
  golden_gate: redwoodCoast, christ_redeemer: flotilla, statue_liberty: flotilla,
  marina_bay_sands: flotilla, tower_bridge: flotilla, santorini_domes: flotilla,
  venice_campanile: flotilla, belem_tower: flotilla, nyhavn: flotilla,
  dubrovnik: flotilla, lake_bled: flotilla, milford_sound: flotilla,
  wat_arun: flotilla, trakai_castle: flotilla, mont_saint_michel: flotilla
};

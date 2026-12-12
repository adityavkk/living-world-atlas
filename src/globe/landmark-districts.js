// Local roof, street, and facade profiles. Sparse residential districts leave
// the foreground open, even for settlements on steep coasts and riverbanks.
const profiles = {
  punjab: { walls: [0xbe7253, 0xb58065, 0xffe4b5, 0xe6b781], rise: 0.024, gap: 0.31, flat: true },
  persia: { walls: [0xd8b07c, 0xe5c69d, 0xe2c59e, 0xcea777], rise: 0.019, gap: 0.15, flat: true },
  medina: { walls: [0xc89164, 0xf2d1a0, 0xd7a274, 0xe1bda2], rise: 0.031, gap: 0.36, flat: true },
  blue: { walls: [0x7099bd, 0x467db9, 0xaccfdd, 0xf3f1dd], rise: 0.035, gap: 0.32, flat: true },
  stone: { walls: [0xf2e1ba, 0xdac198, 0xdfcdaa], rise: 0.041, gap: 0.33, flat: true },
  coral: { walls: [0xf6e8cb, 0xe4d4b8, 0xeee5d7], rise: 0.027, gap: 0.48, flat: true },
  yemeni: { walls: [0xc99f72, 0xd5aa79, 0xa87552, 0xb88d68], rise: 0.105, gap: 0.23, flat: true },
  mansard: { walls: [0xdbc6a9, 0xf2e9d7, 0xc7b9a7, 0xe6d7c0], roofs: [0x384760, 0x68788a, 0x8b9aab, 0x687f79, 0x59535c, 0x9e7058], rise: 0.03, gap: 0.16 },
  skyline: { walls: [0x668398, 0xaac4cd, 0x849ea9, 0xe1d4b9], rise: 0.14, gap: 0.29 },
  nordic: { walls: [0xa54937, 0xe9c588, 0xd6e1db, 0x718d94], roofs: [0x444a53, 0x703d35], rise: 0.04, gap: 0.32 },
  alpine: { walls: [0x97634b, 0xe2bf94, 0xeee5d8], roofs: [0x65473e, 0x51433c], rise: 0.025, gap: 0.63 },
  veranda: { walls: [0xe6c49b, 0xffddaa, 0xbacac8, 0xcd956f], roofs: [0x875244, 0xb16b43, 0x506969], rise: 0.024, gap: 0.46 },
  courtyard: { walls: [0xe9ddca, 0xd7bd98, 0xc39c80], roofs: [0x4c565f, 0x4b5354], rise: 0.022, gap: 0.29 },
  tile: { walls: [0xf2d7ad, 0xe1ab8c, 0xebdcc1, 0xd9ad73], roofs: [0x81503f, 0xb35d3d, 0xa95839], rise: 0.046, gap: 0.22 }
};

export function districtStyle(country, landmark, id, biome) {
  if (id === 'mosque_minaret' && country.iso2 === 'IR') return 'persia';
  if (id === 'mosque_minaret' && country.iso2 === 'PK') return 'punjab';
  if (id === 'mosque_minaret' && /^(KZ|UZ|SY|TN|OM|PS)$/.test(country.iso2)) return 'medina';
  if (/Chefchaouen/.test(landmark.name)) return 'blue';
  if (/Shibam|Sana.a|Zabid/i.test(landmark.name)) return 'yemeni';
  if (/Jerusalem|Hebron/i.test(landmark.name)) return 'stone';
  if (/\bport\b|pearling|shangani|lamu|zanzibar|jeddah/i.test(landmark.name) && id === 'adobe_citadel') return 'coral';
  if (/skyline|sydney|golden_gate|christ_redeemer|burj|petronas|marina_bay|taipei_101|statue_liberty|bayterek|kuwait_towers/.test(id)) return 'skyline';
  if (id === 'adobe_citadel' || biome === 'desert') return 'medina';
  if (/^(HR|MT|CY)$/.test(country.iso2)) return 'tile';
  if (/^(FR|BE|DE|AT|CZ|HU|PL|GB|IE|RU|UA|BY)$/.test(country.iso2)) return 'mansard';
  if (/^(SE|IS|DK|FI|NO|NL|EE|LV|LT)$/.test(country.iso2)) return 'nordic';
  if (/^(JP|KH|TH|BT|KR|VN|CN|MM)$/.test(country.iso2)) return 'courtyard';
  if (/boreal|alpine|arctic/.test(biome)) return 'alpine';
  if (/island|tropical|savanna/.test(biome)) return 'veranda';
  return 'tile';
}

export function addDistrict(style, { put, pick, random, phase, height, sea, seaLevel, id, density }) {
  const { walls, roofs, gap, rise, flat } = profiles[style];
  const spires = style === 'yemeni', modern = style === 'skyline';
  const pitch = spires ? 0.046 : style === 'persia' ? 0.052 : 0.061;
  const curve = flat ? 0.064 : modern ? 0.004 : 0.023;
  for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) {
    if (i % 5 === 0 || j % 4 === 0) continue;
    const x = i * pitch + curve * Math.sin(j * 0.38 + phase);
    const z = j * pitch + 0.67 * curve * Math.cos(i * 0.49 - phase);
    const r = Math.hypot(x, z);
    if (r < 0.35 || random() > density * (1 - gap)) continue;
    if (id === 'golden_gate' && x < 0) continue;
    if (id === 'sydney_opera' && (r < 0.6 || (z < -0.26 && x < 0.05))) continue;
    if (id === 'colosseum' && z < -0.24 && z > -0.49 && Math.abs(x) < 0.44) continue;
    const y = height(x, z);
    if (sea && (y < seaLevel + 0.009 || height(x - 0.025, z) < seaLevel ||
        height(x + 0.025, z) < seaLevel || height(x, z - 0.025) < seaLevel || height(x, z + 0.025) < seaLevel)) continue;
    const w = (spires ? 0.023 : 0.027) + 0.021 * random();
    const h = ((spires ? 0.045 : 0.021) + random() * rise) * Math.min(1, r * 1.7);
    const yaw = curve * 4 * Math.cos(j * 0.38 + phase);
    // Sample the complete footprint. Embed the foundation below its
    // lowest corner, even where a house straddles the edge of a ravine.
    const a = (Math.cos(yaw) + Math.sin(yaw)) * w / 2;
    const b = (Math.cos(yaw) - Math.sin(yaw)) * w / 2;
    const corners = [height(x + a, z + b), height(x - a, z - b),
      height(x + b, z - a), height(x - b, z + a)];
    const lowest = Math.min(y, ...corners);
    const highest = Math.max(y, ...corners);
    if ((sea && lowest < seaLevel) || highest - lowest > 0.036) continue;
    const bottom = lowest - 0.012;
    const top = highest + h;
    const wall = pick(walls);
    put(flat ? 'house' : 'block', wall, x, (bottom + top) / 2, z, w, top - bottom, w, yaw);
    if (flat) {
      const rim = spires || style === 'blue' ? 0xffefdb : 0xeacfaa;
      put('terrace', rim, x, top, z, w + 0.002, spires ? 0.009 : 0.004, w + 0.002, yaw);
      put('terrace', wall, x, top + (spires ? 0.005 : 0.002), z, w * 0.79, 0.002, w * 0.79, yaw);
      if (!spires && random() < 0.55) {
        put('terrace', pick(walls), x - w * 0.18, top + 0.009, z, w * 0.49, 0.015, w * 0.72, yaw);
      }
      if (style === 'coral' || style === 'blue') {
        put('door', style === 'blue' ? 0x205595 : 0x673e27, x + Math.sin(yaw) * w / 2, y + 0.008,
          z + Math.cos(yaw) * w / 2, 0.009, 0.017, 0.003, yaw);
      }
      if (style === 'persia' && random() < 0.34) put('turret', 0xe8caa0, x, top + 0.004, z, w * 0.31, 0.01, w * 0.31);
      if (style === 'stone' && random() < 0.26) put('crown', 0xece2cc, x, top, z, w * 0.45, 0.012, w * 0.45);
    } else if (modern) {
      put('block', 0x8298a3, x, top + 0.005, z, w * 0.84, 0.01, w * 0.84);
    } else {
      const paris = style === 'mansard', east = style === 'courtyard', alpine = style === 'alpine';
      const eave = east || alpine || style === 'veranda' ? 0.92 : 0.78;
      if (paris) put('terrace', 0xf6edd6, x, top, z, w + 0.004, 0.003, w + 0.004, yaw);
      put(paris ? 'mansard' : 'roof', pick(roofs), x, top + 0.007, z, w * eave, alpine ? 0.024 : 0.016, w * eave, yaw + Math.PI / 4);
      if (east) put('terrace', 0x353e49, x, top + 0.016, z, w * 0.8, 0.004, 0.006, yaw);
      else if (style !== 'veranda' && random() < 0.52) put('chimney', 0x947066, x + 0.011, top + 0.014, z, 0.005, 0.018, 0.005);
    }
  }
}

// Local roof, street, and facade profiles. Sparse residential districts leave
// the foreground open, even for settlements on steep coasts and riverbanks.
const profiles = {
  punjab: { walls: [0xbe7253, 0xb58065, 0xffe4b5, 0xe6b781], rise: 0.024, gap: 0.31, flat: true },
  persia: { walls: [0xd8b07c, 0xe5c69d, 0xe2c59e, 0xcea777] },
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
  if (/Yerevan Cascade/i.test(landmark.name)) return 'stone';
  if (/Bratislava Castle/i.test(landmark.name)) return 'tile';
  if (id === 'mosque_minaret' && country.iso2 === 'IR') return 'persia';
  if (id === 'mosque_minaret' && country.iso2 === 'PK') return 'punjab';
  if (id === 'mosque_minaret' && /^(KZ|UZ|SY|TN|OM|PS)$/.test(country.iso2)) return 'medina';
  if (id === 'colonial_plaza' && country.iso2 === 'CU' && /Havana/i.test(landmark.name)) return 'havana';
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

export function addDistrict(style, options) {
  const { put, pick, random, phase, height, sea, seaLevel, id, density } = options;
  if (id === 'eiffel_tower') return parisBlocks(options);
  if (style === 'havana') return havanaBlocks(options);
  if (style === 'persia') return isfahanBlocks(options);
  const { walls, roofs, gap, rise, flat } = profiles[style];
  const spires = style === 'yemeni', modern = style === 'skyline';
  const pitch = spires ? 0.046 : 0.061;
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

// Two blocks between Seine crossings. Use the same coordinates in the
// terrain material so the pavement follows even the low-detail ground mesh.
const avenue = 0.213, crossStreet = 0.168;
// Shared by the water cut, quays, bridge decks, embankments and river boats.
export const seine = x => -0.329 + 0.081 * Math.sin(4.8*x) - 0.039 * Math.cos(6.2*x);

export const parisStreets = `
  vec2 pitch = vec2(${avenue},${crossStreet});
  vec2 street = abs(mod(p+.5*pitch,pitch)-.5*pitch);
  float bank = abs(p.y+.329-.081*sin(4.8*p.x)+.039*cos(6.2*p.x));
  float quay = abs(bank-.113);
  float major = 1.-step(.46,abs(p.x));
  float lateral = min(street.y-.010,quay-.008);
  float road = min(street.x-.010-.004*major,lateral);
  float radial = abs(abs(p.x) + .96*(p.y+.45));
  if(p.y < -.44) road = min(road,radial-.015);
  float edgeAA = max(.0005,fwidth(road));
  float city = smoothstep(.192,.222,r)*smoothstep(.087,.103,bank)
             * (1.-smoothstep(.90,1.06,max(abs(p.x),abs(p.y))));
  vec3 paving = mix(vec3(.26,.255,.24),vec3(.60,.55,.46),
                    smoothstep(-edgeAA,edgeAA,road));
  float lawn = 1.-smoothstep(.187,.202,abs(p.x));
  lawn *= 1.-smoothstep(.310,.335,abs(p.y));
  vec3 groundColour = mix(vec3(.45,.42,.36),diffuseColor.rgb,lawn);
  vec3 boulevard = mix(paving,groundColour,smoothstep(.006,.009,road));
  diffuseColor.rgb = mix(diffuseColor.rgb,boulevard,city);
  // Champ de Mars, a long lawn crossed by gravel walks and a pair of allées.
  float x = abs(p.x);
  float garden = max(x-.182,max(p.y-.637,-p.y-.24));
  float extent = (1.-smoothstep(-.002,.002,garden))*smoothstep(.092,.122,bank);
  float parterre = min(abs(x-.07),abs(x-.141));
  float crossWalk = abs(mod(p.y-.105,.122)-.061);
  float walk = min(parterre,min(crossWalk,abs(x-.64*abs(p.y-.344))));
  float path = 1.-smoothstep(.003,.006+fwidth(walk),walk);
  vec3 grass = vec3(.147,.359,.101) * (.96+.04*cos(190.*p.y));
  vec3 park = mix(grass,vec3(.78,.685,.505),path);
  float court = max(x-.119,abs(p.y)-.113);
  park = mix(vec3(.665,.598,.47),park,smoothstep(-.001,.004,court));
  diffuseColor.rgb = mix(diffuseColor.rgb,park,extent);
`;

// Keep plots, roof colours and heights independent of the terrain's random
// stream (mesh resolution and vegetation counts change between tiers).
function plotNoise(i, j) {
  const n = Math.sin(i * 47.13 + j * 73.71 + 17.23) * 21534.61;
  return n - Math.floor(n);
}

function foundation(height, x, z, w, d) {
  const a = w / 2, b = d / 2;
  const samples = [height(x, z), height(x-a, z-b), height(x-a, z+b), height(x+a, z-b), height(x+a, z+b)];
  return [Math.min(...samples) - 0.005, Math.max(...samples)];
}

function parisBlocks({ put, height, density }) {
  const zinc = [0x475569, 0x677684, 0x76838d, 0x536171];
  const limestone = profiles.mansard.walls;
  const extent = density < 0.7 ? 4 : 5;
  function frontage(x, z, length, depth, yaw, seed) {
    const count = Math.max(1, Math.round(length / (0.043 + seed*0.023)));
    const span = length / count;
    const dx = Math.cos(yaw), dz = -Math.sin(yaw);
    for (let k = 0; k < count; k++) {
      const lot = plotNoise(k, seed);
      const wall = limestone[Math.floor(lot * limestone.length)];
      const t = (k+0.5)*span - length/2;
      const u = x+dx*t, v = z+dz*t;
      const [base, grade] = foundation(height, u, v, yaw ? depth : span, yaw ? span : depth);
      const top = grade + 0.025 + 0.006 * Math.round(3*seed + 1.9*lot);
      put('block', wall, u, (base+top)/2, v, span, top-base, depth, yaw);
      put('terrace', 0xf6ecd7, u, top, v, span, 0.003, depth+0.003, yaw);
      if (density > 0.7 && lot < 0.78) {
        put('terrace', 0xb7a792, u, top-0.0115, v, span, 0.0016, depth+0.003, yaw);
      }

      // Some lots have a recessed attic or a corner pavilion. On the other
      // roofs only the two zinc pitches lean, keeping every facade vertical.
      const roof = zinc[Math.floor(plotNoise(seed,k)*zinc.length)];
      if (lot > 0.87 && k === 0) {
        const radius = Math.min(span,depth)*0.68;
        put('mansard', roof, u, top+0.010, v, radius, 0.021, radius, yaw+Math.PI/4);
        put('turret', 0x606e71, u, top+0.022, v, 0.004, 0.009, 0.004);
      } else if (lot < 0.14) {
        put('house', wall, u, top+0.006, v, span*0.87, 0.011, depth*0.74, yaw);
        put('terrace', roof, u, top+0.012, v, span*0.91, 0.003, depth*0.8, yaw);
      } else {
        put('terrace', roof, u, top+0.006, v, span, 0.011, depth-0.009, yaw);
        for (const side of [-1,1]) {
          const offset = side*(depth/2-0.0025);
          put('terrace', roof, u-dz*offset, top+0.006, v+dx*offset,
            0.003, 0.012, span, yaw+Math.PI/2, -side*0.49);
        }
        if (density > 0.7 || k === 0) {
          const step = span*(lot-0.5)*0.7;
          put('chimney', 0x986e5c, u+dx*step, top+0.012, v+dz*step, 0.005, 0.014, 0.004, yaw);
        }
      }
    }
  }
  for (let i = -extent; i < extent; i++) {
    const x = (i + 0.5) * avenue;
    const w = avenue - (Math.abs(x) < 0.5 ? 0.056 : 0.035);
    const river = seine(x);
    for (let j = -6; j < 6; j++) {
      if (Math.abs(x) < avenue && j >= -2 && j < 4) continue;
      let near = j*crossStreet + 0.018, far = (j+1)*crossStreet - 0.018;
      if (j === -2) continue;
      if (j === -3) far = Math.min(far,river - 0.137);
      if (j === -4) far = Math.min(far,river - 0.137);
      if (j < -2 && Math.abs(Math.abs(x)+0.96*((near+far)/2+0.45)) < 0.146) continue;
      if (j === -1) near = Math.max(near, river + 0.142);
      const d = far - near, z = (near + far)/2;
      if (d < 0.038 || Math.hypot(x,z) > extent*0.245) continue;
      const plan = plotNoise(i,j);
      const wing = Math.min(0.03 + 0.011*plan, d*0.31);
      if (d < 0.09) {
        frontage(x, z, w, 0.038, 0, plotNoise(i,j));
        continue;
      }
      for (const s of [-1, 1]) {
        if (s < 0 || plan > 0.21) {
          frontage(x, z+s*(d-wing)/2, w, wing, 0, plotNoise(i,j+s*0.2));
        }
        if (s > 0 || plan < 0.68) {
          frontage(x+s*(w-wing)/2, z, d-2*wing, wing, Math.PI/2, plotNoise(i+s*0.2,j));
        }
      }
      if (plan > 0.85) {
        frontage(x, z, d-2*wing, wing*0.78, Math.PI/2, plotNoise(j,i));
        continue;
      }
      put('trunk', 0x644531, x, height(x,z)+0.010, z, 0.004, 0.025, 0.004);
      put('crown', 0x547341, x, height(x,z)+0.027, z, 0.017, 0.023, 0.017);
    }
  }
  for (const side of [-1,1]) for (const lane of [0.089,0.158]) {
    for (let i = -7; i <= 20; i++) {
      const x = lane*side, z = 0.03*i;
      if (Math.abs(z) < 0.13 || z < seine(x)+0.115) continue;
      const y = height(x,z), h = 0.017 + plotNoise(i,lane)*0.007;
      put('trunk', 0x695135, x, y+h*0.4, z, 0.003, h, 0.003);
      put('crown', i%2 ? 0x4d7939 : 0x3d7039, x, y+h, z, 0.013, 0.015, 0.013);
    }
  }
  // Twin rows of plane trees between the carriageway and the building line.
  for (let i = -2; i <= 2; i++) for (let j = -5; j < 5; j++) {
    for (let k = 0; k < 4; k++) for (const side of [-1, 1]) {
      const x = i*avenue + side*0.020, z = (j+(k+0.5)/4)*crossStreet;
      if (Math.hypot(x,z) < 0.204 || Math.abs(z-seine(x)) < 0.115) continue;
      if (i === 0 && z < 0.655 && z > -0.25) continue;
      const y = height(x,z), h = 0.019 + 0.005*plotNoise(i+k,j);
      put('trunk', 0x644531, x, y+h*0.4, z, 0.0028, h, 0.0028);
      put('crown', k%2 ? 0x5f803e : 0x446939, x, y+h, z, 0.010, 0.012, 0.010);
    }
  }
}

// Low plaster houses follow the coast in short terraces. The lots step
// independently in height so the buildings stay upright on the hillside.
function havanaBlocks({ put, height, density, seaLevel }) {
  const walls = [0xeba57f, 0xc6d9cc, 0xffdc98, 0xeec1aa, 0xf8eaca, 0x8eb6c3];
  const extent = density < 0.7 ? 5 : 8;
  for (let i = -extent; i <= extent; i++) for (let j = 1; j <= extent; j++) {
    const z = -0.097*j - 0.041 + 0.018*Math.cos(i*1.38);
    const x = 0.146*i + 0.025*Math.sin(j*1.07);
    if (Math.hypot(x,z) > extent*0.14 || plotNoise(i,j) < 0.12) continue;
    for (let k = -1; k <= 1; k++) {
      const u = x+0.041*k;
      const seed = plotNoise(i*3+k,j+0.5);
      const [bottom,grade] = foundation(height, u, z, 0.041, 0.058);
      if (bottom < seaLevel || grade-bottom > 0.034) continue;
      const top = grade + 0.024 + 0.029*seed;
      const plaster = walls[Math.floor(seed*walls.length)];
      put('house', plaster, u, (top+bottom)/2, z, 0.041, top-bottom, 0.058);
      put('terrace', 0xffefd4, u, top, z, 0.042, 0.004, 0.06);
      put('terrace', 0xad8772, u, top+0.002, z, 0.037, 0.002, 0.054);
      if (seed > 0.37) {
        put('terrace', 0xf3dab2, u, top-0.019, z+0.033, 0.041, 0.002, 0.01);
        put('terrace', 0x5c493d, u, top-0.015, z+0.037, 0.041, 0.007, 0.001);
      }
    }
  }
}

function isfahanBlocks({ put, height, density }) {
  const { walls } = profiles.persia;
  const radius = density < 0.7 ? 0.72 : 0.94;
  for (let j = -8; j <= 8; j++) for (let i = -7; i <= 7; i++) {
    const seed = plotNoise(i,j);
    const x = i*0.136 + 0.066*Math.sin(j*1.7);
    const z = j*0.110 + 0.009*Math.sin(i*1.2+j);
    const r = Math.hypot(x,z);
    if (r < 0.295 || r > radius || (z > 0 && z < 0.56 && Math.abs(x) < 0.182)) continue;
    const w = 0.104 + 0.024*seed, d = 0.078 + 0.016*plotNoise(j,i);
    const wing = 0.023 + 0.007*seed;
    const brick = walls[Math.floor(seed*walls.length)];
    // Adjoining rooms step with the grade around an open garden. A low
    // street wall closes the entrance side on the smaller compounds.
    function room(u, v, a, b, rise) {
      const [base, grade] = foundation(height, u, v, a, b);
      const top = grade + rise;
      put('house', brick, u, (base+top)/2, v, a, top-base, b);
      put('terrace', 0xf1d5ab, u, top, v, a+0.001, 0.003, b+0.001);
      if (density > 0.7) put('terrace', 0xc79869, u, top+0.001, v, a-0.005, 0.002, b-0.005);
      return top;
    }
    const high = 0.020 + 0.011*seed;
    const north = z - (d-wing)/2;
    const roof = room(x, north, w, wing, high);
    room(x, z+(d-wing)/2, w, wing, seed < 0.4 ? 0.007 : 0.014);
    for (const side of [-1, 1]) {
      room(x+side*(w-wing)/2, z, wing, d-2*wing, 0.013+0.011*plotNoise(i+side,j));
    }
    const grade = height(x,z);
    put('trunk', 0x63442e, x, grade+0.009, z, 0.003, 0.021, 0.003);
    put('crown', seed < 0.6 ? 0x345c43 : 0x6b803d, x, grade+0.021, z, 0.009, 0.019, 0.009);
    if (seed < 0.62) {
      for (let k = -1; k <= 1; k++) {
        put('crown', k ? 0xe3bd88 : 0xf1d1a1, x+k*0.029, roof, north, 0.015, k ? 0.009 : 0.013, 0.015);
      }
    } else if (seed > 0.93) {
      put('turret', 0xc28a55, x, roof+0.004, north, 0.018, 0.012, 0.018);
      put('crown', 0x479694, x, roof+0.009, north, 0.021, 0.022, 0.021);
      const u = x + 0.042;
      put('turret', 0xbf8856, u, roof+0.026, north, 0.005, 0.054, 0.005);
      put('turret', 0x347175, u, roof+0.045, north, 0.008, 0.005, 0.008);
      put('crown', 0x367c81, u, roof+0.053, north, 0.006, 0.008, 0.006);
    }
  }
}

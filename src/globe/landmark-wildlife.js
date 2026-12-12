// Match the site description. Country-wide fauna also include extinct animals,
// carvings and species that live hundreds of kilometres from a given stop.
function speciesAt({ kind, name, tagline }, { iso2 }) {
  if (kind !== 'wildlife') return;
  if (iso2 === 'AG' && /Codrington Lagoon/.test(name)) return 'frigatebird';
  if (/nesting.*turtle|turtle.*nesting/i.test(tagline)) return 'turtle';
  if (/flamingo/i.test(tagline)) return 'flamingo';
  if (/giraffes\b/i.test(tagline) || (iso2 === 'TZ' && /Serengeti/.test(name)) ||
      (iso2 === 'KE' && /Maasai Mara/.test(name))) return 'giraffe';
  if (/\belephants?\b(?![- ]seals?)/i.test(tagline) || (iso2 === 'ZA' && /Kruger/.test(name))) return 'elephant';
}

const ink = 0x191c29, ivory = 0xffefc9, sides = [-1, 1];

function elephant({ oval, line, leg }, calf, asian) {
  const hide = calf ? 0x998f89 : 0x7e828c;
  oval(hide, 0, 23, 0, 21, 15, 13);
  oval(hide, 18, 25, 0, 11, 12, 10);
  for (const s of sides) {
    leg(hide, -12 + s * 2, 20, s * 6, 4.8);
    leg(hide, 11 - s * 2, 20, s * 6, 4.5);
    oval(0x646875, 12, 25, s * 10, asian ? 6 : 10, asian ? 8 : 13, 3, -0.35);
    oval(ink, 23, 26, s * 8, 1.35);
    if (!calf && !asian) line(ivory, 1.5, [[24, 20], [32, 15], [38, 17]], s * 6);
  }
  line(hide, 3.6, [[24, 24], [29, 17], [30, 9]]);
  line(hide, 2.6, calf ? [[30, 9], [35, 8], [38, 13]] : [[30, 9], [28, 4], [24, 4]]);
  line(hide, 1, [[-17, 28], [-22, 21], [-23, 11]]);
  oval(ink, -23, 10, 0, 1.6, 3, 1.6);
}

function giraffe({ oval, line, leg }) {
  const gold = 0xffbd52, umber = 0x864021;
  oval(gold, 0, 30, 0, 16, 10, 8, 0.15);
  line(umber, 2, [[5, 37], [14, 62]]);
  line(gold, 4.6, [[9, 34], [18, 62]]);
  oval(gold, 20, 63, 0, 7, 5, 5);
  oval(0xf1d095, 26, 61, 0, 5, 3.4, 3.6);
  for (const s of sides) {
    leg(gold, -10 + s * 2, 30, s * 4, 2);
    leg(gold, 10 - s * 2, 30, s * 4, 2);
    oval(gold, 15, 66, s * 4, 4, 1.8, 2, -0.5);
    oval(ink, 22, 64, s * 4.3, 1.3);
    line(umber, 1.15, [[19, 66], [18, 71]], s * 2);
    oval(umber, 18, 71, s * 2, 1.6);
    for (const [x, y, z] of [[-10, 31, 5], [-4, 35, 6], [1, 28, 7], [8, 33, 6], [11, 41, 4], [14, 49, 4], [16, 56, 4]])
      oval(umber, x, y, s * z, 2.9, 3.1, 1.4);
  }
  line(umber, 0.9, [[-13, 33], [-19, 18]]);
  oval(ink, -19, 17, 0, 1.6, 3, 1.6);
}

function flamingo({ oval, line, leg }, resting) {
  const rose = 0xff8294;
  leg(0xce5362, 0, 23, 1, 1);
  if (resting) line(0xce5362, 1, [[0, 23], [-5, 13], [4, 12]], -2);
  else leg(0xce5362, -3, 23, -2, 1);
  oval(rose, 0, 24, 0, 11, 6, 5);
  for (const s of sides) oval(0xfa415b, -3, 25, s * 3, 9, 4, 2.5, 0.23);
  line(rose, 2, [[7, 24], [11, 30], [7, 37], [9, 42], [13, 43]]);
  oval(0xffb1ad, 14, 43, 0, 4, 4, 3.5);
  for (const s of sides) oval(ink, 15, 44, s * 3, 0.8);
  line(ivory, 1.9, [[16, 43], [20, 41]]);
  line(ink, 1.7, [[20, 41], [21, 37]]);
}

function turtle({ oval }, hatchling, leatherback) {
  const skin = leatherback ? 0x384652 : 0x67894d;
  if (!hatchling) {
    oval(0xe4bc78, 0, -6, 0, 47, 8, 37);
    for (let i = 0; i < 5; i++) oval(ivory, -22 + 4 * (i % 2), 1, i * 3 - 6, 2.3);
  }
  oval(skin, 19, 6, 0, 6, 5, 5);
  for (const s of sides) {
    oval(ink, 21, 7, s * 4, 1.2);
    oval(skin, 5, 2, s * 16, 15, 2.8, 5, 0, s * 0.96);
    oval(skin, -14, 2, s * 9, 8, 2, 4, 0, s * 0.53);
  }
  oval(leatherback ? 0x243443 : 0x526431, 0, 6, 0, 18, 8, 13);
  for (const i of [-2, -1, 0, 1, 2])
    oval(leatherback ? 0x71868a : 0xa0a249, 0, 13 - i * i, 4.5 * i, 13 - i * i, 1.1, 0.85);
}

function frigatebird({ oval, line }, female) {
  line(0x63462e, 3, [[-7, -5], [-3, 15], [7, 21]]);
  for (const s of sides) {
    oval(0x388250, -8, 9, s * 7, 13, 8, 10);
    oval(ink, -13, 22, s * 4, 16, 2, 2, 0.38, s * 0.24);
  }
  oval(ink, 0, 29, 0, 15, 9, 8, 0.76);
  oval(female ? ivory : 0xf22a39, 8, 29, 0, 9, 10, 9);
  oval(ink, 7, 41, 0, 6, 5, 5);
  for (const s of sides) {
    oval(0x30354b, -4, 30, s * 5, 15, 5, 3, 0.72);
    oval(ivory, 9, 42, s * 4, 1);
  }
  line(0xb0b3bd, 1.3, [[11, 41], [23, 42], [23, 40]]);
}

// Local +X is the muzzle direction. Drawing in profile keeps the articulated
// parts in the yaw/roll plane supported by the landscape instance batches.
export function addWildlife({ put, landmark, country, height, seaLevel, sea, bearing }) {
  const species = speciesAt(landmark, country);
  if (!species) return;
  function pose(side, forward, turn, size) {
    const x = side * Math.cos(bearing) + forward * Math.sin(bearing);
    const z = forward * Math.cos(bearing) - side * Math.sin(bearing);
    const surface = (x, z) => sea ? Math.max(height(x, z), seaLevel) : height(x, z);
    const y = surface(x, z), yaw = bearing + turn;
    const c = size * Math.cos(yaw), s = size * Math.sin(yaw);
    function part(kind, color, u, v, w, a, b, d, roll = 0, twist = 0) {
      put(kind, color, x + u*c + w*s, y + v*size, z + w*c - u*s,
        a*size, b*size, d*size, yaw + twist, roll);
    }
    function oval(color, u, v, w, a, b = a, d = a, roll, twist) {
      part('hull', color, u, v, w, a, b, d, roll, twist);
    }
    function line(color, radius, points, w = 0) {
      for (let i = 1; i < points.length; i++) {
        const [a, b] = points[i - 1], [u, v] = points[i];
        part('turret', color, (a+u)/2, (b+v)/2, w, radius, Math.hypot(u-a, v-b) + radius, radius, Math.atan2(a-u, v-b));
      }
    }
    function leg(color, u, top, w, radius) {
      const ground = surface(x + u*c + w*s, z + w*c - u*s);
      line(color, radius, [[u, top], [u, (ground-y)/size - 1]], w);
    }
    return { oval, line, leg };
  }

  if (species === 'elephant') {
    const asian = country.iso2 === 'MY';
    elephant(pose(-0.111, 0.117, -0.4, 0.00132), false, asian);
    elephant(pose(-0.05, 0.15, -0.1, 0.00078), true, asian);
  } else if (species === 'giraffe') {
    giraffe(pose(0.119, 0.119, 3.45, 0.00118));
    giraffe(pose(0.069, 0.157, 3.23, 0.00079));
  } else if (species === 'flamingo') {
    for (const [x, z, turn, scale] of [[-121, 103, -0.4, 1], [-91, 136, 0.15, 0.88], [-55, 155, 3.35, 1.08], [95, 130, 3.6, 1], [126, 99, 3, 0.8]])
      flamingo(pose(x/1000, z/1000, turn, scale/1000), x > 0);
  } else if (species === 'turtle') {
    const leatherback = /leatherback/i.test(landmark.tagline);
    turtle(pose(0.122, 0.096, 2.8, 0.0012), false, leatherback);
    for (let i = 0; i < 3; i++) turtle(pose(0.085 + i * 0.017, 0.124 + (i % 2) * 0.008, -1.9 + i * 0.4, 0.00034), true, leatherback);
  } else {
    frigatebird(pose(-0.121, 0.109, -0.51, 0.0011), false);
    frigatebird(pose(-0.071, 0.147, 3.43, 0.00097), true);
    frigatebird(pose(0.117, 0.11, 3.75, 0.001), false);
  }
  return species;
}

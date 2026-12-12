// The Ark rises above the west side of the city. Its sloping brick
// buttresses turn the corners and continue around the high earthen platform.
function ark(put, height) {
  const x = -0.174, z = -0.295;
  const brick = 0xbb8350, clay = 0xd4a16a, plaster = 0xf6dfb2;
  const y = height(x,z)+0.074;
  put('arkWall', brick, x, y-0.064, z, 0.251, 0.128, 0.164);
  for (const side of [-1,1]) {
    for (let tier = 0; tier < 4; tier++) {
      const r = 0.027-0.0025*tier;
      const level = y-0.071+0.02*tier;
      for (let i = -3; i <= 3; i++) {
        if (side === 1 && !i) continue;
        put('turret', tier%2 ? clay : 0xc6915c, x+i*0.039, level, z+side*0.081, r, 0.021, r);
      }
      for (let i = -1; i <= 1; i++) {
        put('turret', clay, x+side*0.122, level, z+i*0.043, r, 0.021, r);
      }
    }
    put('arkWall', clay, x+side*0.125, y-0.028, z, 0.023, 0.072, 0.183);
    put('arkWall', clay, x, y-0.028, z+side*0.083, 0.264, 0.072, 0.022);
    for (let i = -9; i <= 9; i++) {
      put('arkWall', clay, x+i*0.014, y+0.01, z+side*0.086, 0.009, 0.008, 0.013);
    }
    // The projecting gatehouse has two round towers and a roofed timber
    // gallery bridging the passage at the top of the approach ramp.
    const u = x+side*0.032;
    put('turret', brick, u, y-0.013, z+0.100, 0.023, 0.111, 0.023);
    put('turret', clay, u, y+0.041, z+0.100, 0.025, 0.009, 0.025);
    put('turret', plaster, u, y+0.048, z+0.100, 0.019, 0.006, 0.019);
  }
  put('arkGate', plaster, x, y+0.034, z+0.101, 0.083, 0.025, 0.035);
  put('arkGate', 0x45281d, x, y+0.004, z+0.105, 0.027, 0.037, 0.007);
  for (let i = -4; i <= 4; i++) {
    put('arkGate', 0x4d3424, x+i*0.009, y+0.035, z+0.119, 0.006, 0.016, 0.002);
  }
  put('arkGate', 0x71503b, x, y+0.05, z+0.107, 0.098, 0.007, 0.046);
  for (let j = 0; j < 12; j++) {
    const v = z+0.11+j*0.008, top = y-0.012-j*0.006;
    const bottom = Math.min(height(x,v)-0.006, top-0.003);
    put('arkWall', 0xe2b47d, x, (bottom+top)/2, v, 0.036, top-bottom, 0.009);
    for (const s of [-1,1]) put('arkWall', brick, x+s*0.019, top, v, 0.005, 0.013, 0.01);
  }
  for (let i = -2; i <= 2; i++) {
    put('house', plaster, x+i*0.042, y+0.016, z-0.041, 0.041, 0.033, 0.044);
    put('terrace', 0x92724d, x+i*0.042, y+0.033, z-0.041, 0.044, 0.004, 0.048);
  }
}

function tradingDome(put, height, x, z, r) {
  const y = height(x,z)+r*0.87;
  put('terrace', 0xc09264, x, y-r*0.68, z, r*2.8, r*1.36, r*2.8);
  put('turret', 0xeac597, x, y+r*0.16, z, r*0.96, r*0.34, r*0.96);
  put('bazaarDome', 0xd0a272, x, y+r*0.33, z, r, r*0.86, r);
  for (let i = 0; i < 8; i++) {
    const angle = i*Math.PI/4;
    const u = Math.sin(angle), v = Math.cos(angle);
    const d = i%2 ? r*1.5 : r*1.32;
    put('bazaarDome', 0xe0b889, x+d*u, y, z+d*v, r*0.48, r*0.37, r*0.48);
    if (i%2) continue;
    put('terrace', 0xe0af77, x+d*u, y-r*0.41, z+d*v, r*1.04, r*0.87, r*0.41, angle);
    put('door', 0x533320, x+1.53*r*u, y-r*0.56, z+1.53*r*v, r*0.53, r*0.68, r*0.024, angle);
    put('door', 0x533320, x+1.53*r*u, y-r*0.24, z+1.53*r*v, r*0.38, r*0.38, r*0.024, angle, Math.PI/4);
  }
}

export function bukharaDistrict(put, height, random, density) {
  ark(put,height);
  const bazaars = [[0.173,-0.133,0.039],[0.285,0.018,0.028],[0.052,-0.314,0.033]];
  for (const site of bazaars) tradingDome(put,height,...site);

  // Linked courtyard houses line winding lanes around the trading domes.
  const walls = [0xdbb68a, 0xd09a69, 0xefd3a4, 0xe7bf8b];
  const extent = density < 0.7 ? 6 : 9;
  for (let i = -extent; i <= extent; i++) for (let j = -extent; j <= extent; j++) {
    const x = i*0.112+0.019*Math.sin(j*1.3), z = j*0.095+0.011*Math.cos(i*1.8);
    if (Math.hypot(x,z) > extent*0.113 || Math.hypot(x,z) < 0.207) continue;
    if (x < 0.03 && x > -0.376 && z > -0.457 && z < -0.061) continue;
    if (bazaars.some(([u,v,r]) => Math.abs(x-u) < 1.85*r+0.05 && Math.abs(z-v) < 1.85*r+0.04)) continue;
    if (z > 0 && z < 0.54 && Math.abs(x+z*0.36) < 0.089) continue;
    const w = 0.081+0.017*random(), d = 0.068+0.013*random();
    const finish = walls[Math.floor(random()*walls.length)];
    function wing(u,v,a,b,h) {
      const grades = [height(u,v),height(u-a/2,v-b/2),height(u+a/2,v-b/2),
        height(u-a/2,v+b/2),height(u+a/2,v+b/2)];
      const bottom = Math.min(...grades)-0.006, top = Math.max(...grades)+h;
      put('house', finish, u, (bottom+top)/2, v, a, top-bottom, b);
      put('terrace', 0xf2d8a9, u, top, v, a+0.002, 0.003, b+0.002);
    }
    wing(x,z-d/2+0.011,w,0.022,0.018+0.018*random());
    wing(x,z+d/2-0.008,w,0.016,0.005+0.009*random());
    for (const s of [-1,1]) wing(x+s*(w/2-0.01),z+0.003,0.02,d-0.038,0.011+0.017*random());
    if (random() < density*0.65) {
      const y = height(x,z);
      put('trunk', 0x714931, x, y+0.011, z, 0.003, 0.024, 0.003);
      put('crown', 0x567649, x, y+0.026, z, 0.013, 0.015, 0.013);
    }
  }
}

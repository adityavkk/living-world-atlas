import { seine } from './landmark-districts.js';

// The fragment shader paints the Paris avenues on a different pitch than
// the newer city grids. Work in those same ground coordinates.
const fleets = {
  DE: [0xf7b927,0x272b35], AE:[0xdf3f32,0xf5e8da], MY:[0x204885,0xf34b38],
  KZ:[0x5d9c3e,0xf0f2ef], TN:[0xffeac6,0x204895], GW:[0x326ac1,0xffd659],
  FR: [0x328b80, 0xf5f3df], AM: [0x4b75ae, 0xffc441], MZ: [0xe4e8da, 0x3175a4],
  XK: [0xd04b32, 0xf2ddaf], IL: [0x68ae65, 0xe9f0dc], LI: [0xb2cf3c, 0x557438],
  SK: [0xc1302c, 0xfff1cf], QA: [0x60b3b0, 0xe5f4ee], EG: [0x389fc2, 0xffefe5]
};
const coats = [0xb93b33, 0xe29d30, 0x539194, 0xf2e3c6, 0x25425d, 0x66538a];
const iron = 0x293940, glass = 0x243b4a;
const { cos, sin, abs, hypot, PI } = Math;

export function pedestrian(put, height, x, z, index) {
  const y = height(x, z);
  put('terrace', 0x30394a, x, y + 0.0011, z, 0.0015, 0.0028, 0.0012);
  put('terrace', coats[index % coats.length], x, y + 0.0035, z, 0.002, 0.0027, 0.0016);
  put('crown', index%2 ? 0xd79a6c : 0x916044, x, y + 0.0056, z, 0.00097, 0.00112, 0.00097);
}

// Build the obstacle list before adding vehicles. In particular the stations,
// bridge approaches and planted courtyards are not always on the street grid.
function lots(kinds, height) {
  const boxes = [];
  for (const key of ['house', 'block', 'terrace', 'quay', 'trunk', 'rock']) {
    for (const [matrix] of kinds.get(key) || []) {
      const e = matrix.elements;
      const x = e[12], z = e[14];
      if (abs(x) > 0.72 || abs(z) > 0.72) continue;
      if (key === 'terrace' && e[13] - abs(e[5]) / 2 > height(x, z) + 0.014) continue;
      const k = key === 'rock' ? 1 : 0.5;
      const w = k * (abs(e[0]) + abs(e[4]) + abs(e[8]));
      const d = k * (abs(e[2]) + abs(e[6]) + abs(e[10]));
      boxes.push({ x, z, w, d });
    }
  }
  return boxes;
}

// A continuous route around one block, tangent to each rounded corner.
// Every section is checked before accepting the route. The carriage keeps
// to the inner lane, including while it turns into the next street.
function circuit(x, z, w, d) {
  const r = 0.012, bend = r * PI / 2;
  const a = w - 2 * r, b = d - 2 * r, half = a + b + 2 * bend;
  function at(distance) {
    let t = distance % (2 * half);
    const back = t >= half;
    if (back) t -= half;
    let u, v, dx, dz;
    if (t < a) {
      u = r + t; v = 0; dx = 1; dz = 0;
    } else if (t < a + bend) {
      const angle = (t - a) / r;
      dx = cos(angle); dz = sin(angle);
      u = w - r + r * dz; v = r - r * dx;
    } else if (t < a + bend + b) {
      u = w; v = r + t - a - bend; dx = 0; dz = 1;
    } else {
      const angle = (t - a - bend - b) / r;
      dx = -sin(angle); dz = cos(angle);
      u = w - r + r * dz; v = d - r - r * dx;
    }
    return back ? [x + w - u, z + d - v, -dx, -dz] : [x + u, z + v, dx, dz];
  }
  return { length: 2 * half, at };
}

// Travel in both directions with a half-circle at each end. Transform
// the tangent along with the position so motion is continuous at turns.
function boulevard({x,z,tx,tz,span,width}, leftHand) {
  const radius=width/4, length=Math.min(.18, span-.028);
  const half=length+PI*radius;
  return { length: 2*half, at(distance) {
    const t=distance%half, sign=distance%(half*2)<half ? 1:-1;
    const a=Math.max(0,(t-length)/radius), c=cos(a),s=sin(a);
    const side=leftHand?-1:1;
    const u=sign*(Math.min(t,length)-length/2+radius*s);
    const v=-side*sign*radius*c;
    return [x+tx*u-tz*v,z+tz*u+tx*v,sign*(tx*c-side*tz*s),sign*(tz*c+side*tx*s)];
  }};
}

export function streetLife({ put, height, style, density, sea, seaLevel, paris, paved, phase, country, kinds, corridors }) {
  if (!paris && !paved && !corridors) return;
  const busy = density > 0.7, fine = density > 0.9;
  const pitchX = paris ? 0.213 : 0.141, pitchZ = paris ? 0.168 : 0.141;
  const inset = paris ? 0 : 0.0705;
  const obstacles = lots(kinds, height);
  const open = (x, z, w, d) => {
    if (hypot(x, z) < 0.182 || hypot(x, z) > 0.61) return false;
    if (paris && ((abs(x) < 0.185 && z > -0.25) || abs(z - seine(x)) < 0.122)) return false;
    if (style === 'tuff' && abs(x) < 0.091 && z > 0 && z < 0.35) return false;
    if (style === 'baixa' && abs(x) < 0.065 && z < 0) return false;
    if (sea && height(x, z) < seaLevel + 0.0012) return false;
    for (const p of obstacles) if (abs(p.x - x) < w + p.w && abs(p.z - z) < d + p.d) return false;
    return true;
  };
  const fleet = fleets[country.iso2] || [0x3e858b, 0xf2e0bb];
  const routes = [];
  const streets = [];
  const seed = (i, j) => {
    const n = sin(i * 24.31 + j * 9.34 + phase) * 9198.43;
    return n - Math.floor(n);
  };

  // Nearest clear blocks first. Two buses never share an intersection.
  if(!corridors) for (let i = -4; i <= 3; i++) for (let j = -4; j <= 3; j++) {
    const x = i * pitchX + inset, z = j * pitchZ + inset;
    const r = hypot(x + pitchX / 2, z + pitchZ / 2);
    if (r > 0.64 || r < 0.175) continue;
    streets.push({ i, j, x, z, score: r + seed(i, j) * 0.08 - 0.17 * z });
  }
  streets.sort((a, b) => a.score - b.score);

  function vehicle(path, distance, bus, paint, parked = false) {
    const parts = [];
    const [x, z, tx, tz] = path.at(distance);
    const ground = height(x, z);
    function part(color, u, y, v, w, h, d, lamp = false, wheel = false) {
      if(corridors){
        // The district scale is smaller than the model in the foreground.
        u*=.66; y=y*.66+.00048; v*=.66; w*=.66; h*=.66; d*=.66;
      }
      const kind = parked ? (lamp ? 'streetlight' : 'terrace') : (lamp ? 'trafficLight' : 'traffic');
      const index = kinds.get(kind)?.length || 0;
      const ax = x + u * tx - v * tz, az = z + u * tz + v * tx;
      put(kind, color, ax, (wheel ? height(ax, az) : ground) + y, az, w, h, d, -Math.atan2(tz, tx));
      if (!parked) parts.push({ kind, index, u, y, v, w, d, wheel });
    }
    const length = bus ? 0.026 : 0.014;
    const rise = bus ? 0.0088 : 0.0056;
    const top = bus ? length : 0.009;
    for (const end of [-1, 1]) part(0x25272b, end * length * 0.31, 0.00115, 0, 0.0033, 0.0029, 0.0076, false, true);
    part(paint, 0, 0.003, 0, length, 0.0036, 0.0073);
    part(glass, 0, (rise + 0.004) / 2, 0, top - 0.0002, rise - 0.004, 0.0069);
    part(bus ? fleet[1] : paint, 0, rise, 0, top, 0.0013, 0.0071);
    if (bus) {
      for (const offset of [-0.008, -0.002, 0.004, 0.009])
        part(fleet[1], offset, 0.0063, 0, 0.001, 0.004, 0.0071);
      part(0xedeada, -0.002, rise + 0.001, 0, 0.009, 0.001, 0.005);
    }
    for (const side of [-1, 1]) part(0xffde95, length / 2, 0.003, side * 0.0023, 0.0007, 0.0014, 0.0016, true);
    return { path, parts, distance, speed: bus ? 0.026 : 0.036 };
  }

  for (const {x, z, i, j} of streets) {
    if (routes.length >= (fine ? 5 : busy ? 3 : 1)) break;
    if (routes.some(r => abs(i-r.i) <= 1 && abs(j-r.j) <= 1)) continue;
    const lane = paris ? 0.0025 : 0.0015;
    const path = circuit(x + lane, z + lane, pitchX - 2 * lane, pitchZ - 2 * lane);
    let clear = true;
    const samples = Math.ceil(path.length / 0.007);
    let lastY = height(...path.at(0).slice(0, 2));
    for (let k = 0; k <= samples; k++) {
      const [a, b] = path.at(k * path.length / samples);
      const y = height(a, b);
      if (!open(a, b, 0.006, 0.006) || abs(y-lastY) > 0.00046) { clear = false; break; }
      lastY = y;
    }
    if (!clear) continue;
    const bus = routes.length % 2 === 0;
    const paints = [0xf7efcf, 0xa03930, 0xe8a32c, 0x517696];
    const ride = vehicle(path, path.length * seed(i + 2, j - 1), bus, bus ? fleet[0] : paints[routes.length % 4]);
    routes.push({ ...ride, i, j });
  }

  // Short bays along the remaining streets. The central third of a block
  // has no crossing marks or turns. Exclude any segment on a moving route.
  let parked = 0;
  for (const { i, j, x, z } of streets) {
    if (parked >= (fine ? 10 : busy ? 6 : 3)) break;
    const bus = !routes.length && !parked;
    const east = seed(i + 1, j) > 0.42;
    const reserved = routes.some(r => east
      ? i === r.i && (j === r.j || j === r.j + 1)
      : j === r.j && (i === r.i || i === r.i + 1));
    if (reserved) continue;
    const side = seed(i, j + 3) > 0.5 ? 1 : -1;
    const curb = side * (paris ? 0.006 : 0.0046);
    const a = x + (east ? pitchX / 2 : curb), b = z + (east ? curb : pitchZ / 2);
    const half = bus ? 0.014 : 0.008;
    if (!open(a, b, east ? half : 0.004, east ? 0.004 : half)) continue;
    const y = height(a, b);
    const grade = height(a + (east ? half : 0), b + (east ? 0 : half));
    const opposite = height(a - (east ? half : 0), b - (east ? 0 : half));
    if (abs(y-grade) > 0.0005 || abs(y-opposite) > 0.0005) continue;
    const pose = [a, b, east ? side : 0, east ? 0 : side];
    const paint = [0xeeeadd, 0x426489, 0xd45b41, 0x315560, 0xe9b640];
    vehicle({ at: () => pose }, 0, bus, bus ? fleet[0] : paint[parked % paint.length], true);
    parked++;
  }

  if (corridors) {
    const trafficLanes=[], spots=[];
    for(const lane of corridors) {
      const {x,z,tx,tz,span,width}=lane;
      if(spots.length>=(fine?23:busy?16:8))break;
      if(spots.some(p=>hypot(x-p.x,z-p.z)<.048))continue;
      const canDrive=routes.length<(fine?7:busy?4:2) && span>.069 && width>=.010 &&
        trafficLanes.every(p=>hypot(x-p.x,z-p.z)>.01+(Math.min(.18,p.span)+Math.min(.18,span))*.5);
      if(canDrive){
        const path=boulevard(lane,country.iso2==='MY');
        const paint=[0xe6f2f7,0x962b23,0xf4bd48,0x315c77,0xe6dfcd];
        const n=routes.length;
        routes.push(vehicle(path,path.length*seed(x,z),false,paint[n%paint.length]));
        trafficLanes.push(lane);
      } else if (width>.008 && open(x,z,.009,.009)) {
        const bus=!parked && span>.07;
        vehicle({at:()=>[x,z,tx,tz]},0,bus,bus?fleet[0]:0xf3e9dd,true);
        parked++;
      }
      const angle=-Math.atan2(tz,tx);
      const side=spots.length%2?1:-1, edge=width/2+.0028;
      const px=x-tz*edge*side,pz=z+tx*edge*side;
      if(open(px,pz,.003,.003)){
        pedestrian(put,height,px,pz,spots.length);
        if(busy)pedestrian(put,height,px+tx*.004,pz+tz*.004,spots.length+2);
        if(fine && spots.length%3===0)cycle(px-tx*.008,pz-tz*.008);
      }
      if(width>.009 && span>.072)for(let i=-2;i<=2;i++) {
        const u=x+.021*tx-i*.002*tz,v=z+.021*tz+i*.002*tx;
        put('terrace',0xe5dfd4,u,height(u,v)+.00063,v,.005,.00021,.00093,angle);
      }
      spots.push(lane);
    }
  }

  function shelter(x, z) {
    // The glass strip, painted seat, route sign and awning sit just beyond
    // the kerb. Seat the uprights separately where the pavement rises.
    const y = height(x, z);
    for (const dx of [-0.009, 0.009]) {
      const base = height(x + dx, z) - 0.0004;
      put('terrace', iron, x + dx, (base + y + 0.012) / 2, z, 0.001, y + 0.012-base, 0.0012);
    }
    put('terrace', fleet[0], x, y + 0.012, z, 0.023, 0.0015, 0.008);
    put('terrace', 0x718c93, x, y + 0.006, z + 0.0026, 0.019, 0.011, 0.0011);
    put('terrace', 0xdba36a, x, y + 0.003, z, 0.016, 0.0012, 0.003);
    put('streetlight', 0xffdeb2, x + 0.005, y + 0.009, z + 0.0017, 0.005, 0.003, 0.0009);
    person(x - 0.004, z - 0.002, 4);
  }

  function lamp(x, z) {
    const y = height(x, z);
    put('terrace', iron, x, y + 0.0085, z, 0.0012, 0.018, 0.0012);
    put('terrace', iron, x, y + 0.0016, z, 0.0025, 0.004, 0.0025);
    put('streetlight', 0xffd893, x, y + 0.0187, z, 0.003, 0.0038, 0.003);
    put('terrace', iron, x, y + 0.0208, z, 0.0043, 0.001, 0.0043, paris ? PI / 4 : 0);
    if (paris && busy) put('terrace', iron, x, y + 0.0218, z, 0.0012, 0.002, 0.0012);
  }

  const person = (x,z,index) => pedestrian(put,height,x,z,index);

  function cycle(x, z) {
    const y = height(x, z);
    for (const s of [-1, 1]) {
      const a = x + s * 0.0024;
      put('turret', iron, a, height(a, z) + 0.0012, z, 0.00134, 0.0005, 0.00134, PI / 2, PI / 2);
      put('terrace', 0xb44733, a-s * 0.00067, y + 0.0023, z, 0.00052, 0.003, 0.00052, 0, s * 0.51);
    }
    put('terrace', 0xcd6034, x, y + 0.003, z, 0.0036, 0.0006, 0.0005);
    put('terrace', iron, x + 0.0016, y + 0.0038, z, 0.0005, 0.0005, 0.0024);
  }

  // Sidewalk furniture and a compact group of pedestrians on either side
  // of the crossing. Keep the actual vehicle lane free at every quality.
  let corners = 0, shelters = 0;
  for (const {x, z, i, j} of streets) {
    if (corners >= (fine ? 16 : busy ? 11 : 5)) break;
    const side = seed(i, j + 1) < 0.5 ? 1 : -1;
    const offset = paris ? 0.015 : 0.012;
    const px = x + side * (paris ? 0.018 : 0.012);
    const pz = z + offset;
    if (!open(px, pz, 0.005, 0.004)) continue;
    lamp(px, pz);
    const stop = px + side * 0.041;
    if (busy && shelters < 3 && open(stop, pz, 0.013, 0.005) &&
        abs(height(stop - 0.01, pz)-height(stop + 0.01, pz)) < 0.001) {
      shelter(stop, pz);
      shelters++;
    }
    if (busy && corners % 3 === 0 && open(px + side * 0.013, pz, 0.006, 0.003)) cycle(px + side * 0.013, pz);
    if (open(px, z-offset, 0.004, 0.004)) person(px, z-offset, corners);
    if (busy && open(px + side * 0.006, z-offset, 0.003, 0.003)) person(px + side * 0.006, z-offset, corners + 2);
    const shift = x + side * (paris ? 0.031 : 0.023);
    if (busy && corners % 2 === 0 && open(shift, z, 0.006, 0.009)) {
      for (let n=-2; n<=2; n++) {
        const v = z + n * 0.0032;
        put('terrace', 0xe7e1ce, shift, height(shift, v) + 0.00006, v, 0.008, 0.0003, 0.0016);
      }
    }
    corners++;
  }

  if (paris) {
    for (const side of [-1,1]) for (let i=-3;i<=7;i++) {
      const z = i*0.061+0.021;
      if (Math.abs(z)<0.134 || z<seine(side*0.076)+0.116) continue;
      lamp(side*0.076,z);
      if (busy) {
        person(side*0.069,z+0.004,i+5);
        if (i%2) person(side*0.071,z+0.009,i+9);
      }
      if (i%2===0) {
        const x=side*0.079, y=height(x,z+0.017);
        put('terrace',0x355444,x,y+0.002,z+0.017,0.003,0.0015,0.012);
        put('terrace',0x355444,x+side*0.0015,y+0.003,z+0.017,0.001,0.004,0.012);
      }
    }
  }
  if (!routes.length) return;
  return function traffic(seconds, layers) {
    for (const ride of routes) {
      const [x, z, tx, tz] = ride.path.at(ride.distance + seconds * ride.speed);
      const y = height(x, z);
      for (const p of ride.parts) {
        const a = layers.get(p.kind).instanceMatrix.array;
        const k = p.index * 16;
        a[k] = p.w * tx;
        a[k + 2] = p.w * tz;
        a[k + 8] = -p.d * tz;
        a[k + 10] = p.d * tx;
        a[k + 12] = x + p.u * tx - p.v * tz;
        a[k + 14] = z + p.u * tz + p.v * tx;
        a[k + 13] = (p.wheel ? height(a[k + 12], a[k + 14]) : y) + p.y;
      }
    }
    layers.get('traffic').instanceMatrix.needsUpdate = true;
    layers.get('trafficLight').instanceMatrix.needsUpdate = true;
  };
}

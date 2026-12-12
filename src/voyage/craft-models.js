import * as THREE from 'three';
import { GLOBE_RADIUS, latLonToVec3 } from '../globe/globe-engine.js';

const DEG2RAD = Math.PI / 180;
const TWO_PI = Math.PI * 2;

const MAX_WAKE_SAMPLES = 72;
const MAX_CONTRAIL_SAMPLES = 80;
const MAX_ORBIT_TRAIL_SAMPLES = 110;
const WIND_RIBBON_COUNT = 10;
const WIND_RIBBON_SEGS = 14;

const WAKE_SURFACE_RADIUS = GLOBE_RADIUS + 0.018;
const WAYPOINT_SURFACE_RADIUS = GLOBE_RADIUS + 0.025;
const SAT_SCAN_SURFACE_RADIUS = GLOBE_RADIUS + 0.025;
const TRANSITION_DURATION_SEC = 0.28;

// Default craft base scale tuned so craft length is ~0.19-0.21 world units at follow zoom 1.0
const BASE_CRAFT_SCALE = 1.0;

// =============================================================================
// Utility Helpers (Zero-Allocation Math & Procedural Geometry Builders)
// =============================================================================

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutBack(t) {
  const c1 = 1.35;
  const c3 = c1 + 1;
  const u = clamp(t, 0, 1) - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

function wrapAngleRad(rad) {
  let a = (rad + Math.PI) % TWO_PI;
  if (a < 0) a += TWO_PI;
  return a - Math.PI;
}

/**
 * Exact allocation-free mirror of globe-engine.js latLonToVec3(lat, lon, radius).
 */
function latLonToVec3Into(lat, lon, radius, out) {
  const phi = (180 + lon) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const sinT = Math.sin(theta);
  return out.set(
    -radius * sinT * Math.cos(phi),
    radius * Math.cos(theta),
    radius * sinT * Math.sin(phi)
  );
}

function normalizeCraftId(raw) {
  if (raw === 'balloon' || raw === 'montgolfier') return 'balloon';
  if (raw === 'plane' || raw === 'seaplane' || raw === 'aircraft') return 'plane';
  if (raw === 'satellite' || raw === 'probe' || raw === 'orbital' || raw === 'orbit') return 'satellite';
  return 'ship';
}

/**
 * Create a soft radial glow CanvasTexture (with safe DataTexture fallback outside DOM).
 */
function createGlowSpriteTexture() {
  const size = 64;
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const half = size * 0.5;
      const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
      grad.addColorStop(0.18, 'rgba(255, 252, 240, 0.86)');
      grad.addColorStop(0.45, 'rgba(255, 240, 210, 0.34)');
      grad.addColorStop(0.75, 'rgba(255, 225, 180, 0.08)');
      grad.addColorStop(1.0, 'rgba(255, 220, 170, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }
  }
  const data = new Uint8Array(size * size * 4);
  const half = (size - 1) * 0.5;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dy = (y - half) / half;
      const d = Math.sqrt(dx * dx + dy * dy);
      const a = d >= 1 ? 0 : Math.pow(1 - d, 2.6);
      const idx = (y * size + x) * 4;
      data[idx] = 255;
      data[idx + 1] = 248;
      data[idx + 2] = 232;
      data[idx + 3] = Math.round(a * 255);
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Create a golden-age radial spinning propeller blur disk texture.
 */
function createPropDiskTexture() {
  const size = 96;
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const half = size * 0.5;
      ctx.clearRect(0, 0, size, size);

      // Subtle translucent full-circle sweep disc
      const baseGrad = ctx.createRadialGradient(half, half, 4, half, half, half - 2);
      baseGrad.addColorStop(0.0, 'rgba(229, 184, 105, 0.28)');
      baseGrad.addColorStop(0.55, 'rgba(235, 240, 246, 0.22)');
      baseGrad.addColorStop(0.84, 'rgba(245, 224, 165, 0.42)');
      baseGrad.addColorStop(0.95, 'rgba(245, 210, 128, 0.55)');
      baseGrad.addColorStop(1.0, 'rgba(245, 210, 128, 0.0)');
      ctx.fillStyle = baseGrad;
      ctx.beginPath();
      ctx.arc(half, half, half - 2, 0, TWO_PI);
      ctx.fill();

      // Two swept motion-blurred dark metallic blade arcs + brass tip streaks
      for (let b = 0; b < 2; b++) {
        const startA = b * Math.PI - 0.34;
        const endA = b * Math.PI + 0.34;
        ctx.save();
        ctx.translate(half, half);
        const wedge = ctx.createRadialGradient(0, 0, 5, 0, 0, half - 3);
        wedge.addColorStop(0.0, 'rgba(65, 58, 52, 0.55)');
        wedge.addColorStop(0.75, 'rgba(55, 62, 72, 0.38)');
        wedge.addColorStop(0.90, 'rgba(245, 200, 105, 0.72)');
        wedge.addColorStop(1.0, 'rgba(245, 200, 105, 0.0)');
        ctx.fillStyle = wedge;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, half - 3, startA, endA);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }
  }
  const data = new Uint8Array(size * size * 4);
  const half = (size - 1) * 0.5;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dy = (y - half) / half;
      const r = Math.sqrt(dx * dx + dy * dy);
      const a = r > 0.98 ? 0 : (r > 0.82 ? 0.5 : 0.25);
      const idx = (y * size + x) * 4;
      data[idx] = 235;
      data[idx + 1] = 220;
      data[idx + 2] = 190;
      data[idx + 3] = Math.round(a * 255);
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Create a crisp sapphire photovoltaic solar-cell array texture with thin golden-silver busbars
 * and chamfered silicon wafer cells (with safe DataTexture fallback outside DOM).
 */
function createSolarPanelTexture() {
  const width = 256;
  const height = 128;
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep space-grade carbon-sapphire backing substrate
      ctx.fillStyle = '#09182e';
      ctx.fillRect(0, 0, width, height);

      const cols = 4;
      const rows = 8;
      const pad = 4;
      const cellW = (width - pad * 2) / cols;
      const cellH = (height - pad * 2) / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = pad + c * cellW + 1.5;
          const y = pad + r * cellH + 1.2;
          const w = cellW - 3.0;
          const h = cellH - 2.4;

          // Subtle multi-junction sapphire silicon sheen variation across cells
          const grad = ctx.createLinearGradient(x, y, x + w, y + h);
          const shade = ((r * 3 + c * 5) % 4) * 0.04;
          grad.addColorStop(0.0, shade > 0.06 ? '#1c488a' : '#163b72');
          grad.addColorStop(0.55, '#133568');
          grad.addColorStop(1.0, '#1e4e94');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);

          // Fine vertical silver-blue collector micro-fingers
          ctx.fillStyle = 'rgba(204, 224, 248, 0.22)';
          const fingerStep = w / 6;
          for (let f = 1; f < 6; f++) {
            ctx.fillRect(x + f * fingerStep, y + 0.5, 0.7, h - 1.0);
          }

          // Crisp thin golden-silver horizontal busbar across each wafer
          ctx.fillStyle = 'rgba(222, 206, 152, 0.78)';
          ctx.fillRect(x, y + h * 0.5 - 0.55, w, 1.1);

          // Tiny warm golden interconnect solder tabs on cell edges
          ctx.fillStyle = '#e5c171';
          ctx.fillRect(x - 0.8, y + h * 0.5 - 1.2, 2.2, 2.4);
          ctx.fillRect(x + w - 1.4, y + h * 0.5 - 1.2, 2.2, 2.4);
        }
      }

      // Crisp golden-silver structural collector busbars between cell columns
      ctx.fillStyle = 'rgba(210, 218, 228, 0.55)';
      for (let c = 1; c < cols; c++) {
        const bx = pad + c * cellW;
        ctx.fillRect(bx - 0.75, pad, 1.5, height - pad * 2);
      }

      // Outer brushed border accent
      ctx.strokeStyle = 'rgba(216, 184, 108, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, width - 4, height - 4);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    }
  }

  const data = new Uint8Array(width * height * 4);
  const cols = 4;
  const rows = 8;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const cellX = (x * cols) % width;
      const cellY = (y * rows) % height;
      const isColSeam = cellX < 4 || cellX > width - 4;
      const isRowSeam = cellY < 4 || cellY > height - 4;
      const isBusbar = Math.abs(cellY - height * 0.5) < 5;
      if (isColSeam || isRowSeam) {
        data[idx] = 14;
        data[idx + 1] = 28;
        data[idx + 2] = 52;
      } else if (isBusbar) {
        data[idx] = 216;
        data[idx + 1] = 198;
        data[idx + 2] = 142;
      } else {
        data[idx] = 22;
        data[idx + 1] = 59;
        data[idx + 2] = 114;
      }
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generic mathematically verified right-handed lofted surface builder.
 * `rings` is an array of stations; each station is an array of `[x, y, z]` vertices
 * of identical length `ringLen`.
 * If `flipWinding` is false, triangle normals follow `T_ring × T_station`.
 * If `flipWinding` is true, triangle normals follow `T_station × T_ring`.
 */
function buildLoftGeometry(rings, { closeRing = false, capStart = false, capEnd = false, flipWinding = false } = {}) {
  const numStations = rings.length;
  const ringLen = rings[0].length;
  const positions = [];
  const indices = [];

  for (let i = 0; i < numStations; i++) {
    const ring = rings[i];
    for (let j = 0; j < ringLen; j++) {
      const p = ring[j];
      positions.push(p[0], p[1], p[2]);
    }
  }

  const segCount = closeRing ? ringLen : ringLen - 1;
  for (let i = 0; i < numStations - 1; i++) {
    const row0 = i * ringLen;
    const row1 = (i + 1) * ringLen;
    for (let j = 0; j < segCount; j++) {
      const jNext = (j + 1) % ringLen;
      const a = row0 + j;
      const b = row1 + j;
      const c = row0 + jNext;
      const d = row1 + jNext;
      if (!flipWinding) {
        indices.push(a, c, b, c, d, b);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const addCap = (stationIdx, invert) => {
    const ring = rings[stationIdx];
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let j = 0; j < ringLen; j++) {
      cx += ring[j][0];
      cy += ring[j][1];
      cz += ring[j][2];
    }
    cx /= ringLen;
    cy /= ringLen;
    cz /= ringLen;
    const centerIdx = positions.length / 3;
    positions.push(cx, cy, cz);

    const baseStart = positions.length / 3;
    for (let j = 0; j < ringLen; j++) {
      positions.push(ring[j][0], ring[j][1], ring[j][2]);
    }
    const count = closeRing ? ringLen : ringLen - 1;
    for (let j = 0; j < count; j++) {
      const jNext = (j + 1) % ringLen;
      if (invert) {
        indices.push(centerIdx, baseStart + jNext, baseStart + j);
      } else {
        indices.push(centerIdx, baseStart + j, baseStart + jNext);
      }
    }
  };

  if (capStart) addCap(0, !flipWinding);
  if (capEnd) addCap(numStations - 1, flipWinding);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a curved billowing square/caravel sail geometry hanging from y = 0 down to y = -height,
 * with belly curving gracefully forward along -Z so wind from astern fills it naturally.
 */
function createBillowingSailGeometry(topWidth, bottomWidth, height, camberDepth, segX = 10, segY = 7) {
  const positions = [];
  const indices = [];
  const cols = segX + 1;

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 = top yard, 1 = bottom foot
    const halfW = lerp(topWidth, bottomWidth, v) * 0.5;
    // Gentle arch scallop at the foot so sail catches light dramatically
    const footArch = Math.sin(v * Math.PI) * 0.002 + (v > 0.7 ? (v - 0.7) * 0.005 : 0);
    const vProfile = Math.sin(v * Math.PI); // 0 at yard & foot, 1 mid-belly

    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0..1 across width
      const s = u * 2 - 1; // -1..+1
      const x = s * halfW;
      const uProfile = Math.cos(s * Math.PI * 0.5); // 0 at leech edges, 1 at center
      const bellyZ = -(vProfile * (0.28 + 0.72 * uProfile) * camberDepth);
      const y = -v * height + (1 - Math.abs(s)) * footArch;
      positions.push(x, y, bellyZ);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = (iy + 1) * cols + ix;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a curved triangular jib sail stretched between bowsprit tip, forestay head, and tack.
 */
function createJibSailGeometry(pHead, pTack, pClew, camber = 0.009, steps = 6) {
  const positions = [];
  const indices = [];
  const rowOffsets = [];

  for (let i = 0; i <= steps; i++) {
    rowOffsets.push(positions.length / 3);
    const v = i / steps; // 0 at head -> 1 along foot (tack..clew)
    const count = i + 1;
    for (let j = 0; j < count; j++) {
      const u = count === 1 ? 0 : j / (count - 1);
      const wHead = 1 - v;
      const wTack = v * (1 - u);
      const wClew = v * u;
      const xBase = wHead * pHead[0] + wTack * pTack[0] + wClew * pClew[0];
      const yBase = wHead * pHead[1] + wTack * pTack[1] + wClew * pClew[1];
      const zBase = wHead * pHead[2] + wTack * pTack[2] + wClew * pClew[2];
      // Subtle starboard belly curve so the jib catches raking sunlight
      const interior = 4 * wHead * wTack + 4 * wHead * wClew + 4 * wTack * wClew;
      const xBelly = xBase + Math.sin(v * Math.PI) * Math.sin(u * Math.PI) * camber * (0.4 + 0.6 * interior);
      positions.push(xBelly, yBase, zBase);
    }
  }

  for (let i = 0; i < steps; i++) {
    const r0 = rowOffsets[i];
    const r1 = rowOffsets[i + 1];
    for (let j = 0; j <= i; j++) {
      const a = r0 + j;
      const b = r1 + j;
      const c = r1 + j + 1;
      indices.push(a, b, c);
      if (j < i) {
        const d = r0 + j + 1;
        indices.push(a, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a fluttering crimson-and-gold swallowtail pennant along +Z (notched V-tip at far end).
 * Vertex positions are mutated in-place per frame for live flutter with zero allocations.
 */
function createSwallowtailPennantGeometry(length = 0.044, halfHeight = 0.0085, segs = 8) {
  const cols = segs + 1;
  // 3 rows across height: top edge, center spine (notched inward at far tip), bottom edge
  const vertCount = cols * 3;
  const positions = new Float32Array(vertCount * 3);
  const baseZ = new Float32Array(vertCount);
  const colors = new Float32Array(vertCount * 3);
  const indices = [];

  const cCrimson = new THREE.Color(0xe05a47);
  const cGold = new THREE.Color(0xf5c869);

  for (let i = 0; i < cols; i++) {
    const u = i / segs;
    const h = halfHeight * lerp(1.0, 0.42, u);
    const zEdge = u * length;
    // Notch the center spine inward on the last segment for an authentic swallowtail V-cut
    const zMid = i === segs ? (u - 0.22) * length : zEdge;

    const ys = [h, 0, -h];
    const zs = [zEdge, zMid, zEdge];

    for (let r = 0; r < 3; r++) {
      const idx = i * 3 + r;
      positions[idx * 3] = 0;
      positions[idx * 3 + 1] = ys[r];
      positions[idx * 3 + 2] = zs[r];
      baseZ[idx] = zs[r];

      // Crimson body with a crisp golden central band / border shimmer
      const col = r === 1 ? cGold : cCrimson;
      colors[idx * 3] = col.r;
      colors[idx * 3 + 1] = col.g;
      colors[idx * 3 + 2] = col.b;
    }
  }

  for (let i = 0; i < segs; i++) {
    const b0 = i * 3;
    const b1 = (i + 1) * 3;
    // Upper strip (0-1)
    indices.push(b0, b0 + 1, b1, b0 + 1, b1 + 1, b1);
    // Lower strip (1-2)
    indices.push(b0 + 1, b0 + 2, b1 + 1, b0 + 2, b1 + 2, b1 + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, baseZ, length };
}

/**
 * Build the sculptural 16-gore Montgolfier hot-air balloon envelope with puffed silk ribs,
 * razor-sharp alternating crimson-terracotta (#c84b3e) and parchment ivory (#f5ebd6) vertical gores,
 * and an antique gold (#e5b869) equatorial sash band. Single draw call!
 */
function createMontgolfierEnvelopeGeometry() {
  const numGores = 16;
  const subPerGore = 4; // 4 smooth strips per gore = 5 vertices per gore (duplicated seams -> razor-sharp stripes!)

  // Profile stations from open throat (+0.036) up to brass crown (+0.166)
  // Duplicate ring stations at equatorial gold band borders so horizontal band edges are razor-sharp too
  const profile = [
    { y: 0.036, r: 0.0145, band: 'gore' },
    { y: 0.044, r: 0.0205, band: 'gore' },
    { y: 0.055, r: 0.0295, band: 'gore' },
    { y: 0.068, r: 0.0405, band: 'gore' },
    { y: 0.082, r: 0.0505, band: 'gore' },
    { y: 0.095, r: 0.0575, band: 'gore' },
    { y: 0.095, r: 0.0576, band: 'trim' },
    { y: 0.099, r: 0.0592, band: 'trim' },
    { y: 0.099, r: 0.0594, band: 'gold' },
    { y: 0.111, r: 0.0618, band: 'gold' },
    { y: 0.121, r: 0.0604, band: 'gold' },
    { y: 0.121, r: 0.0602, band: 'trim' },
    { y: 0.125, r: 0.0588, band: 'trim' },
    { y: 0.125, r: 0.0586, band: 'gore' },
    { y: 0.138, r: 0.0525, band: 'gore' },
    { y: 0.149, r: 0.0422, band: 'gore' },
    { y: 0.158, r: 0.0285, band: 'gore' },
    { y: 0.164, r: 0.0155, band: 'gore' },
    { y: 0.167, r: 0.0065, band: 'gold' }
  ];

  const cCrimson = new THREE.Color(0xc84b3e);
  const cIvory = new THREE.Color(0xf5ebd6);
  const cGold = new THREE.Color(0xe5b869);
  const cDeepTrim = new THREE.Color(0x8e2f28);

  const positions = [];
  const colors = [];
  const indices = [];

  const vertsPerGoreRing = subPerGore + 1;
  const vertsPerRing = numGores * vertsPerGoreRing;

  for (let ir = 0; ir < profile.length; ir++) {
    const st = profile[ir];
    const puffWeight = smoothstep(0.012, 0.045, st.r);

    for (let g = 0; g < numGores; g++) {
      const a0 = (g / numGores) * TWO_PI;
      const a1 = ((g + 1) / numGores) * TWO_PI;
      const isCrimson = g % 2 === 0;

      let col = isCrimson ? cCrimson : cIvory;
      if (st.band === 'gold') col = cGold;
      else if (st.band === 'trim') col = cDeepTrim;

      for (let s = 0; s <= subPerGore; s++) {
        const frac = s / subPerGore;
        const angle = lerp(a0, a1, frac);
        // Sculpted stitched silk gore puff between vertical seam cords
        const gorePuff = 1 + 0.048 * Math.sin(frac * Math.PI) * puffWeight;
        const rad = st.r * gorePuff;
        positions.push(Math.cos(angle) * rad, st.y, Math.sin(angle) * rad);

        // Subtle warm shading right inside the seam crease for extra sculptural crispness
        const seamShade = 0.94 + 0.06 * Math.sin(frac * Math.PI);
        colors.push(col.r * seamShade, col.g * seamShade, col.b * seamShade);
      }
    }
  }

  for (let ir = 0; ir < profile.length - 1; ir++) {
    // Skip zero-height boundary transitions (duplicated seam rings for razor-sharp band edges)
    if (Math.abs(profile[ir + 1].y - profile[ir].y) < 1e-6) continue;
    const row0 = ir * vertsPerRing;
    const row1 = (ir + 1) * vertsPerRing;

    for (let g = 0; g < numGores; g++) {
      const gOff = g * vertsPerGoreRing;
      for (let s = 0; s < subPerGore; s++) {
        const a = row0 + gOff + s;
        const b = row1 + gOff + s;
        const c = row0 + gOff + s + 1;
        const d = row1 + gOff + s + 1;
        // Outward winding: T_r (+Y) x T_theta (-sin, 0, cos) = radial outward
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Create a smooth airfoil section ring at a given span X, sweep Z, dihedral Y, chord, and thickness.
 */
function sampleAirfoilSection(x, yCenter, zCenter, chord, thickness) {
  // Ordered trailing edge (+Z) -> upper camber -> leading edge (-Z) -> lower surface -> trailing edge
  const pts = [
    [0.50, 0.00],
    [0.32, 0.24],
    [0.10, 0.44],
    [-0.14, 0.50],
    [-0.36, 0.36],
    [-0.50, 0.04],
    [-0.36, -0.22],
    [-0.12, -0.28],
    [0.16, -0.20],
    [0.38, -0.09]
  ];
  return pts.map(([zNorm, yNorm]) => [
    x,
    yCenter + yNorm * thickness,
    zCenter + zNorm * chord
  ]);
}

// =============================================================================
// VoyageCraftFleet — Museum-Grade 3D Exploration Fleet + GPU Trails + Beacon
// =============================================================================

export class VoyageCraftFleet {
  /**
   * @param {THREE.Scene} scene
   */
  constructor(scene) {
    this._scene = scene || null;
    this._disposed = false;

    // Shared procedural textures
    this._glowTex = createGlowSpriteTexture();
    this._propTex = createPropDiskTexture();
    this._solarPanelTex = createSolarPanelTexture();

    // Root fleet container added to scene
    this._fleetRoot = new THREE.Group();
    this._fleetRoot.name = 'VoyageCraftFleet';

    // Craft root positioned & oriented to Earth's exact local spherical frame
    this._craftRoot = new THREE.Group();
    this._craftRoot.name = 'ActiveCraftRoot';
    this._fleetRoot.add(this._craftRoot);

    // Craft switch / transition state
    this._activeCraft = 'ship';
    this._prevCraft = null;
    this._transitionT = 1.0;
    this._hasInitializedPose = false;
    this._currentCraftScale = BASE_CRAFT_SCALE;

    // Smoothly damped craft dynamic states
    this._shipYardYaw = 0;
    this._shipHeelRad = 0;
    this._balloonSwayRoll = 0;
    this._balloonSwayPitch = 0;
    this._planeBankSmoothed = 0;
    this._planePitchSmoothed = 0;
    this._satSolarPitch = 0;
    this._satRollSmoothed = 0;
    this._prevHeadingDeg = 0;
    this._hasPrevHeading = false;

    // Trail cross-fade weights (for seamless visual transitions across crafts)
    this._wakeFade = 1.0;
    this._windFade = 0.0;
    this._contrailFade = 0.0;
    this._orbitFade = 0.0;
    this._satScanFade = 0.0;

    // Pre-allocated scratch math objects (ZERO allocations inside update!)
    this._vUp = new THREE.Vector3(0, 1, 0);
    this._vEast = new THREE.Vector3(0, 0, -1);
    this._vNorth = new THREE.Vector3(0, 1, 0);
    this._vFwd = new THREE.Vector3(0, 0, -1);
    this._vNegFwd = new THREE.Vector3(0, 0, 1);
    this._vRight = new THREE.Vector3(1, 0, 0);
    this._vCraftPos = latLonToVec3(36.0, -5.5, GLOBE_RADIUS + 0.025);
    this._vPrevCraftPos = this._vCraftPos.clone();
    this._vSun = new THREE.Vector3(0.6, 0.5, 0.6).normalize();
    this._vLightDir = new THREE.Vector3(0.6, 0.5, 0.6).normalize();
    this._vRimDir = new THREE.Vector3(-0.6, 0.3, -0.6).normalize();
    this._vWindDir = new THREE.Vector3(1, 0, 0);
    this._vWindPerp = new THREE.Vector3(0, 0, 1);
    this._vSternWorld = new THREE.Vector3();
    this._vLeftTipWorld = new THREE.Vector3();
    this._vRightTipWorld = new THREE.Vector3();
    this._vSatTailWorld = new THREE.Vector3();
    this._vSatScanPos = new THREE.Vector3();
    this._vWaypointPos = new THREE.Vector3();
    this._vWaypointUp = new THREE.Vector3();
    this._vWaypointEast = new THREE.Vector3();
    this._vWaypointNorth = new THREE.Vector3();
    this._vWaypointNegNorth = new THREE.Vector3();
    this._vTmp1 = new THREE.Vector3();
    this._vTmp2 = new THREE.Vector3();
    this._vTmp3 = new THREE.Vector3();
    this._vTmp4 = new THREE.Vector3();
    this._mBasis = new THREE.Matrix4();
    this._qBasis = new THREE.Quaternion();

    // Local anchors (read-only constants)
    this._localSternAnchor = new THREE.Vector3(0, 0.008, 0.072);
    this._localLeftWingTip = new THREE.Vector3(-0.122, 0.0436, -0.004);
    this._localRightWingTip = new THREE.Vector3(0.122, 0.0436, -0.004);

    // Pre-allocated color palette scratch for lighting & trails
    this._cSunDay = new THREE.Color(0xfff7e8);
    this._cSunTwilight = new THREE.Color(0xffb46e);
    this._cSunNight = new THREE.Color(0x6e91c4);
    this._cSkyDay = new THREE.Color(0xdceeff);
    this._cSkyTwilight = new THREE.Color(0xf0a672);
    this._cSkyNight = new THREE.Color(0x4c6b9c);
    this._cGndDay = new THREE.Color(0x4d6f8a);
    this._cGndTwilight = new THREE.Color(0x523c4e);
    this._cGndNight = new THREE.Color(0x18253d);
    this._cScratch = new THREE.Color();

    // Build dedicated lighting rig, 4 exploration crafts, GPU trails, surface scan ring & waypoint beacon
    this._buildLightingRig();
    this._buildShipCraft();
    this._buildBalloonCraft();
    this._buildPlaneCraft();
    this._buildSatelliteCraft();
    this._buildWakeTrail();
    this._buildWindRibbons();
    this._buildContrailTrails();
    this._buildOrbitTrail();
    this._buildSatScanSurface();
    this._buildWaypointBeacon();

    this._craftGroups = {
      ship: this._shipGroup,
      balloon: this._balloonGroup,
      plane: this._planeGroup,
      satellite: this._satGroup
    };
    this._shipGroup.visible = true;
    this._balloonGroup.visible = false;
    this._planeGroup.visible = false;
    this._satGroup.visible = false;

    this._craftRoot.position.copy(this._vCraftPos);

    if (this._scene) {
      this._scene.add(this._fleetRoot);
    }
  }

  // ===========================================================================
  // Dedicated Craft Lighting Rig
  // ===========================================================================

  _buildLightingRig() {
    this._dirLight = new THREE.DirectionalLight(0xfff7e8, 2.35);
    this._dirLight.position.set(24, 20, 24);
    this._dirLight.target.position.set(0, 0, 0);
    this._fleetRoot.add(this._dirLight);
    this._fleetRoot.add(this._dirLight.target);

    // Hemisphere light axis is aligned every frame to local spherical zenith `up`
    // so the top of crafts always receives sky light even over Antarctica!
    this._hemiLight = new THREE.HemisphereLight(0xdceeff, 0x4d6f8a, 1.15);
    this._hemiLight.position.set(0, 20, 0);
    this._fleetRoot.add(this._hemiLight);

    // Subtle sculpted rim fill opposite the key light so sails, hull & floats always read richly
    this._rimLight = new THREE.DirectionalLight(0xa3c9ee, 0.55);
    this._rimLight.position.set(-20, 12, -20);
    this._rimLight.target.position.set(0, 0, 0);
    this._fleetRoot.add(this._rimLight);
    this._fleetRoot.add(this._rimLight.target);
  }

  // ===========================================================================
  // Craft 1: Ocean Sailing Vessel (Explorer Caravel / Schooner)
  // Built facing -Z (bow at -Z, stern at +Z, starboard at +X, up at +Y)
  // ===========================================================================

  _buildShipCraft() {
    this._shipGroup = new THREE.Group();
    this._shipGroup.name = 'Craft_Ship';

    // Inner attitude node for wave heave, pitch & wind heel
    this._shipAttitude = new THREE.Group();
    this._shipGroup.add(this._shipAttitude);

    // Museum-grade wood, brass & canvas materials
    const matMahogany = new THREE.MeshStandardMaterial({
      color: 0x4a2518,
      roughness: 0.46,
      metalness: 0.08
    });
    const matUpperWood = new THREE.MeshStandardMaterial({
      color: 0x6f3c24,
      roughness: 0.44,
      metalness: 0.08
    });
    const matTeak = new THREE.MeshStandardMaterial({
      color: 0xb7824f,
      roughness: 0.50,
      metalness: 0.05
    });
    const matSpar = new THREE.MeshStandardMaterial({
      color: 0x82512c,
      roughness: 0.48,
      metalness: 0.06
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      roughness: 0.26,
      metalness: 0.80
    });
    const matRigging = new THREE.MeshStandardMaterial({
      color: 0x3b2c22,
      roughness: 0.85,
      metalness: 0.05
    });
    this._shipSailMat = new THREE.MeshStandardMaterial({
      color: 0xf8f1df,
      emissive: 0x6b5638,
      emissiveIntensity: 0.06,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide
    });
    this._shipLanternBulbMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a3,
      emissive: 0xffb342,
      emissiveIntensity: 1.15,
      roughness: 0.20,
      metalness: 0.05
    });
    this._shipWindowMat = new THREE.MeshStandardMaterial({
      color: 0xffd787,
      emissive: 0xffa833,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.1
    });

    // --- 1. Sculpted Lofted Hull (Keel -> Bilge -> Sheer Gunwale) ---
    // Stations ordered from Bow (-Z) to Stern (+Z)
    const hullStations = [
      // z,    keelY, bilgeX,  bilgeY, gunX,   gunY
      [-0.089, 0.014, 0.0018, 0.021,  0.0022, 0.031], // Stem prow
      [-0.075, 0.004, 0.0115, 0.013,  0.0150, 0.029], // Flared bow cheek
      [-0.055, 0.001, 0.0215, 0.010,  0.0255, 0.0265],
      [-0.030, 0.000, 0.0278, 0.009,  0.0308, 0.0245],
      [-0.004, 0.000, 0.0298, 0.009,  0.0318, 0.0235], // Midships beam
      [0.022,  0.000, 0.0285, 0.0095, 0.0302, 0.0248],
      [0.044,  0.001, 0.0252, 0.011,  0.0276, 0.0310], // Step up to quarterdeck
      [0.064,  0.003, 0.0212, 0.013,  0.0246, 0.0365], // Raised sterncastle
      [0.081,  0.006, 0.0165, 0.016,  0.0214, 0.0392]  // Stern transom
    ];

    // Lower Mahogany Hull (keel -> bilge -> mid-belt waterline)
    const lowerRings = hullStations.map(([z, ky, bx, by, gx, gy]) => {
      const mx = lerp(bx, gx, 0.56);
      const my = lerp(by, gy, 0.52);
      return [
        [0, ky, z],
        [bx * 0.62, lerp(ky, by, 0.45), z],
        [bx, by, z],
        [mx, my, z],
        [-mx, my, z],
        [-bx, by, z],
        [-bx * 0.62, lerp(ky, by, 0.45), z]
      ];
    });
    const lowerHullMesh = new THREE.Mesh(
      buildLoftGeometry(lowerRings, { closeRing: true, capStart: true, capEnd: true }),
      matMahogany
    );
    this._shipAttitude.add(lowerHullMesh);

    // Upper Planking Bulwarks (mid-belt -> sheer gunwale -> flush deck edge)
    const upperRings = hullStations.map(([z, ky, bx, by, gx, gy]) => {
      const mx = lerp(bx, gx, 0.52);
      const my = lerp(by, gy, 0.48);
      const deckY = gy - 0.0038;
      return [
        [mx, my, z],
        [gx, gy, z],
        [gx * 0.88, deckY, z],
        [-gx * 0.88, deckY, z],
        [-gx, gy, z],
        [-mx, my, z]
      ];
    });
    const upperHullMesh = new THREE.Mesh(
      buildLoftGeometry(upperRings, { closeRing: true, capStart: true, capEnd: true }),
      matUpperWood
    );
    this._shipAttitude.add(upperHullMesh);

    // Warm Polished Teak Main Deck + Raised Quarterdeck
    const deckRings = hullStations.map(([z, _ky, _bx, _by, gx, gy]) => {
      const w = gx * 0.89;
      const dy = gy - 0.0035;
      return [
        [w, dy, z],
        [0, dy + 0.0014, z], // subtle authentic deck camber
        [-w, dy, z],
        [-w * 0.85, dy - 0.003, z],
        [w * 0.85, dy - 0.003, z]
      ];
    });
    const deckMesh = new THREE.Mesh(
      buildLoftGeometry(deckRings, { closeRing: true, capStart: true, capEnd: true }),
      matTeak
    );
    this._shipAttitude.add(deckMesh);

    // Sterncastle Cabin Roof & Glowing Stern Cabin Windows
    const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.031), matUpperWood);
    cabinRoof.position.set(0, 0.0385, 0.064);
    this._shipAttitude.add(cabinRoof);

    const cabinTrim = new THREE.Mesh(new THREE.BoxGeometry(0.039, 0.0022, 0.033), matBrass);
    cabinTrim.position.set(0, 0.0422, 0.064);
    this._shipAttitude.add(cabinTrim);

    // 3 miniature glowing stern transom gallery windows
    for (let wi = -1; wi <= 1; wi++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.0052, 0.0055, 0.002), this._shipWindowMat);
      win.position.set(wi * 0.0082, 0.0315, 0.0816);
      this._shipAttitude.add(win);
    }

    // Centerline deck cargo hatch & companionway detail
    const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0045, 0.018), matUpperWood);
    hatch.position.set(0, 0.023, -0.020);
    this._shipAttitude.add(hatch);

    // Carved Keel & Rudder Blade sitting cleanly at y >= 0.000
    const keel = new THREE.Mesh(new THREE.BoxGeometry(0.0042, 0.007, 0.146), matMahogany);
    keel.position.set(0, 0.0035, 0.002);
    this._shipAttitude.add(keel);

    const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.0034, 0.022, 0.011), matMahogany);
    rudder.position.set(0, 0.014, 0.083);
    this._shipAttitude.add(rudder);

    // --- 2. Gold Brass Trim Rails along Port & Starboard Sheer Lines ---
    const railPtsStarboard = hullStations.map(([z, _ky, _bx, _by, gx, gy]) => new THREE.Vector3(gx * 0.99, gy + 0.0012, z));
    const railPtsPort = hullStations.map(([z, _ky, _bx, _by, gx, gy]) => new THREE.Vector3(-gx * 0.99, gy + 0.0012, z));
    const railCurveS = new THREE.CatmullRomCurve3(railPtsStarboard);
    const railCurveP = new THREE.CatmullRomCurve3(railPtsPort);
    this._shipAttitude.add(
      new THREE.Mesh(new THREE.TubeGeometry(railCurveS, 18, 0.0015, 6, false), matBrass),
      new THREE.Mesh(new THREE.TubeGeometry(railCurveP, 18, 0.0015, 6, false), matBrass)
    );

    // Brass stern transom bar & prow figurehead scroll
    const sternBar = new THREE.Mesh(new THREE.BoxGeometry(0.043, 0.0026, 0.0026), matBrass);
    sternBar.position.set(0, 0.0402, 0.0815);
    this._shipAttitude.add(sternBar);

    const figurehead = new THREE.Mesh(new THREE.OctahedronGeometry(0.0042, 0), matBrass);
    figurehead.scale.set(0.7, 1.2, 1.5);
    figurehead.position.set(0, 0.0305, -0.091);
    this._shipAttitude.add(figurehead);

    // --- 3. Forward Brass Bowsprit + Miniature Jib Sail ---
    const bowspritGroup = new THREE.Group();
    bowspritGroup.position.set(0, 0.029, -0.080);
    bowspritGroup.rotation.x = 0.36; // angled gracefully forward & up along -Z
    const bowspritSpar = new THREE.Mesh(new THREE.CylinderGeometry(0.0014, 0.0028, 0.056, 8), matBrass);
    bowspritSpar.rotation.x = Math.PI * 0.5;
    bowspritSpar.position.z = -0.026;
    bowspritGroup.add(bowspritSpar);
    const bowspritTip = new THREE.Mesh(new THREE.SphereGeometry(0.0021, 8, 6), matBrass);
    bowspritTip.position.z = -0.054;
    bowspritGroup.add(bowspritTip);
    this._shipAttitude.add(bowspritGroup);

    // Curved Triangular Jib Sail (bowsprit tip -> foremast stay -> bow clew, cleanly clear of foreSail belly)
    const jibGeo = createJibSailGeometry(
      [0, 0.104, -0.046],
      [0, 0.047, -0.128],
      [0, 0.031, -0.076],
      0.0082,
      6
    );
    this._shipJibMesh = new THREE.Mesh(jibGeo, this._shipSailMat);
    this._shipAttitude.add(this._shipJibMesh);

    // --- 4. Main Mast, Foremast, Crow's Nest, Rigging & Pivoting Sail Yards ---
    // Main Mast (z = +0.006)
    const mainMast = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0034, 0.122, 8), matSpar);
    mainMast.position.set(0, 0.083, 0.006);
    this._shipAttitude.add(mainMast);

    // Brass Crow's Nest / Fighting Top
    const crowsNest = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.0065, 0.0065, 10), matUpperWood);
    crowsNest.position.set(0, 0.103, 0.006);
    this._shipAttitude.add(crowsNest);
    const crowsRim = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0012, 6, 12), matBrass);
    crowsRim.rotation.x = Math.PI * 0.5;
    crowsRim.position.set(0, 0.1065, 0.006);
    this._shipAttitude.add(crowsRim);

    // Main Mast Pivoting Yard Group (braces cleanly into apparent wind!)
    this._shipMainYardGroup = new THREE.Group();
    this._shipMainYardGroup.position.set(0, 0, 0.006);
    this._shipAttitude.add(this._shipMainYardGroup);

    const mainLowerYard = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.092, 8), matSpar);
    mainLowerYard.rotation.z = Math.PI * 0.5;
    mainLowerYard.position.set(0, 0.093, -0.0045);
    this._shipMainYardGroup.add(mainLowerYard);

    const mainUpperYard = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.064, 8), matSpar);
    mainUpperYard.rotation.z = Math.PI * 0.5;
    mainUpperYard.position.set(0, 0.130, -0.004);
    this._shipMainYardGroup.add(mainUpperYard);

    this._shipMainSail = new THREE.Mesh(
      createBillowingSailGeometry(0.082, 0.090, 0.053, 0.017, 10, 7),
      this._shipSailMat
    );
    this._shipMainSail.position.set(0, 0.092, -0.0048);
    this._shipMainYardGroup.add(this._shipMainSail);

    this._shipMainTopsail = new THREE.Mesh(
      createBillowingSailGeometry(0.056, 0.068, 0.031, 0.011, 8, 5),
      this._shipSailMat
    );
    this._shipMainTopsail.position.set(0, 0.129, -0.0042);
    this._shipMainYardGroup.add(this._shipMainTopsail);

    // Foremast (z = -0.042)
    const foreMast = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0028, 0.096, 8), matSpar);
    foreMast.position.set(0, 0.072, -0.042);
    this._shipAttitude.add(foreMast);

    const foreTop = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0048, 0.005, 10), matUpperWood);
    foreTop.position.set(0, 0.088, -0.042);
    this._shipAttitude.add(foreTop);

    // Foremast Pivoting Yard Group
    this._shipForeYardGroup = new THREE.Group();
    this._shipForeYardGroup.position.set(0, 0, -0.042);
    this._shipAttitude.add(this._shipForeYardGroup);

    const foreLowerYard = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.072, 8), matSpar);
    foreLowerYard.rotation.z = Math.PI * 0.5;
    foreLowerYard.position.set(0, 0.081, -0.0042);
    this._shipForeYardGroup.add(foreLowerYard);

    const foreUpperYard = new THREE.Mesh(new THREE.CylinderGeometry(0.0010, 0.0010, 0.048, 8), matSpar);
    foreUpperYard.rotation.z = Math.PI * 0.5;
    foreUpperYard.position.set(0, 0.111, -0.0038);
    this._shipForeYardGroup.add(foreUpperYard);

    this._shipForeSail = new THREE.Mesh(
      createBillowingSailGeometry(0.064, 0.072, 0.042, 0.0122, 8, 6),
      this._shipSailMat
    );
    this._shipForeSail.position.set(0, 0.080, -0.0045);
    this._shipForeYardGroup.add(this._shipForeSail);

    this._shipForeTopsail = new THREE.Mesh(
      createBillowingSailGeometry(0.042, 0.052, 0.024, 0.0080, 8, 5),
      this._shipSailMat
    );
    this._shipForeTopsail.position.set(0, 0.110, -0.0040);
    this._shipForeYardGroup.add(this._shipForeTopsail);

    // Aft Mizzen / Lateen Caravel Sail (z = +0.050, cleanly clear of stern lantern at +0.086)
    const mizzenMast = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0020, 0.056, 7), matSpar);
    mizzenMast.position.set(0, 0.065, 0.050);
    this._shipAttitude.add(mizzenMast);

    this._shipMizzenGroup = new THREE.Group();
    this._shipMizzenGroup.position.set(0, 0.045, 0.050);
    this._shipAttitude.add(this._shipMizzenGroup);

    const lateenYard = new THREE.Mesh(new THREE.CylinderGeometry(0.0010, 0.0010, 0.052, 6), matSpar);
    lateenYard.rotation.x = 0.88;
    lateenYard.position.set(0, 0.030, 0.006);
    this._shipMizzenGroup.add(lateenYard);

    this._shipMizzenSail = new THREE.Mesh(
      createJibSailGeometry([0, 0.049, 0.025], [0, 0.011, -0.014], [0, 0.008, 0.025], 0.0060, 5),
      this._shipSailMat
    );
    this._shipMizzenGroup.add(this._shipMizzenSail);

    // Subtle dark standing rigging shrouds & forestay
    const addLineStay = (p0, p1) => {
      const a = new THREE.Vector3(...p0);
      const b = new THREE.Vector3(...p1);
      const len = a.distanceTo(b);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.00055, 0.00055, len, 4), matRigging);
      cyl.position.addVectors(a, b).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      this._shipAttitude.add(cyl);
    };
    addLineStay([0, 0.104, 0.006], [0.029, 0.024, 0.010]);
    addLineStay([0, 0.104, 0.006], [-0.029, 0.024, 0.010]);
    addLineStay([0, 0.088, -0.042], [0.026, 0.026, -0.038]);
    addLineStay([0, 0.088, -0.042], [-0.026, 0.026, -0.038]);
    addLineStay([0, 0.136, 0.006], [0, 0.114, -0.042]);
    addLineStay([0, 0.114, -0.042], [0, 0.048, -0.128]);
    addLineStay([0, 0.103, 0.006], [0, 0.090, 0.050]);

    // --- 5. Fluttering Crimson-Gold Swallowtail Pennant at Masthead ---
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.0025, 8, 6), matBrass);
    finial.position.set(0, 0.145, 0.006);
    this._shipAttitude.add(finial);

    this._shipPennantPivot = new THREE.Group();
    this._shipPennantPivot.position.set(0, 0.143, 0.006);
    this._shipAttitude.add(this._shipPennantPivot);

    const pennantData = createSwallowtailPennantGeometry(0.048, 0.008, 8);
    this._pennantGeo = pennantData.geo;
    this._pennantBaseZ = pennantData.baseZ;
    this._pennantLen = pennantData.length;
    const matPennant = new THREE.MeshStandardMaterial({
      vertexColors: true,
      emissive: 0x3b1810,
      emissiveIntensity: 0.15,
      roughness: 0.60,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    this._shipPennantMesh = new THREE.Mesh(this._pennantGeo, matPennant);
    this._shipPennantPivot.add(this._shipPennantMesh);

    // --- 6. Warm Golden Stern Cabin Lantern + Night Glow Sprite ---
    const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.0014, 0.013, 6), matBrass);
    lanternPost.position.set(0, 0.046, 0.0835);
    lanternPost.rotation.x = 0.25;
    this._shipAttitude.add(lanternPost);

    const lanternBulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.0044, 1), this._shipLanternBulbMat);
    lanternBulb.scale.set(0.85, 1.25, 0.85);
    lanternBulb.position.set(0, 0.0535, 0.0858);
    this._shipAttitude.add(lanternBulb);

    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.0052, 0.0045, 6), matBrass);
    lanternCap.position.set(0, 0.0595, 0.0858);
    this._shipAttitude.add(lanternCap);

    this._shipLanternHaloMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xffbf57,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._shipLanternHalo = new THREE.Sprite(this._shipLanternHaloMat);
    this._shipLanternHalo.position.set(0, 0.0535, 0.0858);
    this._shipLanternHalo.scale.set(0.044, 0.044, 1);
    this._shipLanternHalo.renderOrder = 6.5;
    this._shipAttitude.add(this._shipLanternHalo);

    this._craftRoot.add(this._shipGroup);
  }

  // ===========================================================================
  // Craft 2: Hot-Air Balloon (Grand Explorer Montgolfier)
  // ===========================================================================

  _buildBalloonCraft() {
    this._balloonGroup = new THREE.Group();
    this._balloonGroup.name = 'Craft_Balloon';

    this._balloonAttitude = new THREE.Group();
    this._balloonGroup.add(this._balloonAttitude);

    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      roughness: 0.26,
      metalness: 0.82
    });
    const matWicker = new THREE.MeshStandardMaterial({
      color: 0x9a6b3e,
      roughness: 0.78,
      metalness: 0.04
    });
    const matLeatherTrim = new THREE.MeshStandardMaterial({
      color: 0x5c341d,
      roughness: 0.52,
      metalness: 0.08
    });
    const matSandbag = new THREE.MeshStandardMaterial({
      color: 0xd9c29c,
      roughness: 0.84,
      metalness: 0.02
    });
    const matCable = new THREE.MeshStandardMaterial({
      color: 0xd1a85c,
      roughness: 0.35,
      metalness: 0.75
    });

    // --- 1. Striated 16-Gore Montgolfier Envelope ---
    this._balloonEnvelopeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      emissive: 0xff8026,
      emissiveIntensity: 0.08,
      roughness: 0.60,
      metalness: 0.06,
      side: THREE.DoubleSide
    });
    const envelopeMesh = new THREE.Mesh(createMontgolfierEnvelopeGeometry(), this._balloonEnvelopeMat);
    this._balloonAttitude.add(envelopeMesh);

    // Ornate Brass Crown Ring, Equatorial Cord Rings & Throat Collar
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0018, 8, 20), matBrass);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.y = 0.1665;
    this._balloonAttitude.add(crownRing);

    const crownCap = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 12, 8), matBrass);
    crownCap.scale.set(1, 0.55, 1);
    crownCap.position.y = 0.1675;
    this._balloonAttitude.add(crownCap);

    const eqRingUpper = new THREE.Mesh(new THREE.TorusGeometry(0.0608, 0.0013, 6, 32), matBrass);
    eqRingUpper.rotation.x = Math.PI * 0.5;
    eqRingUpper.position.y = 0.121;
    this._balloonAttitude.add(eqRingUpper);

    const eqRingLower = new THREE.Mesh(new THREE.TorusGeometry(0.0596, 0.0013, 6, 32), matBrass);
    eqRingLower.rotation.x = Math.PI * 0.5;
    eqRingLower.position.y = 0.099;
    this._balloonAttitude.add(eqRingLower);

    const throatCollar = new THREE.Mesh(new THREE.TorusGeometry(0.0155, 0.0022, 8, 20), matBrass);
    throatCollar.rotation.x = Math.PI * 0.5;
    throatCollar.position.y = 0.0365;
    this._balloonAttitude.add(throatCollar);

    // --- 2. Warm Internal Burner Glow & Flame Core ---
    this._balloonInnerCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffa03d,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._balloonInnerCore = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), this._balloonInnerCoreMat);
    this._balloonInnerCore.scale.set(0.95, 1.25, 0.95);
    this._balloonInnerCore.position.y = 0.072;
    this._balloonInnerCore.renderOrder = 6.1;
    this._balloonAttitude.add(this._balloonInnerCore);

    // Brass dual-burner nozzle assembly right under the throat
    const burnerFrame = new THREE.Mesh(new THREE.TorusGeometry(0.0095, 0.0014, 6, 14), matBrass);
    burnerFrame.rotation.x = Math.PI * 0.5;
    burnerFrame.position.y = 0.029;
    this._balloonAttitude.add(burnerFrame);

    this._balloonFlameMat = new THREE.MeshBasicMaterial({
      color: 0xffd273,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._balloonFlameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.0068, 0.022, 10), this._balloonFlameMat);
    this._balloonFlameMesh.position.y = 0.041;
    this._balloonFlameMesh.renderOrder = 6.3;
    this._balloonAttitude.add(this._balloonFlameMesh);

    this._balloonBurnerHaloMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xff9e3d,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._balloonBurnerHalo = new THREE.Sprite(this._balloonBurnerHaloMat);
    this._balloonBurnerHalo.position.set(0, 0.048, 0);
    this._balloonBurnerHalo.scale.set(0.088, 0.092, 1);
    this._balloonBurnerHalo.renderOrder = 6.5;
    this._balloonAttitude.add(this._balloonBurnerHalo);

    // --- 3. Suspended Woven Wicker Gondola (Pendulum Pivoted at Throat) ---
    this._balloonGondolaPivot = new THREE.Group();
    this._balloonGondolaPivot.position.set(0, 0.036, 0);
    this._balloonAttitude.add(this._balloonGondolaPivot);

    // 4 thin brass suspension cables angling from throat collar to gondola corners
    const corners = [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1]
    ];
    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < 4; i++) {
      const [sx, sz] = corners[i];
      tmpA.set(sx * 0.0115, 0.0, sz * 0.0115);
      tmpB.set(sx * 0.0145, -0.032, sz * 0.0135);
      const len = tmpA.distanceTo(tmpB);
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.00075, 0.00075, len, 5), matCable);
      cable.position.addVectors(tmpA, tmpB).multiplyScalar(0.5);
      tmpDir.subVectors(tmpB, tmpA).normalize();
      cable.quaternion.setFromUnitVectors(yAxis, tmpDir);
      this._balloonGondolaPivot.add(cable);
    }

    // Tapered Wicker Basket (local y relative to pivot: -0.031 top rim down to -0.053 bottom)
    const basketGeo = new THREE.CylinderGeometry(0.019, 0.0155, 0.022, 8);
    basketGeo.rotateY(Math.PI / 8); // align flat sides cleanly with X and Z
    const basketMesh = new THREE.Mesh(basketGeo, matWicker);
    basketMesh.position.y = -0.042;
    this._balloonGondolaPivot.add(basketMesh);

    // Padded dark-leather bolster rim + wicker horizontal accent bands
    const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(0.0185, 0.0022, 7, 16), matLeatherTrim);
    rimTorus.rotation.x = Math.PI * 0.5;
    rimTorus.position.y = -0.031;
    this._balloonGondolaPivot.add(rimTorus);

    const bandMid = new THREE.Mesh(new THREE.TorusGeometry(0.0172, 0.0011, 5, 16), matLeatherTrim);
    bandMid.rotation.x = Math.PI * 0.5;
    bandMid.position.y = -0.041;
    this._balloonGondolaPivot.add(bandMid);

    // Basket floor & subtle interior shadow recess
    const basketFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.0156, 0.0156, 0.003, 8), matLeatherTrim);
    basketFloor.rotateY(Math.PI / 8);
    basketFloor.position.y = -0.053;
    this._balloonGondolaPivot.add(basketFloor);

    // 4 Miniature Sandbags slung around the outside of the wicker basket
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.0038, 7, 6), matSandbag);
      bag.scale.set(0.85, 1.35, 0.85);
      bag.position.set(Math.cos(ang) * 0.0195, -0.0385, Math.sin(ang) * 0.0195);
      this._balloonGondolaPivot.add(bag);
    }

    // Miniature Brass Compass Pedestal on the forward (-Z) rim of the gondola
    const compassStand = new THREE.Mesh(new THREE.CylinderGeometry(0.0014, 0.0020, 0.006, 6), matBrass);
    compassStand.position.set(0, -0.0285, -0.017);
    this._balloonGondolaPivot.add(compassStand);
    const compassDial = new THREE.Mesh(new THREE.CylinderGeometry(0.0032, 0.0032, 0.0016, 10), matBrass);
    compassDial.position.set(0, -0.0252, -0.017);
    this._balloonGondolaPivot.add(compassDial);

    // Tiny golden basket corner lantern for night visibility
    this._balloonBasketLanternMat = new THREE.MeshBasicMaterial({ color: 0xffd275 });
    const basketLantern = new THREE.Mesh(new THREE.SphereGeometry(0.0024, 6, 5), this._balloonBasketLanternMat);
    basketLantern.position.set(0.017, -0.029, 0.013);
    this._balloonGondolaPivot.add(basketLantern);

    this._craftRoot.add(this._balloonGroup);
  }

  // ===========================================================================
  // Craft 3: Vintage Explorer Seaplane (Twin-Float Golden-Age Amphibian)
  // Built facing -Z (nose spinner at -Z, tail at +Z, starboard wing at +X, up +Y)
  // ===========================================================================

  _buildPlaneCraft() {
    this._planeGroup = new THREE.Group();
    this._planeGroup.name = 'Craft_Plane';

    this._planeAttitude = new THREE.Group();
    this._planeGroup.add(this._planeAttitude);

    const matIvory = new THREE.MeshStandardMaterial({
      color: 0xf2ead9,
      roughness: 0.34,
      metalness: 0.14
    });
    const matTeal = new THREE.MeshStandardMaterial({
      color: 0x2496a8,
      roughness: 0.32,
      metalness: 0.18
    });
    const matFloatBelly = new THREE.MeshStandardMaterial({
      color: 0x1d5566,
      roughness: 0.42,
      metalness: 0.20
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      roughness: 0.24,
      metalness: 0.84
    });
    const matStrut = new THREE.MeshStandardMaterial({
      color: 0x485b66,
      roughness: 0.38,
      metalness: 0.65
    });
    this._planeCanopyMat = new THREE.MeshStandardMaterial({
      color: 0x1c3f56,
      emissive: 0xffb357,
      emissiveIntensity: 0.08,
      roughness: 0.12,
      metalness: 0.42
    });
    const matDarkMetal = new THREE.MeshStandardMaterial({
      color: 0x272c33,
      roughness: 0.45,
      metalness: 0.70
    });

    // --- 1. Sleek Lofted Fuselage (Sunlit Cream-Ivory) ---
    // Stations from nose cowl back to vertical tailpost
    const fuseSpec = [
      // z,     rx,     ry,     yOff
      [-0.077, 0.0115, 0.0115, 0.019],
      [-0.068, 0.0152, 0.0155, 0.019],
      [-0.048, 0.0172, 0.0185, 0.020],
      [-0.020, 0.0178, 0.0200, 0.021],
      [0.012,  0.0156, 0.0176, 0.0215],
      [0.046,  0.0110, 0.0134, 0.0225],
      [0.078,  0.0056, 0.0086, 0.0245],
      [0.095,  0.0022, 0.0046, 0.0265]
    ];
    const fuseSides = 12;
    const fuseRings = fuseSpec.map(([z, rx, ry, yOff]) => {
      const ring = [];
      // Counter-clockwise starting from bottom (0, -ry) -> starboard (+rx, 0) -> top -> port
      for (let k = 0; k < fuseSides; k++) {
        const a = -Math.PI * 0.5 + (k / fuseSides) * TWO_PI;
        ring.push([Math.cos(a) * rx, yOff + Math.sin(a) * ry, z]);
      }
      return ring;
    });
    const fuselageMesh = new THREE.Mesh(
      buildLoftGeometry(fuseRings, { closeRing: true, capStart: true, capEnd: true }),
      matIvory
    );
    this._planeAttitude.add(fuselageMesh);

    // Crisp Ocean-Teal Racing Stripes along Port & Starboard Flanks
    for (const side of [-1, 1]) {
      const stripePts = fuseSpec.slice(1, 7).map(([z, rx, _ry, yOff]) =>
        new THREE.Vector3(side * (rx + 0.0005), yOff - 0.001, z)
      );
      const stripeCurve = new THREE.CatmullRomCurve3(stripePts);
      const stripeMesh = new THREE.Mesh(new THREE.TubeGeometry(stripeCurve, 16, 0.0024, 6, false), matTeal);
      stripeMesh.scale.set(0.45, 1.25, 1.0);
      this._planeAttitude.add(stripeMesh);
    }

    // Brushed Brass Radial Engine Cowl Ring & Intake Recess
    const cowlGeo = new THREE.CylinderGeometry(0.0138, 0.0158, 0.018, 16);
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlMesh = new THREE.Mesh(cowlGeo, matBrass);
    cowlMesh.position.set(0, 0.019, -0.076);
    this._planeAttitude.add(cowlMesh);

    const cowlLip = new THREE.Mesh(new THREE.TorusGeometry(0.0136, 0.0018, 8, 18), matBrass);
    cowlLip.position.set(0, 0.019, -0.0845);
    this._planeAttitude.add(cowlLip);

    const engineFace = new THREE.Mesh(new THREE.CircleGeometry(0.0122, 14), matDarkMetal);
    engineFace.rotation.y = Math.PI; // faces -Z forward
    engineFace.position.set(0, 0.019, -0.0842);
    this._planeAttitude.add(engineFace);

    // Panoramic Explorer Cockpit Greenhouse Canopy
    const canopyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.0155, 12, 8), this._planeCanopyMat);
    canopyMesh.scale.set(0.92, 0.68, 1.65);
    canopyMesh.position.set(0, 0.0325, -0.032);
    this._planeAttitude.add(canopyMesh);

    // Brass windscreen frame arch
    const canopyArch = new THREE.Mesh(new THREE.TorusGeometry(0.0138, 0.0010, 6, 14, Math.PI), matBrass);
    canopyArch.position.set(0, 0.031, -0.044);
    canopyArch.rotation.x = -0.35;
    this._planeAttitude.add(canopyArch);

    // --- 2. Swept High-Wing Monoplane with Subtle Dihedral & Wingtip Fairings ---
    const wingSections = [
      // x,      yCenter, zCenter, chord,  thickness
      [-0.120, 0.0435, -0.015, 0.024, 0.0044],
      [-0.084, 0.0412, -0.018, 0.033, 0.0062],
      [-0.034, 0.0378, -0.022, 0.041, 0.0078],
      [0.000,  0.0365, -0.023, 0.043, 0.0082],
      [0.034,  0.0378, -0.022, 0.041, 0.0078],
      [0.084,  0.0412, -0.018, 0.033, 0.0062],
      [0.120,  0.0435, -0.015, 0.024, 0.0044]
    ];
    const wingRings = wingSections.map(([x, y, z, ch, th]) => sampleAirfoilSection(x, y, z, ch, th));
    const mainWingMesh = new THREE.Mesh(
      buildLoftGeometry(wingRings, { closeRing: true, capStart: true, capEnd: true, flipWinding: true }),
      matIvory
    );
    this._planeAttitude.add(mainWingMesh);

    // Ocean-Teal Wingtip Fairing Caps + Wing Racing Stripes
    for (const side of [-1, 1]) {
      const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 10, 8), matTeal);
      tipCap.scale.set(1.05, 0.42, 2.05);
      tipCap.position.set(side * 0.1205, 0.0436, -0.015);
      this._planeAttitude.add(tipCap);

      // Subtle teal speed chevron stripe on upper wing surface
      const wingStripe = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.0014, 0.030), matTeal);
      wingStripe.position.set(side * 0.095, 0.0442, -0.017);
      wingStripe.rotation.z = side * 0.075;
      this._planeAttitude.add(wingStripe);
    }

    // High-Wing Diagonal Bracing Struts
    const addPlaneStrut = (p0, p1, radius = 0.0012, mat = matStrut) => {
      const a = new THREE.Vector3(...p0);
      const b = new THREE.Vector3(...p1);
      const len = a.distanceTo(b);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 6), mat);
      mesh.position.addVectors(a, b).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      this._planeAttitude.add(mesh);
    };
    addPlaneStrut([-0.015, 0.014, -0.024], [-0.062, 0.039, -0.020], 0.0012, matIvory);
    addPlaneStrut([0.015, 0.014, -0.024], [0.062, 0.039, -0.020], 0.0012, matIvory);

    // --- 3. Empennage: Vertical Tail Fin + Horizontal Stabilizer ---
    const hStabSections = [
      [-0.046, 0.0285, 0.083, 0.013, 0.0024],
      [-0.020, 0.0282, 0.080, 0.018, 0.0032],
      [0.000,  0.0280, 0.079, 0.020, 0.0035],
      [0.020,  0.0282, 0.080, 0.018, 0.0032],
      [0.046,  0.0285, 0.083, 0.013, 0.0024]
    ];
    const hStabRings = hStabSections.map(([x, y, z, ch, th]) => sampleAirfoilSection(x, y, z, ch, th));
    this._planeAttitude.add(
      new THREE.Mesh(
        buildLoftGeometry(hStabRings, { closeRing: true, capStart: true, capEnd: true, flipWinding: true }),
        matIvory
      )
    );

    // Swept Vertical Tail Fin (Cream-Ivory) + Teal Rudder Accent
    const finShape = new THREE.Shape();
    finShape.moveTo(0.064, 0.026);
    finShape.lineTo(0.088, 0.066);
    finShape.quadraticCurveTo(0.096, 0.069, 0.098, 0.060);
    finShape.lineTo(0.096, 0.026);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.0036,
      bevelEnabled: true,
      bevelThickness: 0.0008,
      bevelSize: 0.0008,
      bevelSegments: 2
    });
    // ExtrudeGeometry builds in XY plane, extruding along +Z; rotate so shape X -> +Z (aft) and depth -> X
    finGeo.translate(0, 0, -0.0018);
    finGeo.rotateY(-Math.PI * 0.5);
    const finMesh = new THREE.Mesh(finGeo, matIvory);
    this._planeAttitude.add(finMesh);

    const rudderAccent = new THREE.Mesh(new THREE.BoxGeometry(0.0054, 0.028, 0.011), matTeal);
    rudderAccent.position.set(0, 0.046, 0.091);
    rudderAccent.rotation.x = -0.14;
    this._planeAttitude.add(rudderAccent);

    // --- 4. Twin Amphibious Pontoons / Floats on Angled Struts ---
    const floatProfile = [
      // z,     rx,     yTop,   yBot
      [-0.072, 0.0020, -0.008, -0.012], // Pointed bow
      [-0.056, 0.0066, -0.007, -0.0185],
      [-0.026, 0.0080, -0.007, -0.0195],
      [0.002,  0.0078, -0.0075, -0.0195], // Mid-float planing step
      [0.005,  0.0074, -0.0078, -0.0172], // Stepped keel notch
      [0.032,  0.0054, -0.0085, -0.0155],
      [0.049,  0.0020, -0.0095, -0.0130]  // Tapered stern
    ];

    const buildFloatRings = (xOff, isBelly) =>
      floatProfile.map(([z, rx, yTop, yBot]) => {
        const yMid = lerp(yBot, yTop, 0.45);
        if (!isBelly) {
          return [
            [xOff + rx, yMid, z],
            [xOff + rx * 0.65, yTop, z],
            [xOff, yTop + 0.0014, z],
            [xOff - rx * 0.65, yTop, z],
            [xOff - rx, yMid, z]
          ];
        }
        return [
          [xOff, yBot, z],
          [xOff + rx, yMid, z],
          [xOff - rx, yMid, z]
        ];
      });

    for (const side of [-1, 1]) {
      const fx = side * 0.033;
      const upperFloat = new THREE.Mesh(
        buildLoftGeometry(buildFloatRings(fx, false), { closeRing: true, capStart: true, capEnd: true }),
        matIvory
      );
      const lowerFloat = new THREE.Mesh(
        buildLoftGeometry(buildFloatRings(fx, true), { closeRing: true, capStart: true, capEnd: true }),
        matFloatBelly
      );
      this._planeAttitude.add(upperFloat, lowerFloat);

      // Brass float nose bumper cap
      const floatCap = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 7, 6), matBrass);
      floatCap.position.set(fx, -0.010, -0.0725);
      this._planeAttitude.add(floatCap);

      // Angled N-struts from fuselage to pontoon
      addPlaneStrut([side * 0.011, 0.008, -0.044], [fx, -0.0075, -0.042], 0.0012, matStrut);
      addPlaneStrut([side * 0.011, 0.008, -0.004], [fx, -0.0075, -0.002], 0.0012, matStrut);
      addPlaneStrut([side * 0.011, 0.008, -0.044], [fx, -0.0075, -0.002], 0.0009, matBrass);
    }
    // Horizontal spreader crossbars linking the twin floats
    addPlaneStrut([-0.033, -0.0085, -0.040], [0.033, -0.0085, -0.040], 0.0011, matStrut);
    addPlaneStrut([-0.033, -0.0085, -0.004], [0.033, -0.0085, -0.004], 0.0011, matStrut);

    // --- 5. Spinning Radial Propeller Disk + Brass Spinner Nosecone ---
    this._planePropGroup = new THREE.Group();
    this._planePropGroup.position.set(0, 0.019, -0.087);
    this._planeAttitude.add(this._planePropGroup);

    const spinnerGeo = new THREE.ConeGeometry(0.0068, 0.014, 12);
    spinnerGeo.rotateX(-Math.PI * 0.5); // tip pointing -Z forward
    const spinnerMesh = new THREE.Mesh(spinnerGeo, matBrass);
    spinnerMesh.position.z = -0.0055;
    this._planePropGroup.add(spinnerMesh);

    // Sculpted 2-blade prop hub (visible cleanly at low speed / anchored)
    this._planeBladeMat = new THREE.MeshStandardMaterial({
      color: 0x2b313a,
      roughness: 0.35,
      metalness: 0.65,
      transparent: true,
      opacity: 0.85
    });
    const bladeGeo = new THREE.BoxGeometry(0.0042, 0.056, 0.0014);
    this._planeBlades = new THREE.Mesh(bladeGeo, this._planeBladeMat);
    this._planeBlades.position.z = -0.001;
    this._planePropGroup.add(this._planeBlades);

    // High-speed translucent spinning blur disk
    this._planePropDiskMat = new THREE.MeshBasicMaterial({
      map: this._propTex,
      color: 0xfff5e0,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._planePropDisk = new THREE.Mesh(new THREE.CircleGeometry(0.031, 24), this._planePropDiskMat);
    this._planePropDisk.position.z = -0.0015;
    this._planePropDisk.renderOrder = 6.2;
    this._planePropGroup.add(this._planePropDisk);

    // --- 6. Port (Red #ff4d4d) & Starboard (Emerald #34e89e) Wingtip Nav Lights + Landing Beam ---
    this._portNavBulbMat = new THREE.MeshBasicMaterial({ color: 0xff4d4d });
    const portBulb = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 7, 6), this._portNavBulbMat);
    portBulb.position.set(-0.123, 0.0442, -0.018);
    this._planeAttitude.add(portBulb);

    this._portNavSpriteMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xff4d4d,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._portNavSprite = new THREE.Sprite(this._portNavSpriteMat);
    this._portNavSprite.position.set(-0.1235, 0.0442, -0.018);
    this._portNavSprite.scale.set(0.036, 0.036, 1);
    this._portNavSprite.renderOrder = 6.5;
    this._planeAttitude.add(this._portNavSprite);

    this._stbdNavBulbMat = new THREE.MeshBasicMaterial({ color: 0x34e89e });
    const stbdBulb = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 7, 6), this._stbdNavBulbMat);
    stbdBulb.position.set(0.123, 0.0442, -0.018);
    this._planeAttitude.add(stbdBulb);

    this._stbdNavSpriteMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0x34e89e,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._stbdNavSprite = new THREE.Sprite(this._stbdNavSpriteMat);
    this._stbdNavSprite.position.set(0.1235, 0.0442, -0.018);
    this._stbdNavSprite.scale.set(0.036, 0.036, 1);
    this._stbdNavSprite.renderOrder = 6.5;
    this._planeAttitude.add(this._stbdNavSprite);

    // Subtle tail strobe sprite
    this._tailNavSpriteMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xfff0cc,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._tailNavSprite = new THREE.Sprite(this._tailNavSpriteMat);
    this._tailNavSprite.position.set(0, 0.067, 0.092);
    this._tailNavSprite.scale.set(0.026, 0.026, 1);
    this._tailNavSprite.renderOrder = 6.5;
    this._planeAttitude.add(this._tailNavSprite);

    // Soft Nose Landing Beam Cone + Glow Halo (shines warmly at dusk & night)
    const beamGeo = new THREE.CylinderGeometry(0.003, 0.028, 0.14, 12, 1, true);
    beamGeo.translate(0, -0.07, 0); // origin at apex, extends along -Y
    beamGeo.rotateX(-Math.PI * 0.5); // now extends forward along -Z!
    const bPos = beamGeo.attributes.position;
    const bCols = new Float32Array(bPos.count * 4);
    for (let i = 0; i < bPos.count; i++) {
      const z = bPos.getZ(i);
      const nearNose = clamp(1 - Math.abs(z) / 0.14, 0, 1);
      bCols[i * 4] = 1.0;
      bCols[i * 4 + 1] = 0.93;
      bCols[i * 4 + 2] = 0.76;
      bCols[i * 4 + 3] = nearNose * nearNose * 0.52;
    }
    beamGeo.setAttribute('color', new THREE.BufferAttribute(bCols, 4));
    this._planeLandingBeamMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._planeLandingBeam = new THREE.Mesh(beamGeo, this._planeLandingBeamMat);
    this._planeLandingBeam.position.set(0, 0.011, -0.076);
    this._planeLandingBeam.rotation.x = -0.14; // angled slightly down toward horizon
    this._planeLandingBeam.renderOrder = 6.4;
    this._planeAttitude.add(this._planeLandingBeam);

    this._planeNoseHaloMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xffe8b8,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._planeNoseHalo = new THREE.Sprite(this._planeNoseHaloMat);
    this._planeNoseHalo.position.set(0, 0.011, -0.080);
    this._planeNoseHalo.scale.set(0.032, 0.032, 1);
    this._planeNoseHalo.renderOrder = 6.5;
    this._planeAttitude.add(this._planeNoseHalo);

    this._craftRoot.add(this._planeGroup);
  }

  // ===========================================================================
  // Craft 4: Orbital Research Satellite / Probe (Gold Kapton MLI + Sapphire Arrays)
  // Built facing -Z (orbital forward -Z, aft +Z, starboard wing +X, zenith +Y, nadir -Y)
  // ===========================================================================

  _buildSatelliteCraft() {
    this._satGroup = new THREE.Group();
    this._satGroup.name = 'Craft_Satellite';

    // Inner attitude node for subtle reaction-wheel stabilization & micro-drift
    this._satAttitude = new THREE.Group();
    this._satGroup.add(this._satAttitude);

    // Museum-grade aerospace materials (calibrated to stay jewel-bright on both day & night hemispheres)
    this._satGoldFoilMat = new THREE.MeshStandardMaterial({
      color: 0xd8ab4c,
      emissive: 0x996d1e,
      emissiveIntensity: 0.16,
      roughness: 0.34,
      metalness: 0.72
    });
    const matObsidian = new THREE.MeshStandardMaterial({
      color: 0x161d28,
      emissive: 0x0a1322,
      emissiveIntensity: 0.12,
      roughness: 0.38,
      metalness: 0.56
    });
    const matObsidianDouble = new THREE.MeshStandardMaterial({
      color: 0x161d28,
      emissive: 0x0a1322,
      emissiveIntensity: 0.12,
      roughness: 0.38,
      metalness: 0.56,
      side: THREE.DoubleSide
    });
    const matTitanium = new THREE.MeshStandardMaterial({
      color: 0xa6b2c2,
      emissive: 0x1f2a38,
      emissiveIntensity: 0.10,
      roughness: 0.28,
      metalness: 0.80
    });
    this._satBrassDishMat = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      emissive: 0x8a6420,
      emissiveIntensity: 0.10,
      roughness: 0.24,
      metalness: 0.82,
      side: THREE.DoubleSide
    });
    const matBrassSolid = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      emissive: 0x7a5718,
      emissiveIntensity: 0.10,
      roughness: 0.26,
      metalness: 0.82
    });
    const matCeramic = new THREE.MeshStandardMaterial({
      color: 0xf1ece1,
      emissive: 0x453f34,
      emissiveIntensity: 0.10,
      roughness: 0.42,
      metalness: 0.12
    });
    this._satSolarMat = new THREE.MeshStandardMaterial({
      map: this._solarPanelTex,
      color: 0xffffff,
      emissive: 0x163b72,
      emissiveIntensity: 0.16,
      roughness: 0.24,
      metalness: 0.36
    });
    this._satNadirLensMat = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x38e8ff,
      emissiveIntensity: 1.15,
      roughness: 0.12,
      metalness: 0.25,
      side: THREE.DoubleSide
    });

    const addSatStrut = (parent, p0, p1, radius, mat) => {
      const a = new THREE.Vector3(...p0);
      const b = new THREE.Vector3(...p1);
      const len = a.distanceTo(b);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 6), mat);
      mesh.position.addVectors(a, b).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      parent.add(mesh);
      return mesh;
    };

    // --- 1. Octagonal Gold Kapton MLI Central Bus + Obsidian Radiators + Chamfered Collars ---
    const octBusGeo = new THREE.CylinderGeometry(0.0305, 0.0305, 0.044, 8);
    octBusGeo.rotateY(Math.PI / 8);
    const octBusMesh = new THREE.Mesh(octBusGeo, this._satGoldFoilMat);
    octBusMesh.position.y = 0.004;
    this._satAttitude.add(octBusMesh);

    // Upper & lower chamfered gold MLI foil shoulder frustums
    const upperShoulderGeo = new THREE.CylinderGeometry(0.0232, 0.0305, 0.0086, 8);
    upperShoulderGeo.rotateY(Math.PI / 8);
    const upperShoulder = new THREE.Mesh(upperShoulderGeo, this._satGoldFoilMat);
    upperShoulder.position.y = 0.0303;
    this._satAttitude.add(upperShoulder);

    const lowerShoulderGeo = new THREE.CylinderGeometry(0.0305, 0.0225, 0.0086, 8);
    lowerShoulderGeo.rotateY(Math.PI / 8);
    const lowerShoulder = new THREE.Mesh(lowerShoulderGeo, this._satGoldFoilMat);
    lowerShoulder.position.y = -0.0223;
    this._satAttitude.add(lowerShoulder);

    // Chamfered octagonal titanium-bronze collar rings (top, bottom & Kapton waist seam belt)
    const collarGeo = new THREE.TorusGeometry(0.0305, 0.0021, 6, 8);
    collarGeo.rotateX(Math.PI * 0.5);
    collarGeo.rotateY(Math.PI / 8);

    const upperCollar = new THREE.Mesh(collarGeo, matTitanium);
    upperCollar.position.y = 0.0262;
    this._satAttitude.add(upperCollar);

    const lowerCollar = new THREE.Mesh(collarGeo, matTitanium);
    lowerCollar.position.y = -0.0182;
    this._satAttitude.add(lowerCollar);

    const waistBeltGeo = new THREE.TorusGeometry(0.0310, 0.0013, 6, 8);
    waistBeltGeo.rotateX(Math.PI * 0.5);
    waistBeltGeo.rotateY(Math.PI / 8);
    const waistBelt = new THREE.Mesh(waistBeltGeo, matBrassSolid);
    waistBelt.position.y = 0.004;
    this._satAttitude.add(waistBelt);

    // Top dorsal instrumentation deck plate + brass trim collar
    const topDeckGeo = new THREE.CylinderGeometry(0.0218, 0.0230, 0.0032, 8);
    topDeckGeo.rotateY(Math.PI / 8);
    const topDeck = new THREE.Mesh(topDeckGeo, matObsidian);
    topDeck.position.y = 0.0354;
    this._satAttitude.add(topDeck);

    const topTrimGeo = new THREE.TorusGeometry(0.0222, 0.0012, 6, 8);
    topTrimGeo.rotateX(Math.PI * 0.5);
    topTrimGeo.rotateY(Math.PI / 8);
    const topTrim = new THREE.Mesh(topTrimGeo, matBrassSolid);
    topTrim.position.y = 0.0365;
    this._satAttitude.add(topTrim);

    // Dark obsidian carbon thermal radiator panels + brushed titanium louvers on fore/aft & diagonal faces
    const radPanelGeo = new THREE.BoxGeometry(0.0176, 0.030, 0.0024);
    const louverGeo = new THREE.BoxGeometry(0.0154, 0.0016, 0.0014);
    const busFlatDist = 0.0305 * Math.cos(Math.PI / 8); // ~0.02818
    const radAngles = [0, Math.PI, Math.PI * 0.25, -Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75];
    for (let i = 0; i < radAngles.length; i++) {
      const ang = radAngles[i];
      const radHolder = new THREE.Group();
      radHolder.rotation.y = ang;
      radHolder.position.y = 0.004;

      const isCardinal = i < 2;
      const plate = new THREE.Mesh(radPanelGeo, matObsidian);
      plate.scale.set(isCardinal ? 1.0 : 0.84, isCardinal ? 1.0 : 0.86, 1.0);
      plate.position.z = -(busFlatDist + 0.0008);
      radHolder.add(plate);

      // 3 crisp silver-titanium thermal radiator louver slats on fore & aft faces
      if (isCardinal) {
        for (let lv = -1; lv <= 1; lv++) {
          const slat = new THREE.Mesh(louverGeo, matTitanium);
          slat.position.set(0, lv * 0.0085, -(busFlatDist + 0.0021));
          radHolder.add(slat);
        }
      } else {
        // Miniature brass RCS thruster pod on diagonal chamfer corners
        const rcsPod = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0028, 0.0046, 6), matBrassSolid);
        rcsPod.rotation.x = Math.PI * 0.5;
        rcsPod.position.set(0, 0.0175, -(busFlatDist + 0.0024));
        radHolder.add(rcsPod);
      }

      this._satAttitude.add(radHolder);
    }

    // Forward-dorsal optical star-tracker baffle hood
    const starTracker = new THREE.Mesh(new THREE.CylinderGeometry(0.0048, 0.0036, 0.011, 8), matObsidian);
    starTracker.position.set(-0.0105, 0.0405, -0.0115);
    starTracker.rotation.x = -0.45;
    starTracker.rotation.z = 0.28;
    this._satAttitude.add(starTracker);

    const starTrackerRim = new THREE.Mesh(new THREE.TorusGeometry(0.0047, 0.0008, 6, 12), matBrassSolid);
    starTrackerRim.position.set(-0.0118, 0.0445, -0.0138);
    starTrackerRim.rotation.x = Math.PI * 0.5 - 0.45;
    starTrackerRim.rotation.y = 0.28;
    this._satAttitude.add(starTrackerRim);

    // Dorsal telemetry spire + pulsing warm amber-gold (#ffd269) beacon
    const telemMast = new THREE.Mesh(new THREE.CylinderGeometry(0.0010, 0.0018, 0.032, 6), matTitanium);
    telemMast.position.set(0.009, 0.052, -0.009);
    this._satAttitude.add(telemMast);

    const telemCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.0030, 0.0034, 0.004, 8), matBrassSolid);
    telemCollar.position.set(0.009, 0.039, -0.009);
    this._satAttitude.add(telemCollar);

    this._satAmberBulbMat = new THREE.MeshBasicMaterial({ color: 0xffd269 });
    const amberBulb = new THREE.Mesh(new THREE.SphereGeometry(0.0029, 8, 6), this._satAmberBulbMat);
    amberBulb.position.set(0.009, 0.0685, -0.009);
    this._satAttitude.add(amberBulb);

    this._satAmberSpriteMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xffd269,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._satAmberSprite = new THREE.Sprite(this._satAmberSpriteMat);
    this._satAmberSprite.position.set(0.009, 0.0685, -0.009);
    this._satAmberSprite.scale.set(0.038, 0.038, 1);
    this._satAmberSprite.renderOrder = 6.55;
    this._satAttitude.add(this._satAmberSprite);

    // --- 2. Twin Articulated Solar Wing Arrays (Port -X & Starboard +X, tracks sunDir!) ---
    this._satSolarPivot = new THREE.Group();
    this._satSolarPivot.position.set(0, 0.004, 0);
    this._satAttitude.add(this._satSolarPivot);

    const segW = 0.0365;
    const segGap = 0.0035;
    const segChord = 0.049;
    const segCentersX = [0.0745, 0.0745 + segW + segGap, 0.0745 + (segW + segGap) * 2]; // -> outer tip ~0.1727

    // Shared geometries across all 6 solar panel segments (disposed cleanly once via Set in dispose())
    const panelBackGeo = new THREE.BoxGeometry(segW, 0.0022, segChord);
    const panelRailGeo = new THREE.BoxGeometry(segW + 0.0012, 0.0030, 0.0022);
    const panelEndRailGeo = new THREE.BoxGeometry(0.0020, 0.0030, segChord + 0.002);
    const panelTopPvGeo = new THREE.PlaneGeometry(segW - 0.0022, segChord - 0.0032);
    panelTopPvGeo.rotateX(-Math.PI * 0.5);
    const panelBotPvGeo = new THREE.PlaneGeometry(segW - 0.0022, segChord - 0.0032);
    panelBotPvGeo.rotateX(Math.PI * 0.5);
    const hingeGeo = new THREE.CylinderGeometry(0.0015, 0.0015, 0.0042, 6);
    hingeGeo.rotateZ(Math.PI * 0.5);

    this._satCyanBulbMat = new THREE.MeshBasicMaterial({ color: 0x38e8ff });
    this._satPortBeaconMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.74,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._satStbdBeaconMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.74,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    for (const side of [-1, 1]) {
      // Solar Array Drive Assembly (SADA) rotary housing emerging from +/-X flat bus facet
      const sadaDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.0064, 0.0074, 0.011, 10), matTitanium);
      sadaDrum.rotation.z = Math.PI * 0.5;
      sadaDrum.position.set(side * 0.032, 0, 0);
      this._satSolarPivot.add(sadaDrum);

      const sadaRing = new THREE.Mesh(new THREE.TorusGeometry(0.0068, 0.0013, 6, 12), matBrassSolid);
      sadaRing.rotation.y = Math.PI * 0.5;
      sadaRing.position.set(side * 0.037, 0, 0);
      this._satSolarPivot.add(sadaRing);

      // Articulated titanium V-yoke deployment boom + central stiffening spar
      addSatStrut(this._satSolarPivot, [side * 0.036, 0, 0], [side * 0.0565, 0, 0.0155], 0.0013, matTitanium);
      addSatStrut(this._satSolarPivot, [side * 0.036, 0, 0], [side * 0.0565, 0, -0.0155], 0.0013, matTitanium);
      addSatStrut(this._satSolarPivot, [side * 0.036, 0, 0], [side * 0.0565, 0, 0], 0.0014, matBrassSolid);

      // 3 articulated sapphire photovoltaic wing segments per side
      for (let s = 0; s < segCentersX.length; s++) {
        const cx = side * segCentersX[s];

        const backing = new THREE.Mesh(panelBackGeo, matObsidian);
        backing.position.set(cx, 0, 0);
        this._satSolarPivot.add(backing);

        // Leading & trailing brushed titanium structural rails
        const leadRail = new THREE.Mesh(panelRailGeo, matTitanium);
        leadRail.position.set(cx, 0, -segChord * 0.5);
        this._satSolarPivot.add(leadRail);

        const trailRail = new THREE.Mesh(panelRailGeo, matTitanium);
        trailRail.position.set(cx, 0, segChord * 0.5);
        this._satSolarPivot.add(trailRail);

        // Outer golden-brass tip bezel bar on the outermost panel segment
        if (s === segCentersX.length - 1) {
          const tipBar = new THREE.Mesh(panelEndRailGeo, matBrassSolid);
          tipBar.position.set(cx + side * (segW * 0.5 + 0.0006), 0, 0);
          this._satSolarPivot.add(tipBar);
        }

        // Upper (+Y) and lower (-Y) sapphire photovoltaic cell wafers
        const topPv = new THREE.Mesh(panelTopPvGeo, this._satSolarMat);
        topPv.position.set(cx, 0.00125, 0);
        this._satSolarPivot.add(topPv);

        const botPv = new THREE.Mesh(panelBotPvGeo, this._satSolarMat);
        botPv.position.set(cx, -0.00125, 0);
        this._satSolarPivot.add(botPv);

        // Twin brass articulation hinge knuckles between segments
        if (s < segCentersX.length - 1) {
          const hx = side * (segCentersX[s] + segW * 0.5 + segGap * 0.5);
          const hingeFore = new THREE.Mesh(hingeGeo, matBrassSolid);
          hingeFore.position.set(hx, 0, -0.0155);
          this._satSolarPivot.add(hingeFore);

          const hingeAft = new THREE.Mesh(hingeGeo, matBrassSolid);
          hingeAft.position.set(hx, 0, 0.0155);
          this._satSolarPivot.add(hingeAft);
        }
      }

      // Wingtip glowing cyan (#38e8ff) telemetry beacon cap + bulb + radial glow sprite
      const tipX = side * (segCentersX[2] + segW * 0.5 + 0.0038);
      const tipMount = new THREE.Mesh(new THREE.CylinderGeometry(0.0020, 0.0026, 0.004, 6), matBrassSolid);
      tipMount.rotation.z = Math.PI * 0.5;
      tipMount.position.set(tipX - side * 0.0012, 0, 0);
      this._satSolarPivot.add(tipMount);

      const tipBulb = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 8, 6), this._satCyanBulbMat);
      tipBulb.position.set(tipX + side * 0.0014, 0, 0);
      this._satSolarPivot.add(tipBulb);

      const spriteMat = side < 0 ? this._satPortBeaconMat : this._satStbdBeaconMat;
      const tipSprite = new THREE.Sprite(spriteMat);
      tipSprite.position.set(tipX + side * 0.0018, 0, 0);
      tipSprite.scale.set(0.038, 0.038, 1);
      tipSprite.renderOrder = 6.55;
      this._satSolarPivot.add(tipSprite);
      if (side < 0) this._satPortBeaconSprite = tipSprite;
      else this._satStbdBeaconSprite = tipSprite;
    }

    // --- 3. Aft/Dorsal Brass High-Gain Parabolic Dish Assembly ---
    // Articulated aft-dorsal pedestal arm
    addSatStrut(this._satAttitude, [0, 0.032, 0.014], [0, 0.041, 0.031], 0.0020, matTitanium);
    const dishBaseJoint = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 8, 6), matBrassSolid);
    dishBaseJoint.position.set(0, 0.041, 0.031);
    this._satAttitude.add(dishBaseJoint);

    this._satDishGimbal = new THREE.Group();
    this._satDishGimbal.position.set(0, 0.041, 0.031);
    this._satDishGimbal.rotation.x = 0.46; // concave golden dish opens gracefully upward & aft
    this._satAttitude.add(this._satDishGimbal);

    // True parabolic reflector sculpted with LatheGeometry
    const dishRadius = 0.0285;
    const dishDepth = 0.0098;
    const dishPts = [];
    const dishSamples = 10;
    for (let i = 0; i <= dishSamples; i++) {
      const f = i / dishSamples;
      const r = 0.001 + f * (dishRadius - 0.001);
      const y = f * f * dishDepth;
      dishPts.push(new THREE.Vector2(r, y));
    }
    const dishMesh = new THREE.Mesh(new THREE.LatheGeometry(dishPts, 24), this._satBrassDishMat);
    this._satDishGimbal.add(dishMesh);

    // Rolled outer brass rim & rear structural gimbal hub
    const dishRim = new THREE.Mesh(new THREE.TorusGeometry(dishRadius, 0.0013, 6, 24), matBrassSolid);
    dishRim.rotation.x = Math.PI * 0.5;
    dishRim.position.y = dishDepth;
    this._satDishGimbal.add(dishRim);

    const dishBackHub = new THREE.Mesh(new THREE.CylinderGeometry(0.0086, 0.0056, 0.0052, 10), matObsidian);
    dishBackHub.position.y = -0.0022;
    this._satDishGimbal.add(dishBackHub);

    // 3 slender brass tripod feed struts converging to the focal receiver horn
    const feedY = 0.0205;
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * TWO_PI + Math.PI / 6;
      const rm = dishRadius * 0.74;
      const ym = 0.74 * 0.74 * dishDepth;
      addSatStrut(
        this._satDishGimbal,
        [Math.cos(ang) * rm, ym, Math.sin(ang) * rm],
        [0, feedY, 0],
        0.00075,
        matBrassSolid
      );
    }

    const feedHorn = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0038, 0.0055, 8), matCeramic);
    feedHorn.position.y = feedY;
    this._satDishGimbal.add(feedHorn);

    const feedCap = new THREE.Mesh(new THREE.SphereGeometry(0.0024, 8, 6), matBrassSolid);
    feedCap.position.y = feedY + 0.0030;
    this._satDishGimbal.add(feedCap);

    // --- 4. Ventral Nadir Optical / Radar Sensor Pod (Pointing Straight Down -Y Toward Earth) ---
    const nadirFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.0175, 0.0155, 0.0046, 12), matTitanium);
    nadirFlange.position.y = -0.0278;
    this._satAttitude.add(nadirFlange);

    const nadirBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0138, 0.0124, 0.0168, 12), matObsidian);
    nadirBarrel.position.y = -0.0365;
    this._satAttitude.add(nadirBarrel);

    const nadirRingUpper = new THREE.Mesh(new THREE.TorusGeometry(0.0136, 0.0014, 6, 16), matBrassSolid);
    nadirRingUpper.rotation.x = Math.PI * 0.5;
    nadirRingUpper.position.y = -0.0322;
    this._satAttitude.add(nadirRingUpper);

    const nadirRingLower = new THREE.Mesh(new THREE.TorusGeometry(0.0128, 0.0014, 6, 16), matBrassSolid);
    nadirRingLower.rotation.x = Math.PI * 0.5;
    nadirRingLower.position.y = -0.0435;
    this._satAttitude.add(nadirRingLower);

    // Open baffled sunshade cowl flaring gently toward nadir (-Y)
    const nadirBaffle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0124, 0.0148, 0.0056, 12, 1, true),
      matObsidianDouble
    );
    nadirBaffle.position.y = -0.0468;
    this._satAttitude.add(nadirBaffle);

    // Glowing cyan precision nadir optical/radar aperture facing straight down (-Y)
    const nadirLensGeo = new THREE.CircleGeometry(0.0112, 16);
    nadirLensGeo.rotateX(Math.PI * 0.5); // normal points straight along -Y
    const nadirLens = new THREE.Mesh(nadirLensGeo, this._satNadirLensMat);
    nadirLens.position.y = -0.0452;
    this._satAttitude.add(nadirLens);

    // Compact flanking ventral synthetic-aperture radar (SAR) blade panel
    const sarBlade = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.0024, 0.014), matObsidian);
    sarBlade.position.set(0, -0.0325, -0.0195);
    sarBlade.rotation.x = 0.42;
    this._satAttitude.add(sarBlade);

    const sarTrim = new THREE.Mesh(new THREE.BoxGeometry(0.027, 0.0014, 0.0022), matBrassSolid);
    sarTrim.position.set(0, -0.0352, -0.0258);
    this._satAttitude.add(sarTrim);

    // Subtle pulsing cyan nadir telemetry sprite right at optical aperture
    this._satNadirBeaconMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._satNadirBeaconSprite = new THREE.Sprite(this._satNadirBeaconMat);
    this._satNadirBeaconSprite.position.set(0, -0.0485, 0);
    this._satNadirBeaconSprite.scale.set(0.042, 0.042, 1);
    this._satNadirBeaconSprite.renderOrder = 6.52;
    this._satAttitude.add(this._satNadirBeaconSprite);

    // --- 5. Whisper-Subtle Translucent Cyan-Gold Nadir Scanning Cone ---
    // Child of _satGroup (strictly aligned along radial -Y toward Earth, zero attitude wobble!)
    const scanConeGeo = new THREE.ConeGeometry(1.0, 1.0, 32, 6, true);
    scanConeGeo.translate(0, -0.5, 0); // apex cleanly at y = 0, open skirt flares down to y = -1
    const scPos = scanConeGeo.attributes.position;
    const scCols = new Float32Array(scPos.count * 4);
    for (let i = 0; i < scPos.count; i++) {
      const y = scPos.getY(i);
      const frac = clamp(-y, 0, 1); // 0 = nadir lens apex, 1 = bottom rim toward Earth
      const topSoft = 0.42 + 0.58 * smoothstep(0.0, 0.14, frac);
      const botFade = Math.pow(1 - frac, 1.35);
      // Smooth cyan (#38e8ff) near nadir lens blending gently toward warm cyan-gold (#ffd269) below
      const goldMix = smoothstep(0.28, 1.0, frac) * 0.62;
      scCols[i * 4] = lerp(0.22, 1.00, goldMix);
      scCols[i * 4 + 1] = lerp(0.91, 0.82, goldMix);
      scCols[i * 4 + 2] = lerp(1.00, 0.41, goldMix);
      scCols[i * 4 + 3] = topSoft * botFade;
    }
    scanConeGeo.setAttribute('color', new THREE.BufferAttribute(scCols, 4));
    this._satScanConeMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._satScanCone = new THREE.Mesh(scanConeGeo, this._satScanConeMat);
    this._satScanCone.position.set(0, -0.0455, 0);
    this._satScanCone.renderOrder = 6.28;
    this._satGroup.add(this._satScanCone);

    this._craftRoot.add(this._satGroup);
  }

  // ===========================================================================
  // Pre-Allocated GPU V-Wake Foam Ribbon (Ship — MAX_WAKE_SAMPLES = 72)
  // 3 unified strips in 1 draw call: Port V-arm, Starboard V-arm, Center Stern Wash
  // ===========================================================================

  _buildWakeTrail() {
    this._wakeCount = 0;
    this._wakeSampleTimer = 0;
    this._wakePos = new Float32Array(MAX_WAKE_SAMPLES * 3);
    this._wakeRight = new Float32Array(MAX_WAKE_SAMPLES * 3);
    this._wakeAge = new Float32Array(MAX_WAKE_SAMPLES);
    this._wakeSpeed = new Float32Array(MAX_WAKE_SAMPLES);
    this._wakeScale = new Float32Array(MAX_WAKE_SAMPLES);

    // 3 strips (port arm, starboard arm, subtle center wash) x MAX_WAKE_SAMPLES x 2 verts
    const stripCount = 3;
    const vertsPerStrip = MAX_WAKE_SAMPLES * 2;
    const totalVerts = stripCount * vertsPerStrip;
    const indicesPerStrip = (MAX_WAKE_SAMPLES - 1) * 6;
    const totalIndices = stripCount * indicesPerStrip;

    this._wakeVerts = new Float32Array(totalVerts * 3);
    this._wakeColors = new Float32Array(totalVerts * 4); // RGBA vertex colors!
    const indices = new Uint16Array(totalIndices);

    let idxPtr = 0;
    for (let st = 0; st < stripCount; st++) {
      const baseV = st * vertsPerStrip;
      for (let i = 0; i < MAX_WAKE_SAMPLES - 1; i++) {
        const a = baseV + i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices[idxPtr++] = a;
        indices[idxPtr++] = b;
        indices[idxPtr++] = c;
        indices[idxPtr++] = b;
        indices[idxPtr++] = d;
        indices[idxPtr++] = c;
      }
    }

    this._wakeGeo = new THREE.BufferGeometry();
    this._wakePosAttr = new THREE.BufferAttribute(this._wakeVerts, 3);
    this._wakePosAttr.setUsage(THREE.DynamicDrawUsage);
    this._wakeColAttr = new THREE.BufferAttribute(this._wakeColors, 4);
    this._wakeColAttr.setUsage(THREE.DynamicDrawUsage);
    this._wakeGeo.setAttribute('position', this._wakePosAttr);
    this._wakeGeo.setAttribute('color', this._wakeColAttr);
    this._wakeGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    this._wakeGeo.setDrawRange(0, 0);

    this._wakeMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide
    });
    this._wakeMesh = new THREE.Mesh(this._wakeGeo, this._wakeMat);
    this._wakeMesh.frustumCulled = false;
    this._wakeMesh.renderOrder = 3.2;
    this._fleetRoot.add(this._wakeMesh);
  }

  // ===========================================================================
  // Pre-Allocated Translucent Wind-Stream Ribbons (Balloon — 10 animated streaks)
  // ===========================================================================

  _buildWindRibbons() {
    const vertsPerRibbon = (WIND_RIBBON_SEGS + 1) * 2;
    const totalVerts = WIND_RIBBON_COUNT * vertsPerRibbon;
    const indicesPerRibbon = WIND_RIBBON_SEGS * 6;
    const totalIndices = WIND_RIBBON_COUNT * indicesPerRibbon;

    this._windVerts = new Float32Array(totalVerts * 3);
    this._windColors = new Float32Array(totalVerts * 4);
    const indices = new Uint16Array(totalIndices);

    let ptr = 0;
    for (let r = 0; r < WIND_RIBBON_COUNT; r++) {
      const baseV = r * vertsPerRibbon;
      for (let s = 0; s < WIND_RIBBON_SEGS; s++) {
        const a = baseV + s * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices[ptr++] = a;
        indices[ptr++] = b;
        indices[ptr++] = c;
        indices[ptr++] = b;
        indices[ptr++] = d;
        indices[ptr++] = c;
      }
    }

    // Deterministic organic distribution around the Montgolfier envelope
    this._windMeta = [];
    for (let r = 0; r < WIND_RIBBON_COUNT; r++) {
      const frac = r / WIND_RIBBON_COUNT;
      const sideSign = r % 2 === 0 ? 1 : -1;
      const latDist = (0.085 + ((r * 37) % 10) * 0.017) * sideSign;
      const altOff = -0.02 + ((r * 53) % 10) * 0.020;
      const len = 0.21 + ((r * 29) % 7) * 0.022;
      const speedMul = 0.78 + ((r * 19) % 7) * 0.075;
      const waveAmp = 0.011 + ((r * 13) % 5) * 0.003;
      const waveFreq = 1.6 + ((r * 11) % 4) * 0.35;
      this._windMeta.push({
        phase: frac,
        latDist,
        altOff,
        len,
        speedMul,
        waveAmp,
        waveFreq,
        seed: r * 1.93
      });
    }

    this._windGeo = new THREE.BufferGeometry();
    this._windPosAttr = new THREE.BufferAttribute(this._windVerts, 3);
    this._windPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._windColAttr = new THREE.BufferAttribute(this._windColors, 4);
    this._windColAttr.setUsage(THREE.DynamicDrawUsage);
    this._windGeo.setAttribute('position', this._windPosAttr);
    this._windGeo.setAttribute('color', this._windColAttr);
    this._windGeo.setIndex(new THREE.BufferAttribute(indices, 1));

    this._windMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide
    });
    this._windMesh = new THREE.Mesh(this._windGeo, this._windMat);
    this._windMesh.frustumCulled = false;
    this._windMesh.visible = false;
    this._windMesh.renderOrder = 6.2;
    this._fleetRoot.add(this._windMesh);
  }

  // ===========================================================================
  // Pre-Allocated Twin Wingtip Contrail Ribbons (Seaplane — 80 samples/wingtip)
  // ===========================================================================

  _buildContrailTrails() {
    this._contrailCount = 0;
    this._contrailTimer = 0;

    // 2 ribbons (0 = Port wingtip, 1 = Starboard wingtip)
    this._ctPosL = new Float32Array(MAX_CONTRAIL_SAMPLES * 3);
    this._ctPosR = new Float32Array(MAX_CONTRAIL_SAMPLES * 3);
    this._ctSide = new Float32Array(MAX_CONTRAIL_SAMPLES * 3);
    this._ctAge = new Float32Array(MAX_CONTRAIL_SAMPLES);
    this._ctSpeed = new Float32Array(MAX_CONTRAIL_SAMPLES);
    this._ctScale = new Float32Array(MAX_CONTRAIL_SAMPLES);

    const vertsPerRibbon = MAX_CONTRAIL_SAMPLES * 2;
    const totalVerts = 2 * vertsPerRibbon;
    const indicesPerRibbon = (MAX_CONTRAIL_SAMPLES - 1) * 6;
    const totalIndices = 2 * indicesPerRibbon;

    this._ctVerts = new Float32Array(totalVerts * 3);
    this._ctColors = new Float32Array(totalVerts * 4);
    const indices = new Uint16Array(totalIndices);

    let ptr = 0;
    for (let r = 0; r < 2; r++) {
      const baseV = r * vertsPerRibbon;
      for (let i = 0; i < MAX_CONTRAIL_SAMPLES - 1; i++) {
        const a = baseV + i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices[ptr++] = a;
        indices[ptr++] = b;
        indices[ptr++] = c;
        indices[ptr++] = b;
        indices[ptr++] = d;
        indices[ptr++] = c;
      }
    }

    this._ctGeo = new THREE.BufferGeometry();
    this._ctPosAttr = new THREE.BufferAttribute(this._ctVerts, 3);
    this._ctPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._ctColAttr = new THREE.BufferAttribute(this._ctColors, 4);
    this._ctColAttr.setUsage(THREE.DynamicDrawUsage);
    this._ctGeo.setAttribute('position', this._ctPosAttr);
    this._ctGeo.setAttribute('color', this._ctColAttr);
    this._ctGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    this._ctGeo.setDrawRange(0, 0);

    this._ctMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide
    });
    this._ctMesh = new THREE.Mesh(this._ctGeo, this._ctMat);
    this._ctMesh.frustumCulled = false;
    this._ctMesh.visible = false;
    this._ctMesh.renderOrder = 6.3;
    this._fleetRoot.add(this._ctMesh);
  }

  // ===========================================================================
  // Pre-Allocated Luminous Cyan-Gold Orbital Ground-Track Ribbon (Satellite)
  // Soft 3-vertex-wide anti-aliased ribbon (leftEdge, centerSpine, rightEdge)
  // ===========================================================================

  _buildOrbitTrail() {
    this._orbCount = 0;
    this._orbTimer = 0;

    this._orbPos = new Float32Array(MAX_ORBIT_TRAIL_SAMPLES * 3);
    this._orbSide = new Float32Array(MAX_ORBIT_TRAIL_SAMPLES * 3);
    this._orbAge = new Float32Array(MAX_ORBIT_TRAIL_SAMPLES);
    this._orbScale = new Float32Array(MAX_ORBIT_TRAIL_SAMPLES);

    const vertsPerSample = 3; // 0 = left outer (alpha 0), 1 = luminous spine, 2 = right outer (alpha 0)
    const totalVerts = MAX_ORBIT_TRAIL_SAMPLES * vertsPerSample;
    const totalIndices = (MAX_ORBIT_TRAIL_SAMPLES - 1) * 12;

    this._orbVerts = new Float32Array(totalVerts * 3);
    this._orbColors = new Float32Array(totalVerts * 4);
    const indices = new Uint16Array(totalIndices);

    let ptr = 0;
    for (let i = 0; i < MAX_ORBIT_TRAIL_SAMPLES - 1; i++) {
      const a = i * 3;
      const b = a + 1;
      const c = a + 2;
      const d = (i + 1) * 3;
      const e = d + 1;
      const f = d + 2;
      // Left feather strip (a-b-d-e)
      indices[ptr++] = a;
      indices[ptr++] = b;
      indices[ptr++] = d;
      indices[ptr++] = b;
      indices[ptr++] = e;
      indices[ptr++] = d;
      // Right feather strip (b-c-e-f)
      indices[ptr++] = b;
      indices[ptr++] = c;
      indices[ptr++] = e;
      indices[ptr++] = c;
      indices[ptr++] = f;
      indices[ptr++] = e;
    }

    this._orbGeo = new THREE.BufferGeometry();
    this._orbPosAttr = new THREE.BufferAttribute(this._orbVerts, 3);
    this._orbPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._orbColAttr = new THREE.BufferAttribute(this._orbColors, 4);
    this._orbColAttr.setUsage(THREE.DynamicDrawUsage);
    this._orbGeo.setAttribute('position', this._orbPosAttr);
    this._orbGeo.setAttribute('color', this._orbColAttr);
    this._orbGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    this._orbGeo.setDrawRange(0, 0);

    this._orbMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide
    });
    this._orbMesh = new THREE.Mesh(this._orbGeo, this._orbMat);
    this._orbMesh.frustumCulled = false;
    this._orbMesh.visible = false;
    this._orbMesh.renderOrder = 6.26;
    this._fleetRoot.add(this._orbMesh);
  }

  // ===========================================================================
  // Pre-Allocated Orbital Surface Scan Ring (Anchored at GLOBE_RADIUS + 0.025)
  // ===========================================================================

  _buildSatScanSurface() {
    this._satScanSurfaceGroup = new THREE.Group();
    this._satScanSurfaceGroup.name = 'SatelliteSurfaceScanRing';
    this._satScanSurfaceGroup.visible = false;

    // Primary crisp cyan orbital scan perimeter ring lying flat on local XZ tangent plane (+Y = upVec3)
    const primaryGeo = new THREE.RingGeometry(0.056, 0.066, 48);
    primaryGeo.rotateX(-Math.PI * 0.5);
    this._satScanPrimaryMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._satScanPrimaryRing = new THREE.Mesh(primaryGeo, this._satScanPrimaryMat);
    this._satScanPrimaryRing.renderOrder = 6.32;
    this._satScanSurfaceGroup.add(this._satScanPrimaryRing);

    // Subtle inner golden-amber calibration ring
    const innerGeo = new THREE.RingGeometry(0.022, 0.027, 36);
    innerGeo.rotateX(-Math.PI * 0.5);
    this._satScanInnerMat = new THREE.MeshBasicMaterial({
      color: 0xffd269,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._satScanInnerRing = new THREE.Mesh(innerGeo, this._satScanInnerMat);
    this._satScanInnerRing.renderOrder = 6.33;
    this._satScanSurfaceGroup.add(this._satScanInnerRing);

    // Gently expanding concentric telemetry pulse ring
    const waveGeo = new THREE.RingGeometry(0.060, 0.069, 48);
    waveGeo.rotateX(-Math.PI * 0.5);
    this._satScanWaveMat = new THREE.MeshBasicMaterial({
      color: 0x5ce1e6,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._satScanWaveRing = new THREE.Mesh(waveGeo, this._satScanWaveMat);
    this._satScanWaveRing.renderOrder = 6.31;
    this._satScanSurfaceGroup.add(this._satScanWaveRing);

    // 4 crisp golden orbital reticle ticks aligned to heading (-Z/+Z) and cross-track (-X/+X)
    this._satScanTickMat = new THREE.MeshBasicMaterial({
      color: 0xffd269,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const tickGeo = new THREE.PlaneGeometry(0.0055, 0.020);
    tickGeo.rotateX(-Math.PI * 0.5);
    const tickDist = 0.079;
    const tickConfigs = [
      [0, -tickDist, 0],
      [0, tickDist, 0],
      [tickDist, 0, Math.PI * 0.5],
      [-tickDist, 0, Math.PI * 0.5]
    ];
    for (let i = 0; i < tickConfigs.length; i++) {
      const [tx, tz, rotY] = tickConfigs[i];
      const tick = new THREE.Mesh(tickGeo, this._satScanTickMat);
      tick.position.set(tx, 0.0005, tz);
      tick.rotation.y = rotY;
      tick.renderOrder = 6.33;
      this._satScanSurfaceGroup.add(tick);
    }

    // Pinpoint nadir lock center dot + soft radial telemetry glow
    const centerDotGeo = new THREE.CircleGeometry(0.0075, 16);
    centerDotGeo.rotateX(-Math.PI * 0.5);
    this._satScanDotMat = new THREE.MeshBasicMaterial({
      color: 0x7ef3ff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._satScanDot = new THREE.Mesh(centerDotGeo, this._satScanDotMat);
    this._satScanDot.position.y = 0.001;
    this._satScanDot.renderOrder = 6.34;
    this._satScanSurfaceGroup.add(this._satScanDot);

    this._satScanFlareMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._satScanFlare = new THREE.Sprite(this._satScanFlareMat);
    this._satScanFlare.position.y = 0.005;
    this._satScanFlare.scale.set(0.078, 0.078, 1);
    this._satScanFlare.renderOrder = 6.35;
    this._satScanSurfaceGroup.add(this._satScanFlare);

    this._fleetRoot.add(this._satScanSurfaceGroup);
  }

  // ===========================================================================
  // Pre-Allocated Click-to-Steer Golden Waypoint Beacon
  // ===========================================================================

  _buildWaypointBeacon() {
    this._waypointGroup = new THREE.Group();
    this._waypointGroup.name = 'VoyageWaypointBeacon';
    this._waypointGroup.visible = false;

    // Inner glowing brass-gold compass ring lying flat on local XZ tangent plane (+Y = up)
    const innerGeo = new THREE.RingGeometry(0.044, 0.058, 40);
    innerGeo.rotateX(-Math.PI * 0.5);
    this._wpInnerMat = new THREE.MeshBasicMaterial({
      color: 0xf5c869,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._wpInnerRing = new THREE.Mesh(innerGeo, this._wpInnerMat);
    this._wpInnerRing.renderOrder = 6.35;
    this._waypointGroup.add(this._wpInnerRing);

    // Two staggered expanding concentric brass-gold pulse rings
    const pulseGeo = new THREE.RingGeometry(0.058, 0.072, 48);
    pulseGeo.rotateX(-Math.PI * 0.5);
    this._wpPulseMatA = new THREE.MeshBasicMaterial({
      color: 0xe5b869,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._wpPulseRingA = new THREE.Mesh(pulseGeo, this._wpPulseMatA);
    this._wpPulseRingA.renderOrder = 6.34;
    this._waypointGroup.add(this._wpPulseRingA);

    this._wpPulseMatB = new THREE.MeshBasicMaterial({
      color: 0xf5cf7a,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._wpPulseRingB = new THREE.Mesh(pulseGeo, this._wpPulseMatB);
    this._wpPulseRingB.renderOrder = 6.33;
    this._waypointGroup.add(this._wpPulseRingB);

    // Center brass compass medallion dot
    const dotGeo = new THREE.CircleGeometry(0.016, 20);
    dotGeo.rotateX(-Math.PI * 0.5);
    this._wpDotMat = new THREE.MeshBasicMaterial({
      color: 0xffe6a3,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._wpDot = new THREE.Mesh(dotGeo, this._wpDotMat);
    this._wpDot.position.y = 0.002;
    this._wpDot.renderOrder = 6.4;
    this._waypointGroup.add(this._wpDot);

    // Thin vertical golden light thread rising gracefully along local +Y
    const beamH = 0.64;
    const threadGeo = new THREE.CylinderGeometry(0.0022, 0.0068, beamH, 8, 1, true);
    threadGeo.translate(0, beamH * 0.5, 0);
    const tPos = threadGeo.attributes.position;
    const tCols = new Float32Array(tPos.count * 4);
    for (let i = 0; i < tPos.count; i++) {
      const hFrac = clamp(tPos.getY(i) / beamH, 0, 1);
      const fade = Math.pow(1 - hFrac, 1.75);
      tCols[i * 4] = 1.0;
      tCols[i * 4 + 1] = 0.84;
      tCols[i * 4 + 2] = 0.45;
      tCols[i * 4 + 3] = fade * 0.78;
    }
    threadGeo.setAttribute('color', new THREE.BufferAttribute(tCols, 4));
    this._wpThreadMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._wpThread = new THREE.Mesh(threadGeo, this._wpThreadMat);
    this._wpThread.renderOrder = 6.42;
    this._waypointGroup.add(this._wpThread);

    // Soft surface contact star glow
    this._wpFlareMat = new THREE.SpriteMaterial({
      map: this._glowTex,
      color: 0xffd578,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this._wpFlare = new THREE.Sprite(this._wpFlareMat);
    this._wpFlare.position.y = 0.015;
    this._wpFlare.scale.set(0.11, 0.11, 1);
    this._wpFlare.renderOrder = 6.45;
    this._waypointGroup.add(this._wpFlare);

    this._fleetRoot.add(this._waypointGroup);
  }

  // ===========================================================================
  // Radius & State Helpers
  // ===========================================================================

  _resolveCraftRadius(state, craftId, craftScale) {
    let r;
    if (Number.isFinite(state?.worldRadius) && state.worldRadius >= GLOBE_RADIUS * 0.9) {
      r = state.worldRadius;
    } else if (Number.isFinite(state?.radius) && state.radius >= GLOBE_RADIUS * 0.9) {
      r = state.radius;
    } else if (Number.isFinite(state?.altRadius) && state.altRadius >= GLOBE_RADIUS * 0.9) {
      r = state.altRadius;
    } else if (Number.isFinite(state?.altitude)) {
      if (state.altitude >= GLOBE_RADIUS * 0.9 && state.altitude <= GLOBE_RADIUS + 6.0) {
        r = state.altitude;
      } else if (state.altitude >= 0 && state.altitude <= 6.0) {
        r = GLOBE_RADIUS + state.altitude;
      }
    }
    if (!Number.isFinite(r)) {
      if (craftId === 'ship') r = GLOBE_RADIUS + 0.025;
      else if (craftId === 'balloon') r = GLOBE_RADIUS + 0.22;
      else if (craftId === 'satellite') r = GLOBE_RADIUS + 1.25;
      else r = GLOBE_RADIUS + 0.30;
    }
    // Scale-safe floor clearance so no hull, gondola, pontoon, or nadir sensor pod ever clips Earth (R = 10.0)
    // even at Orbital Chart zoom, while preserving buttery-smooth surface lift-off & water landing!
    if (craftId === 'ship') {
      const minShipR = GLOBE_RADIUS + 0.022 + Math.max(0, craftScale - 1.0) * 0.008;
      return Math.max(r, minShipR);
    }
    if (craftId === 'balloon') {
      const minBalloonR = GLOBE_RADIUS + 0.006 + craftScale * 0.020;
      return Math.max(r, minBalloonR);
    }
    if (craftId === 'satellite') {
      const minSatR = GLOBE_RADIUS + 0.045 + craftScale * 0.056;
      return Math.max(r, minSatR);
    }
    const minPlaneR = GLOBE_RADIUS + 0.006 + craftScale * 0.021;
    return Math.max(r, minPlaneR);
  }

  // ===========================================================================
  // Per-Frame Update (Strict Zero-Allocation Hot Loop)
  // ===========================================================================

  /**
   * @param {object} state
   * @param {number} dt - frame delta seconds
   * @param {number} elapsedSec - cumulative elapsed seconds
   * @param {THREE.Vector3} [sunDir] - normalized direction toward the sun
   * @param {number} [camDist=11.5] - camera distance from globe center
   * @param {number} [daylightBoost=1] - 1 = Museum Daylight, 0 = Real-Time / Night
   */
  update(state, dt, elapsedSec, sunDir, camDist = 11.5, daylightBoost = 1) {
    if (this._disposed || !state) return;

    const safeDt = clamp(Number.isFinite(dt) && dt > 0 ? dt : 0.016, 0.0005, 0.1);
    const t = Number.isFinite(elapsedSec) ? elapsedSec : 0;
    const dist = Number.isFinite(camDist) ? camDist : 11.5;
    const dayBoost = clamp(Number.isFinite(daylightBoost) ? daylightBoost : 1, 0, 1);

    // 1. Detect craft change & advance smooth 280ms pop/cross-fade transition
    const desiredCraft = normalizeCraftId(state.craft);
    if (desiredCraft !== this._activeCraft) {
      this._prevCraft = this._activeCraft;
      this._activeCraft = desiredCraft;
      this._transitionT = 0;

      // Clear newly activated craft's trail buffer immediately so there is never a stale line
      if (desiredCraft === 'ship') this._resetWakeBuffer();
      else if (desiredCraft === 'plane') this._resetContrailBuffer();
      else if (desiredCraft === 'satellite') this._resetOrbitTrailBuffer();
    }

    if (this._transitionT < 1) {
      this._transitionT = Math.min(1, this._transitionT + safeDt / TRANSITION_DURATION_SEC);
      if (this._transitionT >= 1 && this._prevCraft) {
        this._craftGroups[this._prevCraft].visible = false;
        this._prevCraft = null;
      }
    }

    // 2. Compute graceful camera-distance scale (with dedicated orbital visibility curve for satellite)
    const distScale = clamp(0.85 + (dist - 11.1) * 0.22, 0.85, 3.2);
    const satDistScale = clamp(0.92 + (dist - 11.1) * 0.205, 0.92, 4.95);
    const satOrbitalBoost = satDistScale / distScale;
    const craftScale = BASE_CRAFT_SCALE * distScale;
    const satEffectiveScale = BASE_CRAFT_SCALE * satDistScale;
    const scanRingScale = clamp(0.95 + (dist - 11.1) * 0.16, 0.95, 3.6);
    this._currentCraftScale = desiredCraft === 'satellite' ? satEffectiveScale : craftScale;

    // Smoothly blend craft visibility & scale-in / scale-out curves
    const shipScaleMul = this._computeCraftTransitionScale('ship');
    const balloonScaleMul = this._computeCraftTransitionScale('balloon');
    const planeScaleMul = this._computeCraftTransitionScale('plane');
    const satScaleMul = this._computeCraftTransitionScale('satellite');
    this._applyCraftGroupTransition(this._shipGroup, shipScaleMul);
    this._applyCraftGroupTransition(this._balloonGroup, balloonScaleMul);
    this._applyCraftGroupTransition(this._planeGroup, planeScaleMul);
    this._applyCraftGroupTransition(this._satGroup, satScaleMul * satOrbitalBoost);

    // 3. Exact spherical position & right-handed orthonormal craft basis (-Z forward, +X right, +Y up)
    const lat = Number.isFinite(state.lat) ? clamp(state.lat, -89.5, 89.5) : 36.0;
    const lon = Number.isFinite(state.lon) ? state.lon : -5.5;
    const headingDeg = Number.isFinite(state.headingDeg)
      ? state.headingDeg
      : Number.isFinite(state.heading)
        ? state.heading
        : 0;

    const craftRadius = this._resolveCraftRadius(
      state,
      desiredCraft,
      desiredCraft === 'satellite' ? satEffectiveScale : craftScale
    );

    if (
      desiredCraft === 'satellite' &&
      state.upVec3 &&
      Number.isFinite(state.upVec3.x) &&
      Number.isFinite(state.upVec3.y) &&
      Number.isFinite(state.upVec3.z)
    ) {
      this._vUp.set(state.upVec3.x, state.upVec3.y, state.upVec3.z);
      if (this._vUp.lengthSq() > 1e-6) {
        this._vUp.normalize();
      } else {
        latLonToVec3Into(lat, lon, 1, this._vUp).normalize();
      }
    } else {
      latLonToVec3Into(lat, lon, 1, this._vUp).normalize();
    }
    this._vEast.set(this._vUp.z, 0, -this._vUp.x);
    if (this._vEast.lengthSq() < 1e-8) {
      this._vEast.set(0, 0, -1);
    } else {
      this._vEast.normalize();
    }
    this._vNorth.crossVectors(this._vUp, this._vEast).normalize();

    let usedForwardVec = false;
    if (
      desiredCraft === 'satellite' &&
      state.forwardVec3 &&
      Number.isFinite(state.forwardVec3.x) &&
      Number.isFinite(state.forwardVec3.y) &&
      Number.isFinite(state.forwardVec3.z)
    ) {
      this._vFwd.set(state.forwardVec3.x, state.forwardVec3.y, state.forwardVec3.z);
      this._vFwd.addScaledVector(this._vUp, -this._vFwd.dot(this._vUp));
      if (this._vFwd.lengthSq() > 1e-8) {
        this._vFwd.normalize();
        usedForwardVec = true;
      }
    }
    if (!usedForwardVec) {
      const headRad = headingDeg * DEG2RAD;
      const cosH = Math.cos(headRad);
      const sinH = Math.sin(headRad);
      this._vFwd
        .copy(this._vNorth)
        .multiplyScalar(cosH)
        .addScaledVector(this._vEast, sinH)
        .normalize();
    }
    this._vRight.crossVectors(this._vFwd, this._vUp).normalize();
    this._vNegFwd.copy(this._vFwd).negate();

    // Right-handed rotation matrix: +X = right, +Y = up, +Z = -forward => -Z = forward, det = +1
    this._mBasis.makeBasis(this._vRight, this._vUp, this._vNegFwd);
    this._qBasis.setFromRotationMatrix(this._mBasis);

    this._vPrevCraftPos.copy(this._vCraftPos);
    this._vCraftPos.copy(this._vUp).multiplyScalar(craftRadius);

    // Guard against sudden teleports (e.g. jumping to a new Grand Voyage) so trails never stretch across Earth
    if (this._hasInitializedPose) {
      const jumpDistSq = this._vCraftPos.distanceToSquared(this._vPrevCraftPos);
      if (jumpDistSq > 0.42) {
        this._resetWakeBuffer();
        this._resetContrailBuffer();
      }
      if (jumpDistSq > 2.25) {
        this._resetOrbitTrailBuffer();
      }
    } else {
      this._vPrevCraftPos.copy(this._vCraftPos);
      this._hasInitializedPose = true;
    }

    this._craftRoot.position.copy(this._vCraftPos);
    this._craftRoot.quaternion.copy(this._qBasis);
    this._craftRoot.scale.setScalar(craftScale);

    // Estimate turn rate if physics state doesn't supply it directly
    let turnRateRad = 0;
    if (Number.isFinite(state.turnRateDegPerSec)) {
      turnRateRad = state.turnRateDegPerSec * DEG2RAD;
    } else if (Number.isFinite(state.turnRate)) {
      turnRateRad = state.turnRate;
    } else if (Number.isFinite(state.yawRate)) {
      turnRateRad = state.yawRate;
    } else if (this._hasPrevHeading) {
      const dHead = wrapAngleRad((headingDeg - this._prevHeadingDeg) * DEG2RAD);
      turnRateRad = clamp(dHead / safeDt, -3.0, 3.0);
    }
    this._prevHeadingDeg = headingDeg;
    this._hasPrevHeading = true;

    const speedNorm = Number.isFinite(state.speedNorm)
      ? clamp(state.speedNorm, 0, 1.8)
      : Number.isFinite(state.speedDegPerSec)
        ? clamp(Math.abs(state.speedDegPerSec) / 6.0, 0, 1.8)
        : 0.4;

    const windDirDeg = Number.isFinite(state.wind?.dirDeg)
      ? state.wind.dirDeg
      : Number.isFinite(state.wind?.toDeg)
        ? state.wind.toDeg
        : Number.isFinite(state.wind?.headingDeg)
          ? state.wind.headingDeg
          : 255;
    const windSpeedNorm = Number.isFinite(state.wind?.speedNorm)
      ? clamp(state.wind.speedNorm, 0.1, 1.5)
      : Number.isFinite(state.wind?.speedKt)
        ? clamp(state.wind.speedKt / 24, 0.15, 1.45)
        : Number.isFinite(state.wind?.speedKnots)
          ? clamp(state.wind.speedKnots / 24, 0.15, 1.45)
          : 0.65;

    // 4. Sync lighting rig to sunDir, local spherical zenith & day/twilight/night terminator
    if (sunDir && Number.isFinite(sunDir.x)) {
      this._vSun.copy(sunDir).normalize();
    } else {
      this._vSun.set(0.6, 0.5, 0.6).normalize();
    }
    const ndl = this._vUp.dot(this._vSun);
    const dayTerm = smoothstep(-0.16, 0.24, ndl);
    const sunLit = lerp(dayTerm, 1.0, dayBoost);
    const nightGlow = clamp(1.0 - sunLit, 0, 1);
    const twiDiff = (ndl - 0.02) / 0.15;
    const twilightGlow = Math.exp(-twiDiff * twiDiff) * (1.0 - dayBoost);

    this._updateLightingRig(sunLit, nightGlow, twilightGlow, dayBoost, ndl);

    // 5. Update active craft animations & attitudes
    if (this._shipGroup.visible) {
      this._updateShipAnimation(state, safeDt, t, headingDeg, speedNorm, turnRateRad, windDirDeg, windSpeedNorm, nightGlow, twilightGlow);
    }
    if (this._balloonGroup.visible) {
      this._updateBalloonAnimation(state, safeDt, t, speedNorm, turnRateRad, nightGlow, twilightGlow);
    }
    if (this._planeGroup.visible) {
      this._updatePlaneAnimation(state, safeDt, t, speedNorm, turnRateRad, nightGlow, twilightGlow);
    }
    if (this._satGroup.visible) {
      this._updateSatelliteAnimation(
        state,
        safeDt,
        t,
        turnRateRad,
        craftRadius,
        satEffectiveScale,
        satScaleMul,
        scanRingScale,
        sunLit,
        nightGlow,
        twilightGlow
      );
    }

    // Refresh craft world matrices once right now so stern & wingtip world positions are exact (zero 1-frame lag!)
    this._craftRoot.updateMatrixWorld(true);

    // 6. Smoothly fade trail cross-weights & update GPU ribbons + orbital surface scan ring
    const fadeRate = safeDt * 3.0;
    this._wakeFade = clamp(this._wakeFade + (desiredCraft === 'ship' ? fadeRate : -fadeRate), 0, 1);
    this._windFade = clamp(this._windFade + (desiredCraft === 'balloon' ? fadeRate : -fadeRate), 0, 1);
    this._contrailFade = clamp(this._contrailFade + (desiredCraft === 'plane' ? fadeRate : -fadeRate), 0, 1);
    this._orbitFade = clamp(this._orbitFade + (desiredCraft === 'satellite' ? fadeRate : -fadeRate), 0, 1);
    this._satScanFade = clamp(this._satScanFade + (desiredCraft === 'satellite' ? fadeRate : -fadeRate), 0, 1);

    this._updateWakeTrail(safeDt, desiredCraft === 'ship', speedNorm, craftScale, nightGlow, twilightGlow);
    this._updateWindRibbons(safeDt, t, windDirDeg, windSpeedNorm, craftRadius, craftScale, nightGlow, twilightGlow);
    this._updateContrailTrails(safeDt, desiredCraft === 'plane', speedNorm, craftScale, nightGlow, twilightGlow);
    this._updateOrbitTrail(safeDt, desiredCraft === 'satellite', speedNorm, satEffectiveScale, nightGlow, twilightGlow);
    this._updateSatScanSurface(t, scanRingScale, nightGlow);

    // 7. Update Click-to-Steer Golden Waypoint Beacon
    this._updateWaypointBeacon(state.autopilot, t, distScale);
  }

  _computeCraftTransitionScale(craftId) {
    if (craftId === this._activeCraft) {
      if (this._transitionT >= 1) return 1;
      return Math.max(0.001, easeOutBack(this._transitionT));
    }
    if (craftId === this._prevCraft && this._transitionT < 0.42) {
      const outFrac = 1 - this._transitionT / 0.42;
      return outFrac * outFrac;
    }
    return 0;
  }

  _applyCraftGroupTransition(group, scaleMul) {
    if (scaleMul > 0.001) {
      group.visible = true;
      group.scale.setScalar(scaleMul);
    } else {
      group.visible = false;
      group.scale.setScalar(0.001);
    }
  }

  _updateLightingRig(sunLit, nightGlow, twilightGlow, dayBoost, ndl) {
    // Sync key directional light to sunDir; in forced Museum Daylight mode when sun sits low
    // behind the craft's horizon, softly lift the key angle so the craft never silhouettes flat black.
    this._vLightDir.copy(this._vSun);
    if (dayBoost > 0.01 && ndl < 0.35) {
      const liftWeight = dayBoost * smoothstep(0.35, -0.35, ndl) * 0.72;
      this._vLightDir.addScaledVector(this._vUp, liftWeight).normalize();
    }
    this._dirLight.position.copy(this._vLightDir).multiplyScalar(38);

    // Key sun color shifts from crisp warm noon -> apricot golden hour -> silver-blue moonlight
    this._cScratch.copy(this._cSunNight).lerp(this._cSunDay, sunLit);
    if (twilightGlow > 0.01) {
      this._cScratch.lerp(this._cSunTwilight, twilightGlow * 0.78);
    }
    this._dirLight.color.copy(this._cScratch);
    this._dirLight.intensity = lerp(0.75, 2.45, sunLit) + twilightGlow * 0.45;

    // Align HemisphereLight sky axis strictly to local spherical zenith `up`
    this._hemiLight.position.copy(this._vUp).multiplyScalar(24);
    this._hemiLight.color.copy(this._cSkyNight).lerp(this._cSkyDay, sunLit);
    if (twilightGlow > 0.01) {
      this._hemiLight.color.lerp(this._cSkyTwilight, twilightGlow * 0.60);
    }
    this._hemiLight.groundColor.copy(this._cGndNight).lerp(this._cGndDay, sunLit);
    if (twilightGlow > 0.01) {
      this._hemiLight.groundColor.lerp(this._cGndTwilight, twilightGlow * 0.50);
    }
    this._hemiLight.intensity = lerp(0.58, 1.18, sunLit) + nightGlow * 0.14;

    // Subtle counter-key rim light for museum-grade sculptural silhouette readability
    this._vRimDir
      .copy(this._vLightDir)
      .negate()
      .addScaledVector(this._vUp, 0.85)
      .normalize();
    this._rimLight.position.copy(this._vRimDir).multiplyScalar(28);
    this._rimLight.intensity = lerp(0.42, 0.58, sunLit);
  }

  // ===========================================================================
  // Craft 1 Animation: Sails, Pennant Flutter, Wave Heave, Heel & Lantern
  // ===========================================================================

  _updateShipAnimation(state, dt, t, headingDeg, speedNorm, turnRateRad, windDirDeg, windSpeedNorm, nightGlow, twilightGlow) {
    // Apparent wind angle relative to heading: smooth yard bracing & leeward heel
    const relWindRad = wrapAngleRad((windDirDeg - headingDeg) * DEG2RAD);
    const crossWind = Math.sin(relWindRad); // +/-1 on beam reach, 0 downwind/upwind
    const targetYardYaw = clamp(crossWind * 0.52, -0.52, 0.52);
    const damp = 1 - Math.exp(-dt * 4.5);
    this._shipYardYaw = lerp(this._shipYardYaw, targetYardYaw, damp);

    this._shipMainYardGroup.rotation.y = this._shipYardYaw;
    this._shipForeYardGroup.rotation.y = this._shipYardYaw * 0.92;
    this._shipMizzenGroup.rotation.y = this._shipYardYaw * 0.45;

    // Sail billowing (breathing gently with live physics sailFill, speedNorm + local wind)
    const physSailFill = Number.isFinite(state.sailFill)
      ? clamp(state.sailFill, 0.15, 1.2)
      : clamp(0.32 + speedNorm * 0.58 + windSpeedNorm * 0.28, 0.35, 1.25);
    const windFill = clamp(0.42 + physSailFill * 0.72 + speedNorm * 0.22, 0.42, 1.38);
    const breathMain = windFill + Math.sin(t * 2.85) * 0.055;
    const breathFore = windFill + Math.sin(t * 3.15 + 0.8) * 0.055;
    this._shipMainSail.scale.z = breathMain;
    this._shipMainTopsail.scale.z = breathMain * 0.96;
    this._shipForeSail.scale.z = breathFore;
    this._shipForeTopsail.scale.z = breathFore * 0.95;
    this._shipJibMesh.scale.x = 0.72 + windFill * 0.42 + Math.sin(t * 3.6 + 1.4) * 0.06;

    // Subtle moonlit canvas warmth on the night hemisphere
    this._shipSailMat.emissiveIntensity = 0.04 + twilightGlow * 0.12 + nightGlow * 0.24;

    // Gentle ocean swell heave (pitch + roll) + realistic wind heel + turn lean
    const wavePitch = Math.sin(t * 1.95) * 0.026 + Math.sin(t * 3.25 + 0.9) * 0.011;
    const waveRoll = Math.cos(t * 1.48) * 0.028 + Math.sin(t * 2.6 + 0.4) * 0.009;
    const targetHeel = clamp(crossWind * windSpeedNorm * 0.095 + turnRateRad * 0.045, -0.16, 0.16);
    this._shipHeelRad = lerp(this._shipHeelRad, targetHeel, 1 - Math.exp(-dt * 3.5));

    const pitchInput = Number.isFinite(state.pitchAngleRad) ? state.pitchAngleRad : 0;
    this._shipAttitude.rotation.x = wavePitch + pitchInput;
    this._shipAttitude.rotation.z = -(waveRoll + this._shipHeelRad);
    this._shipAttitude.position.y = Math.sin(t * 2.1) * 0.0022;

    // Masthead swallowtail pennant weathervaning & continuous wave flutter (in-place vertex update!)
    this._shipPennantPivot.rotation.y = clamp(-relWindRad * 0.42, -0.85, 0.85);
    const posAttr = this._pennantGeo.attributes.position;
    const arr = posAttr.array;
    const baseZ = this._pennantBaseZ;
    const invLen = 1 / (this._pennantLen || 0.045);
    const flutterSpeed = 7.5 + windSpeedNorm * 6.0 + speedNorm * 4.0;
    const flutterAmp = 0.0028 + windSpeedNorm * 0.0022;
    for (let i = 0; i < posAttr.count; i++) {
      const z = baseZ[i];
      const u = clamp(z * invLen, 0, 1);
      const wave = Math.sin(t * flutterSpeed - u * 6.8) * flutterAmp * (u * u * 0.75 + u * 0.25);
      arr[i * 3] = wave;
    }
    posAttr.needsUpdate = true;

    // Warm golden stern cabin lantern & windows (intensifies dramatically on twilight & night hemisphere!)
    const candleFlicker = 0.93 + 0.07 * Math.sin(t * 7.8) * Math.cos(t * 4.3);
    const nightBoost = 0.35 + twilightGlow * 0.55 + nightGlow * 1.15;
    this._shipLanternBulbMat.emissiveIntensity = (0.95 + nightGlow * 2.1 + twilightGlow * 0.8) * candleFlicker;
    this._shipWindowMat.emissiveIntensity = (0.35 + nightGlow * 1.55 + twilightGlow * 0.65) * candleFlicker;
    this._shipLanternHaloMat.opacity = clamp(0.28 * nightBoost * candleFlicker, 0.16, 0.92);
    const haloSize = (0.036 + nightGlow * 0.036 + twilightGlow * 0.016) * candleFlicker;
    this._shipLanternHalo.scale.set(haloSize, haloSize, 1);
  }

  // ===========================================================================
  // Craft 2 Animation: Burner Pulse, Gondola Pendulum Sway & Gentle Buoyancy
  // ===========================================================================

  _updateBalloonAnimation(state, dt, t, speedNorm, turnRateRad, nightGlow, twilightGlow) {
    // Detect burner intensity from state.burnerIntensity, state.burner, or positive climb rate
    let burner = 0;
    if (Number.isFinite(state.burnerIntensity)) {
      burner = clamp(state.burnerIntensity, 0, 1.5);
    } else if (Number.isFinite(state.burner)) {
      burner = clamp(state.burner, 0, 1.5);
    } else if (Number.isFinite(state.climbRate) && state.climbRate > 0.02) {
      burner = clamp(state.climbRate * 2.2, 0, 1);
    } else if (Number.isFinite(state.verticalVel) && state.verticalVel > 0.02) {
      burner = clamp(state.verticalVel * 2.2, 0, 1);
    }

    // Periodic gentle pilot maintenance burn pulse so the balloon feels alive even in level cruise
    const idlePulse = Math.pow(Math.max(0, Math.sin(t * 1.15)), 6) * 0.32;
    const flicker = 0.90 + 0.10 * Math.sin(t * 14.5 + Math.cos(t * 6.3));
    const glowDrive = clamp(0.18 + burner * 0.88 + idlePulse + nightGlow * 0.42 + twilightGlow * 0.25, 0.12, 1.45);

    // Internal core & Montgolfier silk lantern illumination
    this._balloonEnvelopeMat.emissiveIntensity = (0.04 + glowDrive * 0.42 + nightGlow * 0.28) * flicker;
    this._balloonInnerCoreMat.opacity = clamp((0.18 + glowDrive * 0.56) * flicker, 0.12, 0.88);
    const coreScale = 0.90 + glowDrive * 0.18;
    this._balloonInnerCore.scale.set(coreScale * 0.95, coreScale * 1.25, coreScale * 0.95);

    // Burner flame cone stretches warmly upward when climbing
    const flameStrength = clamp(0.22 + burner * 0.95 + idlePulse * 0.85, 0.15, 1.25);
    this._balloonFlameMat.opacity = clamp(flameStrength * 0.88 * flicker, 0.18, 0.96);
    this._balloonFlameMesh.scale.set(
      0.75 + flameStrength * 0.45,
      0.55 + flameStrength * 0.95 * flicker,
      0.75 + flameStrength * 0.45
    );

    // Soft amber burner halo sprite
    this._balloonBurnerHaloMat.opacity = clamp((0.24 + glowDrive * 0.48 + nightGlow * 0.22) * flicker, 0.18, 0.92);
    const haloSz = (0.068 + glowDrive * 0.046 + nightGlow * 0.022) * flicker;
    this._balloonBurnerHalo.scale.set(haloSz, haloSz * 1.06, 1);

    // Calm buoyant vertical bob + very gentle envelope tilt
    this._balloonAttitude.position.y = Math.sin(t * 1.25) * 0.0055;
    this._balloonAttitude.rotation.x = Math.sin(t * 0.85) * 0.028;
    this._balloonAttitude.rotation.z = Math.cos(t * 0.72) * 0.026;
    // Slow meditative rotation of the striped Montgolfier envelope
    this._balloonAttitude.rotation.y = Math.sin(t * 0.22) * 0.28;

    // Suspended wicker gondola pendulum sway lagged behind turn rate & speed
    const targetSwayRoll = clamp(turnRateRad * 0.11 + Math.sin(t * 1.65) * 0.032, -0.18, 0.18);
    const targetSwayPitch = clamp(-speedNorm * 0.045 + Math.cos(t * 1.38) * 0.026, -0.14, 0.14);
    const pendDamp = 1 - Math.exp(-dt * 2.6);
    this._balloonSwayRoll = lerp(this._balloonSwayRoll, targetSwayRoll, pendDamp);
    this._balloonSwayPitch = lerp(this._balloonSwayPitch, targetSwayPitch, pendDamp);
    this._balloonGondolaPivot.rotation.z = this._balloonSwayRoll;
    this._balloonGondolaPivot.rotation.x = this._balloonSwayPitch;
  }

  // ===========================================================================
  // Craft 3 Animation: Prop Spin, Aerodynamic Bank/Pitch, Nav Lights & Beam
  // ===========================================================================

  _updatePlaneAnimation(state, dt, t, speedNorm, turnRateRad, nightGlow, twilightGlow) {
    // High-speed propeller rotation & blade-to-disk crossfade
    const propRpm = 18.0 + speedNorm * 38.0;
    this._planePropGroup.rotation.z += dt * propRpm;
    const blurMix = smoothstep(0.05, 0.35, speedNorm);
    this._planePropDiskMat.opacity = lerp(0.18, 0.72, blurMix);
    this._planeBladeMat.opacity = lerp(0.92, 0.26, blurMix);

    // Crisp aerodynamic banking roll (`rotation.z = -bankAngleRad`) and pitch (`rotation.x = pitchAngleRad`)
    let targetBank = 0;
    if (Number.isFinite(state.bankAngleRad)) {
      targetBank = state.bankAngleRad;
    } else if (Number.isFinite(state.bankRad)) {
      targetBank = state.bankRad;
    } else if (Number.isFinite(state.bankDeg)) {
      targetBank = state.bankDeg * DEG2RAD;
    } else {
      targetBank = clamp(turnRateRad * 0.38, -0.56, 0.56);
    }

    let targetPitch = 0;
    if (Number.isFinite(state.pitchAngleRad)) {
      targetPitch = state.pitchAngleRad;
    } else if (Number.isFinite(state.pitchRad)) {
      targetPitch = state.pitchRad;
    } else if (Number.isFinite(state.pitchDeg)) {
      targetPitch = state.pitchDeg * DEG2RAD;
    }

    const attDamp = 1 - Math.exp(-dt * 9.0);
    this._planeBankSmoothed = lerp(this._planeBankSmoothed, clamp(targetBank, -0.68, 0.68), attDamp);
    this._planePitchSmoothed = lerp(this._planePitchSmoothed, clamp(targetPitch, -0.42, 0.42), attDamp);

    // Subtle organic airflow micro-motion
    const airMicroRoll = Math.sin(t * 2.7) * 0.009;
    const airMicroPitch = Math.cos(t * 2.1) * 0.007;

    this._planeAttitude.rotation.z = -(this._planeBankSmoothed + airMicroRoll);
    this._planeAttitude.rotation.x = this._planePitchSmoothed + airMicroPitch;
    this._planeAttitude.position.y = Math.sin(t * 2.3) * 0.0024;

    // Port (Red) & Starboard (Emerald) wingtip navigation light sprites + tail strobe
    const navPulse = 0.86 + 0.14 * Math.sin(t * 4.6);
    const navNightMul = 0.42 + twilightGlow * 0.42 + nightGlow * 0.58;
    const navOpacity = clamp(navNightMul * navPulse, 0.30, 0.96);
    const navScale = (0.028 + nightGlow * 0.024 + twilightGlow * 0.012) * navPulse;

    this._portNavSpriteMat.opacity = navOpacity;
    this._portNavSprite.scale.set(navScale, navScale, 1);
    this._stbdNavSpriteMat.opacity = navOpacity;
    this._stbdNavSprite.scale.set(navScale, navScale, 1);

    // Double-flash aviation tail anti-collision beacon
    const strobeCycle = (t * 0.95) % 1.0;
    const strobeFlash = (strobeCycle < 0.08 || (strobeCycle > 0.16 && strobeCycle < 0.24)) ? 1.0 : 0.18;
    this._tailNavSpriteMat.opacity = clamp((0.16 + nightGlow * 0.78 + twilightGlow * 0.38) * strobeFlash, 0.05, 0.95);
    const tailSz = 0.018 + strobeFlash * (0.014 + nightGlow * 0.016);
    this._tailNavSprite.scale.set(tailSz, tailSz, 1);

    // Cockpit instrument warmth & soft nose landing beam glow on twilight / night hemisphere
    this._planeCanopyMat.emissiveIntensity = 0.06 + twilightGlow * 0.22 + nightGlow * 0.52;
    const beamVis = clamp(twilightGlow * 0.48 + nightGlow * 0.92, 0, 1);
    this._planeLandingBeamMat.opacity = beamVis * 0.62;
    this._planeLandingBeam.visible = beamVis > 0.02;
    this._planeNoseHaloMat.opacity = 0.14 + beamVis * 0.68;
    const noseSz = 0.022 + beamVis * 0.030;
    this._planeNoseHalo.scale.set(noseSz, noseSz, 1);
  }

  // ===========================================================================
  // Craft 4 Animation: Solar Sun-Tracking, Micro-Attitude, Dish Gimbal & Scan Cone
  // ===========================================================================

  _updateSatelliteAnimation(
    state,
    dt,
    t,
    turnRateRad,
    craftRadius,
    satEffectiveScale,
    satScaleMul,
    scanRingScale,
    sunLit,
    nightGlow,
    twilightGlow
  ) {
    // 1. Reaction-wheel stabilization + calm weightless micro-attitude drift
    const targetRoll = clamp(turnRateRad * 0.14, -0.22, 0.22);
    const attDamp = 1 - Math.exp(-dt * 4.2);
    this._satRollSmoothed = lerp(this._satRollSmoothed, targetRoll, attDamp);

    const microPitch = Math.sin(t * 0.68) * 0.022 + Math.cos(t * 1.15) * 0.008;
    const microRoll = Math.cos(t * 0.54) * 0.020 + Math.sin(t * 0.92 + 0.7) * 0.007;
    const microYaw = Math.sin(t * 0.42 + 0.4) * 0.018;

    const pitchInput = Number.isFinite(state.pitchAngleRad) ? clamp(state.pitchAngleRad * 0.35, -0.18, 0.18) : 0;
    this._satAttitude.rotation.x = microPitch + pitchInput;
    this._satAttitude.rotation.y = microYaw;
    this._satAttitude.rotation.z = -(this._satRollSmoothed + microRoll);
    this._satAttitude.position.y = Math.sin(t * 0.95) * 0.003;

    // 2. Twin articulated solar wing arrays gently tilt/pitch toward sunDir
    const sunUp = this._vSun.dot(this._vUp);
    const sunAft = this._vSun.dot(this._vNegFwd);
    const sunTrackAngle = Math.atan2(sunAft, Math.max(0.32, Math.abs(sunUp)));
    const cruiseCant = Math.sin(t * 0.35) * 0.12;
    const targetSolarPitch = clamp(lerp(cruiseCant, sunTrackAngle, 0.35 + 0.65 * sunLit), -0.58, 0.58);
    this._satSolarPitch = lerp(this._satSolarPitch, targetSolarPitch, 1 - Math.exp(-dt * 2.4));
    this._satSolarPivot.rotation.x = this._satSolarPitch;

    // 3. Subtle aft/dorsal brass high-gain parabolic dish tracking sweep
    this._satDishGimbal.rotation.y = Math.sin(t * 0.38) * 0.16;
    this._satDishGimbal.rotation.x = 0.46 + Math.cos(t * 0.29) * 0.07;

    // 4. Jewel-bright gold Kapton MLI bus, sapphire arrays & brass dish across Day / Twilight / Night
    this._satGoldFoilMat.emissiveIntensity = 0.15 + twilightGlow * 0.16 + nightGlow * 0.34;
    this._satSolarMat.emissiveIntensity = 0.12 + twilightGlow * 0.10 + nightGlow * 0.28;
    this._satBrassDishMat.emissiveIntensity = 0.09 + twilightGlow * 0.14 + nightGlow * 0.26;

    // 5. Glowing wingtip cyan (#38e8ff), dorsal amber-gold (#ffd269) & nadir telemetry beacons (always visible!)
    const portPulse = 0.78 + 0.22 * Math.sin(t * 3.2);
    const stbdPulse = 0.78 + 0.22 * Math.sin(t * 3.2 + 0.9);
    const beaconNightBoost = 0.70 + twilightGlow * 0.14 + nightGlow * 0.24;

    this._satPortBeaconMat.opacity = clamp(beaconNightBoost * portPulse, 0.54, 0.98);
    const portSz = (0.036 + nightGlow * 0.014) * (0.90 + 0.14 * portPulse);
    this._satPortBeaconSprite.scale.set(portSz, portSz, 1);

    this._satStbdBeaconMat.opacity = clamp(beaconNightBoost * stbdPulse, 0.54, 0.98);
    const stbdSz = (0.036 + nightGlow * 0.014) * (0.90 + 0.14 * stbdPulse);
    this._satStbdBeaconSprite.scale.set(stbdSz, stbdSz, 1);

    const amberWave = 0.5 + 0.5 * Math.sin(t * 2.4);
    const amberPulse = 0.72 + 0.28 * amberWave * amberWave;
    this._satAmberSpriteMat.opacity = clamp((0.74 + twilightGlow * 0.12 + nightGlow * 0.22) * amberPulse, 0.58, 1.0);
    const amberSz = (0.038 + nightGlow * 0.014) * (0.88 + 0.18 * amberPulse);
    this._satAmberSprite.scale.set(amberSz, amberSz, 1);

    const nadirPulse = 0.80 + 0.20 * Math.sin(t * 4.1);
    this._satNadirLensMat.emissiveIntensity = (1.10 + nightGlow * 0.85 + twilightGlow * 0.35) * nadirPulse;
    this._satNadirBeaconMat.opacity = clamp((0.64 + nightGlow * 0.26 + twilightGlow * 0.10) * nadirPulse, 0.50, 0.96);
    const nadirSz = (0.040 + nightGlow * 0.014) * (0.92 + 0.12 * nadirPulse);
    this._satNadirBeaconSprite.scale.set(nadirSz, nadirSz, 1);

    // 6. Subtle translucent cyan-gold Nadir Scanning Cone extending radially toward Earth's surface
    const safeSteadyScale = Math.max(0.05, satEffectiveScale);
    const overshootGuard = Math.max(1.0, satScaleMul);
    const lensRadius = craftRadius - 0.0455 * safeSteadyScale;
    const altGap = Math.max(0.04, lensRadius - SAT_SCAN_SURFACE_RADIUS);
    const coneWorldH = altGap * 0.90;
    const coneWorldR = 0.064 * scanRingScale;
    const invConeScale = 1 / (safeSteadyScale * overshootGuard);

    this._satScanCone.scale.set(coneWorldR * invConeScale, coneWorldH * invConeScale, coneWorldR * invConeScale);
    this._satScanCone.rotation.y = t * 0.32;
    this._satScanConeMat.opacity = (0.102 + 0.014 * Math.sin(t * 2.6) + nightGlow * 0.018) * clamp(satScaleMul, 0, 1);
  }

  // ===========================================================================
  // GPU V-Wake Foam Ribbon Update (Zero Allocations!)
  // ===========================================================================

  _resetWakeBuffer() {
    this._wakeCount = 0;
    this._wakeSampleTimer = 0;
    this._wakeGeo.setDrawRange(0, 0);
  }

  _updateWakeTrail(dt, isShipActive, speedNorm, craftScale, nightGlow, twilightGlow) {
    if (this._wakeFade <= 0.005) {
      this._wakeMesh.visible = false;
      if (this._wakeCount > 0) this._resetWakeBuffer();
      return;
    }

    // Age existing wake samples
    const maxAge = 2.6;
    for (let i = 0; i < this._wakeCount; i++) {
      this._wakeAge[i] += dt;
    }
    while (this._wakeCount > 1 && this._wakeAge[this._wakeCount - 1] > maxAge) {
      this._wakeCount--;
    }

    // Emit live samples behind the ship's stern when ship is active
    if (isShipActive) {
      this._vSternWorld.copy(this._localSternAnchor).applyMatrix4(this._shipAttitude.matrixWorld);
      this._vSternWorld.normalize().multiplyScalar(WAKE_SURFACE_RADIUS);

      const activeIntensity = smoothstep(0.03, 0.22, speedNorm);
      this._wakeSampleTimer += dt;

      if (this._wakeCount === 0) {
        if (activeIntensity > 0.02) {
          this._writeWakeSample(0, this._vSternWorld, this._vRight, 0, activeIntensity, craftScale);
          this._wakeCount = 1;
          this._wakeSampleTimer = 0;
        }
      } else {
        // Compute distance moved since sample 1 (or 0 if only 1)
        const refIdx = this._wakeCount > 1 ? 1 : 0;
        this._vTmp1.set(
          this._wakePos[refIdx * 3],
          this._wakePos[refIdx * 3 + 1],
          this._wakePos[refIdx * 3 + 2]
        );
        const distMoved = this._vSternWorld.distanceTo(this._vTmp1);
        const minStep = 0.015 * craftScale;

        if ((distMoved >= minStep || this._wakeSampleTimer >= 0.048) && activeIntensity > 0.02) {
          // Shift samples down by 1 (in-place typed array shift, zero allocations!)
          const nextCount = Math.min(this._wakeCount + 1, MAX_WAKE_SAMPLES);
          for (let i = nextCount - 1; i >= 1; i--) {
            const pDst = i * 3;
            const pSrc = (i - 1) * 3;
            this._wakePos[pDst] = this._wakePos[pSrc];
            this._wakePos[pDst + 1] = this._wakePos[pSrc + 1];
            this._wakePos[pDst + 2] = this._wakePos[pSrc + 2];
            this._wakeRight[pDst] = this._wakeRight[pSrc];
            this._wakeRight[pDst + 1] = this._wakeRight[pSrc + 1];
            this._wakeRight[pDst + 2] = this._wakeRight[pSrc + 2];
            this._wakeAge[i] = this._wakeAge[i - 1];
            this._wakeSpeed[i] = this._wakeSpeed[i - 1];
            this._wakeScale[i] = this._wakeScale[i - 1];
          }
          this._wakeCount = nextCount;
          this._wakeSampleTimer = 0;
        }

        // Always pin sample 0 live to the stern so there is zero gap
        this._writeWakeSample(0, this._vSternWorld, this._vRight, 0, activeIntensity, craftScale);
      }
    }

    if (this._wakeCount < 2) {
      this._wakeMesh.visible = false;
      this._wakeGeo.setDrawRange(0, 0);
      return;
    }

    this._wakeMesh.visible = true;
    const count = this._wakeCount;
    const vertsPerStrip = MAX_WAKE_SAMPLES * 2;
    const verts = this._wakeVerts;
    const cols = this._wakeColors;

    // Color tint adapts tastefully to daylight, golden twilight, and moonlit night oceans
    const brightMul = lerp(1.0, 0.56, nightGlow);
    const foamR = lerp(0.92, 0.98, twilightGlow) * brightMul;
    const foamG = lerp(0.98, 0.90, twilightGlow) * brightMul;
    const foamB = lerp(1.00, 0.84, twilightGlow) * brightMul;
    const turqR = lerp(0.18, 0.34, twilightGlow) * brightMul;
    const turqG = lerp(0.76, 0.68, twilightGlow) * brightMul;
    const turqB = lerp(0.84, 0.78, twilightGlow) * brightMul;

    const invCount = 1 / Math.max(1, count - 1);

    for (let i = 0; i < count; i++) {
      const u = i * invCount;
      const ageFade = clamp(1 - this._wakeAge[i] / maxAge, 0, 1);
      const tailFade = Math.pow(1 - u, 1.35) * ageFade;
      const headRamp = smoothstep(0.0, 0.07, u);
      const s = this._wakeScale[i];
      const sp = this._wakeSpeed[i];
      const masterA = tailFade * (0.35 + 0.65 * headRamp) * sp * this._wakeFade;

      const px = this._wakePos[i * 3];
      const py = this._wakePos[i * 3 + 1];
      const pz = this._wakePos[i * 3 + 2];
      const rx = this._wakeRight[i * 3];
      const ry = this._wakeRight[i * 3 + 1];
      const rz = this._wakeRight[i * 3 + 2];

      // Pointed Kelvin V-wake geometry converging tightly behind the stern
      const spread = (0.004 + Math.pow(u, 0.92) * 0.132) * s;
      const armWidth = (0.0055 + u * 0.022) * s;
      const washHalf = (0.007 + u * 0.024) * s;

      const cMix = smoothstep(0.0, 0.68, u);
      const cr = lerp(foamR, turqR, cMix);
      const cg = lerp(foamG, turqG, cMix);
      const cb = lerp(foamB, turqB, cMix);

      // Strip 0: Port V-arm (-spread - armWidth .. -spread), bright inner foam fading outward
      this._writeSurfaceRibbonPair(
        verts, cols, 0 * vertsPerStrip + i * 2,
        px, py, pz, rx, ry, rz,
        -(spread + armWidth), -spread,
        cr, cg, cb, masterA * 0.12, masterA * 0.85,
        WAKE_SURFACE_RADIUS
      );

      // Strip 1: Starboard V-arm (+spread .. +spread + armWidth), bright inner foam fading outward
      this._writeSurfaceRibbonPair(
        verts, cols, 1 * vertsPerStrip + i * 2,
        px, py, pz, rx, ry, rz,
        spread, spread + armWidth,
        cr, cg, cb, masterA * 0.85, masterA * 0.12,
        WAKE_SURFACE_RADIUS
      );

      // Strip 2: Narrow subtle translucent turquoise center stern wash
      this._writeSurfaceRibbonPair(
        verts, cols, 2 * vertsPerStrip + i * 2,
        px, py, pz, rx, ry, rz,
        -washHalf, washHalf,
        turqR, turqG, turqB, masterA * 0.22, masterA * 0.22,
        WAKE_SURFACE_RADIUS - 0.0004
      );
    }

    // Collapse & zero-alpha unused trailing vertices onto the tail vertex across all 3 strips
    // so zero bridge triangles ever stretch toward world origin before the ring buffer fills.
    const lastIdx = count - 1;
    for (let st = 0; st < 3; st++) {
      const baseV = st * vertsPerStrip;
      const tailV = (baseV + lastIdx * 2) * 3;
      const tx0 = verts[tailV];
      const ty0 = verts[tailV + 1];
      const tz0 = verts[tailV + 2];
      const tx1 = verts[tailV + 3];
      const ty1 = verts[tailV + 4];
      const tz1 = verts[tailV + 5];
      for (let i = count; i < MAX_WAKE_SAMPLES; i++) {
        const pIdx = (baseV + i * 2) * 3;
        verts[pIdx] = tx0;
        verts[pIdx + 1] = ty0;
        verts[pIdx + 2] = tz0;
        verts[pIdx + 3] = tx1;
        verts[pIdx + 4] = ty1;
        verts[pIdx + 5] = tz1;
        const cIdx = (baseV + i * 2) * 4;
        cols[cIdx + 3] = 0;
        cols[cIdx + 7] = 0;
      }
    }

    this._wakePosAttr.needsUpdate = true;
    this._wakeColAttr.needsUpdate = true;
    // All 3 strips share index buffer; because unused strips/vertices have alpha=0, draw full 3-strip range cleanly
    this._wakeGeo.setDrawRange(0, 3 * (MAX_WAKE_SAMPLES - 1) * 6);
  }

  _writeWakeSample(idx, posVec, rightVec, age, speed, scale) {
    const p = idx * 3;
    this._wakePos[p] = posVec.x;
    this._wakePos[p + 1] = posVec.y;
    this._wakePos[p + 2] = posVec.z;
    this._wakeRight[p] = rightVec.x;
    this._wakeRight[p + 1] = rightVec.y;
    this._wakeRight[p + 2] = rightVec.z;
    this._wakeAge[idx] = age;
    this._wakeSpeed[idx] = speed;
    this._wakeScale[idx] = scale;
  }

  _writeSurfaceRibbonPair(verts, cols, vIdx, px, py, pz, rx, ry, rz, offA, offB, r, g, b, alphaA, alphaB, surfR) {
    // Vertex A projected strictly onto Earth curvature surfR
    let ax = px + rx * offA;
    let ay = py + ry * offA;
    let az = pz + rz * offA;
    const lenA = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
    const mulA = surfR / lenA;
    ax *= mulA;
    ay *= mulA;
    az *= mulA;

    // Vertex B projected strictly onto Earth curvature surfR
    let bx = px + rx * offB;
    let by = py + ry * offB;
    let bz = pz + rz * offB;
    const lenB = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
    const mulB = surfR / lenB;
    bx *= mulB;
    by *= mulB;
    bz *= mulB;

    const pIdx = vIdx * 3;
    verts[pIdx] = ax;
    verts[pIdx + 1] = ay;
    verts[pIdx + 2] = az;
    verts[pIdx + 3] = bx;
    verts[pIdx + 4] = by;
    verts[pIdx + 5] = bz;

    const cIdx = vIdx * 4;
    cols[cIdx] = r;
    cols[cIdx + 1] = g;
    cols[cIdx + 2] = b;
    cols[cIdx + 3] = alphaA;
    cols[cIdx + 4] = r;
    cols[cIdx + 5] = g;
    cols[cIdx + 6] = b;
    cols[cIdx + 7] = alphaB;
  }

  // ===========================================================================
  // Pre-Allocated Wind-Stream Ribbons Update (Balloon — aligned to wind.dirDeg)
  // ===========================================================================

  _updateWindRibbons(dt, t, windDirDeg, windSpeedNorm, craftRadius, craftScale, nightGlow, twilightGlow) {
    if (this._windFade <= 0.005) {
      this._windMesh.visible = false;
      return;
    }
    this._windMesh.visible = true;

    // Real local wind tangent vector from wind.dirDeg (`0=N, 90=E, 180=S, 270=W`)
    const wRad = windDirDeg * DEG2RAD;
    this._vWindDir
      .copy(this._vNorth)
      .multiplyScalar(Math.cos(wRad))
      .addScaledVector(this._vEast, Math.sin(wRad))
      .normalize();
    this._vWindPerp.crossVectors(this._vWindDir, this._vUp).normalize();

    const verts = this._windVerts;
    const cols = this._windColors;
    const vertsPerRibbon = (WIND_RIBBON_SEGS + 1) * 2;
    const travelSpan = 0.64 * craftScale;

    // Silky luminous breeze ribbon tint adapting smoothly to Day / Twilight / Night
    const baseR = lerp(lerp(0.86, 0.99, twilightGlow), 0.64, nightGlow);
    const baseG = lerp(lerp(0.95, 0.85, twilightGlow), 0.80, nightGlow);
    const baseB = lerp(lerp(1.00, 0.68, twilightGlow), 0.98, nightGlow);

    for (let r = 0; r < WIND_RIBBON_COUNT; r++) {
      const m = this._windMeta[r];
      m.phase = (m.phase + dt * (0.28 + windSpeedNorm * 0.42) * m.speedMul) % 1.0;

      // Smooth fade-in and fade-out across lifecycle phase [0..1]
      const lifeEnv = Math.sin(m.phase * Math.PI);
      const centerAlong = (m.phase - 0.5) * travelSpan;
      const ribbonLen = m.len * craftScale;
      const latBase = m.latDist * craftScale;
      const altR = craftRadius + m.altOff * craftScale;
      const baseV = r * vertsPerRibbon;

      for (let s = 0; s <= WIND_RIBBON_SEGS; s++) {
        const u = s / WIND_RIBBON_SEGS; // 0 = tail, 1 = head along windDir
        const along = centerAlong + (u - 0.5) * ribbonLen;
        const wave = Math.sin(u * Math.PI * m.waveFreq + t * 2.4 + m.seed) * m.waveAmp * craftScale;
        const lat = latBase + wave;
        const width = (0.0018 + Math.sin(u * Math.PI) * 0.0046) * craftScale;

        // Point on curved spherical shell at balloon altitude
        this._vTmp1
          .copy(this._vUp)
          .multiplyScalar(altR)
          .addScaledVector(this._vWindDir, along)
          .addScaledVector(this._vWindPerp, lat);
        const curLen = this._vTmp1.length() || 1;
        this._vTmp1.multiplyScalar(altR / curLen);

        // Ribbon cross-width angled smoothly between windPerp and up so readable from every angle
        this._vTmp2
          .copy(this._vWindPerp)
          .multiplyScalar(0.76)
          .addScaledVector(this._vUp, 0.65)
          .normalize()
          .multiplyScalar(width);

        const vIdx = baseV + s * 2;
        const pIdx = vIdx * 3;
        verts[pIdx] = this._vTmp1.x - this._vTmp2.x;
        verts[pIdx + 1] = this._vTmp1.y - this._vTmp2.y;
        verts[pIdx + 2] = this._vTmp1.z - this._vTmp2.z;
        verts[pIdx + 3] = this._vTmp1.x + this._vTmp2.x;
        verts[pIdx + 4] = this._vTmp1.y + this._vTmp2.y;
        verts[pIdx + 5] = this._vTmp1.z + this._vTmp2.z;

        const segEnv = Math.sin(u * Math.PI);
        const alpha = segEnv * segEnv * lifeEnv * 0.44 * this._windFade;
        const cIdx = vIdx * 4;
        cols[cIdx] = baseR;
        cols[cIdx + 1] = baseG;
        cols[cIdx + 2] = baseB;
        cols[cIdx + 3] = alpha;
        cols[cIdx + 4] = baseR;
        cols[cIdx + 5] = baseG;
        cols[cIdx + 6] = baseB;
        cols[cIdx + 7] = alpha;
      }
    }

    this._windPosAttr.needsUpdate = true;
    this._windColAttr.needsUpdate = true;
  }

  // ===========================================================================
  // Pre-Allocated Twin Wingtip Contrail Ribbons Update (Seaplane — 80/wingtip)
  // ===========================================================================

  _resetContrailBuffer() {
    this._contrailCount = 0;
    this._contrailTimer = 0;
    this._ctGeo.setDrawRange(0, 0);
  }

  _updateContrailTrails(dt, isPlaneActive, speedNorm, craftScale, nightGlow, twilightGlow) {
    if (this._contrailFade <= 0.005) {
      this._ctMesh.visible = false;
      if (this._contrailCount > 0) this._resetContrailBuffer();
      return;
    }

    const maxAge = 2.4;
    for (let i = 0; i < this._contrailCount; i++) {
      this._ctAge[i] += dt;
    }
    while (this._contrailCount > 1 && this._ctAge[this._contrailCount - 1] > maxAge) {
      this._contrailCount--;
    }

    if (isPlaneActive) {
      this._vLeftTipWorld.copy(this._localLeftWingTip).applyMatrix4(this._planeAttitude.matrixWorld);
      this._vRightTipWorld.copy(this._localRightWingTip).applyMatrix4(this._planeAttitude.matrixWorld);

      // Wing span direction in world space (follows live bank roll cleanly!)
      this._vTmp2.subVectors(this._vRightTipWorld, this._vLeftTipWorld);
      if (this._vTmp2.lengthSq() > 1e-10) {
        this._vTmp2.normalize();
      } else {
        this._vTmp2.copy(this._vRight);
      }

      const activeIntensity = smoothstep(0.08, 0.32, speedNorm);
      this._contrailTimer += dt;

      if (this._contrailCount === 0) {
        if (activeIntensity > 0.02) {
          this._writeContrailSample(0, this._vLeftTipWorld, this._vRightTipWorld, this._vTmp2, 0, activeIntensity, craftScale);
          this._contrailCount = 1;
          this._contrailTimer = 0;
        }
      } else {
        const refIdx = this._contrailCount > 1 ? 1 : 0;
        this._vTmp1.set(
          this._ctPosL[refIdx * 3],
          this._ctPosL[refIdx * 3 + 1],
          this._ctPosL[refIdx * 3 + 2]
        );
        const distMoved = this._vLeftTipWorld.distanceTo(this._vTmp1);
        const minStep = 0.016 * craftScale;

        if ((distMoved >= minStep || this._contrailTimer >= 0.032) && activeIntensity > 0.02) {
          const nextCount = Math.min(this._contrailCount + 1, MAX_CONTRAIL_SAMPLES);
          for (let i = nextCount - 1; i >= 1; i--) {
            const pDst = i * 3;
            const pSrc = (i - 1) * 3;
            this._ctPosL[pDst] = this._ctPosL[pSrc];
            this._ctPosL[pDst + 1] = this._ctPosL[pSrc + 1];
            this._ctPosL[pDst + 2] = this._ctPosL[pSrc + 2];
            this._ctPosR[pDst] = this._ctPosR[pSrc];
            this._ctPosR[pDst + 1] = this._ctPosR[pSrc + 1];
            this._ctPosR[pDst + 2] = this._ctPosR[pSrc + 2];
            this._ctSide[pDst] = this._ctSide[pSrc];
            this._ctSide[pDst + 1] = this._ctSide[pSrc + 1];
            this._ctSide[pDst + 2] = this._ctSide[pSrc + 2];
            this._ctAge[i] = this._ctAge[i - 1];
            this._ctSpeed[i] = this._ctSpeed[i - 1];
            this._ctScale[i] = this._ctScale[i - 1];
          }
          this._contrailCount = nextCount;
          this._contrailTimer = 0;
        }

        // Pin sample 0 live to exact wingtips
        this._writeContrailSample(0, this._vLeftTipWorld, this._vRightTipWorld, this._vTmp2, 0, activeIntensity, craftScale);
      }
    }

    if (this._contrailCount < 2) {
      this._ctMesh.visible = false;
      this._ctGeo.setDrawRange(0, 0);
      return;
    }

    this._ctMesh.visible = true;
    const count = this._contrailCount;
    const vertsPerRibbon = MAX_CONTRAIL_SAMPLES * 2;
    const verts = this._ctVerts;
    const cols = this._ctColors;

    // Delicate ivory-mist contrail tint warming gently at twilight & cooling softly at night
    const mistR = lerp(lerp(0.95, 1.00, twilightGlow), 0.68, nightGlow);
    const mistG = lerp(lerp(0.97, 0.87, twilightGlow), 0.80, nightGlow);
    const mistB = lerp(lerp(1.00, 0.78, twilightGlow), 0.96, nightGlow);
    const invCount = 1 / Math.max(1, count - 1);

    for (let i = 0; i < count; i++) {
      const u = i * invCount;
      const ageFade = clamp(1 - this._ctAge[i] / maxAge, 0, 1);
      const tailFade = Math.pow(1 - u, 1.55) * ageFade;
      const headRamp = smoothstep(0.0, 0.05, u);
      const halfW = (0.0024 + u * 0.0115) * this._ctScale[i];
      const alpha = tailFade * (0.45 + 0.55 * headRamp) * this._ctSpeed[i] * 0.58 * this._contrailFade;

      const p = i * 3;
      const sx = this._ctSide[p] * halfW;
      const sy = this._ctSide[p + 1] * halfW;
      const sz = this._ctSide[p + 2] * halfW;

      // Ribbon 0: Port Wingtip Contrail
      const vL = i * 2;
      const pL = vL * 3;
      const lx = this._ctPosL[p];
      const ly = this._ctPosL[p + 1];
      const lz = this._ctPosL[p + 2];
      verts[pL] = lx - sx;
      verts[pL + 1] = ly - sy;
      verts[pL + 2] = lz - sz;
      verts[pL + 3] = lx + sx;
      verts[pL + 4] = ly + sy;
      verts[pL + 5] = lz + sz;

      const cL = vL * 4;
      cols[cL] = mistR;
      cols[cL + 1] = mistG;
      cols[cL + 2] = mistB;
      cols[cL + 3] = alpha;
      cols[cL + 4] = mistR;
      cols[cL + 5] = mistG;
      cols[cL + 6] = mistB;
      cols[cL + 7] = alpha;

      // Ribbon 1: Starboard Wingtip Contrail
      const vR = vertsPerRibbon + i * 2;
      const pR = vR * 3;
      const rx = this._ctPosR[p];
      const ry = this._ctPosR[p + 1];
      const rz = this._ctPosR[p + 2];
      verts[pR] = rx - sx;
      verts[pR + 1] = ry - sy;
      verts[pR + 2] = rz - sz;
      verts[pR + 3] = rx + sx;
      verts[pR + 4] = ry + sy;
      verts[pR + 5] = rz + sz;

      const cR = vR * 4;
      cols[cR] = mistR;
      cols[cR + 1] = mistG;
      cols[cR + 2] = mistB;
      cols[cR + 3] = alpha;
      cols[cR + 4] = mistR;
      cols[cR + 5] = mistG;
      cols[cR + 6] = mistB;
      cols[cR + 7] = alpha;
    }

    // Collapse & zero-alpha unused trailing vertices onto the tail vertex on both contrail ribbons
    const lastIdx = count - 1;
    for (let r = 0; r < 2; r++) {
      const baseV = r * vertsPerRibbon;
      const tailV = (baseV + lastIdx * 2) * 3;
      const tx0 = verts[tailV];
      const ty0 = verts[tailV + 1];
      const tz0 = verts[tailV + 2];
      const tx1 = verts[tailV + 3];
      const ty1 = verts[tailV + 4];
      const tz1 = verts[tailV + 5];
      for (let i = count; i < MAX_CONTRAIL_SAMPLES; i++) {
        const pIdx = (baseV + i * 2) * 3;
        verts[pIdx] = tx0;
        verts[pIdx + 1] = ty0;
        verts[pIdx + 2] = tz0;
        verts[pIdx + 3] = tx1;
        verts[pIdx + 4] = ty1;
        verts[pIdx + 5] = tz1;
        const cIdx = (baseV + i * 2) * 4;
        cols[cIdx + 3] = 0;
        cols[cIdx + 7] = 0;
      }
    }

    this._ctPosAttr.needsUpdate = true;
    this._ctColAttr.needsUpdate = true;
    this._ctGeo.setDrawRange(0, 2 * (MAX_CONTRAIL_SAMPLES - 1) * 6);
  }

  _writeContrailSample(idx, leftVec, rightVec, sideVec, age, speed, scale) {
    const p = idx * 3;
    this._ctPosL[p] = leftVec.x;
    this._ctPosL[p + 1] = leftVec.y;
    this._ctPosL[p + 2] = leftVec.z;
    this._ctPosR[p] = rightVec.x;
    this._ctPosR[p + 1] = rightVec.y;
    this._ctPosR[p + 2] = rightVec.z;
    this._ctSide[p] = sideVec.x;
    this._ctSide[p + 1] = sideVec.y;
    this._ctSide[p + 2] = sideVec.z;
    this._ctAge[idx] = age;
    this._ctSpeed[idx] = speed;
    this._ctScale[idx] = scale;
  }

  // ===========================================================================
  // Pre-Allocated Luminous Cyan-Gold Orbital Ground-Track Trace (Zero GC!)
  // ===========================================================================

  _resetOrbitTrailBuffer() {
    this._orbCount = 0;
    this._orbTimer = 0;
    this._orbGeo.setDrawRange(0, 0);
  }

  _updateOrbitTrail(dt, isSatActive, speedNorm, satEffectiveScale, nightGlow, twilightGlow) {
    if (!this._craftRoot.visible || this._orbitFade <= 0.005) {
      this._orbMesh.visible = false;
      if (this._orbCount > 0) this._resetOrbitTrailBuffer();
      return;
    }

    const maxAge = 5.6;
    for (let i = 0; i < this._orbCount; i++) {
      this._orbAge[i] += dt;
    }
    while (this._orbCount > 1 && this._orbAge[this._orbCount - 1] > maxAge) {
      this._orbCount--;
    }

    if (isSatActive) {
      // Anchor smoothly right behind the satellite bus at orbital altitude (free of attitude wobble)
      this._vSatTailWorld
        .copy(this._vCraftPos)
        .addScaledVector(this._vNegFwd, 0.032 * satEffectiveScale);
      this._orbTimer += dt;

      if (this._orbCount === 0) {
        if (speedNorm > 0.01) {
          this._writeOrbitTrailSample(0, this._vSatTailWorld, this._vRight, 0, satEffectiveScale);
          this._orbCount = 1;
          this._orbTimer = 0;
        }
      } else {
        const refIdx = this._orbCount > 1 ? 1 : 0;
        this._vTmp1.set(
          this._orbPos[refIdx * 3],
          this._orbPos[refIdx * 3 + 1],
          this._orbPos[refIdx * 3 + 2]
        );
        const distMoved = this._vSatTailWorld.distanceTo(this._vTmp1);
        const minStep = 0.042 * satEffectiveScale;

        // Guard against long-range teleports (e.g. country-to-country Orbital Scan hops) stretching a giant chord
        if (distMoved > 1.2) {
          this._resetOrbitTrailBuffer();
          this._orbCount = 1;
          this._writeOrbitTrailSample(0, this._vSatTailWorld, this._vRight, 0, satEffectiveScale);
          this._orbTimer = 0;
        } else if (distMoved >= minStep || (distMoved >= 0.004 && this._orbTimer >= 0.055)) {
          const nextCount = Math.min(this._orbCount + 1, MAX_ORBIT_TRAIL_SAMPLES);
          for (let i = nextCount - 1; i >= 1; i--) {
            const pDst = i * 3;
            const pSrc = (i - 1) * 3;
            this._orbPos[pDst] = this._orbPos[pSrc];
            this._orbPos[pDst + 1] = this._orbPos[pSrc + 1];
            this._orbPos[pDst + 2] = this._orbPos[pSrc + 2];
            this._orbSide[pDst] = this._orbSide[pSrc];
            this._orbSide[pDst + 1] = this._orbSide[pSrc + 1];
            this._orbSide[pDst + 2] = this._orbSide[pSrc + 2];
            this._orbAge[i] = this._orbAge[i - 1];
            this._orbScale[i] = this._orbScale[i - 1];
          }
          this._orbCount = nextCount;
          this._orbTimer = 0;
        }

        // Always pin sample 0 live behind the satellite so the orbital arc stays seamlessly connected
        this._writeOrbitTrailSample(0, this._vSatTailWorld, this._vRight, 0, satEffectiveScale);
      }
    }

    if (this._orbCount < 2) {
      this._orbMesh.visible = false;
      this._orbGeo.setDrawRange(0, 0);
      return;
    }

    this._orbMesh.visible = true;
    const count = this._orbCount;
    const verts = this._orbVerts;
    const cols = this._orbColors;
    const invCount = 1 / Math.max(1, count - 1);

    // Base luminous orbital cyan (#5ce1e6) with delicate warm gold (#ffd269) shimmer near spacecraft
    const cyanR = 0.361;
    const cyanG = 0.882;
    const cyanB = 0.902;
    const goldR = 1.000;
    const goldG = 0.824;
    const goldB = 0.412;
    const nightAlphaBoost = lerp(0.36, 0.48, nightGlow);

    for (let i = 0; i < count; i++) {
      const u = i * invCount;
      const ageFade = clamp(1 - this._orbAge[i] / maxAge, 0, 1);
      const headRamp = smoothstep(0.0, 0.04, u);
      const tailFade = Math.pow(1 - u, 1.45) * ageFade;
      const halfW = 0.016 * (0.18 + 0.82 * Math.pow(1 - u, 0.85)) * this._orbScale[i];

      const goldMix = Math.pow(1 - u, 4.5) * 0.42 + twilightGlow * 0.14;
      const cr = lerp(cyanR, goldR, goldMix);
      const cg = lerp(cyanG, goldG, goldMix);
      const cb = lerp(cyanB, goldB, goldMix);
      const spineAlpha = tailFade * (0.28 + 0.72 * headRamp) * nightAlphaBoost * this._orbitFade;

      const p = i * 3;
      const px = this._orbPos[p];
      const py = this._orbPos[p + 1];
      const pz = this._orbPos[p + 2];
      const sx = this._orbSide[p] * halfW;
      const sy = this._orbSide[p + 1] * halfW;
      const sz = this._orbSide[p + 2] * halfW;

      const vBase = i * 3;
      const pIdx = vBase * 3;
      // Left feather edge
      verts[pIdx] = px - sx;
      verts[pIdx + 1] = py - sy;
      verts[pIdx + 2] = pz - sz;
      // Center luminous orbital spine
      verts[pIdx + 3] = px;
      verts[pIdx + 4] = py;
      verts[pIdx + 5] = pz;
      // Right feather edge
      verts[pIdx + 6] = px + sx;
      verts[pIdx + 7] = py + sy;
      verts[pIdx + 8] = pz + sz;

      const cIdx = vBase * 4;
      cols[cIdx] = cyanR;
      cols[cIdx + 1] = cyanG;
      cols[cIdx + 2] = cyanB;
      cols[cIdx + 3] = 0.0;
      cols[cIdx + 4] = cr;
      cols[cIdx + 5] = cg;
      cols[cIdx + 6] = cb;
      cols[cIdx + 7] = spineAlpha;
      cols[cIdx + 8] = cyanR;
      cols[cIdx + 9] = cyanG;
      cols[cIdx + 10] = cyanB;
      cols[cIdx + 11] = 0.0;
    }

    this._orbPosAttr.needsUpdate = true;
    this._orbColAttr.needsUpdate = true;
    this._orbGeo.setDrawRange(0, (count - 1) * 12);
  }

  _writeOrbitTrailSample(idx, posVec, sideVec, age, scale) {
    const p = idx * 3;
    this._orbPos[p] = posVec.x;
    this._orbPos[p + 1] = posVec.y;
    this._orbPos[p + 2] = posVec.z;
    this._orbSide[p] = sideVec.x;
    this._orbSide[p + 1] = sideVec.y;
    this._orbSide[p + 2] = sideVec.z;
    this._orbAge[idx] = age;
    this._orbScale[idx] = scale;
  }

  // ===========================================================================
  // Orbital Surface Scan Ring Update (Anchored at GLOBE_RADIUS + 0.025)
  // ===========================================================================

  _updateSatScanSurface(t, scanRingScale, nightGlow) {
    if (this.browsingPlaces || !this._craftRoot.visible || this._satScanFade <= 0.005) {
      this._satScanSurfaceGroup.visible = false;
      return;
    }

    this._satScanSurfaceGroup.visible = true;

    // Place strictly on Earth's surface directly beneath satellite, oriented radially along upVec3
    this._vSatScanPos.copy(this._vUp).multiplyScalar(SAT_SCAN_SURFACE_RADIUS);
    this._satScanSurfaceGroup.position.copy(this._vSatScanPos);
    this._satScanSurfaceGroup.quaternion.copy(this._qBasis);
    this._satScanSurfaceGroup.scale.setScalar(scanRingScale);

    const fade = this._satScanFade;
    const nightVis = lerp(0.86, 1.0, nightGlow);

    // Primary crisp cyan perimeter ring gently pulsing radius & opacity
    const pulse = Math.sin(t * 2.5);
    this._satScanPrimaryRing.scale.setScalar(0.95 + 0.075 * pulse);
    this._satScanPrimaryMat.opacity = (0.56 + 0.18 * pulse) * nightVis * fade;

    // Inner warm gold calibration ring softly counter-breathing
    const innerPulse = Math.cos(t * 2.5);
    this._satScanInnerRing.scale.setScalar(0.94 + 0.08 * innerPulse);
    this._satScanInnerMat.opacity = (0.44 + 0.14 * innerPulse) * nightVis * fade;

    // Expanding concentric telemetry scan wave
    const waveFrac = (t * 0.44) % 1.0;
    this._satScanWaveRing.scale.setScalar(0.94 + waveFrac * 0.88);
    this._satScanWaveMat.opacity = (1 - waveFrac) * (1 - waveFrac) * 0.42 * nightVis * fade;

    // Cardinal reticle ticks, pinpoint nadir dot & soft flare
    this._satScanTickMat.opacity = (0.56 + 0.14 * pulse) * nightVis * fade;
    this._satScanDotMat.opacity = (0.76 + 0.18 * Math.sin(t * 4.1)) * fade;
    this._satScanFlareMat.opacity = (0.34 + 0.12 * pulse) * nightVis * fade;
    const flareSz = 0.072 + 0.014 * pulse;
    this._satScanFlare.scale.set(flareSz, flareSz, 1);
  }

  // ===========================================================================
  // Click-to-Steer Golden Waypoint Beacon Update
  // ===========================================================================

  _updateWaypointBeacon(autopilot, t, distScale) {
    if (!autopilot || !autopilot.active || !Number.isFinite(autopilot.lat) || !Number.isFinite(autopilot.lon)) {
      this._waypointGroup.visible = false;
      return;
    }

    this._waypointGroup.visible = true;

    // Exact tangent orientation at waypoint (lat, lon) with local +Y = outward radial up
    latLonToVec3Into(autopilot.lat, autopilot.lon, 1, this._vWaypointUp).normalize();
    this._vWaypointEast.set(this._vWaypointUp.z, 0, -this._vWaypointUp.x);
    if (this._vWaypointEast.lengthSq() < 1e-8) {
      this._vWaypointEast.set(0, 0, -1);
    } else {
      this._vWaypointEast.normalize();
    }
    this._vWaypointNorth.crossVectors(this._vWaypointUp, this._vWaypointEast).normalize();
    this._vWaypointNegNorth.copy(this._vWaypointNorth).negate();

    // Right-handed basis: (+X = east, +Y = up, +Z = -north) => det = (east x up) . (-north) = (-north).(-north) = +1
    this._mBasis.makeBasis(this._vWaypointEast, this._vWaypointUp, this._vWaypointNegNorth);
    this._waypointGroup.quaternion.setFromRotationMatrix(this._mBasis);
    this._vWaypointPos.copy(this._vWaypointUp).multiplyScalar(WAYPOINT_SURFACE_RADIUS);
    this._waypointGroup.position.copy(this._vWaypointPos);

    const wpScale = clamp(distScale * 0.92, 0.85, 2.8);
    this._waypointGroup.scale.setScalar(wpScale);

    // Concentric brass-gold pulsing rings + gentle light-thread breathe
    const breathe = 0.94 + 0.08 * Math.sin(t * 3.4);
    this._wpInnerRing.scale.setScalar(breathe);
    this._wpInnerMat.opacity = 0.72 + 0.20 * Math.sin(t * 3.4);

    const pA = (t * 0.56) % 1.0;
    const pB = (pA + 0.5) % 1.0;
    this._wpPulseRingA.scale.setScalar(0.88 + pA * 1.45);
    this._wpPulseMatA.opacity = (1 - pA) * (1 - pA) * 0.72;
    this._wpPulseRingB.scale.setScalar(0.88 + pB * 1.45);
    this._wpPulseMatB.opacity = (1 - pB) * (1 - pB) * 0.72;

    this._wpThreadMat.opacity = 0.68 + 0.22 * Math.sin(t * 2.8);
    const flareSz = 0.095 + 0.025 * Math.sin(t * 4.0);
    this._wpFlare.scale.set(flareSz, flareSz, 1);
  }

  // ===========================================================================
  // Public Accessors & Cleanup
  // ===========================================================================

  /**
   * Copy active craft world position into `outVec` and return it.
   * @param {THREE.Vector3} [outVec]
   * @returns {THREE.Vector3}
   */
  getCraftWorldPosition(outVec = new THREE.Vector3()) {
    return outVec.copy(this._vCraftPos);
  }

  /**
   * Return the active craft transform root group.
   * @returns {THREE.Group}
   */
  getCraftGroup() {
    return this._craftRoot;
  }

  /**
   * Immediately clear all GPU trail buffers (wake, contrails & orbital trace) without reallocating.
   */
  resetTrails() {
    this._resetWakeBuffer();
    this._resetContrailBuffer();
    this._resetOrbitTrailBuffer();
  }

  /**
   * Cleanly detach from scene and dispose all GPU geometries, materials & procedural textures.
   */
  dispose() {
    if (this._disposed) return;
    this._disposed = true;

    if (this._scene && this._fleetRoot.parent === this._scene) {
      this._scene.remove(this._fleetRoot);
    } else if (this._fleetRoot.parent) {
      this._fleetRoot.parent.remove(this._fleetRoot);
    }

    const disposedGeos = new Set();
    const disposedMats = new Set();

    this._fleetRoot.traverse((obj) => {
      if (obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry);
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && !disposedMats.has(m)) {
            disposedMats.add(m);
            m.dispose();
          }
        }
      }
    });

    if (this._glowTex) {
      this._glowTex.dispose();
      this._glowTex = null;
    }
    if (this._propTex) {
      this._propTex.dispose();
      this._propTex = null;
    }
    if (this._solarPanelTex) {
      this._solarPanelTex.dispose();
      this._solarPanelTex = null;
    }
  }
}

import * as THREE from 'three';

import { resolveMaterial } from './materials.js';

export const TWO_PI = Math.PI * 2;
export const HALF_PI = Math.PI * 0.5;
export const DEG2RAD = Math.PI / 180;

// Separate geometry & static material caches per renderer context ('globe' vs 'diorama')
// so a diorama turntable unmount can never interfere with the main globe WebGL context.
const GEO_POOLS = {
  globe: new Map(),
  diorama: new Map()
};

export function getPoolName(detail) {
  return detail === 'diorama' ? 'diorama' : 'globe';
}

function getGeo(poolName, key, factory) {
  const pool = GEO_POOLS[poolName];
  let geo = pool.get(key);
  if (!geo) {
    geo = factory();
    geo.computeBoundingBox();
    geo.userData.sharedAsset = true;
    pool.set(key, geo);
  }
  return geo;
}

// =============================================================================
// Sculpting Primitive Helpers (Seated Cleanly, Cached & Pooled, Dual-LOD Ready)
// =============================================================================

export function q(n) {
  return Math.round(n * 10000);
}

export function makeCtx(poolName, detail) {
  return {
    group: new THREE.Group(),
    pool: poolName,
    detail: detail || poolName,
    hi: (detail || poolName) === 'diorama',
    nightMaterials: [],
    nightCache: Object.create(null)
  };
}

export function attachMesh(ctx, geoKey, geoFactory, matKey, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const { mat, isNight } = resolveMaterial(ctx, matKey);
  let geo;
  if (isNight && ctx.pool === 'diorama') {
    geo = geoFactory();
    geo.computeBoundingBox();
    geo.userData.sharedAsset = false;
  } else {
    geo = getGeo(ctx.pool, geoKey, geoFactory);
  }
  const mesh = new THREE.Mesh(geo, mat);
  if (x || y || z) mesh.position.set(x, y, z);
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
  if (sx !== 1 || sy !== 1 || sz !== 1) mesh.scale.set(sx, sy, sz);
  mesh.userData.sharedAsset = !isNight;
  if (isNight && ctx.pool !== 'diorama') {
    mesh.userData.sharedGeo = true;
  }
  ctx.group.add(mesh);
  return mesh;
}

/** Box seated at yBottom (extends yBottom .. yBottom + h) */
export function addBox(ctx, w, h, d, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const key = `box_${q(w)}_${q(h)}_${q(d)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.BoxGeometry(w, h, d);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Cylinder seated at yBottom (extends yBottom .. yBottom + h) */
export function addCyl(ctx, rTop, rBot, h, segs, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0, openEnded = false) {
  const key = `cyl_${q(rTop)}_${q(rBot)}_${q(h)}_${segs}_${openEnded ? 1 : 0}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, openEnded);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Cone seated at yBottom (extends yBottom .. yBottom + h) */
export function addCone(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const key = `cone_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.ConeGeometry(r, h, segs, 1);
      g.translate(0, h * 0.5, 0);
      return g;
    },
    matKey,
    x, yBottom, z, rx, ry, rz
  );
}

/** Square pyramid seated at yBottom (aligned with X/Z axes) */
export function addPyramid(ctx, halfWidth, h, matKey, x = 0, yBottom = 0, z = 0, ry = 0) {
  const r = halfWidth * Math.SQRT2;
  return addCone(ctx, r, h, 4, matKey, x, yBottom, z, 0, Math.PI * 0.25 + ry, 0);
}

/** Hemisphere dome seated at yBottom (radius r, vertical height r * hScale) */
export function addDome(ctx, r, hScale, segsW, segsH, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `dome_${q(r)}_${q(hScale)}_${segsW}_${segsH}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const g = new THREE.SphereGeometry(r, segsW, segsH, 0, TWO_PI, 0, HALF_PI);
      if (hScale !== 1) g.scale(1, hScale, 1);
      return g;
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Lathe onion dome seated at yBottom (width radius r, total height h) */
export function addOnionDome(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `onion_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 0.64, 0),
        new THREE.Vector2(r * 0.94, h * 0.18),
        new THREE.Vector2(r * 1.02, h * 0.38),
        new THREE.Vector2(r * 0.90, h * 0.56),
        new THREE.Vector2(r * 0.62, h * 0.74),
        new THREE.Vector2(r * 0.24, h * 0.89),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Lathe Southeast-Asian bell stupa seated at yBottom */
export function addStupaBell(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `stupa_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 1.00, 0),
        new THREE.Vector2(r * 0.88, h * 0.14),
        new THREE.Vector2(r * 0.74, h * 0.34),
        new THREE.Vector2(r * 0.56, h * 0.52),
        new THREE.Vector2(r * 0.26, h * 0.70),
        new THREE.Vector2(r * 0.14, h * 0.86),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Sculpted Khmer lotus-bud prang tower seated at yBottom */
export function addLotusTower(ctx, r, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `lotus_${q(r)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(r * 1.00, 0),
        new THREE.Vector2(r * 0.88, h * 0.20),
        new THREE.Vector2(r * 0.94, h * 0.34),
        new THREE.Vector2(r * 0.72, h * 0.54),
        new THREE.Vector2(r * 0.56, h * 0.72),
        new THREE.Vector2(r * 0.28, h * 0.88),
        new THREE.Vector2(0.001, h)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Concave-sloped volcanic stratocone seated at yBottom */
export function addVolcanoCone(ctx, rBot, rTop, h, segs, matKey, x = 0, yBottom = 0, z = 0) {
  const key = `volc_${q(rBot)}_${q(rTop)}_${q(h)}_${segs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const pts = [
        new THREE.Vector2(rBot, 0),
        new THREE.Vector2(rBot * 0.74 + rTop * 0.26, h * 0.20),
        new THREE.Vector2(rBot * 0.50 + rTop * 0.50, h * 0.46),
        new THREE.Vector2(rBot * 0.28 + rTop * 0.72, h * 0.72),
        new THREE.Vector2(rBot * 0.11 + rTop * 0.89, h * 0.90),
        new THREE.Vector2(rTop, h),
        new THREE.Vector2(Math.max(0.001, rTop * 0.58), h * 0.93)
      ];
      return new THREE.LatheGeometry(pts, segs);
    },
    matKey,
    x, yBottom, z
  );
}

/** Centered sphere / ellipsoid */
export function addSphere(ctx, r, segsW, segsH, matKey, x = 0, yCenter = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const key = `sph_${q(r)}_${segsW}_${segsH}`;
  return attachMesh(
    ctx,
    key,
    () => new THREE.SphereGeometry(r, segsW, segsH),
    matKey,
    x, yCenter, z, 0, 0, 0, sx, sy, sz
  );
}

/** Torus or partial arch */
export function addTorus(ctx, r, tube, rSegs, tSegs, matKey, x = 0, yCenter = 0, z = 0, rx = 0, ry = 0, rz = 0, arc = TWO_PI) {
  const key = `tor_${q(r)}_${q(tube)}_${rSegs}_${tSegs}_${q(arc)}`;
  return attachMesh(
    ctx,
    key,
    () => new THREE.TorusGeometry(r, tube, rSegs, tSegs, arc),
    matKey,
    x, yCenter, z, rx, ry, rz
  );
}

/** Faceted polyhedron (octa=8 tris, icosa=20 tris, dodeca=36 tris) */
export function addPoly(ctx, shape, r, matKey, x = 0, yCenter = 0, z = 0, sx = 1, sy = 1, sz = 1, ry = 0) {
  const key = `poly_${shape}_${q(r)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      if (shape === 'octa') return new THREE.OctahedronGeometry(r, 0);
      if (shape === 'dodeca') return new THREE.DodecahedronGeometry(r, 0);
      return new THREE.IcosahedronGeometry(r, 0);
    },
    matKey,
    x, yCenter, z, 0, ry, 0, sx, sy, sz
  );
}

/**
 * Exact 3D strut beam connecting two points p0=[x,y,z] -> p1=[x,y,z] with cross-section (w, d).
 * Essential for Eiffel Tower's curved parabolic iron legs, diagonal lattice trusses, and cables!
 */
const _strutDir = new THREE.Vector3();
const _strutUp = new THREE.Vector3(0, 1, 0);
const _strutQuat = new THREE.Quaternion();

export function addStrut(ctx, p0, p1, w, d, matKey) {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const dz = p1[2] - p0[2];
  const len = Math.hypot(dx, dy, dz);
  if (len < 1e-5) return null;

  const key = `strut_${q(w)}_${q(d)}`;
  const { mat, isNight } = resolveMaterial(ctx, matKey);
  const geo = isNight && ctx.pool === 'diorama'
    ? (() => { const g = new THREE.BoxGeometry(w, 1, d); g.computeBoundingBox(); g.userData.sharedAsset = false; return g; })()
    : getGeo(ctx.pool, key, () => new THREE.BoxGeometry(w, 1, d));

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set((p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, (p0[2] + p1[2]) * 0.5);
  _strutDir.set(dx / len, dy / len, dz / len);
  if (_strutDir.y < -0.9999) {
    _strutQuat.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  } else {
    _strutQuat.setFromUnitVectors(_strutUp, _strutDir);
  }
  mesh.quaternion.copy(_strutQuat);
  mesh.scale.set(1, len, 1);
  mesh.userData.sharedAsset = !isNight;
  if (isNight && ctx.pool !== 'diorama') mesh.userData.sharedGeo = true;
  ctx.group.add(mesh);
  return mesh;
}

/**
 * Genuine 3D solid extruded arched wall bay (real open Roman, pointed Mughal, or cavern arch!).
 * Seated cleanly at y = 0, centered on X and Z.
 */
export function addArchedWall(ctx, w, h, d, archW, archH, matKey, x = 0, yBottom = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1, opts = {}) {
  const pointed = Boolean(opts.pointed);
  const segs = opts.segs ?? (ctx.hi ? 7 : 4);
  const key = `archw_${q(w)}_${q(h)}_${q(d)}_${q(archW)}_${q(archH)}_${segs}_${pointed ? 1 : 0}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const hw = w * 0.5;
      const haw = Math.min(archW * 0.5, hw - 0.0012);
      const ah = Math.min(archH, h - 0.0015);
      const springY = Math.max(0.001, ah - (pointed ? haw * 1.15 : haw));

      const shape = new THREE.Shape();
      shape.moveTo(-hw, 0);
      shape.lineTo(-haw, 0);
      shape.lineTo(-haw, springY);

      if (pointed) {
        // Pointed Mughal / Gothic arch curve
        shape.quadraticCurveTo(-haw * 0.86, ah * 0.86, 0, ah);
        shape.quadraticCurveTo(haw * 0.86, ah * 0.86, haw, springY);
      } else {
        // True semicircular / elliptical Roman arch
        const ryArch = Math.max(0.001, ah - springY);
        for (let i = 1; i <= segs; i++) {
          const a = Math.PI - (i / segs) * Math.PI;
          shape.lineTo(Math.cos(a) * haw, springY + Math.sin(a) * ryArch);
        }
      }

      shape.lineTo(haw, 0);
      shape.lineTo(hw, 0);
      shape.lineTo(hw, h);
      shape.lineTo(-hw, h);
      shape.closePath();

      const g = new THREE.ExtrudeGeometry(shape, {
        depth: d,
        bevelEnabled: false,
        curveSegments: segs
      });
      g.translate(0, 0, -d * 0.5);
      g.computeVertexNormals();
      return g;
    },
    matKey,
    x, yBottom, z, 0, ry, 0, sx, sy, sz
  );
}

/**
 * Genuine sculpted double-walled leaning ribbed Sydney Opera House sail shell!
 * Sweeps organically from back podium hinge up-and-forward into a pointed overhanging Gothic sail apex
 * (NEVER a vertical rocket/cone!). Includes solid ceramic shell thickness + subtle surface rib creases.
 */
function buildOperaSailGeometry(width, length, height, uSegs, vSegs) {
  const thickness = Math.max(0.0038, width * 0.065);
  const cols = vSegs + 1;
  const rows = uSegs + 1;

  function evalShell(u, v, inset) {
    const av = Math.abs(v);
    const wEff = Math.max(0.004, width - inset * 2.0);
    const hEff = Math.max(0.004, height - inset * 1.35);
    const lEff = length;

    // Sweeping back-to-front spine curve (leaning ~34 deg forward into pointed apex!)
    const sy = hEff * Math.sin(u * HALF_PI * 1.04);
    const sz = lEff * (-0.42 + 0.98 * Math.pow(u, 0.86)) - inset * 0.35;

    // Ground perimeter curve on podium (y = 0)
    const bx = wEff * 0.5 * Math.sin(u * HALF_PI * 1.06);
    const bz = lEff * (-0.42 + 0.52 * u) - inset * 0.15;

    // Vaulted Gothic-arch cross section across v in [-1, 1]
    const yProf = Math.pow(Math.cos(av * HALF_PI), 0.82);
    const xProf = Math.pow(Math.sin(av * HALF_PI), 0.88);
    // Subtle ceramic tile rib fluting on outer shell
    const rib = inset === 0 ? (1 + 0.015 * Math.sin(u * Math.PI * 5.0) * (1 - av * 0.5)) : 1;

    const x = Math.sign(v) * bx * xProf * rib;
    const y = sy * yProf * rib;
    const zBlend = av * av * 0.90;
    const z = sz * (1 - zBlend) + bz * zBlend;
    return [x, y, z];
  }

  const positions = [];
  const indices = [];

  // Layer 0: Outer shell (0 .. rows*cols - 1)
  for (let iu = 0; iu < rows; iu++) {
    const u = iu / uSegs;
    for (let iv = 0; iv < cols; iv++) {
      const v = -1 + (2 * iv) / vSegs;
      const p = evalShell(u, v, 0);
      positions.push(p[0], p[1], p[2]);
    }
  }

  // Layer 1: Inner shell (rows*cols .. 2*rows*cols - 1)
  const innerBase = rows * cols;
  for (let iu = 0; iu < rows; iu++) {
    const u = iu / uSegs;
    for (let iv = 0; iv < cols; iv++) {
      const v = -1 + (2 * iv) / vSegs;
      const p = evalShell(u, v, thickness);
      positions.push(p[0], p[1], p[2]);
    }
  }

  // Outer surface triangles (outward normals)
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = iu * cols + iv;
      const b = (iu + 1) * cols + iv;
      const c = (iu + 1) * cols + (iv + 1);
      const d = iu * cols + (iv + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Inner surface triangles (reversed winding so vault underside is visible & solid!)
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = innerBase + iu * cols + iv;
      const b = innerBase + (iu + 1) * cols + iv;
      const c = innerBase + (iu + 1) * cols + (iv + 1);
      const d = innerBase + iu * cols + (iv + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Front open mouth rim cap (u = 1) stitching outer & inner arches cleanly!
  const lastRow = uSegs * cols;
  for (let iv = 0; iv < vSegs; iv++) {
    const o0 = lastRow + iv;
    const o1 = lastRow + iv + 1;
    const i0 = innerBase + lastRow + iv;
    const i1 = innerBase + lastRow + iv + 1;
    indices.push(o0, o1, i0);
    indices.push(o1, i1, i0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Recessed bronze-amber curved glass mouth fitting snugly inside an Opera Sail */
function buildOperaMouthGlassGeometry(width, length, height, vSegs) {
  const positions = [];
  const indices = [];
  const inset = Math.max(0.0042, width * 0.075);
  const wEff = Math.max(0.004, width - inset * 2.0) * 0.94;
  const hEff = Math.max(0.004, height - inset * 1.35) * 0.90;
  const zApex = length * 0.36;
  const zBase = length * 0.04;

  // Base center anchor at (0, 0, zBase)
  positions.push(0, 0, zBase);
  for (let iv = 0; iv <= vSegs; iv++) {
    const v = -1 + (2 * iv) / vSegs;
    const av = Math.abs(v);
    const x = Math.sign(v) * wEff * 0.5 * Math.pow(Math.sin(av * HALF_PI), 0.88);
    const y = hEff * Math.pow(Math.cos(av * HALF_PI), 0.82);
    const z = zApex * (1 - av * av * 0.88) + zBase * (av * av * 0.88);
    positions.push(x, y, z);
  }
  for (let iv = 1; iv <= vSegs; iv++) {
    indices.push(0, iv + 1, iv);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function addOperaSail(ctx, width, length, height, matKey, x, yBottom, z, ry = 0, withGlass = true) {
  const uSegs = ctx.hi ? 9 : 4;
  const vSegs = ctx.hi ? 10 : 4;
  const key = `opsail_${q(width)}_${q(length)}_${q(height)}_${uSegs}_${vSegs}`;
  attachMesh(
    ctx,
    key,
    () => buildOperaSailGeometry(width, length, height, uSegs, vSegs),
    matKey,
    x, yBottom, z, 0, ry, 0
  );
  if (withGlass) {
    const gKey = `opglass_${q(width)}_${q(length)}_${q(height)}_${vSegs}`;
    attachMesh(
      ctx,
      gKey,
      () => buildOperaMouthGlassGeometry(width, length, height, vSegs),
      'operaGlass',
      x, yBottom, z, 0, ry, 0
    );
  }
}

/**
 * Custom scalloped snow-mantle draping organically over a concave stratovolcano (Mount Fuji!).
 * Follows the exact volcano profile with 7 cascading snow-filled gullies reaching 42-55% down!
 */
export function addScallopedFujiSnow(ctx, rBot, rTop, h, radialSegs, matKey, x, yBottom, z) {
  const key = `fujisnow_${q(rBot)}_${q(rTop)}_${q(h)}_${radialSegs}`;
  return attachMesh(
    ctx,
    key,
    () => {
      function fujiRadiusAtNormY(t) {
        // Exact piecewise-linear profile matching addVolcanoCone so snow sits flush outside!
        const stops = [
          [0.00, 1.00],
          [0.20, 0.74],
          [0.46, 0.50],
          [0.72, 0.28],
          [0.90, 0.11],
          [1.00, 0.00]
        ];
        let k = 0;
        for (let s = 0; s < stops.length - 1; s++) {
          if (t >= stops[s][0] && t <= stops[s + 1][0]) {
            const u = (t - stops[s][0]) / (stops[s + 1][0] - stops[s][0]);
            k = stops[s][1] + (stops[s + 1][1] - stops[s][1]) * u;
            break;
          }
        }
        return rTop + (rBot - rTop) * k;
      }

      const ringSteps = 6;
      const cols = radialSegs + 1;
      const positions = [];
      const indices = [];

      for (let ir = 0; ir <= ringSteps; ir++) {
        const frac = ir / ringSteps; // 0 = undulating bottom edge, 1 = crater rim
        for (let ia = 0; ia < cols; ia++) {
          const theta = (ia / radialSegs) * TWO_PI;
          // 7 organic cascading Hokusai snow gullies draping down the top ~45% of Mount Fuji
          const snowFloorNorm = 0.50 + 0.085 * Math.sin(7 * theta) + 0.040 * Math.cos(11 * theta + 0.5);
          const t = snowFloorNorm + (1.0 - snowFloorNorm) * frac;
          const r = fujiRadiusAtNormY(t) + 0.0032;
          const y = h * t;
          positions.push(Math.cos(theta) * r, y, Math.sin(theta) * r);
        }
      }

      for (let ir = 0; ir < ringSteps; ir++) {
        for (let ia = 0; ia < radialSegs; ia++) {
          const a = ir * cols + ia;
          const b = (ir + 1) * cols + ia;
          const c = (ir + 1) * cols + (ia + 1);
          const d = ir * cols + (ia + 1);
          // Outward-facing CCW winding around (cos(theta), y, sin(theta)) -> +normal outward
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    },
    matKey,
    x, yBottom, z
  );
}

/**
 * Sculpted asymmetric multi-faceted alpine massif peak (Matterhorn / Mont-Blanc style)
 * with concave arête ridges, carved glacial couloirs, and an optional bright cascading
 * snowfield mantle draping cleanly outside the upper granite faces (guaranteed outward normals > 0!).
 */
export function addAlpineMassifPeak(ctx, rBase, h, ridgeCount, twist, rockMat, snowRatio, x, yBottom, z, ry = 0) {
  const ringSteps = ctx.hi ? 6 : 4;
  const radialSegs = ridgeCount * 2;
  const cols = radialSegs + 1;

  function evalRadius(t, theta) {
    // Graceful concave Matterhorn/Mont-Blanc sweep from flared foothills to sharp summit spire
    const baseR = rBase * Math.pow(Math.max(0.0001, 1 - t), 1.28);
    // Alternating sharp arête ribs and carved concave couloirs with gentle organic twist
    const twisted = theta + twist * t;
    const arete = 1.0 + 0.19 * Math.cos(ridgeCount * twisted) + 0.07 * Math.sin((ridgeCount + 1) * twisted + 0.6);
    // Slight directional asymmetry so peak reads like sculpted rock, never a flat-sided hexagonal cone
    const asym = 1.0 + 0.09 * Math.cos(theta - 0.55) * (1 - t * 0.45);
    return Math.max(0.0006, baseR * arete * asym);
  }

  // 1. Sculpted granite massif core (guaranteed outward CCW winding: a, b, d and b, c, d)
  const rockKey = `alprock_${q(rBase)}_${q(h)}_${ridgeCount}_${q(twist)}_${ringSteps}`;
  attachMesh(
    ctx,
    rockKey,
    () => {
      const positions = [];
      const indices = [];
      for (let ir = 0; ir <= ringSteps; ir++) {
        const t = ir / ringSteps;
        const y = h * t;
        for (let ia = 0; ia < cols; ia++) {
          const theta = (ia / radialSegs) * TWO_PI;
          const r = ir === ringSteps ? 0.0006 : evalRadius(t, theta);
          // Slight graceful Matterhorn summit lean near the very apex
          const leanX = 0.008 * rBase * Math.pow(t, 2.0);
          positions.push(Math.cos(theta) * r + leanX, y, Math.sin(theta) * r);
        }
      }
      for (let ir = 0; ir < ringSteps; ir++) {
        for (let ia = 0; ia < radialSegs; ia++) {
          const a = ir * cols + ia;
          const b = (ir + 1) * cols + ia;
          const c = (ir + 1) * cols + (ia + 1);
          const d = ir * cols + (ia + 1);
          // Outward-facing CCW winding around (cos(theta), y, sin(theta)):
          // (b - a) x (d - a) = (+Y) x (-sin, 0, +cos) = (+cos, +up, +sin) > 0!
          indices.push(a, b, d);
          indices.push(b, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    },
    rockMat,
    x, yBottom, z, 0, ry, 0
  );

  // 2. Cascading snowfield ridge mantle offset cleanly outside the upper rock faces
  if (snowRatio > 0) {
    const snowRings = ctx.hi ? 5 : 3;
    const snowKey = `alpsnow_${q(rBase)}_${q(h)}_${ridgeCount}_${q(twist)}_${q(snowRatio)}_${snowRings}`;
    attachMesh(
      ctx,
      snowKey,
      () => {
        const positions = [];
        const indices = [];
        for (let ir = 0; ir <= snowRings; ir++) {
          const frac = ir / snowRings;
          for (let ia = 0; ia < cols; ia++) {
            const theta = (ia / radialSegs) * TWO_PI;
            // Undulating snowline reaches deeper down glacial couloirs & rides higher on windswept ribs
            const tFloor = Math.max(
              0.16,
              Math.min(0.76, (1 - snowRatio) + 0.11 * Math.cos(ridgeCount * theta) + 0.05 * Math.sin(2 * theta))
            );
            const t = tFloor + (1.0 - tFloor) * frac;
            const r = (ir === snowRings ? 0.0012 : evalRadius(t, theta)) + 0.0036;
            const leanX = 0.008 * rBase * Math.pow(t, 2.0);
            const y = h * t + 0.0022;
            positions.push(Math.cos(theta) * r + leanX, y, Math.sin(theta) * r);
          }
        }
        for (let ir = 0; ir < snowRings; ir++) {
          for (let ia = 0; ia < radialSegs; ia++) {
            const a = ir * cols + ia;
            const b = (ir + 1) * cols + ia;
            const c = (ir + 1) * cols + (ia + 1);
            const d = ir * cols + (ia + 1);
            indices.push(a, b, d);
            indices.push(b, c, d);
          }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        return geo;
      },
      'snow',
      x, yBottom, z, 0, ry, 0
    );
  }
}

/** Pitched triangular-prism gabled roof seated at yBottom, ridge running along X */
export function addGableRoof(ctx, lengthX, widthZ, height, matKey, x = 0, yBottom = 0, z = 0, ry = 0) {
  const key = `gable_${q(lengthX)}_${q(widthZ)}_${q(height)}`;
  return attachMesh(
    ctx,
    key,
    () => {
      const shape = new THREE.Shape();
      shape.moveTo(-widthZ * 0.5, 0);
      shape.lineTo(widthZ * 0.5, 0);
      shape.lineTo(0, height);
      shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, { depth: lengthX, bevelEnabled: false });
      g.translate(0, 0, -lengthX * 0.5);
      g.rotateY(HALF_PI);
      g.computeVertexNormals();
      return g;
    },
    matKey,
    x, yBottom, z, 0, ry, 0
  );
}

/** Sculpted giant cardón / saguaro cactus seated at yBottom */
export function addCactus(ctx, x, yBottom, z, s = 1, ry = 0) {
  const h = 0.056 * s;
  const r = 0.0055 * s;
  addCyl(ctx, r * 0.85, r, h, 6, 'cactusGreen', x, yBottom, z);
  addSphere(ctx, r * 0.85, 5, 4, 'cactusGreen', x, yBottom + h, z);
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  // Left arm
  const ax1 = x + cos * 0.011 * s;
  const az1 = z + sin * 0.011 * s;
  addBox(ctx, 0.012 * s, 0.006 * s, 0.006 * s, 'cactusGreen', x + cos * 0.006 * s, yBottom + h * 0.45, z + sin * 0.006 * s, 0, -ry, 0);
  addCyl(ctx, r * 0.65, r * 0.72, h * 0.38, 5, 'cactusGreen', ax1, yBottom + h * 0.45, az1);
  // Right arm
  const ax2 = x - cos * 0.010 * s;
  const az2 = z - sin * 0.010 * s;
  addBox(ctx, 0.011 * s, 0.0055 * s, 0.0055 * s, 'cactusGreen', x - cos * 0.0055 * s, yBottom + h * 0.58, z - sin * 0.0055 * s, 0, -ry, 0);
  addCyl(ctx, r * 0.62, r * 0.68, h * 0.30, 5, 'cactusGreen', ax2, yBottom + h * 0.58, az2);
}

/** Reusable stylized miniature tree seated at yBottom */
// Folded blades follow a curved midrib. Both faces close over the same
// silhouette, keeping the crown visible from below on the oblique globe.
function palmLeaf(segments) {
  const vertices = [];
  const point = (t, side) => [
    0.032 * t,
    0.013 * Math.sin(Math.PI * t) - 0.008 * t - Math.abs(side) * 0.0025,
    0.006 * side * Math.sin(Math.PI * t)
  ];
  const face = (a, b, c) => vertices.push(...a, ...b, ...c, ...a, ...c, ...b);
  for (let i = 0; i < segments; i++) {
    const t = i / segments, next = (i + 1) / segments;
    for (const side of [-1, 1]) {
      face(point(t, 0), point(next, side), point(next, 0));
      face(point(t, 0), point(t, side), point(next, side));
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function addTree(ctx, style, x, yBottom, z, s = 1) {
  const yaw = 31 * x + 17 * z;
  const y = h => yBottom + h * s;
  if (style === 'pine' || style === 'snowPine' || style === 'cypress') {
    const slender = style === 'cypress';
    const width = (slender ? 0.010 : 0.021) * s;
    addCyl(ctx, 0.002 * s, 0.004 * s, 0.029 * s, 5, 'woodDark', x, yBottom, z);
    if (slender) {
      addSphere(ctx, width, 7, 5, 'forestDark', x, y(0.041), z, 1, 3.1, 1);
      return;
    }
    const tiers = ctx.hi ? 4 : 2;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const mat = i === 0 ? 'forestDark' : style === 'snowPine' ? 'snow' : 'emerald';
      addCone(ctx, width * (1 - t * 0.46), (0.042 - 0.012 * t) * s, ctx.hi ? 9 : 5,
        mat, x, y(0.013 + 0.029 * t), z, 0, yaw + i * 0.42);
    }
    return;
  }
  if (style === 'palm') {
    addCyl(ctx, 0.0028 * s, 0.005 * s, 0.054 * s, 6, 'woodWarm', x, yBottom, z, 0.14, 0, 0.08);
    const segments = ctx.hi ? 5 : 2;
    const count = ctx.hi ? 9 : 5;
    for (let i = 0; i < count; i++) {
      attachMesh(ctx, `palm_${segments}`, () => palmLeaf(segments),
        i % 2 ? 'emeraldLt' : 'emerald', x - 0.0043 * s, y(0.053), z + 0.0075 * s,
        0, yaw + i * TWO_PI / count, i % 2 ? 0.36 : 0, s, s, s);
    }
    return;
  }
  const acacia = style === 'acacia';
  const blossom = style === 'sakura';
  const canopy = acacia ? 'olive' : blossom ? 'cherryBlossom' : style === 'tropical' ? 'emerald' : 'emeraldLt';
  const height = acacia ? 0.044 : 0.032;
  addCyl(ctx, 0.003 * s, 0.0055 * s, height * s, 5, 'woodWarm', x, yBottom, z);
  const crown = acacia ? 0.033 : 0.022;
  addPoly(ctx, 'icosa', crown * s, canopy, x, y(height + 0.003), z, 1.04, acacia ? 0.3 : 0.93, 1, yaw);
  if (!ctx.hi) return;
  for (let i = 0; i < 4; i++) {
    const a = yaw + i * HALF_PI;
    const dx = Math.cos(a) * crown * 0.61 * s;
    const dz = Math.sin(a) * crown * 0.61 * s;
    const cy = y(height + (i % 2 ? 0.006 : 0));
    addStrut(ctx, [x, y(height * 0.56), z], [x + dx, cy, z + dz], 0.002 * s, 0.002 * s, 'woodDark');
    addPoly(ctx, 'icosa', crown * 0.62 * s, i % 2 || blossom || acacia ? canopy : 'emerald',
      x + dx, cy, z + dz, 1, acacia ? 0.42 : 0.94, 0.86, a);
  }
}

/** Crisp curved Myojin-style Torii gate seated at yBottom */
export function addMiniTorii(ctx, x, yBottom, z, s = 1, ry = 0) {
  const cos = Math.cos(ry);
  const sin = Math.sin(ry);
  const px = 0.023 * s;
  addCyl(ctx, 0.0042 * s, 0.0056 * s, 0.060 * s, 6, 'vermilion', x - px * cos, yBottom, z + px * sin);
  addCyl(ctx, 0.0042 * s, 0.0056 * s, 0.060 * s, 6, 'vermilion', x + px * cos, yBottom, z - px * sin);
  addBox(ctx, 0.066 * s, 0.0075 * s, 0.0095 * s, 'vermilion', x, yBottom + 0.056 * s, z, 0, ry, 0);
  addBox(ctx, 0.076 * s, 0.006 * s, 0.0115 * s, 'ironDark', x, yBottom + 0.063 * s, z, 0, ry, 0);
  addBox(ctx, 0.054 * s, 0.0055 * s, 0.0075 * s, 'vermilion', x, yBottom + 0.043 * s, z, 0, ry, 0);
  addBox(ctx, 0.008 * s, 0.012 * s, 0.009 * s, 'gold', x, yBottom + 0.046 * s, z, 0, ry, 0);
}

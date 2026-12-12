import { kmPerUnit } from './new-york-shores.js';
import { MathUtils, Quaternion, Vector3 } from 'three';

// The journal coordinate is rounded to two decimals. Use the centre
// of the tower here, with -Z pointing along Pont d'Iéna to Chaillot.
export const paris = { lat: 48.8583, lon: 2.2945, yaw: -.82, km: .72, fadeStart: 1.847, fadeEnd: 2.025 };

// East is -Z in the Porto district. Its surveyed footprints use 0.00155
// scene units per metre. The New York terrain and quays share a
// surveyed coordinate system with the regional water polygons.
const ports = {
  eiffel_tower: paris,
  porto_bridge: { lat: 41.1399, lon: -8.60945, yaw: Math.PI / 2, km: 1 / 1.55, radius: 2.37 },
  statue_liberty: { lat: 40.68925, lon: -74.0445, yaw: 0, km: kmPerUnit, radius: 1.65 }
};
export const harbourOf = model => ports[model] ?? null;

export function harbourFrame(frame, port) {
  if (port?.yaw) frame.premultiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),port.yaw));
  return frame;
}

// Use one eye height, in scene units, for both projections. The city
// occupies a small, growing part of the live globe before filling it.
export function harbourHeight(d, port) {
  if (port === paris) {
    // Integrate a trapezoidal speed curve in log scale. The view spans
    // the full city and then the region before the great-circle turn,
    // without squeezing the last tenfold zoom into the final few frames.
    const ramp = (x, width) => x <= 0 ? 0 : x < width ? .5*x*x/width : x-.5*width;
    const climb = ramp(d-1.71,.14) - ramp(d-2.15,.20);
    return d * Math.exp(6.15 * climb / .47);
  }
  return d * Math.exp(3.28 * MathUtils.smoothstep(d,1.72,2.275) ** 2.25);
}

// At street scale, interpolating UVs across a globe triangle displaces
// the shore by hundreds of metres. Intersect each pixel ray with the
// local sea plane instead. Rows one and two yield east and north in km
// after the perspective divide by row three.
export function harbourProjection(out, port, local, distance, viewport) {
  const m = local.matrixWorld.elements, p = local.projectionMatrix.elements;
  const {x,y,z} = local.position;
  const k = port.km * harbourHeight(distance, port) / local.position.length();
  const c = Math.cos(port.yaw), s = Math.sin(port.yaw);
  const e = out.elements;
  function column(i,u,v,w) {
    const dx = m[0]*u + m[4]*v + m[8]*w;
    const dy = m[1]*u + m[5]*v + m[9]*w;
    const dz = m[2]*u + m[6]*v + m[10]*w;
    const a = k*(x*dy-y*dx), b = k*(z*dy-y*dz);
    e[i] = c*a - s*b;
    e[i+1] = -s*a - c*b;
    e[i+2] = dy;
  }
  column(0,2/(viewport.x*p[0]),0,0);
  column(3,0,2/(viewport.y*p[5]),0);
  column(6,(p[8]-1)/p[0],(p[9]-1)/p[5],-1);
  return out;
}

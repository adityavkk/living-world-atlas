import { kmPerUnit } from './new-york-shores.js';
import { MathUtils, Quaternion, Vector3 } from 'three';

// East is -Z in the Porto district. Its surveyed footprints use 0.00155
// scene units per metre. The New York terrain and quays share a
// surveyed coordinate system with the regional water polygons.
const ports = {
  porto_bridge: { lat: 41.1399, lon: -8.60945, yaw: Math.PI / 2, km: 1 / 1.55 },
  statue_liberty: { lat: 40.68925, lon: -74.0445, yaw: 0, km: kmPerUnit }
};
export const harbourOf = model => ports[model] ?? null;

export function harbourFrame(frame, port) {
  if (port?.yaw) frame.premultiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),port.yaw));
  return frame;
}

// Use one eye height, in scene units, for both projections. The city
// occupies a small, growing part of the live globe before filling it.
export function harbourHeight(d) {
  return d * Math.exp(3.28 * MathUtils.smoothstep(d,1.72,2.275) ** 2.25);
}

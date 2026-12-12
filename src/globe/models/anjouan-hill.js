// The explorer samples this same surface under the ylang-ylang groves.
// Coordinates are local to the unscaled model before the atlas transform.
export function anjouanHill(x,z) {
  const a = x + 0.008 + z * 0.19;
  const b = z + 0.036 + x * 0.08;
  const d = Math.hypot(a, b * 0.96);
  const ridge = 0.012 * Math.sin(53*x + 16*z) + 0.007 * Math.sin(67*z - 14*x);
  const t = Math.max(0, Math.min(1, (d-0.071) / (0.086 + ridge + 0.13*b)));
  return 0.013 + 0.082 * (1 - t*t*(3 - 2*t));
}

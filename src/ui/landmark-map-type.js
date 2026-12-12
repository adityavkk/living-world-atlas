import { Matrix4, Vector3, MathUtils } from 'three';
import { latLonToVec3 } from '../globe/globe-engine.js';

// The administrative index is part of the atlas's offline cache. Labels
// stay vector sharp as the camera moves beyond the imagery's native scale.
let index;
function subdivisions() {
  if (!index) index = fetch('./data/admin1-index.json').then(r => r.ok ? r.json() : []).then(rows =>
    rows.map(([name, , lat, lon]) => ({ name, point: latLonToVec3(lat, lon, 10) }))).catch(() => []);
  return index;
}

export function mapType(host, world, countries) {
  const capitals = countries.filter(c => Number.isFinite(c.capitalLat) && Number.isFinite(c.capitalLon) && c.capital)
    .map(c => ({ name: c.capital, point: latLonToVec3(c.capitalLat, c.capitalLon, 10), capital: true }));
  const p = new Vector3(), eye = new Vector3(), view = new Matrix4(), last = new Matrix4();
  const pool = [];
  let regions = [], dirty = true, previousReserved;
  subdivisions().then(rows => { regions = rows; dirty = true; });
  return (enabled, reserved) => {
    const { camera, earth, width, height, distance } = world;
    const alpha = world.free ? 1 : MathUtils.smoothstep(distance, 1.94, 2.06);
    if (!enabled || distance > 5.5 || alpha <= 0 || !earth.visible) {
      host.hidden = true;
      return;
    }
    view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(earth.matrixWorld);
    if (!dirty && !host.hidden && view.equals(last) && reserved === previousReserved) return;
    dirty = false;
    previousReserved = reserved;
    last.copy(view);
    host.style.opacity = String(alpha * (1 - MathUtils.smoothstep(distance, 4.6, 5.5)));
    host.hidden = false;
    earth.worldToLocal(eye.copy(camera.position));
    const accepted = [];
    const small = width < 700, limit = small ? 5 : 18;
    function draw({ name, point, capital }) {
      if (point.dot(eye) < 100.1 || !name || name.length > 23) return;
      p.copy(point).applyMatrix4(view);
      const x = (p.x + 1) * width / 2, y = (1 - p.y) * height / 2;
      const w = Math.max(34, name.length * 4.3 + 11);
      if (x < w + 12 || x > width - w - 64 || y < 94 || y > height - (small ? 215 : 142)) return;
      if (reserved?.some(o => Math.abs(x - o.x) < w + 98 && Math.abs(y - o.y + 33) < 58)) return;
      if (accepted.some(o => Math.abs(x - o.x) < o.w + w + 32 && Math.abs(y - o.y) < (small ? 65 : 57))) return;
      const i = accepted.length;
      const label = pool[i] ??= host.appendChild(document.createElement('span'));
      if (label.textContent !== name) label.textContent = name;
      label.className = capital ? 'lx-capital' : '';
      label.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) translate(-50%,-50%)';
      label.hidden = false;
      accepted.push({ x, y, w });
    }
    for (const city of capitals) {
      draw(city);
      if (accepted.length === limit) break;
    }
    if (distance < 2.7 && accepted.length < limit) for (const region of regions) {
      draw(region);
      if (accepted.length === limit) break;
    }
    for (let i = accepted.length; i < pool.length; i++) pool[i].hidden = true;
  };
}

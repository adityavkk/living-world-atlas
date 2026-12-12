import { Matrix4, Vector3, MathUtils } from 'three';
import { latLonToVec3 } from '../globe/globe-engine.js';

// The administrative index is part of the atlas's offline cache. Labels
// stay vector sharp as the camera moves beyond the imagery's native scale.
// A sparse set of water labels fills the gaps between regional names.
// They share the same projection, horizon test and exclusion boxes as cities.
const waters = [
  ['English Channel',50.02,-1.93],['North Sea',56,3],['Bay of Biscay',45.4,-5.4],
  ['Mediterranean Sea',36.3,18.4],['Baltic Sea',57,19.9],['Adriatic Sea',42.5,16.3],
  ['Black Sea',43.1,34.7],['Caspian Sea',41.5,50.8],['Red Sea',20.7,38.3],
  ['Arabian Sea',14,65],['Bay of Bengal',14,89],['South China Sea',14,114],
  ['Philippine Sea',20,132],['Sea of Japan',40,135],['Coral Sea',-17,155],
  ['Tasman Sea',-38,160],['Arafura Sea',-9,136],['Java Sea',-5,112],
  ['Caribbean Sea',15,-75],['Gulf of Mexico',24,-90],['Gulf of Alaska',55,-146],
  ['Hudson Bay',59,-86],['Labrador Sea',58,-54],['Norwegian Sea',67,2],
  ['Bering Sea',57,-177],['North Pacific',29,-155],['South Pacific',-26,-130],
  ['North Atlantic',36,-38],['South Atlantic',-22,-15],['Indian Ocean',-17,78],
  ['Gulf of Guinea',1,2],['Andaman Sea',10,96],['Barents Sea',75,40]
].map(([name,lat,lon])=>({name,point:latLonToVec3(lat,lon,10),water:true}));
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
    // Reserve projected dots as well as their leader labels. All 988
    // positions are cached per view by the same projection used for picking.
    world.projectMarkers();
    const points=world.projections;
    const masked=world.dots.geometry.getAttribute('occluded').array;
    const dots=[];
    for(let i=0;i<masked.length;i++) {
      const x=points[2*i], y=points[2*i+1];
      if ((!masked[i] || i===world.index) && x>=0 && x<width && y>=0 && y<height) dots.push({x,y});
    }
    const accepted = [];
    const small = width < 700, limit = small ? 5 : 18;
    function draw({ name, point, capital, water }) {
      if (point.dot(eye) < 100.1 || !name || name.length > 23) return;
      p.copy(point).applyMatrix4(view);
      const x = (p.x + 1) * width / 2, y = (1 - p.y) * height / 2;
      const w = Math.max(34, name.length * 4.3 + 11);
      if (x < w + 12 || x > width - w - 64 || y < 94 || y > height - (small ? 215 : 142)) return;
      if (dots.some(o=>Math.abs(x-o.x)<w+15 && Math.abs(y-o.y)<24)) return;
      if (reserved?.some(o => Math.abs(x - o.x) < w + 98 && Math.abs(y - o.y + 33) < 58)) return;
      if (accepted.some(o => Math.abs(x - o.x) < o.w + w + 32 && Math.abs(y - o.y) < (small ? 65 : 57))) return;
      const i = accepted.length;
      const label = pool[i] ??= host.appendChild(document.createElement('span'));
      if (label.textContent !== name) label.textContent = name;
      label.className = capital ? 'lx-capital' : water ? 'lx-water' : '';
      label.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) translate(-50%,-50%)';
      label.hidden = false;
      accepted.push({ x, y, w });
    }
    for (const water of waters) {
      draw(water);
      if (accepted.length === (small ? 1 : 3)) break;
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

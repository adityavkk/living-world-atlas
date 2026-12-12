// Reproject on every camera change, including the fast zoom to ground.
// Reserve room for controls
// and show one clickable label per area, with a count for overlapping sites.
export function regionLabels(host, world, sites) {
  let lastWidth, lastHeight;
  const camera = world.camera;
  const inverse = camera.matrixWorldInverse.clone();
  const projection = camera.projectionMatrix.clone();
  const rotation = world.earth.quaternion.clone();
  const pool = [];
  let active;
  const mask = world.dots.geometry.getAttribute('occluded');
  return (visible) => {
    if (!visible) {
      if (!host.hidden) {
        mask.array.fill(0);
        mask.needsUpdate = true;
        host.hidden = true;
      }
      return;
    }
    if (!host.hidden && world.width === lastWidth && world.height === lastHeight &&
        inverse.equals(camera.matrixWorldInverse) &&
        projection.equals(camera.projectionMatrix) && rotation.equals(world.earth.quaternion)) return active;
    host.hidden = false;
    lastWidth = world.width;
    lastHeight = world.height;
    inverse.copy(camera.matrixWorldInverse);
    projection.copy(camera.projectionMatrix);
    rotation.copy(world.earth.quaternion);
    const { width, height } = world;
    world.projectMarkers();
    const candidates = [];
    const w = width < 700 ? 128 : 176;
    for (let i = 0; i < sites.length; i++) {
      const x = world.projections[2 * i], y = world.projections[2 * i + 1];
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < w / 2 || x > width - w / 2 - 8 ||
          y < world.topInset + 74 || y > height - world.bottomInset) continue;
      candidates.push({ x, y, i, distance: (x - width / 2) ** 2 + (y - height / 2) ** 2 });
    }
    const accepted = [];
    candidates.sort((a, b) => a.distance - b.distance);
    for (const c of candidates) {
      if (accepted.some(o => Math.abs(o.x - c.x) < w + 8 && Math.abs(o.y - c.y) < 72)) continue;
      const index = accepted.length;
      if (!pool[index]) {
        const button = document.createElement('button');
        button.type = 'button';
        host.append(button);
        pool.push(button);
      }
      const button = pool[index];
      const hits = world.hits(c.x, c.y, true);
      const site = sites[c.i];
      const count = hits.length > 1 ? ' +' + (hits.length - 1) : '';
      const name = site.landmark.name.split(/ & | \(| – |, /)[0];
      const limit = (width < 700 ? 24 : 36) - count.length;
      const words = name.split(' ');
      while (words.length > 1 && words.join(' ').length > limit) words.pop();
      if (words.length > 1 && /^(of|the|and|at|de|del|in)$/i.test(words.at(-1))) words.pop();
      const caption = words.join(' ') + count;
      if (button.textContent !== caption) button.textContent = caption;
      button.title = site.landmark.name + ', ' + site.country.name;
      button.setAttribute('aria-label', site.landmark.name + ', ' + site.country.name + count);
      button.dataset.region = c.i;
      button.style.left = c.x + 'px';
      button.style.top = c.y + 'px';
      button.hidden = false;
      accepted.push(c);
      if (accepted.length >= (width < 700 ? 3 : 7)) break;
    }
    for (let i = accepted.length; i < pool.length; i++) pool[i].hidden = true;
    // Keep every site in the CPU pick list. The GPU only draws a single
    // representative of a tight cluster and skips dots behind the labels.
    const spacing = Math.min(21, world.distance * 3);
    const displayed = accepted.slice();
    mask.array.fill(0);
    for (const c of candidates) {
      if (accepted.includes(c)) continue;
      const hidden = accepted.some(o => Math.abs(o.x - c.x) < w / 2 && c.y < o.y - 5 && c.y > o.y - 68) ||
        displayed.some(o => (o.x - c.x) ** 2 + (o.y - c.y) ** 2 < spacing ** 2);
      if (hidden) mask.array[c.i] = 1;
      else displayed.push(c);
    }
    mask.needsUpdate = true;
    active = accepted;
    return active;
  };
}

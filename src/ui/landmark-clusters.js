// Group within a screen-space radius, keeping the active landmark separate.
// The markers are drawn over the canvas so dragging a count still turns Earth.
export function clusterSites(points, width, height, selected, spacing) {
  const groups = [];
  const cells = new Map();
  const stride = Math.ceil(width / spacing) + 4;
  for (let i = 0; i < points.length / 2; i++) {
    if (i === selected) continue;
    const x = points[i * 2], y = points[i * 2 + 1];
    if (!(x >= 0 && x <= width && y >= 0 && y <= height)) continue;
    const cell = Math.floor(y / spacing) * stride + Math.floor(x / spacing);
    let nearest, distance = spacing ** 2;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const group = cells.get(cell + dy * stride + dx);
      if (!group) continue;
      for (const c of group) {
        const d = (x - c.x) ** 2 + (y - c.y) ** 2;
        if (d < distance) { nearest = c; distance = d; }
      }
    }
    if (nearest) nearest.hits.push({ index: i, d: distance });
    else {
      const c = { x, y, hits: [{ index: i, d: 0 }] };
      groups.push(c);
      if (!cells.has(cell)) cells.set(cell, []);
      cells.get(cell).push(c);
    }
  }
  return groups;
}

export function globeClusters(host, world) {
  const pool = [];
  const mask = world.dots.geometry.getAttribute('occluded');
  const last = world.viewKey.clone();
  // The camera can still be easing when a badge is pressed. Projecting
  // again creates fresh hit arrays, so retain the landmark IDs for the
  // open chooser and compare membership across those frames.
  let selected = null;
  function matches(hits) {
    return !!selected && hits.length === selected.size && hits.every(hit => selected.has(hit.index));
  }
  let shown = [];
  function draw(enabled) {
    if (!enabled) {
      if (!host.hidden) {
        mask.array.fill(0);
        mask.needsUpdate = true;
        host.hidden = true;
        shown = [];
      }
      return;
    }
    world.projectMarkers();
    if (!host.hidden && last.equals(world.viewKey)) return;
    host.hidden = false;
    last.copy(world.viewKey);
    const { width, height, index, projections, horizonPixels } = world;
    // At whole-Earth scale, group cities into larger territories. Restore
    // finer picking progressively as the viewer approaches a continent.
    const orbit = Math.min(1, Math.max(0, (world.distance - 8) / (world.far - 8)));
    const spacing = width < 720 ? 30 + 9*orbit : 26 + 21*orbit;
    const groups = clusterSites(projections, width, height, index, spacing);
    const u = projections[2 * index], v = projections[2 * index + 1];
    mask.array.fill(0);
    shown = [];
    for (const group of groups) {
      const { x, y, hits } = group;
      if (hits.length < 2) continue;
      for (const hit of hits) mask.array[hit.index] = 1;
      // Keep the gold return pin unobstructed. Offset the badge only when
      // it would otherwise cover that pin.
      if (Math.hypot(x-u,y-v) < 20) {
        const a = Math.atan2(y-v, x-u);
        group.x = u + 20 * Math.cos(a);
        group.y = v + 20 * Math.sin(a);
      }
      // At the limb keep just one point per group. All sites remain
      // pickable via the original projected centres as the globe turns.
      const inset = horizonPixels - Math.hypot(group.x - width / 2, group.y - height / 2);
      if (inset < 14) {
        mask.array[hits[0].index] = 0;
        continue;
      }
      const i = shown.length;
      const el = pool[i] ??= host.appendChild(document.createElement('span'));
      el.hidden = false;
      el.classList.toggle('lx-selected', matches(hits));
      el.style.opacity = String(Math.min(1, (inset - 12) / 16));
      const count = String(hits.length);
      if (el.textContent !== count) el.textContent = count;
      el.style.transform = 'translate(' + Math.round(group.x) + 'px,' + Math.round(group.y) + 'px) translate(-50%,-50%)';
      shown.push(group);
    }
    for (let i = shown.length; i < pool.length; i++) pool[i].hidden = true;
    mask.needsUpdate = true;
  }
  function pick(x, y, touch) {
    const { projections: p, index } = world;
    let best = Math.min(touch ? 22 : 12, Math.hypot(x - p[2*index], y - p[2*index+1]));
    let hits;
    for (const c of shown) {
      const distance = Math.hypot(x - c.x, y - c.y);
      if (distance < best) { best = distance; hits = c.hits; }
    }
    return hits;
  }
  function highlight(hits) {
    selected = hits && new Set(hits.map(hit => hit.index));
    pool.forEach((el,i) => el.classList.toggle('lx-selected', !!shown[i] && matches(shown[i].hits)));
  }
  return { draw, pick, highlight };
}

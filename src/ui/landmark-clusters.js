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
  const anchor=host.appendChild(document.createElement('div'));
  anchor.className='lx-orbit-anchor';
  const mask = world.dots.geometry.getAttribute('occluded');
  const last = world.viewKey.clone();
  let lastWidth, lastHeight, lastIndex;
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
    if (!host.hidden && lastWidth === world.width && lastHeight === world.height &&
        lastIndex === world.index && last.equals(world.viewKey)) return;
    host.hidden = false;
    last.copy(world.viewKey);
    const { width, height, index, projections, horizonPixels } = world;
    lastWidth = width;
    lastHeight = height;
    lastIndex = index;
    // At whole-Earth scale, group cities into larger territories. Restore
    // finer picking progressively as the viewer approaches a continent.
    const orbit = Math.min(1, Math.max(0, (world.distance - 8) / (world.far - 8)));
    const spacing = width < 720 ? 32 + 14*orbit : 28 + 29*orbit;
    const groups = clusterSites(projections, width, height, index, spacing);
    const u = projections[2 * index], v = projections[2 * index + 1];
    // A small set of count badges leaves coastlines and night lights
    // legible at planetary altitude. Smaller groups stay interactive.
    const major=new Set();
    const limit=Math.round((width<720?4:7)+(1-orbit)*20);
    const ranked=groups.filter(g=>g.hits.length>2).sort((a,b)=>b.hits.length-a.hits.length);
    for(const g of ranked){
      if(major.size>=limit)break;
      if(horizonPixels-Math.hypot(g.x-width/2,g.y-height/2)<20)continue;
      if([...major].some(c=>Math.hypot(c.x-g.x,c.y-g.y)<spacing*1.48))continue;
      major.add(g);
    }
    const name=world.sites[index]?.country.name ?? '';
    const labelWidth=name.length*7+18;
    anchor.hidden=!(orbit>.42 && v>107 && u>labelWidth/2 && u<width-labelWidth/2 &&
      horizonPixels-Math.hypot(u-width/2,v-height/2)>45);
    if(!anchor.hidden){
      if(anchor.textContent!==name)anchor.textContent=name;
      anchor.style.transform='translate('+Math.round(u)+'px,'+Math.round(v-24)+'px) translate(-50%,-100%)';
      if(groups.some(g=>g.hits.length>1 && Math.abs(g.x-u)<labelWidth*.5+10 && Math.abs(g.y-v+33)<19))anchor.hidden=true;
    }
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
        group.x = Math.max(15, Math.min(width-15, group.x));
        group.y = Math.max(world.topInset+13, Math.min(height-world.bottomInset-13, group.y));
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
      el.classList.toggle('lx-small-cluster', !major.has(group));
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
    let best = touch ? 22 : 14;
    if (index >= 0) best = Math.min(best, Math.hypot(x - p[2*index], y - p[2*index+1]));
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

// The marker layer is optional. Use the same catalogue even when the
// user is simply looking at the satellite imagery, with no journal open.
const radians = Math.PI / 180;
const rangeKm = 85;
const maxChordSquared = 4 * Math.sin(rangeKm / (2 * 6371)) ** 2;

function direction({lat, lon}) {
  const r = Math.cos(lat * radians);
  return [r * Math.cos(lon * radians), Math.sin(lat * radians), r * Math.sin(lon * radians)];
}

export function scenePicker(sites) {
  // Chord distances rank points on the sphere without a longitude seam.
  const points = sites.map(site => direction(site.landmark));
  return (focus, selected) => {
    if (!focus || !Number.isFinite(focus.lat) || !Number.isFinite(focus.lon)) return null;
    const [x,y,z] = direction(focus);
    let best = null, limit = maxChordSquared;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const d = (x-p[0])**2 + (y-p[1])**2 + (z-p[2])**2;
      // Several sights share a single pin, e.g. the Vatican. Prefer
      // the journal's choice on ties, otherwise use the first sight.
      if (d < limit || (d === limit && selected?.iso2 === sites[i].country.iso2 &&
          selected.index === sites[i].index)) {
        limit = d;
        best = sites[i];
      }
    }
    return best;
  };
}

// Measure intent in zoom distance, not event counts. A slow trackpad and
// a fast pinch should cross the boundary with the same amount of travel.
export function sceneZoomIntent() {
  let last, time, travel;
  return (site, overflow, now) => {
    if (!site || overflow <= 0) {
      last = null;
      return false;
    }
    if (site !== last || now - time > 400) travel = 0;
    last = site;
    time = now;
    travel += overflow;
    if (travel < .035) return false;
    last = null;
    return true;
  };
}

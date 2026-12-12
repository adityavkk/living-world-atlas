// A country can have several monuments at the same coordinates. Resolve
// only residual overlaps after the border-aware pass. Coordinates in the
// catalogue and the picker never change. The offsets apply to the 3D icons.
const degree = Math.PI / 180;
const footprint = pin => Math.max(.152, pin.modelRadius);
const maxOffset = pin => (pin.isAnchored ? .15 : .35) * degree;

export function spaceLandmarkPins(pins, scale, radius) {
  const spacing = 1.29 * scale / radius; // Includes the 1.24 selection pulse.
  const span = pin => spacing * footprint(pin) * pin.pairScale;
  const clusters = [];
  const visited = new Set();
  for (const first of pins) {
    if (visited.has(first)) continue;
    const group = [first];
    visited.add(first);
    for (const a of group) for (const b of pins) {
      if (!visited.has(b) && a.dir.distanceTo(b.dir) < span(a) + span(b)) {
        visited.add(b);
        group.push(b);
      }
    }
    if (group.length > 1) clusters.push(group);
  }
  for (const group of clusters) {
    // Preserve the capital first. Choose the closest vacant point in
    // increasingly distant rings, reducing only this group's size if needed.
    const fixed = pins.filter(p => !group.includes(p));
    group.sort((a,b) => maxOffset(a) - maxOffset(b) || a.idx - b.idx);
    const original = group.map(p => p.pairScale);
    const trial = group.map(p => p.dir.clone());
    const east = firstAxis(group[0].origDir);
    const north = east.clone().crossVectors(group[0].origDir,east);
    for (let factor = 1; factor >= .1; factor *= .9) {
      group.forEach((p,i) => { p.pairScale = original[i]*factor; });
      const placed = group.every((pin,i) => {
        const candidate = trial[i];
        function fits() {
          for (const p of fixed) if (candidate.distanceTo(p.dir) < span(p)+span(pin)) return false;
          for (let j=0; j<i; j++) if (candidate.distanceTo(trial[j]) < span(group[j])+span(pin)) return false;
          return true;
        }
        candidate.copy(pin.dir);
        if (fits()) return true;
        for (let ring=0; ring<=12; ring++) {
          const r = Math.tan(maxOffset(pin)*ring/12);
          for (let j=0; j<=ring*4; j++) {
            const a = j * 2 * Math.PI / (ring*4+1);
            candidate.copy(pin.origDir).addScaledVector(east,r*Math.cos(a))
              .addScaledVector(north,r*Math.sin(a)).normalize();
            if (fits() && candidate.angleTo(pin.origDir)<=maxOffset(pin)+1e-9) return true;
          }
        }
        return false;
      });
      if (placed) {
        group.forEach((p,i) => p.dir.copy(trial[i]));
        break;
      }
    }
  }
}

function firstAxis(dir) {
  const axis = dir.clone();
  if (Math.abs(dir.y) > .99) axis.set(1,0,0);
  else axis.set(0,1,0);
  return axis.cross(dir).normalize();
}

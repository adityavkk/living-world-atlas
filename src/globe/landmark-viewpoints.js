// Camera studies in site coordinates. Zoom is a distance, angles are
// radians, and the last three values give the sight line's focal point.
const views = [
 ['Venice Grand Canal', .402,-.064,-.20,.005,.098,.018],
 ['Ribeira Waterfront',.31,.056,.12,0,.057,0],
 ['Museum of Islamic Art', .265,-.095,.54, .009,.055,.031],
 ['Eiffel Tower',.548,-.085,.23, 0,.142,0],
 ['Nyhavn', .224,.013,-1.28,0,.037,.03],
 ['St. George’s Cathedral',.255,-.035,-.21,0,.068,0],
 ['Old Tbilisi',.212,.11,-.32,0,.06,.015],
 ['Varanasi River',.317,.01,.54,0,.066,.03],
];

export function scenicView(name) {
  const match = views.find(([title]) => name.includes(title));
  if (!match) return null;
  const [, distance, pitch, yaw, x, y, z] = match;
  return { distance, pitch, yaw, x, y, z };
}

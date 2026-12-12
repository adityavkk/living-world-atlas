// Camera studies in site coordinates. Zoom is a distance, angles are
// radians, and the last three values give the sight line's focal point.
const views = [
 ['Brandenburg Gate',.335,-.097,.02,0,.097,0],
 ['Kuala Lumpur Petronas',.536,-.136,-.33,0,.177,0],
 ['Burj Khalifa',.594,-.16,.33,-.009,.191,0],
 ['Astana Bayterek',.401,-.045,-.23,.01,.122,.02],
 ['Icehotel',.248,.014,-.17,0,.045,.035],
 ['Parthian Fortresses of Nisa',.295,.31,-.42,0,.073,.026],
 ['Sidi Bou Said',.314,.04,-.65,0,.088,0],
 ['Bissau Velho',.255,.047,.54,0,.044,.01],
 ['Rotorua &',.316,.092,-.19,0,.088,.019],
 ['Etosha National',.281,.084,.13,0,.047,.026],
 ['Venice Grand Canal', .402,-.064,-.20,.005,.098,.018],
 ['Ribeira Waterfront',.31,.056,.12,0,.057,0],
 ['Museum of Islamic Art', .265,-.095,.54, .009,.055,.031],
 ['Eiffel Tower',.548,-.085,.23, 0,.142,0],
 ['Nyhavn', .224,.013,-1.28,0,.037,.03],
 ['St. George’s Cathedral',.313,-.035,-.21,0,.091,0],
 ['Old Tbilisi',.212,.11,-.32,0,.06,.015],
 ['Varanasi River',.339,.01,.54,0,.077,.03],
];

export function scenicView(name) {
  const match = views.find(([title]) => name.includes(title));
  if (!match) return null;
  const [, distance, pitch, yaw, x, y, z] = match;
  return { distance, pitch, yaw, x, y, z };
}

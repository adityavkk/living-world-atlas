// Camera studies in site coordinates. Zoom is a distance, angles are
// radians, and the last three values give the sight line's focal point.
const views = [
 ['Amsterdam 17th',.256,.034,-.73,.012,.066,.018],
 ['Historic Canals & Belfry',.354,.061,.49,0,.113,.01],
 ['Thimphu Tashichho',.317,.075,-.27,.008,.085,0],
 ['Basilique Sainte-Anne',.399,.015,-.45,0,.112,0],
 ['Opéra & Place du Casino',.293,.037,.36,0,.064,0],
 ['Reykjavík Old Harbour',.471,-.126,.34,0,.146,0],
 ['Tokyo Imperial Palace',.288,.047,.44,.006,.061,.045],
 ['Pristina National Library',.318,.057,.26,0,.059,.046],
 ['Baščaršija Historic',.329,.063,-.32,.012,.099,.033],
 ['Vaduz Städtle',.393,.164,-.33,.027,.084,-.031],
 ['Bran Castle',.418,.135,.52,0,.115,0],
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

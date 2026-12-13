import { crossingZ } from './landmark-scramble.js';
// Camera studies in site coordinates. Zoom is a distance, angles are
// radians, and the last three values give the sight line's focal point.
const views = [
 ['León Cathedral',.283,.098,.208,0,.057,.055],
 ['Sacred City of Kandy',.298,.129,.28,.012,.064,.024],
 ['Jesuit Missions of La Santísima Trinidad',.231,.14,-.24,0,.039,-.025],
 ['Mount Damavand',.39,.07,-.67,.008,.103,.012],
 ['Durmitor National Park',.167,.093,.095,-.016,.068,.025],
 ['Bollenstreek Tulip',.298,.218,.35,0,.054,.016],
 ['Alto Douro',.337,.296,-.72,0,.055,.032],
 ['Manuel Antonio',.179,.143,.18,-.022,.055,.008],
 ['Kinabatangan River',.313,.177,-.19,-.009,.073,.03],
 ['Tiwai Island',.211,.178,.33,-.009,.047,.017],
 ['SGang Gwaay',.283,.1,.49,-.007,.067,.005],
 ['Dja Faunal',.358,.197,.43,.009,.098,.004],
 ['Volcanoes National Park (Virunga',.12,.069,-.086,-.002,.034,.076],
 ['Atacama Desert',.261,.123,-.34,0,.054,.054],
 ['Wadi Rum',.337,.14,.27,-.006,.053,.054],
 ['To-Sua Ocean',.352,.724,.86,.03,.05,.014],
 ['Gros Piton & Petit Piton',.412,.16,-.22,0,.057,.015],
 ['Petrovaradin Fortress',.56,.301,2.29,-.038,.046,.122],
 ['Guaita Fortress',.395,.13,-.61,-.018,.102,.026],
 ['Cesta Tower',.363,.18,.77,0,.082,.012],
 ['Spiš Castle',.43,.24,.66,0,.071,.015],
 ['Kuressaare Episcopal',.369,.265,-.24,0,.075,.032],
 ['Kronborg Castle',.373,.226,-.218,.004,.063,.04],
 ['Gravensteen Castle',.373,.195,.71,.037,.055,.019],
 ['Gauja National Park',.645,.276,1.78,-.067,.019,-.182],
 ['Mir Castle Complex',.454,.169,-3.02,-.039,.031,-.108],
 ['Malbork Teutonic',.588,.265,-1.12,-.02,.067,.074],
 ['Royal Hill of Ambohimanga',.304,.67,-.34,0,.062,.025],
 ['Odesa Opera Theatre',.598,.37,.31,.024,.036,.073],
 ['Ségou Niger Riverfront',.305,.082,.39,.01,.051,.037],
 ['Taipei 101',.215,.059,0,-.17,.056,.041],
 ['Venetian Walls & Old Town of Nicosia',.164,.345,-.454,.003,.046,-.011],
 ['Maputo Central Railway',.33,.058,.18,0,.067,.01],
 ['Lekki Conservation Centre',.257,.068,-.48,.011,.055,.012],
 ['Chișinău Cathedral Park',.291,.19,-.316,0,.063,.018],
 ['Phnom Penh Royal Palace',.362,.122,-.42,.003,.106,0],
 ['Muscat Mutrah',.443,.106,.42,0,.114,-.01],
 ['State Hermitage',.225,.132,.42,.004,.052,-.02],
 ['Minsk Upper Town',.334,.157,-.21,0,.068,.012],
 ['Beirut Corniche',.376,.056,.42,.004,.055,.014],
 ['Piazza della Libertà',.371,.096,-.31,.008,.089,.023],
 ['Warsaw Rebuilt',.334,.118,.26,.018,.073,.02],
 ['Old City of Bern',.362,.08,.038,0,.08,.01],
 ['Rynok Square of Lviv',.314,.13,-.075,0,.063,.01],
 ['Historic Istanbul',.482,.038,1.47,0,.089,.004],
 ['Grand Palace & Wat Arun',.336,.102,-.34,.108,.072,-.541],
 ['Mindelo Bay',.32,.066,.44,-.017,.053,.018],
 ['Bata Atlantic',.317,.04,-.53,0,.075,0],
 ['Juba White Nile',.31,.041,-.31,0,.045,.021],
 ['Dili Waterfront',.32,.031,.26,.036,.14,-.01],
 ['Tartu University',.331,.106,.32,-.025,.063,.009],
 ['Sighișoara Medieval',.337,.16,.23,.006,.093,.035],
 ['Prizren Old Stone',.298,.103,.045,.01,.069,.014],
 ['Skopje Old Bazaar',.36,.095,-.175,.015,.057,.018],
 ['Zadar Sea Organ',.388,.088,-.52,.006,.07,.011],
 ['Belgrade Fortress',.709,.395,-2.39,-.155,.069,-.059],
 ['Gardens by the Bay',.452,.055,.46,0,.123,0],
 ['Old Rauma',.293,.111,-.43,0,.064,.026],
 ['Art Nouveau District of Riga',.358,.136,-.33,.002,.083,0],
 ['Český Krumlov',.414,.21,-.44,.005,.086,0],
 ['Skanderbeg Square',.367,.101,.33,.004,.079,.026],
 ['White City of Tel Aviv',.366,.156,-.235,0,.067,.014],
 ['Phoenix Islands',.312,.16,.87,0,.025,.012],
 ['Historic City of Vigan',.271,.039,-.14,0,.052,.022],
 ['Bangui Oubangui',.314,.084,-.28,-.012,.058,.035],
 ['Khor Al Adaid',.275,.45,-2.81,.009,.014,.052],
 ['Taj Mahal',.416,.006,-.21,0,.075,.061],
 ['Prado Museum',.308,.14,-.46,0,.065,.02],
 ['Hungarian Parliament',.88,.36,-1.4,.074,.085,.28],
 ['Historic Jeddah',.241,-.02,0,.015,.07,.01],
 ['Shangani Old Quarter',.298,.047,.38,0,.053,.04],
 ['Gyeongbokgung',.376,.06,-.57,0,.115,.025],
 ['Amman Citadel',.385,.217,-.69,-.008,.085,.018],
 ['Bryggen Hanseatic',.292,.08,-.63,.01,.062,.028],
 ['Ljubljana Triple',.274,.113,-.127,0,.053,.01],
 ['Amsterdam 17th',.297,.107,-.73,.012,.066,.018],
 ['Historic Canals & Belfry',.354,.061,.49,0,.113,.01],
 ['Thimphu Tashichho',.317,.075,-.27,.008,.085,0],
 ['Basilique Sainte-Anne',.399,.015,-.45,0,.112,0],
 ['Opéra & Place du Casino',.398,.242,.16,.044,.053,-.027],
 ['Reykjavík Old Harbour',.471,-.126,.34,0,.146,0],
 ['Tokyo Imperial Palace',.161,.273,-.093,0,.038,crossingZ-.011],
 ['Pristina National Library',.315,.197,.057,-.012,.048,.043],
 ['Baščaršija Historic',.329,.063,-.32,.012,.099,.033],
 ['Vaduz Städtle',.442,.138,-.33,.034,.094,-.031],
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

// Offer the same control at every stop. With no authored camera, choose
// a three-quarter angle on the other side of the arrival axis.
export function alternateView(model, land, focusHeight, focusZ) {
  const yaw = land.bearing + (land.bearing > 0 ? -.87 : .87);
  const flat = model.topY < .115;
  return {
    distance: Math.max(.31, model.radius * 2.15, model.topY * 1.51),
    pitch: flat ? .48 : land.district ? .112 : .19, yaw,
    x: 0, y: focusHeight, z: focusZ
  };
}

// As the frame narrows, look along the rivers to keep both Ušće towers
// and the tip of Kalemegdan clear of the controls on the right.
export function riverFraming(aspect, scenic) {
  const t = Math.min(1, Math.max(0, (1.31 - aspect) / .77));
  if (scenic) return {
    ...scenic, x: scenic.x + (-.231 - scenic.x) * t, z: scenic.z + .026 * t,
    y: scenic.y - .022*t, pitch: scenic.pitch + .432 * t, yaw: scenic.yaw + (-1.946 - scenic.yaw) * t,
    distance: Math.max(scenic.distance, Math.min(1.14, 1.044 / aspect))
  };
  return { x: -.05 - .151 * t, bearingOffset: -.695 * t, distance: Math.max(.731, Math.min(1.14, .96 / aspect)) };
}

export function fitViewpoint(pose, aspect, land, id) {
  if (pose.city) {
    // Look further down the span on tall screens. Keep both portals
    // clear of the near bank and both wings of the monastery in frame.
    const narrow = Math.max(0, Math.min(1, (.96 - aspect) / .5));
    const widen = { brooklyn: .54, pilar: .60, lodges: .47, mosque: 1.20, 'agra-fort': 1.08, chaillot: 1.74, etoile: .57 };
    return { ...pose, distance: pose.distance * (1 + narrow * (widen[pose.id] ?? .34)),
      yaw: pose.yaw + (pose.id === 'brooklyn' ? .11 : pose.id === 'chaillot' ? -.31 : 0) * narrow,
      pitch: pose.pitch + ({chaillot: .21, mosque: .24}[pose.id] ?? 0) * narrow };
  }
  if (id === 'belgrade_fort') return riverFraming(aspect, pose);
  if (id === 'budapest_parliament') {
    // Look upstream along the river on narrow screens so that Parliament
    // stays below the bridge and Castle Hill recedes into the distance.
    const t = Math.max(0, Math.min(1, (1.48 - aspect) / 1.02));
    return { ...pose, distance: pose.distance + .41*t, yaw: pose.yaw - 1.28*t,
      pitch: pose.pitch + .215*t, x: pose.x + .09*t, y: pose.y - .04*t, z: pose.z - .06*t };
  }
  const distance = land.castle === 'gauja'
    ? Math.max(pose.distance, Math.min(1.35, .62 / aspect))
    : pose.distance * Math.min(1.34, Math.max(1, .62 / aspect));
  return { ...pose, distance };
}

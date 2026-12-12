// Northwest Web Mercator tile of each neighbourhood at zoom 10.
// Used by the illustration build, offline cache and globe projection.
export const arrivalMaps = {
  eiffel_tower: { name: 'paris', x: 516, y: 350 },
  porto_bridge: { name: 'porto', x: 485, y: 381 },
  statue_liberty: { name: 'new-york', x: 299, y: 383 },
  taj_mahal: { name: 'agra', x: 729, y: 427, span: 9 },
  ha_long_bay: { name: 'ha-long', x: 814, y: 449 }
};

export function arrivalURL({name}) {
  return 'assets/textures/' + name + '-arrival.webp';
}

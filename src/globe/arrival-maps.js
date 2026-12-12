// Northwest Web Mercator tile of each neighbourhood at zoom 10.
// Used by the illustration build, offline cache and globe projection.
export const arrivalMaps = {
  eiffel_tower: { name: 'paris', x: 516, y: 350, middle: {x:2072, y:1407, span:4, zoom:12}, detail: {x:8293, y:5633, span:6, zoom:14} },
  porto_bridge: { name: 'porto', x: 485, y: 381, detail: {x:7797, y:6131, span:6, zoom:14} },
  statue_liberty: { name: 'new-york', x: 299, y: 383, detail: {x:2407, y:3077, span:8, zoom:13} },
  taj_mahal: { name: 'agra', x: 729, y: 427, span: 9 },
  ha_long_bay: { name: 'ha-long', x: 814, y: 449 }
};

export function arrivalURL({name}) {
  return 'assets/textures/' + name + '-arrival.webp';
}

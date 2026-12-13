// Northwest Web Mercator tile of each neighbourhood at zoom 10.
// Used by the illustration build, offline cache and globe projection.
export const arrivalMaps = {
  // Packed levels use bottom-left pixel offsets. Keeping them in one
  // response lets us interpolate elevations without waiting for more tiles.
  eiffel_tower: {
    name: 'paris', x: 516, y: 350, pixels:1500,
    middle: {x:2072, y:1407, span:4, zoom:12, pixels:804, offset:[1664,2304]},
    detail: {x:8293, y:5633, span:6, zoom:14, pixels:2304, offset:[1664,0]},
    core: {x:8295.56, y:5635.58, span:1.72, zoom:14, pixels:1664, offset:[0,1500]}
  },
  porto_bridge: {
    name: 'porto', x: 485, y: 381, sourceZoom:11, pixels:1536,
    middle: {x:7793, y:6127, span:14, zoom:14, pixels:1792, offset:[0,1536]},
    detail: {x:7797, y:6131, span:6, zoom:14, pixels:1536, offset:[1536,0]}
  },
  statue_liberty: {
    name:'new-york', x:299, y:383, pixels:960,
    detail:{x:2407, y:3077, span:8, zoom:13, pixels:1536, offset:[960,0]}
  },
  taj_mahal: { name: 'agra', x: 729, y: 427, span: 9 },
  ha_long_bay: { name: 'ha-long', x: 812, y: 447, span: 9 }
};

export function arrivalURL({name}) {
  return 'assets/textures/' + name + '-arrival.webp';
}

// Project normalized survey coordinates into the same rectangles used
// by the offline painter. Sample the mip nearest the camera footprint.
export function chartSample({ pixels, offset }, uv) {
  const [x,y]=offset;
  return `surveyInk(${uv},vec2(${x}.,${y}.),${pixels}.,dims)`;
}

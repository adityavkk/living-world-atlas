// Optional offline illustration build. Install the art dependencies listed
// in prepare-regional-chart.js. No map service is needed at runtime.
// © OpenStreetMap contributors, ODbL 1.0, OpenFreeMap / © OpenMapTiles.
import fs from 'node:fs';
import { arrivalMaps, arrivalURL } from '../src/globe/arrival-maps.js';
import { createRequire } from 'node:module';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';

const require = createRequire(new URL('../.cache/geo/', import.meta.url));
const { createCanvas } = require('@napi-rs/canvas');
const sharp = require('sharp');
const source = JSON.parse(fs.readFileSync('src/data/districts.json')).source;
for (const region of Object.values(arrivalMaps)) await draw(region);

async function draw(region) {
  const cache = '.cache/geo/'+region.name;
  fs.mkdirSync(cache,{recursive:true});
  const side = 300;
  const canvas = createCanvas(5*side,5*side), ctx = canvas.getContext('2d');
  ctx.fillStyle = region.name === 'agra' ? '#b9a46e' : '#88975d';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.lineJoin = ctx.lineCap = 'round';

  for (let y=region.y;y<region.y+5;y++) for(let x=region.x;x<region.x+5;x++) {
    const file = cache+'/'+x+'-'+y+'.pbf';
    if (!fs.existsSync(file)) {
      const url = source.replace('{z}',10).replace('{x}',x).replace('{y}',y);
      const res = await fetch(url,{headers:{'User-Agent':'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas)'}});
      if(!res.ok) throw Error(res.status+' '+url);
      fs.writeFileSync(file,Buffer.from(await res.arrayBuffer()));
    }
    const { layers } = new VectorTile(new Pbf(fs.readFileSync(file)));
    ctx.save();
    ctx.translate((x-region.x)*side,(y-region.y)*side);
    ctx.beginPath();
    ctx.rect(0,0,side,side);
    ctx.clip();
    function trace(name,styles) {
      const layer = layers[name];
      for(let i=0;i<(layer?.length || 0);i++){
        const f = layer.feature(i);
        const style = styles[f.properties.class];
        if(!style || f.type===1)continue;
        const scale=side/layer.extent;
        ctx.beginPath();
        for (const line of f.loadGeometry()) {
          for(let j=0;j<line.length;j++){
            const p=line[j];
            if(j)ctx.lineTo(p.x*scale,p.y*scale);
            else ctx.moveTo(p.x*scale,p.y*scale);
          }
        }
        if (f.type===3) {
          ctx.fillStyle=style;
          ctx.fill('evenodd');
        } else {
          ctx.strokeStyle=style[0];
          ctx.lineWidth=style[1];
          ctx.stroke();
        }
      }
    }
    trace('landuse',{residential:'#c4ab92',neighbourhood:'#c6b6a3',suburb:'#b7a790',
      industrial:'#a1968e',commercial:'#b09376',quarter:'#d3bfa9',cemetery:'#80905f',university:'#be9c7d'});
    trace('landcover',{wood:'#456333',grass:'#849e58',farmland:'#bdba744d'});
    trace('transportation',{rail:['#726253',.8],motorway:['#986e44',3.6],trunk:['#986e44',2.3]});
    trace('transportation',{motorway:['#ffe1a1',2.25],trunk:['#ffdc97',1.45],primary:['#fff0c9',1.4],secondary:['#efe1c7',.95]});
    trace('water',{ocean:'#205373',sea:'#225577',river:'#397ca2',lake:'#3b81a1',pond:'#3b81a1'});
    trace('waterway',{river:['#306895',3.1]});
    ctx.restore();
  }
  await sharp(canvas.toBuffer('image/png')).webp({quality:85}).toFile(arrivalURL(region));
  console.log(region.name);
}

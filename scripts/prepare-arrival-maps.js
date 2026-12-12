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

// Painted field strips under the mapped settlements of the Yamuna plain.
// These suggest cultivation at atlas scale, not surveyed parcel boundaries.
function farmland(ctx, size) {
  let seed = 7812;
  const rand = () => (seed = Math.imul(seed,1664525)+1013904223 >>> 0)/4294967296;
  const palette = ['#847e43','#948f49','#c19256','#ddc888','#9eaa63','#cdb270','#917755'];
  ctx.save();
  ctx.globalAlpha = .52;
  for (let i=0;i<2700;i++) {
    ctx.save();
    ctx.translate(rand()*size,rand()*size);
    ctx.rotate(rand()*Math.PI);
    const w=18+rand()*53;
    for(let y=-24;y<24;) {
      const h=4+rand()*11;
      ctx.fillStyle=palette[Math.floor(rand()*palette.length)];
      ctx.fillRect(-w/2,y,w,h-.7);
      y+=h;
    }
    ctx.restore();
  }
  ctx.restore();
}

async function draw(region) {
  const cache = '.cache/geo/'+region.name;
  fs.mkdirSync(cache,{recursive:true});
  const span = region.span ?? 5;
  const side = Math.min(300,Math.floor(2048/span));
  const canvas = createCanvas(span*side,span*side), ctx = canvas.getContext('2d');
  ctx.fillStyle = region.name === 'agra' ? '#b9a46e' : '#88975d';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  if(region.name==='agra') farmland(ctx,canvas.width);
  ctx.lineJoin = ctx.lineCap = 'round';

  for (let y=region.y;y<region.y+span;y++) for(let x=region.x;x<region.x+span;x++) {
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
    if (region.name==='agra' && layers.place) {
      for(let i=0;i<layers.place.length;i++) {
        const f=layers.place.feature(i);
        const r={city:22,town:5,village:1.35}[f.properties.class];
        if(!r || f.type!==1) continue;
        const [p]=f.loadGeometry()[0];
        const k=side/layers.place.extent;
        const cx=p.x*k,cy=p.y*k;
        if(cx<-2*r || cx>side+2*r || cy<-2*r || cy>side+2*r) continue;
        // Denser ochre quarters at city centres, small roof clusters
        // at village points. Draw roads and waterways over the roofs.
        ctx.save();
        ctx.translate(cx,cy);
        ctx.rotate(-.17);
        const roofs=['#d99661','#bd8662','#efcfa9','#995e45','#ddaf86'];
        for(let j=-Math.floor(r/2);j<=Math.floor(r/2);j++) {
          const extent=Math.floor(.53*r*Math.sqrt(1-(j*2/r)**2));
          const start=Math.round(.16*r*Math.sin(j*.52));
          for(let m=start-extent;m<=start+extent;m++) {
            const code=Math.abs(m*7+j*19+m*j);
            if(code%13===6)continue;
            ctx.fillStyle=roofs[code%roofs.length];
            ctx.fillRect(2*m-1,2*j-.9,1.85,1.66);
          }
        }
        ctx.restore();
      }
    }
    const pen = ['new-york','porto'].includes(region.name) ? .66 : 1;
    trace('transportation',{rail:['#726253',.8*pen],motorway:['#986e44',3.6*pen],trunk:['#986e44',2.3*pen]});
    trace('transportation',{motorway:['#ffe1a1',2.25*pen],trunk:['#ffdc97',1.45*pen],primary:['#fff0c9',1.4*pen],secondary:['#efe1c7',.95*pen]});
    trace('water',{ocean:'#205373',sea:'#225577',river:'#397ca2',lake:'#3b81a1',pond:'#3b81a1'});
    trace('waterway',{river:['#306895',3.1]});
    ctx.restore();
  }
  await sharp(canvas.toBuffer('image/png')).webp({quality:85}).toFile(arrivalURL(region));
  console.log(region.name);
}

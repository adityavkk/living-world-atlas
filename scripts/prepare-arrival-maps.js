// Optional offline illustration build. Install the art dependencies listed
// in prepare-regional-chart.js. No map service is needed at runtime.
// © OpenStreetMap contributors, ODbL 1.0, OpenFreeMap / © OpenMapTiles.
import fs from 'node:fs';
import { arrivalMaps, arrivalURL } from '../src/globe/arrival-maps.js';
import { createRequire } from 'node:module';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';

const require = createRequire(new URL('../.cache/geo/', import.meta.url));
const { createCanvas, Path2D } = require('@napi-rs/canvas');
const sharp = require('sharp');
const source = JSON.parse(fs.readFileSync('src/data/districts.json')).source;
const requested = process.argv.slice(2);
const regions = Object.values(arrivalMaps);
for (const name of requested) {
  if (!regions.some(region => region.name === name)) throw Error('Unknown arrival map ' + name);
}
for (const region of regions) {
  if (!requested.length || requested.includes(region.name)) await draw(region);
}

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

async function draw(input) {
  // Store the regional bounds at z10 for the globe. The source tiles
  // may have finer land cover and a denser street network.
  const zoom = input.zoom ?? input.sourceZoom ?? 10;
  const scale = input.sourceZoom ? 2 ** (zoom - 10) : 1;
  const region = {...input,x:input.x*scale,y:input.y*scale,span:(input.span??5)*scale};
  const cache = '.cache/geo/'+region.name+(zoom === 10 ? '' : '-'+zoom);
  fs.mkdirSync(cache,{recursive:true});
  const span = region.span;
  const compact = region.detail && region.name !== 'paris';
  const seine = zoom>10 && region.name === 'paris';
  const pixels = region.pixels ?? span*Math.min(300,Math.floor(2048/span));
  const side = pixels/span;
  const canvas = createCanvas(pixels,pixels), ctx = canvas.getContext('2d');
  ctx.fillStyle = region.name === 'agra' ? '#b9a46e' : '#88975d';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  if(region.name==='agra') farmland(ctx,canvas.width);
  ctx.lineJoin = ctx.lineCap = 'round';

  for (let y=Math.floor(region.y);y<region.y+span;y++) for(let x=Math.floor(region.x);x<region.x+span;x++) {
    const file = cache+'/'+x+'-'+y+'.pbf';
    if (!fs.existsSync(file)) {
      const url = source.replace('{z}',zoom).replace('{x}',x).replace('{y}',y);
      const res = await fetch(url,{headers:{'User-Agent':'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas)'}});
      if(!res.ok) throw Error(res.status+' '+url);
      fs.writeFileSync(file,Buffer.from(await res.arrayBuffer()));
    }
    const { layers } = new VectorTile(new Pbf(fs.readFileSync(file)));
    ctx.save();
    ctx.translate((x-region.x)*side,(y-region.y)*side);
    ctx.beginPath();
    ctx.rect(-.45,-.45,side+.9,side+.9);
    ctx.clip();
    function trace(name,styles) {
      const layer = layers[name];
      for(let i=0;i<(layer?.length || 0);i++){
        const f = layer.feature(i);
        const style = styles[f.properties.class] ?? styles.other;
        if(!style || f.type===1)continue;
        const scale=side/layer.extent;
        const shape = new Path2D();
        const lines = f.loadGeometry();
        for (const line of lines) {
          for(let j=0;j<line.length;j++){
            const p=line[j];
            if(j)shape.lineTo(p.x*scale,p.y*scale);
            else shape.moveTo(p.x*scale,p.y*scale);
          }
        }
        if (f.type===3) {
          if (seine && name==='building') {
            // The red channel encodes zinc roof pitches. A cool offset
            // eave beneath each footprint gives the blocks relief even
            // when the street is still only a few pixels across.
            const p=lines[0][0];
            const tone=Math.abs((p.x*23+p.y*47)%43);
            ctx.save();
            ctx.translate(2.3*side/384,1.5*side/384);
            ctx.fillStyle='#503c34';
            ctx.fill(shape,'evenodd');
            ctx.restore();
            ctx.fillStyle='rgb('+(131+tone)+',78,55)';
            if (side>600) {
              // Alternate zinc ridges and warm eaves, following each parcel.
              ctx.strokeStyle='#70412d';
              ctx.lineWidth=1.45;
              ctx.stroke(shape);
            }
          } else ctx.fillStyle=style;
          ctx.fill(shape,'evenodd');
        } else {
          ctx.strokeStyle=style[0];
          ctx.lineWidth=style[1]*(seine && zoom===14 ? side/300 : region.name==='porto' ? Math.min(.68,side/258) : 1);
          ctx.stroke(shape);
        }
      }
    }
    trace('landuse',{residential:'#c4ab92',neighbourhood:'#c6b6a3',suburb:'#b7a790',
      industrial:'#a1968e',commercial:'#b09376',quarter:'#d3bfa9',cemetery:'#80905f',university:'#be9c7d'});
    trace('landcover',{wood:region.name==='ha-long' ? '#627d47' : '#456333',grass:'#849e58',farmland:'#bdba744d'});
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
    if (input.zoom) {
      // Both sides of the Douro use the same surveyed roofs at two
      // resolutions, so paving does not turn into red blocks mid-flight.
      trace('park',{other:'#517542'});
      trace('building',{other:'#995735'});
      trace('transportation',{motorway:['#f7d9a5',2],trunk:['#efd8ae',1.6],
        primary:['#f9eacb',1.3],secondary:['#f2dfbd',1.1],tertiary:['#e3ceb2',.93],
        minor:['#d9c6ae',.7],residential:['#d8c3a9',.66],rail:['#967966',.74]});
      trace('waterway',{river:['#325872',.64]});
      trace('water',{other:'#245b81'});
    } else if (region.name === 'ha-long') {
      // At bay scale the shoreline and the islands carry the approach.
      // Use the mapped estuaries without widening them into inland stripes.
      trace('water',{ocean:'#205373',sea:'#205373',river:'#356c79',lake:'#407878',pond:'#407878'});
    } else {
      const pen = region.name === 'paris' ? 1 : region.name==='porto' ? .32 : .66;
      trace('transportation',{rail:['#726253',.8*pen],motorway:['#986e44',3.6*pen],trunk:['#986e44',2.3*pen]});
      trace('transportation',{motorway:['#ffe1a1',2.25*pen],trunk:['#ffdc97',1.45*pen],primary:['#fff0c9',1.4*pen],secondary:['#efe1c7',.95*pen]});
      trace('water',{ocean:'#205373',sea:'#225577',river:'#397ca2',lake:'#3b81a1',pond:'#3b81a1'});
      // Only large rivers have mapped banks at z10. A hairline keeps
      // smaller tributaries from growing into kilometre-wide channels.
      const riverPen = compact ? ['#426478',.48] : region.name === 'agra' ? ['#407486',2.5] : ['#306895',1.42];
      trace('waterway',{river:riverPen});
    }
    ctx.restore();
  }
  if (region.name === 'ha-long') {
    // Blur the completed land mask across tile boundaries. Shallow water
    // follows the actual coast, including the small karst islands.
    const { width, height } = canvas;
    const image = ctx.getImageData(0,0,width,height);
    const pixels = image.data;
    const land = Buffer.alloc(width*height);
    for (let i=0;i<land.length;i++) land[i] = pixels[i*4+2] > pixels[i*4] ? 0 : 255;
    const shallows = await sharp(land,{raw:{width,height,channels:1}})
      .blur(8).greyscale().raw().toBuffer();
    for (let i=0;i<land.length;i++) {
      if (land[i]) continue;
      const shelf = Math.min(1,shallows[i]/135);
      pixels[i*4+1] += 29*shelf;
      pixels[i*4+2] += 11*shelf;
    }
    ctx.putImageData(image,0,0);
  }
  if (input.zoom) return canvas;
  let image=canvas;
  if (region.detail) {
    const levels=[region.detail,region.middle,region.core].filter(Boolean);
    const extent=axis=>Math.max(pixels,...levels.map(l=>l.offset[axis]+l.pixels));
    image=createCanvas(extent(0),extent(1));
    const dst=image.getContext('2d');
    dst.fillStyle='#225577';
    dst.fillRect(0,0,image.width,image.height);
    dst.drawImage(canvas,0,image.height-pixels);
    for(const level of levels) {
      const layer=await draw({name:region.name,...level});
      dst.drawImage(layer,level.offset[0],image.height-level.offset[1]-level.pixels);
    }
  }
  const quality = region.name==='porto' ? 84 : compact ? 77 : region.name === 'agra' ? 73 : 85;
  await sharp(image.toBuffer('image/png')).webp({quality}).toFile(arrivalURL(region));
  console.log(region.name);
}

// One-time art build from Natural Earth's public-domain 1:10m vectors.
// npm install --prefix .cache/geo @napi-rs/canvas@1.2.1 sharp@0.35.6
// node scripts/prepare-regional-chart.js
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';

const cache = new URL('../.cache/geo/', import.meta.url);
const require = createRequire(cache);
const { createCanvas } = require('@napi-rs/canvas');
const sharp = require('sharp');
const source = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_';
const output = 'assets/textures/chart';
mkdirSync(output, {recursive:true});

async function features(name) {
  const file = new URL(name+'.json', cache);
  if (!existsSync(file)) {
    const response = await fetch(source + name + '.geojson');
    if (!response.ok) throw new Error(name + ' ' + response.status);
    writeFileSync(file, new Uint8Array(await response.arrayBuffer()));
  }
  return JSON.parse(readFileSync(file)).features.filter(f => f.geometry && f.bbox);
}
const cities = await features('urban_areas');
const roads = (await features('roads')).filter(f => /Highway|Beltway|Bypass/.test(f.properties.type));
const rivers = await features('rivers_lake_centerlines');
const size = 1536, span = 22.5, scale = size/span;
const canvas = createCanvas(size, size);
const ctx = canvas.getContext('2d');
ctx.lineCap = ctx.lineJoin = 'round';

for (let i=0; i<128; i++) {
  const west = i%16*span-180, north = 90-Math.floor(i/16)*span;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'black';
  ctx.fillRect(0,0,size,size);
  // Additive coverage keeps a river and a highway independent at a crossing.
  ctx.globalCompositeOperation = 'lighter';
  function paint(features, color, polygon) {
    ctx.fillStyle = ctx.strokeStyle = color;
    for (const {bbox:[x,y,u,v],geometry,properties} of features) {
      if (u<west-.05 || x>west+span+.05 || v<north-span-.05 || y>north+.05) continue;
      const lines = geometry.type==='Polygon' ? geometry.coordinates
        : geometry.type==='MultiPolygon' ? geometry.coordinates.flat()
        : geometry.type==='MultiLineString' ? geometry.coordinates : [geometry.coordinates];
      ctx.beginPath();
      for (const line of lines) {
        for (let j=0; j<line.length; j++) {
          const px=(line[j][0]-west)*scale, py=(north-line[j][1])*scale;
          if (!j) ctx.moveTo(px,py);
          else ctx.lineTo(px,py);
        }
        if (polygon) ctx.closePath();
      }
      if (polygon) ctx.fill('evenodd');
      else {
        ctx.lineWidth = color==='#00f' ? (properties.scalerank<=4 ? 1.14 : .86)
          : properties.type==='Secondary Highway' ? .43 : .79;
        ctx.stroke();
      }
    }
  }
  paint(cities,'#f00',true);
  paint(roads,'#0f0',false);
  paint(rivers,'#00f',false);
  const {data} = ctx.getImageData(0,0,size,size);
  // Quantised coverage keeps antialiasing without WebP chroma subsampling.
  for(let j=0;j<data.length;j++) data[j]=Math.round(data[j]/17)*17;
  await sharp(data,{raw:{width:size,height:size,channels:4}}).removeAlpha()
    .webp({lossless:true,effort:3}).toFile(output+'/chart-'+String(i).padStart(3,'0')+'.webp');
}

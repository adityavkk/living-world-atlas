// Optional illustration source, same tile cache and art dependencies as
// prepare-arrival-maps.js. © OpenStreetMap contributors (ODbL), OpenFreeMap.
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {VectorTile} from '@mapbox/vector-tile';
import Pbf from 'pbf';
const require = createRequire(new URL('../.cache/geo/', import.meta.url));
const {createCanvas, Path2D}=require('@napi-rs/canvas');
const source=JSON.parse(fs.readFileSync('src/data/districts.json')).source;
const cache='.cache/geo/agra-13';
fs.mkdirSync(cache,{recursive:true});
const size=576;
const canvas=createCanvas(size,size), ctx=canvas.getContext('2d');
ctx.fillStyle='black';
ctx.fillRect(0,0,size,size);
const lon=78.042, lat=27.175*Math.PI/180;
const centreX=(.5+lon/360)*8192, centreY=(.5-Math.asinh(Math.tan(lat))/(2*Math.PI))*8192;
const side=size*40030*Math.cos(lat)/8192/28;
const entries=[];
for (let x=Math.floor(centreX-size/2/side);x<centreX+size/2/side;x++)
  for(let y=Math.floor(centreY-size/2/side);y<centreY+size/2/side;y++)entries.push([x,y]);
for(const [x,y] of entries){
  const file=cache+'/'+x+'-'+y+'.pbf';
  if (!fs.existsSync(file)){
    const url=source.replace('{z}',13).replace('{x}',x).replace('{y}',y);
    const res=await fetch(url,{headers:{'User-Agent':'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas)'}});
    if(!res.ok) throw Error(res.status+' '+url);
    fs.writeFileSync(file,Buffer.from(await res.arrayBuffer()));
  }
  const {layers}=new VectorTile(new Pbf(fs.readFileSync(file)));
  ctx.save();
  ctx.translate(size/2+(x-centreX)*side,size/2+(y-centreY)*side);
  ctx.beginPath();
  ctx.rect(0,0,side,side);
  ctx.clip();
  function trace(name,styles){
    const layer=layers[name];
    for(let i=0;i<(layer?.length||0);i++){
      const f=layer.feature(i), style=styles[f.properties.class];
      if(!style||f.type===1)continue;
      const path=new Path2D(), k=side/layer.extent;
      for(const line of f.loadGeometry()) line.forEach(({x,y},j)=>{
        if(j)path.lineTo(x*k,y*k);
        else path.moveTo(x*k,y*k);
      });
      if(f.type===3){ctx.fillStyle=style;ctx.fill(path,'evenodd');}
      else {ctx.strokeStyle='white';ctx.lineWidth=style;ctx.stroke(path);}
    }
  }
  trace('landuse',{residential:'#888',industrial:'#aaa',suburb:'#888',commercial:'#aaa',neighbourhood:'#888',quarter:'#888'});
  trace('landcover',{wood:'#333',grass:'#333'});
  trace('transportation',{minor:.65,tertiary:.88,secondary:1.12,primary:1.32,trunk:1.55,motorway:1.62,rail:.65});
  ctx.restore();
}
// Keep the small plan in the bundle so offline approaches have the same
// street pattern. Quantize and run-length encode each cover/road value.
const pixels=ctx.getImageData(0,0,size,size).data;
const runs=[];
for(let i=0;i<pixels.length;){
  const code=Math.round(pixels[i]/17);
  let count=1;
  for(i+=4;count<16 && i<pixels.length && Math.round(pixels[i]/17)===code;i+=4) count++;
  runs.push((code<<4)|(count-1));
}
fs.writeFileSync('src/data/agra-plan.js',
  '// Generated with scripts/prepare-agra-plan.js. © OpenStreetMap contributors, ODbL.\n'+
  'export const size='+size+', widthKm=28;\nexport const plan="'+Buffer.from(runs).toString('base64')+'";\n');

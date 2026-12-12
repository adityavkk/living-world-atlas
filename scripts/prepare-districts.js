// Optional data refresh, independent of the offline application build.
// © OpenStreetMap contributors, ODbL 1.0. OpenFreeMap / OpenMapTiles.
// Keep each selection small, fetch serially, cache tiles, and bound transfers.
import fs from 'node:fs';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';

const cities = {
  bruges:[51.2088,3.2249], antwerp:[51.2203,4.4015], amsterdam_canals:[52.366,4.889],
  minsk:[53.904,27.556], tartu_university:[58.381,26.721], krumlov_castle:[48.8125,14.315],
  rauma_town:[61.128,21.511], sighisoara:[46.2195,24.792], hallgrimskirkja:[64.142, -21.927],
  dublin:[53.3445,-6.2575], vilnius:[54.6857,25.288], warsaw_castle:[52.248,21.015],
  stockholm_palace:[59.327,18.071], petersburg:[59.939,30.315], monte_carlo:[43.739,7.427],
  brazzaville:[-4.2695,15.289], thimphu:[27.49,89.636], san_marino:[43.936,12.447],
  belgrade_fort:[44.822,20.451], bern_old_town:[46.948,7.451],
  shibuya:[35.6595,139.7005], taipei_101:[25.034,121.5645], kuwait_towers:[29.384,48.0005],
  pristina:[42.657,21.1625], lviv_rynok:[49.842,24.031],
  prizren_bridge:[42.2094,20.7402], skopje_bridge:[41.9962,21.4337],
  chisinau_park:[47.026,28.832], nicosia_walls:[35.1725,33.3634],
  bangui_quay:[4.36,18.58], bissau:[11.861,-15.576],
  brandenburg_gate:[52.5163,13.3777], petronas_towers:[3.1579,101.7119],
  burj_khalifa:[25.1972,55.2744], bayterek:[51.1284,71.4305],
  tirana:[41.328,19.819], madrid:[40.4138,-3.6921], plovdiv_theatre:[42.147,24.751],
  sarajevo:[43.86,18.431], narikala:[41.688,44.809], tunis:[36.87,10.345],
  riga_centre:[56.947,24.107], zadar_forum:[44.115,15.224],
  porto_bridge:[41.1399,-8.60945], taj_mahal:[27.171,78.04215]
};
const cache='.cache/district-tiles';
fs.mkdirSync(cache,{recursive:true});
const headers={'User-Agent':'LivingWorldAtlas/1.0 (https://github.com/adityavkk/living-world-atlas)'};
const meta=await (await fetch('https://tiles.openfreemap.org/planet',{headers})).json();
const url=meta.tiles[0], zoom=14, n=2**zoom;
let bytes=0;
async function tile(x,y) {
  const path=cache+'/'+url.split('/').at(-4)+'-'+x+'-'+y+'.pbf';
  if(!fs.existsSync(path)) {
    const res=await fetch(url.replace('{z}',zoom).replace('{x}',x).replace('{y}',y),{headers});
    if(!res.ok) throw Error(res.status+' '+path);
    const data=Buffer.from(await res.arrayBuffer());
    bytes+=data.length;
    if(bytes>48000000)throw Error('Download size exceeded');
    fs.writeFileSync(path,data);
  }
  return new VectorTile(new Pbf(fs.readFileSync(path)));
}
async function district(lat,lon) {
  const rad=lat*Math.PI/180;
  const cx=(lon/360+.5)*n, cy=(.5-Math.asinh(Math.tan(rad))/(2*Math.PI))*n;
  const metres=40075017*Math.cos(rad)/n, span=750/metres;
  const blocks=[], paths=[], taken=new Set();
  const q=Math.round;
  for(let x=Math.floor(cx-span);x<=Math.floor(cx+span);x++)
    for(let y=Math.floor(cy-span);y<=Math.floor(cy+span);y++) {
      const map=await tile(x,y);
      for(const name of ['building','transportation']) {
        const layer=map.layers[name];
        if(!layer)continue;
        const buildings=name==='building';
        for(let i=0;i<layer.length;i++){
          const f=layer.feature(i), p=f.properties;
          if(buildings && (f.type!==3||p.render_min_height>0))continue;
          if(!buildings && (f.type!==2 || !/^(motorway|trunk|primary|secondary|tertiary|minor|residential|service|living_street|pedestrian)$/.test(p.class)))continue;
          for (const line of f.loadGeometry()) {
            if(line.length<(buildings?4:2))continue;
            const a=line.map(v=>[q((x-cx+v.x/layer.extent)*metres),q((y-cy+v.y/layer.extent)*metres)]);
            if(buildings){
              a.pop();
              const mx=a.reduce((s,v)=>s+v[0],0)/a.length, my=a.reduce((s,v)=>s+v[1],0)/a.length;
              if(Math.hypot(mx,my)>730)continue;
              const area=a.reduce((s,[u,v],j)=>s+u*a[(j+1)%a.length][1]-v*a[(j+1)%a.length][0],0)/2;
              const key=q(mx)+'/'+q(my);
              if(area<48 || taken.has(key) || a.length>56)continue;
              taken.add(key);
              blocks.push([q(p.render_height||0),...a.flat()]);
            }else {
              const size=/motorway|trunk|primary/.test(p.class)?10:/secondary|tertiary/.test(p.class)?7:4;
              let pts=[];
              for(let j=1;j<a.length;j++){
                const u=a[j-1],v=a[j];
                if(Math.min(Math.hypot(...u),Math.hypot(...v))>755){
                  if(pts.length) paths.push([size,...pts]);
                  pts=[];continue;
                }
                if(!pts.length)pts.push(...u);
                pts.push(...v);
              }
              if(pts.length)paths.push([size,...pts]);
            }
          }
        }
      }
    }
  if(!blocks.length||!paths.length)throw Error('Empty map at '+lat+','+lon);
  return {blocks,paths};
}
const result={source:url,credit:'© OpenStreetMap contributors · ODbL 1.0 · OpenFreeMap · © OpenMapTiles',cities:{}};
for (const [id,[lat,lon]] of Object.entries(cities)){
  const d=await district(lat,lon);
  console.log(id,d.blocks.length,d.paths.length,bytes);
  result.cities[id]=d;
}
fs.writeFileSync('src/data/districts.json',JSON.stringify(result)+'\n');

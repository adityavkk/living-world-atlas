// Run after prepare-arrival-maps.js new-york porto. Reuse its OpenFreeMap
// survey, including the same north-up coordinates as the harbour chart.
import fs from 'node:fs';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import { arrivalMaps } from '../src/globe/arrival-maps.js';
import { harbourOf } from '../src/globe/harbour-flight.js';
import { grid, jersey, brooklyn } from '../src/globe/new-york-shores.js';
import { douro, douroHalfWidth } from '../src/globe/river-courses.js';

function survey(id) {
  const { lat, lon, km, radius } = harbourOf(id);
  const { x, y, span, zoom } = arrivalMaps[id].detail;
  const n = 2**zoom, phi = lat*Math.PI/180;
  const ox = (.5+lon/360)*n, oz = (.5-Math.asinh(Math.tan(phi))/(2*Math.PI))*n;
  const scale = 40075.017*Math.cos(phi)/n/km;
  const buildings = [], streets = [];
  const q = v => Math.round(v*1000);
  const porto = id==='porto_bridge';
  function inland(a,b) {
    if(porto) {
      const r = Math.hypot(a,b);
      return r>1.02 && r<radius && Math.abs(b-douro(-a))>douroHalfWidth(-a)+.035;
    }
    if(Math.hypot(a,b)>1.81 || b< -1.57 || b>1.25) return false;
    return Math.max(grid*jersey(b/grid)-a,a-grid*brooklyn(b/grid))>.16;
  }
  for(let i=x;i<x+span;i++) for(let j=y;j<y+span;j++) {
    const file='.cache/geo/'+arrivalMaps[id].name+'-'+zoom+'/'+i+'-'+j+'.pbf';
    const {layers}=new VectorTile(new Pbf(fs.readFileSync(file)));
    for(const layer of [layers.building, layers.transportation]) {
      if(!layer)continue;
      for(let k=0;k<layer.length;k++) {
        const f=layer.feature(k), road=f.type===2;
        if(road && !/^(motorway|trunk|primary|secondary|tertiary)$/.test(f.properties.class))continue;
        for(const points of f.loadGeometry()){
          const a=points.map(p=>[(i-ox+p.x/layer.extent)*scale,(j-oz+p.y/layer.extent)*scale]);
          if(road) {
            let [u,v]=a[0];
            for(let t=1;t<a.length;t++){
              const [r,s]=a[t];
              if(Math.hypot(u-r,v-s)<.044 && t<a.length-1)continue;
              if(Math.hypot(u-r,v-s)>.026 && inland(u,v)&&inland(r,s))streets.push([u,v,r,s].map(q));
              u=r;v=s;
            }
            continue;
          }
          // Collapse each merged block to an oriented lot on its longest frontage.
          let area=0, dir=0, best=0;
          for(let t=1;t<a.length;t++){
            const [u,v]=a[t-1], [r,s]=a[t], len=Math.hypot(r-u,s-v);
            area+=u*s-v*r;
            if(len>best){ best=len;dir=Math.atan2(v-s,r-u); }
          }
          if(area<.00008)continue;
          const c=Math.cos(dir),s=Math.sin(dir);
          const us=a.map(([u,v])=>u*c-v*s),vs=a.map(([u,v])=>v*c+u*s);
          const lo=Math.min(...us),hi=Math.max(...us),top=Math.min(...vs),bottom=Math.max(...vs);
          const u=(lo+hi)/2,v=(top+bottom)/2;
          const r=u*c+v*s,b=v*c-u*s;
          if(!inland(r,b))continue;
          buildings.push([q(r),q(b),q(hi-lo),q(bottom-top),Math.round(dir*100)]);
        }
      }
    }
  }
  // Select the more substantial blocks first at shared tile boundaries.
  const lots=[],cells=new Set();
  for(const row of buildings.sort((a,b)=>b[2]*b[3]-a[2]*a[3])) {
    const spacing=porto ? 46 : 34;
    const key=Math.floor(row[0]/spacing)*1000+Math.floor(row[1]/spacing);
    if(cells.has(key))continue;
    cells.add(key);
    lots.push(row);
  }
  console.log(id,lots.length,streets.length);
  return {lots,streets};
}
const {source,credit}=JSON.parse(fs.readFileSync('src/data/districts.json'));
const data={source,credit,...survey('statue_liberty'),porto:survey('porto_bridge')};
fs.writeFileSync('src/data/harbour-blocks.json',JSON.stringify(data)+'\n');

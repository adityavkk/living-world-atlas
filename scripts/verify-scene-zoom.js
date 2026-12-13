import assert from 'node:assert/strict';
import countries from '../dist/data/countries.json' with {type:'json'};
import { scenePicker, sceneZoomIntent } from '../src/voyage/scene-zoom.js';

const sites = countries.flatMap(country => country.landmarks.map((landmark,index) => ({country,landmark,index})));
const pick = scenePicker(sites);
const country = iso2 => countries.find(c => c.iso2 === iso2);
const pins = new Set();
for (const site of sites) {
  const {lat, lon} = site.landmark;
  pins.add(lat + ',' + lon);
  const nearest = pick({lat,lon});
  assert.deepEqual([nearest.landmark.lat, nearest.landmark.lon], [lat,lon]);
  assert.equal(pick({lat,lon}, {iso2:site.country.iso2,index:site.index}), site);
}
assert.equal(pick({lat:48.8566,lon:2.3522}).landmark, country('FR').landmarks[0]);
assert.equal(pick({lat:27.177,lon:78.042}, {iso2:'FR',index:0}).country.iso2, 'IN');
assert.equal(pick({lat:0,lon:-130}), null);
assert.equal(pick(null), null);
const island = {landmark:{lat:10,lon:179.9}};
assert.equal(scenePicker([island])({lat:10,lon:-179.9}), island);
const zoom = sceneZoomIntent();
assert(!zoom(sites[0], .02, 10));
assert(!zoom(sites[1], .02, 20));
assert(!zoom(sites[1], .02, 900));
assert(!zoom(null));
assert(!zoom(sites[1], .02, 910));
assert(zoom(sites[1], .02, 920));
assert(zoom(sites[2], .09, 930));
console.log('Zoom targets passed for',sites.length,'landmarks at',pins.size,'distinct pins, including shared coordinates');

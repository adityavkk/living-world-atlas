import assert from 'node:assert/strict';
import { placeIndex, findPlaces } from '../src/ui/place-search.js';
import { boroughStreets } from '../src/globe/harbour-neighbourhoods.js';
import { newYorkHarbor } from '../src/globe/landmark-new-york.js';
import { PerspectiveCamera, Quaternion, Vector3, Matrix3 } from 'three';
import { LandmarkWorld } from '../src/globe/landmark-world.js';
import { JournalPreview, visitSites } from '../src/ui/landmark-preview-cache.js';
import countries from '../dist/data/countries.json' with { type: 'json' };
import geo from '../dist/data/world-geo.json' with { type: 'json' };
import { landmarkCaption } from '../src/globe/landmark-caption.js';
import { harbourFrame, harbourHeight, harbourOf, harbourProjection } from '../src/globe/harbour-flight.js';
import { flightProfile } from '../src/globe/flight-profile.js';
import { seine } from '../src/globe/landmark-districts.js';
import { MAX_VALLEY_SCALE, YAMUNA_REVEAL } from '../src/globe/river-courses.js';
import { valleyScale, arrivalDistance, departureDistance, floodplainLift, LandmarkFlight } from '../src/globe/landmark-flight.js';
import { agraPlan } from '../src/globe/agra-plan.js';
import { arrivalMaps, chartSample } from '../src/globe/arrival-maps.js';
import { harbourDistricts } from '../src/globe/harbour-districts.js';
import { BAY_KM_PER_UNIT } from '../src/globe/tonkin-coast.js';
import { GLOBE_RADIUS } from '../src/globe/globe-engine.js';
import { RegionalImagery, RegionalMap, regionalTiles } from '../src/globe/regional-imagery.js';
import { resolveLivingCountryWorld } from '../src/worlds/world-synthesizer.js';
import { buildStoryMapProjection, rectsOverlap } from '../src/worlds/story-map-geometry.js';
import { layoutPhoneVignettes } from '../src/worlds/story-map-layout.js';

// A view in the city is a camera location under a journal landmark.
// It is searchable but must never create another globe pin.
{
  const index = placeIndex(new Map(countries.map(c => [c.iso2,c])));
  assert.equal(index.views.length,12);
  assert.equal(new Set(index.views.map(row => row.view.id)).size,index.views.length);
  assert.equal(findPlaces(index, [], '', 'landmarks')[0].total,988);
  for (const entry of index.views) {
    const match = findPlaces(index, [], entry.view.name)[0].rows[0];
    assert.equal(match.view?.id,entry.view.id);
    assert.equal(match.country.landmarks[match.index],entry.landmark);
    const {x,y,z,yaw,pitch,distance} = match.view;
    assert([x,y,z,yaw,pitch,distance].every(Number.isFinite) && distance > 0);
  }
  console.log('Twelve city sights reachable from globe search and associated with their original pins');
}

assert.equal(landmarkCaption('Eiffel Tower & Banks of the Seine (Paris)', 24), 'Eiffel Tower');
assert.equal(landmarkCaption('The Cathedral of the Holy Cross', 20), 'The Cathedral');

// Open in the middle of terrain construction, then cancel a second preview
// while the first visit still owns the Paris overlay.
{
  globalThis.matchMedia = () => ({ matches: false });
  globalThis.devicePixelRatio = 1;
  const sites = visitSites(countries);
  const index = sites.findIndex(s => s.country.iso2 === 'FR' && s.i === 0);
  const { landmark } = sites[index];
  const regionalImagery = { destination: null, focus() {} };
  const globe = { getWorldRefs: () => ({ camera: new PerspectiveCamera(), regionalImagery }) };
  const preview = new JournalPreview();
  function begin() {
    preview.site = landmark;
    const world = preview.world = new LandmarkWorld(globe, sites, false);
    const parts = world.siteSteps(index);
    world.preparing = { index, parts };
    for (let k = 0; k < 4; k++) assert.equal(parts.next().done, false);
    return parts;
  }
  const parts = begin();
  const visit = preview.take(landmark);
  visit.select(index, true);
  assert.equal(parts.next().done, true);
  assert.equal(visit.model.modelId, 'eiffel_tower');
  assert.equal(preview.world, null);
  const cancelled = begin();
  assert.equal(preview.take(sites[index + 1].landmark), null);
  assert.equal(cancelled.next().done, true);
  assert.equal(regionalImagery.destination, 'eiffel_tower');
  visit.dispose();
  assert.equal(regionalImagery.destination, null);
  delete globalThis.matchMedia;
  delete globalThis.devicePixelRatio;
  console.log('Journal scene handoff and cancellation passed');
}

// Cross the date line in both directions, then simulate an old download
// arriving after the user has already moved to another continent.
{
  assert.deepEqual(regionalTiles(0, -180), regionalTiles(0, 180));
  assert.deepEqual(regionalTiles(90, 0), [7, 8, 23, 24]);
  assert.deepEqual(regionalTiles(-90, 0), [103, 104, 119, 120]);
  const pending = [], base = {}, imagery = new RegionalImagery(base);
  let cancelled = 0;
  const primary = [];
  imagery.loader.load = (url, ready, fail, priority) => {
    if (priority === 'high') primary.push(url);
    pending.push(ready);
    return () => cancelled++;
  };
  let live = 0;
  const finish = () => {
    for (const ready of pending.splice(0).reverse()) {
      live++;
      ready({ dispose() { live--; } });
    }
  };
  imagery.focus(51, 0, true);
  assert.deepEqual(primary, ['assets/textures/relief/august-024.webp']);
  imagery.focus(-45, 168, true);
  assert.equal(cancelled, 4, 'Old neighbourhood downloads were not cancelled');
  for (const country of countries) {
    for (const { lat, lon } of country.landmarks) {
      imagery.focus(lat, lon, true);
      finish();
      assert.equal(live, 4);
      const ids = new Set(imagery.slots.map(slot => slot.id));
      const x = Math.floor((lon + 180) / 22.5) % 16;
      const y = Math.min(7, Math.floor((90 - lat) / 22.5));
      assert(ids.has(y * 16 + x));
      for (let frame = 0; frame < 4; frame++) imagery.update(1/60);
      assert(imagery.uniforms.uRegional.value.every(tex => tex !== base));
    }
  }
  imagery.focus(90, -180, true);
  imagery.dispose();
  finish();
  assert.equal(live, 0);
  console.log('Regional imagery coverage, four-tile limit and late disposal passed');
}

// Separate colour and coverage downloads share one upload per frame.
// A missing chart must leave the underlying imagery fully usable.
{
  const layers = new RegionalMap({});
  const urls = [];
  let released = 0;
  for (const layer of [layers.chart, layers.relief]) {
    layer.loader.load = (url, ready) => {
      urls.push(url);
      ready({ dispose() { released++; } });
    };
  }
  layers.focus(48.86, 2.29, true);
  assert.equal(urls.shift(), 'assets/textures/paris-arrival.webp');
  assert.equal(urls.length, 8);
  assert.equal(urls[0], 'assets/textures/chart/chart-024.webp');
  assert.equal(urls[4], 'assets/textures/relief/august-024.webp');
  for (let frame = 1; frame <= 8; frame++) {
    layers.update(.1, true);
    const cells = [...layers.uniforms.uChartCell.value, ...layers.uniforms.uTile.value];
    assert.equal(cells.filter(cell => cell.z > 0).length, frame);
  }
  assert.deepEqual(layers.uniforms.uChartCell.value.map(c => [c.x,c.y]),
    layers.uniforms.uTile.value.map(c => [c.x,c.y]));
  layers.dispose();
  assert.equal(released, 9);
}

// A delayed image from a previous flight cannot overwrite the active
// harbour, including when the visitor returns to the same city twice.
{
  const layers = new RegionalMap({});
  const pending = [];
  layers.chart.loader.load = (url, ready) => {
    if (url.endsWith('-arrival.webp')) pending.push({url, ready});
    return () => {};
  };
  layers.relief.loader.load = () => () => {};
  let released = 0;
  const texture = () => ({dispose(){ released++; }});
  const sites = [
    ['statue_liberty',40.69,-74.04,'new-york',299,636],
    ['porto_bridge',41.14,-8.61,'porto',485,638],
    ['statue_liberty',40.69,-74.04,'new-york',299,636],
    ['taj_mahal',27.18,78.04,'agra',729,588,9],
    ['ha_long_bay',20.91,107.18,'ha-long',812,568,9]
  ];
  for (const [i,[id,lat,lon,name,x,y,span=5]] of sites.entries()) {
    layers.destination = id;
    layers.focus(lat,lon,true);
    assert.equal(pending[i].url,'assets/textures/'+name+'-arrival.webp');
    assert.deepEqual(layers.uniforms.uArrivalTile.value.toArray(),[x,y,0]);
    assert.equal(layers.uniforms.uArrivalSpan.value,span);
    assert.equal(layers.uniforms.uArrivalBasin.value,Number(id==='taj_mahal'));
    assert.equal(layers.uniforms.uArrivalWidth.value,arrivalMaps[id].pixels ?? 0);
    if (i === 0) continue;
    const image = texture();
    pending[i].ready(image);
    if (i === 2) pending[0].ready(texture());
    layers.update(.25,false);
    assert.equal(layers.uniforms.uArrival.value,image);
    assert.equal(layers.uniforms.uArrivalTile.value.z,1);
  }
  layers.destination = null;
  layers.update(.1,true);
  assert.equal(layers.uniforms.uArrivalTile.value.z,0);
  layers.dispose();
  assert.equal(released,5);
  console.log('Arrival chart projection, rapid switching and late texture disposal passed');
}

// A cancelled visit may finish decoding after its tile slot was reused.
// Both the stale bitmap and an uploaded replacement must be released.
{
  const fetch = globalThis.fetch, decode = globalThis.createImageBitmap;
  const imagery = new RegionalImagery({});
  const pending = [];
  let closed=0;
  try {
    globalThis.fetch = async () => new Response('test');
    globalThis.createImageBitmap = (source, options) => {
      assert(source instanceof Blob);
      assert.equal(options.imageOrientation,'flipY');
      return new Promise(resolve => pending.push(() => resolve({close(){closed++;}})));
    };
    for(const lon of [-70,100]){
      imagery.focus(41,lon,true);
      await new Promise(resolve=>setImmediate(resolve));
    }
    assert.equal(pending.length,8);
    pending.reverse().forEach(finish=>finish());
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(closed,4);
    for(const slot of imagery.slots)assert.equal(slot.pending.flipY,false);
    imagery.update(.1,true);
    imagery.dispose();
    assert.equal(closed,8);
  } finally {
    globalThis.fetch = fetch;
    if (decode) globalThis.createImageBitmap = decode;
    else delete globalThis.createImageBitmap;
  }
  console.log('Asynchronous tile orientation, cancellation and bitmap disposal passed');
}

// The offline map carries the same streets to both render passes.
// The historic city must extend west of the Taj; a circular filler
// centred on the monument would give roughly equal cover on both sides.
{
  const plan=agraPlan();
  const {width,height,data}=plan.image;
  const cover=[0,0];
  for (let y=0;y<height;y++) for (let x=0;x<width;x++) {
    if (data[2*(y*width+x)]>105) cover[Number(x>=width/2)]++;
  }
  assert(cover[0]>cover[1]*1.3 && cover[1]>width*height*.02, 'Agra wards lost their mapped footprint');
  plan.dispose();
}

// Each detail level must have its own non-overlapping texel range.
// The globe and the local projection share these offsets.
for (const chart of Object.values(arrivalMaps)) {
  if (!chart.detail) continue;
  const placed=[{offset:[0,0],pixels:chart.pixels}];
  for (const level of [chart.detail,chart.middle,chart.core].filter(Boolean)) {
    const {offset:[x,y],pixels:n}=level;
    assert(n>0 && x>=0 && y>=0 && Math.max(x,y)+n<=4096);
    for (const {offset:[u,v],pixels:m} of placed) {
      assert(x+n<=u || u+m<=x || y+n<=v || v+m<=y,chart.name+' surveys overlap');
    }
    placed.push(level);
  }
}

// A wider regional map in one port must never shift the neighbour's
// survey outside the texture. A clamped UV repeats the last column
// instead of generating a WebGL error.
for (const id of ['statue_liberty','porto_bridge']) {
  const {pixels,detail}=arrivalMaps[id];
  assert.deepEqual(detail.offset,[pixels,0]);
  assert(harbourDistricts.includes(chartSample(detail,'q')),id+' survey missing from harbour shader');
}

// Porto needs the same building footprints at both resolutions. A
// lower vector zoom discards the roofs and leaves road strokes in their
// place. Keep the entire riverside inside the fully covered survey.
{
  const {middle,detail}=arrivalMaps.porto_bridge;
  assert.equal(middle.zoom,detail.zoom);
  assert(middle.zoom>=14);
  for (const axis of ['x','y']) {
    const innerStart=detail[axis]-middle[axis];
    const innerEnd=innerStart+detail.span;
    assert(innerStart>=middle.span*.24 && innerEnd<=middle.span*.76,
      'Porto roof survey ends inside the outer blend');
  }
}

// Paris previously dissolved a kilometre of streets over tens of kilometres
// of regional meanders. Exercise the actual return clock and the matrix sent
// to the shader, including a tilted, panned start and a missing arrival map.
{
  const imagery = new RegionalMap({});
  imagery.destination = 'eiffel_tower';
  const port = harbourOf(imagery.destination);
  // Keep the peripheral survey under the district until its last
  // feathered edge. A crop here makes a visible ring on both journeys.
  const { middle, detail, core } = arrivalMaps.eiffel_tower;
  const lat=port.lat*Math.PI/180;
  for (const [region,reach] of [[middle,12],[detail,4],[core,1.36]]) {
    const n=2**region.zoom;
    const east=(.5+port.lon/360)*n-region.x;
    const south=(.5-Math.asinh(Math.tan(lat))/(2*Math.PI))*n-region.y;
    const km=Math.min(east,south,region.span-east,region.span-south)*40030*Math.cos(lat)/n;
    assert(km>reach,'Paris survey does not cover the camera blend');
  }
  const axes = harbourFrame(new Quaternion(),port);
  const survey = axes.clone().invert();
  const bridge = new Vector3(0,0,seine(0));
  const crossing = bridge.clone().applyQuaternion(survey).multiplyScalar(port.km);
  assert(Math.hypot(crossing.x+.195,crossing.z+.18) < .015, 'Pont d’Iéna missed the surveyed reach');
  const camera = new PerspectiveCamera(42,1,.25,420);
  const flight = new LandmarkFlight({camera,regionalImagery:imagery});
  const {uHarbour,uHarbourPlane,uArrivalTile} = imagery.uniforms;
  for (const night of [false,true]) for (const loaded of [0,1]) {
    uArrivalTile.value.set(516,669,loaded);
    const profile = flightProfile(port,0,night);
    for (const [width,height] of [[390,844],[1280,800]]) {
      const local = new PerspectiveCamera(46,width/height);
      const home = Math.max(.684,.471/local.aspect);
      let d=home, elapsed=0, last=0, lastEye=0, frames=0, fading=0, target=null;
      const renderer = {
        shadowMap:{enabled:true}, getRenderTarget:()=>target, setRenderTarget:t=>{target=t;},
        getDrawingBufferSize:size=>size.set(width,height),
        render() {
          assert.equal(target,flight.buffer, 'The chart disappeared under Paris');
          if (d>2.055) return;
          const view = profile.pose(d,home,.15,.78);
          assert(view.showDistrict);
          assert(Math.abs(uHarbour.value.w-(d+view.lift)*port.km)<1e-6, 'Paris map scale diverged from the streets');
          const eye = flight.camera.position.clone().applyQuaternion(axes);
          eye.y -= GLOBE_RADIUS;
          const rangeKm = eye.length() * 6371 / GLOBE_RADIUS / flight.camera.zoom;
          assert(Math.abs(rangeKm-uHarbour.value.w)<1e-6, 'Paris globe zoom disagrees with the chart');
          local.position.setLength(d+view.lift);
          local.updateMatrixWorld();
          for (const point of [bridge,new Vector3(.53,0,seine(.53)),new Vector3(0,0,.52)]) {
            const pixel = point.clone().project(local);
            const hit = new Vector3((1+pixel.x)*width/2,(1+pixel.y)*height/2,1).applyMatrix3(uHarbourPlane.value);
            const km = point.clone().applyQuaternion(survey).multiplyScalar(port.km);
            assert(Math.hypot(hit.x/hit.z-km.x,hit.y/hit.z+km.z)<1e-6, 'Paris projection drift at '+d);
          }
          frames++;
        }
      };
      while (d<2.35 && elapsed<2) {
        elapsed+=profile.ascentRate(d)/60;
        d=departureDistance(home,elapsed,true);
        if (d<1.4 || d>=2.35) continue;
        if (d>=port.fadeStart && d<=port.fadeEnd) fading++;
        const {pitch,yaw,overhead,lift}=profile.pose(d,home,.15,.78);
        const focus=new Vector3(.13,.159,-.04).multiplyScalar(1-overhead);
        local.position.setFromSphericalCoords(d,Math.PI/2-pitch,yaw).add(focus);
        local.lookAt(focus);
        local.updateMatrixWorld();
        if (d<=2.055) {
          const eye = lift>0 ? d+lift : local.position.length();
          assert(eye>lastEye, 'Paris camera reversed as it left the tower');
          lastEye=eye;
        }
        if (d<=1.735) continue;
        assert.equal(flight.draw(renderer,local,axes,d,0,night),false);
        assert.equal(target,null);
        assert.equal(uHarbour.value.length(),0,'Paris registration leaked into the live globe');
        assert(flight.range>last && (!last || flight.range<1.21*last), 'Paris ascent stalled or jumped at '+d);
        last=flight.range;
      }
      assert(fading>=15, "Paris street detail retired too quickly");
      assert(frames>24 && last>1.15,'Paris ascent skipped the district or regional view');
    }
  }
  flight.dispose();
  imagery.dispose();
  console.log('Paris bridges, gardens and regional ascent aligned by day and night');
}

// At the closest regional zoom, clipping the globe reveals the sky behind
// it. Check the full tilted near plane and the actual regional camera speed.
{
  const camera = new PerspectiveCamera(42, 1, .25, 420);
  const regionalImagery = { uniforms: { uArrivalTile: { value: new Vector3(516,669,1) } } };
  const flight = new LandmarkFlight({ camera, regionalImagery });
  const frame = new Quaternion();
  for (const aspect of [390/844, 812/375, 1.6]) {
    const local = new PerspectiveCamera(46, aspect);
    let last = 0;
    for (let step = 0; step <= 40; step++) {
      const distance = 1.87 + step * .011;
      local.position.set(0, Math.cos(.23), Math.sin(.23)).multiplyScalar(distance);
      local.lookAt(0,0,0);
      flight.pose(local, frame, 0, true);
      const altitude = flight.camera.position.length() - GLOBE_RADIUS;
      assert(altitude > last && (!last || altitude < 1.16 * last), 'Night zoom discontinuity');
      last = altitude;
      flight.camera.updateMatrixWorld();
      for (const x of [-1,1]) for (const y of [-1,1]) {
        const corner = new Vector3(x,y,-1).unproject(flight.camera);
        assert(corner.length() > GLOBE_RADIUS, 'Regional camera clipped terrain');
      }
    }
  }
  // Independent control points sampled from the regional water polygons.
  // Distances east and south of the statue are in kilometres.
  const harbor = newYorkHarbor('statue_liberty',0);
  const { km } = harbourOf('statue_liberty');
  for (const [place,east,south,land] of [
    ['Ellis Island',.42,-1.14,true], ['Governors Island',2.19,-.1,true],
    ['Battery',2.58,-1.62,true], ['Brooklyn',4.65,-1.16,true],
    ['Liberty State Park',-1.27,-1.14,true], ['Hudson',1.57,-2.41,false],
    ['East River',4.94,-1.95,false], ['Buttermilk Channel',3.08,-.11,false],
    ['Ferry approach',.86,-.72,false], ['Upper Bay',.69,2.01,false]
  ]) {
    const h = harbor.terrain(east/km,south/km,Math.hypot(east,south)/km,0);
    assert.equal(h>0,land,'Wrong shore at '+place);
  }
  for(const quality of [0,2]){
    const counts = [0,0], roads = [0,0];
    const height=(x,z)=>harbor.terrain(x,z,Math.hypot(x,z),0);
    boroughStreets({height,lime(){},box(x,z,y,w,d,h,c,a,kind){
      if(kind==='block'){
        assert(height(x,z)>0,'New York inland block crossed the harbour');
        counts[Number(x>0)]++;
      } else if(d===.008) roads[Number(x>0)]++;
    }},quality);
    assert(Math.min(...counts)>75 && Math.min(...roads)>25, 'Missing borough streets');
    console.log('New York borough coverage',quality,counts,roads);
  }
  console.log('New York shorelines, islands, channels and ferry approach passed');
  // A tangent-plane point on the globe and its matching wharf in the
  // district must project to the same pixel throughout the shared zoom.
  for (const id of ['porto_bridge','statue_liberty']) {
    regionalImagery.destination = id;
    const port = harbourOf(id);
    const axes = harbourFrame(new Quaternion(),port);
    const east = new Vector3(1,0,0).applyQuaternion(axes);
    assert(east.distanceTo(id === 'porto_bridge' ? new Vector3(0,0,-1) : new Vector3(1,0,0)) < 1e-6);
    for (const night of [true,false]) for (const loaded of [0,1]) {
      regionalImagery.uniforms.uArrivalTile.value.z = loaded;
      for (const aspect of [390/844,1.6]) {
        const local = new PerspectiveCamera(46,aspect);
        const vertical = new Vector3(0,1,0);
        let lastHeight = Infinity;
        for (let n=0; n<=30; n++) {
          const d = 2.23 - n*.009;
          local.position.set(0,d,.00005*d).applyQuaternion(axes).setLength(d);
          local.lookAt(0,0,0);
          flight.pose(local,axes,0,night);
          flight.camera.updateMatrixWorld();
          const height = harbourHeight(d);
          assert(height < lastHeight && (!n || lastHeight/height < 1.2),
            'Harbour zoom stalled or jumped');
          lastHeight = height;
          const size = {x:aspect*844,y:844};
          local.updateMatrixWorld();
          const chart = harbourProjection(new Matrix3(),port,local,d,size);
          local.position.setLength(height);
          local.updateMatrixWorld();
          for (const v of [new Vector3(.34,0,0), new Vector3(0,0,-.31)]) {
            const model = v.clone().applyQuaternion(axes).project(local);
            const hit = new Vector3((model.x+1)*size.x/2,(model.y+1)*size.y/2,1).applyMatrix3(chart);
            const east = hit.x/hit.z, north = hit.y/hit.z;
            assert(Math.hypot(east-v.x*port.km,north+v.z*port.km) < .00001,
              id+' map pixel missed shoreline at '+d);
            const world = v.multiplyScalar(port.km*GLOBE_RADIUS/6371)
              .addScaledVector(vertical,GLOBE_RADIUS).project(flight.camera);
            assert(Math.hypot(model.x-world.x,model.y-world.y) < .00001, id+' moved at '+d);
          }
        }
      }
    }
  }
  console.log('Porto and Liberty north and scale aligned across 496 harbour camera poses');
  regionalImagery.destination='ha_long_bay';
  regionalImagery.uniforms.uArrivalSpan={value:arrivalMaps.ha_long_bay.span};
  const crossing=flightProfile(null,false,true,true).pose(2.06,.71,.35,.1,true);
  assert(crossing.showDistrict && crossing.pitch<1.45,'Hạ Long must show the cliffs from above the bay');

  const eye = new PerspectiveCamera(46,1.6);
  for (const night of [true,false]) for (const loaded of [0,1]) {
    regionalImagery.uniforms.uArrivalTile.value.z=loaded;
    for(const d of [1.8,1.87,1.93]) {
      eye.position.set(0,d,0);
      flight.pose(eye,frame,0,night);
      const km=(flight.camera.position.length()-GLOBE_RADIUS)*6371/GLOBE_RADIUS;
      assert(Math.abs(km/d-BAY_KM_PER_UNIT)<.001,'Hạ Long scale changed under cloud');
      assert.equal(flight.camera.zoom,1,'Hạ Long inherited the Taj river zoom');
      assert.equal(flight.camera.projectionMatrix.elements[9],0);
    }
  }
  // The Yamuna is sampled in local world coordinates. The projected
  // ground span under it must agree even without the optional chart.
  regionalImagery.destination = 'taj_mahal';
  regionalImagery.uniforms.uArrivalSpan = { value: 9 };
  for (const loaded of [0, 1]) {
    regionalImagery.uniforms.uArrivalTile.value.z = loaded;
    for (const d of [2.12, 2.09, 2.04, 1.99, 1.92]) {
      eye.position.set(0, d, 0);
      flight.pose(eye, frame, 0, false);
      const altitude = flight.camera.position.length() - GLOBE_RADIUS;
      const km = altitude * 6371 / GLOBE_RADIUS / flight.camera.zoom;
      assert(Math.abs(km / (d + floodplainLift(d)) - 2.45) < .001, 'Agra projection moved under the river');
    }
  }
  // The ground camera must never hit its depth cap with the town in view.
  // In that range, the field shader projects at precisely the eye height.
  let height = Infinity;
  for (let d = YAMUNA_REVEAL; d >= 2; d -= .001) {
    const scale = valleyScale(d);
    const next = (d + floodplainLift(d)) * scale;
    assert(scale <= MAX_VALLEY_SCALE, 'Agra buildings slipped relative to the river');
    assert(next < height, 'Valley zoom reversed while approaching the Taj');
    height = next;
  }
  assert.equal(valleyScale(2), 1);
  regionalImagery.destination=undefined;
  delete regionalImagery.uniforms.uArrivalSpan;
  // The local camera continues moving during the last arc. The globe
  // camera should approach the nearby journal without passing through it.
  camera.position.set(0,GLOBE_RADIUS+2.16,0);
  const local = new PerspectiveCamera(46,1.6);
  let previous = 0;
  let speed = 0;
  for (let i = 0; i <= 34; i++) {
    const d = departureDistance(2.24,i/60,true);
    const t = Math.max(0,(d-2.35)/1.13);
    local.position.set(0,d,0);
    flight.pose(local,frame,t*t*(3-2*t),true);
    const altitude = flight.camera.position.length() - GLOBE_RADIUS;
    assert(altitude > previous && altitude <= 2.160001, 'Journal return overshot');
    if (i && d>2.31 && d<2.45) {
      const delta = altitude - previous;
      assert(delta > .005 && delta < .065 && Math.abs(delta-speed)<.011, 'Stall or jump at globe handoff');
    }
    speed = altitude - previous;
    previous = altitude;
    if (d===3.48) break;
  }
  assert(Math.abs(previous-2.16)<1e-6);
  // Both surfaces must be available throughout the cloud crossing. A
  // direct render in the middle would replace the district in one frame.
  const canvas = {};
  let target = canvas;
  const renderer = {
    shadowMap: { enabled: true },
    getRenderTarget: () => target,
    setRenderTarget: next => { target = next; },
    getDrawingBufferSize: size => size.set(390,844)
  };
  const coast = {material:{opacity:.64}};
  const province = {isLine:true,material:{opacity:.42}};
  flight.mapOutlines = [coast];
  flight.mapSymbols = [{children:[province]}];
  renderer.render = () => {
    assert.equal(target,flight.buffer);
    assert.equal(coast.material.opacity,0);
    assert.equal(province.material.opacity,0);
  };
  for (const night of [true,false]) {
    for (const d of [1.79,1.84,1.885,1.93,2]) {
      local.position.set(0,d,0);
      assert.equal(flight.draw(renderer,local,frame,d,0,night),false);
      assert(flight.surface.value>0 && flight.surface.value<1);
      assert.equal(target,canvas);
      assert.equal(renderer.shadowMap.enabled,true);
      assert.equal(coast.material.opacity,.64);
      assert.equal(province.material.opacity,.42);
    }
  }
  regionalImagery.destination = 'taj_mahal';
  regionalImagery.uniforms.uArrivalSpan = { value: 9 };
  const chart = regionalImagery.uniforms.uArrivalTile.value;
  // The regional river must be fading as the ground reach enters,
  // and fully gone by the time the garden walls are visible.
  renderer.render = (_,view) => {
    if (local.position.y > 2) assert(chart.z > 0 && chart.z < .5);
    else assert.equal(chart.z,0,'Regional river still drawn over the Taj');
    assert(view.zoom > 2 && view.projectionMatrix.elements[9] < 0, 'Missing river framing');
    const origin = new Vector3(0,0,-1);
    const corner = origin.clone().applyMatrix4(view.projectionMatrixInverse);
    assert(corner.applyMatrix4(view.projectionMatrix).distanceTo(origin)<1e-6);
  };
  for (const d of [2.06,1.92]) {
    local.position.set(0,d,0);
    flight.draw(renderer,local,frame,d,0,false);
    assert.equal(chart.z,1);
  }
  flight.pose(local,frame,0,true);
  assert.equal(flight.camera.zoom,1);
  assert.equal(flight.camera.projectionMatrix.elements[9],0);
  // A night visit across the date line must not reveal the day hemisphere.
  // Returning to the ship must restore the light even on an aborted draw.
  const sun = new Vector3(0,-1,0);
  flight.nightLighting = () => [{uSunDir:{value:sun}}];
  const far = new Quaternion().setFromAxisAngle(new Vector3(1,0,0),2.17);
  const cloudOpacity = flight.cloudOpacity = {value:.34};
  renderer.render = (_,view) => {
    assert(view.position.clone().normalize().dot(sun) < -.98);
    assert(cloudOpacity.value < .34, 'Orbital cloud still obscures harbour');
  };
  flight.draw(renderer,local,far,1.92,0,true);
  assert(sun.equals(new Vector3(0,-1,0)));
  assert.equal(cloudOpacity.value,.34);
  renderer.render = () => { throw new Error('interrupted flight'); };
  assert.throws(() => flight.draw(renderer,local,far,1.92,0,true), /interrupted flight/);
  assert(sun.equals(new Vector3(0,-1,0)));
  assert.equal(cloudOpacity.value,.34);
  assert.equal(target,canvas);
  flight.dispose();
  console.log('Night zoom and near-plane clearance passed at three aspect ratios');
}

for (const fps of [30, 60, 120]) {
  // Even a fast hop needs a sample inside the moving cloud front.
  const inCloud = d => d >= 1.84 && d <= 1.94;
  let ascent = .23, crossed = false;
  for (let frame = 0; frame < fps && ascent < 2.35; frame++) {
    const next = departureDistance(.23, (frame + 1) / fps);
    assert(next > ascent && next <= 2.35);
    crossed ||= inCloud(next);
    ascent = next;
  }
  assert(crossed && ascent === 2.35, 'Departure skipped the cloud deck or stalled');
  for (const target of [.23, .69, 1.14]) {
    let distance = 2.35, cloudFrames = 0;
    let descended = false;
    for (let frame = 0; frame < fps * 3 && distance - target > .002; frame++) {
      const next = arrivalDistance(distance, target, 1 / fps);
      assert(next < distance && next >= target, 'Arrival stopped or overshot the landmark');
      if (next > 1.65 && next < 2.35) cloudFrames++;
      descended ||= inCloud(next);
      distance = next;
    }
    assert(descended && distance - target <= .002 && cloudFrames / fps > .2 && cloudFrames / fps < .5);
  }
}

// Coastal and offshore stories must stay at their coordinates even when the
// field card, captions and adjacent stories compete for the same screen area.
const shapes = new Map(geo.features.map(f => [f.properties.iso2, f]));
let checked = 0;
for (const country of countries) {
  const { vignettes } = resolveLivingCountryWorld(country);
  for (const [width, height, card] of [[366, 820, 280], [296, 544, 310]]) {
    const reserved = [
      { left: 0, right: width, top: 0, bottom: 104 },
      { left: 0, right: width, top: height - card, bottom: height }
    ];
    for (const focus of vignettes) {
      const projection = buildStoryMapProjection(country, shapes.get(country.iso2), geo, width, height,
        { top: 128, bottom: card + 26, left: 25, right: 25, focus });
      const layout = layoutPhoneVignettes(vignettes, focus, projection, width, height, reserved);
      assert.equal(layout.placed[0]?.vignette.id, focus.id, 'Missing phone marker for ' + focus.id);
      assert(layout.placed.slice(1).every(item => item.captionOffset === null), 'Detached phone caption');
      for (const { vignette, px, py } of layout.placed) {
        const { x, y } = projection.projectLatLonRaw(vignette.lat, vignette.lon);
        assert(px === x && py === y, 'Displaced marker for ' + vignette.id);
      }
      layout.reserved.forEach((rect, i, all) => {
        assert(!all.slice(0, i).some(other => rectsOverlap(rect, other)), 'Overlap at ' + focus.id);
      });
      checked++;
    }
  }
}
console.log(checked, 'portrait Story map layouts and 9 flight timing profiles passed');

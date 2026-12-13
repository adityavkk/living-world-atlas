import { douro, douroHalfWidth, yamuna, yamunaWidth } from '../src/globe/river-courses.js';
import { douroPlots } from '../src/globe/models/garden-valleys.js';
// Run after the build so assertions cover the actual shipped country catalogue.
import assert from 'node:assert/strict';
import { spaceLandmarkPins } from '../src/globe/landmark-spacing.js';
import { crossingZ } from '../src/globe/landmark-scramble.js';
import { positionEye, streetClearance } from '../src/globe/landmark-camera-clearance.js';
import { alternateView, scenicView, fitViewpoint } from '../src/globe/landmark-viewpoints.js';
import { resolveLivingCountryWorld } from '../src/worlds/world-synthesizer.js';
import { haversineKm } from '../src/globe/globe-engine.js';
import { LandmarkFlight } from '../src/globe/landmark-flight.js';
import { Quaternion, Scene } from 'three';
import { clusterSites } from '../src/ui/landmark-clusters.js';
import { BufferGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial, Matrix4, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import countries from '../dist/data/countries.json' with { type: 'json' };
import {
  WORLD_ANCHOR_LANDMARKS, createBiomePlinth, createLandmarkModel,
  getLandmarkModelInfo, resolveLandmarkPlinthBiome
} from '../src/globe/landmark-models.js';
import { BESPOKE_RULES } from '../src/globe/models/classifier.js';
import { ARCHETYPE_BUILDERS, BESPOKE_BUILDERS } from '../src/globe/models/registry.js';
import { mammal, flock } from '../src/globe/models/forest-fauna.js';
import { MATERIAL_SPECS, NIGHT_GLOW_SPECS, getMat } from '../src/globe/models/materials.js';
import { batchTurntable, mergeMeshBucketToGeometry } from '../src/globe/models/batching.js';
import { LandscapeQuality } from '../src/globe/landmark-quality.js';
import { semonkongWidth } from '../src/globe/landmark-waterways.js';
import { makeLandscape } from '../src/globe/landmark-landscape.js';
import { LandmarkWorld } from '../src/globe/landmark-world.js';
import { siteProportions } from '../src/globe/models/site-forms.js';
import { stripDiacritics } from '../src/globe/models/variants.js';

// Globe multiplies the material albedo into the vertex colour once.
// The turntable applies albedo in the shader, after its visibility pass.
{
  const geo = new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute([0,0,0, 0,0,.01, .01,0,0],3));
  geo.setAttribute('color',new Float32BufferAttribute([.8,.3,.1, .2,.6,.4, .5,.1,.3],3));
  geo.setIndex([2,0,1]);
  const mat = new MeshStandardMaterial();
  mat.color.setRGB(.5,.5,.5);
  const source = new Mesh(geo,mat);
  for(const globe of [true,false]) {
    const batch = mergeMeshBucketToGeometry([source],globe,globe);
    const {color} = batch.attributes;
    for(let i=0;i<3;i++)for(let k=0;k<3;k++){
      const expected = geo.attributes.color.array[geo.index.array[i]*3+k]*(globe?.5:1);
      assert(Math.abs(color.array[i*3+k]-expected)<1e-6,'Lost linear terrain colour');
    }
  }
}

// Separately authored Story map indexes must still identify the same place
// after catalogue edits. Multi-site descriptions can have distant anchors.
{
  const extended = new Map([
    ['au_great_barrier_reef', /Great Barrier Reef/],
    ['vn_hue', /Imperial Huế/],
    ['vn_rice_terrace', /Mù Cang Chải/]
  ]);
  let links = 0;
  for (const country of countries) {
    for (const card of resolveLivingCountryWorld(country).vignettes) {
      if (card.landmarkIndex == null) continue;
      const place = country.landmarks[card.landmarkIndex];
      assert(place, 'Unknown visit destination for ' + card.id);
      const sameArea = haversineKm(place.lat, place.lon, card.lat, card.lon) < 30;
      assert(sameArea || extended.get(card.id)?.test(place.name), card.id + ' linked to ' + place.name);
      links++;
    }
  }
  assert(links >= 650);
  console.log(links, 'Story map destinations checked');
}

// A flight starts and ends on the actual map, including the asymmetric
// projection used when the journal is open. Check the opposite hemisphere.
{
  const camera = new PerspectiveCamera(42, 1.6, .25, 420);
  camera.position.set(0, -16, 0);
  camera.up.set(0, 0, 1);
  camera.lookAt(0, 0, 0);
  camera.setViewOffset(1440, 900, 220, 0, 1440, 900);
  const saved = camera.clone();
  const local = new PerspectiveCamera(46, 1.6, .002, 175);
  local.position.y = 2.35;
  local.up.set(0, 0, -1);
  local.lookAt(0, 0, 0);
  const flight = new LandmarkFlight({ scene: new Scene(), camera });
  for (let step = 0; step <= 100; step++) {
    flight.pose(local, new Quaternion(), step / 100);
    assert(flight.camera.position.length() > 10, 'Flight crossed Earth');
    assert(flight.camera.getWorldDirection(new Vector3()).dot(flight.camera.position) < 0);
  }
  assert(flight.camera.position.distanceTo(saved.position) < 1e-7);
  assert(flight.camera.quaternion.angleTo(saved.quaternion) < 1e-7);
  assert(flight.camera.projectionMatrix.equals(saved.projectionMatrix));
  assert(camera.position.equals(saved.position) && camera.projectionMatrix.equals(saved.projectionMatrix));
  flight.dispose();
}

// Use the catalogue's independent subject labels to catch a match on an
// incidental word in a tagline. Mixed sites have both human and natural
// features, e.g. a citadel above a gorge or a bridge in a national park.
const subjects = {
  natural: 'lake_wetland alpine_peak desert_arch_dunes waterfall_canyon baobab_savanna coastal_lighthouse karst_caves coral_atoll glacier_fjord rainforest_canopy megalith_monoliths salt_flat_mirror coastal_dunes volcano_peak terraced_hills geothermal_springs',
  wildlife: 'lake_wetland alpine_peak desert_arch_dunes waterfall_canyon baobab_savanna coastal_lighthouse karst_caves coral_atoll rainforest_canopy steppe_yurt salt_flat_mirror coastal_dunes volcano_peak',
  city: 'adobe_citadel mosque_minaret fortress_castle ancient_ruins colonial_plaza historic_hall cathedral_spire modern_skyline lowland_palace pagoda_temple aqueduct_bridge timber_village',
  heritage: 'lake_wetland adobe_citadel mosque_minaret alpine_peak fortress_castle ancient_ruins colonial_plaza desert_arch_dunes historic_hall cathedral_spire waterfall_canyon baobab_savanna coastal_lighthouse karst_caves coral_atoll rainforest_canopy modern_skyline lowland_palace megalith_monoliths stepped_pyramid pagoda_temple aqueduct_bridge coastal_dunes volcano_peak timber_village terraced_hills',
  culture: 'lake_wetland adobe_citadel mosque_minaret alpine_peak fortress_castle ancient_ruins colonial_plaza desert_arch_dunes historic_hall cathedral_spire waterfall_canyon coastal_lighthouse karst_caves coral_atoll rainforest_canopy modern_skyline megalith_monoliths steppe_yurt pagoda_temple aqueduct_bridge timber_village terraced_hills geothermal_springs'
};
const mixedSites = [
  [/dinant citadel|turaida castle|lake bled/, 'fortress_castle'],
  [/hortobagy/, 'aqueduct_bridge'], [/pompeii/, 'ancient_ruins'],
  [/rovaniemi/, 'timber_village'], [/lekki conservation/, 'rainforest_canopy'],
  [/juba white nile/, 'lake_wetland']
];

const mappedSites = new Set();
const expectedRoutes = [
  [/providence island/,'providence_island',null],
  [/baucau old town/,'baucau_town',null],
  [/dom luis|ribeira waterfront/, 'porto_bridge', null],
  [/ljubljana triple/, 'ljubljana_bridge', null],
  [/skopje old bazaar/, 'skopje_bridge', null],
  [/prizren old stone/, 'prizren_bridge', null],
  [/bryggen/, 'bryggen_wharf', null],
  [/old rauma/, 'rauma_town', null],
  [/lalbagh fort/, 'lalbagh_fort', null],
  [/venetian walls.*nicosia/, 'nicosia_walls', null],
  [/old city of bern/, 'bern_old_town', null],
  [/juba white nile/, 'juba_nile', null],
  [/bangui oubangui/, 'bangui_quay', null],
  [/odesa opera/, 'odesa_opera', null],
  [/hanoi old quarter/, 'hanoi_lake', null],
  [/sindou|isalo/, 'alpine_peak', 'savanna_massif', 'savanna'],
  [/sulaiman-too/, 'alpine_peak', 'steppe_ridge', 'steppe'],
  [/taj mahal/, 'taj_mahal', null, 'park'],
  [/simien mountains/, 'alpine_peak', 'alpine_ridge', 'alpine'],
  [/fortresses of nisa/, 'adobe_citadel', 'excavation'],
  [/historic centre of bukhara|omar ali saifuddien/, 'mosque_minaret', null],
  [/lahore fort/, 'mosque_minaret', null, 'park'],
  [/naqsh-e jahan/, 'mosque_minaret', null, 'desert'],
  [/pula roman|byblos|kato paphos/, 'ancient_ruins', null, 'coast'],
  [/molinere underwater/, 'coral_atoll', 'sculpture_garden'],
  [/dili waterfront/, 'dili_statue', null],
  [/erbil citadel/, 'erbil_tell', null],
  [/old tbilisi/, 'narikala', null],
  [/victoria clocktower/, 'victoria_clock', null],
  [/segou niger/, 'segou_town', null],
  [/museum of islamic art.*doha/, 'doha_museum', null],
  [/sundarbans/, 'lake_wetland', 'mangrove'],
  [/uros floating/, 'lake_wetland', 'reed_islands'],
  [/okavango inland/, 'lake_wetland', 'delta'],
  [/kakum national/, 'rainforest_canopy', 'walkway', 'tropical'],
  [/singapore botanic/, 'rainforest_canopy', 'botanic'],
  [/south tarawa lagoon/, 'coral_atoll', 'causeway'],
  [/samana bay/, 'coral_atoll', 'whale_bay'],
  [/malbork/, 'fortress_castle', 'brick_keep'],
  [/hill of crosses/, 'cathedral_spire', 'crosses'],
  [/hallstatt/, 'alpine_peak', 'alpine_lake', 'alpine'],
  [/grossglockner high/, 'alpine_peak', 'alpine_pass', 'alpine'],
  [/chefchaouen/, 'adobe_citadel', 'blue_medina'],
  [/berbera|massawa|lamu old|stone town of zanzibar/, 'adobe_citadel', 'coral_port'],
  [/stone quarters of jerusalem|historic hebron/, 'adobe_citadel', 'stone_quarter'],
  [/shibam|old city of sana/, 'adobe_citadel', 'tower_houses'],
  [/mohenjo-daro/, 'adobe_citadel', 'excavation'],
  [/bamiyan/, 'adobe_citadel', 'cliff_niches'],
  [/majuro atoll/, 'coral_atoll', 'majuro'],
  [/curonian spit/, 'coastal_dunes', 'baltic', 'dunes'],
  [/lencois maranhenses/, 'coastal_dunes', 'lagoon', 'dunes'],
  [/khor al adaid/, 'coastal_dunes', 'inland_sea', 'dunes'],
  [/ras al jinz/, 'coastal_dunes', 'turtle_beach', 'dunes'],
  [/banc d.arguin/, 'coastal_dunes', 'sandbanks', 'dunes'],
  [/skeleton coast/, 'coastal_dunes', 'fog', 'dunes'],
  [/sigatoka/, 'coastal_dunes', 'pacific', 'dunes'],
  [/schonbrunn|rundale|drottningholm/, 'lowland_palace', 'baroque', 'park'],
  [/nesvizh/, 'lowland_palace', 'renaissance', 'park'],
  [/diocletian/, 'lowland_palace', 'roman', 'park'],
  [/grand canyon/, 'grand_canyon', null, 'desert'],
  [/sydney opera/, 'sydney_opera', null, 'coast'],
  [/mole national park/, 'baobab_savanna', null, 'savanna'],
  [/cliffs of moher/, 'coastal_lighthouse', 'cliffs', 'coast'],
  [/tree of life/, 'tree_of_life', null, 'desert'],
  [/atacama desert|erg chebbi/, 'desert_arch_dunes', 'sand_sea', 'desert'],
  [/al ain oasis|siwa oasis/, 'desert_arch_dunes', 'oasis', 'desert'],
  [/fish river canyon|charyn canyon/, 'waterfall_canyon', 'gorge', 'desert'],
  [/sir bani yas|central kalahari/, 'baobab_savanna', 'dry_scrub', 'desert'],
  [/serengeti|amboseli/, 'baobab_savanna', 'grassland', 'savanna'],
  [/lake saimaa/, 'lake_wetland', 'wooded', 'boreal'],
  [/lake baikal/, 'lake_wetland', 'upland', 'alpine'],
  [/black forest|bialowieza/, 'rainforest_canopy', 'temperate', 'temperate'],
  [/katse dam|itaipu|delta works/, 'aqueduct_bridge', 'dam'],
  [/jungfrau-aletsch|hunza valley/, 'glacier_fjord', 'alpine', 'alpine'],
  [/ngorongoro|atitlan/, 'volcano_peak', 'caldera']
];
const checkedRoutes = new Set();
const matches = new Set();
const archetypes = new Set();
const variants = new Set();
const plinths = new Set();
let count = 0, mostGlobeCalls = 0, mostViewerBatches = 0;

function checkGeometry(group, label, limit) {
  const point = new Vector3();
  let meshes = 0, radius = 0, height = 0;
  group.updateMatrixWorld(true);
  group.traverse(mesh => {
    if (!mesh.isMesh) return;
    meshes++;
    const { position, normal, color } = mesh.geometry.attributes;
    assert(position?.count && position.count === normal?.count, label);
    assert(mesh.matrixWorld.elements.every(Number.isFinite), label);
    assert(!color || color.array.every(Number.isFinite), label);
    assert(position.array.every(Number.isFinite), label);
    assert(normal.array.every(Number.isFinite), label);
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
      radius = Math.max(radius, point.x * point.x + point.z * point.z);
      height = Math.max(height, point.y);
    }
    const key = mesh.material.name;
    if (key) assert(MATERIAL_SPECS[key] || NIGHT_GLOW_SPECS[key], label + ' invalid material ' + key);
  });
  assert(meshes && Number.isFinite(height) && height > 0, label);
  assert(Math.sqrt(radius) <= limit + 1e-6, label + ' footprint ' + Math.sqrt(radius));
  return meshes;
}

function terrainColour(landscape,x,z) {
  const {position,color} = landscape.group.children.find(m=>m.geometry?.attributes.occlusion).geometry.attributes;
  let nearest=0, distance=Infinity;
  for(let i=0;i<position.count;i++){
    const d=(position.getX(i)-x)**2+(position.getZ(i)-z)**2;
    if (d<distance) {nearest=i; distance=d;}
  }
  return new Vector3().fromBufferAttribute(color,nearest);
}

let cityAngles=0, cityCount=0;
function checkCityCamera(land,model,label) {
  land.enclose(model.group);
  const eye=new Vector3(),target=new Vector3(),live=new Vector3();
  const ray=new Raycaster();
  model.group.updateMatrixWorld(true);
  for(const distance of [.34,.18,.09]) for(let j=0;j<12;j++){
    const a=land.bearing+Math.PI*j/6;
    target.set(.034*Math.sin(3*a), Math.max(.04,model.topY*.44), .023*Math.cos(2*a));
    const aspect=[.46,1.6,2.16][j%3];
    positionEye(eye,target,distance,.097,a,land,model.modelId,aspect);
    positionEye(live.copy(target),live,distance,.097,a,land,model.modelId,aspect);
    assert(live.equals(eye),label+' different clearance for in-place render');
    assert(eye.y>=land.heightAt(eye.x,eye.z)+.0089,label+' camera under terrain');
    const direction=target.clone().sub(eye);
    const pitch=Math.atan2(-direction.y,Math.hypot(direction.x,direction.z));
    assert(Number.isFinite(pitch) && (distance<.34 || pitch<1.08),label+' obstructed skyline at '+a);
    direction.normalize();
    const side=new Vector3(Math.cos(a),0,-Math.sin(a));
    for(const u of [-1,0,1]){
      ray.set(eye,direction.clone().addScaledVector(side,u*.42*aspect).normalize());
      ray.far=.012;
      assert(!ray.intersectObject(model.group,true).length,label+' near plane cuts through monument');
    }
    cityAngles++;
  }
  cityCount++;
}

// The long phone camera arm used to pass through the orbit of the birds.
// Check the projected wing span across a complete circuit at phone size.
function checkFlock(land, model) {
  const birds = land.group.getObjectByName('gliding-birds');
  const camera = new PerspectiveCamera(46,390/844,.002,175);
  const target = new Vector3(0,.048,.086);
  positionEye(camera.position,target,Math.max(.68,model.radius*3.24/camera.aspect),
    20*Math.PI/180,land.bearing,land,model.modelId,camera.aspect);
  camera.lookAt(target);
  camera.updateMatrixWorld();
  const p = new Vector3(), mat = new Matrix4();
  const wing = birds.geometry.attributes.position;
  let widest = 0;
  for(let t=0;t<70;t+=.04) {
    land.update(t,false,camera.position);
    for(let i=0;i<birds.count;i++) {
      birds.getMatrixAt(i,mat);
      p.setFromMatrixPosition(mat).project(camera);
      if(Math.abs(p.x)>1.06 || Math.abs(p.y)>1.04 || p.z>1 || p.z<0) continue;
      let left=Infinity,right=-Infinity;
      for(let k=0;k<wing.count;k++){
        p.fromBufferAttribute(wing,k).applyMatrix4(mat).project(camera);
        left=Math.min(left,p.x);
        right=Math.max(right,p.x);
      }
      widest=Math.max(widest,(right-left)*195);
    }
  }
  assert(widest>1 && widest<14,'Phone Taj bird span '+widest+' px');
  console.log('Taj portrait, widest bird over 70 seconds',widest.toFixed(1),'CSS pixels');
}

// Keep the two cliff forts in the same establishing shot. At landscape
// widths the top row holds search, Nearby and the tools buttons.
function checkMuscatFraming(land,model){
  for(const [width,height] of [[1440,900],[1024,768],[812,375]]){
    const camera=new PerspectiveCamera(46,width/height,.002,175);
    const view={camera,model,land,width,height};
    LandmarkWorld.prototype.fit.call(view);
    const target=new Vector3(0,view.focusHeight,view.focusZ);
    const pitch=((model.topY<.17?19:14)+land.tilt)*Math.PI/180;
    positionEye(camera.position,target,view.home,pitch,land.bearing,land,model.modelId,camera.aspect);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    for(const side of [-1,1]){
      const x=side*.5, z=-.35;
      const p=new Vector3(x,land.terrainHeight(x,z)+.055,z).project(camera);
      const top=height*(1-p.y)/2, left=width*(1+p.x)/2;
      assert(left>8 && left<width-8 && top>0 && top<height,'Fort outside view '+[width,side,top,left]);
      if(height>500)assert(top>58,'Fort in toolbar '+[width,side,top,left]);
    }
  }
}

// Reproject both banks through the actual camera, including roof clearance.
// Test the tower corners and not just the centre of the Ušće district.
function checkRiverViews(land,model,name){
  const belgrade=model.modelId==='belgrade_fort';
  const features=belgrade
    ? [[-.482,.02,-.049],[-.482,.169,.001],[-.432,.17,.001],[-.482,.02,.001],[0,.104,0]]
    : model.modelId==='budapest_parliament'
      ? [[0,.15,0],[.33,.235,.665],[.367,.075,.264]]
      : [[0,.124,0],[-.29,-.027,-.32],[-.17,-.051,-.37]];
  for (const [width,height] of [[1440,900],[1024,768],[768,1024],[812,375],[390,844]]) {
    const camera=new PerspectiveCamera(46,width/height,.002,175);
    const fit={camera,model,land,width,height};
    LandmarkWorld.prototype.fit.call(fit);
    const views=[fitViewpoint(scenicView(name),camera.aspect,land,model.modelId)];
    if (belgrade) views.push({
      x:fit.focusX,y:fit.focusHeight,z:fit.focusZ,distance:fit.home,yaw:fit.homeYaw,
      pitch:((model.topY<.17?19:14)+land.tilt)*Math.PI/180
    });
    for (const pose of views) {
      const target=new Vector3(pose.x,pose.y,pose.z);
      positionEye(camera.position,target,pose.distance,pose.pitch,pose.yaw,land,model.modelId,camera.aspect);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      for (const point of features) {
        const p=new Vector3(...point).project(camera);
        const right=width*(1-p.x)/2;
        if (belgrade && width<500 && pose===views[0]) {
          assert(p.y>-.50,name+' scenic view behind portrait sheet');
        }
        assert(right>(width<500?40:64) && right<width-20 && Math.abs(p.y)<.8,
          name+' framing at '+width+' / '+[...point,right,p.y]);
      }
    }
  }
}

function checkLandscape(landmark, country, model, label) {
  const landscape = makeLandscape(landmark, country, model);
  landscape.update(1, false);
  if(model.modelId==='taj_mahal')checkFlock(landscape,model);
  if (model.modelId==='belgrade_fort'||landscape.castle==='gauja') checkRiverViews(landscape,model,landmark.name);
  const ground = landscape.terrainHeight;
  if (/^Historic Jeddah/.test(landmark.name)) {
    assert.equal(landscape.district, 'balad', label);
    assert(!landscape.surface && ground(0,.15) >= .0119, label+' flooded market');
  }
  if (/^Shangani Old Quarter/.test(landmark.name)) {
    assert.equal(landscape.district, 'shangani', label);
    for (const x of [-.1,0,.1]) {
      assert(ground(x,0) > .02 && ground(x,.15) < landscape.heightAt(x,.15), label+' missing beach');
    }
  }
  if (model.modelId === 'budapest_parliament') {
    checkRiverViews(landscape,model,landmark.name);
    assert.equal(landscape.district, 'budapest', label);
    // The entire façade belongs on one continuous embankment. A strip of
    // water behind the building would turn the Parliament into an island.
    for (let i = -8; i <= 8; i++) {
      const x = i * .02;
      for (const z of [-.18, -.066, 0, .058]) {
        assert(ground(x,z) > .022, label+' detached Pest riverbank');
      }
      assert(ground(x,.21) < 0 && ground(x,.6) > .05, label+' missing Danube or Buda hill');
    }
  }
  if (/^Alto Douro/.test(landmark.name)) {
    const terrace=landscape.group.getObjectByName('Douro');
    const probe=new Raycaster(new Vector3(),new Vector3(0,-1,0));
    for(const {x,z,y,w,d} of douroPlots)for (const a of [-.5,0,.5])for (const b of [-.5,0,.5]) {
      probe.ray.origin.set(x+a*w,.4,z+b*d);
      const hit=probe.intersectObject(terrace,false)[0];
      assert(hit && Math.abs(hit.point.y-y)<.00001,label+' unsupported terrace plot at '+x+','+z);
    }
  }
  if (/^Mount Damavand/.test(landmark.name)) {
    const rock=model.group.children.find(m=>m.material.name==='crag');
    const {position}=rock.geometry.attributes;
    let tested=0;
    for (let k=0;k<position.count;k++) {
      const y=position.getY(k);
      if(y<.124)continue;
      assert(ground(position.getX(k),position.getZ(k))<y,label+' ground breaks through summit');
      tested++;
    }
    assert(tested>100,label+' summit missing');
  }
  if (/^To-Sua/.test(landmark.name)) {
    assert(ground(.21,0)<.01 && Math.abs(landscape.heightAt(.21,0)-.01216)<1e-5, label+' Pacific missing');
    assert(ground(-.16,0)>.042,label+' lava shelf missing');
  }
  const rivers=model.group.userData.rivers;
  if (rivers) {
    forestOutlets++;
    const anchors=/SGang/.test(landmark.name)?[[-72,6],[-35,1],[6,9],[55,0]]:
      /Dja Faunal/.test(landmark.name)?[[-27,17],[33,22]]:
      /Manuel Antonio/.test(landmark.name)?[[-81,8]]:
      /Kinabatangan/.test(landmark.name)?[[-71,98],[-30,112]]:[];
    const scale=siteProportions(model.modelId,model.form);
    for(const [u,v] of anchors)for(const dx of [-8,8])for(const dz of [-8,8]){
      const x=(u+dx)*scale.width/1000,z=(v+dz)*scale.depth/1000;
      assert.equal(ground(x,z),landscape.heightAt(x,z),label+' submerged shore detail');
    }
    assert(landscape.caps.some(mesh=>mesh.userData.riverbed),label+' double river surface');
    for (const side of [-1,1]) {
      for(let k=1;k<=10;k++){
        const x=side*(.12+k*.023);
        const section=Array.from({length:101},(_,i)=>{
          const z=(i-50)*.009;
          return landscape.heightAt(x,z)-ground(x,z);
        });
        assert(Math.max(...section)>.002 && Math.min(...section)===0,label+' missing river outlet or bank');
      }
    }
  }
  if (model.modelId === 'odesa_opera') {
    assert(ground(.086,-.07) - ground(.086,.108) > .047 && ground(.086,.17) > .006 && ground(.086,.27) < 0,
      label+' must descend from the boulevard to the harbour');
  }
  if (model.modelId === 'belgrade_fort') {
    assert(ground(0,0) > .063 && ground(-.27,0) < 0 && ground(0,.202) > .06,
      label+' missing cliff or dry approach above the confluence');
  }
  if(model.modelId==='belgrade_fort'){
    // Trace the lower Sava to the main stem. Both banks must still exist.
    for(let j=0;j<=40;j++){
      const z=.19-j*.0105,x=-.296-.063*Math.sin(z*6);
      assert(ground(x,z)<0,label+' discontinuous confluence');
      if(z>-.09)assert(ground(x-.13,z)>0 && ground(x+.13,z)>0,label+' missing Sava bank');
    }
  }
  const grounds = [
    [/kuressaare/i,'saare',0,.202], [/kronborg/i,'sound',0,.202],
    [/gravensteen/i,'ghent',.222,0], [/malbork/i,'nogat',-.27,0],
    [/mir castle/i,'mir',0,-.38], [/turaida/i,'gauja',0,-.46],
    [/ambohimanga/i,'rova'], [/petrovaradin/i,'novi',0,.30],
    [/guaita fortress/i,'guaita'], [/cesta tower/i,'cesta'], [/spiš castle/i,'spis']
  ].find(([name]) => name.test(landmark.name));
  if (grounds) {
    const [,id,x,z] = grounds;
    assert.equal(landscape.castle,id,label+' missing castle setting');
    if (id==='gauja')assert(landscape.group.getObjectByName('GaujaSandstone'),label+' missing river bluffs');
    if (id==='ghent')for(const [a,b] of [[-.187,0],[0,-.18],[0,.202]])
      assert(ground(a,b)<0,label+' interrupted moat');
    if (id==='mir') {
      assert(landscape.surface?.calm && makeLandscape(landmark,country,model,0).surface?.calm,label+' missing pond reflection');
    }
    if (['rova','guaita','cesta','spis'].includes(id)) assert(ground(0,0) - ground(0,.34) > (id==='spis'?.04:.08),label+' missing ridge');
    else {
      const water = landscape.surface.lake.position.y;
      assert(ground(0,0) > water && ground(x,z) < water,label+' flooded keep or missing channel');
    }
  }
  if(model.modelId==='winter_palace'){
    assert(landscape.terrainHeight(0,-.259)<0 && landscape.terrainHeight(0,-.43)>.005,label+' missing Neva bank');
    assert(landscape.terrainHeight(0,.12)>.005,label+' flooded Palace Square');
  }
  if(model.modelId==='qaboos_mosque' || model.modelId==='phnom_penh_palace'){
    assert(landscape.surface?.lake && landscape.terrainHeight(0,-.41)<0,label+' dry waterfront');
    assert(landscape.terrainHeight(0,0)>.008,label+' flooded courtyard');
    if(model.modelId==='qaboos_mosque')for(const side of [-1,1])
      assert(landscape.terrainHeight(side*.5,-.35)>.14,label+' missing fortified headland');
  }
  if(model.modelId==='qaboos_mosque')checkMuscatFraming(landscape,model);
  if(model.modelId==='phnom_penh_palace'){
    for(const [x,z] of [[-.398,-.627],[.326,-.402],[.291,-.182],[.27,-.351],[.205,-.431],[.42,-.90]])
      assert(landscape.terrainHeight(x,z)>.001,label+' submerged hotel or bridge landing '+[x,z]);
    assert(landscape.terrainHeight(.31,-.66)<0,label+' missing channel under bridge');
  }
  if(/lekki/i.test(landmark.name)){
    const h=landscape.terrainHeight;
    assert(h(0,-.54)<h(0,-.78)-.01 && h(0,0)<h(.26,0)-.01,label+' missing lagoon and mangrove islets');
  }
  if(country.iso2==='LB' && model.modelId==='historic_hall'){
    assert(landscape.surface?.lake && landscape.terrainHeight(0,.12)<0,label+' Beirut shore');
    assert(landscape.terrainHeight(0,0)>.01,label+' submerged museum');
  }
  const view=scenicView(landmark.name) ?? alternateView(model,landscape,model.topY*.44,0);
  assert(Object.values(view).every(Number.isFinite) && view.distance>0,label+' missing scenic view');
  if (model.modelId==='vigan_street') {
    assert(landscape.district && !landscape.surface,label+' missing inland streets');
    for(const z of [-.2,0,.2]) assert(landscape.terrainHeight(0,z)>.01,label+' flooded street');
  }
  if(model.modelId==='phoenix_atoll') {
    assert(landscape.terrainHeight(0,0)<landscape.heightAt(0,0),label+' missing lagoon');
  }
  if (landscape.mapped) {
    assert.equal(typeof landscape.clearance,'function',label+' missing camera clearance');
    if(landscape.mapped==='amsterdam_canals'||landscape.mapped==='bruges'){
      const z=landscape.mapped==='bruges'?.077:.066;
      for(let i=-12;i<=12;i++){
        const x=i*.015;
        assert(landscape.terrainHeight(x,z)<landscape.heightAt(x,z)-.004,label+' land across canal');
        assert(landscape.terrainHeight(x,z-.082)>landscape.heightAt(x,z),label+' missing quay');
      }
    }
    const city = landscape.group.getObjectByName('mappedDistrict');
    assert(city?.userData.facadeTriangles > 0 && city.userData.roadTriangles > 0, label + ' missing mapped streets or roofs');
    if (['porto_bridge','taj_mahal'].includes(landscape.mapped)) {
      const {facadeTriangles,roadTriangles}=city.userData;
      assert(facadeTriangles > 1000 && roadTriangles > 150,label+' missing riverside street network');
    }
    assert(!mappedSites.has(landscape.mapped), label + ' duplicate district');
    mappedSites.add(landscape.mapped);
    if (['burj_khalifa','petronas_towers','bayterek','brandenburg_gate'].includes(landscape.mapped)) {
      const fleet=landscape.group.getObjectByName('traffic');
      assert(fleet?.count>0,label+' missing mapped traffic');
      const previous=fleet.instanceMatrix.array.slice();
      landscape.update(2,false);
      assert(previous.some((value,i)=>value!==fleet.instanceMatrix.array[i]),label+' traffic not moving');
    }
    const { index, attributes } = city.geometry;
    assert(index.array.every(k => k < attributes.position.count), label + ' invalid district face');
    for (const a of Object.values(attributes)) assert(a.array.every(Number.isFinite), label + ' invalid building data');
  }
  if(landscape.mapped==='shibuya'){
    assert(landscape.group.getObjectByName('signLight')?.count>=30,label+' missing scramble crossing signs');
    assert(landscape.terrainHeight(0,crossingZ)>landscape.terrainHeight(0,.12)+.015,label+' missing moat');
  }
  if(['hagia_sophia','wat_arun'].includes(model.modelId)){
    const thai=model.modelId==='wat_arun';
    assert(landscape.surface?.lake,label+' missing river reflections');
    const bank=thai?-.305:-.368;
    assert(landscape.terrainHeight(0,bank)<-.01,label+' river is dry');
    assert(landscape.terrainHeight(0,bank-.24)>.009,label+' opposite shore is flooded');
    assert(landscape.terrainHeight(0,0)>.008,label+' temple site is flooded');
    if(!thai)assert(landscape.terrainHeight(.59,0)<-.01,label+' missing strait');
  }
  if(landscape.mapped==='tartu_university'){
    assert(landscape.terrainHeight(-.314,-.061)>.05,label+' missing Toomemägi');
    assert(landscape.terrainHeight(0,-.236)<0,label+' dry Emajõgi');
  }
  if(landmark.name.startsWith('Lekki Conservation')){
    const lamp=landscape.group.getObjectByName('canopyLantern');
    assert(lamp?.isPointLight && !lamp.castShadow && lamp.intensity===0,label+' daytime canopy lamp');
    landscape.update(2,true);
    assert(lamp.intensity>0,label+' unlit canopy walkway');
    landscape.update(3,false);
    assert.equal(lamp.intensity,0,label+' canopy lamp did not turn off');
  }
  if(landscape.mapped==='riga_centre'){
    assert(landscape.terrainHeight(-.41,0)<-.01,label+' missing Daugava');
    for(const x of [-.61,-.18])assert(landscape.terrainHeight(x,0)>.01,label+' missing riverbank');
  }
  if(['zadar_forum','belgrade_fort','winter_palace'].includes(model.modelId)){
    const layer=landscape.group.getObjectByName('walker');
    assert(layer?.count>0,label+' missing promenade walkers');
    const previous=layer.instanceMatrix.array.slice();
    landscape.update(3,false);
    assert(previous.some((v,i)=>v!==layer.instanceMatrix.array[i]),label+' static encounter');
  }
  if(model.modelId==='kuwait_towers'){
    for(const z of [0,.08,.16,.24]) assert(landscape.terrainHeight(0,z)>.015,label+' detached point');
    assert(landscape.terrainHeight(0,-.24)<0,label+' missing Gulf');
  }
  if(model.modelId==='bran_castle'){
    assert(landscape.terrainHeight(0,0)>landscape.terrainHeight(0,.29)+.065,label+' missing ridge');
    assert(landscape.group.getObjectByName('pine')?.count>200,label+' missing Carpathian woods');
  }
  if(model.modelId==='brandenburg_gate'){
    const spree=landscape.group.getObjectByName('Spree');
    assert(spree && landscape.heightAt(-.49,-.407)>spree.position.y,label+' missing island');
    for(const z of [-.568,-.246]) assert(landscape.heightAt(-.49,z)<spree.position.y,label+' blocked Spree');
  }
  if(/bissau velho/i.test(label)) {
    const hulls=landscape.group.getObjectByName('hull');
    const poses=landscape.group.getObjectByName('sail').instanceMatrix.array;
    assert(hulls && poses.length,label+' missing sailboats');
    for(let i=0;i<poses.length;i+=16){
      assert(landscape.terrainHeight(poses[i+12],poses[i+14])<.0003,label+' boat stranded on land');
    }
  }
  if(/etosha/i.test(label)){
    for(const z of [-.34,-.67,-1]) assert(terrainColour(landscape,0,z).z>.54,label+' truncated salt pan');
  }
  if(/icehotel|rotorua/i.test(label)){
    const samples=/icehotel/i.test(label)?[[.33,.14],[-.29,-.22]]:[[-.14,-.86],[0,-1]];
    for(const [x,z] of samples) {
      const colour=terrainColour(landscape,x,z);
      assert(colour.z-colour.x>.26,label+' missing lake or frozen river');
    }
  }
  if (['sculpture_garden', 'reef_shelf'].includes(model.variant)) {
    assert(landscape.underwater, label + ' missing seabed');
    landscape.update(1.5, true);
  }
  // Check the geometry of named architectural features as well as routing.
  // A correct classifier alone cannot catch a missing component or backdrop.
  const parts = feature => model.group.children.filter(mesh => mesh.userData.feature === feature);
  function instances(name) {
    const layer = landscape.group.getObjectByName(name);
    assert(layer?.isInstancedMesh && layer.count > 0, label + ' missing ' + name);
    return layer.count;
  }
  if (model.modelId === 'ha_long_bay') {
    const ridges=landscape.group.getObjectByName('Tonkin limestone ridges');
    assert(ridges?.userData.islets>=55,label+' missing outer limestone chains');
    assert(instances('streetlight')>=30,label+' missing floating villages');
    assert(landscape.terrainHeight(-1.02,.75)>.035,label+' Cát Bà missing');
    const tide = landscape.surface.lake.position.y;
    for (const [x,z] of [[-.72,-.62],[-.677,-.8],[-.52,-.72]]) {
      assert(tide - landscape.terrainHeight(x,z) > .005,label+' closed tidal inlet at '+x+','+z);
    }
    assert(landscape.terrainHeight(.02,-.39)>.035,label+' northern shore missing');
    for(let i=1;i<15;i++) {
      assert(landscape.terrainHeight(i*.018,i*.05)<0,label+' blocked approach channel');
    }
  }
  // Follow each bend beyond the landmark footprint and sample both banks.
  if (model.modelId === 'porto_bridge') {
    // The overhead approach also sees the slopes beyond the quay models.
    const houses = landscape.group.getObjectByName('house');
    const banks = [0, 0], matrix = new Matrix4(), count = instances('house');
    for (let i=0; i<count; i++) {
      houses.getMatrixAt(i, matrix);
      const {12:x, 14:z} = matrix.elements;
      if (Math.hypot(x,z) > 1.15) banks[Number(x > douro(z))]++;
    }
    assert(banks.every(n => n >= 100), label+' outer streets missing on Douro banks '+banks);
    for (const z of [-1.38,-1.12,-.82,-.67,-.45,-.27,.27,.45,.67,.82,1.12,1.38]) {
      const x = douro(z);
      assert(landscape.terrainHeight(x,z) < 0, label+' Douro blocked');
      for (const side of [-1,1]) {
        assert(landscape.terrainHeight(x + side*(douroHalfWidth(z)+.018),z) > .02, label+' Douro bank missing');
      }
    }
  }
  if (model.modelId === 'taj_mahal') {
    // Trace the broad reach around the fort, Taj and eastern orchards.
    for (const [x,z] of [[-.88,-1.37],[-.45,-.59],[0,-.31],[.72,-.97],[1.78,-1.316]]) {
      assert(Math.abs(yamuna(x)-z)<.025,label+' displaced Yamuna bend at '+x);
    }
    // Check both margins of each bend on the two distinct terrain grids.
    for (const grid of [landscape, makeLandscape(landmark,country,model,0)]) {
      for (let i=-130;i<=130;i++) {
        const x=i*.02, z=yamuna(x), width=yamunaWidth(x);
        for(const side of [-1,1]) {
          assert(grid.terrainHeight(x,z+side*(width-.018))<0,label+' dry reach at '+x);
          assert(grid.terrainHeight(x,z+side*(width+.018))>0,label+' flooded bank at '+x);
        }
      }
    }
    for (const x of [-.93,-.7,-.42,-.25,0,.25,.5,.75,.93]) {
      const z = yamuna(x);
      assert(landscape.terrainHeight(x,z) < 0, label+' Yamuna blocked');
      for (const side of [-1,1]) assert(landscape.terrainHeight(x,z + side*.125) > 0, label+' Yamuna bank missing');
    }
  }
  if (/^(porto|ljubljana|skopje|prizren)_bridge$/.test(model.modelId)) {
    for (const z of [-.22,0,.22]) {
      assert(landscape.terrainHeight(0,z)<landscape.heightAt(0,z)-.005,label+' river blocked');
      for (const x of [-.13,.13]) assert(landscape.heightAt(x,z)>.02,label+' missing embankment');
    }
    assert(landscape.caps.some(mesh=>mesh.userData.bridgeBank),label+' duplicate riverbanks');
    assert(instances('streetlight')>=20,label+' missing quay lamps');
    assert(landscape.surface?.lake && instances('walker')>10,label+' empty crossing');
    const positions=landscape.group.getObjectByName('walker').instanceMatrix.array;
    const x=positions[12];
    landscape.update(2,false);
    assert(Math.abs(positions[12]-x)>.001,label+' stationary pedestrians');
    const low=makeLandscape(landmark,country,model,0);
    assert(!low.surface,label+' low quality must skip reflection pass');
  }
  if (model.variant==='inland_sea') {
    // Follow the new meanders all the way through the mouth into the Gulf.
    for(let i=0;i<=256;i++){
      const z=i*.002;
      const centre=.084+.085*Math.sin(z*17-.62);
      assert(landscape.terrainHeight(centre,z)<landscape.heightAt(centre,z)-.003,label+' blocked tidal channel');
      if (z<.25) for (const x of [-.3,.3]) assert(landscape.terrainHeight(x,z)>.011,label+' missing flanking dune');
    }
  } else if(model.variant==='sandbanks') {
    for(const x of [-.26,0,.26]) {
      const heights=Array.from({length:31},(_,i)=>landscape.terrainHeight(x,-.25+i*.015));
      assert(heights[0]>.011 && heights.at(-1)<.01,label+' missing desert or sea');
      assert(heights.slice(13,26).some(h=>h>.011) && heights.slice(13,26).some(h=>h<.01),label+' missing tidal channels');
    }
  } else if (model.modelId==='coastal_dunes' && model.variant!=='lagoon') {
    for(const x of [-.26,0,.26]) {
      assert(landscape.terrainHeight(x,0)>.011,label+' interrupted coastal sand');
      assert(landscape.terrainHeight(x,.20)<.01,label+' land across open water');
    }
  }
  if (/bock casemates/i.test(label)) {
    assert(landscape.district && landscape.terrainHeight(0,-.08)>.08,label+' missing old quarter');
    assert(landscape.terrainHeight(0,.089)<.01,label+' blocked Alzette');
  }
  if (/rabaul caldera/i.test(label)) {
    assert(landscape.terrainHeight(0,-.22)>.014,label+' disconnected north shore');
    assert(landscape.terrainHeight(0,.22)<0,label+' closed caldera');
  }
  if (model.modelId==='doha_museum') {
    assert(landscape.terrainHeight(0,-.11)>.009,label+' causeway interrupted');
    assert(landscape.terrainHeight(.14,0)<0,label+' missing bay');
  }
  if (['venice_campanile','narikala'].includes(model.modelId)) {
    assert(landscape.caps.some(m=>m.userData.quayWater),label+' turntable water left on river');
    assert(landscape.terrainHeight(0,.102)<0,label+' land across river');
  }
  if (/eiffel tower/i.test(label)) {
    assert(parts('puddledIron').reduce((sum,m)=>sum+m.geometry.attributes.position.count,0)>12000,
      label+' missing structural ironwork');
    for (const kind of ['leaves','traffic','trafficLight','streetlight']) instances(kind);
    const vehicle = landscape.group.getObjectByName('traffic').instanceMatrix.array;
    const x = vehicle[12], z = vehicle[14];
    const lamp = landscape.group.getObjectByName('streetlight').material;
    const day = lamp.emissiveIntensity;
    landscape.update(2, true);
    assert(Math.hypot(vehicle[12]-x,vehicle[14]-z)>0.001,'Stationary Paris traffic');
    assert(lamp.emissiveIntensity>day,'Night lamps did not light');
    const terrain = landscape.group.children.find(e=>e.geometry?.attributes.occlusion);
    assert(terrain.geometry.attributes.occlusion.array.some(v=>v>0.2),'No urban ground contact shading');
  }
  if (/skellig michael/i.test(label)) {
    assert.equal(landscape.habitat,'atlantic');
    assert(!landscape.group.getObjectByName('trunk'),label + ' unexpected wooded shore');
    for (const x of [-1,-0.5,0.5,1]) assert(landscape.heightAt(x,0)<0.02,label + ' blocked ocean');
  }
  if (/chobe riverfront/i.test(label)) assert.equal(landscape.habitat,'floodplain');
  if (/gishora royal/i.test(label)) assert.equal(landscape.habitat,'highland');
  if (/kakadu national/i.test(label)) assert(parts('ochreFish').length,label + ' missing art');
  if (/galle dutch fort|historic district of old québec|mutsamudu citadel/i.test(label)) {
    assert(landscape.caps.some(mesh => mesh.userData.earthwork),label + ' exposed platform');
  }
  if (/historic centre of bukhara/i.test(label)) {
    for (const feature of ['kalyanShaft', 'bukharaIwan', 'lyabiHauz']) assert(parts(feature).length, label + ' missing ' + feature);
    for (const layer of ['arkGate', 'arkWall', 'bazaarDome']) instances(layer);
    assert.equal(landscape.district, 'bukhara', label);
  }
  if (/omar ali saifuddien/i.test(label)) {
    assert.equal(landscape.district, 'kampong', label);
    assert(instances('stilt') >= 40 && instances('walkway') > 10, label);
    assert.equal(instances('barge'), 1, label);
    assert(landscape.heightAt(0, -0.49) < 0.002 && landscape.heightAt(0, 0.16) < 0.002, label);
  }
  if (/naqsh-e jahan/i.test(label)) {
    const arcade = parts('maidanArcade');
    assert.equal(parts('maidanPool').length, 1, label);
    const pool = parts('maidanPool')[0].position.z;
    assert(parts('shahGate').some(m => m.position.z < pool-0.09), label + ' missing southern gateway');
    assert(parts('qeysariehGate').some(m => m.position.z > pool+0.09), label + ' missing northern gateway');
    for (const sign of [-1,1]) {
      assert(arcade.filter(m => sign*m.position.x > 0.04).length >= 40, label + ' missing side arcades');
      assert(arcade.filter(m => sign*(m.position.z-pool) > 0.116).length >= 10, label + ' missing end arcades');
    }
  }
  if (/shaki khans/i.test(label)) {
    assert.equal(landscape.biome,'park',label);
    assert.equal(parts('shebeke').length, 6, label + ' missing lattice screens');
    assert.equal(parts('shakiPool').length, 1, label + ' missing fountain');
  }
  if (/pristina national library/i.test(label)) {
    assert.equal(model.group.children.filter(m => m.material.name === 'operaSail').length, 99, label + ' missing domes');
  }
  if (/bibliotheca alexandrina|katara cultural village|white city of tel aviv/i.test(label)) {
    assert(landscape.seafront && landscape.heightAt(-.12,-.45) < .002, label + ' missing waterfront');
    if (country.iso2 === 'EG') {
      assert(landscape.heightAt(.08,-.484)>.01,label+' no rock under Qaitbay');
      assert(landscape.heightAt(.08,-.32)<.002,label+' closed inner harbour');
    }
  }
  if (/galle dutch fort/i.test(label)) {
    assert(landscape.heightAt(-0.058,0.083) <= landscape.groundLevel+0.0002, label + ' fishermen need water');
  }
  if (/chobe riverfront/i.test(label)) {
    assert(landscape.channel && landscape.caps.length > 1, label + ' missing channel');
    for (const x of [-0.22,0.22]) {
      const transect = Array.from({length:41},(_,i) => landscape.heightAt(x,(i-20)/100));
      assert(Math.min(...transect)<landscape.groundLevel, label + ' river ends at perimeter');
    }
  }
  if (/bibliotheca alexandrina/i.test(label)) assert.equal(instances('qaitbay'),1);
  if (/white city of tel aviv/i.test(label)) assert.equal(instances('jaffa'),1);
  if (/old québec/i.test(label)) assert.equal(parts('frontenac').length,1,label);
  if (/mutsamudu citadel/i.test(label)) assert.equal(parts('citadel').length,1,label);
  if (/san pedro de la roca/i.test(label)) assert.equal(parts('battery').length,4,label);
  if (/soroca medieval/i.test(label)) assert(landscape.heightAt(0,-0.365) < 0.002, label + ' missing Dniester');
  if (/fortresses of nisa/i.test(label)) {
    assert.equal(landscape.district, 'kopet_dag', label);
    assert(landscape.heightAt(0,-0.92) > 0.15, label + ' missing mountain range');
  }
  if (/simien mountains/i.test(label)) {
    assert(!landscape.group.getObjectByName('pine') && !landscape.group.getObjectByName('trunk'), label);
  }
  if (/pula roman|byblos|kato paphos/i.test(label)) assert(landscape.seafront, label + ' missing sea');
  if (model.modelId === 'waterfall_canyon' && model.form === 8) {
    assert(landscape.heightAt(semonkongWidth * 0.145, 0) > 0.19, label + ' detached gorge wall');
    assert(landscape.heightAt(0, 0) < 0.02, label + ' filled plunge pool');
  }
  if (model.modelId === 'taj_mahal') {
    // Follow the same riverbank all the way from the Taj to the Red Fort.
    for(let i=0;i<=32;i++){
      const t=i/32;
      const x=-1.24*t;
      assert(ground(x,yamuna(x)+.23)>.003,label+' unsupported riverbank');
      assert(ground(x,yamuna(x))<0,label+' missing Yamuna');
      for(const z of [-1.45,-1.33,-1.26]) {
        assert(ground(-1.43+.38*t,z)>.003,label+' fort across water or unsupported');
      }
    }
    for (const z of [0.083, 0.22, 0.42]) {
      assert(Math.abs(landscape.heightAt(0, z) - 0.0085) < 0.0005, label + ' buried garden');
    }
  }
  if (/ancient merv|fortresses of nisa/i.test(label)) {
    assert(landscape.caps.some(mesh => mesh.userData.earthwork), label + ' turntable mound is exposed');
    assert(landscape.heightAt(0.08,0) > 0.035, label + ' unsupported wall');
  }
  if (/victoria falls/i.test(label)) {
    assert(landscape.heightAt(0, -0.14) > 0.09, label + ' missing upper plateau');
    assert(landscape.heightAt(0, 0.14) < 0.023, label + ' blocked river outlet');
  }
  for (const [rule, species] of [[/amboseli/i, 'elephant'], [/maasai mara/i, 'giraffe'], [/codrington lagoon/i, 'frigatebird'],
    [/galibi/i, 'turtle'], [/inagua national/i, 'flamingo']]) if (rule.test(label)) assert.equal(landscape.wildlife, species, label);
  if (landscape.groundLevel != null) {
    assert(landscape.caps.includes(model.group.children[0]), label + ' exposed disc');
    assert(landscape.heightAt(0, 0) >= landscape.groundLevel - 0.001, label + ' gap below sculpture');
  }
  if (landscape.mekong) {
    assert(landscape.heightAt(0, 0) >= 0.013, label + ' missing terrace');
    assert(landscape.heightAt(model.form === 6 ? 0 : -0.309, model.form === 6 ? -0.292 : 0) < 0.002, label + ' missing river');
  }
  for (const shore of landscape.banks || []) {
    assert(landscape.heightAt(shore.x, shore.z) >= shore.top - 0.001, label + ' floating wooded bank');
    assert(landscape.caps.some(cap => cap.userData.lakeBank), label + ' retained plinth');
  }
  if (landmark.kind === 'city') assert(landscape.district, label + ' missing regional style');
  for (const angle of [0, 1.4, 3, 4.7]) {
    assert(Number.isFinite(landscape.heightAt(Math.sin(angle) * .35, Math.cos(angle) * .35)), label);
  }
  landscape.group.traverse(mesh => {
    if (!mesh.isMesh) return;
    if (['baixa','danube','tuff'].includes(landscape.district) && mesh.name === 'block') {
      for (let j = 0; j < mesh.count; j++) {
        const e = mesh.instanceMatrix.array, k = 16*j;
        const bottom = e[k+13] - e[k+5]/2;
        const grade = landscape.heightAt(e[k+12],e[k+14]);
        assert(bottom < grade + 0.0005, label + ' detached street facade');
      }
    }
    const attributes = [...Object.values(mesh.geometry.attributes), mesh.instanceMatrix, mesh.instanceColor];
    for (const attr of attributes) {
      if (!attr) continue;
      for (const n of attr.array) {
        if (!Number.isFinite(n)) assert.fail(label + ' invalid landscape geometry');
      }
    }
  });
  return landscape;
}

assert.equal(new LandscapeQuality({ deviceMemory: 2 }, false, 1).shadowSize, 0);
assert.equal(new LandscapeQuality({}, true, 2).shadowSize, 512);
const budget = new LandscapeQuality({ hardwareConcurrency: 8 }, false, 2);
for (let i = 0; i < 120; i++) budget.sample(1 / 60);
assert.equal(budget.level, 2);
for (let i = 0; i < 65; i++) budget.sample(1 / 30);
assert.equal(budget.level, 1);
for (let i = 0; i < 65; i++) budget.sample(1 / 30);
assert.equal(budget.shadowSize, 0);
assert.equal(budget.pixelRatio, 1);
for (let i = 0; i < 650; i++) budget.sample(1 / 60);
assert.equal(budget.level, 1);
for (let i = 0; i < 650; i++) budget.sample(1 / 60);
assert.equal(budget.level, 2);

// A borderline device must not retry the same failed upgrade indefinitely.
for (let i = 0; i < 65; i++) budget.sample(1 / 30);
assert.equal(budget.level, 1);
for (let i = 0; i < 1800; i++) assert.equal(budget.sample(1 / 60), false);
assert.equal(budget.level, 1);

// Compare the parts of consecutive sculptures before batching. A recolor,
// an affine resize or a different camera angle cannot change this signature.
let previousParts, previousName;
const layouts = new Map();
let forestOutlets=0;
const reliefs = {globe:new Set(), diorama:new Set()};
const reliefGeometry = new Set();
const structures = new Map();
// Neighboring cells can contain overlaps. Never group the active landmark,
// a site behind Earth, or a site beyond the edge of the viewport.
const clusters = clusterSites([15,12, 25,10, 28,12, 33,13, 78,14, Infinity,0, 202,11], 200, 100, 0, 26);
assert.deepEqual(clusters.map(group => group.hits.map(h => h.index)), [[1,2,3],[4]]);
const settings = new Map();
function recordUse(counts, key, maximum) {
  const count = (counts.get(key) || 0) + 1;
  assert(count <= maximum, key + ' exceeds catalogue repetition limit of ' + maximum);
  counts.set(key, count);
}
assert.equal(countries.length, 197);
for (const country of countries) {
  for (const landmark of country.landmarks) {
    count++;
    const name = stripDiacritics(landmark.name).toLowerCase();
    const label = country.iso2 + ' ' + landmark.name;
    const info = getLandmarkModelInfo(landmark, country);
    assert(ARCHETYPE_BUILDERS[info.archetype], label);
    assert(Math.abs(landmark.lat) <= 90 && Math.abs(landmark.lon) <= 180, label);
    assert(subjects[landmark.kind]?.split(' ').includes(info.archetype) ||
      mixedSites.some(([re, id]) => re.test(name) && info.archetype === id), label + ' incompatible subject: ' + info.archetype);
    const hits = BESPOKE_RULES.filter(rule => rule.match(name, country.iso2));
    assert.equal(hits.length, info.isBespoke ? 1 : 0, label + ' ambiguous bespoke match');
    if (info.isBespoke) {
      assert(BESPOKE_BUILDERS[info.modelId], label);
      matches.add(info.modelId);
    } else {
      archetypes.add(info.archetype);
      if (info.variant) variants.add(info.archetype + '/' + info.variant);
    }
    const biome = resolveLandmarkPlinthBiome(landmark, country);
    if (info.archetype === 'coral_atoll') assert.equal(biome, 'island', label);
    if (info.variant === 'arid') assert.equal(biome, 'desert', label);
    if (info.variant === 'snowy') assert.equal(biome, 'alpine', label);
    for (const [pattern, model, variant, terrain] of expectedRoutes) {
      if (!pattern.test(name)) continue;
      checkedRoutes.add(pattern);
      assert.equal(info.modelId, model, label);
      assert.equal(info.variant ?? null, variant, label);
      if (terrain) assert.equal(biome, terrain, label);
    }
    if (!plinths.has(biome)) {
      const plinth = createBiomePlinth(country.biome, country, { landmark });
      assert.equal(plinth.userData.biome, biome, label);
      checkGeometry(batchTurntable(plinth), biome, 0.213);
      plinths.add(biome);
    }
    for (const detail of ['globe', 'diorama']) {
      const built = createLandmarkModel(landmark, country, { detail });
      if (built.group.userData.localRelief) {
        reliefs[detail].add(label);
        if(detail==='globe') reliefGeometry.add(built.group.children[0].geometry);
      }
      assert.equal(built.modelId, info.modelId, label);
      if (built.modelId==='brandenburg_gate') {
        built.group.updateMatrixWorld(true);
        for (const x of [-.065,-.035,0,.035,.065]) for(const y of [.02,.045,.075]) {
          const ray=new Raycaster(new Vector3(x,y,.12),new Vector3(0,0,-1),0,.24);
          assert(!ray.intersectObject(built.group,true).length,label+' closed passage at '+x+'/'+y);
        }
      }
      assert(Number.isInteger(built.form) && built.form >= 0 && built.form <= ({ desert_arch_dunes: 6, historic_hall: 11, fortress_castle: 13, adobe_citadel: 6, ancient_ruins: 6, lake_wetland: 7, pagoda_temple: 12, mosque_minaret: 11, waterfall_canyon: 12 }[info.modelId] ?? 5), label);
      if (/hula valley|okavango/.test(name)) {
        assert.equal(info.variant, 'delta', label);
        assert.equal(built.form, name.includes('okavango') ? 7 : 6, label);
      }
      if (info.modelId === 'stepped_pyramid') assert.equal(built.form === 4, /askia/.test(name), label);
      assert(built.radius <= 0.160001 && Number.isFinite(built.topY), label);
      let land;
      if (detail === 'diorama') {
        checkGeometry(built.group, label + ' source', built.radius);
        const setting = [info.modelId, info.variant, biome].join(':');
        recordUse(settings, setting, 26);
        recordUse(layouts, setting + ':' + built.form, 5);
        const parts = [];
        built.group.traverse(child => {
          if (child.isMesh) parts.push(child.geometry.attributes.position.count);
        });
        const signature = parts.join(',');
        assert.notEqual(signature, previousParts, label + ' repeats the parts of ' + previousName);
        // Compare across all countries, variants and biomes, ignoring
        // construction order, colour, scale, orientation and camera.
        const structure = parts.sort((a,b) => a-b).join(',');
        const uses = (structures.get(structure) || 0) + 1;
        assert(uses <= 8, label + ' repeats a mesh structure ' + uses + ' times');
        structures.set(structure, uses);
        previousParts = signature;
        previousName = label;
        land=checkLandscape(landmark, country, built, label);
        if (/León Cathedral|Sacred City of Kandy|Jesuit Missions of La Santísima Trinidad|Mount Damavand|Durmitor National Park|Bollenstreek Tulip|Alto Douro/.test(landmark.name)) {
          assert(built.group.userData.localRelief && land.setting, label+' missing landscape or sculpture');
          for (const [x,z] of [[0,0],[-.14,.13],[.22,-.25]]) {
            assert(Number.isFinite(land.heightAt(x,z)),label+' invalid terrain height');
          }
        }
        if (['quiet', 'caldera'].includes(info.variant)) {
          assert(!built.nightMaterials.some(mat => mat.name === 'lavaEmber'), label);
        }
      }
      const group = detail === 'globe' ? built.group : batchTurntable(built.group);
      if (land && landmark.kind==='city') checkCityCamera(land,built,label);
      const calls = checkGeometry(group, label + ' ' + detail, built.radius);
      if (detail === 'globe') {
        assert(calls <= 2, label);
        const { surface, position } = group.children[0].geometry.attributes;
        assert(surface?.normalized && surface.itemSize === 2 && surface.count === position.count, label);
        assert(surface.array.some(value => value > 0), label + ' missing surface finish');
        mostGlobeCalls = Math.max(mostGlobeCalls, calls);
      } else {
        for (const mesh of group.children) {
          if (mesh.material.userData.isNightGlow) continue;
          const { color, position } = mesh.geometry.attributes;
          assert(mesh.material.vertexColors && color?.count === position.count, label);
          if (color.normalized) {
            assert(color.array.every(channel => channel >= 148), label + ' excess occlusion');
          } else {
            assert(color.array instanceof Float32Array && color.array.every(v=>v>=0 && v<=1),label+' invalid terrain colour');
            assert(color.array.some(v=>v<.5),label+' missing terrain shading');
          }
        }
        mostViewerBatches = Math.max(mostViewerBatches, calls);
      }
    }
  }
}
assert.equal(count, 988);
assert.equal(cityCount,86);
assert.equal(forestOutlets,19,'Forest waterways missing');
console.log(cityAngles,'camera poses at three distances in',cityCount,'cities passed');
// Several Vatican landmarks share a point. Store the original location
// independently of the displaced 3D model, including near the poles.
for(const pole of [[1,0,0],[0,1,0],[0,-1,0]]) {
  const pins=Array.from({length:6},(_,idx)=>({
    idx,origDir:new Vector3(...pole),dir:new Vector3(...pole),isAnchored:true,pairScale:.72,modelRadius:.156
  }));
  spaceLandmarkPins(pins,.195,10.045);
  for(const pin of pins) {
    assert(pin.dir.angleTo(pin.origDir)<=.15*Math.PI/180+1e-9,'Capital icon exceeded offset budget');
    for(const other of pins.slice(0,pin.idx)){
      assert(pin.dir.distanceTo(other.dir)*10.045>.195*.156*(pin.pairScale+other.pairScale)*1.24,'Selected discs collide');
    }
  }
}
// Inspect the actual material choices for every forest animal. A colour
// swatch that looks right at globe scale can pick up tiles in close-up.
function checkAnimalFinish(key) {
  assert(MATERIAL_SPECS[key], 'Unknown wildlife material '+key);
  const finish=getMat('diorama',key).customProgramCacheKey();
  assert(!['tile','masonry'].includes(finish),'Architecture finish on wildlife '+key);
  return {rotation:{set(){}}};
}
const anatomy={
  oval:(x,z,y,w,d,h,key)=>checkAnimalFinish(key),
  truss:(from,to,w,d,key)=>checkAnimalFinish(key)
};
for(const species of ['orangutan','chimp','gorilla','indri','panda','gibbon','capuchin','sloth',
    'elephant','hippo','bison','ibex','jaguar','okapi']) mammal(anatomy,species,0,0,0);
for(const species of ['monarch','bat','hornbill','blackParrot','parrot']) flock(anatomy,species,0,0,0,4);
const viewpoints = countries.flatMap(c=>c.landmarks).map(l=>scenicView(l.name)).filter(Boolean);
assert.equal(viewpoints.length,104);
for(const view of viewpoints) {
  assert(Object.values(view).every(Number.isFinite));
  const target = new Vector3(view.x, view.y, view.z);
  // A small drag on arrival must not displace the focal point on the other bank.
  const camera = { viewpoint: view, target, model: { topY: 1 } };
  target.x += .001;
  LandmarkWorld.prototype.boundTarget.call(camera);
  assert.equal(target.x,view.x+.001);
  assert.equal(target.z,view.z);
  target.z = -10;
  LandmarkWorld.prototype.boundTarget.call(camera);
  assert(Math.hypot(target.x,target.z)<.8);
}
const roofs=streetClearance();
roofs.add(.18,.15,.013,.026,.083);
const safeHeight=roofs.finish(new Map());
assert(safeHeight(.18,.15,0,0,.035)>.083,'Camera must clear a building');
assert(safeHeight(.13,.15,0,0,.035)<.083,'Camera can return to the street');
assert.equal(safeHeight(0,.15,0,0,.035),0,'No camera lift away from buildings');
const corner=streetClearance();
corner.add(.039,.208,.011,.013,.091);
const across=corner.finish(new Map());
assert(across(0,.3,0,0,.05,11,1.6)>.091,'Roof at the edge of the frame must lift the camera');
assert(across(0,.3,0,0,.05,11,.46)<across(0,.3,0,0,.05,11,1.6),'Portrait view retains the narrower sightline');
assert.equal(mappedSites.size, 45, 'Unexpected district coverage ' + [...mappedSites]);
assert.deepEqual(reliefs.globe,reliefs.diorama);
assert.equal(reliefs.globe.size,54,'Missing location-specific terrain');
assert.equal(reliefGeometry.size,reliefs.globe.size,'Different sites share the same cached relief');
console.log(structures.size + ' distinct mesh structures, maximum reuse ' + Math.max(...structures.values()));
console.log(settings.size + ' distinct model/variant/biome settings, ' + layouts.size + ' including form, maximum ' +
  Math.max(...layouts.values()) + ' uses of the same layout and setting');
assert.equal(checkedRoutes.size, expectedRoutes.length);
assert.deepEqual(matches, new Set(Object.keys(BESPOKE_BUILDERS)));
assert.equal(matches.size, BESPOKE_RULES.length);
assert.deepEqual(archetypes, new Set(Object.keys(ARCHETYPE_BUILDERS)));
for (const anchor of WORLD_ANCHOR_LANDMARKS) {
  assert.equal(getLandmarkModelInfo(anchor).modelId, anchor.modelId, anchor.name);
}
console.log(`${count} landmarks × 2 detail levels and ${count} landscapes in ${countries.length} countries passed`);
console.log(`${matches.size} bespoke models, ${archetypes.size} archetypes, ${variants.size} named variants, ${plinths.size} plinths`);
console.log(`Maximum batches per monument: globe ${mostGlobeCalls}, turntable ${mostViewerBatches}`);

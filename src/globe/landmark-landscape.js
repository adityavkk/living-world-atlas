import { agraPlan } from './agra-plan.js';
import { harbourSurface } from './harbour-surface.js';
import { douroHalfWidth, yamuna, yamunaWidth, yamunaFields } from './river-courses.js';
import { halongSeascape, bayTerrain, bayWater, bayShore } from './landmark-ha-long.js';
import { grovePlan } from './landmark-groves.js';
import { reefShallows } from './landmark-reef.js';
import { basaltBench, basaltCoast, cloudForest, forestEdge } from './landmark-montane.js';
import { gardenGrounds } from './landmark-garden-valleys.js';
import { newYorkHarbor } from './landmark-new-york.js';
import { budapestGrounds } from './landmark-budapest.js';
import { coralGrounds } from './landmark-coral-quarters.js';
import { mountainGrounds } from './landmark-mountain-parks.js';
import { sacredGrounds } from './landmark-sacred-sites.js';
import { woodlandLayer } from './landmark-woodland.js';
import { desertHorizon, forestWaterways } from './landmark-wild-terrain.js';
import { volcanicProfileId } from './models/volcanic-profiles.js';
import { islandCoast } from './landmark-island-coasts.js';
import { castleGrounds } from './landmark-castle-grounds.js';
import { lekkiGround, lekkiLagoon } from './landmark-lekki.js';
import { titanoHeight } from './landmark-market-streets.js';
import { royalRelief, royalTint, royalDistrict } from './landmark-royal-courts.js';
import { corniche, cornicheHeight } from './landmark-corniche.js';
import { nevaGround, petersburgTint, petersburgDistrict } from './landmark-petersburg.js';
import { palaceRelief, palaceTint, palaceDistrict } from './landmark-palace-banks.js';
import { africanPort, portDistrict } from './landmark-african-ports.js';
import { balkanTint, balkanDistrict, confluenceWater } from './landmark-balkan-streets.js';
import { citySquares, streetKit, daugava } from './landmark-city-squares.js';
import { marinaDistrict, marinaRelief } from './landmark-marina.js';
import { monacoRelief, monacoTint, monacoDistrict } from './landmark-monaco.js';
import { scramble } from './landmark-scramble.js';
import { campus } from './landmark-campus.js';
import { pacificSite, pacificScenery } from './models/pacific-sites.js';
import { streetClearance } from './landmark-camera-clearance.js';
import { alpineRelief, alpineTown, batuDistrict, batuClearing } from './landmark-alpine-towns.js';
import { canalTown, townRelief, townWater } from './landmark-town-canals.js';
import { berlinDistrict, berlinRelief } from './landmark-berlin.js';
import { mineralLandscape } from './landmark-mineral-landscapes.js';
import { campusOrPalace, districtKey, mappedDistrict } from './landmark-mapped-districts.js';
import { geothermalMist } from './models/mineral-sites.js';
import { neighborhood, neighborhoodStreets, alzetteQuays, whiteCityRelief } from './landmark-neighborhoods.js';
import { oldQuayStreets } from './landmark-old-quays.js';
import { shoreStreets } from './landmark-shore-streets.js';
import { bridgeWalkers } from './landmark-pedestrians.js';
import { waterSurface, waterShader } from './landmark-reflections.js';
import { bridgeTown, quayEdge } from './landmark-bridge-town.js';
import { wharfTown, raumaPaving } from './landmark-wharf-town.js';
import { forestLayer, understory } from './landmark-understory.js';
import { publicSquare } from './landmark-square.js';
// An illustrated setting for the sculptures. Heights are in the same local
// units as the builders, not surveyed elevations or real building footprints.
import { habitatFor, plant } from './landmark-habitats.js';
import { anjouanHill } from './models/anjouan-hill.js';
import { promenade } from './landmark-promenades.js';
import { addWildlife } from './landmark-wildlife.js';
import { deltaRelief, fallsMist, fallsRelief, semonkongWidth, zambezi, zambeziScale, harborFront } from './landmark-waterways.js';
import { underwaterSetting } from './landmark-underwater.js';
import { siteProportions } from './models/site-forms.js';
import { addFjordCliffs, laoValley, alongMekong, norwegianCoast } from './landmark-valleys.js';
import { champDeMars } from './landmark-paris.js';
import { tidalRelief, tidalStyles } from './models/tidal-dunes.js';
import { citySite, vltavaBanks } from './landmark-city-rivers.js';
import { precinctPlan, precinctPaving, squareInlay } from './landmark-pavement.js';
import { cityEdge } from './landmark-city-edge.js';
import { streetCanopy, cityFacade, roofFinish, pavingDetail, lampGlow } from './landmark-city-light.js';
import { streetLife } from './landmark-street-life.js';
import { waterfrontLife } from './landmark-quays.js';
import { districtStyle, addDistrict, seine, parisStreets } from './landmark-districts.js';
import { bandarRelief, kampongAyer, kopetDag, nisaFoothills } from './landmark-river-village.js';
import { bukharaDistrict } from './landmark-silk-road.js';
import { highlandTerrain } from './landmark-highlands.js';
import { backdrops, mervEarthworks } from './landmark-backdrops.js';
import * as THREE from 'three';
import { resolveLandmarkPlinthBiome } from './landmark-models.js';

const { sin, cos, hypot, max, min, abs } = Math;
const { smoothstep, lerp } = THREE.MathUtils;

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A loose formation banking around the site. The birds glide between wingbeats.
function makeFlock(town) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  for (const side of [-1, 1]) {
    positions.push(0, 0, -0.004, side * 0.01, 0.002, -0.001, 0, 0, 0.007,
      side * 0.01, 0.002, -0.001, side * 0.017, 0, 0.006, 0, 0, 0.007);
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.MeshBasicMaterial({ color: 0x213649, side: THREE.DoubleSide });
  const flock = new THREE.InstancedMesh(geometry, material, 7);
  flock.name = 'gliding-birds';
  flock.frustumCulled = false;
  const pose = new THREE.Object3D();
  function fly(time, eye) {
    const angle = time * 0.092 - (town ? 0.68 : 0.34);
    for (let i = 0; i < flock.count; i++) {
      const a = angle - i * 0.026;
      const r = 0.94 + 0.043 * i * (i % 2 === 0 ? 1 : -1);
      pose.position.set(sin(a) * r, 0.325 + 0.021 * sin(time * 0.77 + i * 7), -cos(a) * r);
      pose.rotation.set(0, -a - Math.PI / 2, 0.32 * sin(time + i * 0.48), 'YXZ');
      // The portrait arrival path intersects the flock's orbit. Ease
      // silhouettes out before individual wing triangles fill the lens.
      const visibility = eye ? smoothstep(pose.position.distanceTo(eye), .38, .93) : 1;
      const wing = 1.8 + 1.6 * sin(time * 9 + 5 * i) * max(0, cos(time * 1.7 + i));
      pose.scale.set(town ? .73 : 1, wing, town ? .23 : 1).multiplyScalar(visibility);
      pose.updateMatrix();
      flock.setMatrixAt(i, pose.matrix);
    }
    flock.instanceMatrix.needsUpdate = true;
  }
  return { flock, fly };
}

// Share the same continuous relief between the ground and the scenery placed
// on it. Builders seat their terrain on a thin, wide cylinder. Continue its
// surface into the surroundings while keeping masonry steps above ground.
export function makeLandscape(...args) {
  const parts = landscapeSteps(...args);
  let step;
  do { step = parts.next(); } while (!step.done);
  return step.value;
}

// The journal can generate the same deterministic mesh a few strips at a
// time. Direct visits finish the iterator synchronously on demand.
export function* landscapeSteps(landmark, country, model, quality = 2, flight = null) {
  const { modelId, group: sculpture } = model;
  const pacific = pacificSite(modelId);
  const vigan = modelId === 'vigan_street';
  const portSite=africanPort(modelId);
  const royal=modelId==='phnom_penh_palace' || modelId==='qaboos_mosque';
  const beirut=modelId==='historic_hall' && country.iso2==='LB';
  const winter=modelId==='winter_palace';
  const palace=modelId==='wat_arun' || modelId==='hagia_sophia';
  const balkan=['skopje_bridge','prizren_bridge','belgrade_fort','zadar_forum'].includes(modelId);
  const site = portSite || pacific || citySite(modelId, country.iso2, model.variant);
  const mapped = districtKey(modelId,landmark.name);
  const riga=mapped==='riga_centre';
  const monaco=mapped==='monte_carlo';
  const telAviv=modelId==='modern_skyline' && country.iso2==='IL';
  const singapore=modelId==='marina_bay_sands';
  const customCoast=modelId==='segou_town' || royal || beirut || winter || balkan || palace || !!portSite || monaco || telAviv || singapore || modelId==='doha_museum';
  const bandiagara = /bandiagara/i.test(landmark.name);
  const capeCoast = /cape coast/i.test(landmark.name);
  const bran = /bran castle/i.test(landmark.name);
  const vaduz = /vaduz städtle/i.test(landmark.name);
  const mountainTown = bran || vaduz;
  const kl = mapped==='petronas_towers';
  const saltPan = /etosha|makgadikgadi/i.test(landmark.name);
  const quarter=neighborhood(landmark.name);
  const volcano = modelId === 'volcano_peak';
  const rabaul = volcano && /rabaul/i.test(landmark.name);
  const dunes = modelId==='coastal_dunes';
  const tidal=dunes && tidalStyles[model.variant];
  const crosses = model.variant==='crosses';
  const lekki=/lekki/i.test(landmark.name), chamonix=/mont blanc/i.test(landmark.name);
  const townId = model.variant === 'bastion' && country.iso2 === 'MT' ? 'valletta' : modelId;
  const wharf = ['bryggen_wharf','nyhavn','rauma_town','bangui_quay','juba_nile','hanoi_lake','zadar_forum','odesa_opera','valletta'].includes(townId);
  const reserved = vigan ? .52 : lekki ? .76 : quarter ? .38 : site?.bridge ? .59 : site?.shore ? .45 : site?.oldQuay ? .36 : wharf ? .48 : 0;
  const foot = sculpture.children[0];
  const bounds = foot?.geometry?.boundingBox;
  const disc = foot?.geometry?.type === 'CylinderGeometry' && bounds &&
    bounds.max.x * foot.scale.x > 0.11 && abs(foot.position.y) < 0.0001 && bounds.max.y * foot.scale.y < 0.034;
  const victoria = modelId === 'victoria_iguazu_falls';
  const riseScale = victoria ? zambeziScale.y : 1;
  const level = disc ? riseScale * bounds.max.y * (foot.matrixAutoUpdate ? foot.scale.y : foot.matrix.elements[5]) * sculpture.scale.y : 0;
  const setting = newYorkHarbor(modelId,level) ?? budapestGrounds(modelId,level) ?? coralGrounds(landmark.name,level) ??
    gardenGrounds(landmark.name,level) ?? mountainGrounds(landmark.name,level) ?? sacredGrounds(landmark.name,level);
  const desert=desertHorizon(landmark.name);
  const island=islandCoast(country,landmark);
  const volcanicId=volcanicProfileId(landmark);
  const sandSea=/erg chebbi|liwa oasis|siwa oasis|ubari|al-ahsa oasis/i.test(landmark.name);
  const castle=modelId==='fortress_castle' && castleGrounds(landmark.name,level);
  const material = disc ? foot.material.name : '';
  const waterBase = modelId === 'korgalzhyn' || ['turquoise', 'oceanDeep', 'glacierDeep'].includes(material);
  const soil = disc && !waterBase && modelId !== 'grand_canyon';
  // The turntable needs a self-contained foot. In the explorer, replace
  // its flat caps with the continuous terrain and animated water surfaces.
  const caps = kl ? sculpture.children.filter(m=>m.userData.batuMini) : [];
  if (setting) caps.push(...sculpture.children.filter(m=>m.userData.gardenCap));
  const mineral = mineralLandscape(landmark.name,level);
  if (mineral) caps.push(...sculpture.children.filter(m=>m.userData.mineralCap));
  if (disc && (waterBase || soil)) {
    caps.push(foot);
    if (waterBase) for (const layer of sculpture.children.slice(1)) {
      const box = layer.geometry?.boundingBox;
      if (layer.geometry?.type === 'CylinderGeometry' && box?.max.x >= 0.065 &&
          layer.position.y < 0.018 && box.max.y < 0.01 &&
          ['turquoise', 'oceanDeep', 'saltMirror'].includes(layer.material.name)) caps.push(layer);
    }
  }
  if (dunes) for (const m of sculpture.children.slice(1)) {
    if (m.material.name==='waterFoam' || (model.variant==='sandbanks' && m.material.name==='sandLight') || m.userData.dune || m.geometry.type==='CylinderGeometry') caps.push(m);
  }
  if (beirut || mapped==='bruges') caps.push(...sculpture.children.filter(m=>m.userData.quayWater));
  if (modelId === 'varanasi_ghats') caps.push(foot);
  if (site) for (const mesh of sculpture.children) {
    if (mesh.userData.bridgeBank || mesh.userData.quayWater) caps.push(mesh);
    if (mesh.userData.quayBoat) {
      if (mesh.matrixAutoUpdate) mesh.position.y -= .0127;
      else mesh.matrix.elements[13] -= .0127;
    }
  }
  // In the full scene, earthworks extend past the turntable's perimeter.
  const mound = sculpture.children.find(m => m.userData.earthwork);
  if (mound) caps.push(mound);
  const crest = mound ? mound.geometry.boundingBox.max.y * mound.matrix.elements[5] + mound.matrix.elements[13] : 0;
  const riverParts = sculpture.children.filter(m => m.userData.channel);
  const channel = riverParts[0]?.userData.channel;
  if (channel) caps.push(...riverParts);
  const rivers=sculpture.userData.rivers;
  if(rivers) caps.push(...sculpture.children.filter(m=>m.userData.riverbed));
  const channelScale = channel && siteProportions(modelId,model.form);
  const cristales = /caño cristales/i.test(landmark.name);
  const quebec = /old québec/i.test(landmark.name);
  const bock = /bock casemates/i.test(landmark.name);
  if (bock) for (const mesh of sculpture.children) {
    if (mesh.material.name === 'turquoise') caps.push(mesh);
  }
  const skellig = /skellig michael/i.test(landmark.name);
  const kakadu = /kakadu/i.test(landmark.name);
  const darkView = /dark view falls/i.test(landmark.name);
  const anjouan = /mutsamudu/i.test(landmark.name);
  const peak = modelId === 'alpine_peak';
  const coastalPeak = peak && /piton|le morne|morne seychellois|command ridge|mahale/i.test(landmark.name);
  const galle = model.variant === 'bastion' && country.iso2 === 'LK';
  const morro = /san pedro de la roca/i.test(landmark.name);
  const mine = /salt cathedral of zipaquir/i.test(landmark.name);
  const biome = vigan ? 'tropical' : resolveLandmarkPlinthBiome(landmark, country);
  let seed = Math.round((landmark.lat + 90) * 10000 + (landmark.lon + 180) * 100);
  if (!model.isBespoke) {
    for (const letter of landmark.name) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619);
  }
  const random = seededRandom(seed);
  const isfahan = modelId === 'mosque_minaret' && model.form === 6;
  const bukhara = modelId === 'mosque_minaret' && model.form === 8;
  const shaki = /shaki khans/i.test(landmark.name);
  const soroca = /soroca medieval/i.test(landmark.name);
  const bratislava = /bratislava castle/i.test(landmark.name);
  const yerevan = /yerevan cascade/i.test(landmark.name);
  const nisa = modelId === 'adobe_citadel' && model.variant === 'excavation' && model.form === 3;
  const brunei = modelId === 'mosque_minaret' && model.form === 11;
  const marineKarst = modelId === 'karst_caves' && waterBase && model.form === 2;
  const highveld = modelId === 'waterfall_canyon' && model.form === 8;
  const simien = /simien mountains/i.test(landmark.name);
  const galleries = modelId === 'karst_caves' && model.variant === 'inland' && model.form === 4;
  const merv = modelId === 'adobe_citadel' && model.variant === 'excavation' && model.form === 2;
  const sary = modelId === 'saryChelek';
  const falls = victoria || !setting && !island && modelId === 'waterfall_canyon';
  const zambianBank = victoria && country.iso2 === 'ZM';
  const bearing = zambianBank ? -0.9 : victoria ? 0.29 : model.isBespoke ? 0.38 : (random() < 0.5 ? -1 : 1) * (0.08 + random() * 0.65);
  const tilt = zambianBank ? 11 : victoria ? 3 : model.isBespoke ? 0 : random() * 15 - 2;
  const relief = model.isBespoke ? 1 : 0.74 + random() * 0.56;
  const foliage = model.isBespoke ? 1 : 0.63 + random() * 0.47;
  const polar = /arctic|polar/.test(biome);
  const adobe = modelId === 'adobe_citadel';
  const dry = /desert|dunes/.test(biome) || (adobe && biome === 'alpine');
  const luang = modelId === 'pagoda_temple' && model.form === 6;
  const mekong = luang || (country.iso2 === 'LA' && modelId === 'pagoda_temple' && model.form === 7);

  const upland = model.variant === 'upland' && waterBase;
  const banks = [];
  if (upland) {
    const { width, rise, depth } = siteProportions(modelId, model.form);
    for (const child of sculpture.children) {
      const bank = child.userData.lakeBank;
      if (bank) {
        const { x,z,r } = bank;
        banks.push({ x: x * width, z: z * depth, rx: r * width, rz: r * depth * 1.38, top: (0.011 + r * 0.41) * rise });
      }
      if (bank || child.userData.lakeRipple) caps.push(child);
    }
  }
  const alpine = model.variant?.startsWith('alpine_');
  const norwegian = modelId === 'geiranger' || modelId === 'lofoten';
  const mountain = norwegian || bran || mapped!=='narikala' && !dry && (polar || biome === 'alpine');
  const savanna = !capeCoast && /savanna|steppe/.test(biome);
  const location = landmark.name + ' ' + landmark.tagline;
  const modern = modelId === 'modern_skyline';
  const seafront = model.variant === 'bastion' && ['CA','KM','CU','GH','LK','BS','TW'].includes(country.iso2) || modern && ['EG','QA','IL'].includes(country.iso2) || !waterBase && /sidi bou said|\bseaside|\bharbou?r\b|\bcoastal\b|historic port|seaport|\bwharf\b|oceanfront|corniche/i.test(location)
    && !/tundavala|kirkjufell|tulip fields|rambla/i.test(landmark.name);
  const shoreline = !vigan && (seafront || /coast|island|dunes/.test(biome));
  const pula = /pula roman/i.test(landmark.name);
  const harbor = seafront && (pula || /harbou?r|wharf|old town|port city/i.test(location));
  const bridge = /tower_bridge|golden_gate/.test(modelId);
  const canyon = modelId === 'grand_canyon';
  const atoll = waterBase && /atoll|barrier_reef|great_blue_hole|fongafale/.test(modelId) &&
    !/mountains|granite|jellyfish lake|lake tegano/i.test(landmark.name);
  const port = modelId === 'goree' || model.variant === 'quayside' || adobe && /\bport\b|riverfront|pearling|beach|lamu|zanzibar|algiers|doha|jeddah/i.test(landmark.name);
  const paris = modelId === 'eiffel_tower', sydney = modelId === 'sydney_opera', agra = modelId === 'taj_mahal';
  const coast = falls || shoreline || waterBase || bridge || port;
  const urbanMosque = modelId === 'mosque_minaret' && !/minaret of jam|kunya-urgench/i.test(landmark.name);
  const remoteChurch = crosses || /skellig michael|salt cathedral of zipaquir/i.test(landmark.name);
  const town = setting ? false : royal || winter || beirut || palace || !!portSite || vigan || !remoteChurch && !bandiagara && (bock || capeCoast || !!mapped || /sulaiman-too/i.test(landmark.name) || quebec || modern || modelId === 'goree' || harbor || urbanMosque || modelId === 'colonial_plaza' || landmark.kind === 'city' || /statue_liberty|christ_redeemer|golden_gate|burj_khalifa|dubrovnik|venice_campanile/.test(modelId) ||
    (adobe ? !/ruins|cliffs?|valley|tombs|archaeological|ancient|fortresses/i.test(landmark.name) :
    !mountain && !dry && !savanna && (
      /eiffel|palace|cathedral|tower_bridge|sydney_opera|colosseum|sagrada|st_basils|hagia_sophia|skyline|historic_hall|big_ben|burj_|petronas|duomo/.test(modelId))));
  const plaza = !agra && !setting && !customCoast && !vigan && !mountainTown && !bock && !lekki && !bratislava && !yerevan && !modern && !/maputo central/i.test(landmark.name) && modelId !== 'pagoda_temple' && !urbanMosque && !adobe && !coast && !dry && !mountain && !savanna && (town ||
    /temple|mahal|mosque|pagoda|plaza|parthenon/.test(modelId));
  const seaLevel = setting ? setting.datum : island?.garden ? .01216 : rivers ? level-.00042 : castle ? castle.datum : monaco ? -.034 : mapped==='bruges' ? .017 : bock ? .013 : channel ? level-0.0004 : waterBase ? level + 0.00016 : 0.0003;
  const phase = random() * Math.PI * 2;
  const groveSite = modelId==='rainforest_canopy' && grovePlan(landmark.name);
  const habitat = habitatFor(landmark,country,model,biome,phase);
  const group = new THREE.Group();
  const river = bock || soroca || bratislava || paris || agra || /giza_pyramids|karnak_temple|abu_simbel|st_basils/.test(modelId);
  const bay = /christ_redeemer|statue_liberty|golden_gate|table_mountain/.test(modelId);
  const waterways=rivers && forestWaterways(rivers,siteProportions(modelId,model.form),level,phase);
  const sea = setting ? setting.sea : !!island?.garden || !!rivers || (castle ? castle.sea : site ? site.sea : royal || winter || beirut || riga || palace || vaduz || townWater.has(mapped) || dunes || coastalPeak || skellig || !!channel || brunei || mekong || coast || canyon || river || bay);
  const density = [0.48, 0.8, 1][quality];
  const style = capeCoast ? 'veranda' : bock || quebec ? 'mansard' : brunei ? 'kampong' : bukhara ? 'bukhara' : nisa ? 'kopet_dag' : districtStyle(country, landmark, modelId, biome);
  const windows = { value: 0 };

  const lowland = ['burj_khalifa','brandenburg_gate','bayterek','shibuya','kuwait_towers','chisinau_park','nicosia_walls','riga_centre','bissau'].includes(mapped);
  const halong = modelId === 'ha_long_bay';
  function reliefAt(x, z) {
    if (halong) return bayTerrain(x,z,seaLevel);
    const r = hypot(x, z);
    const waves = sin(7 * x + phase + 2 * sin(4 * z)) * cos(6 * z + phase)
      + 0.46 * cos(16 * x - 9 * z + phase) + 0.22 * sin(38 * z + 21 * x + phase)
      + 0.08 * cos(83 * x - 31 * z);
    if (mineral) return mineral.relief(x,z,waves);
    const foothills = smoothstep(r, 0.19, 0.64);
    const ridge = smoothstep(r, 0.43, 1.15);
    let y = 0.0001 + foothills * (0.022 + 0.022 * waves * relief)
      + ridge * (mountain ? 0.29 : dry ? 0.095 : town || plaza ? 0.05 : 0.112) * (0.91 + waves * 0.56);
    if (setting) return setting.terrain(x,z,r,waves,y);
    if (desert) return desert.terrain(x,z,r,waves,level);
    if (waterways) {
      const bed = habitat.relief(x,z,r,waves,y);
      return waterways.terrain(x,z,r,waves,groveSite ? groveSite.relief(x,z,r,waves,bed) : bed);
    }
    if (island) return island.terrain(x,z,r,waves,y,seaLevel);
    if (volcanicId && waterBase) {
      const coast=-z-(volcanicId==='pitons'?.018:.071)+.064*sin(9*x+phase)+.029*waves;
      return lerp(seaLevel-.018,seaLevel+.035+.51*y+.025*waves,
        smoothstep(r,.095,.16)*smoothstep(coast,-.03,.087));
    }
    if (volcanicId==='virunga') {
      const flank=max(0,1-hypot(x+.318,z+.45)/.375);
      const cloudForest=(.11+.045*waves)*smoothstep(r,.18,.57);
      return level+.0001+smoothstep(r,.11,.19)*(.013+.008*waves+cloudForest+.159*flank**1.4);
    }
    if (sandSea) {
      // Wind ripples climb a gentle stoss face and drop over the lee edge.
      const crest=sin(23*z+5*x+2*sin(x*9+phase)+waves*.53);
      return level+.00012+smoothstep(r,.124,.33)*(.036*(1-Math.sqrt(1-crest*.98))+.014*waves+.31*y);
    }
    if (castle) return castle.terrain(x,z,waves,y);
    if (lekki) return lekkiGround(x,z,waves,y,seaLevel);
    if (!town && !plaza && !canyon && !norwegian && !simien && !sary) {
      y = habitat.relief(x,z,r,waves,y);
      if (groveSite) y=groveSite.relief(x,z,r,waves,y);
    }
    // Build the populated valley floor out to the last city blocks.
    // Keep the steep mountain relief beyond the suburbs.
    if (bratislava || yerevan || modern || style==='baixa') y *= lerp(0.2, 1, smoothstep(r,0.66,1.2));
    if (mapped === 'burj_khalifa') {
      // The plaza merges with dry land behind the tower. The fountain
      // lake and its curved promenade open toward the foreground.
      const lake = hypot((x-.034)/.24,(z-.118)/.116) + .067*waves;
      return lerp(seaLevel-.014,seaLevel+.004+.004*ridge*(1+.32*waves),smoothstep(lake,.86,1.02));
    }
    if (lowland) y *= .058;
    if (mapped === 'petronas_towers') y *= .19;
    if (town && mountain) y *= lerp(0.105, 1, smoothstep(r, 0.84, 1.48));
    if (paris || style === 'baixa') y *= 0.145;
    if (urbanMosque) y *= dry ? 0.51 : 0.14;
    if (urbanMosque && model.form >= 8 && model.form <= 10) {
      y = lerp(0.0145, y, smoothstep(r, 0.144, 0.26));
    }
    if (isfahan && abs(x) < 0.17 && z > -0.15 && z < 0.54) y = 0;
    if (quarter==='tirana') y+=smoothstep(-z,.63,1.33)*(.25+.062*waves);
    if (tidal) return tidalRelief(model.variant,x,z,waves,seaLevel);
    if (dunes) {
      // Carry the spit and its slip faces into the distance. The Brazilian
      // interdune lakes interrupt the dunes instead of enclosing them.
      const lagoon = model.variant === 'lagoon';
      const drift = z + .039*sin(17*x+2*sin(19*z)) + .027*waves;
      const rolls = .5+.5*cos(40*drift + sin(13*x));
      const ridges = (1-Math.sqrt(max(0,1-rolls))) * (.84+.21*waves);
      if (lagoon) {
        const contour = .076*ridges + .015*waves - .012;
        return max(contour,.034*(1-smoothstep(r,0,.06)));
      }
      const edge = smoothstep(r,.064,.24);
      const strand = .098-z+.025*waves*edge;
      const width = model.variant==='baltic' ? min(strand,.284+z+.071*waves*edge) : strand;
      const lee = smoothstep(width,.02,.13);
      const hill = max(0,1-hypot(x*5,(z+.032+.022*sin(26*x))*10));
      const dune = (.052+.02*waves)*ridges + hill*.065;
      const heel = .015+lee*dune + .008*edge*waves;
      return lerp(seaLevel-.025,heel,smoothstep(width,-.018,.009));
    }
    if (bock) {
      const bend = smoothstep(abs(x),.09,.38);
      const bank = abs(z-.089-bend*(.095*sin(10*x)+.02*waves));
      const bluff = smoothstep(.058-z,0,.12) * (1-smoothstep(abs(x),.125,.33)) * (1-smoothstep(-z,.27,.48));
      const grade = .016 + bluff * (.077-.08*x) + y*.44;
      return lerp(.003,grade,smoothstep(bank,.012,.024));
    }
    if (bandiagara) {
      const cut = smoothstep(-z+.032*waves*smoothstep(abs(x),.092,.28),.068,.105);
      return .012 + cut*(.124+.033*waves*smoothstep(r,.153,.54)) + .22*y*foothills;
    }
    if (saltPan) return lerp(level+.0002, .009+.004*waves+.11*y, smoothstep(r,.128,.29));
    if (rabaul) {
      // The active cones rise along the north shore of the breached caldera.
      const rim = .016-z+.039*sin(24*x)+.034*waves;
      const coast = smoothstep(rim,-.021,.071);
      return lerp(seaLevel-.015,seaLevel+.018+y+.012*waves,coast);
    }
    if ((volcanicId || volcano) && !waterBase) {
      // Break up the circular footprint where the volcanic apron merges into
      // the surrounding highlands. Keep summit lakes above the terrain.
      const toe = volcanicId ? smoothstep(r+.015*waves,.081,.139) : smoothstep(r+.014*waves,.084,.164);
      const ridge = volcanicId ? .027+.007*waves+.005*sin(38*x+23*z) : .022+.011*waves+.007*sin(38*x+23*z);
      return lerp(level+.0002+toe*ridge, y, smoothstep(r,.2,.49));
    }
    if (mountainTown) return alpineRelief(bran,x,z,waves,y,level,seaLevel);
    if (mapped==='san_marino') return titanoHeight(x,z,y,level);
    if (royal) return royalRelief(modelId,x,z,waves,level,seaLevel);
    if (winter) return nevaGround(x,z,y);
    if (beirut) return cornicheHeight(x,z,waves,y,level);
    if (palace) return palaceRelief(modelId,x,z,waves,level,seaLevel);
    if (riga) return daugava(x,z,level,seaLevel);
    if (singapore) return marinaRelief(x,z,seaLevel);
    if (monaco) return monacoRelief(x,z,waves,level,seaLevel);
    if (telAviv) return whiteCityRelief(x,z,waves,y,seaLevel);
    if (townWater.has(mapped)) return townRelief(mapped,x,z,waves,y,level,seaLevel);
    if (site) return site.relief(x,z,waves,y,seaLevel);
    if (brunei) {
      y = bandarRelief(x,z,waves,y);
    } else if (marineKarst) {
      const seaWall = abs(x + 0.08*sin(z*7)) - 0.235 + 0.091*waves;
      y = lerp(-0.025, y + 0.074, smoothstep(seaWall, 0, 0.13)*smoothstep(r,0.29,0.49));
    } else if (mekong) {
      y = laoValley(x, z, waves, y, luang);
    } else if (style === 'blue') {
      y += (0.104 * smoothstep(-z, 0.1, 0.56) + 0.159 * ridge) * (0.92 + 0.34 * waves);
    } else if (soroca) {
      const bank = abs(z + 0.365 - 0.113*sin(x*4.2)) - 0.095;
      // Broaden the river terrace before the far ridges rise. Avoid
      // stretching a single strip of shoreline over the whole hillside.
      y = lerp(-0.031, 0.016 + y*.27, smoothstep(bank,-0.02,0.064))
        + smoothstep(bank,0.068,0.37)*(0.091*ridge + 0.44*y);
    } else if (shaki) {
      const range = smoothstep(-z + 0.041*waves, 0.39, 1.28);
      y = y*0.66 + range * (0.22 + 0.036*waves + 0.029*sin(15*x));
    } else if (bratislava) {
      const bank = abs(z + 0.372 - 0.064*sin(x*4)) - 0.089;
      y = lerp(-0.024, y + 0.013, smoothstep(bank, -0.015, 0.048));
    } else if (river) {
      const offset = paris || agra ? 0.315 : modelId === 'st_basils' ? 0.415 : 0.327;
      const bank = paris ? abs(z - seine(x)) : abs(z + offset - 0.052 * sin(x * 4));
      y = lerp(-0.031, y + 0.016, smoothstep(bank, 0.058, 0.087));
    } else if (sydney) {
      const bank = max(abs(x + 0.374) - 0.297, abs(z + 0.421) - 0.128);
      const headland = abs(x + 0.374) - 0.27 - 0.38 * abs(z + 0.421);
      const bay = max(min(r - 0.4 + 0.064 * waves, bank), min(headland, 0.13 - abs(z + 0.421)));
      y = lerp(-0.029, 0.024 + 0.53 * y, smoothstep(bay, 0, 0.173));
      y = max(y, 0.066 * smoothstep(abs(x + 0.374), 0.275, 0.406) *
        (1 - smoothstep(abs(z + 0.421), 0.036, 0.137)));
      // Seat the two approaches on raised headlands all the way to the
      // abutments. The cross-section smooths out into the surrounding hills.
      const end = abs(abs(x + 0.374) - 0.444);
      const promontory = (1 - smoothstep(end, 0.061, 0.157)) * (1 - smoothstep(abs(z + 0.421), 0.052, 0.142));
      y = max(y, -0.029 + 0.1 * promontory);
    } else if (canyon) {
      const delta = abs(x - 0.066 * sin(10 * (z - Math.sign(z) * 0.154)) * smoothstep(r, 0.155, 0.32));
      // Continue the outward ledges into an undulating plateau while
      // preserving the river cleft and the eroded faces of the sculpture.
      const talus = smoothstep(r, 0.105, 0.175) * smoothstep(abs(x), 0.027, 0.14);
      const mesa = (0.094 + 0.022 * waves + 0.009 * sin(77 * z + waves * 2)) * talus;
      y = lerp(-0.014, max(y + 0.015 + 0.042 * foothills, mesa),
        smoothstep(delta, 0.018, 0.036 + 0.042 * foothills));
    } else if (norwegian) {
      y = norwegianCoast(x, z, waves, y, modelId === 'geiranger');
    } else if (model.variant === 'delta') {
      y = deltaRelief(x,z,waves,y,model.form);
    } else if (modelId === 'bubiyan') {
      // Intertidal channels through the low Gulf shore.
      const bank = abs(x + 0.11 * sin(z * 6)) - 0.145 + 0.06*waves;
      y = lerp(-0.019, 0.024 + 0.15*y + 0.009*waves, smoothstep(bank,0,0.12)*smoothstep(r,0.134,0.218));
    } else if (upland) {
      // Extend the valley through the foreground. The sides rise into the
      // carved hills so that the lake follows the basin instead of a disc.
      const shore = abs(x + 0.021 * sin(22 * z + phase)) - 0.054 - 0.14 * max(z, 0);
      const contour = max(shore, -z - 0.031 + 0.021 * waves);
      const moraine = 0.038 + 0.022 * waves + 0.038 * smoothstep(-z, 0.12, 0.31);
      y = lerp(-0.019, max(y, moraine), smoothstep(contour, -0.018, 0.074));
      if (r < 0.21) for (const bank of banks) {
        const d = hypot((x - bank.x) / bank.rx, (z - bank.z) / bank.rz);
        y = max(y, lerp(bank.top, -0.012, smoothstep(d, 0.44, 1.69)));
      }
    } else if (kakadu) {
      const channel = abs(x + 0.106*sin(z*9)*smoothstep(z,0.11,0.42));
      const shore = smoothstep(channel,0.049,0.098);
      const rim = smoothstep(-z,0.015,0.13);
      const shelf = 0.038 + 0.017*waves+0.024*smoothstep(waves,0.04,0.23);
      const pools = smoothstep(sin(18*x+5*z)+sin(11*z-3*x)+0.26*waves,0.46,1.1);
      y = lerp(lerp(-0.01,0.025+y*0.36,shore),shelf,rim);
      y = lerp(y,lerp(.023+.003*waves,-.018,pools),smoothstep(r,.125,.315));
    } else if (falls) {
      y = fallsRelief(x, z, waves, y, victoria, model.variant === 'gorge', model.form);
    } else if (galle || model.variant === 'bastion' && country.iso2 === 'GH') {
      const headland = -z - 0.05 - 0.22*abs(x) + 0.024*waves;
      y = lerp(-0.016, seaLevel+0.016+0.65*y, smoothstep(headland,-0.036,0.048));
    } else if (morro) {
      const shore = -z + 0.013 + 0.18*x + 0.021*waves;
      const bluff = smoothstep(shore,-0.012,0.065)*smoothstep(r,0.077,0.179);
      y = lerp(-0.022,0.069 + 0.73*y + 0.022*waves,bluff);
    } else if (seafront && !bridge && !port) {
      // Place the seaward side behind the subject. Keep the opposite
      // shore low so the harbor and open water are visible on arrival.
      const shore = mapped==='bissau' ? .25-x-.28*z+.021*waves :
        mapped==='tunis' ? .26-.95*x-.46*z+.018*waves :
        modern && country.iso2 === 'IL' ? z + 0.218 + 0.132*Math.exp(-((x+0.27)**2)/0.014) + 0.025*waves :
        modern && country.iso2 === 'EG' ? z + 0.223 + 0.17*smoothstep(abs(x),0.135,0.58) + 0.009*waves :
        z + 0.237 + 0.031 * waves + 0.12 * x + 0.082 * sin(4 * x);
      y = lerp(-0.046, 0.015 + y * (town ? 0.42 : 1), smoothstep(shore, -0.014, 0.048));
      if (modern && country.iso2 === 'EG') {
        const point = Math.hypot((x-.08)/.13,(z+.484)/.091) + waves*.073;
        y = max(y,lerp(.016,-.025,smoothstep(point,.58,1.15)));
      }
    } else if (atoll) {
      // Low, broken ribbons of sand around an open lagoon.
      const rim = abs(r - 0.72 - 0.13 * waves);
      y = seaLevel - 0.026 + 0.052 * (1 - smoothstep(rim, 0.01, 0.16)) * smoothstep(waves, -0.48, 0.46);
    } else if (modelId === 'goree') {
      const beach = 0.094 - z + 0.028 * waves;
      y = lerp(-0.028, y + 0.021, smoothstep(beach, -0.019, 0.062));
    } else if (port && waterBase) {
      const quay = 0.015 - z - max(0, x - 0.1) * 0.46 + 0.019 * waves * foothills;
      y = lerp(-0.022, y + 0.021, smoothstep(quay, -0.031, 0.054));
    } else if (port) {
      y = lerp(y + 0.018, -0.042, smoothstep(x - z * 0.45 + 0.04 * waves, 0.24, 0.34));
    } else if (bay && !bridge) {
      const inlet = r - 0.445 + 0.117 * waves;
      y = lerp(-0.028, y + 0.043 + waves * 0.035, smoothstep(inlet, 0, 0.127));
      if (!waterBase && !disc) y = lerp(0.003, y, smoothstep(r, 0.145, 0.21));
    } else if (modelId === 'golden_gate') {
      const bank = abs(x) - 0.12 - 0.15 * abs(z) + 0.046 * waves * foothills;
      y = lerp(-0.018, 0.046 + y, smoothstep(bank, -0.015, 0.021));
    } else if (bridge || waterBase) {
      const bank = bridge ? abs(x) - 0.139 + 0.022 * sin(z * 15) :
        shoreline ? r - 0.38 + 0.12 * waves : r - 0.175 + 0.026 * waves;
      const shore = bridge ? smoothstep(bank, -0.012, 0.045) :
        smoothstep(bank, 0, shoreline ? 0.24 : 0.1) * smoothstep(r, 0.16, 0.235);
      y = lerp(-0.032, seaLevel + max(0.008, y + 0.02 + (town ? 0.014 : 0.042) * waves), shore);
    } else if (shoreline) {
      y += lerp(0.003, -0.075, smoothstep(r + 0.036 * waves, 0.185, 0.315));
    }
    if (alpine && !seafront) {
      // Slopes continue out of the former turntable rim. Preserve the
      // central valley floor and blend into the distant ridges unevenly.
      const apron = smoothstep(r + 0.015 * waves, waterBase ? 0.127 : 0.089, 0.151);
      const saddle = level + 0.037 * apron * (1 + 0.44 * waves);
      y = lerp(saddle, y, smoothstep(r, 0.17, 0.39));
    } else if (mekong) {
      y = lerp(level, y, smoothstep(r, 0.127, 0.169));
    } else if (galle) {
      const edge = 0.052+0.018*smoothstep(x,-0.045,0.014)-0.019*smoothstep(abs(x),0.076,0.13);
      const point = lerp(0.038,-0.014,smoothstep(z,edge-0.011,edge+0.008));
      y = lerp(point,y,smoothstep(r,0.13,0.255));
    } else if (anjouan) {
      y = lerp(anjouanHill(x/0.94,z),y,smoothstep(r,0.147,0.29+0.031*waves));
    } else if (mound) {
      const rim = Math.hypot(x, z*0.87) + 0.014*waves;
      const apron = smoothstep(rim, 0.136, 0.294);
      y = lerp(crest + 0.0001, y, apron);
    } else if (disc && !waterBase && !canyon) {
      y = lerp(soil ? level + 0.00016 : min(0.008, level * 0.72), y, smoothstep(r, 0.16, 0.238));
    }
    if (yerevan) {
      const mall = max(abs(x)-0.084, z-0.342, 0.107-z);
      y = lerp(0.0055,y,smoothstep(mall,0,0.037));
      y += smoothstep(r,0.87,1.6)*(0.19+0.075*waves);
      const upper = smoothstep(-z, 0.082, 0.22) * (1 - smoothstep(abs(x), 0.11, 0.32));
      y = lerp(y, 0.179, upper * (1-smoothstep(-z,0.25,0.45)));
    }
    if (bratislava) {
      // Carry the bridge approaches smoothly down to street level.
      const road = (1-smoothstep(abs(x + 0.281),0.017,0.039));
      const along = abs(z + 0.372 - 0.064*sin(-0.281*4));
      const abutment = smoothstep(along,0.119,0.151)*(1-smoothstep(along,0.17,0.248));
      y = lerp(y,0.049,road*abutment);
    }
    if (skellig) return -0.05;
    if (coastalPeak) y=lerp(y,-0.06,smoothstep(z+0.024*waves,0.098,0.187));
    if (darkView) {
      const gorge = smoothstep(abs(x+0.013*sin(25*z)),0.061,0.145);
      const back = smoothstep(-z,0.063,0.114);
      const side = smoothstep(-z, -0.17,0.073);
      const lip = 0.164+0.029*waves+0.009*cos(53*x);
      y = lerp(y,max(y,lip*max(back,gorge*side)),smoothstep(r,0.075,0.144)*(1-smoothstep(r,0.28,0.64)));
    }
    if (channel) {
      const u = x/channelScale.width;
      const t = min(1,max(0,0.5+u/0.278));
      const k = min(3,Math.floor(4*t));
      const centre = lerp(channel.levels[k],channel.levels[k+1],0.5-0.5*cos(Math.PI*(4*t-k)))/1000;
      const reach = smoothstep(abs(u),0.12,0.36);
      const meander = centre + reach*(0.091*sin(7*u)+0.038*waves);
      const width = channel.width*(0.74+0.09*sin(18*t)+0.38*reach)/1000;
      const bank = abs(z/channelScale.depth-meander)-width;
      const floodplain = level + 0.004*smoothstep(abs(u),0.13,0.25);
      y = lerp(level-0.002,max(floodplain,y),smoothstep(bank,-0.024,0.012));
    }
    if (cristales) {
      const bank = abs(x - 0.022*sin(31*z) - 0.107*sin(9*z)*smoothstep(abs(z),0.11,0.46));
      const width = 0.05 + 0.009*waves;
      y = lerp(level-0.014,level+0.006+0.017*waves*smoothstep(r,0.13,0.32)+max(0,y),smoothstep(bank,width-0.011,width+0.05));
    }
    if (agra) {
      // The river curves around the western fort, leaving both monuments
      // on the southern alluvial plain. The opposite bank is garden land.
      const edge=abs(z-yamuna(x));
      // A linear grade through the water plane keeps the interpolated
      // shoreline smooth even where the outer mesh is coarsely sampled.
      const plain=.0085+.12*max(0,y)*smoothstep(r,.85,1.86);
      const bank=max(-.008,min(.0085,seaLevel+.21*(edge-yamunaWidth(x))));
      y=lerp(bank,plain,smoothstep(edge,.135,.19));
    } else if (simien || sary) {
      y = highlandTerrain(simien, x, z, waves, y, level);
    } else if (nisa) {
      y = kopetDag(x, z, waves, y);
    } else if (galleries) {
      const ledge = smoothstep(-z, 0.03, 0.085) * (1 - smoothstep(-z, 0.17, 0.42));
      const bank = smoothstep(abs(x), 0.105, 0.155) * (1 - smoothstep(z, -0.015, 0.099));
      const rim = max(ledge, bank) * (1 - smoothstep(abs(x), 0.22, 0.51));
      y = max(y, rim * (0.154 + 0.024*waves - 0.039*smoothstep(abs(x), 0.035, 0.14)));
    } else if (merv) {
      const path = 1 - smoothstep(abs(x), 0.021, 0.052);
      y = lerp(y, 0.011, path * smoothstep(z, 0.063, 0.113) * (1 - smoothstep(z, 0.14, 0.28)));
    }
    if (mapped==='kuwait_towers') {
      // Low peninsula opening into the Gulf. Keep the original tower
      // foundations above a park that continues right up to the Corniche.
      const edge=z+.055+.115*Math.exp(-((x/.17)**2))+.02*sin(x*17);
      return lerp(seaLevel-.025,.025+.005*waves*smoothstep(r,.14,.27),smoothstep(edge,-.018,.005));
    }
    if (mapped==='rauma_town' || mapped==='pristina') y=level+.17*max(0,y)*smoothstep(r,.18,.45);
    if (mapped==='shibuya') {
      const shore = max(abs(x)-.162,abs(z)-.155);
      const abutment = .022*smoothstep(x,.107,.129)*(1-smoothstep(x,.154,.21))*(1-smoothstep(abs(z-.07),.018,.049));
      if(abutment>.001) return seaLevel+.005+abutment;
      return lerp(seaLevel-.023,seaLevel+.005,smoothstep(shore,-.008,.022));
    }
    return mapped === 'brandenburg_gate' ? berlinRelief(x,z,y) : y;
  }

  const wetland = model.variant === 'delta';
  const base = new THREE.Color(wetland ? 0x779746 : highveld ? 0x808e49 : sary ? 0x788d41 : habitat.soil);
  if (!model.isBespoke && !highveld) base.offsetHSL((random() - 0.5) * 0.034, (random() - 0.5) * 0.098, (random() - 0.5) * 0.087);
  const high = new THREE.Color(highveld ? 0x76914c : habitat.high);
  const snow = new THREE.Color(0xf1f8ff), sand = new THREE.Color(0xe5ca94);
  const ochre = new THREE.Color(0xc5a375), schist = new THREE.Color(0x986f56);
  const tint = new THREE.Color(), rainforest = new THREE.Color(0x456940);
  const basaltEdge = island?.garden && new THREE.Color(0x302f35);
  const volcanicSoil = (volcanicId || volcano) && new THREE.Color(/paektu/i.test(landmark.name) ? 0x687358 :
    /tongariro|kīlauea|masaya|pacaya|fogo|teide/i.test(landmark.name) ? 0x574946 : foot.material.color);
  const segments = tidal?.segments?.(quality) ?? (agra || modelId==='porto_bridge' ? (quality > 0 ? 250 : 192) : (waterways || island?.garden) && quality>0 ? 250 : quality === 0 && !canyon && !falls ? 128 : 180);
  const terrain = new THREE.PlaneGeometry(5.6, 5.6, segments, segments);
  terrain.rotateX(-Math.PI / 2);
  const p = terrain.attributes.position;
  const colors = new Float32Array(p.count * 3);
  const farmland = agra ? new THREE.BufferAttribute(new Float32Array(p.count), 1) : null;
  // Concentrate samples near the site, keeping the distant peaks inexpensive.
  // The Yamuna has tight bends near the outer edge as well as at the Taj.
  const inner = agra ? .72 : waterways || island?.garden ? .146 : .28;
  const outer = (1-inner)/2.8;
  const warp = a => a * (inner + outer * abs(a));
  for (let i = 0; i < p.count; i++) {
    if ((i & 4095) === 0) yield;
    const x = warp(p.getX(i)), z = warp(p.getZ(i)), r = hypot(x, z);
    const y = reliefAt(x, z);
    p.setXYZ(i, x, y, z);
    tint.copy(base).lerp(high, smoothstep(y, 0.025, mountain ? 0.28 : 0.155));
    if (capeCoast && y>seaLevel) tint.setHex(0x809e52);
    if (mapped==='narikala') tint.setHex(y>.09 ? 0x67834f : 0x999563);
    if (victoria) {
      tint.lerp(rainforest, 1 - smoothstep(r, 0.21, 0.57));
    }
    if (mountain && !highveld) tint.lerp(snow, smoothstep(y + 0.028 * sin(28 * x + 13 * z), polar ? 0.02 : 0.23, polar ? 0.15 : 0.34));
    if (sea && !norwegian && !wetland && !channel) {
      const shore = seaLevel + (paris || agra ? 0.004 : 0.01);
      const fade = 1 - smoothstep(y, seaLevel - 0.009, shore + 0.006);
      tint.lerp(sand, (mekong ? 0.38 : 0.84) * fade);
    }
    if (soil && !mekong && !channel && (!sea || y > seaLevel)) {
      const falloff = r + sin(x * 33 + phase) * cos(z * 51) * 0.028;
      tint.lerp(foot.material.color, 1 - smoothstep(falloff, 0.086, 0.29));
    }
    if (volcanicSoil && !waterBase) {
      tint.lerp(volcanicSoil, .81*(1-smoothstep(r+.03*sin(27*x+19*z),.11,.37)));
    }
    if (dunes) {
      const light = tidal ? tidal.sand : model.variant==='lagoon' ? 0xf2ecdf : 0xe2c78e;
      tint.setHex(light).multiplyScalar(1+.065*sin(38*z+sin(x*12)));
    }
    if (channel) tint.lerp(rainforest,0.71*(1-smoothstep(y,level,level+0.006)));
    if (kakadu) tint.lerp(high,.42*smoothstep(y,.041,.059));
    if (sary) {
      tint.lerp(base,0.47);
      tint.lerp(high,smoothstep(y,0.095,0.16));
      tint.lerp(snow,smoothstep(y+0.018*sin(36*x-17*z),0.155,0.21));
    }
    if (highveld && y > 0.041 && y < 0.214 && r < 0.29) tint.set(0x665f57);
    if (simien) {
      const exposure = sin(29*x + 7*z) * cos(35*z) + 0.43*sin(91*x+42*z);
      tint.set(0x69914a).multiplyScalar(0.9 + 0.16*exposure);
      tint.lerp(high, 0.52*smoothstep(y, 0.19, 0.35));
    }
    if (bandiagara) tint.setHex(y>.033?0xb36844:0xd29d62).multiplyScalar(.94+.08*sin(446*y+x*8));
    if (nisa) {
      tint.lerp(ochre, smoothstep(r+.014*sin(28*x-7*z),.075,.235));
      tint.lerp(schist,smoothstep(y,.095,.22)).multiplyScalar(.96+.064*sin(120*y + 7*x + 12*z));
    }
    if (galleries && y > 0.035) tint.set(y > 0.108 ? 0xdda967 : 0xcf9962);
    if (highveld && z < -0.11 && y > 0.23 && abs(x) < 0.02 + 0.009*sin(z*22)) tint.set(0x549ea4);
    if (castle && (!castle.sea || y>seaLevel)) tint.setHex(castle.id==='rova'?0x798c42:castle.id==='ghent'?0xa59981:0x709452);
    if (mapped==='tunis' && y>seaLevel+.01) tint.setHex(0x8c934f);
    if (mapped==='kuwait_towers') tint.lerp(rainforest,.74*(1-smoothstep(r,.082,.256)));
    if (mapped==='petronas_towers' || mapped==='chisinau_park') {
      tint.lerp(rainforest, .65*(1-smoothstep(r,.24,.37)));
    }
    if (mapped==='brandenburg_gate' && z<-.108 && abs(x)>.047) tint.set(0x6d874c);
    if (halong && y>seaLevel) {
      tint.setHex(y<seaLevel+.013 ? 0xc8b893 : y<seaLevel+.035 ? 0x89945b : 0x366947);
    }
    if (agra && y>.004) {
      // Follow the Yamuna, then let the lanes disappear into orchard land.
      const bank=z-yamuna(x);
      const reach=hypot(.93*x,z-.19)+.09*sin(13*x+z*8)+.043*cos(z*23);
      const orchard=.13+.08*cos(x*36+sin(z*28))+.06*sin(54*z+9*x);
      tint.lerp(ochre,smoothstep(abs(bank),.08,.15)*(1.-orchard*smoothstep(reach,.54,1.15))*
        (1.-smoothstep(reach,1.25,1.86)));
      // Orchards and tilled strips on the opposite bank. The floodplain
      // colours follow the waterline out to the low horizon.
      const lane=Math.max(Math.abs(x)*1.08,Math.abs(z-.15)*.88)
        + .105*sin(14*x+8*z) + .045*cos(22*z);
      const fields=smoothstep(-bank,.102,.166)+smoothstep(lane,.42,.98);
      farmland.setX(i,Math.min(1,fields)*.93*smoothstep(abs(bank),.09,.123));
      if(abs(x)<.235 && z>-.115 && z<.51)tint.setHex(0x668441);
    }
    if (modelId==='porto_bridge' && y>seaLevel) {
      const edge=abs(x-quayEdge(modelId,0,z))-douroHalfWidth(z);
      const streets=.68+.12*cos(101*(edge-.05))+.08*sin(z*31);
      const reach=hypot(x,.76*z)+.083*sin(z*12+x*5);
      tint.lerp(ochre,streets*(1-smoothstep(reach,.45,1.1)));
      tint.lerp(schist,.56*(1-smoothstep(edge,.008,.054)));
    }
    tint.multiplyScalar(0.92 + 0.07 * sin(x * 47) * cos(z * 64) + random() * 0.106);
    if (kl && batuClearing(x,z)) tint.setHex(0x537440);
    if(mapped==='rauma_town'||mapped==='sighisoara') tint.setHex(0x7c965b);
    if (mountainTown) tint.setHex(bran ? 0x416444 : 0x789754).lerp(schist,smoothstep(y,.17,.24)).lerp(snow,smoothstep(y,.28,.38));
    if (waterways && y>seaLevel) {
      const bank=1-smoothstep(y,seaLevel,seaLevel+.004);
      if(waterways.coast)tint.lerp(sand,.78*bank);
      else tint.setHex(habitat.soil).lerp(sand,.17*bank);
    }
    if (island?.garden) {
      // The interior also dips below the cliff-top datum. Only the
      // sea-facing edge should grade from wet basalt into turf.
      const shore=smoothstep(x,.029,.069)*(1-smoothstep(y-seaLevel,.019,.042));
      tint.setHex(0x70a658).lerp(basaltEdge,shore);
    }
    if (volcanicId==='virunga') {
      tint.setHex(0x668441).lerp(rainforest,smoothstep(y,.026,.074)).lerp(high,.49*smoothstep(y,.16,.245));
      tint.multiplyScalar(.91+.13*cos(58*x+41*z)+.09*sin(124*x-65*z));
    }
    desert?.tint(tint,x,z,y);
    mineral?.tint(tint,x,z,y);
    if (singapore && y>seaLevel) tint.setHex(0x568249);
    if (balkan) balkanTint(modelId,tint,x,z,y);
    if (royal) royalTint(modelId,tint,x,z,y);
    if (mapped==='san_marino' && y>.033) tint.setHex(y>.1?0x92836c:0x72905a);
    if (winter) petersburgTint(tint,x,z,y);
    if (beirut) tint.setHex(y>.068 ? 0x697c56 : 0xd4bd97);
    if (palace) palaceTint(modelId,tint,x,z,y);
    portSite?.tint(tint,x,z,y,seaLevel);
    if (monaco) monacoTint(tint,x,z,y);
    setting?.tint?.(tint,x,z,y);
    tint.toArray(colors, i * 3);
  }
  // Sample the actual triangles for props, foundations and the camera.
  // The analytic relief can be higher than the low-detail mesh on a ridge.
  const stride = segments + 1;
  function cell(value) {
    const original = (Math.sqrt(inner ** 2 + 4 * outer * abs(value)) - inner) / (2 * outer);
    const unit = 0.5 + Math.sign(value) * original / 5.6;
    return max(0, min(segments - 1, Math.floor(unit * segments)));
  }
  function height(x, z) {
    const a = cell(z) * stride + cell(x), b = a + stride, d = a + 1, c = b + 1;
    const u = (x - p.getX(a)) / (p.getX(d) - p.getX(a));
    const v = (z - p.getZ(a)) / (p.getZ(b) - p.getZ(a));
    return u + v <= 1 ? p.getY(a) * (1 - u - v) + p.getY(d) * u + p.getY(b) * v :
      p.getY(c) * (u + v - 1) + p.getY(b) * (1 - u) + p.getY(d) * (1 - v);
  }
  if (farmland) terrain.setAttribute('farmland', farmland);
  terrain.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrain.computeVertexNormals();
  if (island?.garden) basaltCoast(terrain,colors,basaltEdge,tint,seaLevel);
  const shade = new Float32Array(p.count);
  terrain.setAttribute('occlusion', new THREE.BufferAttribute(shade, 1));
  const ground = new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }));
  // Evaluate paths per fragment so they stay smooth even grazing the ground.
  const paved = !setting && !customCoast && !mountainTown && (bratislava || yerevan || modern || style === 'baixa');
  const precinct=town && !agra && !customCoast && !mountainTown && !bock && !lekki && !paris && !paved && !isfahan && !brunei && !nisa && !bukhara;
  const plan = new THREE.Vector4(...precinctPlan(modelId,style,landmark,phase));
  const titano = mapped === 'san_marino';
  const quays = castle?.id==='ghent';
  ground.material.customProgramCacheKey = () => halong ? 'tonkin-headlands' : agra ? 'yamuna' : quays ? 'ghent' : mapped==='rauma_town' ? 'rauma' : titano ? 'titano' : precinct ? 'precinct' : paved ? (plaza ? 'city-plaza' : 'city-blocks') : paris ? 'paris-avenues' : plaza && !agra ? 'avenues' : 'outdoors';
  const streetPlan=agra && (flight?.agraStreets || { value:agraPlan() });
  if (agra && !flight?.agraStreets) ground.material.addEventListener('dispose',()=>streetPlan.value.dispose());
  ground.material.onBeforeCompile = shader => {
    shader.uniforms.plan={value:plan};
    if (paris) {
      shader.uniforms.parisNight = windows;
      shader.fragmentShader = 'uniform float parisNight;\n' + shader.fragmentShader;
    }
    if (agra) {
      shader.uniforms.agraStreets=streetPlan;
      shader.vertexShader = 'attribute float farmland; varying float fieldMix;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfieldMix = farmland;');
      shader.fragmentShader = 'varying float fieldMix;\n' + yamunaFields + '\n' + shader.fragmentShader;
    }
    shader.vertexShader = 'attribute float occlusion; varying float contactShade; varying vec2 terrainXZ;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nterrainXZ = position.xz; contactShade = occlusion;');
    shader.fragmentShader = 'uniform vec4 plan; varying float contactShade; varying vec2 terrainXZ;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
      vec2 p = terrainXZ;
      float r = length(p);
      ${titano ? 'vec3 hillside = diffuseColor.rgb;' : ''}
      ${precinct ? precinctPaving : plaza && !paris && !agra ? `
        float trail = min(min(abs(p.x),abs(p.y)),abs(r-.184));
        float edge = max(.00045,fwidth(trail));
        vec3 gravel = mix(vec3(.58,.51,.39),vec3(.82,.76,.63),smoothstep(.010,.012,trail));
        diffuseColor.rgb = mix(diffuseColor.rgb,gravel,
          (1.-smoothstep(.013-edge,.013+edge,trail))*(1.-smoothstep(.36,.48,r)));` : ''}
      ${paved ? `
        vec2 street=abs(mod(p,.141)-.0705);
        float tile=1.-smoothstep(.007,.011,min(street.x,street.y));
        float square=1.-smoothstep(.147,.156,max(abs(p.x),abs(p.y)));
        float access=1.-smoothstep(.014,.017,abs(p.x));
        vec3 paving=mix(vec3(.35,.295,.233),vec3(.55,.49,.41),max(square,access));
        float paint=max(max(square,access),tile*.74)*(1.-smoothstep(.44,.83,r));
        diffuseColor.rgb=mix(diffuseColor.rgb,paving,paint);` : ''}
      ${agra ? 'diffuseColor.rgb = mix(diffuseColor.rgb,cropFields(p),fieldMix);' : ''}
      ${paris ? parisStreets : ''}
      ${paved || paris || precinct || quays ? pavingDetail : ''}
      ${precinct || paved ? squareInlay : ''}
      ${titano ? 'diffuseColor.rgb = mix(diffuseColor.rgb, hillside, smoothstep(.154, .209, r));' : ''}
      ${mapped==='rauma_town' ? raumaPaving : ''}
      diffuseColor.rgb *= 1.-contactShade;
      float detail = sin(p.y*133.+sin(p.x*54.))*cos(p.x*121.-p.y*56.);
      float grit = fract(sin(dot(floor(p*680.),vec2(13.14,94.23)))*1635.51)-.5;
      diffuseColor.rgb *= .98 + .042*detail + .14*grit*(1.-smoothstep(.0004,.002,length(fwidth(p))));`);
    if (halong) bayShore(shader,seaLevel,windows);
  };
  ground.receiveShadow = true;
  group.add(ground);

  if (['sculpture_garden', 'reef_shelf'].includes(model.variant)) {
    const update = underwaterSetting({ group, ground, seaLevel, variant: model.variant, random, quality, sculpture });
    return { group, caps, biome, bearing, tilt: -6, underwater: true, heightAt: update.heightAt, update };
  }
  const time = { value: 0 };
  let surface;
  if (sea) {
    const calm = castle?.id === 'mir';
    const water = new THREE.MeshStandardMaterial({
      color: setting?.water ? setting.water : volcanicId==='pitons' ? 0x106d83 : waterways?.coast ? 0x147c8e : island ? island.water : beirut ? 0x147f95 : winter ? 0x39697e : royal ? (modelId==='phnom_penh_palace' ? 0x3f877e : 0x157c91) :
        modelId==='wat_arun' ? 0x397d83 : modelId==='hagia_sophia' ? 0x165f87 :
        riga ? 0x286980 : mapped==='krumlov_castle' ? 0x356e61 : singapore || monaco ? 0x187e96 : tidal ? tidal.water : dunes && model.variant==='lagoon' ? 0x1ebab9 : canyon ? 0x29acb1 : halong ? 0x158f9e : habitat.water,
      roughness: modelId==='belgrade_fort' ? .55 : mapped==='krumlov_castle' ? .43 : .26,
      metalness: modelId==='belgrade_fort' || calm ? .025 : .12
    });
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), water);
    lake.rotation.x = -Math.PI / 2;
    lake.position.y = canyon ? 0.0136 : seaLevel;
    // The compressed fort would cast a block of black shadow across
    // the bend. Keep its reflection while leaving the water sunlit.
    lake.receiveShadow = !agra;
    if (calm || (town || castle || setting || halong) && quality > 0) surface = waterSurface(lake, calm);
    water.customProgramCacheKey = () => calm ? 'still-pond' : surface ? 'urban-water' : 'open-water';
    water.onBeforeCompile = shader => waterShader(shader,surface,time);
    if (flight && (paris || agra || modelId==='porto_bridge' || modelId==='statue_liberty')) {
      harbourSurface(ground,water,flight,modelId);
    }
    if (halong) bayWater(water,windows);
    if (volcanicId==='pitons') reefShallows(water);
    if (modelId==='belgrade_fort') confluenceWater(water);
    tidal?.finish?.(ground,water,time);
    group.add(lake);
  }

  // Scatter repeated geometry as instances, with individual scales and tints.
  yield;
  const kinds = new Map();
  const dummy = new THREE.Object3D();
  function put(kind, color, x, y, z, w, h, d, yaw = 0, roll = 0) {
    if ((town || castle) && kind === 'crown' && w>0.007 && h>0.006 && x*x+z*z<0.55 && quality>0) {
      kind = 'leaves';
      yaw += Math.sin(x*912+z*81)*3.14;
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, yaw, roll);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    if (!kinds.has(kind)) kinds.set(kind, []);
    kinds.get(kind).push([dummy.matrix.clone(), new THREE.Color(color)]);
  }

  if (halong) halongSeascape({group, put, seaLevel, quality, height});
  setting?.populate?.({put,height,density,quality,group,windows});
  if (!setting && !royal && !winter && !beirut && !portSite && !palace && !balkan) backdrops[modelId]?.(put, height, seaLevel);
  if (modelId === 'goree') {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const x = side * (0.146 + 0.037*i), z = -0.136 - 0.027*i;
        const y = height(x,z);
        put('trunk', 0x4c3224, x, y+0.026, z, 0.007, 0.064, 0.007);
        put('crown', 0x528043, x, y+0.058, z, 0.031, 0.046, 0.038);
      }
    }
  }
  if (brunei) {
    // Ceremonial stone barge and the bridge across the artificial lagoon.
    put('quay', 0xe3caa1, 0, 0.007, -0.14, 0.042, 0.012, 0.162);
    put('quay', 0xf4e9cc, 0, 0.006, 0.119, 0.016, 0.009, 0.066);
    put('barge', 0xf7efdd, 0, 0.006, 0.164, 0.091, 0.016, 0.032);
    put('terrace', 0x9a611e, 0, 0.02, 0.164, 0.145, 0.004, 0.041);
    for (const side of [-1, 1]) {
      put('terrace', 0xf6dc8a, side*0.078, 0.024, 0.164, 0.037, 0.009, 0.031, 0, side*0.64);
      for (const z of [0.151,0.177]) {
        put('turret', 0xf4e9cc, side*0.025, 0.035, z, 0.002, 0.028, 0.002);
      }
    }
    put('roof', 0x286f68, 0, 0.055, 0.164, 0.055, 0.017, 0.033, Math.PI/4);
    put('turret', 0xd09424, 0, 0.066, 0.164, 0.002, 0.018, 0.002);
  }
  if (modern && !customCoast) promenade(country.iso2, put, height, random);
  if (shaki) {
    // The palace garden extends to the stone wall at the foot of the range.
    for (const side of [-1, 1]) {
      for (let j=-7; j<=7; j++) {
        const x = side * (0.269 + 0.006*sin(j)), z = j * 0.034;
        const top = height(x,z) + 0.014;
        put('crown', 0x376538, x, top-0.008, z, 0.022, 0.015, 0.026);
        if (j%2) continue;
        put('trunk',0x60442a,x,top+0.021,z,0.007,0.071,0.007);
        put('crown',j%4 ? 0x4f833d : 0x41682d,x,top+0.064,z,0.04,0.041,0.036);
      }
      for(let j=0;j<12;j++) {
        const x=side*(0.014+j*0.028), z=-0.216;
        const h=height(x,z);
        put('terrace',0x98735a,x,h+0.012,z,0.029,0.056,0.014);
        put('terrace',0xba8352,x,h+0.042,z,0.029,0.005,0.017);
      }
    }
  }
  if (bratislava) {
    // The asymmetrical cable-stayed crossing and its observation deck.
    const x = -0.281, z = -0.372 + 0.064*sin(x*4);
    put('quay',0x899298,x,0.045,z,0.037,0.008,0.321);
    for (const side of [-1,1]) {
      put('quay',0x819199,x+side*0.011,0.068,z-0.091,0.008,0.15,0.009,0,side*0.099);
      put('quay',0x899298,x,0.016,z+0.147*side,0.036,0.053,0.016);
    }
    put('turret',0x3e5059,x,0.143,z-0.091,0.027,0.009,0.027);
    put('bazaarDome',0xc1c5c6,x,0.148,z-0.091,0.027,0.008,0.027);
    for (let j=1;j<=5;j++) {
      const span = 0.042*j;
      put('quay',0xdad7cc,x,0.092,z-0.091+span/2,0.0015,Math.hypot(span,0.089),0.0015,Math.PI/2,Math.atan2(span,0.089));
    }
  }
  if (yerevan) {
    // Axial sculpture park and twin tree-lined promenades at the foot of the Cascade.
    put('terrace',0xdac4a7,0,0.004,0.216,0.158,0.011,0.225);
    for (let i=0; i<4; i++) {
      const z=0.141+i*0.051;
      put('terrace',0x55713e,0,0.01,z,0.082,0.006,0.039);
      put('turret',0xdbb494,0,0.015,z,0.009,0.01,0.009);
      // Bronze open frames along the sculpture walk.
      for (const side of [-1,1]) {
        put('terrace',0x316054,0.006*side,0.027,z,0.002,0.016,0.003);
        put('terrace',0x316054,0,0.027+side*0.007,z,0.013,0.002,0.003);
      }
      for(const side of [-1,1]) for(const dz of [-0.012,0.012]) {
        put('crown',0x295d3e,side*0.069,0.021,z+dz,0.009,0.024,0.009);
      }
    }
  }
  if (merv) mervEarthworks(put, height, random);
  const wildlife = setting ? null : /^Kinabatangan/.test(landmark.name) ? 'elephant' : model.variant==='turtle_beach' ? 'turtle' : mineral && /etosha/i.test(landmark.name) ? 'elephant' : modelId === 'korgalzhyn' ? null : addWildlife({ put, landmark, country, height, seaLevel, sea, bearing });
  if (mekong) alongMekong(put, height, luang, random);
  if (harbor && !site && !customCoast) harborFront(put, random, seaLevel, height);
  if (modelId === 'geiranger') addFjordCliffs(group, put, quality, sculpture, caps);
  const spray = victoria ? zambezi(group, put, height, random, quality) : highveld ? fallsMist(group, quality) :
    modelId==='geothermal_springs' ? geothermalMist(group,quality,model) : null;
  if (alpine && !simien) {
    // Clusters of talus and pines straddle the grass and exposed rock.
    for (let i = 0; i < 115 * density; i++) {
      const a = random() * Math.PI * 2, r = 0.12 + 0.15 * random();
      const x = sin(a) * r, z = cos(a) * r;
      if (z > 0 && abs(x) < 0.056) continue;
      const y = height(x, z), size = 0.005 + random() * 0.01;
      if (i % 3) put('rock', i % 2 ? 0x868476 : 0x738169, x, y, z, size * 1.4, size * 1.08, size, a);
      else {
        put('pine', 0x183f32, x, y + size, z, size * 0.72, size * 3.35, size * 0.72);
        put('pine', 0x32705c, x, y + size * 1.98, z, size * 0.55, size * 2.8, size * 0.55);
      }
    }
  }
  if (modelId === 'ancient_ruins' && model.form === 6) {
    // The cardo and decumanus lead through the grid of excavated insulae.
    for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
      const x = i * 0.084, z = j * 0.084;
      if (!i || !j || hypot(x, z) < 0.162 || random() < 0.16) continue;
      for (const side of [-1, 1]) {
        const a = x + side * 0.033, b = z + side * 0.032;
        put('ruin', 0xc69866, a, height(a,z), z, 0.008, 0.019, 0.067);
        put('ruin', 0xe7c294, x, height(x,b), b, 0.068, 0.012, 0.008);
      }
    }
    for (let i = -18; i <= 18; i++) for (const x of [-0.023, 0.023]) {
      if (abs(i) < 6 || random() < 0.16) continue;
      const z = i * 0.026;
      put('turret', 0xf2cc97, x, height(x,z), z, 0.005, 0.025 + random() * 0.08, 0.005);
    }
  }
  const forest = modelId === 'rainforest_canopy' || model.variant === 'mangrove' || darkView;
  const pick = list => list[Math.floor(random() * list.length)];
  const stand = {put,pick,random,habitat};
  const edge = island || volcanicId ?
    forestEdge({put,height,random,quality,sea,seaLevel,island,volcanicId,plant,stand}) : null;
  if (volcanicId==='virunga' || groveSite?.cloud) cloudForest(group,time,windows);
  if (volcanicId==='pitons') {
    for (let k=0;k<1200*density;k++) {
      const x=.945*sin(47*k), z=-.158-.89*random(), y=height(x,z);
      if (y<seaLevel+.025 || y>.165)continue;
      const w=.019+.023*random();
      put('rainCrown',k%4?0x295e3b:0x406c2e,x,y-.003,z,w*1.23,w*.7,w,k);
    }
  }
  if (island?.garden) basaltBench(put,height,seaLevel,density);
  if (groveSite) groveSite.populate({put,height,density,random});
  desert?.populate?.({put,height,random,density});
  const attempts = setting || desert || sandSea ? 0 : island || volcanicId ? 3600 : castle || customCoast || mountainTown || modelId === 'phoenix_atoll' ? 0 : skellig || mineral ? 0 : kakadu || /gishora/i.test(landmark.name) ? 1570 : forest ? 1820 : channel ? 1260 : 880;
  for (let i = 0; i < attempts * density * foliage; i++) {
    const a = random() * Math.PI * 2, r = (island?.garden?.121:volcanicId&&!waterBase?.134:forest?.158:.18) + random() ** 1.34 * 1.57;
    const x = sin(a) * r, z = cos(a) * r, y = height(x, z);
    if(campusOrPalace(mapped,x,z)) continue;
    if(kl && batuClearing(x,z)) continue;
    if (halong) continue;
    if (sea && y < seaLevel + (channel ? 0.00038 : 0.0035)) continue;
    if (edge) {
      edge(x,y,z,a,r,i);
      continue;
    }
    if (town && !lekki && r < (reserved || (site ? .32 : precinct ? .26 : 0))) continue;
    if (mapped==='shibuya' && abs(x)<.125 && z>-.52) continue;
    if (mapped==='brandenburg_gate' && (x<-.12 && z<-.135 || abs(x)<.25 && z<.24)) continue;
    if ((riga||mapped==='bissau'||mapped==='tartu_university') && r<.277) continue;
    if (dunes) {
      if (tidal||model.variant==='lagoon'||y>.026) continue;
      if (model.variant==='baltic') {
        const h = .009+.018*random();
        put('trunk',0x544633,x,y+h*.24,z,.002,h*.53,.002);
        put('leaves',pick([0x3b6044,0x345f43,0x52713c]),x,y+h*.69,z,h*.43,h*.62,h*.47);
        continue;
      }
    }
    if ((modelId==='victoria_clock' || modelId==='dili_statue') && r>.42 && r<.93 && y>.07) {
      const h=.012+.019*random();
      put('trunk',0x674d38,x,y+h*.39,z,.003,h,.003);
      put('leaves',pick([0x486734,0x2b5d36,0x6a8743]),x,y+h,z,h*.66,h*.69,h*.64);
      continue;
    }
    if (modelId === 'venice_campanile') continue;
    if (darkView && z>0 && abs(x)<0.17 && r<0.9) continue;
    if (sary && (y>0.074 || r>0.44)) continue;
    if (galle && z<0 && r<0.4 && x>0.02 && x<0.094) continue;
    if ((shaki || soroca) && (r > 0.73 || y > 0.074)) continue;
    if (shaki && r < 0.34) continue;
    if (yerevan && abs(x)<0.1 && z < 0.345) continue;
    if (bukhara && r < 0.52 || brunei && z < -0.23 || nisa && r < 0.38) continue;
    if (agra && abs(x)<.85 && z>-.39 && z<.92) continue;
    if (simien || highveld || galleries && r < 0.34) {
      if (highveld && hypot(x / semonkongWidth, z) < 0.15) continue;
      const s = 0.004 + random() * 0.011;
      if (simien) {
        // Low heather mats among small volcanic outcrops. Keep the tall
        // lobelias on the actual ledges of the sculpture.
        put('rock', pick([0x396739, 0x4c7133, 0x789749, 0x60675c]), x, y, z, s*1.42, s*0.54, s, a);
      } else {
        put('rock', pick([0x57554d, 0x968459, 0x748743, 0x8e9a51]), x, y, z, s*1.6, s*0.6, s, a);
      }
      continue;
    }
    if (paris || isfahan && abs(x) < 0.165 && z < 0.525 || modelId === 'bubiyan' && random() < 0.9) continue;
    if (victoria && abs(x / zambeziScale.x + 0.038 * sin(z * 12)) < 0.15 && z < 0.145) continue;
    if (r<0.39 && abs(x)<0.145 && z>0 && !forest) continue;
    const grove = sin(24*x+phase+sin(13*z)) + cos(15*z+8*x+phase) + 0.47*sin(45*x-32*z);
    const scale = (darkView ? 1.27 : forest ? 1.78 : channel ? 1.27 : 1) * (0.007+0.012*random());
    const size = scale * (0.88+0.12*grove) * lerp(1,0.59,smoothstep(r,0.33,1.14));
    if (!habitat.line || y > habitat.line || (mountain && random() < 0.18)) {
      if (town || chamonix || nisa || sary || r > 0.69 || y > 0.22) continue;
      put('rock',dry ? pick([0xae6d46,0xc27b4a,0xe9bf83]) : polar ? 0xe9f6ff : 0x78808a,
        x,y-size*0.28,z,size*1.52,size*(0.64+random()*0.55),size,a);
    } else {
      if (town && mapped!=='tunis' && !capeCoast && !lekki && r>0.32 && style!=='blue') continue;
      if (grove < (forest ? -0.95 : channel ? -0.26 : savanna ? 0.95 : 0.1)) continue;
      if (forest && r<0.84 && (z*cos(bearing)+x*sin(bearing))>0 &&
          abs(x*cos(bearing)-z*sin(bearing))<0.16+0.13*r) continue;
      if (groveSite) groveSite.plantAt(plant,stand,x,y,z,size,a,r);
      else plant(stand,x,y,z,size,a,r);
    }
  }

  tidal?.populate?.({put,height,seaLevel,density,group});
  mineral?.populate({put,height,density,random,group,time});
  if (mapped==='brandenburg_gate') berlinDistrict({put,height,quality,group,windows});
  yield;
  const skyline = town || castle || setting?.district ? streetClearance() : null;
  // Reuse the ground's ambient term for neighbourhoods beyond the
  // directional shadow camera. Sample the same building bounds as navigation.
  function districtLot(x,z,w,d,roof) {
    skyline.add(x,z,w,d,roof);
    const rx=max(.012,w+.014),rz=max(.012,d+.014);
    const left=cell(x-rx), right=cell(x+rx)+1, near=cell(z-rz), far=cell(z+rz)+1;
    for(let j=near;j<=far;j++)for(let i=left;i<=right;i++){
      const k=j*stride+i;
      const r2=((p.getX(k)-x)/rx)**2+((p.getZ(k)-z)/rz)**2;
      shade[k]=max(shade[k],.38*max(0,1-r2)**2);
    }
  }
  let corridors;
  if (kl) batuDistrict({put,height,density,group});
  if (mountainTown) alpineTown(bran,{put,height,density,seaLevel,group});
  else if (brunei) kampongAyer(put, height, random, density);
  else if (bukhara) bukharaDistrict(put, height, random, density);
  else if (nisa) nisaFoothills(put, height, random);
  else if (royal) royalDistrict(modelId,{put,height,density,quality,districtLot,random,seaLevel,group,windows});
  else if (palace) palaceDistrict(modelId,{put,height,density,quality,districtLot,random,seaLevel,group,windows});
  else if (singapore) marinaDistrict({group,put,height,random,districtLot,seaLevel,quality});
  else if (monaco) corridors=monacoDistrict({put,height,seaLevel,level,quality,density,districtLot,random,group,windows});
  else if (mapped) corridors=mappedDistrict(mapped, {districtLot,height, sea, seaLevel, quality, put, group, windows});
  else if (town && !customCoast && !lekki && modelId!=='porto_bridge') addDistrict(style, { put, pick, random, phase, height, sea, seaLevel, id: modelId, density, precinct, reserved });

  yield;
  const layers = new Map();
  const street = { districtLot, quality, windows, group, put, height, style, density, seaLevel, sea, paris, paved, random, phase, country, landmark, kinds };
  if (castle) castle.draw(streetKit(street),density,group);
  if (mapped && !monaco) {
    campus(mapped,street);
    citySquares(mapped,street);
  }
  if (townId==='odesa_opera' && !mapped) citySquares(townId,street);
  if (!monaco && !winter && townWater.has(mapped)) canalTown(mapped,{...street,group,time});
  if (town && modelId!=='odesa_opera' && !customCoast && !pacific && !mapped && !mountainTown && !lekki) cityEdge(street);
  if (mapped==='krumlov_castle') vltavaBanks(street);
  if (bock) alzetteQuays(street);
  if (paris) champDeMars(street);
  const traffic = town && !customCoast && !pacific && !mountainTown && !lekki ? streetLife({...street,corridors}) : null;
  if (town && !agra && !riga && !customCoast && !mountainTown && !townWater.has(mapped) && !bock && !lekki && sea && !site && !wharf && mapped !== 'burj_khalifa') waterfrontLife(street);
  const crossers = mapped === 'shibuya' ? scramble(street) : null;
  const walkers = site?.bridge ? bridgeWalkers(modelId,street) : null;
  let balkanMotion;
  if (winter) balkanMotion=petersburgDistrict(street);
  else if (beirut) balkanMotion=corniche(street);
  else if (portSite) balkanMotion=portDistrict(modelId,street);
  else if (lekki) balkanMotion=lekkiLagoon(street);
  else if (balkan) balkanMotion=balkanDistrict(modelId,street);
  else if (pacific) pacificScenery(modelId,street);
  else if (site?.bridge) bridgeTown(modelId,street);
  else if (site?.shore) shoreStreets(modelId,street);
  else if (site?.oldQuay) oldQuayStreets(modelId,street);
  else if (wharf) wharfTown(townId,street);
  else if (quarter) neighborhoodStreets(quarter,street);
  else if (town && !agra && !customCoast && !kl && !mountainTown && !townWater.has(mapped) && !lekki && !bock) publicSquare(street);
  if (forest || kakadu || /gishora/i.test(landmark.name)) understory({...street,habitat});
  const lamps = lampGlow(group, kinds.get('streetlight'), height, sea ? seaLevel : -Infinity, time);

  yield;
  // Bake soft contact shading into the ground at building and tree bases.
  // This also grounds the distant neighbourhoods outside the sun shadow map.
  for (const name of ['house','block','trunk']) {
    for (const [matrix] of kinds.get(name) || []) {
      const e = matrix.elements;
      const x = e[12], z = e[14];
      const w = Math.max(0.013, 0.94*(abs(e[0])+abs(e[8])));
      const d = Math.max(0.013, 0.94*(abs(e[2])+abs(e[10])));
      if (w > 0.18 || d > 0.18 || e[13]-e[5]/2 > height(x,z)+0.005) continue;
      const right = cell(x+w)+1, far = cell(z+d)+1;
      for (let j=cell(z-d); j<=far; j++) for (let i=cell(x-w); i<=right; i++) {
        const k = j*stride+i;
        const r2 = ((p.getX(k)-x)/w)**2 + ((p.getZ(k)-z)/d)**2;
        shade[k] = max(shade[k],0.48*max(0,1-r2)**2);
      }
    }
  }
  for (const [kind, parts] of kinds) {
    const layer = woodlandLayer(kind, density) ?? forestLayer(kind, density);
    const geometry = layer?.geometry ?? (kind === 'leaves' ? streetCanopy() :
      kind === 'pine' ? new THREE.ConeGeometry(1, 1, 7) :
      kind === 'sail' ? new THREE.ConeGeometry(1, 1, 3) :
      kind === 'bazaarDome' ? new THREE.SphereGeometry(1, 14, 6, 0, Math.PI*2, 0, Math.PI/2) :
      kind === 'hull' || kind === 'barge' ? new THREE.DodecahedronGeometry(1, 0) :
      kind === 'mansard' ? new THREE.CylinderGeometry(0.65, 1, 1, 4) :
      kind === 'turret' ? new THREE.CylinderGeometry(0.94, 1, 1, 12) :
      kind === 'roof' ? new THREE.CylinderGeometry(0.33, 1, 1, 4) :
      kind === 'rock' || kind === 'crown' ? new THREE.IcosahedronGeometry(1, 0) :
      new THREE.BoxGeometry());
    const material = layer?.material ?? new THREE.MeshStandardMaterial({ vertexColors: kind === 'leaves', flatShading: true, roughness: 0.89 });
    if (kind === 'tiles') roofFinish(material,modelId==='porto_bridge' ? windows : null);
    if (kind === 'neon') {
      // Keep the palette of each display through nightfall.
      material.onBeforeCompile = shader => {
        shader.uniforms.afterDark = windows;
        shader.fragmentShader = 'uniform float afterDark;\n' + shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          'totalEmissiveRadiance += diffuseColor.rgb * (.55 + 2.15 * afterDark);');
      };
    }
    if (kind === 'block' || kind === 'house') cityFacade(material, kind === 'house', windows);
    if (kind === 'streetlight' || kind === 'trafficLight' || kind === 'signLight') {
      material.emissive.setHex(0xffac48);
      material.emissiveIntensity = 0;
    }
    const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
    mesh.name = kind;
    layers.set(kind, mesh);
    if (kind === 'crossers' || kind.startsWith('walker') || kind === 'traffic' || kind === 'trafficLight') mesh.frustumCulled = false;
    parts.forEach(([matrix, color], i) => { mesh.setMatrixAt(i, matrix); mesh.setColorAt(i, color); });
    mesh.receiveShadow = true;
    mesh.castShadow = layer?.castShadow ?? true;
    group.add(mesh);
  }

  const birds = mountain || dry ? null : makeFlock(town);
  if (birds) group.add(birds.flock);
  // Open along the main sightline of each landscape.
  let startYaw = castle ? castle.yaw : bearing;
  if (peak && !simien) startYaw = 0.13+0.02*model.form;
  else if (kakadu) startYaw = 0.11;
  else if (darkView) startYaw = -0.16;
  else if (galle) startYaw = -0.44;
  else if (mine) startYaw = 0.04;
  else if (morro) startYaw = 0.55;
  else if (quebec) startYaw = -0.32;
  else if (modelId === 'mosque_minaret' && model.form === 8) startYaw = -0.38;
  else if (brunei) startYaw = 0.49;
  else if (shaki) startYaw = -0.076;
  else if (modern) startYaw = country.iso2 === 'IL' ? 0.052 : country.iso2 === 'QA' ? -0.19 : country.iso2 === 'ER' ? -0.45 : 0.37;
  else if (soroca) startYaw = 0.62;
  else if (bratislava) startYaw = -0.33;
  else if (yerevan) startYaw = -0.25;
  else if (nisa) startYaw = 0.21;
  else if (wetland && model.form === 6) startYaw = 0.67;
  else if (sary) startYaw = -0.15;
  else if (simien) startYaw = 0.34;
  else if (agra) startYaw = 0.095;
  else if (highveld || pula) startYaw = 0.18;
  else if (modelId === 'geiranger') startYaw = 0.43;
  else if (mekong) startYaw = 0.36;
  else if (isfahan) startYaw = 0.45;
  else if (falls && model.form === 6) startYaw = 0.14;
  if (site) startYaw=site.bearing;
  if (modelId==='volcano_peak' || dunes || bock) startYaw=.11;
  if (/nyungwe/i.test(landmark.name)) startYaw=.11;
  if (/lekki/i.test(landmark.name)) startYaw=-.18;
  if (/mont blanc/i.test(landmark.name)) startYaw=.07;
  if (bandiagara || saltPan || /icehotel|rotorua/i.test(landmark.name)) startYaw=.08;
  if (mapped === 'bissau') startYaw=.72;
  if (tidal) startYaw=tidal.yaw;
  if (mapped === 'tunis') startYaw=-.44;
  if (mapped === 'shibuya') startYaw=.28;
  if (modelId==='budapest_parliament') startYaw=-.37;
  if (modelId==='korean_palace') startYaw=-.43;
  if (modelId==='amman') startYaw=-.56;
  if (/prado museum/i.test(landmark.name)) startYaw=-.45;
  if (mapped === 'kuwait_towers') startYaw=2.68;
  if (mapped === 'petronas_towers') startYaw=.10;
  if (mapped === 'bayterek') startYaw=.15;
  if (modelId === 'erbil_tell') startYaw=.27;
  if (modelId === 'plovdiv_theatre') startYaw=.18;
  if (mapped==='brandenburg_gate') startYaw=.15;
  if (mineral) startYaw=mineral.yaw;
  if (mountainTown) startYaw=bran?.36:.2;
  if (mapped==='amsterdam_canals') startYaw=-.42;
  if (mapped==='bruges') startYaw=-.34;
  if (mapped==='minsk') startYaw=.41;
  if (mapped==='taipei_101') startYaw=-.24;
  if (mapped==='brazzaville') startYaw=-.51;
  if (mapped==='pristina') startYaw=.36;
  if (riga) startYaw=-.32;
  if (mapped==='sighisoara') startYaw=-.36;
  if (mapped==='thimphu') startYaw=.33;
  if (monaco) startYaw=.17;
  if (singapore) startYaw=-.33;
  if (palace) startYaw=modelId==='wat_arun' ? .34 : -.28;
  if (mapped==='san_marino') startYaw=-.21;
  if (royal) startYaw=modelId==='phnom_penh_palace' ? .19 : -.024;
  if (winter) startYaw=.23;
  if (beirut) startYaw=-.41;
  if (mapped==='rauma_town') startYaw=.195;
  if (mapped==='nicosia_walls') startYaw=.24;
  const crater = volcano && /liamuiga|la soufri|virunga/i.test(landmark.name);
  if (island) startYaw = island.yaw;
  if (volcanicId==='pitons') startYaw=.084;
  if (groveSite?.garden) startYaw=-.16;
  if (volcanicId==='virunga') startYaw=-.23;
  const startTilt = groveSite?.garden ? 6 : volcanicId==='virunga' ? 4 : desert ? desert.tilt : island ? island.tilt : crater ? 19 : castle ? castle.tilt : mapped==='rauma_town' ? 6 : mapped==='nicosia_walls' ? 29 : winter ? 4 : beirut ? 9 : royal ? (modelId==='phnom_penh_palace' ? 11 : 5) : palace ? 14 : monaco ? 12 : modelId==='doha_museum' ? 2 : mountainTown ? (bran?9:5) : townWater.has(mapped) ? 10 : tidal ? tidal.tilt : mapped==='shibuya' ? 8 : mineral ? mineral.tilt : mapped==='brandenburg_gate' ? 7 : modelId === 'volcano_peak' ? 12 : dunes ? 9 : modelId === 'erbil_tell' ? 15 : modelId === 'plovdiv_theatre' ? 21 : site ? site.tilt : skellig ? -4 : darkView ? 6 : mine ? -10 : morro ? 14 : quebec ? 11 : modern ? 9 : shaki ? -5 : nisa ? 10 : soroca ? 13 : bratislava || yerevan ? 11 : highveld ? 10 : isfahan ? 18 : pula ? 5 : wildlife ? 8 : mekong ? 9 : modelId === 'pagoda_temple' ? 0 : tilt;
  const description = setting ? setting.description : castle ? castle.description :
    mapped==='nicosia_walls' ? 'Eleven pointed bastions surround a dense patchwork of tiled roofs, minarets and the arcades of Büyük Han.' :
    mapped==='rauma_town' ? 'Narrow cobbled lanes run between painted timber shops and open onto a market square beneath the clock tower.' :
    modelId==='odesa_opera' ? 'The broad stairway descends from a tree-lined boulevard to the passenger terminal and the Black Sea.' :
    modelId==='belgrade_fort' ? 'The Sava joins the Danube below the limestone bluff. Across the water, the towers of New Belgrade rise behind the quays.' :
    mapped==='pristina' ? 'The library’s domes and metal lattice face the cathedral across a tree-lined campus.' :
    modern && country.iso2 === 'IL' ? 'White Bauhaus facades beside the stone port and fishing boats of Jaffa.' :
    modern && country.iso2 === 'EG' ? 'The tilted sun disc of the library overlooks Alexandria’s Eastern Harbour and Fort Qaitbay.' :
    agra ? 'The mosque and guest hall flank the white mausoleum. The reflecting pool runs between lines of cypress. Agra Fort stands upstream along the same riverbank.' :
    brunei ? 'A ceremonial barge on the lagoon, with Kampong Ayer’s stilt houses along the river.' :
    bukhara ? 'Kalyan Minaret, Lyabi-Hauz pool and the Ark citadel beyond the bazaar.' :
    shaki ? 'Lattice windows and painted panels beneath a wide roof in the palace garden.' :
    bratislava ? 'Four white towers above the Danube, with the cable-stayed bridge beyond.' :
    soroca ? 'Circular limestone fortress beside a bend of the Dniester.' :
    nisa ? 'Earthen ramparts below the Kopet Dag mountains with the marble skyline of Ashgabat beyond.' :
    simien ? 'Green Afroalpine escarpments, steep ravines and low highland vegetation.' : null;
  return { group, caps, biome, clearAir: !!desert || modelId === 'statue_liberty', castle:castle?.id, mapped, clearance:skyline?.finish(kinds), enclose:skyline?.enclose, habitat:habitat.name, description, wildlife, banks, mekong, channel: !!channel, groundLevel: disc && !canyon ? level : null, vaduz, setting, bearing: setting?.yaw ?? startYaw, tilt: setting?.tilt ?? startTilt,
    seafront, district: setting?.district ?? (town ? style : null),
    surface, terrainHeight: height,
    heightAt: (x, z) => max(height(x, z), setting?.heightAt?.(x,z) ?? -Infinity, sea ? (canyon ? 0.0136 : seaLevel) : 0),
    update(seconds, night, eye) {
      if (birds) {
        birds.flock.visible = !night;
        if (!night) birds.fly(seconds, eye);
      }
      if (spray) spray(seconds);
      if(modelId==='bangui_quay' && surface)surface.lake.material.color.set(night?0x18324a:habitat.water);
      time.value = seconds;
      windows.value = Number(night);
      if (lamps) lamps.visible = night;
      traffic?.(seconds, layers);
      walkers?.(seconds, layers);
      balkanMotion?.(seconds, layers);
      crossers?.(seconds, layers);
      for (const name of ['streetlight', 'trafficLight','signLight']) {
        const mesh = layers.get(name);
        if (mesh) mesh.material.emissiveIntensity = night ? 2.15 : 0.055;
      }
    }
  };
}

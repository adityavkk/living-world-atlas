import { agraPlan } from './agra-plan.js';
import { harbourFrame, harbourOf, paris } from './harbour-flight.js';
import { positionEye } from './landmark-camera-clearance.js';
import { alternateView, scenicView, fitViewpoint, riverFraming } from './landmark-viewpoints.js';
import { WaterMirror } from './landmark-reflections.js';
import * as THREE from 'three';
import { latLonToVec3 } from './globe-engine.js';
import { createLandmarkModel } from './landmark-models.js';
import { batchTurntableSteps } from './models/batching.js';
import { LandscapeQuality } from './landmark-quality.js';
import { approachLayer, noiseVolume } from './landmark-approach.js';
import { semonkongWidth, zambeziScale } from './landmark-waterways.js';
import { atmosphere } from './landmark-habitats.js';
import { flightProfile } from './flight-profile.js';
import { LandmarkFlight, arrivalDistance, departureDistance } from './landmark-flight.js';
import { landscapeSteps } from './landmark-landscape.js';

const { clamp, smoothstep, lerp, degToRad } = THREE.MathUtils;
const FOV = 46;
const HALF_HEIGHT = Math.tan(degToRad(FOV / 2));
const NIGHT_HAZE = new THREE.Color(0x23365a);

// Rotate the geographic surface under a local camera. East is +X, the local
// vertical is +Y, and north is -Z, including at the antimeridian.
function localFrame(lat, lon) {
  const up = latLonToVec3(lat, lon, 1);
  const east = latLonToVec3(0, lon + 90, 1);
  const south = new THREE.Vector3().crossVectors(east, up);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(east, up, south)).invert();
}

function release(group) {
  group.traverse(obj => {
    if (obj.isInstancedMesh) obj.dispose();
    if (obj.geometry && !obj.geometry.userData.sharedAsset) obj.geometry.dispose();
    if (obj.material && !obj.material.userData.sharedAsset) obj.material.dispose();
    if (obj.shadow) obj.shadow.dispose();
  });
  group.clear();
}

function skyDome(uniforms, airborne=false) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(130, 40, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms,
    transparent: airborne,
    defines: airborne ? { LOCAL_HORIZON: 1 } : {},
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform float night, space, seconds, dive, cloudBase, altitude;
      uniform vec3 daySky, dayHorizon;
      uniform highp sampler3D grain;
      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
        q+=dot(q,q.yzx+19.19);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main(){
        vec3 n=normalize(ray);
        float h=max(0.,n.y);
        float alpha=1.;
        #ifdef LOCAL_HORIZON
          // At altitude the apparent horizon drops below the horizontal.
          // The terrain depth buffer masks this veil behind hills and towers.
          h=max(0.,n.y+.42*cameraPosition.y);
          alpha=smoothstep(.0,.125,h)*smoothstep(.48,1.15,altitude)*(1.-smoothstep(1.7,1.96,altitude));
          if(alpha<.002) discard;
        #endif
        vec3 horizon=mix(dayHorizon,vec3(.137,.212,.353),night);
        vec3 zenith=mix(daySky,vec3(.014,.028,.094),night);
        vec3 col=mix(horizon,zenith,1.-exp(-h*5.7));
        vec2 p=n.xz*1.94/(h+.087)+vec2(seconds*.012,0.);
        float clouds=.48*noise(p)+.24*noise(2.7*p)+.15*noise(5.6*p)+.09*noise(11.3*p)+.04*noise(29.*p);
        // The same wind and noise as the descent layer, stretched along
        // the horizon to leave a few thin, moonlit strands above the water.
        if(night>0.) {
          vec3 skySample=vec3(p*vec2(.024,.053)+vec2(.0019,-.0011)*seconds,.355);
          float vapour=.56*texture(grain,skySample).r+.25*texture(grain,skySample*2.19).r
            +.13*texture(grain,skySample*4.43).r+.06*texture(grain,skySample*9.73).r;
          clouds=mix(clouds,.8*vapour+.12,night*.82);
        }
        float haze=(1.-smoothstep(.0,.28,h))*(1.-night);
        col=mix(col,vec3(1.,.945,.86),.45*haze);
        col=mix(col,mix(vec3(1.,.985,.94),vec3(.19,.265,.405),night),
          smoothstep(cloudBase,cloudBase+.23,clouds)*smoothstep(.002,.122,h)*.9);
        float sun=max(0.,dot(n,normalize(vec3(-.54,.31,-.86))));
        #ifdef LOCAL_HORIZON
          vec3 skyline=normalize(vec3(n.x,h,n.z));
          sun=max(0.,dot(skyline,normalize(vec3(-.52,.205,-.85))));
          float wisps=noise(p*vec2(.76,2.5)+clouds);
          col=mix(col,vec3(.99,.9,.77),.24*smoothstep(.36,.81,wisps)*smoothstep(.02,.18,h)*(1.-night));
        #endif
        col+=vec3(1.,.87,.63)*(.36*pow(sun,22.)+(.18*pow(sun,740.)+.63*smoothstep(.99989,.99997,sun)))*(1.-night);
        // The sun bloom extends below the geometric horizon. Fade it
        // above the waterline so the lower sky matches the fogged ground.
        col=mix(horizon,col,smoothstep(0.,.046,h));
        col=mix(col,vec3(.012,.028,.068)+.025*noise(n.xy*5.),space);
        vec2 st=vec2(atan(n.x,n.z),asin(n.y))*151.;
        float star=hash(floor(st));
        col+=smoothstep(.992,1.,star)*(1.-smoothstep(.016,.19,length(fract(st)-.5)))
          *max(space,night*smoothstep(.025,.19,h));
        vec3 ocean=mix(vec3(.035,.35,.435),vec3(.45,.91,.93),smoothstep(.0,.75,h));
        col=mix(col,ocean*(1.-.78*night),dive*(1.-space));
        gl_FragColor=vec4(col,alpha);
      }`
  }));
  if(airborne) sky.scale.setScalar(2.24/130);
  sky.renderOrder = airborne ? 9 : -10;
  return sky;
}

export class LandmarkWorld {
  constructor(globe, sites, night) {
    this.sites = sites;
    this.night = night;
    this.scene = new THREE.Scene();
    this.mirror = new WaterMirror();
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.002, 175);
    this.scene.fog = new THREE.Fog(0xc2e2ec, 0.4, 2.1);
    this.route = new LandmarkFlight(globe.getWorldRefs());
    this.uniforms = {
      agraStreets: { value: null }, floodplain: { value: 0 }, valleyScale: { value: 1 },
      limestoneBay: { value: 0 }, harbourRadius: { value: 0 }, porto: { value: 0 }, paris: { value: 0 },
      atlas: { value: this.route.buffer.texture }, surface: this.route.surface,
      daySky: { value: new THREE.Color() }, dayHorizon: { value: new THREE.Color() }, cloudBase: { value: 0.53 },
      night: { value: Number(night) }, space: { value: 0 }, seconds: { value: 0 },
      dive: { value: 0 }, grain: { value: noiseVolume() }, cloudSteps: { value: 10 },
      approach: { value: 0 }, altitude: { value: 0 },
      coverage: { value: 0 }
    };
    this.frame = new THREE.Quaternion();
    this.quality = new LandscapeQuality(navigator, matchMedia('(pointer: coarse)').matches, devicePixelRatio);
    this.approach = approachLayer(this.uniforms);
    this.scene.add(this.approach);
    this.cache = new Map();
    this.impulse = new THREE.Vector2();
    this.bounce = 0;
    this.zoomNotice = '';
    this.sky = skyDome(this.uniforms);
    this.horizon = skyDome(this.uniforms, true);
    this.scene.add(this.horizon);
    this.sun = new THREE.DirectionalLight(0xffebc9, 2.4);
    this.sun.position.set(-0.62, 1, 0.52);
    this.sun.castShadow = true;
    const shadow = this.sun.shadow;
    const size = this.quality.shadowSize || 512;
    shadow.mapSize.set(size, size);
    Object.assign(shadow.camera, { left: -0.45, right: 0.45, bottom: -0.45, top: 0.58, near: 0.16, far: 2.8 });
    shadow.camera.updateProjectionMatrix();
    shadow.normalBias = 0.00052;
    shadow.bias = -0.00016;
    this.hemi = new THREE.HemisphereLight(0xfffaff, 0xf1d4b6, 1.58);
    this.rim = new THREE.DirectionalLight(0xffefce, 1);
    this.rim.position.set(0.6, 0.52, -0.8);
    this.site = new THREE.Group();
    this.uplight = new THREE.PointLight(0xffbd71, 0, 0.52, 2);
    this.uplight.position.set(0.072, 0.038, 0.18);
    this.scene.add(this.sun, this.rim, this.hemi, this.uplight, this.site, this.sky);
    this.target = new THREE.Vector3();
    this.focus = new THREE.Vector3();
    this.ray = new THREE.Raycaster();
    this.rotation = new THREE.Quaternion();
    this.spin = false;
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.width = this.height = 1;
    this.flight = false;
  }

  resize(width, height) {
    // Preserve zoom relative to the active sight when rotating a phone.
    const pose = aspect => fitViewpoint(this.sight, aspect, this.land, this.model.modelId);
    const before = this.sight && pose(this.camera.aspect);
    this.width = width;
    this.height = height;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.far = 1.74;
    if (this.model) {
      const ratio = this.zoom / (before?.distance ?? this.home);
      this.fit();
      const after = this.sight && pose(this.camera.aspect);
      if (!this.departure) {
        this.zoom = clamp((after?.distance ?? this.home) * ratio, this.minZoom, this.far);
        if (after) {
          const change = after.yaw - before.yaw;
          if (this.framing) this.framing.yaw += change;
          else this.yaw += change;
        }
      }
    }
  }

  fit() {
    const { radius, topY } = this.model;
    this.home = Math.min(1.52, Math.max((topY + radius * 0.42) / 0.56, radius * 3.24 / this.camera.aspect, 0.39));
    if (this.model.modelId==='wat_arun'||this.model.modelId==='hagia_sophia') {
      this.home=Math.min(1.52,Math.max(.63,this.home*1.15));
    }
    if (this.land.castle) {
      const distance = { gauja: .764, rova: .51, ghent: .548, nogat: .744, sound: .685, novi: .72, guaita: .589, cesta: .574 };
      this.home = Math.max(this.home, distance[this.land.castle] ?? .613);
    }
    if (this.land.mapped==='san_marino') this.home=Math.max(this.home,.626);
    if (this.model.modelId==='winter_palace') this.home = Math.max(this.home,.562);
    if (this.model.modelId==='phnom_penh_palace') this.home = Math.max(this.home,.498);
    if (this.model.modelId==='qaboos_mosque') this.home = Math.min(1.52,Math.max(this.home,.689,.88/this.camera.aspect));
    if (this.land.mapped==='monte_carlo') this.home=Math.max(this.home,.52);
    if (this.model.variant==='inland_sea') this.home = Math.max(this.home,.58);
    if (this.model.modelId === 'giza_pyramids') this.home = Math.max(this.home, 0.425);
    if (this.model.modelId === 'ancient_ruins' && this.model.form === 6) this.home = Math.max(this.home, 0.484);
    if (this.land.wildlife) this.home = Math.min(1.52, Math.max(this.home, 0.52, 0.53 / this.camera.aspect));
    if (this.model.modelId === 'colosseum') this.home = Math.max(this.home, 0.531);
    // Low relief subjects use a nominal picking height. Centre the camera
    // on their actual silhouette to keep the foreground clear of the dock.
    this.focusHeight = this.model.modelId === 'giza_pyramids' ? 0.021 : topY * 0.44;
    if (this.model.modelId === 'eiffel_tower') {
      this.home = Math.max(0.684,0.471/this.camera.aspect);
      this.focusHeight = 0.159;
    }
    if (this.model.modelId === 'victoria_iguazu_falls') {
      this.home = Math.min(1.52, Math.max(0.59, 0.84 / this.camera.aspect));
      this.focusHeight = 0.062;
    }
    this.focusX = 0;
    this.homeYaw = this.land.bearing;
    if (this.model.modelId === 'belgrade_fort') {
      const framing = riverFraming(this.camera.aspect);
      this.focusX = framing.x;
      this.homeYaw += framing.bearingOffset;
      this.home = Math.max(framing.distance, Math.min(1.52, this.home * 1.065));
    }
    if (this.land.castle==='novi') this.focusHeight=.058;
    this.focusZ = ['nogat','novi'].includes(this.land.castle) ? .074 : 0;
    if (this.land.mapped==='tartu_university') {
      this.home=Math.max(this.home,.589);
      this.focusHeight=.076;
      this.focusZ=-.026;
    }
    if (this.model.modelId==='odesa_opera') {
      this.home=Math.max(this.home,.609);
      this.focusZ=.055;
      this.focusHeight=.042;
    }
    if (this.land.mapped==='nicosia_walls') {
      this.home=Math.max(.403,this.home*.85);
      this.focusZ=.012;
      this.focusHeight=.025;
    }
    if (this.model.modelId==='juba_nile') {
      this.home = Math.max(this.home, .53);
      this.focusHeight = .073;
    }
    if (this.model.modelId==='dili_statue') {
      this.home = Math.max(this.home, .51);
      this.focusHeight = .126;
    }
    if (this.model.modelId === 'mosque_minaret' && this.model.form === 11) {
      this.home = Math.max(this.home, this.height < 460 && this.width > this.height ? .65 : .59);
      this.focusZ = 0.051;
    }
    if (this.model.modelId === 'mosque_minaret' && this.model.form === 6) {
      this.focusZ = 0.17;
      this.home = Math.max(this.home, 0.75);
      this.focusHeight = 0.034;
    }
    if (this.model.modelId === 'taj_mahal') {
      this.home = Math.max(this.home, 0.68);
      this.focusHeight = 0.048;
      this.focusZ = 0.086;
    }
    if (this.model.modelId === 'waterfall_canyon' && this.model.form === 8) {
      this.home = Math.max(this.home, 0.59);
      this.focusHeight = 0.126;
    }
    if (this.land.habitat === 'atlantic') this.home = Math.max(this.home,0.51);
    if (this.land.channel && this.land.wildlife) {
      this.focusZ = 0.067;
      this.focusHeight = 0.019;
    }
    if (this.land.district === 'tuff') {
      this.focusZ = 0.06;
      this.home = Math.max(this.home,0.62);
    }
    if (this.model.modelId === 'modern_skyline' && this.land.seafront) {
      this.home = Math.max(this.home,0.46);
      this.focusZ = -0.027;
    }
    if (this.land.district && this.land.mapped!=='nicosia_walls' && this.model.modelId!=='eiffel_tower') this.home = Math.max(this.home,0.462);
    if (this.model.modelId==='brandenburg_gate') {
      this.home = Math.max(this.home,.665);
      this.focusHeight=.081;
      this.focusZ=-.052;
    }
    if (this.model.modelId === 'porto_bridge' || this.model.modelId === 'ljubljana_bridge') {
      // Look along the bridge at the opposite bank, keeping the lower
      // deck and the houses above the abutments in view.
      this.focusHeight = this.model.modelId === 'porto_bridge' ? .072 : .054;
      this.home = Math.max(.516, this.home);
    }
    if (this.land.vaduz) {
      this.home = Math.max(this.home,.536);
      this.focusHeight = .102;
    }
    if (this.land.mekong) this.home = Math.max(this.home, 0.59);
    const setting = this.land.setting;
    if (setting) {
      this.home = Math.max(this.home * (setting.monumentScale ?? 1), setting.home ?? 0);
      this.focusX = setting.focusX ?? this.focusX;
      this.focusHeight = setting.focusY ?? this.focusHeight;
      this.focusZ = setting.focusZ ?? this.focusZ;
    }
    this.minZoom = Math.max(0.046, radius * 0.45);
  }

  buildSite(index) {
    const parts = this.preparing?.index === index ? this.preparing.parts : this.siteSteps(index);
    this.preparing = null;
    let step;
    do { step = parts.next(); } while (!step.done);
    return step.value;
  }

  *siteSteps(index) {
    const { country, landmark } = this.sites[index];
    const model = createLandmarkModel(landmark, country, { detail: 'diorama' });
    yield;
    if (model.modelId==='taj_mahal') this.uniforms.agraStreets.value ??= agraPlan();
    const land = yield* landscapeSteps(landmark, country, model, this.quality.level, this.uniforms);
    yield;
    for (const cap of land.caps) model.group.remove(cap);
    land.caps.length = 0;
    const monument = yield* batchTurntableSteps(model.group);
    if (model.modelId === 'eiffel_tower') for (const beam of monument.children) {
      if (beam.material.name !== 'ironBronze') continue;
      const finish = beam.material = beam.material.clone();
      finish.userData.sharedAsset = false;
      finish.emissive.setHex(0xff831e);
      finish.userData.dayEmissive = 0.024;
      finish.userData.nightEmissive = 0.42;
      model.nightMaterials.push(finish);
    }
    if (land.mapped==='pristina') {
      monument.scale.setScalar(.73);
      monument.position.y=.27*land.terrainHeight(0,0);
    }
    if (model.modelId === 'victoria_iguazu_falls') monument.scale.copy(zambeziScale);
    if (model.modelId === 'mosque_minaret' && model.form === 6) {
      monument.scale.setScalar(2);
      monument.position.z = 0.185;
    }
    if (model.modelId === 'waterfall_canyon' && model.form === 8) monument.scale.x = semonkongWidth;
    if (land.setting?.monumentScale) {
      monument.scale.setScalar(land.setting.monumentScale);
      monument.rotation.y = land.setting.yaw ?? 0;
    }
    if (land.district || land.castle) land.enclose(monument);
    return { model, land, root: new THREE.Group().add(land.group, monument) };
  }

  // Keep at most the active sculpture and its two pager neighbors in memory.
  // Prepare one per idle period, outside the flight and input handlers.
  warmNeighbors() {
    const { country, i } = this.sites[this.index];
    const n = country.landmarks.length;
    const wanted = [-1, 1].map(step => this.index - i + (i + n + step) % n);
    for (const [index, entry] of this.cache) {
      if (wanted.includes(index)) continue;
      release(entry.root);
      this.cache.delete(index);
    }
    if (!window.requestIdleCallback) return;
    const prepare = () => {
      const index = wanted.pop();
      if (index !== this.index && !this.cache.has(index)) this.cache.set(index, this.buildSite(index));
      if (wanted.length) this.idle = requestIdleCallback(prepare);
    };
    this.idle = requestIdleCallback(prepare);
  }

  flyTo(arrive) {
    this.stopFlight();
    this.spin = false;
    this.impulse.set(0, 0);
    if (this.reduced || this.orbital) return arrive();
    // Rise out of the current setting before replacing the terrain. Dragging
    // or zooming during departure keeps the traveler at the original site.
    this.departure = { arrive, elapsed: 0, start: this.distance };
    this.zoom = 5;
    this.flight = true;
    this.needsNeighbors = false;
    if (this.idle) cancelIdleCallback(this.idle);
  }

  select(index, initial = false) {
    if (this.idle) cancelIdleCallback(this.idle);
    const { landmark } = this.sites[index];
    if (this.model && this.index !== index) {
      this.site.remove(this.active.root);
      this.cache.set(this.index, this.active);
    }
    if (!this.model || this.index !== index) {
      this.active = this.cache.get(index) || this.buildSite(index);
      this.cache.delete(index);
      this.model = this.active.model;
      this.land = this.active.land;
      this.site.add(this.active.root);
    }
    this.index = index;
    this.needsNeighbors = true;
    this.uniforms.limestoneBay.value = Number(this.model.modelId === 'ha_long_bay');
    this.port = harbourOf(this.model.modelId);
    this.uniforms.harbourRadius.value = this.port?.radius ?? 0;
    this.uniforms.paris.value = Number(this.port === paris);
    this.uniforms.porto.value = Number(this.model.modelId === 'porto_bridge');
    this.uniforms.floodplain.value = Number(this.model.modelId === 'taj_mahal');
    if (this.route.imagery) this.route.imagery.destination = this.model.modelId;
    this.route.imagery?.focus(landmark.lat, landmark.lon, true);
    const centre = this.port ?? landmark;
    this.rotation.copy(harbourFrame(localFrame(centre.lat, centre.lon), this.port));
    this.fit();
    this.viewpoint = scenicView(landmark.name) ?? alternateView(this.model, this.land, this.focusHeight, this.focusZ);
    this.reset();
    this.flight = !this.reduced;
    if (initial || this.reduced) {
      this.frame.copy(this.rotation);
      this.focus.copy(this.target);
      this.distance = this.reduced ? this.home : 3.48;
      this.launch = !this.reduced ? 1 : 0;
    } else {
      const arc = this.frame.angleTo(this.rotation);
      this.cruise = Math.min(26, 3.3 + arc * 9);
    }
    this.setLight(this.night);
  }

  setLight(night) {
    this.night = night;
    this.uniforms.night.value = Number(night);
    this.profile = flightProfile(this.port, this.uniforms.floodplain.value, night, this.uniforms.limestoneBay.value);
    const style=this.land.district;
    const [horizon,sky,cloudBase] = this.land.underwater || !style ? atmosphere(this.land.habitat)
      : style==='mansard' ? [0xb7c9d4,0x3377ac,.5]
      : /nordic|alpine|danube/.test(style) ? [0xcedce0,0x3877a9,.43]
      : /medina|persia|stone|yemeni/.test(style) ? [0xf4dabc,0x3685bf,.61]
      : this.land.seafront || this.land.surface ? [0xcfe4e6,0x1b71be,.51]
      : [0xe7d8c5,0x3778b6,.49];
    this.scene.fog.color.setHex(horizon);
    this.uniforms.dayHorizon.value.copy(this.scene.fog.color).convertLinearToSRGB();
    this.uniforms.daySky.value.setHex(sky).convertLinearToSRGB();
    this.uniforms.cloudBase.value = cloudBase;
    if (night) this.scene.fog.color.copy(NIGHT_HAZE);
    this.sun.color.set(night ? 0x9fbfff : this.land.district ? 0xffdda7 : 0xffebc9);
    const urban = !!this.land.district;
    this.sun.position.set(urban ? -0.92 : -0.62, urban ? 0.62 : 1, urban ? 0.33 : 0.52);
    this.sun.intensity = urban ? (night ? 0.94 : 3.45) : (night ? 1.55 : 2.52);
    this.hemi.color.set(night ? 0x9cb2e5 : urban ? 0xb5d8ff : 0xf4faff);
    this.hemi.groundColor.set(night ? 0x544c78 : urban ? 0xc4aea1 : 0xe3c292);
    this.hemi.intensity = urban ? (night ? 0.84 : 1.10) : (night ? 1.14 : 1.53);
    this.rim.intensity = urban ? (night ? 0.39 : 0.84) : 1;
    this.rim.color.set(night ? 0x789cff : 0xffebbf);
    if (night && this.model.modelId==='ha_long_bay') {
      // Cool backlight picks out the broken silhouette of the limestone.
      this.rim.color.set(0xb8ecff);
      this.rim.intensity=3.55;
      this.sun.color.set(0xb8d9f9);
      this.sun.intensity=1.86;
      this.hemi.intensity=.88;
    }
    this.uniforms.dive.value = Number(!!this.land.underwater);
    if (this.land.underwater) {
      this.scene.fog.color.set(night ? 0x052337 : 0x09596f);
      this.sun.color.set(night ? 0x75b9ee : 0xc8fff8);
      this.hemi.groundColor.set(night ? 0x11518c : 0x469da4);
      this.rim.color.set(0x8ceefd);
    }
    const tower = this.model.modelId === 'eiffel_tower';
    const gate = this.model.modelId === 'brandenburg_gate';
    const nisa = style === 'kopet_dag';
    this.uplight.position.set(tower ? 0.024 : 0.072, tower ? 0.141 : 0.038, 0.18);
    this.uplight.intensity = night && (tower || this.model.nightMaterials.length) ? (tower ? 0.216 : 0.046) : 0;
    if (night && ['burj_khalifa','petronas_towers','bayterek'].includes(this.model.modelId)) {
      this.uplight.position.set(-.048,.112,.18);
      this.uplight.intensity=.115;
    }
    if (night && this.model.modelId==='porto_bridge') {
      this.hemi.intensity=1.28;
      this.rim.intensity=.91;
    }
    if (night && this.model.modelId==='statue_liberty') {
      this.uplight.position.set(-.108,.123,.099);
      this.uplight.intensity=.093;
      this.hemi.intensity=1.14;
      this.rim.intensity=.82;
    }
    if (night && this.land.mapped==='bissau') {
      this.hemi.intensity=1.42;
      this.uplight.position.set(.021,.145,.102);
      this.uplight.intensity=.111;
    }
    if (night && this.model.modelId==='bangui_quay') {
      this.hemi.intensity=1.25;
      this.uplight.intensity=.054;
      this.uplight.position.set(-.012,.098,.161);
    }
    if (night && this.model.modelId==='phnom_penh_palace') {
      this.uplight.position.set(-.036,.164,.17);
      this.uplight.intensity=.147;
    }
    if (night && this.model.modelId==='dili_statue') {
      this.uplight.position.set(.079,.155,.076);
      this.uplight.intensity=.068;
    }
    if (night && this.land.mapped==='kuwait_towers') {
      this.uplight.position.set(-.048,.112,-.21);
      this.uplight.intensity=.14;
    }
    if (night && this.land.mapped==='shibuya') {
      this.uplight.position.set(-.02,.07,.166);
      this.uplight.intensity=.086;
    }
    if (night && (gate || nisa)) {
      this.uplight.position.set(0,gate?.066:.135,.171);
      this.uplight.intensity=gate?.142:.031;
      this.rim.intensity=.72;
    }
    for (const mat of this.model.nightMaterials) {
      mat.emissiveIntensity = night ? mat.userData.nightEmissive : mat.userData.dayEmissive;
    }
  }

  frameSight(view) {
    const pose = fitViewpoint(view, this.camera.aspect, this.land, this.model.modelId);
    this.sight = view;
    this.beforeScenic = null;
    this.spin = false;
    this.impulse.set(0, 0);
    this.target.set(pose.x, pose.y, pose.z);
    this.framing = pose;
    this.zoom = pose.distance;
    if (!this.flight && !this.reduced) this.beginCityMove();
    if (this.reduced) {
      this.focus.copy(this.target);
      this.distance = this.zoom;
    }
  }

  beginCityMove() {
    const span = this.focus.distanceTo(this.target);
    this.framing.move = { time: 0, duration: .58 + Math.min(.45,span*.41), startLift: this.cityLift || 0, lift: Math.min(.35,span*.34) };
  }

  goToViewpoint() {
    if (!this.viewpoint || this.orbital || this.flight) return;
    // A second press restores the visitor's own framing, including any pan.
    // Store the zoom relative to home so rotating the screen still fits.
    const previous = this.beforeScenic;
    const pose = previous || fitViewpoint(this.viewpoint, this.camera.aspect, this.land, this.model.modelId);
    this.beforeScenic = previous ? null : {
      yaw: this.yaw, pitch: this.pitch, zoomRatio: this.zoom / this.home,
      x: this.target.x, y: this.target.y, z: this.target.z
    };
    this.spin = false;
    this.impulse.set(0, 0);
    this.zoomNotice = '';
    this.target.set(pose.x, pose.y, pose.z);
    this.zoom = previous ? clamp(pose.zoomRatio * this.home, this.minZoom, 1.54)
      : pose.distance;
    this.framing = pose;
  }

  reset(animate = false) {
    const fromSight = this.sight;
    this.sight = null;
    this.beforeScenic = null;
    this.framing = false;
    this.zoomNotice = '';
    this.departure = null;
    this.cruise = 3.3;
    this.impulse.set(0, 0);
    this.spin = false;
    this.flight = false;
    const yaw = this.homeYaw;
    const pitch = { eiffel_tower: 8.5, taj_mahal: 20, colosseum: 28, giza_pyramids: 19, japanese_pagoda: 16 }[this.model.modelId];
    const elevation = degToRad(pitch ?? (this.model.topY < 0.17 ? 19 : 14) + this.land.tilt);
    if (animate && !this.reduced && !this.orbital) this.framing = { yaw, pitch: elevation };
    else { this.yaw = yaw; this.pitch = elevation; }
    this.target.set(this.focusX, this.focusHeight, this.focusZ);
    this.zoom = this.home;
    if (fromSight && this.framing) this.beginCityMove();
  }

  get orbital() { return this.distance >= 2.35; }

  returnToAtlas(done) {
    if (this.returning) return;
    if (this.reduced) return done();
    this.departure = this.framing = this.spin = false;
    this.impulse.set(0, 0);
    this.flight = true;
    this.returning = { elapsed: 0, start: this.distance, from: this.launch, done };
  }

  // Controls remain live during the descent. A drag immediately takes over
  // at the current scale instead of fighting the last programmed destination.
  stopFlight() {
    if (this.framing?.move) {
      this.target.copy(this.focus);
      this.zoom = this.distance;
    }
    this.framing = false;
    if (!this.flight) return;
    this.flight = false;
    this.departure = null;
    this.zoom = this.distance;
  }

  coast(dx, dy, pan) {
    if (!this.reduced) this.impulse.set(dx, dy).clampLength(0, 24);
    this.inertialPan = pan;
  }

  orbit(dx, dy) {
    if (this.returning || this.distance > this.far) return;
    this.stopFlight();
    this.spin = false;
    // A quarter-width drag turns a quarter circle on wide screens.
    // Limit sensitivity in portrait so a fingertip adjustment stays precise.
    this.yaw -= dx * 2 * Math.PI / Math.max(this.width, this.height * .98);
    this.pitch = clamp(this.pitch + dy * 3 / this.height, -0.22, 1.54);
  }

  pan(dx, dy) {
    if (this.returning || this.distance > this.far) return;
    this.stopFlight();
    this.spin = false;
    const scale = 2 * HALF_HEIGHT * this.distance / this.height;
    this.target.addScaledVector(new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0), -dx * scale);
    this.target.addScaledVector(new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1), dy * scale);
    this.boundTarget();
  }

  boundTarget() {
    // Progressively resist the edge of the illustrated area.
    const r = Math.hypot(this.target.x, this.target.z);
    // A view across a river can start well outside the usual pan radius.
    // Leave room to drag around that point without snapping back to town.
    const anchor = this.sight || this.viewpoint;
    const limit = Math.max(.42, Math.hypot(anchor.x, anchor.z) + .08);
    if (r > limit) {
      const ratio = (limit + 0.14 * Math.tanh((r - limit) / 0.14)) / r;
      this.target.x *= ratio;
      this.target.z *= ratio;
    }
    this.target.y = clamp(this.target.y, 0.004, this.model.topY * 1.08);
  }

  notifyLimit(message, direction) {
    this.zoomNotice = message;
    this.noticeTime = 1.8;
    if (!this.reduced) this.bounce = direction * 0.027;
  }

  zoomBy(factor, x = this.width / 2, y = this.height / 2) {
    if (this.returning || this.distance > this.far) return;
    this.spin = false;
    this.stopFlight();
    this.zoomNotice = '';
    const next = clamp(this.zoom * factor, this.minZoom, this.far);
    if (factor > 1 && next === this.far) return this.onLeave?.();
    if (factor < 1 && next === this.minZoom) this.notifyLimit('Closest view', -1);
    if (!this.orbital && factor < 1) {
      this.ray.setFromCamera({ x: x * 2 / this.width - 1, y: 1 - y * 2 / this.height }, this.camera);
      const hit = this.ray.intersectObject(this.model.group, true)[0];
      if (hit) this.target.lerp(hit.point, Math.min(1, (1 - factor) * 1.6));
      else this.pan((this.width / 2 - x) * (1 - factor), (this.height / 2 - y) * (1 - factor));
      this.boundTarget();
    }
    if (factor > 1 && !this.sight) this.target.lerp(new THREE.Vector3(this.focusX, this.focusHeight, this.focusZ), smoothstep(next / this.home, 0.65, 1.4));
    this.zoom = next;
  }

  draw(renderer, dt) {
    if (this.departure && this.orbital) {
      const { arrive } = this.departure;
      this.departure = null;
      arrive();
    }
    if (this.needsNeighbors && !this.flight) {
      this.needsNeighbors = false;
      this.warmNeighbors();
    }
    const u = this.uniforms;
    if (this.impulse.lengthSq() > 0.02) {
      const decay = Math.exp(-dt * 9);
      const step = (1 - decay) * 60 / 9;
      const { x, y } = this.impulse;
      if (this.inertialPan) this.pan(step * x, step * y);
      else this.orbit(step * x, step * y);
      this.impulse.multiplyScalar(decay);
    }
    if (!this.reduced) u.seconds.value += dt;
    let ease = this.reduced ? 1 : 1 - Math.exp(-dt * 9);
    // Keep a short pan inside one district below the globe flight band.
    // Orbit, drag and zoom interrupt it just like the scenic viewpoint.
    const move = this.framing?.move;
    let clearance = (this.cityLift || 0) * (1 - ease);
    if (move) {
      const start = smoothstep(move.time,0,move.duration);
      move.time += dt;
      const end = smoothstep(move.time,0,move.duration);
      ease = end === 1 ? 1 : (end-start)/(1-start);
      clearance = (move.startLift + move.lift * 4 * end) * (1-end);
    }
    this.cityLift = clearance;
    if (this.framing) {
      const { yaw, pitch } = this.framing;
      const arc = yaw - this.yaw;
      const delta = Math.atan2(Math.sin(arc), Math.cos(arc));
      this.pitch = lerp(this.pitch, pitch, ease);
      this.yaw += delta * ease;
      if (move ? ease === 1 : Math.abs(delta) + Math.abs(pitch - this.pitch) < .0002) {
        this.yaw = yaw;
        this.pitch = pitch;
        this.framing = false;
      }
    }
    this.focus.lerp(this.target, ease);
    if (this.returning || this.departure) {
      const trip = this.returning || this.departure;
      trip.elapsed += dt * this.profile.ascentRate(this.distance);
      if (trip.from) {
        // Follow the launch arc in reverse, including a mid-flight return.
        this.launch = Math.min(1, this.launch + dt / .42);
        this.distance = 2.35 + 1.13 * this.launch;
        if (this.launch >= 1) return trip.done();
      } else {
        this.distance = departureDistance(trip.start, trip.elapsed, !!this.returning);
        if (this.returning) {
          this.launch = Math.max(0, (this.distance - 2.35) / 1.13);
          if (this.distance >= 3.48) return trip.done();
        }
      }
    } else if (this.launch > 0) {
      // Ease the surface camera down as the eye swings over the target.
      // Keep some vertical speed at the handoff into the clouds.
      this.launch = Math.max(0, this.launch - dt / .48);
      this.distance = 2.35 + 1.13 * this.launch;
    } else {
      this.frame.slerp(this.rotation, ease);
      const turning = this.frame.angleTo(this.rotation) > 0.009;
      const desired = turning ? Math.max(this.zoom, this.cruise) : this.zoom;
      if (this.flight && !turning && desired < this.distance) {
        this.distance = arrivalDistance(this.distance, desired, dt * this.profile.descentRate(this.distance));
      } else {
        const travel = this.flight ? 1 - Math.exp(-dt * 5.1) : ease;
        this.distance *= (desired / this.distance) ** travel;
      }
      if (!turning && Math.abs(this.zoom - this.distance) < 0.002) {
        this.distance = this.zoom;
        this.flight = false;
      }
    }
    if (this.spin) this.yaw = (this.yaw + dt * 0.16) % (Math.PI * 2);
    if (this.zoomNotice && (this.noticeTime -= dt) <= 0) this.zoomNotice = '';
    this.bounce *= Math.exp(-dt * 9);
    const d = this.distance * (1 + this.bounce);
    const { overhead, pitch, yaw, lift, scale, valley:plain, showDistrict, sky } =
      this.profile.pose(d, this.home, this.pitch, this.yaw, this.flight && !this.departure);
    const camera = this.camera;
    camera.position.copy(this.focus).multiplyScalar(1 - overhead);
    const { x, y, z } = camera.position;
    positionEye(camera.position, camera.position, d, pitch, yaw,
      d < 1.8 ? this.land : null, this.model.modelId, camera.aspect);
    camera.position.y += clearance;
    camera.lookAt(x, y, z);
    camera.updateMatrixWorld();
    this.sky.position.copy(camera.position);
    this.horizon.position.copy(camera.position);
    this.horizon.visible = !this.land.underwater && d>.48 && d<1.96;
    // Leave the sky at the fog colour until cloud cover conceals the
    // horizon. The lower hemisphere meets the distant terrain at this colour.
    u.space.value = smoothstep(d, 1.69, 2.35);
    u.altitude.value = d;
    u.valleyScale.value = scale;
    u.cloudSteps.value = 4 + this.quality.level * 3;
    // The port pass samples the live chart even at night. Above its
    // first offscreen draw the buffer still holds the idle preview.
    u.coverage.value = smoothstep(d, 2.04, sky);
    u.approach.value = smoothstep(d, Math.max(this.home, 1.34), 2.04);
    this.approach.visible = u.approach.value > 0 && u.coverage.value < 1;
    // Upload the district while holding the first globe frame. The first
    // sight of the streets should not pay for geometry and shader setup.
    if (this.opening === 3 && !this.prepared) {
      const old = renderer.getScissor(new THREE.Vector4());
      const enabled = renderer.getScissorTest();
      try {
        renderer.setScissorTest(true);
        renderer.setScissor(0,0,1,1);
        this.site.visible = true;
        this.mirror.draw(renderer, this.scene, camera, this.land.surface, this.quality.level);
        renderer.render(this.scene,camera);
      } finally {
        renderer.setScissor(old);
        renderer.setScissorTest(enabled);
      }
    }
    if (this.route.draw(renderer, camera, this.frame, d, smoothstep(this.launch, 0, 1), this.night)) {
      if (this.approach.visible) {
        const clear = renderer.autoClear;
        try {
          renderer.autoClear = false;
          renderer.render(this.approach,camera);
        } finally {
          renderer.autoClear = clear;
        }
      }
      return;
    }
    // Preserve depth precision between garden paths and their terraces
    // while the camera is many district widths above the river.
    const near = Math.max(.002, .08*(lift-1.1));
    if (camera.near !== near) {
      camera.near = near;
      camera.updateProjectionMatrix();
    }
    if (lift>0) {
      camera.position.setLength(d+lift);
      camera.updateMatrixWorld();
      this.sky.position.copy(camera.position);
      this.horizon.position.copy(camera.position);
      this.horizon.visible = false;
    }
    this.site.visible = u.approach.value < 1 || showDistrict;
    this.land.update(u.seconds.value, this.night, camera.position);
    // At flight height the shaded slopes of Ribeira meet a sunlit
    // orthographic map. Recover diffuse light as the camera rises.
    if (u.paris.value && this.night) {
      // The tower has its own emissive ironwork. Let the pool of light
      // on the lawns recede as the streetlights resolve in the distance.
      const aerial = smoothstep(camera.position.y,.28,1.52);
      this.uplight.intensity = .216 - .199*aerial;
      this.sun.color.set(0x9fbfff).lerp(this.uplight.color, .43*aerial);
    }
    if (this.night && this.model.modelId === 'statue_liberty') {
      // At survey height the lamps below illuminate roofs and the
      // sides of the towers. Return to moonlight down at the water.
      const lamps = smoothstep(camera.position.y, .38, 2.1);
      this.sun.color.set(0x9fbfff).lerp(this.uplight.color, .91*lamps);
      this.hemi.color.set(0x9cb2e5).lerp(this.uplight.color, .73*lamps);
      this.rim.color.set(0x789cff).lerp(this.uplight.color, .58*lamps);
    }
    if (u.porto.value) {
      const overhead=smoothstep(d,.98,1.85);
      this.hemi.intensity=this.night ? 1.28+.53*overhead : 1.10+1.38*overhead;
    }
    // Keep the opposite bank legible on descent. Preserve the fog wall
    // beyond the last city blocks, where the terrain meets the sky.
    const approachClearance = u.limestoneBay.value ? .39*smoothstep(d,1.31,1.89)
      : this.model.modelId==='eiffel_tower' ?
      .396*smoothstep(d,.92,1.46)*(1-.65*smoothstep(d,1.25,1.62)) : 0;
    const riverClearance = u.floodplain.value * .22 * (1-smoothstep(d,1.,1.6)) + .43*plain;
    this.scene.fog.near = riverClearance + lift + Math.min(2.15, Math.max(0.04, d - 0.055 + approachClearance + (this.land.clearAir ? .28 : 0)));
    const visibility = this.land.underwater ? 0.45 : this.model.variant==='fog' ? .59 : this.land.district === 'kopet_dag' || this.land.clearAir ? 2.02 : 1.68;
    this.scene.fog.far = 1.6*riverClearance + lift + Math.min(2.28+1.38*approachClearance, d + visibility);
    this.mirror.draw(renderer, this.scene, camera, this.land.surface,
      this.site.visible && d < 1.34 ? Math.max(this.quality.level, this.land.surface?.calm ? 1 : 0) : 0);
    renderer.render(this.scene, camera);
  }

  adapt(renderer, dt) {
    if (this.flight || this.orbital || !this.quality.sample(dt)) return false;
    const shadow = this.sun.shadow;
    renderer.shadowMap.enabled = this.sun.castShadow = this.quality.level > 0;
    if (shadow.map) {
      shadow.map.dispose();
      shadow.map = null;
    }
    if (this.quality.shadowSize) shadow.mapSize.setScalar(this.quality.shadowSize);
    // Existing instance buffers are retained. Subsequent settings are built
    // at the new density without interrupting the user's current gesture.
    if (this.idle) cancelIdleCallback(this.idle);
    for (const entry of this.cache.values()) release(entry.root);
    this.cache.clear();
    this.needsNeighbors = true;
    return true;
  }

  dispose() {
    if (this.idle) cancelIdleCallback(this.idle);
    this.preparing?.parts.return();
    this.preparing = null;
    for (const entry of this.cache.values()) release(entry.root);
    this.cache.clear();
    this.mirror.dispose();
    this.uniforms.grain.value.dispose();
    this.uniforms.agraStreets.value?.dispose();
    if (this.model && this.route.imagery) this.route.imagery.destination = null;
    this.route.dispose();
    release(this.scene);
  }
}

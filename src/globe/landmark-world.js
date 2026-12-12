import { positionEye } from './landmark-camera-clearance.js';
import { alternateView, scenicView, fitViewpoint, riverFraming } from './landmark-viewpoints.js';
import { WaterMirror } from './landmark-reflections.js';
import * as THREE from 'three';
import { latLonToVec3 } from './globe-engine.js';
import { createLandmarkModel } from './landmark-models.js';
import { batchTurntable } from './models/batching.js';
import { LandscapeQuality } from './landmark-quality.js';
import { approachLayer, noiseVolume } from './landmark-approach.js';
import { semonkongWidth, zambeziScale } from './landmark-waterways.js';
import { atmosphere } from './landmark-habitats.js';
import { coastMask } from './landmark-coast-mask.js';
import { makeLandscape } from './landmark-landscape.js';

const { clamp, smoothstep, lerp, degToRad } = THREE.MathUtils;
const RADIUS = 10;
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
        float haze=(1.-smoothstep(.0,.28,h))*(1.-night);
        col=mix(col,vec3(1.,.945,.86),.45*haze);
        col=mix(col,mix(vec3(1.,.985,.94),vec3(.24,.31,.46),night),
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

function earthView(earthMesh, uniforms, sites, boundaries) {
  // Reuse the live atlas texture uniforms, including its progressive 8K load.
  const { uDayMap, uNightMap, uNormalMap, uSpecMap } = earthMesh.material.uniforms;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(RADIUS, 192, 96), new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uDayMap, uNightMap, uNormalMap, uSpecMap }, transparent: true,
    vertexShader: `
      varying vec2 vUv; varying vec3 vNormal, eye;
      void main() {
        vUv=uv;
        vNormal=normalMatrix*normal;
        vec4 v=modelViewMatrix*vec4(position,1.);
        eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `
      uniform sampler2D uDayMap, uNightMap, uNormalMap, uSpecMap, landMask;
      uniform highp sampler3D grain;
      uniform float altitude;
      uniform float night, planetOpacity, hasMask;
      varying vec2 vUv; varying vec3 vNormal, eye;
      void main(){
        vec3 n=normalize(vNormal);
        float edge=1.-clamp(dot(n,normalize(eye)),0.,1.);
        vec3 day=texture2D(uDayMap,vUv).rgb;
        vec3 dark=texture2D(uNightMap,vUv).rgb;
        float detail=1.-smoothstep(.9,5.5,altitude);
        if(detail>0.){
          // Use the atlas water mask and terrain normals, adding small-scale
          // illustrative texture only where the global imagery runs out.
          vec3 p=vec3(cos(vUv.x*6.2831853),sin(vUv.x*6.2831853),vUv.y*3.14159265);
          vec3 relief=texture2D(uNormalMap,vUv).xyz*2.-1.;
          float water=smoothstep(.24,.8,texture2D(uSpecMap,vUv).r);
          float a=texture(grain,p*16.).r-.5;
          float b=texture(grain,p*46.).r-.5;
          float c=texture(grain,p*113.).r-.5;
          float shade=clamp(1.+dot(relief.xy,vec2(-.95,.71))+.34*a+.38*b+.31*c,.58,1.48);
          vec3 terrain=mix(day*shade,day*vec3(.68,1.18,1.24)+vec3(.008,.018,.026),water);
          // A fine graticule and local contrast keep coastlines readable
          // alongside the capital and regional names at cartographic zoom.
          vec2 grid=vUv*vec2(180.,90.);
          vec2 lines=abs(fract(grid+.5)-.5)/max(fwidth(grid),vec2(.00001));
          float guide=1.-smoothstep(.15,.93,min(lines.x,lines.y));
          // Use a true coarser mip even during magnification, when a bias
          // would sample the same level as the day map and give zero contrast.
          vec3 low=textureLod(uDayMap,vUv,1.7).rgb;
          terrain=max(vec3(.0),terrain+.46*(day-low));
          // Blend the photographic globe into a shaded relief map. Use
          // the vector coastline at regional scale, retaining polar ice.
          float land=texture2D(landMask,vUv).r;
          // Reconstruct the coastline from fractional rather than binary
          // coverage. Keep the transition close to one display pixel.
          float aa=clamp(fwidth(land)*.74,.046,.42);
          float coast=smoothstep(.5-aa,.5+aa,land);
          float value=dot(day,vec3(.2126,.7152,.0722));
          float desert=smoothstep(.018,.19,day.r-day.b)*smoothstep(-.015,.08,day.r-day.g);
          vec3 ground=mix(vec3(.135,.253,.115),vec3(.56,.363,.175),desert);
          ground=mix(ground,day,.22)*(.83+value*.61);
          ground*=clamp(1.+dot(relief.xy,vec2(-1.2,.98))+.16*a+.24*b+.13*c,.49,1.54);
          ground=mix(ground,vec3(.82,.88,.87),smoothstep(.52,.84,value));
          vec3 sea=mix(vec3(.012,.068,.165),vec3(.039,.263,.343),clamp(.25+land+.23*a+.14*b,0.,1.));
          float surf=1.-smoothstep(.01,.29,abs(land-.5));
          vec3 atlas=mix(sea,ground,coast)+vec3(.07,.084,.063)*surf;
          float cartography=hasMask*(1.-smoothstep(1.05,3.24,altitude))*smoothstep(.018,.088,vUv.y);
          terrain=mix(terrain,atlas,cartography);
          terrain=mix(terrain,vec3(.81,.92,1.),guide*.054);
          day=mix(day,terrain,detail);
        }
        // Preserve the colour and fissures of sea ice in bright polar imagery.
        day *= 1. - .20*smoothstep(.384,.494,abs(vUv.y-.5));
        float light=.47+.92*max(0.,dot(n,normalize(vec3(-.5,.65,.8))));
        vec3 col=mix(day*light, .065*day+dark*1.65+vec3(.004,.012,.037),night);
        col=mix(col,vec3(.15,.55,1.),.66*pow(edge,2.25));
        gl_FragColor=vec4(col,planetOpacity);
        #include <colorspace_fragment>
      }`
  }));
  // During the handoff the planet dissolves over the illustrated landscape.
  planet.material.depthTest = false;
  planet.renderOrder = 10;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(sites.length * 3);
  sites.forEach(({ landmark }, i) => latLonToVec3(landmark.lat, landmark.lon, RADIUS).toArray(positions, i * 3));
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('occluded', new THREE.BufferAttribute(new Uint8Array(sites.length), 1));
  const dots = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute float occluded;
      uniform float dotSize, selected;
      varying float isSelected, visibleSide;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        visibleSide=dot(normalize(normalMatrix*position),normalize(-p.xyz));
        isSelected=abs(float(gl_VertexID)-selected)<.5?1.:0.;
        if(occluded>.5 && isSelected<.5) visibleSide=-1.;
        gl_PointSize=dotSize*(1.+isSelected*.95);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying float isSelected, visibleSide;
      uniform float coverage;
      void main(){
        float r=length(gl_PointCoord-.5);
        if(r>.5 || visibleSide<.01)discard;
        vec3 color=mix(vec3(.45,1.,.92),vec3(1.,.75,.27),isSelected);
        color=mix(color,vec3(.016,.08,.15),smoothstep(.26,.4,r));
        gl_FragColor=vec4(color,coverage*(1.-smoothstep(.42,.5,r)));
      }`
  }));
  dots.renderOrder = 11;
  dots.material.depthTest = false;
  planet.add(dots);
  // Share the atlas CPU position data with an independently disposable GPU buffer.
  if (boundaries) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(boundaries.getAttribute('position').array, 3));
    const lines = new THREE.LineSegments(geo, new THREE.ShaderMaterial({
      uniforms, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: `
        varying float facing;
        void main(){
          vec4 p=modelViewMatrix*vec4(normalize(position)*${RADIUS.toFixed(1)},1.);
          facing=dot(normalize(normalMatrix*position),normalize(-p.xyz));
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader: `
        varying float facing;
        uniform float altitude,planetOpacity;
        void main(){
          float fade=(1.-smoothstep(4.,12.,altitude))*smoothstep(.03,.3,facing);
          gl_FragColor=vec4(1.,.96,.79,.69*planetOpacity*fade);
        }`
    }));
    lines.renderOrder = 10.5;
    planet.add(lines);
  }
  planet.position.y = -RADIUS;
  return { planet, dots };
}

export class LandmarkWorld {
  constructor(globe, sites, night) {
    this.sites = sites;
    this.night = night;
    this.scene = new THREE.Scene();
    this.mirror = new WaterMirror();
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.002, 175);
    this.scene.fog = new THREE.Fog(0xc2e2ec, 0.4, 2.1);
    this.uniforms = {
      daySky: { value: new THREE.Color() }, dayHorizon: { value: new THREE.Color() }, cloudBase: { value: 0.53 },
      night: { value: Number(night) }, space: { value: 0 }, seconds: { value: 0 },
      dive: { value: 0 }, grain: { value: noiseVolume() }, cloudSteps: { value: 10 },
      approach: { value: 0 }, altitude: { value: 0 },
      coverage: { value: 0 }, planetOpacity: { value: 0 }, dotSize: { value: 8 }, selected: { value: 0 }
    };
    const { earthMesh, countryBoundaries, geoByIso } = globe.getWorldRefs();
    this.quality = new LandscapeQuality(navigator, matchMedia('(pointer: coarse)').matches, devicePixelRatio);
    this.uniforms.landMask = { value: coastMask(geoByIso, this.quality.level === 0 ? 2048 : 4096) };
    this.uniforms.hasMask = { value: this.uniforms.landMask.value ? 1 : 0 };
    this.approach = approachLayer(this.uniforms);
    this.scene.add(this.approach);
    this.cache = new Map();
    this.projections = new Float32Array(sites.length * 2);
    this.viewKey = new THREE.Matrix4();
    this.screenKey = new THREE.Matrix4();
    this.impulse = new THREE.Vector2();
    this.bounce = 0;
    this.zoomNotice = '';
    this.sky = skyDome(this.uniforms);
    this.horizon = skyDome(this.uniforms, true);
    this.scene.add(this.horizon);
    const { planet, dots } = earthView(earthMesh, this.uniforms, sites, countryBoundaries);
    this.earth = planet;
    this.dots = dots;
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
    this.scene.add(this.sun, this.rim, this.hemi, this.uplight, this.site, this.earth, this.sky);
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
    this.width = width;
    this.height = height;
    this.projected = false;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.far = RADIUS * (1 / Math.sin(Math.atan(0.78 * HALF_HEIGHT * Math.min(1, this.camera.aspect))) - 1);
    if (this.model) {
      const ratio = this.zoom / this.home;
      this.fit();
      this.zoom = this.orbital && !this.flight ? this.far : clamp(this.home * ratio, this.minZoom, this.far);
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
      this.home = Math.max(this.home, setting.home ?? 0);
      this.focusX = setting.focusX ?? this.focusX;
      this.focusHeight = setting.focusY ?? this.focusHeight;
      this.focusZ = setting.focusZ ?? this.focusZ;
    }
    this.minZoom = Math.max(0.046, radius * 0.45);
  }

  buildSite(index) {
    const { country, landmark } = this.sites[index];
    const model = createLandmarkModel(landmark, country, { detail: 'diorama' });
    const land = makeLandscape(landmark, country, model, this.quality.level);
    for (const cap of land.caps) model.group.remove(cap);
    land.caps.length = 0;
    const monument = batchTurntable(model.group);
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
    this.departure = arrive;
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
    if (this.free) this.distance = Math.max(this.distance, 2.36);
    this.index = index;
    this.needsNeighbors = true;
    this.uniforms.selected.value = index;
    this.rotation.copy(localFrame(landmark.lat, landmark.lon));
    this.fit();
    this.viewpoint = scenicView(landmark.name) ?? alternateView(this.model, this.land, this.focusHeight, this.focusZ);
    this.reset();
    this.flight = !this.reduced;
    if (initial || this.reduced) {
      this.earth.quaternion.copy(this.rotation);
      this.focus.copy(this.target);
      this.distance = this.reduced ? this.home : this.far;
    } else {
      const arc = this.earth.quaternion.angleTo(this.rotation);
      this.cruise = Math.min(this.far, 3.3 + arc * 9);
    }
    this.setLight(this.night);
  }

  setLight(night) {
    this.night = night;
    this.uniforms.night.value = Number(night);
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
    if (this.free && this.distance < 2.35) this.distance = 2.36;
    this.zoom = this.home;
    this.free = false;
  }

  get orbital() { return this.free || this.distance > 2.35; }

  // Controls remain live during the descent. A drag immediately takes over
  // at the current scale instead of fighting the last programmed destination.
  stopFlight() {
    this.framing = false;
    if (!this.flight) return;
    this.flight = false;
    this.departure = null;
    this.zoom = this.distance;
  }

  // Radius of the projected sphere at orbital pitch (perspective tangent).
  get horizonPixels() {
    const d = this.camera.position.y;
    return this.height * RADIUS / (2 * HALF_HEIGHT * Math.sqrt(d * (2 * RADIUS + d)));
  }

  // Use the same projected point centers and horizon test as the GPU markers.
  projectMarkers() {
    const view = this.viewKey.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse)
      .multiply(this.earth.matrixWorld);
    if (!this.projected || !view.equals(this.screenKey)) {
      this.screenKey.copy(view);
      this.projected = true;
      const p = new THREE.Vector3(), eye = this.earth.worldToLocal(this.camera.position.clone());
      const pos = this.dots.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        p.fromBufferAttribute(pos, i);
        const side = p.dot(eye) - p.lengthSq();
        if (side <= 0.01 * p.length() * p.distanceTo(eye)) {
          this.projections[2 * i] = Infinity;
          continue;
        }
        p.applyMatrix4(view);
        this.projections[2 * i] = (p.x + 1) * this.width / 2;
        this.projections[2 * i + 1] = (1 - p.y) * this.height / 2;
      }
    }
  }

  hits(x, y, touch = false) {
    this.projectMarkers();
    const radius = (touch ? 22 : 10) + 6 * (1 - smoothstep(this.distance, 2.4, 24));
    const hits = [];
    for (let i = 0; i < this.sites.length; i++) {
      const d = (this.projections[2*i] - x) ** 2 + (this.projections[2*i + 1] - y) ** 2;
      if (d < radius * radius) hits.push({ index: i, d });
    }
    return hits.sort((a, b) => a.d - b.d);
  }

  pick(x, y) { return this.hits(x, y)[0]?.index ?? -1; }

  coast(dx, dy, pan) {
    if (!this.reduced) this.impulse.set(dx, dy).clampLength(0, 24);
    this.inertialPan = pan;
  }

  orbit(dx, dy) {
    this.stopFlight();
    this.spin = false;
    if (this.orbital) {
      const step = this.distance * HALF_HEIGHT * 2 / (this.height * RADIUS);
      const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(dy * step, 0, -dx * step));
      this.earth.quaternion.premultiply(turn).normalize();
      this.free = true;
      this.zoomNotice = '';
      this.zoom = Math.max(0.85, this.zoom);
      return;
    }
    // A quarter-width drag turns a quarter circle on wide screens.
    // Limit sensitivity in portrait so a fingertip adjustment stays precise.
    this.yaw -= dx * 2 * Math.PI / Math.max(this.width, this.height * .98);
    this.pitch = clamp(this.pitch + dy * 3 / this.height, -0.22, 1.54);
  }

  pan(dx, dy) {
    this.stopFlight();
    if (this.orbital) return this.orbit(dx, dy);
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
    const limit = Math.max(.42, Math.hypot(this.viewpoint.x, this.viewpoint.z) + .08);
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
    this.spin = false;
    this.stopFlight();
    this.zoomNotice = '';
    const next = clamp(this.zoom * factor, this.minZoom, this.far);
    if (this.orbital && !this.flight) this.free = true;
    if (this.orbital && factor < 1 && (x !== this.width / 2 || y !== this.height / 2)) {
      this.orbit((this.width / 2 - x) * (1 - factor), (this.height / 2 - y) * (1 - factor));
    }
    if (this.free && next < 0.85) {
      const index = this.pick(x, y);
      if (index >= 0) return index;
      this.notifyLimit('Choose a dot to explore its landscape', -1);
      this.zoom = 0.85;
      return;
    }
    if (factor < 1 && next === this.minZoom) this.notifyLimit('Closest view', -1);
    if (factor > 1 && next === this.far) this.notifyLimit('Full Earth view', 1);
    if (!this.orbital && factor < 1) {
      this.ray.setFromCamera({ x: x * 2 / this.width - 1, y: 1 - y * 2 / this.height }, this.camera);
      const hit = this.ray.intersectObject(this.model.group, true)[0];
      if (hit) this.target.lerp(hit.point, Math.min(1, (1 - factor) * 1.6));
      else this.pan((this.width / 2 - x) * (1 - factor), (this.height / 2 - y) * (1 - factor));
      this.boundTarget();
    }
    if (factor > 1) this.target.lerp(new THREE.Vector3(this.focusX, this.focusHeight, this.focusZ), smoothstep(next / this.home, 0.65, 1.4));
    this.zoom = next;
  }

  draw(renderer, dt) {
    if (this.departure && this.orbital) {
      const arrive = this.departure;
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
    const ease = this.reduced ? 1 : 1 - Math.exp(-dt * 9);
    if (this.framing) {
      const { yaw, pitch } = this.framing;
      const arc = yaw - this.yaw;
      const delta = Math.atan2(Math.sin(arc), Math.cos(arc));
      this.pitch = lerp(this.pitch, pitch, ease);
      this.yaw += delta * ease;
      if (Math.abs(delta) + Math.abs(pitch - this.pitch) < .0002) {
        this.yaw = yaw;
        this.pitch = pitch;
        this.framing = false;
      }
    }
    this.focus.lerp(this.target, ease);
    if (!this.free) this.earth.quaternion.slerp(this.rotation, ease);
    const turning = !this.free && this.earth.quaternion.angleTo(this.rotation) > 0.009;
    const desired = turning ? Math.max(this.zoom, this.cruise) : this.zoom;
    const inCloud = this.distance > 1.55 && this.distance < 2.5;
    const travel = this.departure ? ease : this.flight ? 1 - Math.exp(-dt * (inCloud ? 3.5 : 5.1)) : ease;
    this.distance *= (desired / this.distance) ** travel;
    if (!turning && Math.abs(this.zoom - this.distance) < 0.002) {
      this.distance = this.zoom;
      this.flight = false;
    }
    if (this.spin) this.yaw = (this.yaw + dt * 0.16) % (Math.PI * 2);
    if (this.zoomNotice && (this.noticeTime -= dt) <= 0) this.zoomNotice = '';
    this.bounce *= Math.exp(-dt * 9);
    const d = this.distance * (1 + this.bounce);
    // Keep the skyline in profile as the last clouds part, then ease
    // into the local camera without changing the orbital projection.
    const overhead = this.free ? 1 : smoothstep(d, Math.max(1.06, this.home), 2.04) ** 1.17;
    // Bank through the cloud deck, returning to a geodetic nadir at
    // orbital height. The terrain and the two cloud faces move in parallax.
    const bank = this.free ? 0 : 0.23 * smoothstep(d, 1.73, 1.99) * (1 - smoothstep(d, 2.02, 2.35));
    const pitch = lerp(this.pitch, Math.PI / 2 - 0.0001, overhead) - bank;
    const arrival = this.flight && !this.departure ? smoothstep(d / this.home, 1, 2.8) : 0;
    const yaw = (this.yaw - 0.24 * arrival) * (1 - overhead);
    const camera = this.camera;
    camera.position.copy(this.focus).multiplyScalar(1 - overhead);
    const { x, y, z } = camera.position;
    positionEye(camera.position, camera.position, d, pitch, yaw,
      !this.free && d < 1.8 ? this.land : null, this.model.modelId, camera.aspect);
    camera.lookAt(x, y, z);
    camera.updateMatrixWorld();
    this.sky.position.copy(camera.position);
    this.horizon.position.copy(camera.position);
    this.horizon.visible = !this.free && !this.land.underwater && d>.48 && d<1.96;
    // Leave the sky at the fog colour until cloud cover conceals the
    // horizon. The lower hemisphere meets the distant terrain at this colour.
    u.space.value = this.free ? 1 : smoothstep(d, 1.69, 2.35);
    u.altitude.value = d;
    u.cloudSteps.value = 4 + this.quality.level * 3;
    u.coverage.value = this.free ? 1 : smoothstep(d, 2.04, 2.35);
    u.approach.value = this.free ? 1 : smoothstep(d, Math.max(this.home, 1.34), 2.04);
    this.approach.visible = u.approach.value > 0 && u.coverage.value < 1;
    u.dotSize.value = renderer.getPixelRatio() * (6 + 4 * (1 - smoothstep(d, 4, 22)) + 5 * (1 - smoothstep(d, 0.9, 5)));
    // The real globe and its country outlines remain visible through
    // breaks in the cloud deck as the city comes into view below.
    u.planetOpacity.value = this.free ? 1 : smoothstep(d, 1.794, 1.947);
    this.earth.visible = u.planetOpacity.value > 0;
    // Warm the district buffers once behind the opaque Earth. Uploading
    // them during the first transparent cloud frame can stall the descent.
    this.site.visible = u.approach.value < 1 || this.opening === 3;
    this.land.update(u.seconds.value, this.night, camera.position);
    // Keep the opposite bank legible on descent. Preserve the fog wall
    // beyond the last city blocks, where the terrain meets the sky.
    const approachClearance = this.model.modelId==='eiffel_tower' ? .396*smoothstep(d,.92,1.46) : 0;
    this.scene.fog.near = Math.min(2.15, Math.max(0.04, d - 0.055 + approachClearance + (this.land.clearAir ? .28 : 0)));
    const visibility = this.land.underwater ? 0.45 : this.model.variant==='fog' ? .59 : this.land.district === 'kopet_dag' || this.land.clearAir ? 2.02 : 1.68;
    this.scene.fog.far = Math.min(2.28+1.38*approachClearance, d + visibility);
    this.mirror.draw(renderer, this.scene, camera, this.land.surface,
      this.site.visible && d < 1.34 && !this.free ? Math.max(this.quality.level, this.land.surface?.calm ? 1 : 0) : 0);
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
    for (const entry of this.cache.values()) release(entry.root);
    this.cache.clear();
    this.mirror.dispose();
    this.uniforms.grain.value.dispose();
    this.uniforms.landMask.value?.dispose();
    release(this.scene);
  }
}

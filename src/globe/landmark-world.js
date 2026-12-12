import * as THREE from 'three';
import { latLonToVec3 } from './globe-engine.js';
import { createLandmarkModel } from './landmark-models.js';
import { batchTurntable } from './models/batching.js';
import { makeLandscape } from './landmark-landscape.js';

const { clamp, smoothstep, lerp, degToRad } = THREE.MathUtils;
const RADIUS = 10;
const FOV = 46;
const HALF_HEIGHT = Math.tan(degToRad(FOV / 2));
const DAY_HAZE = new THREE.Color(0xc2e2ec);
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

function skyDome(uniforms) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(130, 40, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms,
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform float night, space, seconds;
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
        vec3 horizon=mix(vec3(.76,.888,.93),vec3(.135,.21,.35),night);
        vec3 zenith=mix(vec3(.09,.41,.78),vec3(.014,.028,.094),night);
        vec3 col=mix(horizon,zenith,1.-exp(-h*6.4));
        vec2 p=n.xz*2.45/(h+.09)+vec2(seconds*.016,0.);
        float clouds=.58*noise(p)+.26*noise(2.7*p)+.16*noise(5.6*p);
        col=mix(col,mix(vec3(1.,.985,.94),vec3(.24,.31,.46),night),
          smoothstep(.53,.76,clouds)*smoothstep(.012,.15,h)*.76);
        float sun=max(0.,dot(n,normalize(vec3(-.54,.31,-.86))));
        col+=vec3(1.,.87,.63)*(.36*pow(sun,22.)+smoothstep(.99916,.9994,sun))*(1.-night);
        col=mix(col,vec3(.012,.028,.068)+.025*noise(n.xy*5.),space);
        vec2 st=vec2(atan(n.x,n.z),asin(n.y))*151.;
        float star=hash(floor(st));
        col+=smoothstep(.992,1.,star)*(1.-smoothstep(.016,.19,length(fract(st)-.5)))
          *max(space,night*smoothstep(.025,.19,h));
        gl_FragColor=vec4(col,1.);
      }`
  }));
  sky.renderOrder = -10;
  return sky;
}

function earthView(earthMesh, uniforms, sites) {
  // Reuse the live atlas texture uniforms, including its progressive 8K load.
  const { uDayMap, uNightMap } = earthMesh.material.uniforms;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(RADIUS, 192, 96), new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uDayMap, uNightMap }, transparent: true,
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
      uniform sampler2D uDayMap, uNightMap;
      uniform float night, coverage;
      varying vec2 vUv; varying vec3 vNormal, eye;
      void main(){
        vec3 n=normalize(vNormal);
        float edge=1.-clamp(dot(n,normalize(eye)),0.,1.);
        vec3 day=texture2D(uDayMap,vUv).rgb;
        vec3 dark=texture2D(uNightMap,vUv).rgb;
        float light=.47+.92*max(0.,dot(n,normalize(vec3(-.5,.65,.8))));
        vec3 col=mix(day*light, .065*day+dark*1.65+vec3(.004,.012,.037),night);
        col=mix(col,vec3(.15,.55,1.),.66*pow(edge,2.25));
        gl_FragColor=vec4(col,coverage);
        #include <colorspace_fragment>
      }`
  }));
  // During the handoff the planet dissolves over the illustrated landscape.
  planet.material.depthTest = false;
  planet.renderOrder = 10;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(sites.length * 3);
  sites.forEach(({ landmark }, i) => latLonToVec3(landmark.lat, landmark.lon, RADIUS + 0.016).toArray(positions, i * 3));
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dots = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      uniform float dotSize, selected;
      varying float isSelected, visibleSide;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        visibleSide=dot(normalize(normalMatrix*position),normalize(-p.xyz));
        isSelected=abs(float(gl_VertexID)-selected)<.5?1.:0.;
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
  planet.position.y = -RADIUS;
  return { planet, dots };
}

export class LandmarkWorld {
  constructor(globe, sites, night) {
    this.sites = sites;
    this.night = night;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.002, 175);
    this.scene.fog = new THREE.Fog(DAY_HAZE, 0.4, 2.1);
    this.uniforms = {
      night: { value: Number(night) }, space: { value: 0 }, seconds: { value: 0 },
      coverage: { value: 0 }, dotSize: { value: 8 }, selected: { value: 0 }
    };
    const { earthMesh } = globe.getWorldRefs();
    this.sky = skyDome(this.uniforms);
    const { planet, dots } = earthView(earthMesh, this.uniforms, sites);
    this.earth = planet;
    this.dots = dots;
    this.sun = new THREE.DirectionalLight(0xffebc9, 2.4);
    this.sun.position.set(-0.62, 1, 0.52);
    this.sun.castShadow = true;
    const shadow = this.sun.shadow;
    shadow.mapSize.set(1024, 1024);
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
    this.home = Math.max((topY + radius * 0.42) / 0.56, radius * 3.24 / this.camera.aspect, 0.39);
    this.minZoom = Math.max(0.046, radius * 0.45);
  }

  select(index, initial = false) {
    const { country, landmark } = this.sites[index];
    this.index = index;
    this.uniforms.selected.value = index;
    this.rotation.copy(localFrame(landmark.lat, landmark.lon));
    release(this.site);
    this.model = createLandmarkModel(landmark, country, { detail: 'diorama' });
    this.land = makeLandscape(landmark, country, this.model);
    this.site.add(this.land.group, batchTurntable(this.model.group));
    this.fit();
    this.reset();
    this.flight = !this.reduced;
    if (initial || this.reduced) {
      this.earth.quaternion.copy(this.rotation);
      this.focus.copy(this.target);
      this.distance = this.reduced ? this.home : this.far;
    } else {
      const arc = this.earth.quaternion.angleTo(this.rotation);
      this.distance = Math.max(this.distance, Math.min(this.far, 3.3 + arc * 9));
    }
    this.setLight(this.night);
  }

  setLight(night) {
    this.night = night;
    this.uniforms.night.value = Number(night);
    this.scene.fog.color.copy(night ? NIGHT_HAZE : DAY_HAZE);
    this.sun.color.set(night ? 0x9fbfff : 0xffebc9);
    this.sun.intensity = night ? 1.55 : 2.52;
    this.hemi.color.set(night ? 0x9cb2e5 : 0xf4faff);
    this.hemi.groundColor.set(night ? 0x544c78 : 0xe3c292);
    this.hemi.intensity = night ? 1.14 : 1.53;
    this.rim.color.set(night ? 0x789cff : 0xffebbf);
    this.uplight.intensity = night && this.model.nightMaterials.length ? 0.046 : 0;
    for (const mat of this.model.nightMaterials) {
      mat.emissiveIntensity = night ? mat.userData.nightEmissive : mat.userData.dayEmissive;
    }
  }

  reset() {
    this.spin = false;
    this.flight = false;
    this.yaw = 0.38;
    this.pitch = degToRad(this.model.topY < 0.17 ? 19 : 14);
    this.target.set(0, this.model.topY * 0.44, 0);
    this.zoom = this.home;
    this.free = false;
  }

  get orbital() { return this.distance > 2.35; }

  // Controls remain live during the descent. A drag immediately takes over
  // at the current scale instead of fighting the last programmed destination.
  stopFlight() {
    if (!this.flight) return;
    this.flight = false;
    this.zoom = this.distance;
  }

  // Use the same projected point centers and horizon test as the GPU markers.
  pick(x, y) {
    const p = new THREE.Vector3();
    const pos = this.dots.geometry.attributes.position;
    let nearest = -1, best = 22 ** 2;
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).applyQuaternion(this.earth.quaternion);
      if (p.dot(this.camera.position) + p.y * RADIUS < p.lengthSq()) continue;
      p.y -= RADIUS;
      p.project(this.camera);
      const d = ((p.x + 1) * this.width / 2 - x) ** 2 + ((1 - p.y) * this.height / 2 - y) ** 2;
      if (d < best) { nearest = i; best = d; }
    }
    return nearest;
  }

  orbit(dx, dy) {
    this.stopFlight();
    this.spin = false;
    if (this.orbital) {
      const step = this.distance * HALF_HEIGHT * 2 / (this.height * RADIUS);
      const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(dy * step, 0, -dx * step));
      this.earth.quaternion.premultiply(turn).normalize();
      this.free = true;
      this.zoom = Math.max(2.4, this.zoom);
      return;
    }
    this.yaw -= dx * 5 / this.height;
    this.pitch = clamp(this.pitch + dy * 3 / this.height, 0.055, 1.54);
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
    this.target.x = clamp(this.target.x, -0.32, 0.32);
    this.target.z = clamp(this.target.z, -0.32, 0.32);
    this.target.y = clamp(this.target.y, 0.004, this.model.topY * 1.08);
  }

  zoomBy(factor, x = this.width / 2, y = this.height / 2) {
    this.spin = false;
    this.stopFlight();
    const next = clamp(this.zoom * factor, this.minZoom, this.far);
    if (this.orbital && factor < 1 && (x !== this.width / 2 || y !== this.height / 2)) {
      if (next < 2.4) {
        const hit = this.pick(x, y);
        if (hit >= 0) return hit;
      }
      this.orbit((this.width / 2 - x) * (1 - factor), (this.height / 2 - y) * (1 - factor));
    }
    if (this.free && next < 2.4) {
      // A disconnected location has no detailed terrain. Keep the globe
      // navigable until the user picks a visible site or returns to the model.
      const index = this.pick(this.width / 2, this.height / 2);
      if (index >= 0) return index;
      this.zoom = 2.4;
      return;
    }
    if (!this.orbital && factor < 1) {
      this.ray.setFromCamera({ x: x * 2 / this.width - 1, y: 1 - y * 2 / this.height }, this.camera);
      const hit = this.ray.intersectObject(this.model.group, true)[0];
      if (hit) this.target.lerp(hit.point, Math.min(1, (1 - factor) * 1.6));
      else this.pan((this.width / 2 - x) * (1 - factor), (this.height / 2 - y) * (1 - factor));
      this.boundTarget();
    }
    if (factor > 1) this.target.lerp(new THREE.Vector3(0, this.model.topY * 0.44, 0), smoothstep(next / this.home, 0.65, 1.4));
    this.zoom = next;
  }

  draw(renderer, dt) {
    const u = this.uniforms;
    if (!this.reduced) u.seconds.value += dt;
    const ease = this.reduced ? 1 : 1 - Math.exp(-dt * 9);
    this.focus.lerp(this.target, ease);
    if (!this.free) this.earth.quaternion.slerp(this.rotation, ease);
    const turning = !this.free && this.earth.quaternion.angleTo(this.rotation) > 0.009;
    const desired = turning ? Math.max(this.zoom, 3.3) : this.zoom;
    const travel = this.flight ? 1 - Math.exp(-dt * 4.7) : ease;
    this.distance *= (desired / this.distance) ** travel;
    if (!turning && Math.abs(this.zoom - this.distance) < 0.002) {
      this.distance = this.zoom;
      this.flight = false;
    }
    if (this.spin) this.yaw = (this.yaw + dt * 0.16) % (Math.PI * 2);
    const d = this.distance;
    const overhead = smoothstep(d, Math.max(0.95, this.home), 2.12);
    const pitch = lerp(this.pitch, Math.PI / 2 - 0.0001, overhead);
    const yaw = this.yaw * (1 - overhead);
    const camera = this.camera;
    camera.position.copy(this.focus).multiplyScalar(1 - overhead);
    const { x, y, z } = camera.position;
    camera.position.set(x + d * Math.cos(pitch) * Math.sin(yaw),
      y + d * Math.sin(pitch), z + d * Math.cos(pitch) * Math.cos(yaw));
    camera.lookAt(x, y, z);
    camera.updateMatrixWorld();
    this.sky.position.copy(camera.position);
    u.space.value = smoothstep(d, 1.1, 2.35);
    u.coverage.value = smoothstep(d, 1.55, 2.35);
    u.dotSize.value = renderer.getPixelRatio() * (6 + 7 * (1 - smoothstep(d, 2, 24)));
    this.earth.visible = u.coverage.value > 0;
    this.site.visible = u.coverage.value < 1;
    this.land.update(u.seconds.value, this.night);
    this.scene.fog.near = Math.max(0.04, d - 0.14);
    this.scene.fog.far = d + 1.68;
    renderer.render(this.scene, camera);
  }

  dispose() { release(this.scene); }
}

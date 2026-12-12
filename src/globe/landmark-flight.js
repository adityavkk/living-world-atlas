import * as THREE from 'three';
import { GLOBE_RADIUS } from './globe-engine.js';

const { lerp, smoothstep } = THREE.MathUtils;

// Borrow the live voyage scene for the high part of a flight. Only the
// temporary camera moves. The pilot's pose and projection survive the trip.
export class LandmarkFlight {
  constructor({ scene, camera, mapSymbols = [] }, district) {
    this.scene = scene;
    this.mapSymbols = mapSymbols;
    this.origin = camera;
    this.camera = camera.clone();
    this.buffer = new THREE.WebGLRenderTarget(1, 1, { colorSpace: THREE.SRGBColorSpace });
    this.size = new THREE.Vector2();
    this.layer = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { atlas: { value: this.buffer.texture }, weight: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `varying vec2 vUv;
        uniform sampler2D atlas;
        uniform float weight;
        void main(){
          gl_FragColor=vec4(texture2D(atlas,vUv).rgb,weight);
          #include <colorspace_fragment>
        }`
    }));
    this.layer.frustumCulled = false;
    this.layer.renderOrder = 10;
    district.add(this.layer);
  }

  pose(local, frame, back) {
    const { camera, origin } = this;
    const basis = frame.clone().invert();
    camera.position.copy(local.position);
    camera.position.y += GLOBE_RADIUS;
    camera.position.applyQuaternion(basis);
    camera.quaternion.multiplyQuaternions(basis, local.quaternion);
    camera.fov = local.fov;
    camera.aspect = local.aspect;
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (back <= 0) return;
    // Stay above the sphere even when the selected site is antipodal.
    const from = camera.position.clone().normalize();
    const to = origin.position.clone().normalize();
    const arc = new THREE.Quaternion().setFromUnitVectors(from, to);
    const turn = new THREE.Quaternion().slerp(arc, back);
    const lift = 6 * (1 - from.dot(to)) * Math.sin(Math.PI * back);
    const radius = lerp(camera.position.length(), origin.position.length(), back) + lift;
    camera.position.copy(from).applyQuaternion(turn).multiplyScalar(radius);
    camera.quaternion.premultiply(arc).slerp(origin.quaternion, back)
      .premultiply(arc.invert()).premultiply(turn);
    const projection = camera.projectionMatrix.elements;
    for (let i = 0; i < 16; i++) projection[i] = lerp(projection[i], origin.projectionMatrix.elements[i], back);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  draw(renderer, local, frame, distance, back) {
    const weight = smoothstep(distance, 1.794, 1.947);
    this.layer.visible = weight > 0;
    if (!weight) return false;
    this.pose(local, frame, back);
    // Only allocate an intermediate image in the cloud deck. High above
    // it, draw the normal globe directly. On the ground skip it altogether.
    const direct = distance >= 2.35;
    const shadows = renderer.shadowMap.enabled;
    const target = renderer.getRenderTarget();
    const symbols = this.mapSymbols.flatMap(group => group.children.filter(item => item.isGroup && item.visible));
    const sizes = symbols.map(item => item.scale.clone());
    try {
      // Shrink raised pins into their map positions before crossing the clouds.
      const scale = Math.max(.0001, smoothstep(back, .05, .97));
      symbols.forEach(item => item.scale.multiplyScalar(scale));
      renderer.shadowMap.enabled = false;
      if (!direct) {
        renderer.getDrawingBufferSize(this.size);
        if (this.buffer.width !== this.size.x || this.buffer.height !== this.size.y) {
          this.buffer.setSize(this.size.x, this.size.y);
        }
        renderer.setRenderTarget(this.buffer);
        this.layer.material.uniforms.weight.value = weight;
      }
      renderer.render(this.scene, this.camera);
    } finally {
      if (!direct) renderer.setRenderTarget(target);
      symbols.forEach((item, i) => item.scale.copy(sizes[i]));
      renderer.shadowMap.enabled = shadows;
    }
    return direct;
  }

  dispose() {
    this.buffer.dispose();
  }
}

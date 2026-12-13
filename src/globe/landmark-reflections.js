import { Matrix4, PerspectiveCamera, Plane, Vector3, Vector4, WebGLRenderTarget } from 'three';

// A single small mirror shared by the active city and all cached districts.
// Clip at the waterline so the riverbed never hides reflected buildings.
// The projected lookup stays registered as the viewer orbits or pans.
export class WaterMirror {
  camera = new PerspectiveCamera();
  forward = new Vector3();
  plane = new Plane();
  clip = new Vector4();
  corner = new Vector4();

  draw(renderer, scene, camera, surface, level) {
    if (!surface) return;
    const { lake, blend, projection, reflection } = surface;
    const y = lake.position.y;
    blend.value = 0;
    if (!level || camera.position.y <= y+.001) return;
    // Preserve square texels when the screen rotates. Bound the long
    // side so a portrait river gets the same budget as a landscape one.
    const longSide = surface.calm ? (level === 1 ? 768 : 1280) : level === 1 ? 512 : 896;
    const width = Math.max(1,Math.round(longSide*Math.min(1,camera.aspect)));
    const height = Math.max(1,Math.round(longSide*Math.min(1,1/camera.aspect)));
    const mirror = this.camera;
    const target = this.target ??= new WebGLRenderTarget(width, height);
    target.setSize(width,height);
    mirror.copy(camera, false);
    mirror.position.y = 2*y - camera.position.y;
    camera.getWorldDirection(this.forward);
    this.forward.y *= -1;
    mirror.lookAt(this.forward.add(mirror.position));
    mirror.updateMatrixWorld();
    const plane = this.plane;
    plane.normal.set(0,1,0);
    plane.constant = -y + .0001;
    plane.applyMatrix4(mirror.matrixWorldInverse);
    const clip = this.clip.set(...plane.normal,plane.constant);
    // Move the near plane to the water surface without changing x/y.
    const corner = this.corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1)
      .applyMatrix4(mirror.projectionMatrixInverse);
    clip.multiplyScalar(2/clip.dot(corner));
    const p = mirror.projectionMatrix.elements;
    p[2] = clip.x;
    p[6] = clip.y;
    p[10] = clip.z + 1;
    p[14] = clip.w;
    projection.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    const previous = renderer.getRenderTarget();
    const shadows = renderer.shadowMap.autoUpdate;
    lake.visible = false;
    try {
      renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(target);
      renderer.render(scene,mirror);
      reflection.value = target.texture;
      blend.value = 1;
    } finally {
      renderer.setRenderTarget(previous);
      renderer.shadowMap.autoUpdate = shadows;
      lake.visible = true;
    }
  }

  dispose() {
    this.target?.dispose();
  }
}

export function waterSurface(lake, calm = false) {
  return {lake, calm, projection:{value:new Matrix4()}, reflection:{value:null}, blend:{value:0}};
}

export function waterShader(shader, surface, time) {
  shader.uniforms.waveTime = time;
  if (surface) {
    const { projection, reflection, blend } = surface;
    Object.assign(shader.uniforms,{ mirrorMatrix:projection, mirrorMap:reflection, mirrorBlend:blend });
  }
  shader.vertexShader = 'varying vec3 waterPoint;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\nwaterPoint = (modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader = `
    uniform float waveTime;
    varying vec3 waterPoint;
    ${surface ? 'uniform mat4 mirrorMatrix; uniform sampler2D mirrorMap; uniform float mirrorBlend;' : ''}
  `+shader.fragmentShader.replace('#include <normal_fragment_maps>', `
    #include <normal_fragment_maps>
    vec2 q=waterPoint.xz*80.;
    float swell=sin(dot(q, vec2(.41,.26))+waveTime*.73)+.62*cos(q.x*.87-q.y*.52-waveTime*.29);
    float wave=.57*sin(q.y*2.8+2.*swell+waveTime)+.43*sin(q.y*1.9-q.x*1.8+waveTime*.7);
    float ripple=sin(q.y*4.-q.x+1.4*waveTime+1.7*cos(q.x*1.6)+swell);
    float overhead=abs(normalize(cameraPosition-waterPoint).y);
    float vis=(1.-smoothstep(.45,1.65,length(fwidth(q))))*(1.-.81*smoothstep(.45,.85,overhead));
    float capillary=sin(9.3*q.y+4.1*q.x+2.4*waveTime+wave*2.)*vis;
    vec3 perturb=vec3(.037*ripple,0.,.046*wave+.027*ripple+.009*capillary);
    normal=normalize(normal+mat3(viewMatrix)*perturb*vis*${surface?.calm ? '.16' : '1.'});
    float sheen=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.64,.84,.94),sheen*.53);
    diffuseColor.rgb+=vis*smoothstep(1.72,2.,wave+ripple)*${surface?.calm ? '.009' : '.065'};
  `);
  if (!surface) return;
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
    vec4 projected=mirrorMatrix*vec4(waterPoint,1.);
    vec2 uvMirror=.5+.5*projected.xy/max(.0001,projected.w);
    // Filter the fine waves when a pixel spans several ripples.
    float wavesResolved = 1.-smoothstep(.09,.57,length(fwidth(q)));
    uvMirror+=vec2(.0022*ripple,.0046*wave+.0016*capillary*wavesResolved)*vis*${surface.calm ? '.16' : '1.'};
    vec2 mask=smoothstep(vec2(0.),vec2(.039),min(uvMirror,1.-uvMirror));
    float fresnel=mirrorBlend*mask.x*mask.y*${surface.calm ? '(.63+.29*sheen)' : '(.24+.49*sheen)'};
    vec3 image=texture2D(mirrorMap,uvMirror).rgb;
    // Integrate a small footprint along the reflected wave slope. At
    // oblique angles the reflection moves several texels per fragment.
    vec2 spread = ${surface.calm ? 'vec2(0., .00086 + .00038 * wave)' :
      'vec2(.00052*ripple, clamp(.65*length(fwidth(uvMirror)), .0013, .0048))'};
    image = .5 * image + .25 * (texture2D(mirrorMap,uvMirror-spread).rgb +
      texture2D(mirrorMap,uvMirror+spread).rgb);
    outgoingLight=mix(outgoingLight,image*vec3(.81,.93,1.),fresnel);
    #include <opaque_fragment>
  `);
}

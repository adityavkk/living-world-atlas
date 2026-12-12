import * as THREE from 'three';

// The regional pass samples the same Earth atlas in a local tangent frame.
// Relief and drifting clouds are illustrative. Deriving UVs per fragment
// avoids stretched triangles along the date line and around the poles.
export function approachLayer(earthMesh, uniforms) {
  const { uDayMap, uNightMap } = earthMesh.material.uniforms;
  const plane = new THREE.PlaneGeometry(13, 13, 128, 128);
  plane.rotateX(-Math.PI / 2);
  const layer = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms: { ...uniforms, uDayMap, uNightMap, localToEarth: { value: new THREE.Matrix3() } },
    vertexShader: `
      varying vec3 ground;
      void main(){
        ground=position;
        vec2 p=position.xz;
        float ridges=sin(p.x*17.+sin(p.y*13.))*cos(p.y*19.-p.x*6.);
        ground.y=.028*ridges + .054*sin(p.x*4.7)*cos(p.y*7.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground,1.);
      }`,
    fragmentShader: `
      uniform float seconds, night, approach, altitude;
      uniform sampler2D uDayMap, uNightMap;
      uniform mat3 localToEarth;
      varying vec3 ground;
      float rand(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 q=floor(p),f=fract(p);
        f=f*f*f*(f*(f*6.-15.)+10.);
        return mix(mix(rand(q),rand(q+vec2(1,0)),f.x),mix(rand(q+vec2(0,1)),rand(q+1.),f.x),f.y);
      }
      void main(){
        // Keep the atlas within its regional resolution before entering cloud.
        float scale=1.+.65*(1.-smoothstep(1.42,2.35,altitude));
        vec3 v=normalize(localToEarth * vec3(ground.x*scale,10.,ground.z*scale));
        vec2 uv=vec2(.5-atan(v.z,v.x)/6.2831853,.5+asin(clamp(v.y,-1.,1.))/3.14159265);
        vec3 day=texture2D(uDayMap,uv).rgb;
        vec3 dark=texture2D(uNightMap,uv).rgb;
        vec3 n=normalize(cross(dFdx(ground),dFdy(ground)));
        float land=smoothstep(-.025,.06,day.g-day.b);
        vec3 color=mix(day*mix(1.05,.84+.46*dot(n,normalize(vec3(-.6,1.,.3))),land),
          .065*day+dark*1.65+vec3(.004,.012,.037),night);
        vec2 p=ground.xz*(3.2+altitude*2.)+vec2(seconds*.048,0.);
        // A simplified land cover palette takes over as imagery runs out
        // of resolution. Broad cloud banks drift below the brighter clouds.
        vec3 landTint=mix(vec3(.08,.24,.106),vec3(.51,.391,.175),smoothstep(.09,.37,day.r));
        vec3 tint=mix(vec3(.035,.146,.235),landTint,land);
        tint*=.84+.28*noise(ground.xz*39.)+.17*noise(ground.zx*123.);
        color=mix(color,tint,(1.-night)*.63*(1.-smoothstep(1.74,2.4,altitude)));
        vec2 low=ground.xz*3.5+vec2(seconds*.014,-.2*altitude);
        float bank=.72*noise(low)+.28*noise(low*2.3);
        float puff=.56*noise(p)+.26*noise(p*2.1)+.13*noise(p*4.3)+.05*noise(p*9.5);
        float edge=smoothstep(.45,.62,puff);
        float opacity=(.32*smoothstep(.44,.64,bank)+.83*edge)*smoothstep(.36,.97,approach);
        float shade=clamp(.89+.34*(puff-.5)+.18*(puff-noise(p+vec2(.06,.11))),.69,1.);
        color=mix(color,mix(vec3(.94,.97,1.),vec3(.105,.15,.25),night)*shade,min(.98,opacity));
        gl_FragColor=vec4(color,approach);
        #include <colorspace_fragment>
      }`
  }));
  layer.renderOrder = 9;
  return layer;
}

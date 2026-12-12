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
        mat2 twist=mat2(.8,.6,-.6,.8);
        p+=.45*vec2(noise(p*1.6),noise(p*1.8+16.));
        float cloud=0., weight=.467;
        for(int i=0;i<6;i++){
          cloud+=weight*noise(p);
          p=twist*p*2.12+3.4;
          weight*=.55;
        }
        float opacity=smoothstep(.31,.76,cloud)*smoothstep(0.,.55,approach);
        float vapor=1.-smoothstep(.01,.38,abs(altitude-1.87));
        color=mix(color,mix(vec3(.86,.94,1.),vec3(.10,.145,.24),night),min(.97,opacity*.86+vapor*.19));
        gl_FragColor=vec4(color,approach);
        #include <colorspace_fragment>
      }`
  }));
  layer.renderOrder = 9;
  return layer;
}

import * as THREE from 'three';

// The same repeatable 256 KiB noise volume drives the terrain grain and the
// cloud density field. Trilinear filtering keeps the ray samples continuous.
export function noiseVolume() {
  const size = 64;
  const data = new Uint8Array(size ** 3);
  let seed = 317;
  for (let i = 0; i < data.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    data[i] = seed >>> 24;
  }
  const texture = new THREE.Data3DTexture(data, size, size, size);
  texture.format = THREE.RedFormat;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.wrapS = texture.wrapT = texture.wrapR = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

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
      uniform int cloudSteps;
      uniform sampler2D uDayMap, uNightMap;
      uniform mat3 localToEarth;
      varying vec3 ground;
      uniform highp sampler3D grain;
      float field(vec3 p){
        return dot(vec4(texture(grain,p).r, texture(grain,p*2.13).r,
          texture(grain,p*4.37).r, texture(grain,p*9.1).r),vec4(.48,.28,.16,.08));
      }
      void main(){
        vec3 v=normalize(localToEarth * vec3(ground.x,10.,ground.z));
        vec2 uv=vec2(.5-atan(v.z,v.x)/6.2831853,.5+asin(clamp(v.y,-1.,1.))/3.14159265);
        vec3 day=texture2D(uDayMap,uv).rgb;
        vec3 dark=texture2D(uNightMap,uv).rgb;
        vec3 n=normalize(cross(dFdx(ground),dFdy(ground)));
        float land=smoothstep(-.025,.06,day.g-day.b);
        vec3 color=mix(day*mix(1.05,.84+.46*dot(n,normalize(vec3(-.6,1.,.3))),land),
          .065*day+dark*1.65+vec3(.004,.012,.037),night);
        // March from the base to the sunlit crown of the cumulus deck.
        // Perspective parallax separates wisps at different altitudes.
        vec3 drift=vec3(seconds*.003,0.,seconds*.0015);
        vec3 cloud=vec3(0.);
        float transmittance=1.;
        float cover=1.-smoothstep(.0,.21,abs(altitude-1.845));
        float shadow=field(vec3((ground.xz-vec2(.035,.024))*.172,.34)+drift);
        color*=1.-.32*smoothstep(.43,.61,shadow);
        for(int i=0;i<10;i++){
          if(i>=cloudSteps) break;
          float h=(float(i)+.5)/float(cloudSteps);
          vec3 pt=vec3(ground.xz*(.18-.032*h),.313+.055*h)+drift;
          float f=field(pt);
          float density=smoothstep(.485,.72,f-.51*(h-.49)*(h-.49)+.35*cover);
          float opacity=1.-exp(-density*11.7/float(cloudSteps));
          float sun=texture(grain,pt+vec3(-.004,-.005,.006)).r;
          float rim=clamp(.56+.9*(f-sun),.0,1.);
          vec3 lit=mix(vec3(.34,.47,.62),vec3(1.,.99,.965),clamp(.91*h+.42*rim,.0,1.));
          cloud=mix(cloud,lit,opacity);
          transmittance*=1.-opacity;
        }
        // Replace the map behind a dense cloud bank, never overlay an
        // enlarged satellite photo over rooftops in the arrival view.
        // Keep blue-grey self-shadow and relief even within the cloud.
        cloud*=mix(vec3(1.),vec3(.53,.69,.87)+.36*shadow,cover);
        float atlas=smoothstep(1.83,1.88,altitude);
        float veil=1.-(1.-atlas)*transmittance;
        color=(cloud*mix(vec3(1.),vec3(.095,.14,.25),night)+color*transmittance*atlas)/max(.001,veil);
        gl_FragColor=vec4(color,mix(approach,1.,smoothstep(1.68,1.82,altitude))*veil);
        #include <colorspace_fragment>
      }`
  }));
  layer.renderOrder = 9;
  return layer;
}

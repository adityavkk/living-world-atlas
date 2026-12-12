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

// The cloud deck is composited directly over the live globe. It needs
// no second atlas projection, and outlines stay registered at every pitch.
export function approachLayer(uniforms) {
  const plane = new THREE.PlaneGeometry(13, 13, 128, 128);
  plane.rotateX(-Math.PI / 2);
  const layer = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms,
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
      uniform float seconds, night, approach, altitude, reveal;
      uniform sampler2D atlas;
      uniform int cloudSteps;
      varying vec3 ground;
      uniform highp sampler3D grain;
      float field(vec3 p){
        return dot(vec4(texture(grain,p).r, texture(grain,p*2.13).r,
          texture(grain,p*4.37).r, texture(grain,p*9.1).r),vec4(.48,.28,.16,.08));
      }
      void main(){
        // March from the base to the sunlit crown of the cumulus deck.
        // Perspective parallax separates wisps at different altitudes.
        vec3 drift=vec3(seconds*.003,0.,seconds*.0015);
        vec3 cloud=vec3(0.);
        float transmittance=1.;
        float cover=1.-smoothstep(.0,.21,abs(altitude-1.845));
        float arrival=smoothstep(1.88,2.23,altitude);
        float shadow=field(vec3((ground.xz-vec2(.035,.024))*.172,.34)+drift);

        for(int i=0;i<10;i++){
          if(i>=cloudSteps) break;
          float h=(float(i)+.5)/float(cloudSteps);
          vec3 pt=vec3(ground.xz*(.18-.032*h),.313+.055*h)+drift;
          float f=field(pt);
          float density=smoothstep(.518,.747,f-.51*(h-.49)*(h-.49)+.029*cover-.087*arrival);
          float opacity=1.-exp(-density*7.4/float(cloudSteps));
          float sun=texture(grain,pt+vec3(-.004,-.005,.006)).r;
          float rim=clamp(.56+.9*(f-sun),.0,1.);
          vec3 lit=mix(vec3(.34,.47,.62),vec3(1.,.99,.965),clamp(.91*h+.42*rim,.0,1.));
          cloud=mix(cloud,lit,opacity);
          transmittance*=1.-opacity;
        }
        cloud*=mix(vec3(1.),vec3(.53,.69,.87)+.36*shadow,cover);
        float depth=1.-transmittance;
        vec3 color=cloud*mix(vec3(1.),vec3(.095,.14,.25),night)/max(.001,depth);
        // Clear the destination through an opening in the cloud deck.
        float radius=length(ground.xz+vec2(.09,-.13));
        float gap=(1.-smoothstep(.12,.78,radius))*(1.-smoothstep(1.72,2.025,altitude));
        float alpha=depth*(.88-.07*cover)*(1.-.81*gap);
        float fade=smoothstep(1.48,1.79,altitude)*(1.-smoothstep(2.09,2.35,altitude));
        alpha*=fade*min(1.,approach*3.);
        if(reveal<1.){
          // The opening follows the cloud density. Each ray sees either
          // the map or the district, with an opaque cloud at the boundary.
          vec2 uv=gl_FragCoord.xy/vec2(textureSize(atlas,0));
          float edge=.8*length(uv-.5)+.23*(shadow-.5)+.155*(depth-.5);
          float side=edge-mix(-.35,.915,reveal);
          float veil=1.-smoothstep(.0,.145,abs(side));
          vec3 mist=mix(vec3(.73,.83,.94),vec3(.07,.11,.21),night);
          color=mix(color,mist,veil*(1.-depth));
          alpha=mix(alpha,1.,veil);
          if(side>=0.){
            color=mix(texture2D(atlas,uv).rgb,color,alpha);
            alpha=1.;
          }
        }
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`
  }));
  layer.renderOrder = 12;
  return layer;
}

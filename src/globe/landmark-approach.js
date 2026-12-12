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
  const plane = new THREE.PlaneGeometry(2, 2, 96, 96);
  const layer = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms,
    vertexShader: `
      varying vec3 ground;
      void main(){
        // Project the full viewport onto the undulating cloud deck. Even
        // at a low pitch or on a very wide display it covers every corner.
        vec3 ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
        vec3 slope=ray/min(-.18,ray.y);
        vec2 p=cameraPosition.xz-slope.xz*cameraPosition.y;
        float ridges=sin(p.x*17.+sin(p.y*13.))*cos(p.y*19.-p.x*6.);
        float height=.028*ridges + .054*sin(p.x*4.7)*cos(p.y*7.);
        ground=cameraPosition+slope*(height-cameraPosition.y);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader: `
      uniform float seconds, night, approach, altitude, surface;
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
        float fade=smoothstep(1.48,1.79,altitude)*(1.-smoothstep(2.09,2.35,altitude));
        float alpha=depth*(.88-.07*cover)*fade*min(1.,approach*3.);
        // Broad blue hollows under the brighter ray-marched cloud tops
        // carry the parallax through the fully opaque part of the flight.
        float hollow=texture(grain,vec3(ground.xz*.048,.337)+drift).r;
        vec3 haze=mix(vec3(.095,.218,.44),vec3(.56,.74,.93),
          smoothstep(.22,.8,.56*hollow+.44*shadow));
        haze*=mix(vec3(1.),vec3(.065,.096,.18),night);
        if(surface>0.){
          vec2 uv=gl_FragCoord.xy/vec2(textureSize(atlas,0));
          vec3 sky=mix(haze,texture2D(atlas,uv).rgb,surface);
          color=mix(sky,color,alpha);
          alpha=1.;
        } else {
          // Only the local scene can show through the retreating mist.
          float mist=(1.+surface)*(1.-alpha);
          color=(color*alpha+haze*mist)/max(.0001,alpha+mist);
          alpha+=mist;
        }
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`
  }));
  layer.frustumCulled = false;
  layer.renderOrder = 12;
  return layer;
}

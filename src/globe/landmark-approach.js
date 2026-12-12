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
  const plane = new THREE.PlaneGeometry(2, 2);
  const layer = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms,
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader: `
      uniform float seconds, night, approach, altitude, surface;
      uniform sampler2D atlas;
      uniform int cloudSteps;
      varying vec3 ray;
      uniform highp sampler3D grain;
      void main(){
        // Intersect each layer at its own height. Nearby billows rush past
        // the camera and leave the ray as it descends below their tops.
        vec2 slope=ray.xz/min(-.22,ray.y);
        vec2 wind=vec2(.0019,-.0011)*seconds;
        float above=smoothstep(1.9,2.3,altitude);
        float stepSize=1./float(cloudSteps);
        vec3 scattered=vec3(0.);
        float transmission=1.;
        for(int i=0;i<10;i++){
          if(i>=cloudSteps) break;
          float h=(float(i)+.5)*stepSize;
          float range=cameraPosition.y-(.72+1.08*h);
          vec2 xz=cameraPosition.xz-slope*range;
          vec3 p=vec3(xz*.087+wind*(.5+.8*h),.31+.045*h);
          // Broad cumulus lobes with finer erosion at their edges. The
          // sample toward the sun shades the overlapping, leeward sides.
          float lobe=texture(grain,p).r;
          float f=.56*lobe+.25*texture(grain,p*2.19).r
            +.13*texture(grain,p*4.43).r+.06*texture(grain,p*9.73).r;
          float body=f-.65*(h-.51)*(h-.51)-.076*above;
          float density=smoothstep(.445,.692,body)*smoothstep(.025,.29,range);
          float opacity=1.-exp(-density*6.6*stepSize);
          float sun=texture(grain,p+vec3(-.006,-.004,.005)).r;
          float light=clamp(.12+.79*h+1.1*(lobe-sun),.0,1.);
          vec3 lit=mix(vec3(.165,.255,.417),vec3(1.,.985,.947),light);
          scattered=mix(scattered,lit,opacity);
          transmission*=1.-opacity;
        }
        float depth=1.-transmission;
        vec3 color=scattered*mix(vec3(1.),vec3(.095,.14,.25),night)/max(.001,depth);
        float clearSky=smoothstep(mix(2.09,2.,night),mix(2.35,2.68,night),altitude);
        float fade=smoothstep(1.56,1.825,altitude)*(1.-clearSky);
        float alpha=depth*.76*fade*min(1.,approach*3.);
        // Open the cloud around the destination first. Altitude drives
        // the dissolve and the same turbulent field shapes both edges.

        if(surface>0.){
          vec2 uv=night>.5 ? vec2(.5) : gl_FragCoord.xy/vec2(textureSize(atlas,0));
          vec3 map=night>.5 ? vec3(0.) : texture2D(atlas,uv).rgb;
          // Three applies the display tone curve when drawing the planet
          // to the canvas, but skips it for an intermediate render target.
          #ifdef TONE_MAPPING
            map=toneMapping(map);
          #endif
          float crest=texture(grain,vec3(slope*.068+wind,.337)).r;
          float radius=length((uv-.5)*vec2(1.16,1.));
          float t=surface+.18*(radius-.38)+.36*(crest-.5)+.12*(depth-.5);
          float fog=1.-smoothstep(.035,.32,abs(t-.5));
          // At night the change from lit windows to the wider road
          // network happens behind an unbroken layer of moonlit cloud.
          // Ramp in world space. Applying another smoothstep to the
          // eased surface value compressed the last billows into one frame.
          vec3 curl=vec3(slope*.093+wind+vec2(altitude*.19,-.095*altitude),.41+altitude*.09);
          float plume=.62*texture(grain,curl).r+.27*texture(grain,curl*2.1).r+
            .11*texture(grain,curl*4.7).r;
          float rim=.038*(plume-.5);
          float cover=smoothstep(1.738+rim,1.879,altitude)*
            (1.-smoothstep(1.891,2.007+rim,altitude));
          fog=mix(fog,cover,night);
          float high=night>.5 ? 0. : smoothstep(.39,.61,t);
          vec3 veil=mix(vec3(.19,.38,.62),vec3(.86,.91,.98),.23+.69*crest);
          veil*=mix(vec3(1.),vec3(.055,.094,.174)*(.26+1.58*smoothstep(.23,.78,plume)),night);
          float frost=(1.-alpha)*fog*mix(.77,1.,night);
          float sky=alpha+frost;
          float backdrop=high*(1.-sky);
          color=(color*alpha+veil*frost+map*backdrop)/max(.0001,sky+backdrop);
          alpha=sky+backdrop;
        }
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`
  }));
  layer.frustumCulled = false;
  layer.renderOrder = 12;
  return layer;
}

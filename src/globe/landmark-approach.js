import { shoreGLSL } from './tonkin-coast.js';
import { yamunaGLSL } from './river-courses.js';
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
      uniform float seconds, night, approach, altitude, surface, floodplain, limestoneBay, reachScale;
      uniform sampler2D atlas;
      uniform int cloudSteps;
      varying vec3 ray;
      uniform highp sampler3D grain;
      ${yamunaGLSL}
      ${shoreGLSL}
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
        float alpha=depth*.60*fade*min(1.,approach*3.);
        // Retain a view of the moonlit shoreline through the cloud gaps.
        float bayOpening=limestoneBay*mix(.77,1.,night);
        alpha*=1.-.4*bayOpening-.57*floodplain*(1.-night);
        // Open the cloud around the destination first. Altitude drives
        // the dissolve and the same turbulent field shapes both edges.

        if(surface>0. && (night<.5 || surface<1.)){
          vec2 uv=gl_FragCoord.xy/vec2(textureSize(atlas,0));
          vec3 map=texture2D(atlas,uv).rgb;
          // Three applies the display tone curve when drawing the planet
          // to the canvas, but skips it for an intermediate render target.
          #ifdef TONE_MAPPING
            map=toneMapping(map);
          #endif
          float crest=texture(grain,vec3(slope*.068+wind,.337)).r;
          float radius=length((uv-.5)*vec2(1.16,1.));
          float t=surface+.11*(radius-.38)+.22*(crest-.5)+.09*(depth-.5);
          float fog=1.-smoothstep(.035,.32,abs(t-.5));
          // Keep the road network visible through moving gaps in the
          // cloud. Ramp in world space to avoid easing the altitude twice.
          vec3 curl=vec3(slope*.093+wind+vec2(altitude*.19,-.095*altitude),.41+altitude*.09);
          float plume=.62*texture(grain,curl).r+.27*texture(grain,curl*2.1).r+
            .11*texture(grain,curl*4.7).r;
          float rim=.038*(plume-.5);
          float cover=smoothstep(1.738+rim,1.879,altitude)*
            (1.-smoothstep(1.891,2.007+rim,altitude));
          fog=mix(fog,cover,night);
          // Let the daylight view pass through several partially covered
          // frames as the mapped plain resolves into local buildings.
          float high=mix(smoothstep(.41,.69,t),smoothstep(1.81+rim,1.96+rim,altitude),night);
          if(limestoneBay>.5) {
            vec2 bay=cameraPosition.xz-slope*cameraPosition.y;
            float coast=tonkinShore(bay);
            float margin=1.-smoothstep(.0,.09,abs(coast));
            float arrival=smoothstep(1.837+rim,1.939+rim,altitude);
            high=arrival*(1.-.54*margin*(1.-smoothstep(1.89,1.957,altitude)));
            float shallows=smoothstep(-.28,.04,coast);
            vec3 sea=mix(vec3(.013,.084,.149),vec3(.04,.264,.258),shallows);
            vec3 land=mix(vec3(.043,.135,.051),vec3(.235,.337,.117),plume);
            vec3 cape=mix(sea,land,smoothstep(-.014,.022,coast));
            cape*=mix(vec3(1.),vec3(.12,.225,.38),night);
            map=mix(map,cape,(.32+.6*margin)*(1.-smoothstep(1.906,1.989,altitude)));
          }
          // Project the actual floodplain onto the cloud opening. Along
          // the approaching reach expose the terrain first, then the
          // roofs, with the perimeter still showing the regional fields.
          float reach=floodplain*(1.-night);
          if(reach>0.) {
            vec2 lot=cameraPosition.xz-slope*cameraPosition.y;
            float bank=abs(lot.y-yamuna(lot.x));
            float nearBank=1.-smoothstep(.10,.36,bank);
            float outskirts=smoothstep(.32,2.,length(lot));
            float edge=2.042+rim-.034*outskirts+.013*nearBank;
            high=smoothstep(edge-.066,edge+.071,altitude);
            // Keep the camera inside the far edge of the landscape.
            high=max(high,smoothstep(1.95,2.52,max(abs(lot.x),abs(lot.y)))*
                smoothstep(1.78,1.935,altitude));
            // Move along the chart's scale until the two cameras agree.
            // The apex stays fixed. The two arms open out from it, leaving
            // only one channel as the regional ink gives way to the bank.
            float retire=1.-smoothstep(2.097,2.14,altitude);
            float scale=min(5.,reachScale);
            float x=lot.x*scale;
            float z=(lot.y+.31)*scale-.31;
            float width=.074+.012*sin(x*13.)+.008*cos(x*22.)+.005*sin(x*34.);
            float trace=abs(z-yamuna(x));
            float spread=.009+.018*(scale-1.);
            float channel=1.-smoothstep(width-spread,width+spread,trace);
            // Keep the underlying orchards and settlements visible. A
            // de-saturated valley colour covers the retired river stroke.
            float grove=texture(grain,vec3(lot*.4,.26)).r;
            vec3 valley=mix(vec3(.164,.179,.069),vec3(.39,.30,.134),grove);
            float overbank=1.-smoothstep(.11,.54,min(bank,trace/scale));
            float wash=retire*(.25+.56*overbank);
            map=mix(map,valley,wash);
            map=mix(map,vec3(.036,.158,.191),channel*retire*(1.-smoothstep(7.,10.,abs(x))));
            float billow=1.-smoothstep(.0,.097,abs(altitude-2.119));
            alpha+=(1.-alpha)*billow*(.15+.3*plume);
            fog=1.-smoothstep(.0,.167,abs(altitude-1.986));
          }
          vec3 veil=mix(vec3(.19,.38,.62),vec3(.86,.91,.98),.23+.69*crest);
          veil*=mix(vec3(1.),vec3(.055,.094,.174)*(.26+1.58*smoothstep(.23,.78,plume)),night);
          float crossing=4.*high*(1.-high);
          float frost=(1.-alpha)*fog*mix(.44+.37*crossing,.76,night)*(.56+.55*smoothstep(.23,.72,plume));
          frost*=1.-.53*reach-.59*bayOpening;
          float sky=alpha+frost;
          float backdrop=high*(1.-sky);
          color=(color*alpha+veil*frost+map*backdrop)/max(.0001,sky+backdrop);
          alpha=sky+backdrop;
        }
        // Adapt to moonlight as the local shoreline emerges. Attenuate
        // just the remaining scene contribution, leaving the globe and
        // the cloud lighting alone on both the descent and the return.
        float shade=.36*night*smoothstep(0.,.4,approach)*(1.-alpha)
            *(1.-smoothstep(1.82,1.97,altitude));
        color=(color*alpha+vec3(.003,.008,.022)*shade)/max(.0001,alpha+shade);
        gl_FragColor=vec4(color,alpha+shade);
        #include <colorspace_fragment>
      }`
  }));
  layer.frustumCulled = false;
  layer.renderOrder = 12;
  return layer;
}

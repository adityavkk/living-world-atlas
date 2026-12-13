import { paris as parisFlight } from './harbour-flight.js';
import { shoreGLSL } from './tonkin-coast.js';
import { MAX_VALLEY_SCALE, YAMUNA_APPROACH, YAMUNA_REVEAL, yamunaGLSL, yamunaFields } from './river-courses.js';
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
      uniform float seconds, night, approach, altitude, surface, floodplain, limestoneBay, harbourRadius, porto, paris, valleyScale;
      uniform sampler2D atlas;
      uniform int cloudSteps;
      varying vec3 ray;
      uniform highp sampler3D grain;
      ${yamunaGLSL}
      ${yamunaFields}
      ${shoreGLSL}
      // The farm and orchard pattern remains available before any regional
      // texture arrives. Sample at the river's scale so the land and water
      // move together as the camera passes through the cloud deck.
      vec3 alluvium(vec2 lot, float bank) {
        vec2 q = mat2(.8,.6,-.6,.8)*lot;
        float cover=texture(grain,vec3(q*.049,.19)).r;
        float grove=texture(grain,vec3(q*.34,.45)).r;
        vec3 ground=cropFields(lot)*(.78+.27*cover+.22*grove);
        // Keep the wider valley visible between the cultivated reaches.
        float remote=smoothstep(1.8,9.,length(lot));
        // Shallow ridges and drainage lines in the wider plain. Use
        // the same world-space coordinates through every zoom level.
        vec3 relief=vec3(q*.17,.65);
        float facing=texture(grain,relief+vec3(.018,.012,0.)).r
                    -texture(grain,relief-vec3(.018,.012,0.)).r;
        ground*=1.+remote*clamp(facing*.82,-.33,.34);
        vec3 plain=mix(vec3(.23,.25,.13),vec3(.55,.41,.23),cover);
        ground=mix(ground,plain,remote*(.085+.16*grove));
        return mix(ground,vec3(.09,.173,.084)*(.68+.6*grove),1.-smoothstep(.09,.22,bank));
      }

      vec3 tonkinMoonlight(float coast,vec2 bay) {
        float shelf=smoothstep(-.32,.012,coast);
        float ridge=texture(grain,vec3(.14*bay,.48)).r;
        vec3 channel=vec3(.006,.042,.103)+vec3(.006,.049,.020)*shelf;
        vec3 cape=vec3(.027,.063,.082)*(.73+.62*ridge);
        float rim=smoothstep(-.011,.005,coast)*(1.-smoothstep(.005,.023,coast));
        cape+=vec3(.033,.049,.068)*rim*(.27+.73*ridge);
        return mix(channel,cape,smoothstep(-.006,.012,coast));
      }
      float moonlitCoast(float height){
        return .66*(1.-smoothstep(2.005,2.15,height));
      }

      void main(){
        float harbour=max(step(.5,harbourRadius),paris);
        // Intersect each layer at its own height. Nearby billows rush past
        // the camera and leave the ray as it descends below their tops.
        vec2 slope=ray.xz/min(-.22,ray.y);
        vec2 wind=vec2(.0019,-.0011)*seconds;
        float reach=floodplain*(1.-night);
        vec3 eye=cameraPosition/min(${MAX_VALLEY_SCALE.toFixed(1)},valleyScale);
        float above=smoothstep(1.9,2.3,altitude);
        float stepSize=1./float(cloudSteps);
        vec3 scattered=vec3(0.);
        float transmission=1.;
        for(int i=0;i<10;i++){
          if(i>=cloudSteps) break;
          float h=(float(i)+.5)*stepSize;
          float range=eye.y-(.72+1.08*h);
          vec2 xz=eye.xz-slope*range;
          // Rotate the volume over the plain. A straight vertical sample
          // through a column of voxels reads as a stationary shaft.
          vec2 plumeXZ=mix(xz,mat2(.8,.6,-.6,.8)*xz+vec2(.53*h,-.32*h),floodplain);
          vec3 p=vec3(plumeXZ*.087+wind*(.5+.8*h),.31+.045*h);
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
        float bayOpening=limestoneBay;
        // Leave the centre optically clear over the river and islands.
        // Wind-driven clouds still pass along the perimeter of the view.
        float centre=1.-smoothstep(.13,.61,length(slope-vec2(0.,.15)));
        alpha*=1.-(.76+.21*centre)*bayOpening-(.80+.19*centre)*reach;
        alpha*=1.-night*(.84+.13*centre);
        alpha*=1.-.93*harbour;
        // Open the cloud around the destination first. Altitude drives
        // the dissolve and the same turbulent field shapes both edges.

        if(surface>0. && (night<.5 || surface<1. || harbour>.5)){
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
          // A moving break in the cloud reveals neighbouring districts
          // in sequence, avoiding two street grids over the same roofs.
          if (night>.5 && harbour<.5 && limestoneBay<.5) {
            float front=.095*(plume-.5)+.092*(uv.y-.5);
            high=smoothstep(1.854+front,1.916+front,altitude);
          }
          if (harbour>.5) {
            // The footprint of the district, in metres on the banks,
            // stays fixed as the camera descends. Outside it we still
            // see the actual regional terrain, right up to the horizon.
            vec2 quay=eye.xz-slope*eye.y;
            if (paris>.5) {
              // Retain the actual gardens and bridges. Only their outer
              // blocks meet the chart until they subtend a few pixels.
              float district=length(quay*vec2(1.39,1.05));
              // Let individual streets reach into the next quarter.
              district+=.17*(texture(grain,vec3(quay*2.6,.48)).r-.5);
              // At Alma the mapped Seine starts curling east. Meet it
              // upstream of the turn, before it enters at the top edge.
              float alma=smoothstep(.35,.62,quay.x)*(1.-smoothstep(.02,.48,quay.y));
              // Feather in place over a broad range of camera heights. The
              // boundary used to sweep across the screen in a few frames.
              float border=1.29*(1.-smoothstep(1.66,1.899-.061*alma,altitude));
              // Let the outer rooftops dissolve into their lit streets
              // while the river bends still coincide on both layers.
              border+=night*(1.-alma)*.41*(1.-smoothstep(1.82,1.94,altitude));
              float edge=smoothstep(.59+border,1.38+border,district);
              // Retire all local detail over the same log-scale interval.
              // Moving a narrow radial boundary across the gardens
              // instead makes the tower vanish in just a few frames.
              float distant=smoothstep(${parisFlight.fadeStart},${parisFlight.fadeEnd},altitude);
              high=mix(edge,1.,distant);
            } else {
              float edge=length(quay)+.07*(plume-.5);
              // Keep the stone bridge sharp while the outer hillside
              // streets come into view along the banks of the Douro.
              float start=1.12;
              if(porto>.5) {
                edge=length(quay*vec2(1.22,.87))+.39*(texture(grain,vec3(quay*1.7,.32)).r-.5);
                start=.49;
              }
              // Follow the surveyed East River past the end of the
              // modelled waterfront while the camera is above New York.
              float outer=harbourRadius;
              if(porto<.5) {
                float east=smoothstep(.68,1.31,quay.x)*(1.-smoothstep(-.46,.03,quay.y));
                start-=.14+.11*east;
                outer-=.29*east;
              }
              float margin=smoothstep(start,outer,edge)*smoothstep(1.735,1.95,altitude);
              float distant=porto>.5 ? smoothstep(1.90,2.20,altitude) : smoothstep(2.115,2.232,altitude);
              high=mix(margin,1.,distant);
            }
            fog*=.08;
          }
          if(limestoneBay>.5) {
            vec2 bay=cameraPosition.xz-slope*cameraPosition.y;
            float coast=tonkinShore(bay);
            // Use one broad land/sea blend. Revealing a narrow strip of
            // terrain early produces a bright fringe around the shoreline.
            high=smoothstep(1.917+rim,2.153+rim,altitude);
            float shallows=smoothstep(-.33,.08,coast);
            vec3 sea=mix(vec3(.013,.084,.149),vec3(.039,.171,.194),shallows);
            vec3 land=mix(vec3(.043,.135,.051),vec3(.204,.302,.107),plume);
            vec3 cape=mix(sea,land,smoothstep(-.012,.032,coast));
            cape=mix(cape,tonkinMoonlight(coast,bay),night);
            float relief=mix(.76*(1.-smoothstep(2.01,2.13,altitude)),moonlitCoast(altitude),night);
            map=mix(map,cape,relief);
            fog*=.17;
          }
          // Project the actual floodplain onto the cloud opening. Along
          // the approaching reach expose the terrain first, then the
          // roofs, with the perimeter still showing the regional fields.
          if(reach>0.) {
            vec2 ground=eye.xz-slope*eye.y;
            float scale=valleyScale;
            vec2 lot=ground*scale;
            // Follow the wider valley beyond the two surveyed arms.
            float x=lot.x;
            float tail=x-clamp(x,-11.,11.);
            // Extend the surveyed reach along broad asymmetric bends. Filter
            // bank detail when it becomes narrower than a screen pixel.
            float arc=tail*(.234+.032*sin(.11*tail));
            float trunk=yamuna(clamp(x,-11.,11.))+.635*tail+
              1.25*sin(arc)+.59*sin(.48*tail+.61*sin(.25*tail));
            float bank=abs(lot.y-trunk);
            // From the first visible rooftops all the way to street
            // level the camera sees a single mesh. Only the surrounding
            // floodplain outside the model dissolves into distant fields.
            // Extend the outskirts along the surveyed roads. Retain the
            // riverside wall and gardens as the less dense wards take
            // their colour from the regional plain.
            float ward=agraWard(lot);
            float edge=length(lot*vec2(.9,1.))-.49*(ward-.45);
            float fringe=smoothstep(.59,2.68,edge)*smoothstep(1.72,1.944,altitude);
            high=max(fringe,smoothstep(2.253,${YAMUNA_REVEAL},altitude));
            // Draw the river directly in terrain coordinates. Perspective
            // comes from the moving eye alone, including on a slow network.
            // Establish the river at regional height, before buildings
            // can resolve. A missing inset uses exactly the same course.
            float reveal=1.-smoothstep(2.314,${YAMUNA_APPROACH},altitude);
            float width=.074+.012*sin(x*13.)+.008*cos(x*22.)+.005*sin(x*34.);
            width+=.0036*(scale-1.);
            float blur=max(.006+.002*scale,.54*fwidth(lot.y-trunk));
            float channel=1.-smoothstep(width-blur,width+blur,bank);
            float inner=1.-smoothstep(2.301,2.396,altitude);
            vec3 valley=alluvium(lot,bank);
            vec3 water=mix(vec3(.028,.129,.164),vec3(.063,.223,.233),smoothstep(.0,width,bank));
            // Keep relief and soil tones from the satellite at the outer
            // edge, blending out its coarser drainage before the bend.
            float terrainWeight=inner*mix(.87,1.,reveal);
            map*=1.-.32*inner;
            map=mix(map,valley,terrainWeight);
            map=mix(map,water,channel*reveal);
            color=mix(color,vec3(.75,.85,.97),.28);
            fog=smoothstep(1.02,2.4,edge);
          }
          vec3 veil=mix(vec3(.19,.38,.62),vec3(.86,.91,.98),.23+.69*crest);
          veil*=mix(vec3(1.),vec3(.055,.094,.174)*(.26+1.58*smoothstep(.23,.78,plume)),night);
          float crossing=4.*high*(1.-high);
          float frost=(1.-alpha)*fog*mix(.44+.37*crossing,.76,night)*(.56+.55*smoothstep(.23,.72,plume));
          frost*=1.-.92*reach-.84*bayOpening;
          frost*=1.-night*(.71+.17*centre);
          float sky=alpha+frost;
          float backdrop=high*(1.-sky);
          color=(color*alpha+veil*frost+map*backdrop)/max(.0001,sky+backdrop);
          alpha=sky+backdrop;
        }
        // Adapt to moonlight as the local shoreline emerges. Attenuate
        // just the remaining scene contribution, leaving the globe and
        // the cloud lighting alone on both the descent and the return.
        float shade=night*(1.-alpha)*mix(.36*smoothstep(0.,.4,approach)
            *(1.-smoothstep(1.82,1.97,altitude)),.15*smoothstep(1.08,1.93,altitude),bayOpening)*(1.-.83*harbour);
        color=(color*alpha+vec3(.003,.008,.022)*shade)/max(.0001,alpha+shade);
        gl_FragColor=vec4(color,alpha+shade);
        #include <colorspace_fragment>
      }`
  }));
  layer.frustumCulled = false;
  layer.renderOrder = 12;
  return layer;
}

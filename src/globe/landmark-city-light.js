import * as THREE from 'three';

// Floor spacing is in world units, counted downwards from the cornice.
// Keep windows, sills, plaster courses and trim in the same draw call as
// each block. Exclude upward-facing surfaces and fade below pixel size.
export function cityFacade(material, historic, windows) {
  material.customProgramCacheKey = () => historic ? 'plaster' : 'masonry';
  material.onBeforeCompile = shader => {
    shader.uniforms.lit = windows;
    shader.vertexShader = 'varying vec4 facade; varying vec2 wallSize;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', `#include <begin_vertex>
      float lengthX = length(instanceMatrix[0].xyz);
      float lengthZ = length(instanceMatrix[2].xyz);
      float span = abs(normal.x)>.5 ? lengthZ : lengthX;
      float height = length(instanceMatrix[1].xyz);
      float bays = max(1.,floor(.5+span*${historic?'56.':'91.'}));
      facade=vec4(uv.x*bays,(1.-uv.y)*height*${historic?'57.':'88.'},
        dot(instanceMatrix[3].xz,vec2(127.2,74.6)),1.-abs(normal.y));
      wallSize=vec2(uv.y,(1.-uv.y)*height);`);
    shader.fragmentShader = 'varying vec4 facade; varying vec2 wallSize; uniform float lit;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
      vec2 local = fract(facade.xy)-.5;
      vec2 px = max(fwidth(facade.xy),vec2(.001));
      vec2 edge = min(.65*px,vec2(.21));
      vec2 size = ${historic ? 'vec2(.132,.17)' : 'vec2(.216,.267)'};
      vec2 frame = 1.-smoothstep(size+.053-edge,size+.053+edge,abs(local));
      vec2 pane = 1.-smoothstep(size-edge,size+edge,abs(local));
      float resolved = facade.w*(1.-smoothstep(.44,1.4,max(px.x,px.y)));
      float detail = 1.-smoothstep(.026,.215,max(px.x,px.y));
      float glass = pane.x*pane.y*resolved;
      float trim = max(0.,frame.x*frame.y*resolved-glass);
      float mullion = (1.-smoothstep(.012,.027,abs(local.x)))*detail;
      float floorLine = (1.-smoothstep(.012,.027,abs(local.y+.47)))*detail;
      float sill = smoothstep(.07,.18,local.y);
      float shade = .62+.38*smoothstep(.0,.47,wallSize.x);
      float underEaves = 1.-.28*exp(-wallSize.y*396.);
      vec3 wall = diffuseColor.rgb * mix(1.,shade*underEaves,facade.w);
      wall *= 1.-.18*floorLine*resolved;
      wall = mix(wall,vec3(.075,.051,.039),trim*(1.-sill)*.62);
      wall += trim*sill*.18;
      float roll = fract(sin(dot(floor(facade.xyz),vec3(3.71,14.13,51.25)))*234.87);
      vec3 sky = mix(vec3(.021,.037,.062),vec3(.126,.214,.257),wallSize.x);
      vec3 reflection = sky*(.57+.67*roll)*(.63+.48*sill);
      diffuseColor.rgb = mix(wall,reflection,glass*(1.-.67*mullion));
      float occupied = smoothstep(.46,.52,roll);
      vec3 amber = mix(vec3(1.,.39,.098),vec3(1.,.79,.43),fract(roll*17.9));
      totalEmissiveRadiance += amber * occupied*lit*(glass*(1.-.69*mullion)*1.55+.16*trim);`);
  };
}

// The ground shader colours paths and roofs after reading vertex colours.
// Multiply contact shading afterwards so it survives the paving pass.
export const pavingDetail = `
  {
  vec2 slab = p*vec2(103.,189.);
  slab.x += .5*mod(floor(slab.y),2.);
  vec2 edge = abs(fract(slab+.5)-.5);
  vec2 pix = fwidth(p*vec2(103.,189.));
  float gap = min(edge.x,edge.y);
  float fade = 1.-smoothstep(.12,.72,max(pix.x,pix.y));
  float seam = 1.-smoothstep(.008,.032+max(pix.x,pix.y),gap);
  float variation = fract(sin(dot(floor(slab),vec2(51.26,27.3)))*1356.8)-.5;
  float hardscape = 1.-smoothstep(.015,.065,diffuseColor.g-diffuseColor.r);
  diffuseColor.rgb *= 1.+hardscape*fade*(.076*variation-.21*seam);
  }
`;

// Small screen-facing haloes and diffuse pools at the feet of real lamps.
// Restrict these to the night view, avoiding a screen-sized bloom buffer.
export function lampGlow(group, lamps, height, seaLevel, time) {
  if (!lamps?.length) return null;
  const points=[], pools=[], reflections=[];
  for (const [matrix] of lamps) {
    const e=matrix.elements, x=e[12], y=e[13], z=e[14];
    points.push(x,y,z);
    const grade = height(x,z);
    if (Number.isFinite(seaLevel) && y>seaLevel &&
        [[0,0],[0,0.032],[0,-0.032],[0.032,0],[-0.032,0]].some(([u,v])=>height(x+u,z+v)<seaLevel)) {
      reflections.push(x,y,z);
    }
    if (grade>=seaLevel && y-grade>0.009 && y-grade<0.06) pools.push(x,grade+0.0007,z);
  }
  const glows = new THREE.Group();
  glows.visible=false;
  group.add(glows);
  for (const [positions,ground] of [[points,false],[pools,true]]) {
    if (!positions.length) continue;
    const geometry = new THREE.InstancedBufferGeometry();
    const quad = new THREE.PlaneGeometry(1,1);
    geometry.index=quad.index;
    geometry.setAttribute('position',quad.attributes.position);
    geometry.setAttribute('center',new THREE.InstancedBufferAttribute(new Float32Array(positions),3));
    geometry.instanceCount=positions.length/3;
    const material = new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`
        attribute vec3 center;
        varying vec2 local;
        varying float falloff;
        void main() {
          local = position.xy * 2.;
          vec4 eye = modelViewMatrix*vec4(center,1.);
          falloff = 1.-smoothstep(.68,1.92,-eye.z);
          ${ground?'eye += modelViewMatrix*vec4(position.x*.052,0.,position.y*.052,0.);':'eye.xy += position.xy*.021; eye.z+=.0018;'}
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        varying vec2 local;
        varying float falloff;
        void main(){
          float r2=dot(local,local);
          float f=${ground?'exp(-4.6*r2)*.29':'exp(-5.*r2)*.29+exp(-46.*r2)*.58'};
          gl_FragColor=vec4(1.,.61,.22,falloff*f);
        }`
    });
    const light = new THREE.Mesh(geometry,material);
    light.frustumCulled=false;
    light.renderOrder=4;
    glows.add(light);
  }
  if (reflections.length) reflectedLamps(glows,reflections,seaLevel,time);
  return glows;
}

// Overlapping sprays on a single crown. Vertices touching along a facet
// receive identical displacement. The lower leaves sit in the crown's shade.
export function streetCanopy() {
  const source = new THREE.IcosahedronGeometry(1, 0).attributes.position;
  const vertices = [], colors = [], normals = [];
  for (let branch=0; branch<7; branch++) {
    const angle = branch * 2.4;
    const a = Math.cos(angle), b = Math.sin(angle);
    const spread = branch ? 0.53 : 0;
    const centerY = branch ? 0.27*Math.sin(angle*1.72) - 0.17 : 0.33;
    const radius = branch ? 0.53 : 0.74;
    for (let i=0; i<source.count; i++) {
      const u=source.getX(i), v=source.getY(i), w=source.getZ(i);
      const r = radius*(1+0.18*Math.sin(u*13+v*97+w*51+angle));
      const y = centerY + v*r;
      vertices.push(a*spread + (u*a-w*b)*r, y, b*spread + (w*a+u*b)*r);
      // Shade from the centre of each spray. Blend toward the axis of
      // the complete crown so adjacent branches share a canopy of light.
      const normal=new THREE.Vector3(u*a-w*b+.54*a,v+.71*y,w*a+u*b+.54*b).normalize();
      normals.push(normal.x,normal.y,normal.z);
      const light=0.84+0.41*y+0.11*a;
      colors.push(light*(1+0.11*y),light,light*0.94);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  return geometry;
}

// Mirror each quay lamp across the water and intersect the eye ray with
// the sea plane. Stretch the glint along that ray and break it into ripples.
// The depth buffer hides reflections on the land and on passing boats.
function reflectedLamps(group, points, sea, time) {
  const geometry = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1,1);
  geometry.index = quad.index;
  geometry.setAttribute('position',quad.attributes.position);
  geometry.setAttribute('lamp',new THREE.InstancedBufferAttribute(new Float32Array(points),3));
  geometry.instanceCount = points.length/3;
  const material = new THREE.ShaderMaterial({
    uniforms:{ sea:{value:sea}, seconds:time },
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 lamp;
      uniform float sea;
      varying vec2 local;
      varying float strength;
      void main() {
        float h = max(.001,lamp.y-sea);
        vec2 d = cameraPosition.xz-lamp.xz;
        float viewH = max(.001,cameraPosition.y-sea);
        vec2 anchor = lamp.xz + h*d/(viewH+h);
        vec2 dir = d/max(.001,length(d));
        local = position.xy*2.;
        float reach = clamp(h*length(d)/viewH,.014,.114);
        vec2 p = anchor + local.x*.014*vec2(-dir.y,dir.x)+dir*local.y*reach;
        strength = (1.-smoothstep(.61,1.63,length(d)))*smoothstep(0.,.024,viewH);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p.x,sea+.00017,p.y,1.);
      }`,
    fragmentShader:`
      varying vec2 local;
      varying float strength;
      uniform float seconds;
      void main(){
        float line = sin(41.*local.y+seconds*2.3+sin(19.*local.y-seconds));
        vec2 p = local+vec2(.16*line,0.);
        float w = exp(-dot(p*p,vec2(7.,3.)))*(.32+.68*smoothstep(.1,.81,line));
        gl_FragColor=vec4(1.,.6,.224,w*strength*.66);
      }`
  });
  const patch = new THREE.Mesh(geometry,material);
  patch.frustumCulled=false;
  patch.renderOrder=3;
  group.add(patch);
}

// Tiled planes use the long axis of each roof as the course direction.
// Scale in world units to preserve the tile size across the neighbourhood.
export function roofFinish(material, moonlight) {
  material.customProgramCacheKey = () => moonlight ? 'douro-tiles' : 'shingle-courses';
  material.onBeforeCompile = shader => {
    shader.vertexShader='varying vec2 courses;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`#include <begin_vertex>
      courses=position.zx*vec2(length(instanceMatrix[2].xyz),length(instanceMatrix[0].xyz))*vec2(720.,498.);`);
    shader.fragmentShader='varying vec2 courses;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>',`#include <color_fragment>
      vec2 footprint=fwidth(courses);
      float visible=1.-smoothstep(.23,1.07,max(footprint.x,footprint.y));
      vec2 tile=courses+vec2(.5*mod(floor(courses.y),2.),0.);
      float patina=fract(sin(dot(floor(tile),vec2(25.91,31.26)))*2510.7);
      float lip=smoothstep(.7,1.,fract(tile.y));
      float rib=cos(tile.x*6.28318);
      diffuseColor.rgb*=1.+visible*(.15*(patina-.5)-.31*lip+.084*rib);
      diffuseColor.rgb*=.95+.05*sin(1.52*tile.x)*sin(.37*tile.y);`);
    if (moonlight) {
      // Cool skylight on the pitched clay roof planes. Preserve the
      // differences between pale weathered tile and dark red ridges.
      shader.uniforms.afterDark = moonlight;
      shader.fragmentShader = 'uniform float afterDark;\n' + shader.fragmentShader.replace(
        '#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float skylight = .35+.65*max(0.,dot(inverseTransformDirection(normal,viewMatrix),
          normalize(vec3(-.85,.68,.25))));
        totalEmissiveRadiance += afterDark * skylight *
          (vec3(.004,.008,.018)+diffuseColor.rgb * vec3(.048,.105,.195));`);
    }
  };
}

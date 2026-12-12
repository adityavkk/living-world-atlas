// A small, deterministic botanical atlas. Each spray is a cutout of a
// compound branch. Mipmaps merge the leaves into one mass at a distance.
// Keep the source bytes, but let each landscape own its GPU resources.
import * as THREE from 'three';

const { sin, cos, hypot, abs, max, min, PI } = Math;
const size = 128;
const pixels = new Map();

function foliageMap(fern) {
  if (!pixels.has(fern)) {
    const data = new Uint8Array(size * size * 4);
    // Keep fringe colours in transparent texels. Otherwise linear sampling
    // and downsampling against black put an ink outline around every leaf.
    for (let k=0;k<data.length;k+=4) {
      data[k]=212; data[k+1]=225; data[k+2]=182;
    }
    // Taper the two halves of a blade separately, shading the underside of
    // the central vein. Coordinates are in texels with the stem at the foot.
    function blade(x, y, u, v, width, tint) {
      const dx = u-x, dy = v-y, length = hypot(dx,dy);
      for (let j=max(0,Math.floor(min(y,v)-width)); j<=min(size-1,max(y,v)+width); j++) {
        for (let i=max(0,Math.floor(min(x,u)-width)); i<=min(size-1,max(x,u)+width); i++) {
          const t = ((i-x)*dx+(j-y)*dy)/(length*length);
          if (t<=0 || t>=1) continue;
          const s = ((i-x)*dy-(j-y)*dx)/(length*width);
          if (abs(s)>sin(PI*t)**0.72) continue;
          const l = tint*(abs(s)<0.065 ? 1.2 : s>0 ? 0.96 : 0.77)*(0.84+0.16*t);
          const k = 4*(i+j*size);
          data[k] = min(255,231*l);
          data[k+1] = min(255,248*l);
          data[k+2] = min(255,190*l);
          data[k+3] = 255;
        }
      }
    }
    blade(64,-16,64,125,fern?1.8:2.8,0.69);
    for (const side of [-1,1]) {
      const count = fern ? 14 : 5;
      for (let i=0;i<count;i++) {
        const y = (fern?17:9)+i*97/count+side*2;
        const span = (fern?59:46)*(1-(y/135)**1.8)*(1+0.07*sin(i*9+side));
        const x = 64+side*span;
        const end = y+min(122-y,fern ? 12+span*0.16 : 22+span*0.18);
        if (!fern) {
          blade(64,y,x,end,1.6,0.63);
          for (let j=0;j<4;j++) {
            const t = 0.2+j*0.207;
            const a = 64+side*span*t, b=y+(end-y)*t;
            const tilt = j%2 ? -0.36 : 0.94;
            blade(a,b,a+side*(13+7*sin(i+j+side)),b+20*tilt,5.8+2*sin(i*j+side),0.96+0.15*cos(i-j*4));
          }
        }
        blade(fern?64:64+side*span*0.7,fern?y:y+(end-y)*0.7,
          fern?x:x+side*10,end+(fern?0:8),fern?4.4:7,1.13);
      }
    }
    blade(64,100,64,127,fern?4:8,1.13);
    pixels.set(fern,data);
  }
  const map = new THREE.DataTexture(pixels.get(fern),size,size);
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

// The stalks and little fans share a triangle stream. Vertex tints put the
// darkest greens at ground contact and pick up warm light along the tips.
function botanicalGeometry(kind,density) {
  const positions=[], colors=[], uv=[];
  const low=density<0.6;
  function point(p,t,u=0.5,v=0.4) {
    positions.push(...p);
    colors.push(t*(0.84+0.16*t),t,t*(1.12-0.18*t));
    uv.push(u,v);
  }
  function triangle(a,b,c,s,t,u) {
    point(a,s); point(b,t); point(c,u);
  }
  function strip(a,b,c,d,s,t,v=0,w=1) {
    point(a,s,0,v); point(b,s,1,v); point(c,t,1,w);
    point(a,s,0,v); point(c,t,1,w); point(d,t,0,w);
  }
  // Position relative to a shoot's radial axis and lateral axis.
  const radial=(a,r,h,f)=>[r*cos(a)-f*sin(a),h,r*sin(a)+f*cos(a)];
  if (kind==='leafSprays') {
    const n=low ? 7 : density<1 ? 10 : 13;
    for (let i=0;i<n;i++) {
      const a=i*2.39996;
      const y=(i+0.5)/n*1.84-0.9;
      const r=Math.sqrt(1-y*y);
      const w=(low?0.79:0.64)*(0.93+0.1*sin(i*6.9));
      // Sloped branch fans radiate from within the opaque core. Stagger
      // the tips in height and twist them around the shoot axis.
      const twist=0.21*cos(7*i);
      const start=s=>radial(a,0.45*r,0.51*y+twist*s,w*s*0.54);
      const tip=s=>radial(a,r*1.12+0.1*sin(i*9),1.08*y+twist*s+0.09,w*s);
      strip(start(-1),start(1),tip(1),tip(-1),0.77,1.32+0.29*y);
    }
    // Arch a second set over the crown, bridging exposed branch forks.
    for(let i=0;i<(low?2:4);i++) {
      const a=i*1.59+0.77;
      strip(radial(a,-0.33,0.84,-0.40),radial(a,-0.33,0.8,0.40),
        radial(a,0.88,0.71,0.44),radial(a,0.84,0.48,-0.48),0.91,1.54);
    }
  } else if (kind==='bracken') {
    for(let i=0;i<(low?5:8);i++) {
      const a=i*2.39996;
      const h=0.67+0.29*cos(i*2.08);
      const r=1.21-h*0.55;
      const shoot=(t,s)=>radial(a,t*r,h*(2.58*t-1.92*t*t)-0.067,s*(0.09+0.22*t));
      for (const [u,v] of [[0,0.54],[0.54,1]]) {
        strip(shoot(u,-1),shoot(u,1),shoot(v,1),shoot(v,-1),0.46+u,1.08+0.52*v,u,v);
      }
    }
  } else if (kind==='sedge') {
    for(let i=0;i<(low?6:11);i++) {
      const a=i*2.4, r=0.72+0.28*sin(i*6.7), h=1.3-r*0.65+0.14*cos(i*3);
      const b=radial(a,r*.43,h*.76,-0.047), c=radial(a,r*.43,h*.76,0.047);
      strip(radial(a,0.05,-0.13,-0.036),radial(a,0.05,-0.13,0.036),c,b,0.27,0.97);
      triangle(b,c,radial(a,r,h+0.14*sin(i*7.3),0.16),0.97,0.97,1.42);
    }
  } else if (kind==='buttress') {
    const crest=[[0,1,0],[0.33,0.35,0.018],[0.72,0.12,-0.046],[1,-0.064,0.015]];
    for(const s of [-1,1]) {
      const foot=crest.map(([x,,z])=>[x,-0.29,z+s*(0.15-0.115*x)]);
      for(let i=0;i<3;i++) strip(foot[i],foot[i+1],crest[i+1],crest[i],0.54,1.15);
    }
  } else if (kind==='woodBloom') {
    for (let i=0;i<3;i++) {
      const a=i*2.4, r=0.24+0.15*i, h=1-0.15*i;
      const stalk=radial(a,r,h,0);
      strip(radial(a,0,-0.07,-0.024),radial(a,0,-0.07,0.024),radial(a,r,h,0.014),radial(a,r,h,-0.014),0.17,0.37);
      const flower=(j,rise,span)=>stalk.map((p,k)=>p+radial(j,span,rise,0)[k]);
      for(let j=0;j<5;j++){
        const b=a+2*j*PI/5;
        const tip=flower(b,0.085,0.245);
        const left=flower(b-0.67,0.044,0.148),right=flower(b+0.67,0.044,0.148);
        triangle(stalk,left,tip,0.54,1,1.29);
        triangle(stalk,tip,right,0.54,1.29,1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.computeVertexNormals();
  return geometry;
}

// A single instanced mesh with shaded branch undersides, sagging tips
// and a broken snow line on each whorl. The trunk starts at ground level.
function snowFir(density) {
  const xyz=[], rgb=[];
  const sides=density<.6?8:14;
  function triangle(a,b,c,color) {
    xyz.push(...a,...b,...c);
    const shade=new THREE.Color(color);
    for(let i=0;i<3;i++) rgb.push(shade.r,shade.g,shade.b);
  }
  for(let j=0;j<5;j++) {
    const base=.12+j*.153;
    const w=1-j*.147;
    const edge=(k,cap)=>{
      const a=2*PI*k/sides+j*.71;
      const r=w*(k%2?.61:1)*(cap?.92:1);
      return [sin(a)*r,base+(k%2?.064:0)+(cap?.043:0),cos(a)*r];
    };
    for(let k=0;k<sides;k++) {
      const a=edge(k,false), b=edge(k+1,false);
      const c=edge(k,true),d=edge(k+1,true);
      triangle(a,b,c,0x2d5145);triangle(c,b,d,0x47645c);
      triangle(c,d,[0,min(1,base+.36),0],j===4?0xf5faff:0xc3d8e4);
      if(!j)triangle(b,a,[0,-.015,0],0x2c463f);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  g.computeVertexNormals();
  return {geometry:g,material:new THREE.MeshLambertMaterial({vertexColors:true}),castShadow:density>.6};
}

export function forestLayer(kind,density) {
  if(kind==='snowFir')return snowFir(density);
  if (!['leafSprays','bracken','sedge','buttress','woodBloom'].includes(kind)) return null;
  const geometry=botanicalGeometry(kind,density);
  const cutout=kind==='leafSprays'||kind==='bracken';
  const map=cutout?foliageMap(kind==='bracken'):null;
  const material=new THREE.MeshLambertMaterial({
    side:THREE.DoubleSide,vertexColors:true,map,alphaTest:cutout?0.32:0
  });
  if(map) material.addEventListener('dispose',()=>map.dispose());
  return {geometry,material,castShadow:false};
}

// Reuse the exact positions selected by plant(), including its view corridor.
// Low foliage is scattered independently in drifts that cross the clearance.
export function understory({put,height,density,sea,seaLevel,landmark,phase,kinds,habitat,random}) {
  const village=/gishora/i.test(landmark.name);
  const pasture=/cocora/i.test(landmark.name);
  const reeds=habitat.name==='mangrove'||habitat.name==='floodplain';
  const humid=habitat.crown==='canopy' || habitat.crown==='mangrove';
  const low=density<0.6;
  const pick=list=>list[Math.floor(random()*list.length)];
  const sprays=[];
  const yaw=new THREE.Matrix4();
  const taper=new THREE.Vector3(0.83,0.82,0.86);
  for (const name of ['rainCrown','umbrella','deciduous','crown']) for (const [matrix,color] of kinds.get(name)||[]) {
    const e=matrix.elements;
    const r=hypot(e[12],e[14]);
    // Wildlife and other miniature details can share the crown primitive.
    if (r<0.155 || r>0.34+density*0.55 || color.g<color.r || e[5]<0.003) continue;
    const fan=matrix.clone().multiply(yaw.makeRotationY(3*sin(e[12]*247+e[14]*510)));
    sprays.push([fan,color.clone().multiplyScalar(1.19)]);
    matrix.scale(taper);
    color.multiplyScalar(0.83);
  }
  if (sprays.length) kinds.set('leafSprays',sprays);

  for (const [matrix,color] of kinds.get('trunk')||[]) {
    const e=matrix.elements, x=e[12], z=e[14];
    if (e[5]<0.024 || abs(e[1])>0.0001 || hypot(x,z)>0.21+0.19*density) continue;
    const y=height(x,z);
    if (abs(e[13]-y-e[5]*0.324)>0.0005) continue;
    const start=phase+17*x+21*z;
    for (let j=0;j<(low?3:5);j++) {
      const a=start+j*2.4, span=e[5]*(0.16+random()*0.22);
      const rise=height(x+cos(a)*span,z-sin(a)*span)-y;
      if (abs(rise)>span*0.51) continue;
      // Shear along the length so the buried tip meets the sampled slope,
      // leaving the tall edge vertical against the bole.
      put('buttress',color,x,y,z,span,e[5]*(0.17+random()*0.21),e[0]*1.9,a);
      kinds.get('buttress').at(-1)[0].elements[1]=rise;
    }
  }

  const fernColors=humid ? [0x37793d,0x699b38,0x98b33d,0x27804a,0x63973f] :
    [0x557f3c,0x7e993e,0x70a442,0x557742];
  const grassColors=reeds ? [0x789939,0x597637,0x92a54e,0xb6b34d] :
    pasture||village ? [0x86aa4c,0xaabc54,0x719448,0x64883c] :
    [0x417641,0x55933b,0x6c973a,0x829f4a,0x629948];
  const flowers=reeds ? [0xe8c5ff,0xffeca1] : humid ? [0xfb813f,0xf9d756,0xffe8ae] :
    [0xffeb97,0xf1e9cb,0xb5a5ed];
  const inner=village ? 0.154 : reeds ? 0.094 : 0.046;
  for(let i=0;i<Math.floor((low?240:345)*density);i++) {
    const a=random()*2*PI, r=inner+random()**1.55*(0.61-inner);
    const u=r*cos(a), v=r*sin(a);
    const drift=0.58*sin(44*u+phase+sin(13*v))+0.42*cos(29*v-28*u);
    if (drift< -0.47) continue;
    const fern=!reeds && random()<(pasture||village?0.16:humid?0.62:0.38);
    const blossom=r<0.33 && random()<0.13 ? pick(flowers):null;
    const cover=fern?fernColors:grassColors;
    const n=2+Math.floor(random()*5);
    for (let j=0;j<n;j++) {
      const b=j*2.4+a, spread=0.009*Math.sqrt(j);
      const x=u+cos(b)*spread,z=v+sin(b)*spread,y=height(x,z);
      if (sea && y<seaLevel+0.00015 || y>habitat.line || hypot(x,z)<inner) continue;
      if (village && z>0 && abs(x)<0.028) continue;
      const small=0.46+0.54*THREE.MathUtils.smoothstep(r,0.068,0.19);
      const radius=(0.005+0.012*random())*small*(1+0.34*drift);
      const h=radius*(fern?1.04:reeds?1.03:pasture?0.64:0.82);
      put(fern?'bracken':'sedge',pick(cover),x,y,z,radius,h,radius*(0.76+0.35*random()),b);
      if(blossom && j<2) put('woodBloom',blossom,x,y,z,radius*0.47,h*1.22,radius*0.47,b);
    }
  }
}

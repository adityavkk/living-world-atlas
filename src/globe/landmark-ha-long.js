import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial, MathUtils } from 'three';

// Sheltered fishing coves on the northern shore. The cape reaches into
// the west side of the bay, leaving open channels between the islands.
const {sin,cos,hypot}=Math;
const {smoothstep}=MathUtils;
const beach=x=>-.516+.066*sin(8*x)+.043*cos(17*x)+.018*sin(31*x);
export function bayTerrain(x,z,datum) {
  const cape=-x-.64+.07*sin(z*9)+.064*cos(z*21)-.36*z;
  const shore=Math.max(beach(x)-z,cape);
  const ridge=.10+.086*sin(x*7.8-z*1.3)**2+.048*cos(z*13+x*12)+.017*sin(x*52+z*29);
  return datum-.038+.057*smoothstep(shore,-.036,.018)+ridge*smoothstep(shore,.068,.39);
}

export function bayWater(water,night) {
  const compile=water.onBeforeCompile;
  water.customProgramCacheKey=()=>'tonkin-shoals';
  water.onBeforeCompile=shader=>{
    compile(shader);
    shader.uniforms.bayNight=night;
    shader.fragmentShader='uniform float bayNight;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 bay=waterPoint.xz;
      float coast=-.516+.066*sin(8.*bay.x)+.043*cos(17.*bay.x)+.018*sin(31.*bay.x);
      float cape=-bay.x-.64+.07*sin(bay.y*9.)+.064*cos(bay.y*21.)-.36*bay.y;
      float shallow=smoothstep(-.43,.01,max(coast-bay.y,cape));
      float offshore=smoothstep(.54,1.82,cameraPosition.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.114,.158),
        (.17+.77*offshore)*(1.-.53*shallow));
    `).replace('#include <opaque_fragment>',`
      // A broken path of moonlight, displaced by the same ripples
      // that distort the reflected cliffs and fishing boats.
      vec3 eye=normalize(cameraPosition-waterPoint);
      vec3 moon=normalize(vec3(.6,.52,-.8));
      vec3 glint=reflect(-eye,normalize(vec3(.061*ripple,1.,.13*wave+.07*swell)));
      float shine=pow(max(0.,dot(glint,moon)),36.);
      outgoingLight+=bayNight*vec3(.31,.69,.86)*(.014+.035*shallow+
        shine*(.15+.64*smoothstep(.18,1.6,ripple+wave))*vis);
      #include <opaque_fragment>
    `);
  };
}

function shoreVillage(put,height,level) {
  for(let i=-13;i<=22;i++){
    const x=.032*i,z=beach(x)-.037;
    const y=height(x,z);
    if(y<=level+.003 || y>level+.054)continue;
    const a=Math.atan2(beach(x-.01)-beach(x+.01),.02);
    const h=.017+.008*sin(i*5);
    if(i%7!==2){
      put('house',i%3?0xeddbb1:0x79b2ab,x,y+h*.5-.005,z,.025,h+.01,.021,a);
      put('terrace',i%4?0xad5439:0x487487,x,y+h,z,.027,.003,.025,a);
    }
    if(i%6===0){
      put('terrace',0x875f3f,x,level+.005,z+.067,.009,.009,.086);
      put('hull',i%4?0x8b492e:0x28547b,x+.012,level+.004,z+.096,.006,.004,.021);
    }
  }
  // Sample both axes independently so the canopy does not form rows
  // along the ridges in the overhead part of the flight.
  let seed=11273;
  const unit=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<1680;i++){
    const x=2.7*(unit()-.5),z=.14-1.38*unit();
    const y=height(x,z);
    if(y<level+.032)continue;
    const r=.016+.021*unit();
    put('leaves',i%3?0x356548:0x597b3f,x,y+.009,z,r,r*1.23,r,i);
  }
}

// The channels between the limestone stacks stay open at every bearing.
// Build all outlying cliff faces in one batch, with their bases below water.
export function halongSeascape({group, put, seaLevel, quality, height}) {
  shoreVillage(put,height,seaLevel);
  const {sin, cos, PI} = Math;
  const positions=[], colors=[], indices=[], color=new Color();
  const profile=[[-.14,.83],[.035,.78],[.086,1],[.34,.93],[.59,.85],[.71,.78],[.80,.69],[.97,.37],[1,0]];
  function tower(x,z,r,h,seed) {
    const steps=18+quality*7;
    const lean=.45*sin(seed*21), aspect=.71+.28*cos(seed*4);
    for(let i=0;i<steps;i++){
      const angle=i*2*PI/steps;
      const crag=1+.16*sin(3*angle+seed)+.12*cos(5*angle-seed)+.061*sin(11*angle+seed);
      const ridge=.61+.25*sin(2*angle+seed)+.127*cos(7*angle);
      const stratum=sin(13*angle+seed)*.075;
      const start=positions.length/3;
      for(let j=0;j<profile.length;j++) {
        const [v,w]=profile[j], k=start+j;
        const cleft=.14*Math.pow(.5+.5*cos(11*angle+seed),3);
        const radius=r*w*crag*(1+.116*sin(seed+5*j+7*angle)-cleft);
        const u=x+r*v*lean+cos(angle)*radius;
        const t=z+sin(angle)*radius*aspect;
        const y=seaLevel+h*(v+v*w*(.12*cos(3*angle+seed)+stratum));
        positions.push(u,y,t);
        const green=v>ridge;
        color.setHex(green ? (v>.9 ? 0x407445 : 0x27533e) : v<.09 ? 0x374750 : 0x879395);
        color.multiplyScalar(.97+.33*cos(5*angle+seed)+stratum+.12*sin(3*j+angle)-cleft*3);
        colors.push(color.r,color.g,color.b);
        if(j){
          const b=k+(i===steps-1?1-steps:1)*profile.length;
          indices.push(k-1,k,b-1);
          if(w)indices.push(b-1,k,b);
        }
        if(green && v>=.8 && w && (i+j)%2===0) {
          const b=.157*r*(1+.43*sin(i+seed));
          put('leaves',j===7?0x517e39:0x255c3c,u-.29*b*cos(angle),y-.08*b,t-.29*b*sin(angle),b,b*.82,b,angle);
        }
      }
    }
  }
  for(let i=0;i<28;i++) {
    const a=i*2*PI/28+.027*sin(i*23);
    const d=.92+.31*sin(i*5)+.13*cos(i*17);
    const x=d*sin(a),z=d*cos(a);
    // Leave the foreground channel open towards the junk.
    if((z>.08 && d<.89) || height(x,z)>seaLevel+.04)continue;
    const r=.087+.038*cos(8*i), h=.134+.078*sin(4*i);
    tower(x,z,r,h,i+1);
    if(i%3!==0)tower(x+.93*r,z-.23*r,r*.68,h*.64,i+3.6);
  }
  tower(-.341,-.242,.086,.165,9);
  tower(-.287,-.203,.051,.084,11);
  tower(.354,-.308,.097,.145,8);
  const rock=new BufferGeometry();
  rock.setAttribute('position',new Float32BufferAttribute(positions,3));
  rock.setAttribute('color',new Float32BufferAttribute(colors,3));
  rock.setIndex(indices);
  rock.computeVertexNormals();
  const stone=new MeshStandardMaterial({vertexColors:true,roughness:.96});
  // Keep weathering in object space, with no periodic layer lines.
  // The rough joint colours interpolate along each vertical facet.
  stone.flatShading=true;
  const stacks=new Mesh(rock,stone);
  stacks.receiveShadow=true;
  group.add(stacks);

  // Linked pontoons with timber pens, painted cabins and narrow roof eaves.
  for(let i=0;i<7;i++) {
    const x=i<4?-.232:.218, z=(i%4)*.038-.095+(i<4?0:.08);
    put('terrace',0x846341,x,seaLevel+.001,z,.029,.002,.035);
    put('terrace',0x997950,x+.015,seaLevel+.001,z,.004,.002,.04);
    put('terrace',i%2?0x458797:0xe3c691,x,seaLevel+.006,z,.018,.009,.014);
    for(const side of [-1,1])put('terrace',i%3?0x397189:0xb85034,x+side*.005,
      seaLevel+.012,z,.011,.001,.019,0,-side*.36);
    put('terrace',0x2a3944,x,seaLevel+.006,z+.0071,.005,.008,.001);
    for(const k of [-1,0,1])put('terrace',0xb7935e,x+k*.012,seaLevel+.0015,z-.024,.002,.001,.013);
  }
}

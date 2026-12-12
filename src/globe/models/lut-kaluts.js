import { BufferGeometry, Color, Float32BufferAttribute, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import { addCyl } from './primitives.js';
import { terrainStrips } from './nature-relief.js';

const { sin, cos, min, max, abs, hypot, exp } = Math;
const { smoothstep } = MathUtils;

// Geometric cross-section of a Kalut. A wind-scoured recess separates the
// steep upper walls from a flaring apron. The fourth column picks the bed
// exposed between this point and the next one around the ridge.
const profile = [
  [-1,0,0,'sandLight'],[-.71,.105,.09,'ochrePlaza'],[-.49,.22,.42,'adobe'],
  [-.42,.36,.86,'roseStone'],[-.45,.39,.76,'adobe'],[-.46,.57,.81,'sandstone'],
  [-.41,.62,.93,'adobe'],[-.31,.86,.9,'sandstone'],[-.31,.94,.7,'ochrePlaza'],
  [-.25,.99,.29,'sandstone'],[.08,1,.14,'sandstone'],[.24,.96,.45,'ochrePlaza'],
  [.28,.9,.63,'adobe'],[.34,.71,.79,'sandstone'],[.39,.67,.83,'adobe'],
  [.45,.4,.95,'roseStone'],[.41,.36,.86,'adobe'],[.5,.21,.47,'ochrePlaza'],
  [.72,.093,.2,'sandLight'],[1,0,0]
];
const lightProfile = [0,2,4,7,9,11,13,15,17,19].map(i=>profile[i]);

function sections(x,z,span,width,height,seed,steps,cross,base,emit) {
  const beds=cross.slice(0,-1).map(p=>p[3]);
  let previous;
  for(let i=0;i<=steps;i++) {
    const t=i/steps;
    const v=z+span*t;
    const windward=smoothstep(t,0,.16);
    const tail=1-smoothstep(t,.55,.995);
    const ribs=sin(seed+t*31)+.6*cos(seed*8-t*71)+.29*sin(t*115+seed*3);
    const nick=(center,s)=>exp(-(((t-center)/s)**2));
    const saddle=1-.43*nick(.325+.089*cos(seed),.039)-.32*nick(.59+.05*sin(seed),.033);
    const crest=(.87+.067*ribs+.084*cos(seed*3+17*t))*saddle;
    const h=height*crest*windward*tail;
    const spine=x+width*(.081*sin(11*t+seed)+.043*sin(25*t+seed*1.9));
    const w=width*(.24+.76*(windward*tail)**.38)*(1+.051*ribs);
    const row=cross.map(([side,y,groove])=>{
      const flute=.124*sin(51*t+seed*7+side*3+y)+.059*sin(93*t+side*5-y*2);
      const u=spine+w*(side+groove*flute+.083*y*sin(seed));
      const lift=y*(1+.036*sin(12*t+4*y+side)+.024*cos(33*t+seed+side*2));
      return [u,base(u,v)+h*lift,v];
    });
    if(previous)emit(previous,row,beds,true);
    previous=row;
  }
}

// The ridges are separate on the windward end. On several lanes a
// second, detached remnant preserves the stratigraphy of the parent fin.
export function lutKaluts(ctx) {
  addCyl(ctx,.144,.15,.014,ctx.hi?36:18,'sandLight');
  const skin=terrainStrips(ctx,'kaluts_'+ctx.hi);
  const crests=[
    [-109,-75,59,17,42],[-108,-4,71,17,53],
    [-69,-105,151,22,92],[-67,43,60,18,45],
    [-18,-131,195,26,134],[-17,50,78,19,68],
    [36,-121,83,22,103],[36,-25,129,24,87],
    [84,-95,152,18,65],[84,52,41,11,31],[117,-47,95,11,35]
  ];
  for(const [j,[x,z,l,w,h]] of crests.entries()){
    const steps=max(ctx.hi?21:13,Math.round(l/(ctx.hi?3:6)));
    sections(x/1000,z/1000,l/1000,w/1000,h/1000,1.19*j,steps,
      ctx.hi?profile:lightProfile,()=>.0125,skin.join);
  }
  skin.finish();
}

// One continuous field, including on the other side of the camera.
// Low-cost fore- and background fins share a single vertex-coloured mesh.
function field({group,height,density,random}) {
  const positions=[],colors=[];
  const palette={sandLight:0xe8b66c,ochrePlaza:0xd89d54,adobe:0xb77340,
    sandstone:0xd89252,roseStone:0x9d5235};
  const color=new Color();
  function join(a,b,beds){
    for(let i=0;i<beds.length;i++){
      positions.push(...a[i],...b[i],...a[i+1],...b[i],...b[i+1],...a[i+1]);
      color.setHex(palette[beds[i]]);
      for(let k=0;k<6;k++)colors.push(color.r,color.g,color.b);
    }
  }
  for(let lane=-13;lane<=13;lane++){
    const x=lane*.089+.008*sin(lane*7.3);
    for(let z=-1.37+random()*.2;z<1.24;){
      const length=.12+random()*.28;
      const v=z;
      z+=length+.019+random()*.07;
      if(abs(x)<.2&&v<.26&&v+length>-.17)continue;
      const y=.034+random()**1.5*.123;
      const r=hypot(x,v+length*.5);
      const span=y*(.73+.38*smoothstep(r,.35,1.1));
      const steps=r<.54?19:density<.6?6:10;
      sections(x,v,length,.026+.022*random(),span,random()*5,steps,lightProfile,
        (u,b)=>height(u,b)-.002,join);
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const mesh=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.94}));
  mesh.receiveShadow=true;
  mesh.castShadow=true;
  group.add(mesh);
}

const sand=new Color(0xe1ab66),silt=new Color(0xc28950);
export function lutField(level) {
  return {
    yaw:.51,tilt:14,
    relief(x,z,waves){
      const r=hypot(x,z);
      return level+.00012+smoothstep(r,.105,.36)*(.007+.004*waves+.002*cos(x*69+z*4))+
        smoothstep(r,.64,1.65)*(.054+.03*waves);
    },
    tint(t,x,z){
      t.copy(sand).lerp(silt,.38+.21*cos(71*x+sin(13*z))+.15*sin(147*x+6*z));
    },
    populate:field
  };
}

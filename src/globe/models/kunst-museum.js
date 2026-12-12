import { addBox } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

const finishes=new WeakMap();

// Confine the polished aggregate finish to this facade. The original
// pitchTar material is shared by other sites and the globe's colour batch.
function honedStone(base) {
  if(finishes.has(base)) return finishes.get(base);
  const mat=base.clone();
  mat.defaultAttributeValues=base.defaultAttributeValues;
  mat.color.setHex(0x373d43);
  mat.roughness=.19;
  mat.customProgramCacheKey=()=> 'vaduz-honed-stone';
  mat.onBeforeCompile=shader=>{
    const varying='varying vec3 vMuseumPoint; varying vec3 vMuseumNormal;\n';
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvMuseumPoint=position; vMuseumNormal=normalMatrix*normal;');
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 vRockEye=normalize(vViewPosition);
      vec3 vRockSky=reflect(-vRockEye,normalize(vMuseumNormal));
      vec2 vChips=vec2(vMuseumPoint.x+vMuseumPoint.z,vMuseumPoint.y)*1780.;
      float vRockSeed=fract(sin(dot(floor(vChips),vec2(32.313,41.09)))*2727.33);
      float vChip=(1.-smoothstep(.12,.39,length(fract(vChips)-.5)))*step(.65,vRockSeed);
      float vResolved=1.-smoothstep(.65,2.2,length(fwidth(vChips)));
      float vRockHorizon=smoothstep(-.42,.12,vRockSky.y+.045*sin(vRockSky.x*38.));
      diffuseColor.rgb*=.8+.48*vRockHorizon+.8*vResolved*vChip;
      diffuseColor.rgb+=vRockHorizon*vec3(.018,.023,.029);
    `);
  };
  finishes.set(base,mat);
  return mat;
}

// Compact sans-serif letters cut from a single strip mesh. Keep the sign
// above the entrance visible even when the collection level is unlit.
function museumLetters(ctx) {
  const strokes={
    K:[[0,0,0,6],[0,2.4,4,6],[1.4,3.6,4,0]],
    U:[[0,6,0,1],[0,1,1,0],[1,0,3,0],[3,0,4,1],[4,1,4,6]],
    N:[[0,0,0,6],[0,6,4,0],[4,0,4,6]],
    S:[[4,6,0,6],[0,6,0,3],[0,3,4,3],[4,3,4,0],[4,0,0,0]],
    T:[[0,6,4,6],[2,6,2,0]],
    M:[[0,0,0,6],[0,6,2,2.8],[2,2.8,4,6],[4,6,4,0]],
    E:[[0,0,0,6],[0,6,4,6],[0,3,3,3],[0,0,4,0]]
  };
  const letters=terrainStrips(ctx,'vaduzLetters');
  for(const [j,key] of [...'KUNSTMUSEUM'].entries()) {
    for(const [a,b,c,d] of strokes[key]) {
      const dx=c-a,dy=d-b,k=.43/Math.hypot(dx,dy);
      const row=(x,y)=>[-1,1].map(s=>[(j*6.1+x-3+s*dy*k)/1000,(51+y-s*dx*k)/1000,.006]);
      letters.join(row(a,b),row(c,d),['windowAmber']);
    }
  }
  letters.finish();
}

export function kunstmuseum(ctx) {
  const {slab,round,oval,truss}=waterside(ctx);
  const stone=(x,z,y,w,d,h)=>{
    const part=addBox(ctx,w/1000,h/1000,d/1000,'pitchTar',x/1000,y/1000,z/1000);
    if(ctx.hi) part.material=honedStone(part.material);
  };
  stone(30,-37,39,133,85,49);
  stone(30,-49,14,133,61,25);
  for(const s of [-1,1]) stone(30+s*60,-6,14,13,23,25);
  slab(30,-37,88,134,86,1.6,'ironDark');
  slab(30,-37,89.6,127,79,1,'basalt');
  for(const z of [-61,-37,-13]) {
    slab(30,z,90.6,98,13,1.5,'ironDark');
    slab(30,z,92,96,11,1,'steel');
    if(ctx.hi) for(let j=-5;j<=5;j++) slab(30+j*8,z,93,.9,11,.6,'titanium');
  }
  // Deep amber reveal, blue-grey reflected glazing and twin entrance leaves.
  slab(30,-7,37,107,24,2,'ironBronze');
  slab(30,3,36.7,106,1.2,.7,'windowAmber');
  slab(30,-6,14,107,24,1,'graniteLt');
  for(let i=-4;i<=4;i++) {
    const x=30+i*11.7;
    slab(x,-5,15,11.6,2,21,i%3?'slateRoof':'operaGlass');
    slab(x,-3.5,17,10.2,1,15,i===0||i===-1?'operaGlass':i%3?'glassSky':'windowAmber');
    slab(x-5.6,-3,15,1,3,22,'titanium');
    slab(x,-3,33,10.3,1,2,'windowAmber');
    if(i===-1||i===0) slab(x+(i?4:-4),-2,20,.7,1,8,'titanium');
  }
  slab(24,2,34,28,12,1,'titanium');
  museumLetters(ctx);
  for(const [x,z,jacket,pace] of [[-23,12,'slateBlue',1],[-15,17,'vermilion',-1],[60,70,'ochrePlaza',1],
    [-39,79,'emerald',-1],[47,9,'ironDark',1],[51,12,'whitewash',-1],[-4,92,'slateRoof',1],[69,49,'crimson',-1]]) {
    round(x,z,21,2.4,6,jacket,1.8);
    oval(x,z,29,1.7,1.6,2,'adobe');
    oval(x,z-.3,30,1.8,1.7,1.2,'woodDark');
    for(const s of [-1,1]) {
      truss([x+s,z,22],[x+s*1.4,z+s*pace*1.8,15],1.45,1.5,'ironDark');
      truss([x+s*2,z,26],[x+s*2.6,z-s*pace*1.4,21],1.2,1.4,jacket);
    }
  }
}

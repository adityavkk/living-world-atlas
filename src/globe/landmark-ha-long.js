import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial, MathUtils } from 'three';

import { beach, shoreOffset, shoreGLSL } from './tonkin-coast.js';
const {sin,cos,hypot}=Math;
const {smoothstep}=MathUtils;
export function bayTerrain(x,z,datum) {
  const shore=shoreOffset(x,z);
  const ridge=.10+.086*sin(x*7.8-z*1.3)**2+.048*cos(z*13+x*12)+.017*sin(x*52+z*29);
  return datum-.038+.057*smoothstep(shore,-.036,.018)+ridge*smoothstep(shore,.068,.39);
}

// The steep waterline can cross a grid cell twice. Clip its narrow
// apron to the same analytic shore as the aerial chart and shoals,
// keeping the real relief and the submerged channels for the camera.
export function bayShore(shader, datum) {
  shader.uniforms.tideLine={value:datum};
  shader.vertexShader='uniform float tideLine;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>', `#include <begin_vertex>
    transformed.y=max(transformed.y,tideLine+.0008);`);
  shader.fragmentShader=shoreGLSL+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float beachDistance=tonkinShore(terrainXZ);
    if(beachDistance<0.)discard;
    float beachEdge=smoothstep(.003,.026,beachDistance);
    diffuseColor.rgb=mix(vec3(.54,.443,.26),diffuseColor.rgb,beachEdge);
  `);
}

export function bayWater(water,night) {
  const compile=water.onBeforeCompile;
  water.customProgramCacheKey=()=>'tonkin-shoals';
  water.onBeforeCompile=shader=>{
    compile(shader);
    shader.uniforms.bayNight=night;
    shader.fragmentShader=shoreGLSL+'uniform float bayNight;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 bay=waterPoint.xz;
      float inlet=tonkinShore(bay);
      float shallow=smoothstep(-.23,.01,inlet);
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
      // Compress the grazing specular lobe before adding the rippled
      // moon path. As the camera levels, allow the boat reflections back.
      float aerial=smoothstep(.28,1.36,cameraPosition.y);
      vec3 tide=outgoingLight/(1.+outgoingLight*mix(1.8,6.8,aerial));
      tide*=mix(vec3(.84,.86,1.),vec3(.46,.39,.76),aerial);
      // Moonlight caught on the shelf separates the capes from the
      // channels at high angles, without a specular flash at the horizon.
      tide+=aerial*(vec3(.002,.010,.021)+vec3(.004,.026,.024)*shallow);
      outgoingLight=mix(outgoingLight,tide,bayNight);
      outgoingLight+=bayNight*(1.-.84*aerial)*vec3(.31,.69,.86)*(.014+.035*shallow+
        shine*(.15+.64*smoothstep(.18,1.6,ripple+wave))*vis);
      #include <opaque_fragment>
    `);
  };
}

function shoreVillage(put,height,level) {
  for(let i=-17;i<=27;i++){
    const x=.032*i,z=beach(x)-.037;
    const y=height(x,z);
    if(y<=level+.003 || y>level+.054)continue;
    const a=Math.atan2(beach(x-.01)-beach(x+.01),.02);
    const h=.017+.008*sin(i*5);
    if(i%7!==2){
      put('house',i%3?0xeddbb1:0x79b2ab,x,y+h*.5-.005,z,.025,h+.01,.021,a);
      put('terrace',i%4?0xad5439:0x487487,x,y+h,z,.027,.003,.025,a);
    }
    if(i%3===0) {
      const u=x+.014*sin(a),v=z+.014*cos(a);
      put('trunk',0x665740,u,y+.008,v,.001,.018,.001);
      put('streetlight',0xffcf83,u,y+.017,v,.0036,.003,.0036);
    }
    if(i%6===0){
      put('terrace',0x875f3f,x,level+.005,z+.067,.009,.009,.086);
      put('streetlight',0xffcf83,x,level+.011,z+.104,.003,.004,.003);
      put('hull',i%4?0x8b492e:0x28547b,x+.012,level+.004,z+.096,.006,.004,.021);
    }
  }
  // Sample both axes independently so the canopy does not form rows
  // along the ridges in the overhead part of the flight.
  let seed=11273;
  const unit=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<1680;i++){
    const x=2.9*(unit()-.5),z=i%4===0?.23+.98*unit():.10-1.38*unit();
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
    const steps=r<.04?8:r<.08?12+quality*2:18+quality*5;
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
  // The partly submerged ridges run in groups along the coast. Keep a
  // lane to the junk from the south, and a second east-west ferry route.
  const ridges=[
    [-1.33,-.07,.11,.155],[-1.14,-.09,.068,.097],[-1.03,.045,.10,.086],
    [-.92,.101,.06,.09],[-.85,.153,.048,.094],[-.77,.21,.041,.054],
    [-.879,-.117,.059,.092],[-.64,-.102,.11,.149],[-.475,-.034,.043,.078],
    [-.405,-.161,.067,.149],[-.30,-.14,.047,.083],[-.34,.009,.043,.047],
    [-.785,.384,.054,.053],[-.669,.456,.051,.086],[-.604,.552,.068,.065],
    [-.555,.648,.04,.048],[-.461,.605,.059,.069],[-.351,.748,.067,.09],
    [-.479,.366,.074,.075],[-.354,.305,.059,.055],[-.282,.271,.036,.045],
    [-.264,.53,.078,.069],[-.153,.639,.041,.043],[-.132,.849,.05,.078],
    [-.063,.466,.034,.037],[-.036,.381,.027,.028],
    [.292,-.266,.074,.15],[.435,-.331,.101,.181],[.579,-.39,.046,.083],
    [.711,-.349,.082,.155],[.816,-.395,.039,.095],[.978,-.441,.053,.087],
    [1.177,-.251,.12,.206],[1.039,-.158,.07,.157],[.904,-.053,.063,.109],
    [.795,.046,.052,.07],[.651,.119,.07,.094],[.522,.107,.043,.05],
    [.374,.155,.045,.042],[.448,.203,.027,.025],
    [.477,.376,.054,.067],[.543,.469,.038,.042],[.59,.571,.07,.06],
    [.731,.496,.057,.058],[.802,.402,.079,.078],[.91,.31,.066,.111],
    [1.028,.201,.047,.073],[1.14,.123,.076,.094],[1.278,.142,.118,.149],
    [.964,.74,.059,.077],[1.043,.813,.104,.118],[.436,.868,.062,.057]
  ];
  let count=0;
  function islet(x,z,r,h,seed) {
    if(shoreOffset(x,z)>-r*.68)return;
    tower(x,z,r,h,seed);
    count++;
  }
  ridges.forEach(([x,z,r,h],i)=>{
    islet(x,z,r,h,i+1);
    const angle=i*2.4;
    if(r>.05) islet(x+1.02*r*cos(angle),z+.94*r*sin(angle),r*.59,h*.64,i+3.6);
    if(r>.065 && quality>0) islet(x-1.37*r*cos(angle),z-1.25*r*sin(angle),r*.32,h*.31,i+1.8);
  });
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
  stacks.name='Tonkin limestone ridges';
  stacks.userData.islets=count;
  stacks.receiveShadow=true;
  group.add(stacks);

  // Timber walkways join the two rows of painted homes. Open water pens
  // and a moored skiff sit off the end of each floating village.
  function village(x,z,yaw,length,rows,seed){
    const c=cos(yaw),s=sin(yaw);
    function part(kind,colour,u,v,y,w,h,d,roll=0){
      put(kind,colour,x+c*u+s*v,seaLevel+y,z-s*u+c*v,w,h,d,yaw,roll);
    }
    const span=length*.037;
    for(let j=0;j<rows;j++){
      const u=j*.045;
      part('terrace',0xc19861,u+.015,0,.002,.004,.002,span);
      for(let i=0;i<length;i++){
        const v=(i+.5)*.037-span*.5,n=i+j+seed;
        const roof=[0x337687,0xb95037,0x32618b,0xe3cf91,0x337c73][n%5];
        part('terrace',0x82583b,u,v,.001,.029,.002,.031);
        part('terrace',n%2?0x68b4ac:0xe3c691,u,v,.006,.018,.009,.014);
        for(const side of [-1,1])part('terrace',roof,u+side*.005,v,.012,.011,.001,.019,-side*.36);
        part('terrace',0x2a3944,u,v+.0071,.006,.005,.008,.001);
        part('streetlight',0xffca73,u+.005,v+.0072,.007,.002,.002,.001);
        for(const k of [-1,0,1])part('terrace',0xba8a57,u+k*.012,v-.018,.0015,.002,.001,.012);
        if(!j){
          for(const k of [-1,0,1])part('terrace',0xbf966c,u-.026,v+k*.016,.001,.022,.002,.0015);
          part('terrace',0xac835b,u-.037,v,.001,.0015,.002,.033);
        }
      }
      if(j)part('terrace',0xb28853,u-.007,-span*.5,.002,.045,.003,.004);
    }
    part('hull',0xbf5537,-.048,span*.18,.002,.004,.003,.015);
    part('terrace',0xecc376,-.048,span*.18,.004,.006,.002,.008);
  }
  village(-.221,-.038,0,4,1,0);
  village(.213,.025,0,3,1,2);
  village(-.583,.224,1.12,6,2,4);
  village(.586,-.079,-1.05,5,2,1);
  village(.914,.534,-.54,4,1,3);
}

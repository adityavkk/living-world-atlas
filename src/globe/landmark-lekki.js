import { PointLight } from 'three';

// Low islets and tidal fingers join the flooded boardwalk to the lagoon.
// All coastal roots and the distant city sample these same terrain triangles.
const {sin,cos,max,min,abs,hypot,atan2,PI}=Math;
const sides=[-1,1],tau=2*PI;
const creek=z=>.057+.04*sin(11*z+.63);
const inlet=x=>-.536+.034*sin(7*x)-.017*cos(14*x);
function ease(t) {
  t=max(0,min(1,t));
  return t*t*(3-2*t);
}

export function lekkiGround(x,z,waves,y,seaLevel) {
  const basin=hypot(.95*x,(z-.021)*1.04)-.181;
  const narrows=max(z+.054,abs(x-creek(z))-.05-.071*ease((-z-.16)/.26),-z-.56);
  const lagoon=abs(z-inlet(x))-.117-.022*sin(11*x);
  const west=max(abs(x+.36+.055*cos(14*z))-.048,z-.21,-z-.48);
  const edge=min(basin,narrows,lagoon,west)+.014*waves+.004*sin(x*68-z*12);
  const lowland=.009+.004*waves+min(.009,.08*y);
  return seaLevel-.015+ease((edge+.017)/.041)*(.015+lowland);
}

// Mount each lamp on a real timber post from the canopy crossing. Keeping
// these separate from the sculpture lets the same posts reflect in the lagoon.
function crossingLights(put,group,high) {
  const wood=0x66402a,brass=0xb58e54;
  function lamp(x,y,z,r) {
    put('terrace',wood,x,y,z,r*1.24,.0012,r*1.24);
    put('streetlight',0xffcf84,x,y+.0019,z,r,.0027,r);
    put('terrace',brass,x,y+.0035,z,r*1.2,.0006,r*1.2);
  }
  const stops=[[-99,59,32],[-73,4,57],[-26,28,78],[26,-12,98],[67,2,83],[101,-53,54]];
  for(let i=0;i<stops.length;i++) {
    const [x,z,y]=stops[i];
    const roof=i===0 || i===stops.length-1;
    for(const s of sides) {
      const v=(z+7*s)/1000;
      if(roof) {
        // Hooded lights under the two thatched pavilions.
        put('streetlight',0xffdd93,(x+4*s)/1000,(y+11)/1000,v,.003,.004,.0024);
      } else lamp((x+7*s)/1000,(y+16)/1000,v,.0029);
    }
    if(i===0)continue;
    const [u,v,h]=stops[i-1],length=hypot(x-u,z-v);
    const sag=i===3?12:7;
    for(const side of sides) {
      const a=(u+x)*.5-(z-v)*side*6.7/length;
      const b=(v+z)*.5+(x-u)*side*6.7/length;
      const rail=(h+y)*.5-sag+11;
      put('streetlight',0xffdd9a,a/1000,rail/1000,b/1000,.0017,.0022,.0017);
    }
  }
  for(let i=0;i<=18;i+=3) {
    const z=62+39*sin(1.9*i/18)+(i%2===0?6:-6);
    lamp((i*6-99)/1000,.038,z/1000,.0025);
  }
  // Two short-range, unshadowed pools of warm light on the timber. They
  // change intensity without changing the scene's shader lights per frame.
  const lanterns=[];
  for(const [x,y,z,power] of [[.012,.103,.037,.0062],[-.061,.054,.084,.0024]]) {
    if(!high && lanterns.length)break;
    const lamp=new PointLight(0xffbf79,0,.105,2);
    lamp.position.set(x,y,z);
    lamp.name='canopyLantern';
    group.add(lamp);
    lanterns.push({lamp,power});
  }
  return night=>{for(const {lamp,power} of lanterns)lamp.intensity=power*night;};
}

export function lekkiLagoon({put,height,seaLevel,density,random,kinds,group,windows}) {
  const rich=density>.7;
  const lightWalk=crossingLights(put,group,rich);
  const greens=[0x244f36,0x437535,0x678d39,0x337042,0x5c8135,0x376237];
  const wood=0x563b28,cream=0xf5e4bf;
  const color=()=>greens[Math.floor(random()*greens.length)];
  const corridor=(x,z)=>z>0 && abs(x+.18*z)<.155+.086*z;
  function branch(x,y,z,u,h,v,width,tint=wood) {
    const span=hypot(x-u,z-v);
    put('terrace',tint,(x+u)*.5,(y+h)*.5,(z+v)*.5,
      hypot(span,y-h)+width*.3,width,width,atan2(z-v,u-x),atan2(h-y,span));
  }

  function mangrove(x,z,r,tidal) {
    const bed=height(x,z),water=max(bed,seaLevel);
    if(bed<seaLevel-.012 || corridor(x,z))return;
    const lean=r*.19*sin(x*401+z*97),fork=water+.53*r;
    const top=water+r*(1.05+.42*random());
    const yaw=random()*tau;
    if(tidal) {
      const n=rich?4:3;
      for(let j=0;j<n;j++) {
        const angle=yaw+tau*j/n;
        const u=x+r*.51*cos(angle),v=z+r*.51*sin(angle);
        const end=height(u,v)-.002;
        const b=x+.74*(u-x),d=z+.74*(v-z);
        branch(x,fork,z,b,water+.28*r,d,.073*r);
        branch(b,water+.28*r,d,u,end,v,.054*r);
      }
    }
    branch(x,tidal?fork-.002:bed-.002,z,x+lean,top,z,.146*r);
    put('crown',color(),x+lean,top,z,r*.92,r*.66,r*.91,yaw);
    for(const s of sides) {
      const u=x+lean+s*.6*r*cos(yaw),v=z+s*.6*r*sin(yaw);
      put('crown',color(),u,top+(s*.18-.13)*r,v,.65*r,.56*r,.72*r,yaw+s);
    }
    if(tidal)put('sedge',0x96ab4a,x+r*.25,water-.001,z-r*.24,r*.57,r*.48,r*.41,yaw);
  }
  // Dense, overlapping shrub layers around the lower limbs protect
  // sightlines down the channel and leave the aerial walkway unobscured.
  for(let i=0;i<Math.round(625*density);i++) {
    const x=(random()-.5)*1.04,z=random()*.826-.421;
    const y=height(x,z),r=hypot(x,z);
    if(y<seaLevel-.003 || r<.143 || corridor(x,z))continue;
    const span=.013+.019*random();
    const tide=y<seaLevel+.005 && r<.42;
    if(i%3===0 || tide)mangrove(x,z,span,tide);
    else put('crown',color(),x,y+.31*span,z,span*1.15,span*.72,span,i);
    if(r<.36)put('bracken',0x629238,x,max(y,seaLevel)-.0005,z,span*.7,span*.69,span*.6,i);
  }
  for(let j=0;j<62;j++) {
    const a=tau*j/62, r=.166+.013*sin(j*4.21);
    const x=r*cos(a),z=.018+r*sin(a);
    if(corridor(x,z) || z<-.055&&abs(x-creek(z))<.068)continue;
    mangrove(x,z,.014+.014*random(),true);
  }
  for(let i=0;i<85*density;i++) {
    const a=i*2.4,x=.174*cos(a),z=.021+.166*sin(a);
    if(corridor(x,z)||height(x,z)<seaLevel-.011)continue;
    for(let j=0;j<3;j++) {
      const u=x+.012*cos(j*2.3+i),v=z+.011*sin(j*2.3+i),y=height(u,v);
      if(y>seaLevel+.007)continue;
      put('sedge',j%2?0x90ac40:0x659043,u,max(y,seaLevel)-.002,v,.01,.009+.007*random(),.009,a);
      if(j===0)put('woodBloom',0xffe9bf,u,seaLevel,v,.006,.018,.006,a);
    }
  }

  // A distant cluster of glass and pale concrete towers, with lower
  // palms and a ribbon of waterfront blocks in front of their bases.
  const glass=[0x39788c,0x547682,0x41626f,0x589aa1],stone=[0xe7c7a5,cream,0xc4c5ac,0xd5d8d3];
  for(let j=0;j<2;j++)for(let i=-12;i<=12;i++) {
    const x=.062*i+.022*j,z=inlet(x)-.194-.09*j;
    const y=height(x,z),tower=j===1 || i%3===0;
    if(y<seaLevel+.004)continue;
    const w=.04+.012*random(),d=.036+.017*random();
    const cluster=max(0,1-abs(x-.19)*3.4,1-abs(x+.22)*6);
    const h=tower ? .042+(.073+.094*random())*cluster : .021+.033*random();
    const top=y+h;
    const base=min(y,height(x-w/2,z),height(x+w/2,z),height(x,z-d/2),height(x,z+d/2))-.006;
    const trim=stone[(i+13)%4];
    put('block',tower?glass[(i+12)%4]:trim,x,(top+base)/2,z,w,top-base,d);
    put('terrace',trim,x,top,z,w+.003,.003,d+.003);
    if(!tower)continue;
    const side=i%2?1:-1;
    put('terrace',trim,x+side*w*.36,(top+base)/2,z,w*.19,top-base+.011,d+.003);
    if(h>.09) {
      const stepped=i%3===1;
      put('neon',stepped?0xffc678:0x56a7ba,x,top-.004,z,w+.002,.0019,d+.002);
      if(i%2)put('neon',0x85b8b9,x-side*.42*w,top-h*.32,z+d*.505,.0016,h*.6,.001);
      put('terrace',glass[(i+14)%4],x,top+.006,z,w*.7,.012,d*.76);
      for(let k=1;k<=4;k++)put('terrace',trim,x,top-h*k*.155,z,w+.001,.002,d+.002);
      if(stepped) {
        put('terrace',trim,x,top+.017,z,w*.47,.012,d*.48);
        put('terrace',0x788891,x,top+.036,z,.001,.029,.001);
      }
      put('streetlight',0xffb55a,x,top+(stepped?.051:.013),z,.002,.002,.002);
    }
  }
  // Low port warehouses and estate roofs step down to the tree line.
  for(let i=-16;i<=16;i++) {
    const x=i*.051,z=inlet(x)-.29-.021*cos(i*7);
    const y=height(x,z);
    const h=.036+.023*(1+sin(i*11));
    if(y<seaLevel+.003)continue;
    put('block',stone[(i+18)%4],x,y+h/2-.004,z,.047,h+.008,.042);
    put('terrace',i%3?0x6b7776:0xa75940,x,y+h,z,.048,.003,.043);
  }
  for(let i=0;i<165*density;i++) {
    const x=random()*1.6-.8,z=inlet(x)-.145-.018*random(),y=height(x,z);
    if(y<seaLevel+.001)continue;
    put('trunk',wood,x,y+.014,z,.003,.035,.003);
    put('crown',color(),x,y+.028,z,.02,.017,.02,i);
  }

  // Quay lamps sit on the far bank just behind the surveyed waterline.
  // Their reflections lead the eye through the mangroves to the city.
  for(let i=-11;i<=11;i++) {
    const x=i*.058;
    let z=inlet(x)-.09;
    while(z>inlet(x)-.185 && height(x,z)<seaLevel+.003)z-=.003;
    const y=height(x,z);
    if(y<seaLevel+.003)continue;
    put('terrace',0x485e60,x,y+.008,z,.0014,.02,.0014);
    put('streetlight',0xffd88f,x,y+.019,z,.003,.003,.003);
  }
  // Lantern on the thwart of the red dugout moored by the boardwalk.
  put('terrace',wood,.064,.025,.109,.0008,.009,.0008);
  put('streetlight',0xffbf6c,.064,.031,.109,.0026,.003,.0026);
  // Painted dugouts in the narrows. Oars, fishing baskets, gunwales and
  // seated paddlers stay on one rigid hull as the boat drifts.
  const moving=[];
  function dugout(x,z,a,tint,scale,drift) {
    const c=cos(a),s=sin(a);
    function add(kind,col,u,y,v,w,h,d,roll=0) {
      const px=x+scale*(c*u+s*v),pz=z+scale*(c*v-s*u);
      moving.push({kind,offset:(kinds.get(kind)?.length||0)*16,px,pz,c,s,drift,x});
      put(kind,col,px,seaLevel+y*scale,pz,w*scale,h*scale,d*scale,a,roll);
    }
    add('hull',tint,0,.001,0,.027,.0037,.0051);
    add('hull',wood,0,.003,0,.023,.002,.0043);
    for(const k of sides) {
      add('terrace',cream,0,.003,k*.004,.039,.0008,.001);
      add('terrace',tint,k*.024,.004,0,.01,.0017,.004,k*.48);
      add('terrace',wood,k*.007,.005,0,.002,.001,.008);
    }
    add('terrace',0xdd8c37,-.008,.007,0,.004,.005,.003);
    add('rock',wood,-.008,.011,0,.0018,.002,.0018);
    add('terrace',wood,-.003,.005,.005,.017,.0008,.0008,-.74);
    add('turret',0xbd813b,.011,.006,0,.0032,.004,.0032);
    add('terrace',wood,.017,.008,0,.0009,.008,.0009);
    add('signLight',0xffce91,.017,.012,0,.0028,.003,.0028);
  }
  dugout(-.128,-.029,PI/2,0x207286,.84,.009);
  dugout(.127,.03,PI/2-.24,0xc17b2f,.95,.008);
  dugout(creek(-.235),-.235,PI/2+.32,0xae422f,1.04,.018);
  dugout(.178,inlet(.178),.08,0x327e71,1.44,.06);
  return (seconds,layers)=>{
    lightWalk(windows.value);
    for(const part of moving) {
      const m=layers.get(part.kind).instanceMatrix;
      const offset=part.drift*sin(.27*seconds+part.x*32);
      m.array[part.offset+12]=part.px+part.c*offset;
      m.array[part.offset+14]=part.pz-part.s*offset;
      m.needsUpdate=true;
    }
  };
}

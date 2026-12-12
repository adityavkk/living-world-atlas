import { bridgeTown, quayEdge } from './landmark-bridge-town.js';
import { MathUtils } from 'three';
import { limestoneBluff } from './landmark-kalemegdan.js';

const { abs, min, max, hypot, cos, sin, PI, atan2 } = Math;
const stone=0xe7d5b6, ivory=0xfbf0d8, wood=0x603d2d, bronze=0x384642;
const coats=[0xa8453c,0xf9e4bf,0x398a96,0x444963,0xe19731,0x6d8144,0x314a51];
const roofs=[0xaa4a2d,0xc56241,0x973c2a,0xd58152];
const greens=[0x617d39,0x40653b,0x819647,0x385d39,0x66914b];
const sides=[-1,1];
const { smoothstep,lerp }=MathUtils;

// The bluff is the end of a long ridge running inland towards Terazije.
// The separate, much lower terrace below it is the site of the Lower Town.
export function kalemegdanGround(x,z,plain,bed) {
  const danube=z+.3+.09*sin(x*4),sava=x+.27+.063*sin(z*6);
  // Keep Kalemegdan's limestone bank fixed. The lower Sava widens to
  // the west, rounding off the Ušće point before the two channels meet.
  const mouth=.06+.011*(1-smoothstep(danube,.066,.133));
  const branch=max(-sava-.058-mouth,sava-.058,.014-danube);
  const shore=min(abs(danube)-.067,branch);
  let y=plain;
  if(danube>0 && sava>0 && x<.43 && z<.59) {
    const north=z+.111+.007*cos(56*x)+.004*sin(137*x)+.003*cos(199*x);
    const west=x+.132+.006*sin(63*z)+.003*cos(192*z)+max(0,z)*.24;
    const toe=min(north,west,.013+(north+west)*.66);
    const grade=smoothstep(toe,-.044,.001);
    const shoulder=smoothstep(toe,-.072,-.006);
    const inland=1-smoothstep(x-.34*max(0,z),.119,.325);
    const spur=inland*(1-smoothstep(z,.133,.56));
    // Slight terrace below the crest catches light between the masonry
    // and the fractured, darker band of exposed stone.
    const rise=.7*grade+.3*shoulder;
    y=lerp(plain,.074,rise*spur);
    y=lerp(plain,y,smoothstep(shore,.014,.042));
  }
  return lerp(bed,y,smoothstep(shore,-.017,.019));
}

// A silty green tongue of Sava water curls downstream into the cooler
// Danube. Keep the existing normal, reflected image and daylight response.
export function confluenceWater(water) {
  const previous=water.onBeforeCompile, cacheKey=water.customProgramCacheKey();
  water.customProgramCacheKey=()=>cacheKey+'-sava';
  water.onBeforeCompile=(shader,renderer)=>{
    previous.call(water,shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      vec2 riverXZ=waterPoint.xz;
      float danube=riverXZ.y+.3+.09*sin(riverXZ.x*4.);
      float join=smoothstep(-.283,-.094,riverXZ.x);
      float drift=riverXZ.x-waveTime*.006;
      float eddy=sin(drift*92.+1.2*sin(drift*54.+danube*95.));
      float edge=.081-.067*join+.004*eddy+.003*sin(drift*37.);
      float slack=.003+.026*smoothstep(-.175,.21,riverXZ.x);
      float sava=smoothstep(edge-slack,edge+slack,danube)
        *smoothstep(-.509,-.437,riverXZ.x)*(1.-smoothstep(-.074,.33,riverXZ.x));
      vec3 streams=mix(vec3(.028,.184,.31),vec3(.086,.328,.196),sava);
      float seam=1.-smoothstep(.001,.01,abs(danube-edge));
      diffuseColor.rgb=streams+.019*eddy*sava+.054*seam*join*(1.-smoothstep(-.15,.18,riverXZ.x));
    `);
  };
}

export function balkanTint(id,tint,x,z,y) {
  const r=hypot(x,z);
  if (y<.003 || r>(id==='belgrade_fort'?1.24:.84)) return;
  if(id==='belgrade_fort') {
    const garden=x<.232 || z<-.23 || z>.248 || x<.36 && z>.018;
    tint.setHex(garden?0x739348:0xa79a7e);
    if(garden && x<.16 && x>-.204 && z>-.2 && z<.32) {
      if(y>.027 && y<.066 && (z<-.087 || x<-.118))tint.setHex(0xa49275);
      else if(y>=.066)tint.setHex(0x769346);
      else tint.setHex(0x587746);
    }
  } else if(id==='zadar_forum') tint.setHex(z>-.165 || r<.3 ? 0xe4d3b2:0xb4ae7e);
  else if(id==='prizren_bridge') {
    const slope=x>.072 && z<-.02 && x<.26 && z>-.285 && y>.043;
    tint.setHex(slope ? (y>.094 ? 0x98a85c : 0x65904d) : 0xd7be95);
  } else tint.setHex(abs(x)<.28 ? 0xe1d2b9:0xc6b49b);
  tint.multiplyScalar(1+.043*cos(96*x+sin(38*z))+.032*sin(93*z));
}

export function promenade({put,height,density,random,kinds}) {
  const walkers=[];
  const index=kind=>kinds.get(kind)?.length||0;
  const pick=palette=>palette[Math.floor(random()*palette.length)];
  // Followers share the bridge's instanced layers, each route owns only its
  // appended matrix range. Sample the walking surface once at construction.
  function stroll(xz,count,surface=height) {
    const nodes=Array.from({length:49},(_,i)=>{
      const [x,z]=xz(i/48);
      return [x,surface(x,z)+.001,z];
    });
    const distance=nodes.slice(1).reduce((s,[x,,z],i)=>s+hypot(x-nodes[i][0],z-nodes[i][2]),0);
    for(let i=0;i<Math.ceil(count*density);i++) {
      const u=random(),h=.0041+.0018*random(),v=(i%2?-1:1)*(.003+.002*random())/distance;
      walkers.push({nodes,u,h,v,body:index('walker')*16,head:index('walkerHead')*16});
      put('walker',pick(coats),0,0,0,.34*h,.77*h,.30*h);
      put('walkerHead',i%3 ? wood : 0xc8905d,0,0,0,.27*h,.27*h,.27*h);
    }
  }
  function move(seconds,layers) {
    const body=layers.get('walker').instanceMatrix,head=layers.get('walkerHead').instanceMatrix;
    for(const p of walkers) {
      const phase=p.u+p.v*seconds,t=phase-Math.floor(phase),i=Math.floor(48*t);
      const a=p.nodes[i],b=p.nodes[i+1],f=48*t-i;
      const x=a[0]+f*(b[0]-a[0]),z=a[2]+f*(b[2]-a[2]),y=a[1]+f*(b[1]-a[1]);
      const h=p.h*min(1,26*t,26*(1-t))*(1+.022*sin(seconds*11+7*p.u));
      body.array[p.body+12]=head.array[p.head+12]=x;
      body.array[p.body+14]=head.array[p.head+14]=z;
      body.array[p.body+13]=y+.39*h;head.array[p.head+13]=y+.89*h;
      body.array[p.body+5]=.78*h;head.array[p.head+5]=.26*h;
    }
    body.needsUpdate=head.needsUpdate=true;
  }

  return {stroll,move};
}

export function balkanDistrict(id,street) {
  const {put,height,density,random,seaLevel,districtLot}=street;
  const kosovo=id==='prizren_bridge', coast=id==='zadar_forum', park=id==='belgrade_fort';
  const rich=density>.75;
  const pick=palette=>palette[Math.floor(random()*palette.length)];

  const {stroll,move}=promenade(street);
  function path(xz,n,width,color=stone) {
    let [ax,az]=xz(0),ay=height(ax,az);
    for(let i=1;i<=n;i++) {
      const [x,z]=xz(i/n),y=height(x,z),run=hypot(x-ax,z-az);
      put('terrace',color,(x+ax)/2,(y+ay)/2-.001,(z+az)/2,hypot(run,y-ay)+.001,.004,width,
        atan2(az-z,x-ax),atan2(y-ay,run));
      ax=x;ay=y;az=z;
    }
  }
  function tree(x,z,size,spire=false) {
    const y=height(x,z);
    if(y<seaLevel+.002)return;
    // Keep the foreground of the south approach low. Border shrubs
    // give way to mature trees beyond the sightline to the drawbridge.
    if(park && z>.115 && z<.397) {
      const gap=abs(x+.377*z-.021);
      size*=.24+.76*smoothstep(gap,.057,.15);
    }
    put('trunk',wood,x,y+size*.4,z,.17*size,1.35*size,.17*size);
    const c=pick(greens);
    if(spire) {
      put('crown',0x264f3b,x,y+size*1.3,z,size*.33,size*1.18,size*.32);
    } else {
      put('crown',c,x,y+size*1.22,z,size*.82,size*.82,size*.76,x*88);
      if(rich && size>.013)put('crown',c,x+.45*size,y+size,z+.25*size,size*.61,size*.59,size*.6);
    }
  }
  function lamp(x,z) {
    const y=height(x,z);
    put('terrace',bronze,x,y+.006,z,.001,.015,.001);
    put('streetlight',0xffddaa,x,y+.014,z,.0027,.003,.0027);
    put('pine',bronze,x,y+.016,z,.0028,.002,.0028);
  }
  function cafe(x,z,i) {
    const y=height(x,z);
    put('terrace',wood,x,y+.005,z,.001,.01,.001);
    put('turret',ivory,x,y+.003,z,.004,.001,.004);
    put('pine',[0xb9372d,ivory,0x3d7978,0xd79c3e][i%4],x,y+.011,z,.009,.004,.009);
    for(const k of sides) {
      put('terrace',wood,x+k*.0055,y+.0013,z,.003,.003,.004);
      if(random()>.4)put('terrace',pick(coats),x+k*.0055,y+.0035,z,.0025,.003,.0025);
    }
  }

  // Local +z faces the street. Sample corners before extending the
  // foundations and adding eaves, oriels, shutters and shopfronts.
  function house(x,z,w,d,h,yaw,style,front=true) {
    const c=cos(yaw),s=sin(yaw);
    let high=height(x,z),low=high;
    for(const a of sides)for(const b of sides) {
      const y=height(x+c*a*w/2+s*b*d/2,z-s*a*w/2+c*b*d/2);
      low=min(low,y);high=max(high,y);
    }
    if(low<seaLevel+.001 || high-low>.021)return;
    const facade=(kind,color,u,y,v,width,thickness,t)=>
      put(kind,color,x+c*u+s*v,y,z-s*u+c*v,width,thickness,t,yaw);
    const bay=style==='timber',civic=style==='civic',palace=style==='danube';
    const top=high+h,base=low-.004;
    const wall=pick(bay ? [ivory,0xe6d3ac,0xffecc6,0xf0dfbf] :
      coast ? [ivory,0xcfb795,0xe3be90,0xf9cf9b] : [0xf6ce94,0xead2b4,0xc68a70,0xe7b075,ivory]);
    const tile=civic ? 0x72797b : palace ? pick([0x535f62,0x9e543a,0x678980]) : pick(roofs);
    const rise=min(w,d)*(civic?.13:bay?.23:.31);
    districtLot?.(x,z,w*abs(c)+d*abs(s),d*abs(c)+w*abs(s),top+rise);
    facade('block',wall,0,(base+top)*.5,0,w,top-base,d);
    facade('terrace',bay?wood:ivory,0,top,0,w+.003,.002,d+.003);
    // The paired roof pitches span the entire facade, including the eaves.
    const run=d/2+.002;
    for(const k of sides)put('tiles',tile,x+k*s*run/2,top+rise/2,z+k*c*run/2,
      hypot(run,rise)+.001,.0025,w+.004,yaw+PI/2,k*atan2(rise,run));
    facade('terrace',tile,0,top+rise*.26,0,w,rise*.53,d*.55);
    if(rich && random()<.52)facade('terrace',stone,w*.31,top+rise*.84,0,.004,.011,.004);
    if(!front)return;
    const f=d/2;
    facade('terrace',wood,0,high+.005,f,.007,.011,.0018);
    if(bay && h>.019) {
      facade('terrace',wood,0,top-.013,f,w*.91,.002,.009);
      facade('terrace',wall,0,top-.007,f+.002,w*.85,.011,.005);
      for(let i=-1;i<=1;i++)facade('terrace',i===1?0x80613d:0x3a4140,i*w*.26,top-.007,f+.005,w*.16,.007,.001);
      facade('terrace',wood,0,top,f+.004,w*.92,.002,.006);
    } else if(coast) {
      for(const k of sides) {
        facade('terrace',0x315646,k*w*.24,top-.009,f,w*.18,.009,.002);
        facade('terrace',ivory,k*w*.24,top-.014,f,w*.22,.0015,.004);
      }
    } else if(civic||palace) {
      for(const k of sides)facade('terrace',ivory,k*w*.44,high+h/2,f,.003,h,.003);
      facade('terrace',stone,0,top-.011,f,w,.002,.005);
      if(palace)facade('terrace',bronze,0,top-.008,f+.002,w*.62,.002,.001);
    }
    if(h>.017 && random()>.33)facade('terrace',pick(coats),0,high+.011,f+.003,w*.67,.0016,.007);
  }

  function bridges() {
    bridgeTown(id,street);
    const bank=(side,z)=>quayEdge(id,side,z);
    for(const side of sides) for(const dir of sides) {
      stroll(t=>{
        const z=dir*(.136+.318*t);
        return [bank(side,z)+side*.0075,z];
      },14,(x,z)=>max(.036,height(x+side*.0015,z)));
      // A band of kiosks on Prizren's west quay and an open arcade
      // opposite the Old Bazaar on the Vardar. Keep the landing unobstructed.
      for(let row=0;row<7;row++) {
        const lane=.047+row*.063;
        const spacing=kosovo?.041:side>0?.06:.039;
        const start=row===0?.137:.032;
        for(let j=0;j<13;j++) {
          const z=dir*(start+(j+.5)*spacing);
          const x=bank(side,z)+side*(lane+.007*sin(32*z+row));
          if(hypot(x,z)>.505 || hypot(x,z)<.154) continue;
          if(kosovo && side>0 && dir<0 && x<.258 && z>-.287)continue;
          if(!kosovo && dir<0 && row===0 && z>-.303)continue;
          if(!kosovo && side>0 && row===1 && dir<0 && z>-.284)continue;
          if((j+row*3)%7===3 || random()<(rich?.11:.22)) {
            tree(x,z,dir>0?.01:.019);continue;
          }
          const front=row===0 || j===0;
          const civic=!kosovo && side>0;
          const h=(civic?.034:.023)+random()*(civic?.033:.019);
          const angle=-side*PI/2+Math.atan((bank(side,z+.01)-bank(side,z-.01))/.02);
          house(x,z,spacing*(.77+.15*random()),.032+.01*random(),
            dir>0 && row<2 ? .014+random()*.009 : h,angle+.13*sin(14*z+row*8),
            civic?'civic':kosovo?'timber':'bazaar',front || rich && row<2);
        }
      }
    }
    if(kosovo) {
      // Switchbacks from the gate into the woods. The first terrace is
      // deliberately clear to keep the curtain walls visible from below.
      const climb=t=>[.112+t*.124+.019*sin(t*16),-.026-.23*t];
      path(climb,52,.008,0xc8a877);stroll(climb,11);
      for(let i=0;i<92*density;i++) {
        const z=-.044-.232*random(),x=.083+random()*.179;
        if(hypot(x,z)<.15 || abs(x-climb((-z-.026)/.23)[0])<.014)continue;
        tree(x,z,.008+.012*random(),i%7===0);
      }
      for(let j=0;j<6;j++)cafe(-.138,-.043-.014*j,j);
      return;
    }
    // Columned museum frontage. A stepped podium and wings embrace
    // a glazed rotunda, a counterpoint to the low lead bazaar domes.
    const x=.151,z=-.193,y=height(x,z);
    for(const side of sides) {
      const v=z+side*.055;
      house(x,v,.061,.056,.05,-PI/2,'civic',false);
      for(let i=-3;i<=3;i++) {
        put('turret',ivory,x-.035,y+.024,v+i*.009,.0023,.045,.0023);
        put('terrace',stone,x-.035,y+.046,v+i*.009,.006,.003,.006);
      }
      put('terrace',ivory,x-.032,y+.049,v,.017,.006,.065);
    }
    for(let j=0;j<3;j++)put('terrace',stone,x-.019+j*.002,y+j*.002,z,.046-j*.004,.003,.176);
    put('turret',0x5a797e,x,y+.031,z,.034,.057,.034);
    for(let j=0;j<22;j++) {
      const a=j*PI/11;
      put('turret',ivory,x+.037*sin(a),y+.032,z+.037*cos(a),.0025,.055,.0025);
    }
    put('turret',ivory,x,y+.06,z,.042,.006,.042);
    put('bazaarDome',0x647e7c,x,y+.063,z,.037,.023,.037);
    put('turret',0xc39043,x,y+.087,z,.003,.008,.003);
    for(let i=0;i<7;i++) {
      const u=.19+.021*i;
      cafe(u,.025,i);if(i%2)lamp(u,-.023);
    }
  }

  function newBelgrade() {
    // The river park backs onto long, parallel superblocks. Keep the
    // northern bank wooded and the quays clear of residential buildings.
    const promenade=t=>{
      const z=-.071+.62*t;
      return [-.428-.063*sin(6*z),z];
    };
    path(promenade,64,.01);
    stroll(promenade,21);
    for(let i=0;i<30;i++) {
      const [x,z]=promenade((i+.5)/30);
      tree(x-.021,z,.012+random()*.009);
      if(i%3===1)lamp(x+.006,z);
    }
    function slab(x,z,w,d,h,color,tower=false) {
      let low=height(x,z),high=low;
      for(const s of sides)for(const t of sides) {
        const y=height(x+s*w*.5,z+t*d*.5);
        low=min(low,y);high=max(high,y);
      }
      if(low<.008 || high-low>.022)return;
      const base=low-.006,top=high+h;
      districtLot(x,z,w,d,top);
      put('block',color,x,(top+base)/2,z,w,top-base,d);
      put('terrace',ivory,x,top,z,w+.002,.002,d+.002);
      put('terrace',0x6b7573,x,top+.002,z,w*.47,.004,d*.6);
      for(const k of sides) {
        put('terrace',stone,x+w*.5*k,top-h/2,z,.002,h,d*.19);
        if(tower)put('terrace',0xb4ced1,x+k*w*.37,top-h/2,z,.003,h,d+.002);
      }
      if(!tower)return;
      for(let j=1;j<7;j++)put('terrace',0x87aab8,x,top-j*h/7,z,w+.001,.0018,d+.001);
      put('streetlight',0xffb155,x,top+.005,z,.003,.003,.003);
    }
    // Twin blue-glass business towers behind the Ušće promenade. The
    // shorter tower sits forward of the mast and recessed rooftop plant.
    function usce(x,z,h,antenna) {
      const y=height(x,z),top=y+h;
      const blue=antenna?0x346674:0x407780;
      slab(x,z,.038,.042,h,blue,true);
      for(const k of sides) {
        put('terrace',0x334954,x+.019*k,top-h/2,z,.002,h,.045);
        put('terrace',0x476772,x,top-h/2,z+k*.021,.039,h,.001);
        for(let j=-3;j<=3;j++)put('terrace',0x87aab1,x+.005*j,top-h/2,z+k*.0218,.0009,h,.0008);
        for(let j=0;j<12;j++) {
          const u=top-.009-j*h*.077;
          put('terrace',0x1c4b5d,x,u,z+k*.0219,.037,.0041,.001);
          if(j%3===0)put('neon',0xffd293,x+k*.009,u,z+k*.0225,.008,.001,.0004);
        }
      }
      put('terrace',0x294a5d,x,top+.002,z,.041,.004,.045);
      put('terrace',0x819ba2,x,top+.005,z,.027,.004,.029);
      put('neon',0xcc5136,x,top-.003,z+.0226,.027,.0023,.001);
      if(antenna) {
        put('terrace',ivory,x,top+.019,z,.0018,.029,.0018);
        put('streetlight',0xf26142,x,top+.034,z,.002,.002,.002);
      }
    }
    usce(-.457,-.024,.122,true);
    usce(-.417,-.085,.103,false);
    slab(-.465,.029,.048,.042,.022,0xb7c4bc);
    slab(-.515,-.018,.038,.124,.027,0xc6ae99);
    slab(-.565,-.023,.043,.048,.066,0x7196a0);
    slab(-.558,.025,.042,.032,.052,0xd9b799);
    // Faceted white pavilions of the Museum of Contemporary Art.
    for(const [x,z] of [[-.472,-.104],[-.45,-.103],[-.46,-.083],[-.482,-.084],[-.439,-.083]]) {
      const y=height(x,z);
      put('terrace',0xdcdacc,x,y+.007,z,.021,.019,.021,PI/4);
      put('terrace',0x52737c,x,y+.017,z,.021,.005,.021,PI/4);
      put('roof',ivory,x,y+.024,z,.016,.011,.016);
    }
    for(let i=0;i<10;i++) {
      const x=-.37-.015*i,z=-.117+.007*sin(i*.48);
      if(i%3===0)lamp(x,z);else tree(x,z,.009);
    }
    for(let i=0;i<4;i++) {
      const x=-.568-.154*i;
      path(t=>[x-.077,-.083+t*.74],36,.017,0x928d82);
      for(let j=0;j<5;j++) {
        const z=.006+.143*j;
        if(i===0&&j===0)continue;
        if(i===1&&j===0) {
          // The pale horizontal wings of the Palace of Serbia.
          slab(x,z,.118,.032,.039,0xe1d5be);
          for(const s of sides)slab(x+s*.047,z+.036,.024,.068,.046,0xdacbb8);
          slab(x,z+.009,.053,.044,.051,ivory);
          continue;
        }
        // Alternate linear housing, staggered point blocks and open
        // courtyards. Preserve the long avenues between the superblocks.
        const type=(i+3*j)%5;
        if(type===0) {
          for(const s of sides)slab(x+s*.032,z-s*.019,.037,.038,.061+s*.012,0x97acae,true);
        } else if(type===1) {
          slab(x-.043,z,.022,.097,.039,0xb89a7d);
          for(const s of sides)slab(x+.014,z+s*.037,.082,.023,.028,0xdac7aa);
        } else if(type===2) {
          slab(x,z-.036,.105,.021,.038,0xd0a677);
          for(let n=-1;n<=1;n++)slab(x+.039*n,z+.017,.034,.033,.024+(n+1)*.015,0xa7b3b3);
        } else {
          for(const s of sides) {
            const u=x+.009*s,v=z+s*.032,h=.029+.009*((j+i+s+2)%4);
            slab(u,v,.094,.028,h,s>0?0xd3c3a1:0xc6c0b5);
            if(rich)for(const t of sides){
              const y=height(u,v);
              put('terrace',t<0?0x8b5942:0x9f9481,u+t*.024,y+h*.5,v,.007,h+.006,.032);
              for(let k=1;k<5;k++)put('terrace',ivory,u+t*.024,y+h*k/5,v,.029,.0013,.034);
            }
          }
        }
        for(let n=-2;n<=2;n++) {
          tree(x+.023*n,z+.051,.012+.005*cos(n+i*3));
          tree(x+.062,z+.022*n,.01+.005*sin(n+j*5));
          if(i===0 && n%2===0)lamp(x+.058,z+.022*n);
        }
      }
    }
    for(let i=0;i<6;i++)path(t=>[-.498-.58*t,-.064+i*.143],32,.012,0x938f83);
    // Across the Danube, preserve a wooded foreground at Great War
    // Island. The skyline steps down into the distant marshland edge.
    const north=x=>-.397-.09*sin(x*4);
    const island=x=>max(0,1-((x+.175)/.23)**2);
    for(let j=0;j<4;j++)for(let i=-13;i<=10;i++) {
      const x=i*.057+.003*sin(j*7),z=north(x)-.069-.065*j;
      if((j===0&&island(x)>.08) || (i-j)%7===1)continue;
      const western=x<-.374;
      const podium=western ? .035 : .023;
      const high=western && (i+j)%4===0;
      const h=high?.073+.011*j:podium+.022*random();
      const paints=[0xd2b5a0,0xb0bcc1,0xe1c486,0xe7d2b1,0xc4816a];
      slab(x,z,high?.034:.045,.031,h,high?0x65818d:paints[(i+15+j)%5],high);
      if(!high && j===0) {
        const top=height(x,z)+h;
        put('mansard',i%2?0x845f47:0x6f7574,x,top+.005,z,.033,.009,.023,PI/4);
      }
    }
    for(let i=0;i<280*density;i++) {
      const x=random()*1.42-.832;
      const z=north(x)-.006-random()*(.028+island(x)*.061);
      tree(x,z,.009+random()*(.012+island(x)*.016));
    }
    for(let i=0;i<95*density;i++) {
      const x=-.497-random()*.54,z=-.16-.09*sin(x*4)-random()*.038;
      if(z<-.081)tree(x,z,.013+random()*.014);
    }
    // Long, low Danube passenger landing. Passenger shelters are kept
    // outside the navigation channel and to the west of the reserve.
    const landing=x=>north(x)+.047;
    for(let j=0;j<8;j++) {
      const x=-.36-.019*j,z=landing(x),a=Math.atan(.36*cos(x*4));
      put('terrace',0x867a61,x,.005,z,.021,.006,.011,a);
      put('terrace',0x443930,x,.002,z,.002,.02,.003);
      if(j%2===0)put('streetlight',0xffd68a,x,.012,z,.0024,.003,.0024);
      if(j===1 || j===6)put('terrace',0xb79975,x,.009,z-.023,.007,.004,.049,a);
    }
  }

  function dorcol() {
    // Streets step back from the riverside promenade, with a garden
    // between the old town and the fort instead of a wall of tall houses.
    const embankment=x=>-.202-.09*sin(x*4);
    const quay=t=>{const x=.024+.416*t;return [x,embankment(x)];};
    path(quay,32,.012);stroll(quay,20);
    for(let i=0;i<16;i++) {
      const [x,z]=quay((i+.5)/16);
      if(i%2===0)lamp(x,z-.007);else tree(x,z+.009,.009);
    }
    for(let j=0;j<9;j++) {
      const x=.071+.042*j,z=embankment(x),a=Math.atan(.36*cos(x*4));
      if(j!==2)house(x,z+.038,.035,.029,.029+.015*random(),a,'danube');
      if(j>2 && j!==6)house(x+.005,z+.091,.033,.033,.028+.018*random(),a,'danube');
    }
    // Copper church belfry and a low painted nave among the tiled roofs.
    const x=.155,z=embankment(x)+.044,y=height(x,z);
    put('terrace',ivory,x,y+.011,z,.029,.031,.05);
    for(const k of sides) {
      put('tiles',0x52796d,x+k*.008,y+.031,z,.019,.0025,.054,0,-k*.5);
      for(let j=-2;j<=2;j++)put('terrace',bronze,x+k*.0145,y+.015,z+j*.009,.001,.012,.005);
    }
    put('terrace',ivory,x,y+.039,z+.022,.016,.04,.017);
    put('terrace',stone,x,y+.058,z+.022,.021,.003,.022);
    put('turret',0x3e625a,x,y+.063,z+.022,.008,.009,.008);
    put('bazaarDome',0x41786f,x,y+.067,z+.022,.008,.01,.008);
    put('pine',0x416d60,x,y+.082,z+.022,.004,.018,.004);
    put('terrace',0xd2ae54,x,y+.092,z+.022,.0009,.009,.0009);
    put('terrace',0xd2ae54,x,y+.094,z+.022,.006,.001,.001);
    // Gardens and low corner villas below the overlook. The long blocks
    // beyond the boulevard sit well back from the visitor's starting view.
    const street=t=>[.195+.042*t,-.139+.389*t];
    path(street,30,.014,0xc0ac90);stroll(street,23);
    for(let i=0;i<13;i++) {
      const [u,v]=street((i+.5)/13);
      if(i%2===0)lamp(u-.009,v);else tree(u-.017,v,.011);
      if(i>2 && i<9)cafe(u+.015,v,i);
    }
    for(let row=0;row<4;row++)for(let i=-2;i<6;i++) {
      const u=.236+row*.052+.006*sin(i*1.53),v=.051*i+.013;
      if(hypot(u,v)>.402 || row===0 && i>=0 || row===1 && i===2)continue;
      const h=v<-.03 ? .035+random()*.015 : .017+random()*.01;
      house(u,v,.034,.031,h,-PI/2+.09*sin(v*16),'danube',row<2);
      if(i%2===1)tree(u,v-.022,.01);
    }
  }

  function kalemegdan() {
    newBelgrade();
    limestoneBluff(street);
    // Lower Town meadows and promenades lie *below* the fort. The steep
    // western curtain descends to the landing by the former river gate.
    function descendingWall(a,b,count) {
      for(let j=0;j<count;j++) {
        const t=(j+.5)/count,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
        const y=height(x,z),yaw=atan2(a[1]-b[1],b[0]-a[0]);
        const length=hypot(b[0]-a[0],b[1]-a[1])/count;
        put('terrace',0xb8a280,x,y-.004,z,length+.0003,.032,.0066,yaw);
        put('terrace',0xe3ceaf,x,y+.012,z,length+.0003,.002,.0074,yaw);
        put('terrace',0x7c8c47,x,y+.013,z,length,.001,.0049,yaw);
      }
    }
    descendingWall([-.091,-.092],[-.115,-.151],15);
    descendingWall([-.115,-.151],[-.072,-.16],7);
    descendingWall([.08,-.06],[.09,-.176],23);
    descendingWall([.09,-.176],[.026,-.19],9);
    for(const [x,z] of [[-.115,-.151],[-.072,-.16],[.09,-.176],[.026,-.19]]) {
      const y=height(x,z);
      put('terrace',0xc9b89f,x,y+.003,z,.013,.027,.013);
      put('terrace',0xe8d6b2,x,y+.016,z,.014,.0025,.014);
      put('terrace',0x7b8f52,x,y+.018,z,.012,.002,.012);
      for(let i=-1;i<=1;i++)put('terrace',bronze,x+i*.0037,y+.011,z-.0066,.001,.003,.0005);
    }
    // Draw separate river walks and shaded allées through the gardens.
    const avenue=t=>[.236*t,.115+.184*t-.032*sin(t*PI)];
    const lookout=t=>[-.091+.212*t,.105+.019*sin(t*PI)];
    const terrace=t=>[-.166-.067*t,.024+.279*t];
    const bank=t=>{const x=-.117+.141*t;return [x,-.202-.09*sin(x*4)];};
    const orchard=t=>[.135+.025*t,.105-.199*t];
    for(const way of [avenue,lookout,terrace,bank,orchard]) {
      path(way,40,way===avenue?.014:.009);stroll(way,way===avenue?24:12);
    }
    for(const way of [lookout,terrace,bank,orchard])for(let i=0;i<7;i++) {
      const [x,z]=way((i+.5)/7);
      const along=way===lookout||way===bank;
      const u=x+(along?0:.008),v=z+(along?.008:0);
      if(i%2===0)lamp(u,v);
      else put('terrace',wood,u,height(u,v)+.001,v,.012,.003,.003,along?0:PI/2);
    }
    for(let j=0;j<3;j++)for(let i=0;i<6;i++) {
      const x=-.057+.021*i+.003*cos(2*j+i),z=-.163+.011*j-.009*i/6;
      if(abs(x)<.018||height(x,z)>.029)continue;
      tree(x,z,.005+random()*.005);
    }
    for(const z of [.143,.196,.249]) {
      const from=-.143-.08*z;
      const way=t=>[from+t*(.108-from),z-.019*t];
      path(way,28,.007);
      for(let i=0;i<11;i++) {
        const [x,v]=way(i/11);
        if(abs(x+.377*v-.021)<.026 || (x>0 && abs(v-avenue(x/.236)[1])<.038))continue;
        tree(x,v+.011,.012+.005*random());
      }
    }
    for(let i=0;i<10;i++) {
      const [x,z]=avenue((i+.5)/10);
      for(const side of sides) {
        const u=x-side*.014,v=z+side*.018,y=height(u,v);
        put('crown',0x427338,u,y+.002,v,.012,.004,.006,-.68);
        for(let j=-1;j<=1;j++)put('crown',i%2?0xefac34:0xb7392e,u+j*.005,y+.005,v+j*.004,.003,.0025,.003);
      }
    }
    for(let i=0;i<380*density;i++) {
      const x=random()*.63-.424,z=random()*.81-.416,r=hypot(x,z);
      if(r<.13 || r>.407 || x<-.356 || x>.045&&z<-.182 || abs(x+.43*z)<.062 && z>0 || x>-.155&&x<.17&&z<.119)continue;
      if(abs(x+.166+.24*(z-.024))<.017 || x>0 && (z>.264 || abs(z-avenue(min(1,x/.236))[1])<.035))continue;
      tree(x,z,.009+.016*random());
    }
    dorcol();
    // The park's southern esplanade continues into the older grid on
    // Knez Mihailova. A line of shop canopies shelters the corner cafés.
    const lane=t=>[.127+.196*t,.277-.123*t];
    path(lane,34,.014,0xc7b59d);stroll(lane,14);
    for(let i=0;i<6;i++) {
      const [x,z]=lane(i/6);
      tree(x-.009,z-.011,.009+.003*random());
      lamp(x+.005,z+.008);
      if(i===4)continue;
      house(x+.018,z+.031,.032,.033,.028+(i%3)*.008,PI+.56,'danube');
      cafe(x+.009,z+.015,i);
    }
    // Quays and mooring rings follow each bend, leaving the wooded
    // reserve free of construction. Link the steps to the park path.
    for(const k of sides) {
      const quay=t=>{
        const z=-.029+.435*t;
        return [(k<0?-.405:-.188)-.063*sin(6*z),z];
      };
      path(quay,51,.009,0xc5b095);stroll(quay,18);
      for(let i=0;i<24;i++) {
        const [u,v]=quay(i/24),x=u-k*.004;
        if(i%4===0)lamp(x,v);
        if(i%4===1)tree(u+.011*k,v,.008+.004*random());
        if(i%4!==2)continue;
        const a=-1.57+Math.atan(.378*cos(6*v));
        put('terrace',0x86796c,u-k*.012,.002,v,.024,.019,.008,a);
        put('terrace',stone,u-k*.012,.012,v,.024,.002,.008,a);
        for(const j of sides)put('turret',bronze,u-k*.012-j*.003,.014,v+j*.009,.0013,.005,.0013);
      }
    }
    for(let i=-3;i<4;i++) {
      const x=i*.058,z=.331+.015*cos(i*2);
      if(abs(x+.43*z)<.1 || x>.04)continue;
      house(x,z,.052,.039,.032+random()*.021,PI,'danube');
      cafe(x,z-.034,i+3);
    }
    // Excursion boats on the Sava and the Danube at the confluence.
    for(const [x,z,a] of [[.059,-.322,-1.23],[-.323,.204,.145],[-.269,.044,-.27]]) {
      const y=seaLevel;
      put('hull',0x26536a,x,y+.001,z,.013,.007,.048,a);
      put('terrace',ivory,x,y+.006,z,.019,.004,.066,a);
      put('terrace',0x345860,x,y+.011,z,.016,.006,.055,a);
      put('terrace',ivory,x,y+.015,z,.02,.002,.058,a);
      for(const k of sides) {
        put('streetlight',ivory,x+k*.024*sin(a),y+.017,z+k*.024*cos(a),.003,.003,.003);
        for(let j=-3;j<=3;j++)put('terrace',ivory,x+k*.008*cos(a)+j*.007*sin(a),y+.01,
          z-k*.008*sin(a)+j*.007*cos(a),.001,.006,.001,a);
      }
      put('terrace',0x9d3f2d,x,y+.018,z,.006,.005,.009,a);
    }
    // Low stone landing with a pair of the floating cafés of Ušće.
    for(const z of [-.045,.071]) {
      const u=-.37-.063*sin(6*z),y=seaLevel;
      put('terrace',wood,u-.037,.008,z,.054,.005,.008);
      put('terrace',0x684a36,u,y+.005,z,.03,.008,.052);
      put('terrace',0xd9ae83,u,y+.014,z,.023,.011,.032);
      for(const s of sides)for(const t of sides) {
        put('terrace',wood,u+s*.014,y+.013,z+t*.023,.001,.015,.001);
        put('streetlight',0xffcb84,u+s*.014,y+.021,z+t*.023,.0018,.002,.0018);
      }
      for(const s of sides)put('terrace',ivory,u,y+.014,z+s*.022,.02,.001,.003);
      for(const side of sides)put('tiles',0x993d27,u+side*.007,y+.022,z,.016,.002,.037,0,-side*.42);
      for(const j of [-1,0,1])put('streetlight',ivory,u+.012,y+.014,z+j*.009,.001,.006,.005);
    }
    // A low tow with coloured deck loads emphasises the Danube's course.
    const x=-.389,z=-.3-.09*sin(4*x);
    put('hull',0x45575c,x,seaLevel+.002,z,.061,.006,.012);
    put('terrace',0x926c4b,x,seaLevel+.005,z,.091,.002,.017);
    for(let i=-2;i<=2;i++) {
      put('terrace',i%2?0x7e4232:0x626d77,x+i*.014,seaLevel+.009,z,.013,.006,.015);
    }
    put('terrace',ivory,x-.041,seaLevel+.01,z,.009,.012,.015);
    put('terrace',0x384d5f,x-.041,seaLevel+.014,z,.01,.003,.016);
    for(let i=0;i<4;i++) {
      const v=-.089+i*.02,u=-.27-.063*sin(6*v)+.021+.007*sin(i*3);
      put('hull',i%2?0xe79c37:0xbb4332,u,seaLevel+.001,v,.0025,.002,.01,-.32);
      put('terrace',bronze,u,seaLevel+.003,v,.002,.004,.003);
      put('terrace',stone,u,seaLevel+.004,v,.009,.0006,.001,i%2?.34:-.41);
    }
  }

  function riva() {
    // Follow the actual coastal contour past the Sea Organ.
    const edge=x=>{
      let a=-.04,b=.18;
      for(let k=0;k<10;k++) {
        const mid=(a+b)/2;
        if(height(x,mid)>seaLevel+.007)a=mid;else b=mid;
      }
      return a;
    };
    for(const side of sides) {
      const promenade=t=>{const x=side*(.11+t*.26);return [x,edge(x)-.015];};
      path(promenade,27,.021,ivory);stroll(promenade,22);
      for(let i=0;i<13;i++) {
        const [x,z]=promenade((i+.5)/13);
        if(i%3===1)lamp(x,z+.008);
        if(side>0 && i<3)continue;
        if(i%2)cafe(x,z-.017,i);
        else tree(x,z-.02,.013,i%4===0);
      }
    }
    // Greeting to the Sun, a blue mosaic disc on the western tip.
    const x=.141,z=edge(x)-.043,y=height(x,z);
    put('turret',0xd5b777,x,y+.0006,z,.024,.002,.024);
    put('turret',0x21538f,x,y+.0014,z,.022,.002,.022);
    for(let i=-4;i<=4;i++) {
      const w=2*Math.sqrt(.022**2-(i*.0047)**2);
      for(const a of [0,PI/2])put('terrace',0x74c5c4,x+sin(a)*i*.0047,y+.0026,z+cos(a)*i*.0047,w,.00035,.0006,a);
    }
    for(let row=0;row<8;row++)for(let j=-8;j<=8;j++) {
      const x=j*.042+.009*sin(row*2),z=-.005-row*.046+.05*x;
      if(hypot(x,z)>.344 || abs(x)<.134 && z>-.15 || abs(x)<.182 && z>-.04)continue;
      if(j===-5 || row===3 && j%3===0) { tree(x,z,.017,true);continue; }
      house(x,z,.037,.033,.026+random()*.026,-.05,'stone',row<4 || abs(j)<4);
    }
    for(const [u,v,a] of [[-.235,.175,-.83],[.23,.23,.49],[-.32,.36,-.35],[.32,.116,.08]]) {
      put('hull',ivory,u,seaLevel+.001,v,.007,.005,.027,a);
      put('terrace',wood,u,seaLevel+.025,v,.001,.054,.001,a);
      for(const k of sides)put('sail',k>0?ivory:0xe3c7a0,u+k*.008*sin(a),seaLevel+.024,v+k*.008*cos(a),
        .0016,k>0?.046:.036,.013,a);
    }
  }
  if(park)kalemegdan();
  else if(coast)riva();
  else bridges();
  return move;
}

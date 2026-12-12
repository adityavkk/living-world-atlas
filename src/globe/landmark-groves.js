import { MathUtils } from 'three';
const {abs,sin,cos,hypot,max,min}=Math;
const {smoothstep}=MathUtils;
const pickCloud=a=>sin(a*811)<0?0x236457:0x438963;

// A fern has a short stipe under a flat rosette, while a riverside
// raffia palm carries long arching leaves above a fibrous, leaning trunk.
function rosette(put,x,y,z,w,a,fern) {
  const h=w*(fern?1.24:2.62), lean=fern?0:.17;
  const dx=cos(a)*h*lean,dz=-sin(a)*h*lean;
  put('trunk',fern?0x4e5142:0x956335,x+dx*.44,y+h*.42,z+dz*.44,w*.16,h*1.2,w*.16,a,-lean);
  const span=w*(fern?.76:1.09);
  for(let i=0;i<7;i++) {
    const b=a+2.4*i;
    const color=fern?[0x37866c,0x60a666,0x95ba76]:[0x718724,0x477733,0xafae37];
    put('frond',color[i%3],x+dx+span*cos(b),y+h,z+dz-span*sin(b),
      span*1.12,span*(fern?.17:.31),span*(fern?.41:.25),b,.11+.22*sin(i*4.1));
  }
}

// Group plants by the conditions along each trail. A park has open lawns,
// lowland forest has deep shade, and fan palms dominate Seychelles valleys.
export function grovePlan(name) {
  const garden=/Singapore Botanic/.test(name), city=garden||/Bukit Timah/.test(name);
  const palm=/Vallée de Mai/.test(name), cloud=/Ôbo National/.test(name);
  const gulf=/Island of Príncipe/.test(name), upland=/Tacugama/.test(name);
  const river=/Tiwai Island/.test(name), rock=/Gola Rainforest/.test(name);
  const summit=city&&!garden;
  if(!(city||palm||cloud||gulf||upland||river||rock))return null;

  function relief(x,z,r,waves,y){
    const far=smoothstep(r,.172,.43);
    if(city)return y*(1-far*(garden?.75:.35));
    if(rock) {
      const bluff=max(0,1-abs(z+.41+.08*sin(10*x))/.18);
      return y*(1-.49*far)+far*(.079*bluff+.031+.018*waves);
    }
    if(gulf || cloud) {
      const flank=1-hypot((x+.27+.11*z)*1.5,z+.56)/.28;
      const ridge=max(0,.9-hypot((x-.39)*1.63,z+.62)/.38);
      return y+far*(.27*max(0,flank)**1.24+.19*ridge+.036*waves);
    }
    if(palm || upland) return y+far*(.078+.034*waves+.033*sin(12*x+17*z));
    return river ? y*(1-.65*far) : y;
  }
  function plantAt(plant,stand,x,y,z,size,a,r) {
    const {put,random,habitat}=stand;
    if(garden && r<.29)return;
    if(palm && r<.67) {
      const w=.62*size;
      if(random()<.19) {
        put('rock',0x948f85,x,y,z,w,w*1.4,w*1.46,a);
        return;
      }
      const h=2.9*w;
      put('trunk',0x69492c,x,y+.43*h,z,.24*w,h,.24*w);
      for(let j=0;j<7;j++){
        const b=a+2.399*j;
        put('frond',j%3?0x356545:0x71983c,x+w*.57*cos(b),y+h,z-w*.57*sin(b),
          w,.34*w,.48*w,b,j*.19-.47);
      }
      return;
    }
    if(cloud) {
      // Lobes of wind-pruned elfin forest run together along the
      // shoulders. Tree ferns and flowering understory follow the gullies.
      if(r<.58 && y<.108 && random()<.52) {
        rosette(put,x,y,z,size,a,true);
        if(random()<.36)put('woodBloom',0xf78baf,x,y,z,size*.53,size*1.24,size*.53,a);
      } else {
        const w=size*(1.7+.52*cos(44*x-19*z));
        put('deciduous',pickCloud(a),x,y+w*.37,z,w,w*(.67+random()*.45),w*1.23,a);
      }
      return;
    }
    if(river) {
      if(r<.65 && y<.095 && random()<.56)rosette(put,x,y,z,size*.85,a,false);
      else {
        const w=size*(1.26+.48*random());
        put('umbrella',random()<.6?0x416829:0x909634,x,y+w*.39,z,w*1.5,w*.84,w,a);
        if(r<.57)put('sedge',0xb3a534,x+w,y,z,w*.75,w*.95,w*.78,a);
      }
      return;
    }
    if(rock) {
      // A very high, almost level roof of spreading emergents above
      // a second, darker canopy. The rock line breaks the lower storey.
      if(r<.5 && abs(z+.34+.05*sin(13*x))<.056) {
        put('rock',0x544e41,x,y,z,size*1.69,size*(1.8+.67*cos(33*x)),size*1.5,a);
        put('bracken',0x58652f,x,y+size*.51,z,size*1.5,size*1.42,size*1.62,a);
      } else if(random()<.39) {
        const h=size*4.65, w=size*2.07;
        put('trunk',0x4e3626,x,y+h*.34,z,size*.26,h*1.05,size*.26);
        put('umbrella',random()<.5?0x6c8035:0x9c9742,x,y+h*.89,z,w,w*.43,w*.93,a);
        if(r<.51) {
          put('umbrella',0x465a21,x+.6*w*cos(a),y+h*.78,z-.6*w*sin(a),w*.86,w*.38,w*.71,a);
          for(let i=0;i<3;i++)put('trunk',0x45522d,x+w*.47*cos(a+i),y+h*.68,z+w*.46*sin(a+i),.00092,h*.39,.00092);
        }
      } else put('rainCrown',random()<.6?0x25432b:0x405822,x,y+size*.74,z,size*1.82,size*1.47,size*1.48,a);
      return;
    }
    if(summit) {
      // Straight grey trunks lift the narrow crowns above a deep layer of
      // shade-tolerant palms, opening views across the trail at eye level.
      const h=size*(3.5+1.27*sin(27*z+12*x));
      if(random()<.29) {
        put('bracken',0x357948,x,y,z,size*1.14,size*1.48,size*1.04,a);
      } else {
        put('trunk',0x847565,x,y+h*.34,z,size*.19,h*1.05,size*.19);
        put('deciduous',random()<.4?0x145e4a:0x20845b,x,y+h*.96,z,size*.97,size*1.58,size*.91,a);
        if(r<.5)put('deciduous',0x68aa56,x+size*.49,y+h*.93,z+size*.3,size*.81,size*1.14,size*.67,a);
      }
      return;
    }
    if(upland) {
      const w=size*1.36;
      if(r<.45 && sin(x*46+z*32)<-.56)put('rock',0x887566,x,y,z,size,size*.79,size*1.24,a);
      else {
        put('trunk',0x593c28,x,y+w*.51,z,w*.15,w*1.61,w*.15);
        put('rainCrown',random()<.42?0x658337:0x285432,x,y+w*1.35,z,w,w*.99,w,a);
        if(r<.63 && random()<.24)put('woodBloom',0xffb246,x,y+w*1.73,z,w*.82,w*.66,w*.78,a);
      }
      return;
    }
    const scale=garden?.63:.67;
    if(gulf && r<.51 && sin(a*11)>.38) {
      plant({...stand,habitat:{...habitat,crown:'palm'}},x,y,z,size*.51,a,r);
    } else plant(stand,x,y,z,size*scale,a,r);
  }
  function populate({put,random,height,density}) {
    if(river) {
      // Follow the actual waterline. On the near bank keep the rushes
      // ankle-high so the hippo stays visible from the landing.
      // The flat island is 0.0003 above the plinth datum and the
      // channel surface is 0.00042 below it.
      const water=height(0,0)-.00072;
      for(let i=0;i<850*density;i++) {
        const x=random()*.79-.395,z=random()*.57-.265,y=height(x,z);
        if(y<=water+.0001 || y>water+.008 || hypot(x,z)<.096)continue;
        const w=.006+.012*random();
        const h=z>0 && abs(x)<.15?.009:w*1.88;
        put('sedge',i%2?0xb6ac48:0x8c9839,x,y,z,w,h,w,i*2.4);
      }
    }
    if(rock || summit || cloud || upland) {
      // Plants on the inner verge bridge the gap between the model and
      // the surrounding grove. Keep the central approach open.
      for(let i=0;i<134*density;i++) {
        const a=i*2.4,r=.105+random()*.122;
        const x=r*cos(a),z=r*sin(a),y=height(x,z);
        if(z>0 && abs(x)<.096)continue;
        const w=.011+.019*random();
        if(rock && z<.04 && i%4===0)put('rock',0x575444,x,y,z,w,w*.93,w*1.32,a);
        else put('bracken',cloud?0x549b72:summit?0x34824a:rock?0x758039:0x839535,
          x,y,z,w,w*(cloud?1.2:1.05),w,a);
        if(i%5===0 && (cloud||upland))put('woodBloom',cloud?0xffabd6:0xff9b26,x,y,z,w*.64,w*1.28,w*.52,a);
      }
    }
    if(cloud || upland || rock || river) {
      // Fill the valleys past the detailed grove with a continuous
      // mass of foliage instead of scattered, isolated tree markers.
      for(let i=0;i<740*density;i++) {
        const r=.35+random()*1.18,a=i*2.4;
        const x=r*cos(a), z=r*sin(a), y=height(x,z);
        if(river&&y<.026 || z>0 && r<.62)continue;
        const w=.036+random()*.052;
        const color=cloud?pickCloud(a):rock?0x344723:river?0x637c30:0x3e692a;
        put('crown',color,x,y+w*.26,z,w*1.4,w*(cloud?.91:.67),w*1.2,a);
      }
    }
    if(city) {
      // High rises collect along two distant streets. The wooded
      // shoulder hides the foot of the skyline from the walking path.
      for(const [cx,cz,a] of [[.36,-.92,.38],[-.46,-.88,-.39],[.85,.44,1.84]]) {
        for(let i=-4;i<=4;i++)for(let row=0;row<2;row++) {
          const x=cx+.055*i*cos(a)+row*.057*sin(a);
          const z=cz+.055*i*sin(a)-row*.057*cos(a);
          const h=.055+(.061+.073*row)*random(), w=.032+.018*random();
          const y=height(x,z);
          const glass=(i+row)%3!==0;
          const tint=glass?0x61859a:0xc8cebd;
          put('wall',tint,x,y+h*.4,z,w,h*1.2,w*.68,-a);
          put('wall',0x7c979e,x,y+h,z,w*.65,.009,w*.49,-a);
          for(let k=1;k<9;k+=2)
            put('wall',glass?0x96b6c6:0xebecdf,x,y+h*k/9,z,w*1.04,.0027,w*.71,-a);
        }
      }
      for(let i=0;i<580*density;i++){
        const a=i*2.4,r=.48+random()*.42;
        const x=cos(a)*r,z=sin(a)*r,w=.026+.036*random();
        put('rainCrown',summit?(i%3?0x0f503e:0x247561):i%3?0x236241:0x3c8242,x,height(x,z)+w*.32,z,w,w*1.14,w*.92,a);
      }
    }
    if(!garden)return;
    // A loop of paths and alternating beds follows the lawn beyond the
    // bandstand. Each short piece takes its grade from the ground mesh.
    const path=a=>[.227*cos(a),.196*sin(a)];
    for(let i=0;i<128;i++) {
      const a=i*Math.PI/64,[x,z]=path(a),[u,v]=path(a+Math.PI/64);
      const y=height(x,z),h=height(u,v),w=hypot(x-u,z-v);
      put('path',0xe4c69c,(x+u)/2,(y+h)/2+.00032,(z+v)/2,
        hypot(w,h-y)+.001,.00085,.013,-Math.atan2(v-z,u-x),Math.atan2(h-y,w));
      if(i%32>23)continue;
      const b=x*1.12,c=z*1.12;
      put('deciduous',0x396338,b,height(b,c)+.003,c,.008,.007,.009,a);
      for(let j=0;j<4*density;j++){
        const X=b+.011*(random()-.5),Z=c+.011*(random()-.5);
        put('woodBloom',[0xdf6db9,0xf2d86c,0xeb8571,0xf6e7ec][i>>5],
          X,height(X,Z)+.009,Z,.0023,.002,.0023,a);
      }
    }
  }
  return {plantAt,relief,populate,cloud,garden};
}

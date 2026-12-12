import { MathUtils } from 'three';
const {abs,sin,cos,hypot,max,min}=Math;
const {smoothstep}=MathUtils;

// Group plants by the conditions along each trail. A park has open lawns,
// lowland forest has deep shade, and fan palms dominate Seychelles valleys.
export function grovePlan(name) {
  const garden=/Singapore Botanic/.test(name), city=garden||/Bukit Timah/.test(name);
  const palm=/Vallée de Mai/.test(name), cloud=/Ôbo National/.test(name);
  const gulf=/Island of Príncipe/.test(name), upland=/Tacugama/.test(name);
  const river=/Tiwai Island/.test(name), rock=/Gola Rainforest/.test(name);
  if(!(city||palm||cloud||gulf||upland||river||rock))return null;

  function relief(x,z,r,waves,y){
    const far=smoothstep(r,.172,.43);
    if(city)return y*(1-far*(garden?.75:.35));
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
    if (upland && r<.5 && sin(x*46+z*32)<-.4) {
      put('rock',0x887566,x,y,z,size,size*.78,size*1.4,a);
      return;
    }
    if (rock && r<.49 && abs(z+.32)<.078) {
      put('rock',0x595d48,x,y,z,size*1.53,size*(1.3+cos(33*x)),size*1.4,a);
      return;
    }
    const scale=garden?.63:river?.78:cloud?1.09:gulf?.67:rock?1.22:.88;
    if(gulf && r<.51 && sin(a*11)>.38) {
      plant({...stand,habitat:{...habitat,crown:'palm'}},x,y,z,size*.51,a,r);
    } else plant(stand,x,y,z,size*scale,a,r);
  }
  function populate({put,random,height,density}) {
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
        put('rainCrown',i%3?0x236241:0x3c8242,x,height(x,z)+w*.32,z,w,w*1.14,w*.92,a);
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

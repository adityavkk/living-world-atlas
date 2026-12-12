import { Color, MathUtils } from 'three';
import { lutField } from './models/lut-kaluts.js';

const { sin,cos,abs,hypot,min,PI }=Math;
const {smoothstep:fade,lerp}=MathUtils;

// Distance from the banks of the Torne. A quarter bend joins the reach
// below the hotel to the river winding away through the birch forest.
function torne(x,z) {
  let distance;
  if (x>=-.14 && z>=-.056) {
    const t=fade(x,.08,.58);
    distance=abs(z-.094-.04*sin(x*6)*t)-(.024+.088*t+.048*fade(-x,.02,.14));
  } else if (z>=-.056) {
    distance=abs(hypot(x+.14,z+.056)-.15)-.072;
  } else {
    const t=-z-.056;
    const reach=fade(t,0,.46);
    distance=abs(x+.29-reach*(.17*sin(t*5.7-.42)+.05*sin(t*11.4)))-.072-.036*reach;
  }
  return distance+.003*sin(x*76+7*z)+.003*cos(z*43+x*56);
}
// Positive inland on either margin of the salt pan. Two low tongues of
// grassland reach into the flat, separated by broad shimmering salt.
const farShore=x=>-.89-.32*Math.exp(-x*x*14)+.094*sin(8*x)+.073*cos(19*x)+.029*sin(34*x+1);
const pan=(x,z)=>Math.max(farShore(x)-z,z+.024+.034*sin(x*14)+.015*cos(x*34+z*8)+
  .029*sin(x*7)+.105*fade(abs(x),.12,.24)+.094*fade(abs(x),.46,1.1));
const lake=(x,z)=>hypot((x+.14)/.82,(z+.86)/.435)+.054*sin(17*x+cos(z*9))+.024*cos(z*27-x*23);
const springs=[[-.235,-.11,.063,.045],[.196,.039,.057,.04],[-.185,.067,.039,.031],[.25,-.227,.098,.043],[-.09,-.215,.06,.027]];
function sinter(x,z) {
  let d=10;
  for(const [u,v,w,h] of springs)d=min(d,hypot((x-u)/w,(z-v)/h));
  return d+.073*cos(105*x+39*z)+.05*sin(99*z);
}

const ice=new Color(0x5391b6),snow=new Color(0xf3faff),salt=new Color(0xf8f6e9);
const brine=new Color(0xbdd8df),oasis=new Color(0x988e40),bark=new Color(0xa55f2f);
const foam=new Color(0xfff3d8),water=new Color(0x0e90aa),grass=new Color(0x658344);

// Distance between the two nearest crystal plates. A dark narrow fissure
// with a sunlit lip runs along the boundary. Fade before the edges alias.
const panCrust=`
  vec2 plate=uvM*36.;
  plate+=.085*sin(plate.yx*3.1)+.037*sin(plate*10.3+plate.yx*4.);
  vec2 cellM=floor(plate), fM=fract(plate);
  float nearestM=4., secondM=4.;
  for(int iy=-1;iy<=1;iy++)for(int ix=-1;ix<=1;ix++){
    vec2 offsetM=vec2(float(ix),float(iy));
    vec3 hM=fract((cellM+offsetM).xyx*vec3(.1531,.1973,.1137));
    hM+=dot(hM,hM.yzx+31.271);
    vec2 pointM=fract((hM.xx+hM.yz)*hM.zy);
    vec2 deltaM=offsetM+.16+.68*pointM-fM;
    float dM=dot(deltaM,deltaM);
    secondM=min(secondM,max(nearestM,dM));
    nearestM=min(nearestM,dM);
  }
  float gapM=sqrt(secondM)-sqrt(nearestM);
  float aaM=clamp(length(fwidth(uvM))*22.,.005,.11);
  float crackM=1.-smoothstep(.018-aaM,.036+aaM,gapM);
  float rimM=1.-smoothstep(.039-aaM,.089+aaM,gapM);
  float coverageM=wet*(1.-smoothstep(.002,.008,length(fwidth(uvM))));
  diffuseColor.rgb*=1.-wet*.072+coverageM*(.2*rimM-.67*crackM-.17*nearestM);
  diffuseColor.rgb+=vec3(.25,.23,.16)*wet*mask*step(.927,speckle)*max(0.,light);
  float shimmerM=sin(312.*uvM.y+1.9*sin(48.*uvM.x+mineralTime*1.65));
  float brineM=smoothstep(.23,.49,-uvM.y)*smoothstep(.38,.87,
    sin(54.*uvM.y+2.6*sin(12.*uvM.x)+.29*shimmerM));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.59,.63),.48*brineM*wet);
`;

// Keep local surface detail in the existing terrain pass. The same overlay
// follows the terrain's shadowing, fog, sky illumination and time uniform.
function glints(group,time,flat) {
  const material=group.children.find(o=>o.geometry?.attributes?.occlusion)?.material;
  if(!material)return;
  const old=material.onBeforeCompile;
  material.customProgramCacheKey=()=>flat?'salt-crust':'ice-or-lake';
  material.onBeforeCompile=shader=>{
    old(shader);
    shader.uniforms.mineralTime=time;
    shader.fragmentShader='uniform float mineralTime;\n'+shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      {
        vec2 uvM=terrainXZ;
        float wet=${flat?'smoothstep(.094,.49,diffuseColor.b)':'smoothstep(.024,.114,diffuseColor.b-diffuseColor.r)'};
        vec2 ripples=uvM*vec2(91.,617.);
        ripples += vec2(2.3*sin(ripples.y*.31+cos(ripples.x)),4.7*sin(ripples.x*.52));
        float speckle=fract(4378.236*sin(dot(floor(uvM*455.),vec2(23.19,3.88))));
        float light=sin(ripples.y+3.7*cos(ripples.x+mineralTime*.56)+mineralTime*.79);
        float mask=1.-smoothstep(.001,.006,length(fwidth(uvM)));
        float glint=smoothstep(.85,1.,light)*smoothstep(.12,.91,sin(uvM.x*530.+cos(uvM.y*95.)));
        ${flat?panCrust:''}
        roughnessFactor=mix(roughnessFactor,.34,wet);
        diffuseColor.rgb+=vec3(.10,.14,.16)*glint*mask*wet*speckle;
      }`);
  };
}

function pines({put,height,density,random}) {
  for(let i=0;i<132*density;i++){
    const a=2*PI*random(),r=.19+random()**1.5*1.44;
    const x=r*cos(a),z=r*sin(a);
    for(let j=0;j<7;j++){
      const b=j*2.4+a,span=.027*Math.sqrt(j);
      const u=x+span*cos(b),v=z+span*sin(b);
      if(torne(u,v)<.023||hypot(u,v)<.154||v>0&&abs(u-.25*v)<.144)continue;
      const h=(.024+.067*random())*(1-.41*fade(r,.2,.96));
      const w=h*(.15+.11*random());
      put('snowFir',j%3?0xf3fbff:0xd3e4e8,u,height(u,v)-.001,v,w,h,w,b);
    }
  }
  // Raised timber huts at the forest edge on the opposite bank.
  for(const [x,z] of [[-.49,-.11],[-.535,-.19],[.34,-.24],[.42,-.25],[.39,-.34]]){
    const y=height(x,z);
    put('house',0xa73521,x,y+.009,z,.054,.029,.031);
    put('roof',0xf4fbff,x,y+.03,z,.049,.016,.031,.785);
    for(const s of [-1,1])put('streetlight',0xffdf96,x+s*.013,y+.014,z+.016,.008,.009,.001);
  }
}

function savanna({put,height,density,random}) {
  for(let i=0;i<620*density;i++){
    const x=(random()-.5)*2.53,z=.038+(random()-.2)*1.2;
    if(pan(x,z)<.073||abs(x)<.19||sin(x*26+z*17)+cos(z*22)<.25)continue;
    const y=height(x,z),h=.02+random()*.045;
    put('trunk',0x654736,x,y+h*.36,z,h*.073,h*.77,h*.073);
    for(const s of [-1,0,1]){
      const a=s*.54;
      put('trunk',0x5b432d,x+h*s*.12,y+h*.56,z,h*.048,h*.5,h*.05,0,-a);
      put('crown',s===0?0x809445:0x566734,x+s*h*.24,y+h*(s?.74:.84),z,h*.41,h*.16,h*.47,a);
    }
  }
  // Sparse distant mopane scrub marks the opposite shore.
  for(let i=0;i<320*density;i++){
    const x=(random()-.5)*2.45,z=farShore(x)-.026-random()*.128;
    if(sin(23*x)+cos(z*45)+.37*cos(x*73)<.24)continue;
    const h=.009+random()*.025;
    put('crown',i%2?0x53552b:0x676537,x,height(x,z)+h*.22,z,h*1.6,h*.8,h*1.1,i);
  }
  // Irregular tussocks around the watering hole, on the bare salt edge
  // and beside the springbok. Leave the tracks to the pool open.
  for(let i=0;i<450*density;i++){
    const x=(random()-.5)*.98,z=random()*.59-.21;
    if(pan(x,z)<.012||hypot((x+.005)/.095,(z-.05)/.052)<1.04||
       sin(x*55+cos(z*33))+cos(61*z)+.67*sin(x*90-z*59)<.07)continue;
    for(let j=0;j<6;j++){
      const a=j*2.4+i,r=j*.0037;
      const u=x+r*cos(a),v=z+r*sin(a),h=.003+random()*.01;
      put('sedge',[0xd5ac58,0x9f953e,0xddc36d,0xb88039][(i+j)%4],
        u,height(u,v),v,h*.86,h,h*.7,a);
    }
  }
  // Springbok follow the fringe of the pan in loose family groups.
  for(const [x,z,count] of [[-.27,-.018,6],[.222,-.039,5],[.083,-.224,5]]){
    for(let j=0;j<count;j++){
      const u=x+.039*(j%3)+random()*.021,v=z-.044*Math.floor(j/3)+.028*random();
      const y=height(u,v),s=.63+.45*random(),dir=x>0?-1:1;
      const grazing=(j+1)%3===0&&z>-.1;
      const neck=grazing?.009:.016,head=grazing?.004:.0205;
      const oval=(mat,dx,h,w,r,d)=>put('hull',mat,u+dx*s*dir,y+h*s,v,w*s,r*s,d*s);
      oval(0xa86a38,0,.012,.009,.0045,.004);
      oval(0xf7ecce,0,.0104,.008,.0035,.0041);
      oval(0x402514,0,.0118,.0086,.001,.0043);
      oval(0x9e663f,.007,neck,.0025,.0055,.0024);
      oval(0xc79057,.009,head,.003,.002,.0024);
      oval(0x372317,.011,head-.0005,.0015,.0012,.0013);
      for(const side of [-1,1]){
        for(const d of [-1,1])put('trunk',0x513825,u+side*.005*s,y+.005*s,v+d*.002*s,.001*s,.011*s,.001*s);
        const dx=grazing?.011:.008;
        put('trunk',0x39291f,u+dx*s*dir,y+(head+.003)*s,v+side*.0013*s,.00075*s,.006*s,.0007*s,0,(grazing?-.65:.34)*dir);
      }
    }
  }
}

function rotorua({put,height,random,density}) {
  for(let j=0;j<6;j++)for(let i=-9;i<=9;i++){
    const x=i*.058+.042*j,z=-.245-.05*j;
    if(lake(x,z)<1.08||sinter(x,z)<1.66||random()<.19)continue;
    const y=height(x,z),h=.009+random()*.012;
    put('house',i%3?0xe6dec5:0xb6beae,x,y+h*.34,z,.039,h*1.36,.029);
    put('roof',[0x914334,0x537674,0x546471,0x7d6a51][Math.abs(i+j)%4],x,y+h+.005,z,.033,.012,.024,.785);
  }
  for(let i=0;i<1150*density;i++){
    const a=random()*PI*2,r=.16+random()**1.43*1.35;
    const x=r*cos(a),z=r*sin(a);
    if(lake(x,z)<1.03||sinter(x,z)<1.41||z<-.23&&z>-.54&&abs(x)<.52||z>0&&abs(x)<.169)continue;
    if(sin(x*44+cos(z*21))+sin(z*30)<-.36)continue;
    const h=(.012+random()*.055)*(r<.31?.61:1),y=height(x,z);
    put('trunk',0x65412b,x,y+h*.35,z,h*.083,h*.79,h*.083);
    if(i%3===0)put('pine',0x215634,x,y+h*.74,z,h*.28,h*1.19,h*.28);
    else put('leaves',i%2?0x39774b:0x5d8a43,x,y+h*.72,z,h*.53,h*.48,h*.51,a);
  }
}

export function mineralLandscape(name,level) {
  if(/lut desert|dasht-e lut|kaluts/i.test(name))return lutField(level);
  const winter=/icehotel/i.test(name),flat=/etosha/i.test(name);
  if(!winter&&!flat&&!/rotorua/i.test(name))return null;
  return {
    yaw:winter?.26:flat?-.07:.1, tilt:winter?12:flat?3:11,
    relief(x,z,waves){
      const r=hypot(x,z),y=level+.00016;
      if(winter)return y+fade(torne(x,z),0,.16)*fade(r,.132,.49)*(.026+.013*waves+.086*fade(r,.57,1.56));
      if(flat){
        const far=fade(farShore(x)-z,0,.17);
        return y+far*(.033+.019*waves+.013*cos(18*x))+
          fade(pan(x,z),.012,.32)*fade(r,.14,.44)*(.009+.005*waves);
      }
      const bank=fade(lake(x,z),.91,1.12);
      const valley=.008+.003*waves+.16*fade(r,.6,1.25)*(.65+.3*waves);
      return y+fade(r,.135,.23)*lerp(-.009,valley*fade(sinter(x,z),.93,1.8),bank);
    },
    tint(t,x,z,y){
      if(winter){
        const bank=torne(x,z);
        t.copy(ice).lerp(snow,fade(bank,-.008,.012)).multiplyScalar(1+.048*cos(68*x+31*z));
      }else if(flat){
        const bank=pan(x,z);
        t.copy(salt).lerp(brine,.31+.23*sin(61*z+2*sin(x*14)+1.7*cos(x*23)));
        t.lerp(oasis,fade(bank,-.012,.061)).lerp(bark,.24*fade(bank,.04,.15));
        t.multiplyScalar(1+fade(bank,.01,.08)*(.12*sin(51*x+83*z)+.097*cos(82*z-34*x)));
      }else{
        const pool=sinter(x,z);
        t.copy(water).lerp(foam,fade(pool,.78,1.04)).lerp(grass,fade(pool,1.13,1.68));
        t.lerp(foam,.68*fade(hypot(x,z),.068,.122)*(1-fade(hypot(x,z),.128,.21)));
        t.lerp(water,1-fade(lake(x,z),.91,1.02)).multiplyScalar(1-.51*fade(y,.06,.23));
      }
    },
    populate(args){
      glints(args.group,args.time,flat);
      (winter?pines:flat?savanna:rotorua)(args);
    }
  };
}

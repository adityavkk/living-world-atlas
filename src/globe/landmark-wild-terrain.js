import { Color, MathUtils } from 'three';
const { abs, sin, cos, min, max, hypot } = Math;
const { smoothstep, lerp, clamp } = MathUtils;

// Continue the exact banks from the turntable out into the landscape.
// Mouth positions on the model rim scale with the original tree
// layout. Farther out the river can widen and follow the local valley.
export function forestWaterways(survey, scale, level, phase) {
  if (!survey) return null;
  const coast=survey.some(s=>s.beach);
  const radius=survey.length>1 ? .041 : .018;
  function terrain(x,z,r,waves,y) {
    const u=x/scale.width;
    const t=clamp(.5+u/.274,0,1)*4;
    const k=min(3,Math.floor(t)), f=.5-.5*cos(Math.PI*(t-k));
    const outer=smoothstep(abs(u),.095,.34);
    const turn=.089*sin(9*u+phase)+.042*waves;
    let shore=Infinity;
    for(const {bends,width,beach} of survey){
      const mid=lerp(bends[k],bends[k+1],f);
      const centre=mid*.001 + outer*turn;
      const bank=centre-z/scale.depth;
      const channel=width*(survey.length>1 ? .00072 : .001)*(1+.13*sin(7*t));
      const far=coast ? 0 : outer*(radius+.011*cos(12*u+phase));
      shore=min(shore,(beach?bank:abs(bank))-channel-far);
    }
    const forest=level+.0003+smoothstep(r,.125,.29)*max(.006,y+.015);
    // Keep the waterline in the nearly linear section of the bank.
    // A flat shelf at sea level turns coarse triangles into jagged inlets.
    const land=shore*.78+.002;
    return level+Math.max(-.013,Math.min(forest-level,land));
  }
  return {terrain, coast};
}

// Continue the ALMA plateau into the western Cordillera, and the
// sandstone corridors of Wadi Rum past the near natural bridge.
export function desertHorizon(name) {
  const rum=/wadi rum/i.test(name), alma=/atacama desert/i.test(name);
  if(!rum && !alma)return null;
  const wall=new Color(rum?0xa45131:0x986d59),crest=new Color(rum?0xc4774b:0xe9ddc8);
  const blocks=[[-.37,-.21,.13,.24,.15],[.42,-.18,.19,.26,.125],[-.21,-.53,.22,.13,.153],
    [.1,-.76,.27,.15,.172],[-.79,.26,.23,.27,.16],[.52,.36,.14,.19,.09]];
  function terrain(x,z,r,waves,level){
    const reach=smoothstep(r,.117,.26);
    if(rum){
      let mesa=0;
      for(const [u,v,w,d,h] of blocks){
        const a=abs(x-u)/w,b=abs(z-v)/d;
        const outcrop=max(a,b)+.22*min(a,b)+.086*waves+.044*sin(114*x+63*z);
        mesa=max(mesa,h*(.12+.88*(1-smoothstep(outcrop,.63,1.16)))*(.95+.09*waves));
      }
      return level+.00015+reach*(mesa+.006*waves+.003*sin(44*x+12*z))+
        smoothstep(r,.59,1.36)*(.125+.066*waves);
    }
    const v=hypot(x+.32,z+.49);
    const shoulder=.255*max(0,1-v/.44)**1.5;
    const ridge=smoothstep(r,.36,.83)*(.084+.036*waves+.017*sin(28*x+3*z));
    const fault=.028*abs(sin(21*x+9*z+1.21*waves))**2;
    const fold=.036*abs(cos(13*x-19*z))+.013*sin(91*x+36*z);
    return level+.00016+.015*smoothstep(r,.075,.138)+reach*(.007*waves+.004*cos(43*z+13*x)+ridge+
      shoulder+smoothstep(-z+.46*abs(x),.1,.37)*(fault+fold));
  }
  function tint(color,x,z,y){
    if(rum){
      const band=y+.004*sin(16*x+5*z);
      color.setRGB(.686,.265,.087).lerp(wall,smoothstep(y,.034,.085))
        .lerp(crest,smoothstep(band,.103,.136));
      color.multiplyScalar(1+.075*sin(band*242)+.08*cos(57*x+21*z));
    }else{
      color.setHex(0xc49b72).lerp(wall,smoothstep(y,.05,.145))
        .lerp(crest,smoothstep(y,.19,.29));
      const bed=438*y+25*x+3*cos(37*z+46*x);
      color.multiplyScalar(1+.078*cos(89*z-18*x)+.095*sin(25*x+26*z)+.11*sin(bed)*smoothstep(y,.035,.079));
      const basin=hypot((x-.274)*.72,z+.078+.024*sin(27*x));
      color.lerp(crest,.91*(1-smoothstep(basin,.039,.068)));
    }
  }
  function plateau({put,height,random,density}){
    // Continue the antenna service road onto the puna. Use short surveyed
    // spans so the roadway sits on the same triangles as the stone fans.
    const route=t=>[.115+t,.024+(.11*sin(11*t)-.24*t)*smoothstep(t,.014,.21)];
    for(let i=0;i<170;i++){
      const [x,z]=route(i*.004), [u,v]=route((i+1)*.004);
      const y=height(x,z),h=height(u,v), width=hypot(u-x,v-z);
      put('road',0xb0906e,(x+u)/2,(y+h)/2+.00018,(z+v)/2,
        hypot(width,h-y)+.00084,.00038,.0045,-Math.atan2(v-z,u-x),Math.atan2(h-y,width));
    }
    const palette=[0x83553d,0x986f53,0x6d493b,0xc69062];
    for(let i=0;i<83*density;i++){
      const x=random()-.5,z=random()*.54-.36;
      if(hypot(x,z)<.158 || abs(z-route(x-.115)[1])<.023 || x>.16&&z<0&&z>-.16)continue;
      for(let j=0;j<13;j++){
        const u=x+random()*.069,v=z+.022*random(),w=(.0009+.009*random()**3)*(z>.11?.46:1);
        put('rock',palette[j%4],u,height(u,v),v,w*1.7,w*.72,w,i*.09);
      }
    }
  }
  return {terrain,tint,tilt:rum?4:1,populate:alma?plateau:null};
}

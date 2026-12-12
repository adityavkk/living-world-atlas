import { MathUtils } from 'three';
import { islandProfileId, beachLine } from './models/island-profiles.js';

const {abs,sin,cos,hypot,max}=Math;
const {smoothstep,lerp}=MathUtils;

// The foreground sculpture provides the tidal zone. Continue the
// coastline beyond it, opening the seaward side of each bay onto ocean.
export function islandCoast(country,landmark){
  const id=islandProfileId(country,landmark);
  if(!id)return null;
  const keys=['exuma cays','bazaruto','laura beach','orango islands','joao vieira'];
  const flats=keys.includes(id),sand=id==='bazaruto';
  const cliff=['mapu','alofaaga','bathsheba','to-sua'].includes(id);
  const inlet=['marigot bay','maracas bay','river no. 2','banana islands'].includes(id);
  const beach=['lalomanu','beau vallon','anse source','anibare bay','bathsheba','negril','maracas bay','bahia de las aguilas'].includes(id);
  const ledge=id==='mapu'||id==='alofaaga';
  const open=['yasawa islands','nosy be','banana islands'].includes(id);
  const yaw=id==='to-sua'?.37:inlet?.26:cliff?-.29:id==='anse source'?.19:-.12;
  const tilt=id==='to-sua'?26:cliff?6:flats?16:9;
  const water=flats?(id==='orango islands'?0x278474:0x25aebb):cliff?0x146687:0x188e9d;
  function terrain(x,z,r,waves,y,sea){
    const shoal=sea-.027;
    // The eastern seacliff runs beside the garden. Hide the coarse mesh
    // behind the hand-cut rock wall and ease it back out at either end.
    if(id==='to-sua'){
      const reach=smoothstep(abs(z),.073,.099);
      const offshore=.101+.023*sin(30*z)+.014*waves;
      const edge=lerp(lerp(.094,.116,reach),offshore,smoothstep(abs(z),.102,.164))-x;
      const shelf=smoothstep(r,.085,.111)*smoothstep(edge,-.008,.006);
      const inland=smoothstep(r,.139,.36);
      const lawn=.051-.098*z*(1-inland)+inland*Math.max(-.006,.021*waves+.53*y);
      return lerp(shoal,sea+lawn,shelf);
    }
    if(beach||ledge){
      const u=MathUtils.clamp((1000*x+(id==='negril'?25:0))/(id==='negril'?90:119),-1,1);
      const remote=smoothstep(abs(x),.118,.30);
      const near=ledge?.012:beachLine(id,u)/1000-.018;
      const coast=lerp(near,.055*sin(x*9)+.027*waves,remote)-z;
      const back=smoothstep(coast,.03,.17);
      return lerp(shoal,sea+(ledge?.016:.008)+back*(.038+.014*waves+.72*y),smoothstep(coast,-.017,.024));
    }
    if(id==='marigot bay'){
      const coast=.105*sin(3.1*abs(x))-.062-z+.024*waves;
      const arms=smoothstep(abs(x),.044,.103);
      const bay=lerp(lerp(-.069,.02,arms),coast+z,smoothstep(r,.115,.25))-z;
      return lerp(shoal,sea+.009+smoothstep(bay,.027,.18)*(.058+.026*waves+.75*y),smoothstep(bay,-.018,.021));
    }
    if(r<.097&&(flats||open))return shoal;
    if(flats){
      const swash=z+.295+.105*sin(6*x)+.023*waves;
      const spit=.041+.042*cos(15*x)+.024*waves-abs(swash);
      return lerp(shoal,sea+(sand?.031:.01)+.004*waves,smoothstep(spit,-.018,.024));
    }
    if(open){
      const reach=.25+.12*sin(11*x)+.069*waves-hypot(x*.52,z+.62);
      return lerp(shoal,sea+.021+.095*reach+.72*y,smoothstep(reach,-.024,.035));
    }
    // River No. 2 keeps a narrow open channel behind the tidal spits.
    const bend=6*MathUtils.clamp((z+.075)/.144,0,1);
    const bank=abs(x+.012-.031*sin(bend))-.024+.009*sin(25*z);
    const coast=.048+.11*sin(3.1*abs(x))-z+.026*waves;
    const dist=smoothstep(bank,-.015,.022)*smoothstep(coast,-.016,.046);
    const slope=max(0,.028*waves+.016*cos(26*x+12*z)+.055);
    return lerp(shoal,sea+.012+.81*y+slope*smoothstep(r,.104,.234),dist);
  }
  return {terrain,yaw,tilt,water,garden:id==='to-sua'};
}

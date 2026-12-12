import { MathUtils } from 'three';
import { islandProfileId } from './models/island-profiles.js';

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
  const beach=['lalomanu','beau vallon','anse source','anibare bay','bathsheba','negril'].includes(id);
  const open=['yasawa islands','nosy be','banana islands'].includes(id);
  const yaw=inlet?.26:cliff?-.29:id==='anse source'?.19:-.12;
  const tilt=id==='to-sua'?23:cliff?6:flats?16:9;
  const water=flats?(id==='orango islands'?0x278474:0x25aebb):cliff?0x146687:0x188e9d;
  function terrain(x,z,r,waves,y,sea){
    const shoal=sea-.027;
    if(r<(beach?.045:.097))return shoal;
    if(flats){
      const swash=z+.295+.105*sin(6*x)+.023*waves;
      const spit=.041+.042*cos(15*x)+.024*waves-abs(swash);
      return lerp(shoal,sea+(sand?.031:.01)+.004*waves,smoothstep(spit,-.018,.024));
    }
    if(open){
      const reach=.25+.12*sin(11*x)+.069*waves-hypot(x*.52,z+.62);
      return lerp(shoal,sea+.021+.095*reach+.72*y,smoothstep(reach,-.024,.035));
    }
    const curve=inlet?.11*sin(3.1*abs(x)):(beach?.012:.064)*sin(x*6.7);
    const coast=curve-z-(beach?.04:.096)+(beach?.012:.026)*waves;
    const dist=(beach?smoothstep(r,.045,.093):smoothstep(r,.097,.16))*smoothstep(coast,-.016,.046);
    const slope=max(0,.028*waves+.016*cos(26*x+12*z)+.055);
    const upland=cliff?.019+.021*slope+.14*y:.014+.81*y+slope*smoothstep(coast,.027,.234);
    return lerp(shoal,sea+upland,dist);
  }
  return {terrain,yaw,tilt,water};
}

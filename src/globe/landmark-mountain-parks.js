import { Color, MathUtils } from 'three';
import { mountainSite, tara } from './models/mountain-parks.js';

const { smoothstep: fade, lerp }=MathUtils;
const { sin, cos, hypot, abs, max, PI }=Math;
const fir=new Color(0x345f44), rock=new Color(0x898882), snow=new Color(0xe5edf1);
const meadow=new Color(0x809349), straw=new Color(0xc2a469);

// Long folded ridges break into smaller, oblique spurs above the treeline.
function ranges(x,z,r,waves){
  const fold=abs(sin(8*z+3*x+1.4*sin(6*x)+waves*.48));
  const spurs=abs(sin(22*x-9*z+2*waves))+.49*abs(cos(49*x+31*z+waves));
  return fade(r,.245,1.12)*max(.035,.286+.068*waves-.155*fold-.076*spurs);
}

export function mountainGrounds(name,level){
  const site=mountainSite(name);
  if(!site)return null;
  const gorge=site.sea;
  const datum=gorge ? level+.00015 : 0;
  function terrain(x,z,r,waves){
    // Keep the coarser ground underneath the carved relief until the
    // perimeter, then let it take over before the turntable's cut face.
    const blend=fade(r,.157,.222);
    const near=r<.222 ? site.height(x,z) : 0;
    const roll=.009*sin(36*x+12*z+waves)+.006*cos(48*z-12*x)+.006*waves;
    const far=ranges(x,z,r,waves);
    let y;
    if(gorge){
      const bank=abs(x-tara(z));
      const margin=bank-.016-.013*fade(abs(z),.14,.38);
      const hills=.107+.027*waves+roll+far+.025*fade(-z,.12,.31);
      const cliff=fade(margin+.004*sin(z*99),.002,.054+.037*fade(r,.13,.34));
      y=.004+.028*fade(margin,-.008,.021)+(hills-.032)*cliff;
    }else{
      y=.04+roll+far*.67;
    }
    const edge=fade(r,.114,.151);
    const cover=gorge ? .008*fade(abs(x-tara(z)),.014,.049) : .003;
    // The low-resolution grid cannot trace the narrow couloirs. Rejoin
    // the model only at the foot, where there is no snow or steep relief.
    return lerp(lerp(.004,near+cover,edge),y,blend);
  }
  function heightAt(x,z){
    return hypot(x,z)<.156 ? site.height(x,z) : 0;
  }
  function tint(c,x,z,y){
    const r=hypot(x,z);
    if(gorge){
      const cliff=1-fade(abs(x-tara(z)),.046,.085);
      c.copy(fir).lerp(meadow,.22+.12*sin(x*21+z*44)+.081*cos(z*62))
        .lerp(rock,max(cliff,fade(y,.149,.235)))
        .lerp(snow,fade(y+.017*cos(59*x-26*z),.269,.34));
    }else{
      c.copy(straw).lerp(meadow,.48+.27*sin(z*22+x*37)+.18*cos(x*57-15*z))
        .lerp(rock,fade(y,.066,.146)).lerp(snow,fade(y,.184,.242));
    }
    c.multiplyScalar(.97+.1*sin(119*x+14*z)*cos(68*z+12*x)+.08*sin(47*x-45*z+9*r));
  }
  function populate({put,height,density}){
    let seed=1465;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    if(gorge){
      // Group trees on the benches, leaving the steep limestone exposed.
      for(let i=0;i<2450*density;i++){
        const a=random()*2*PI, r=.157+.82*random()**1.64;
        const x=r*cos(a), z=r*sin(a), y=height(x,z);
        if(y>.208||y<.072||abs(x-tara(z))<.063||sin(x*39)+cos(z*32)<-.96)continue;
        const h=(.008+.014*random())*(1+1.35*r);
        put('firBoughs',random()<.6?0x225336:0x406d3b,x,y+.34*h,z,.26*h,h,.26*h,a);
      }
      return;
    }
    // In the Lar meadows the scarlet poppies form irregular drifts among
    // clumps of sage and loose volcanic scree.
    for(let i=0;i<285*density;i++){
      const a=random()*2*PI, r=.143+.42*random()**1.6;
      const x=r*cos(a), z=r*sin(a);
      const blooms=sin(62*x+z*27)+cos(72*z-x*39)>.55;
      for(let j=0;j<(blooms?17:5);j++){
        const u=x+(random()-.5)*.032, v=z+(random()-.5)*.016;
        if(hypot(u,v)<.158)continue;
        const y=height(u,v), w=(.0007+random()*.0026)*(blooms ? .59 : 1);
        const color=blooms ? (random()<.64?0xb73827:0xec5635) :
          random()<.36 ? 0x80634d : random()<.6 ? 0x67733b : 0x909544;
        put('rock',color,u,y+.22*w,v,w,.77*w,w*.8,a);
      }
    }
  }
  const camera=gorge ? {home:.302,yaw:-.092,tilt:7,focusX:0,focusY:.077,focusZ:0}
    : {home:.413,yaw:.20,tilt:-4,focusX:0,focusY:.101,focusZ:-.015};
  const description = gorge ? 'The five concrete arches of the Đurđevića Tara Bridge span a turquoise river between forested limestone cliffs.' :
    'Snow traces the radial gullies of Mount Damavand above a steppe dotted with red poppies.';
  return {sea:gorge,datum,terrain,heightAt,tint,populate,description,...camera};
}

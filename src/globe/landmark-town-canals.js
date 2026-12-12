import {MathUtils} from 'three';
const {cos,sin,abs,hypot,max}=Math;
const {lerp,smoothstep}=MathUtils;
export const townWater=new Set(['amsterdam_canals','bruges','antwerp','minsk','monte_carlo','brazzaville','petersburg','hallgrimskirkja','thimphu']);

// Stretch the miniature waterways out to the skyline. The width, curve
// and bank treatments are illustrative, separate from the map extract.
const center = {
  amsterdam_canals:x=>.066+.057*smoothstep(abs(x),.17,.62)*sin(5*x),
  bruges:x=>.077+.075*smoothstep(abs(x),.14,.54)*sin(8*x),
  petersburg:x=>-.356+.061*sin(4*x),
  brazzaville:x=>-.427+.052*sin(5*x),
  minsk:x=>-.285+.077*sin(7*x)
};
const halfWidth={amsterdam_canals:.048,bruges:.027,petersburg:.139,brazzaville:.241,minsk:.058};
export function townRelief(key,x,z,waves,y,level,sea){
  const r=hypot(x,z);
  const h=key==='bruges'?.024:key==='amsterdam_canals'?.026:max(.01,level);
  const edge=smoothstep(r,.16,.43);
  let bank,land=h+edge*(.003+.26*y);
  if(center[key])bank=abs(z-center[key](x))-halfWidth[key];
  if(key==='antwerp')bank=.275+x+.047*sin(8*z);
  if(key==='hallgrimskirkja'){
    bank=.372+z+.1*sin(8*x);
    land+=.26*smoothstep(r,.8,1.7)*(.65+.32*waves);
    if(z<-.76+.048*waves)bank=-z-.76+.048*waves;
  }
  if(key==='monte_carlo'){
    bank=.255+z+.06*sin(x*9);
    land+=smoothstep(r,.15,.82)*max(0,.216*z+.085*waves+.088);
  }
  if(key==='thimphu'){
    bank=abs(x-.237-.031*sin(z*9))-.024;
    land+=smoothstep(abs(x),.35,1.27)*(.335+.12*waves);
  }
  return lerp(sea-.025,land,smoothstep(bank,-.011,.011));
}
export function canalTown(key,{put,height,seaLevel:sea,random}){
  if(key==='thimphu'){
    for(let j=0;j<770;j++){
      const x=(j%2?-1:1)*(.33+.97*random()),z=random()*1.82-1.17;
      const y=height(x,z),h=.017+.034*random();
      put('pine',j%3?0x30573c:0x214439,x,y+h*.46,z,h*.26,h,h*.26);
    }
  }
  if(key==='brazzaville'){
    for(let j=0;j<91;j++){
      const x=random()*1.4-.7,z=center[key](x)+.18*sin(x*8+random()*.83);
      const w=.004+random()*.015;
      put('rock',j%3?0x77614f:0x524542,x,sea-.002,z,w,w*.59,w*.56,x*12);
      put('barge',0xddece7,x+.009,sea+.0003,z,.012,.0007,.003,x*4);
    }
  }
  if(['monte_carlo','hallgrimskirkja','antwerp'].includes(key)){
    for(let j=0;j<13;j++){
      const u=j*.077-.49,v=-.52+.078*sin(4*j);
      const x=key==='antwerp'?v:u,z=key==='antwerp'?u:v;
      if(height(x,z)>sea)continue;
      put('hull',j%2?0xd1c7ad:0x38516b,x,sea,z,.02,.005,.006,.22);
      put('terrace',0xf7f0e2,x,sea+.004,z,.017,.005,.008,.22);
      put('terrace',0x5d483f,x,sea+.018,z,.0009,.033,.0009);
      if(j%3)put('sail',0xf4e4ca,x+.004,sea+.021,z,.007,.022,.001,.22);
    }
  }
  if(!['amsterdam_canals','bruges','minsk','petersburg'].includes(key))return;
  const width=halfWidth[key],amsterdam=key==='amsterdam_canals';
  for(const side of [-1,1]){
    for(let i=-47;i<48;i++){
      const x=.016*i;
      if(amsterdam && abs(x)<.137 && side<0 || key==='bruges' && abs(x)<.101)continue;
      const slope=(center[key](x+.008)-center[key](x-.008))/.016;
      const z=center[key](x)+side*(width+.003),yaw=-Math.atan(slope);
      const top=amsterdam?.026:key==='bruges'?.024:.016;
      put('terrace',0x785c4c,x,sea-.012,z,.0165*hypot(1,slope),2*(top-sea+.012),.008,yaw);
      put('terrace',0xc5b8a6,x,top,z,.0166*hypot(1,slope),.0016,.011,yaw);
      if(i%4===0 && abs(x)>.145){
        put('terrace',0x373337,x,top+.009,z,.0012,.019,.0012);
        put('streetlight',0xffdf83,x,top+.019,z,.003,.004,.003);
        put('trunk',0x76553a,x+.018,top+.01,z,.002,.022,.002);
        put('crown',0x55763b,x+.018,top+.026,z,.009,.014,.009);
      }
      if(i%8===1 && abs(x)>.147 && key!=='petersburg'){
        const boat=z-side*.017;
        put('hull',i<0?0x234463:0x763e2c,x,sea+.001,boat,.019,.0034,.006,yaw);
        put('terrace',0xd5c1a1,x,sea+.004,boat,.022,.003,.008,yaw);
      }
    }
  }
  for(const x of [-.281,.362]){
    const z=center[key](x);
    for(let i=-7;i<=7;i++){
      const u=i/7,y=(key==='bruges'?.026:.019)+.017*(1-u*u)+(amsterdam?.011:0);
      put('terrace',0x735543,x,y,z+u*width,.028,.006,width*.18);
      for(const s of [-1,1]) {
        put('terrace',0x413d37,x+s*.013,y+.006,z+u*width,.001,.009,.001);
        put('terrace',0x413d37,x+s*.013,y+.010,z+u*width,.001,.0015,width*.19);
      }
    }
  }
}

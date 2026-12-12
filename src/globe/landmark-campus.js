import { pedestrian } from './landmark-street-life.js';

const {sin,cos}=Math;
const green=[0x255843,0x397454,0x5c8048,0x71964d];
const flags=[0xe64939,0xecd449,0x389451,0xf0ecd6,0x2a62ad];

export function campus(key,{put,height,random,seaLevel}){
  const kosovo=key==='pristina',bhutan=key==='thimphu';
  const park=kosovo||bhutan||['minsk','tartu_university','dublin','brazzaville','monte_carlo','antwerp','hallgrimskirkja'].includes(key);
  if(!park)return;
  const palm=key==='brazzaville'||key==='monte_carlo';
  const avenue=kosovo?.155:key==='dublin'?.126:.112;
  for(const side of [-1,1]){
    const x=side*avenue;
    const start=kosovo?-.146:.056;
    const end=kosovo?.17:.144;
    for(let i=0;i<10;i++){
      const z=start+(i+.5)*(end-start)/10;
      const y=height(x,z);
      if(y<seaLevel+.002)continue;
      const pitch=(end-start)/10;
      put('terrace',kosovo?0x5d904c:0x689350,x,y,z,.024,.002,pitch+.0002);
      if(i%2===1 || kosovo){
        const h=palm?.023:.011+random()*.012;
        put('trunk',0x66513e,x,y+h*.48,z,.0017,h,.0017);
        if(palm){
          for(let j=0;j<7;j++){
            const a=j*.898+i;
            put('crown',green[j%4],x+cos(a)*.006,y+h,z+sin(a)*.006,.01,.0018,.003,-a,-.24);
          }
        } else if(bhutan)put('pine',0x214d32,x,y+h,z,.009,.039,.009);
        else put('crown',green[i%4],x,y+h,z,.009,.013,.009);
      }
      if(i%3===1){
        put('terrace',0x32342f,x-side*.013,y+.008,z,.00095,.016,.00095);
        put('streetlight',0xfbd791,x-side*.013,y+.017,z,.0023,.003,.0023);
        put('terrace',0x865233,x-side*.014,y+.0016,z+.008,.003,.003,.009);
      }
    }
    if(bhutan){
      for(let i=0;i<12;i++){
        const z=.065+.006*i;
        const u=side*.081,h=height(u,z)+.035-.011*sin(i*Math.PI/11);
        if(!i || i===11)put('terrace',0x714227,u,h-.018,z,.0011,.037,.0011);
        put('terrace',0x766251,u,h,z,.0005,.00045,.0064,Math.PI/2,.28*cos(i*Math.PI/11));
        put('terrace',flags[i%5],u,h-.0035,z,.00062,.007,.005);
      }
    }
    for(let j=0;j<14;j++){
      const z=.109+random()*.034,u=side*(.011+.068*random());
      if(height(u,z)>seaLevel+.001)pedestrian(put,height,u,z,j+1);
    }
  }
}

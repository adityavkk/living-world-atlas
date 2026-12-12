import { pedestrian } from './landmark-street-life.js';

const {sin,cos}=Math;
const green=[0x255843,0x397454,0x5c8048,0x71964d];
const flags=[0xe64939,0xecd449,0x389451,0xf0ecd6,0x2a62ad];

export function campus(key,street){
  const {put,height,random,seaLevel}=street;
  const kosovo=key==='pristina',bhutan=key==='thimphu';
  if(kosovo)universityStreet(street);
  const park=kosovo||bhutan||['minsk','tartu_university','dublin','brazzaville','antwerp','hallgrimskirkja'].includes(key);
  if(!park)return;
  const palm=key==='brazzaville';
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

// The campus meets the boulevard at a row of recessed shop fronts.
// A stepped brick core and deep balcony bands pick up the architecture
// of the surrounding mapped streets without blocking the library courts.
function universityStreet({put,height,districtLot}) {
  const concrete=0xddd5bd, brick=0x984733, glass=0x324450;
  for(const side of [-1,1]){
    for(let i=0;i<5;i++){
      const x=(i-2)*.064, z=side*.174, y=height(x,z);
      if(side>0&&i!==0&&i!==4)continue;
      const floors=side>0?2:[6,4,3,5,7][i];
      const h=.013+floors*.009;
      put('terrace',0xbbb7a7,x,y,z,.065,.002,.048);
      put('terrace',glass,x,y+.006,z,.056,.012,.026);
      put('terrace',concrete,x,y+h,z,.06,.003,.031);
      put('terrace',brick,x-.019,y+h*.55,z,.011,h*1.12,.035);
      districtLot(x,z,.03,.02,y+h*1.12);
      for(const s of [-1,1]){
        for(let j=-2;j<=2;j++){
          const u=x+j*.012;
          put('terrace',concrete,u,y+.006,z+s*.014,.0015,.012,.002);
          put('terrace',flags[(j+2+i)%5],u,y+.009,z+s*.017,.011,.0015,.005,0,.09);
          if(j%2===0)put('streetlight',0xffb44c,u,y+.007,z+s*.013,.007,.00065,.0006);
        }
      }
      for(let j=0;j<floors;j++){
        const v=y+.012+j*.009;
        put('terrace',concrete,x,v,z,.058,.0016,.032);
        put('terrace',glass,x+.004,v+.0045,z,.044,.0078,.024);
        for(let k=-1;k<=2;k++) put('terrace',k===1?brick:concrete,x+k*.011,v+.005,z,.002,.009,.028);
        for(const s of [-1,1]){
          put('terrace',i%2?0xd3cbbd:0xb77854,x+.005,v+.002,z+s*.015,.044,.0026,.0012);
          if((j+i)%3===1)put('streetlight',0xffce86,x+.012,v+.005,z+s*.012,.008,.003,.001);
        }
      }
      for(let k=0;k<6;k++)pedestrian(put,height,x+(k-2.5)*.009,z-side*(.02+.001*sin(k*i)),k+i);
    }
    // Bus shelters, steel benches, bins and a sheltered bicycle rack.
    const x=side*.173;
    for(let i=0;i<4;i++){
      const z=(i-2)*.054, y=height(x,z);
      put('terrace',0x748998,x,y+.006,z,.001,.012,.026);
      put('terrace',0x32475b,x-side*.003,y+.012,z,.009,.001,.029);
      put('neon',0xffe199,x-side*.007,y+.011,z,.0005,.00065,.023);
      put('terrace',0x934a31,x-side*.002,y+.002,z,.003,.0015,.021);
      if(i%2)for(let k=-2;k<=2;k++){
        put('terrace',0x394e53,x+side*.006,y+.002,z+k*.004,.006,.004,.0006);
      }
    }
  }
}

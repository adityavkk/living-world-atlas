import { crossingZ } from './landmark-scramble.js';
// Work in the frame of the longest street wall of an OSM footprint.
// Details use the existing instanced layers and their shadow pass.
const { cos, sin, hypot, abs, floor, min } = Math;
const traditional = new Set(['Balkan','Georgian','Macedonian','Moldovan','Ruthenian','Baltic','Castilian','Dalmatian']);
const fabric = [0x297f78,0xac4933,0x2a496c,0xde9b42,0x546f46];
const theatre = [0xe45334,0x13cacc,0xffc74a,0x3570b8,0xc24483];

export function frontage(style,polygon,top,grade,seed,scene) {
  const { put, quality, r } = scene;
  if (r > [.40,.58,.75][quality]) return;
  let longest = 0, x, z, yaw;
  for (let i=0;i<polygon.length;i++) {
    const a=polygon[i], b=polygon[(i+1)%polygon.length];
    const w=hypot(b.x-a.x,b.y-a.y);
    if (w<=longest) continue;
    longest=w;
    x=(a.x+b.x)*.5; z=(a.y+b.y)*.5;
    // Positive-area polygons run clockwise on the south-positive map.
    yaw=Math.atan2(b.y-a.y,a.x-b.x);
  }
  if (longest<.011 || top-grade<.007) return;
  const c=cos(yaw),s=sin(yaw);
  function part(color,u,y,v,w,h,d,kind='terrace') {
    put(kind,color,x+u*c+v*s,y,z-u*s+v*c,w,h,d,yaw);
  }
  const w=longest, h=top-grade, trim=0xf5e5bc;
  const k=floor(seed*137)%5;
  const close=r<.45 && quality>0;
  if (style==='Tunisian') {
    const cobalt=0x185594;
    part(cobalt,0,grade+.0035,.0006,.005,.007,.0016);
    part(trim,0,grade+.0071,.0009,.007,.0012,.003);
    for (const side of [-1,1]) part(cobalt,side*w*.32,top-.004,.0006,.003,.004,.0016);
    if (seed>.54 && w>.016) {
      part(0xfff7e3,0,top,-.005,.004,.004,.004,'bazaarDome');
      if (close) for (let i=-2;i<=2;i++) part(cobalt,i*.003,top+.001,.002,.0008,.0009,.006);
    }
  } else if (style==='Equatorial'||style==='Guinean') {
    // Broad verandas shade the shopfronts.
    part(fabric[k],0,grade+.006,.002,w,.0015,.006);
    part(0xc7ad8b,0,grade,.002,w,.0015,.006);
    for (let i=-1;i<=1;i++) part(0xf8eed2,i*w*.45,grade+.003,.004,.0009,.006,.0009);
  } else if (traditional.has(style)) {
    const timber=style==='Georgian'||style==='Balkan'||style==='Macedonian';
    const paint=timber ? [0x784733,0x45756c,0x568592,0x8c4735,0x714e37][k] : 0x5a4c43;
    part(timber?paint:trim,0,top-.00065,0,w+.001,.0014,.0025);
    if (h>.013 && (seed>.4 || timber)) {
      const depth=timber?.0036:.0019, level=top-.007;
      const extent=timber?w*.87:min(.021,w*.67);
      part(timber?paint:trim,0,level,depth*.5,extent,.001,depth+.001);
      part(paint,0,level+.0023,depth,extent,.0007,.00055);
      if(close || timber) for(let i=-1;i<=1;i++) part(paint,i*extent*.46,level+(timber?.003:.0012),depth,.00064,timber?.006:.0024,.00064);
    } else if (close) {
      part(fabric[k],0,grade+.005,.001,w*.72,.0015,.0037);
    }
    if(seed>.47 && h>.012) part(0x956d57,w*.24,top+.003,-.004,.0023,.007,.0028);
  } else if (style==='Pristina') {
    // Late modernist concrete frames, brick cores and wraparound balcony lines.
    part(0xb6603b,-w*.34,top-h*.5,.001,w*.18,h+.003,.003);
    for(let y=top;y>grade+.006;y-=.007) part(0xe8dfca,0,y,.0009,w,.0012,.0035);
    if (close) part(0x464649,0,grade+.005,.001,w,.002,.004);
  } else if (style==='Tokyo'||style==='Taipei') {
    // Blade signs rise above the narrow shops. The vertical lettering is
    // suggested by short illuminated strokes at this scale.
    const side=k%2 ? -.4 : .4;
    const sign=min(.027,h*.78);
    if (seed>.32) {
      part(theatre[k],w*side,grade+h*.57,.0016,.004,sign,.003);
      for(let i=-1;i<=1;i++) part(0xffdfa7,w*side,grade+h*.57+i*sign*.26,.0032,.0021,.001,.00045,'signLight');
    }
    if (style==='Taipei' && h<.062) {
      part(fabric[k],0,grade+.007,.002,w,.0012,.005);
      for(const u of [-.45,.45])part(trim,w*u,grade+.003,.004,.0014,.0068,.0015);
    }
    if (w>.025 && seed>.61) part(0x708597,0,top+.002,-.006,w*.44,.005,.009);
  } else if (style==='Gulf') {
    for (let i=-2;i<=2;i++)part(0xe5c499,w*i*.217,top-h*.5,.0008,.0017,h+.002,.0024);
    part(trim,0,top,.0006,w,.002,.003);
  }
}

// The palace moat opens towards an illustrated Shibuya scramble crossing.
// Keep the sight line to the turrets clear between the two shopfronts.
export function shibuyaCrossing(put,height) {
  const z=crossingZ, y=height(0,z);
  // The pine-lined moat and broad east-west avenue leave a green belt
  // between the palace precinct and the distant animated crossing.
  put('terrace',0x404e5b,0,y+.001,-.261,.374,.002,.029);
  for(const side of [-1,1])for(let i=-14;i<=14;i++){
    const x=i*.012;
    put('terrace',0xe0dbbd,x,y+.002,-.261+side*.006,.006,.0004,.0009);
    if(abs(i)<3)continue;
    const v=-.261+side*(.023+.002*sin(i)),h=.009+.006*cos(i*19);
    put('trunk',0x6a4a32,x,y+.005,v,.001,.013,.001);
    put('crown',i%2?0x2c674f:0x4b784b,x,y+.009,v,.009,h,.008);
    if(i%4===0)put('streetlight',0xeec47d,x,y+.013,v-side*.007,.0015,.002,.0015);
  }
  put('terrace',0x464c58,0,y+.0007,z,.225,.002,.14);
  for(const a of [0,Math.PI*.5,Math.PI*.25,-Math.PI*.25]) {
    const count=abs(cos(2*a))>.5?7:5;
    for(const d of [-1,1]) for(let k=0;k<count;k++) {
      const u=d*(.021+k*.005);
      put('terrace',0xe3dcc7,u*cos(a),y+.002,z-u*sin(a),.0028,.0008,.016,a);
    }
  }
  for(const side of [-1,1]) {
    for(let j=0;j<4;j++) {
      const x=(j-1.5)*.048, h=[.086,.053,.062,.109][j];
      if(side>0 && abs(x)<.05)continue;
      const v=z+side*.071;
      put('block',j%2?0x6c7988:0x436079,x,y+h/2,v,.046,h,.036);
      put('terrace',0x23415b,x,y+h,v,.047,.003,.037);
      // Narrow backlit fasciae and stacked blade signs face into the
      // crossing. Rear screens rise above the palace roof at a distance.
      const face=v-side*.019, ink=[0x39dbf9,0xff578e,0xffbe40,0xb695ff][j];
      for(let floor=1;floor<h/.006;floor++){
        put('terrace',0x172834,x,y+.006*floor,face,.045,.002,.001);
        if(floor%4===1)put('neon',ink,x,y+.006*floor,face-side*.001,.045,.0009,.001);
      }
      const sign=(dx,dy,w,d,color)=>put('neon',color,x+dx,y+dy,face-side*.003,w,d,.001);
      const cy=h*.57;
      put('terrace',0x10182a,x,cy+y,face-side*.0015,.042,.022,.002);
      for(const dir of [-1,1]) {
        sign(0,cy+dir*.010,.042,.0012,ink);
        sign(dir*.020,cy,.001,.02,ink);
      }
      // Seven-segment numerals on the department store marquee.
      const bars=[[0,1,1,0,0,0,0],[1,1,1,1,1,1,0],[1,1,1,1,0,1,1]];
      for(let k=0;k<3;k++) {
        const u=(k-1)*.011;
        if(j===0){
          const segments=[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]];
          segments.forEach(([a,b],i)=>{
            if(bars[k][i])sign(u+.0034*a,cy+b*.0066,a?.0014:.007,a?.006:.0014,ink);
          });
        }else{
          sign(u,cy,.007,.004+.01*(.5+.5*sin(j*2+k)),k===1?0xfef4ec:ink);
        }
      }
      if(h>.08) {
        const u=(j?1:-1)*.022;
        put('terrace',0x141524,x+u,y+h*.78,face-side*.004,.008,.041,.004);
        for(let k=0;k<5;k++)sign(u,h*.78+.007*(k-2),.005,.004,k%2?0xffe692:ink);
      }
      put('terrace',0x909d9d,x,y+h+.004,v,.022,.008,.018);
    }
  }
}

// An illustrated second subject on each side of the central tower.
// The arcaded brick shops follow Dihua Street, the museum climbs a
// stepped stone plinth under broad jade-green eaves.
export function taipeiQuarter(put,height) {
  const ochre=[0xa34b31,0xe0b477,0xac6142,0xf3d4a1,0xb5644e];
  for (const side of [-1,1]) for(let i=0;i<8;i++) {
    const x=-.17+side*.033,z=.112-i*.032, y=height(x,z);
    const h=.034+.007*((i*3+side+2)%3), u=x-side*.019;
    put('block',ochre[(i+side+1)%5],x,y+h/2-.002,z,.034,h+.004,.031);
    put('terrace',0xf9d4a1,u,y+h-.001,z,.003,.004,.031);
    put('terrace',0xa75340,x,y+h+.002,z,.034,.004,.031);
    put('terrace',0xf9d4a1,u,y+h+.003,z,.003,.008,.016);
    put('terrace',0x643e32,u,y+.009,z,.002,.018,.028);
    put('terrace',fabric[i%5],u-side*.003,y+.019,z,.01,.002,.031);
    for(const k of [-1,1]) {
      put('terrace',0xf9ce92,u-side*.007,y+.009,z+k*.013,.003,.019,.003);
      put('streetlight',0xff6424,u-side*.009,y+.015,z+k*.009,.0025,.004,.0025);
    }
  }
  const x=.164,z=-.085,y=height(x,z);
  for(let i=0;i<7;i++)put('terrace',0xcabcb1,x,y+.0018*i,z+.038-i*.005,.042,.004,.008);
  put('terrace',0xd1c7b3,x,y+.005,z-.019,.156,.017,.064);
  for(const i of [-2,-1,0,1,2]) {
    const u=x+.03*i, v=z-.015-(abs(i)===1?.009:0);
    const h=i===0?.066:abs(i)===2?.039:.029;
    put('block',0xeedeb8,u,y+h*.5+.011,v,.032,h,.035);
    for(const top of i===0?[h-.019,h]:[h]) {
      put('terrace',0xb74b24,u,y+top+.013,v,.04,.003,.043);
      put('roof',0x268275,u,y+top+.02,v,.032,.013,.032,Math.PI*.25);
      put('terrace',0x5fa289,u,y+top+.027,v,.027,.002,.004);
    }
    for(let k=-1;k<=1;k++)put('terrace',0xf6d7ac,u+.012*k,y+.023,v+.018,.002,.021,.002);
  }
}

export function gulfCorniche(put,height) {
  // The sea wall and palm walk follow the curve of the point.
  const edge=x=>-.055-.115*Math.exp(-((x/.17)**2))-.02*sin(x*17);
  for(let i=-46;i<=46;i++) {
    const x=i*.019,z=edge(x)+.019, y=height(x,z);
    const yaw=Math.atan2(edge(x-.0095)-edge(x+.0095),.019);
    put('terrace',0xd1b887,x,y+.0007,z,.024,.003,.018,yaw);
    if(i%3===0) {
      put('terrace',0x72574b,x,y+.009,z,.0013,.022,.0013);
      put('streetlight',0xffd686,x,y+.021,z,.003,.003,.003);
    }else{
      const h=.021+.008*cos(i*112);
      put('trunk',0xa27956,x,y+h*.5,z,.002,h,.002);
      for(let k=0;k<5;k++) {
        const a=k*1.257+i;
        put('crown',k%2?0x236248:0x498837,x+cos(a)*.005,y+h,z-sin(a)*.005,.008,.003,.0034,a,-.32);
      }
    }
  }
  // Twin sheltered gardens flanking the approach.
  for(const side of [-1,1])for(let j=0;j<5;j++) {
    const x=side*(.124+j*.015),z=.043+j*.006;
    const y=height(x,z);
    put('terrace',j%2?0x557f45:0x7d9d4c,x,y+.001,z,.014,.002,.096,-.16*side);
    for(const s of [-1,1]) {
      const b=z+s*.034;
      put('trunk',0x574232,x,y+.009,b,.002,.018,.002);
      put('crown',0x326439,x,y+.019,b,.008,.008,.009);
    }
  }
}

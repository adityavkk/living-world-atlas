import { northernLot } from './landmark-northern-streets.js';
// House plans use thousandths of a model unit. Rows follow the quay,
// except on the peninsula in Valletta where streets run along the ridge.
// Rows nearest the monument come first so quality changes preserve them.
const plans = {
  bryggen_wharf: {
    rows:[10,-63,-135,-202,-274,-338,-391], pitch:34, depth:49, storeys:3, bearing:0.46,
    walls:[0xaf4534,0xe6a046,0xf9ebcf,0x934332,0xc37439,0xeff0df], roofs:[0x794539,0x36414a,0x9d4536]
  },
  nyhavn: {
    rows:[-55,-126,-192,168,-262,240,-332,-394,314,382], pitch:38, depth:45, storeys:4, bearing:-0.51,
    walls:[0xd9a04a,0xad4038,0xf3d6a4,0x7eabb5,0xca6c43,0xfaf0d4,0x8e4144], roofs:[0xb6553b,0x465366,0x81493e]
  },
  rauma_town: {
    rows:[-27,46,-106,123,-180,192,-247,-315,265,-383,339], pitch:50, depth:31, storeys:1, bearing:0.19,
    walls:[0xd5b55c,0x9d4735,0x729a8f,0xe0c5ac,0xdddac7,0xa84437], roofs:[0x566262,0x8b4a3d,0x455369]
  },
  bangui_quay: {
    rows:[0,-81,-158,-236,-312,-391], pitch:54, depth:39, storeys:2, bearing:-0.29,
    walls:[0xe0ad64,0xd48a69,0xf7e2b8,0xffedc7,0xcba483], roofs:[0xa0442f,0x728388,0x347268]
  },
  juba_nile: {
    rows:[-35,-111,-186,-256,-331,-396], pitch:50, depth:36, storeys:1, bearing:0.16,
    walls:[0xc89868,0xe1b371,0xeadebe,0xc57852,0xa4becc], roofs:[0x729196,0x995440,0x57768c,0xaf5940]
  },
  hanoi_lake: {
    rows:[5,-64,-132,-211,83,-279,153,-349,222,-397], pitch:27, depth:45, storeys:4, bearing:-0.25,
    walls:[0xf1cf86,0x9ab8bf,0xe7a453,0xf7efda,0xcc9585,0x699c97], roofs:[0x9e4532,0x454d56,0xb65d37]
  },
  zadar_forum: {
    rows:[2,-66,-135,-202,-271,-340,-399], pitch:41, depth:45, storeys:3, bearing:0.34,
    walls:[0xe8cdad,0xf2ddbe,0xd9b995,0xf1e3c7,0xd3bd9f], roofs:[0xb65237,0xc16c43,0x99472c]
  },
  odesa_opera: {
    rows:[54,-39,-126,116,-210,-296,-372], pitch:64, depth:51, storeys:3, bearing:-0.19,
    walls:[0xe9d696,0xffecd0,0xe7b894,0xb7c8b9,0xe1c49f], roofs:[0x65797a,0x426658,0x72645d]
  },
  valletta: {
    rows:[-28,28,-83,83,-139,139,-195,195], pitch:36, depth:40, storeys:3, bearing:0.41,
    walls:[0xe1bb83,0xf5d9aa,0xd7b384,0xf0cb93], roofs:[0xd4ae80,0xf1d19c,0xd7bc92]
  }
};

const {PI,cos,sin,hypot,abs,max,min}=Math;
const ivory=0xf9e8c8, wood=0x654637, metal=0x34404a;
const shutters=[0x2a665a,0x8e3630,0x385e7a,0x42705d];

function localFrame(put,x,z,yaw) {
  const c=cos(yaw),s=sin(yaw);
  return (mat,u,y,v,w,h,d,kind='terrace',turn=0,roll=0)=>
    put(kind,mat,(x+c*u+s*v)/1000,y/1000,(z-s*u+c*v)/1000,w/1000,h/1000,d/1000,yaw+turn,roll);
}

// Pitched planes meet at the ridge, with solid gable ends below them.
// On the narrow Norwegian lots the ridge projects towards the harbour.
function pitchRoof(part,w,d,top,rise,roof,wall,end) {
  const length=(end?d:w)+1.2, run=(end?w:d)/2+1;
  const slope=Math.atan2(rise,run);
  for (const s of [-1,1]) {
    part(roof,end?s*run/2:0,top+rise/2,end?0:s*run/2,
      hypot(run,rise)+0.6,2,length,'tiles',end?0:PI/2,end?-s*slope:s*slope);
  }
  for(let i=0;i<3;i++) {
    const width=(run-1)*2*(0.87-i*0.31);
    part(wall,0,top+rise*(0.135+i*0.27),0,end?width:w,rise*0.28,end?d:width);
  }
}

function balcony(part,w,d,level,color,detail) {
  part(ivory,0,level,d/2+2,w*0.93,1.5,5);
  part(color,0,level+4,d/2+4,w*0.9,1.2,1.2);
  for(const i of detail?[-2,-1,0,1,2]:[-2,2]) part(color,w*i*0.21,level+2,d/2+4,1,4,1);
}

function house(id,plan,part,lot) {
  const {w,d,low,grade,seed,index,close,detail,level}=lot;
  const wall=plan.walls[Math.floor(seed*plan.walls.length)];
  const roof=plan.roofs[index%plan.roofs.length];
  const trim=shutters[index%shutters.length];
  const bergen=id==='bryggen_wharf', danish=id==='nyhavn', finn=id==='rauma_town';
  const africa=id==='bangui_quay'||id==='juba_nile', hanoi=id==='hanoi_lake';
  const malta=id==='valletta', zadar=id==='zadar_forum', odesa=id==='odesa_opera';
  const tall=bergen || finn || africa;
  const h=level*(tall?16:11.5)+3;
  const floor=grade+1, top=floor+h, face=d/2, bottom=low-3.2;
  // Carry the walls down to the lowest corner, then add a separate
  // plinth. A sloped foundation should never tilt its upper floors.
  part(wall,0,(top+bottom)/2,0,w,top-bottom,d,tall?'house':'block');
  part(malta?0xb29572:0xa6937e,0,(floor+bottom)/2,0,w+0.6,floor-bottom+1,d+2);
  part(ivory,0,top,0,w+1,2,d+3);
  if (africa && seed>.52) {
    // Open upper galleries and a projecting corrugated canopy.
    const cream=0xffe8bf;
    for(const s of [-1,1]) {
      part(cream,0,top-5,s*(face+3),w,1.6,8);
      for(let j=-2;j<=2;j++)part(trim,w*.23*j,top-3,s*(face+6),1.3,6,1.2);
      part(trim,0,top-2,s*(face+6),w,1,1.2);
    }
    part(roof,0,top+2,0,w+3,2,d+14,'tiles',0,.06);
    part(trim,0,top+3,-face*.42,w*.62,2,d*.27);
    part(ivory,-w*.31,top+5,0,2.5,7,2.5);
  } else if (malta || hanoi && seed<0.58 || odesa && seed>0.66) {
    part(roof,0,top+1.5,0,w-3,2,d-4);
    if (!malta && seed<0.24) {
      part(ivory,w*0.13,top+7,-4,w*0.58,10,d*0.41);
      part(roof,w*0.13,top+12,-4,w*0.65,2,d*0.46);
    }
    if(malta || close) for (const s of [-1,1]) part(ivory,0,top+3,s*(face-1),w,4,1.6);
  } else {
    const rise=bergen?16:danish||finn?13:africa?7:10;
    pitchRoof(part,w,d,top,rise,roof,wall,bergen);
    if ((finn||danish||bergen) && seed>0.33) {
      part(0x914d3a,w*0.24,top+rise-1,-5,4,13,4);
      if (detail) part(0xcca98e,w*0.24,top+rise+5,-5,5.5,2,5.5);
    }
  }
  if (!close) return;
  part(wood,w*0.19,floor+5,face+0.6,5.5,10,1.7);
  if (bergen) {
    for(let i=1;i<level;i++) part(wood,0,floor+i*16,face,w,1.7,2);
    part(wood,0,top+5,face+0.7,5,7,1.6);
    for (const s of [-1,1]) part(ivory,s*w*0.44,floor+h/2,face,1.5,h,2);
  } else if (danish) {
    part(0x475363,0,floor+5,face+1,w*0.77,10,2);
    part(index%2?trim:ivory,0,floor+11.5,face+3.5,w*0.94,1.6,7);
    if(detail) for(const s of [-1,1]) {
      part(ivory,s*w*0.24,top+5,face-5,7,9,6);
      part(metal,s*w*0.24,top+5,face-1.7,4,6,1);
      part(roof,s*w*0.24,top+10,face-5,8,2,7);
    }
  } else if (finn) {
    for (const s of [-1,1]) part(ivory,s*(w/2-1),floor+h/2,face,2,h,2);
    part(trim,w*0.19,floor+12,face+3,12,2,8);
    for(const s of [-1,1]) part(ivory,w*0.19+s*5,floor+6,face+6,1.3,12,1.3);
  } else if (africa) {
    // Covered shop gallery, planted veranda and corrugated metal lean-to.
    part(roof,0,floor+13,face+4,10,1.5,w+1,'terrace',PI/2,0.21);
    for (const i of [-1,0,1]) part(ivory,i*w*0.43,floor+5.5,face+8,1.8,16,1.8);
    part(0x987754,0,floor-1,face+4,w,4,10);
    if(level>1) balcony(part,w,d,floor+17,wood,detail);
  } else if (malta) {
    // Painted, enclosed projecting timber galleries over the harbour lanes.
    const y=top-10;
    part(trim,0,y,face+2,w*0.69,10,6);
    for(const i of [-1,0,1]) part(0x9db4b2,i*w*0.2,y+1,face+5.2,w*0.14,5.6,1);
    part(trim,0,y+5.6,face+3,w*0.75,1.4,7);
    for(const s of [-1,1]) part(ivory,s*w*0.24,y-6,face+1,2.7,3,5);
  } else if(hanoi) {
    for(let i=1;i<level;i+=detail?1:2) balcony(part,w,d,floor+i*11.5,metal,false);
    part(seed>0.5?0xbb422f:0x296865,0,floor+9,face+3,w,2,7);
    part(index%4===1?0xffbc63:0xd23e27,-w*0.37,floor+7,face+5,2.6,3.4,2.6,index%4===1?'streetlight':'terrace');
  } else if(zadar) {
    for(const s of [-1,1]) for(const i of [-1,1]) {
      part(trim,s*w*0.26+i*4.3,top-6,face+0.4,2.4,7,1);
    }
    if(seed>0.6) balcony(part,w,d,top-12,metal,false);
  } else if(odesa) {
    for (const s of [-1,1]) part(ivory,s*(w/2-2),floor+h/2,face,3,h,3);
    part(ivory,0,floor+12,face,w,2,4);
    balcony(part,w*0.65,d,top-11,metal,detail);
    if (detail) for(let i=-2;i<=2;i++) part(ivory,i*w*0.17,top-1,face+1,2,4,4);
  }
}

function lamp(place,u,v) {
  place(metal,u,8,v,1.2,18,1.2);
  place(0xffd9a1,u,17.5,v,3,3.4,3,'streetlight');
  place(metal,u,19.5,v,4.3,1,4.3);
}

function plant(place,type,seed) {
  const h=20+seed*14;
  place(wood,0,h*0.39,0,2.6,h*0.89,2.6,'trunk');
  if(type==='palm') {
    for(let i=0;i<6;i++) {
      const a=i*PI/3+seed;
      place(i%2?0x48804c:0x578837,6*cos(a),h*0.83,-6*sin(a),15,2.3,4.7,'terrace',a,-0.28);
    }
  } else if(type==='pine') {
    place(0x275840,0,h*0.93,0,9,h*1.23,9,'pine');
    place(0x386b49,0,h*1.26,0,7,h,7,'pine');
  } else {
    place(seed>0.5?0x5b8248:0x345c3d,0,h,0,h*0.45,h*0.46,h*0.4,'crown');
    place(0x617c3d,6,h-5,-2,8,7,8,'crown');
  }
}

// Locate each quay coping against the same triangulated terrain the
// explorer uses. The peninsula has two shores sampled from its centreline.
function embankment(id,put,ground,water,busy) {
  const malta=id==='valletta', river=id==='juba_nile'||id==='bangui_quay';
  const limestone=malta||id==='zadar_forum';
  function trace(u,side) {
    const sample=v=>malta?ground(side*v,-u):ground(u,v);
    let a=malta?0:id==='odesa_opera'?89:-55;
    let b=malta?315:id==='odesa_opera'?300:181;
    if(sample(a)<=water || sample(b)>=water) return null;
    for(let j=0;j<11;j++) {
      const mid=(a+b)/2;
      if(sample(mid)>water) a=mid;
      else b=mid;
    }
    const back=malta?26:13;
    const y=sample(a-back*(malta?1:side));
    const x=malta?side*a:u, z=malta?-u:a;
    if(hypot(x,z)>423 || hypot(x,z)<157 || y<water+3) return null;
    return {x,z,y};
  }
  for (const side of malta?[-1,1]:[1]) {
    let last;
    for(let u=malta?142:-427,i=0;u<=428;u+=14,i++) {
      const next=trace(u,side);
      if(next && last) {
        const dx=next.x-last.x, dz=next.z-last.z, len=hypot(dx,dz);
        if(len<27) {
          const height=(last.y+next.y)/2+0.9;
          const yaw=Math.atan2(-dz,dx)+(side<0?PI:0);
          const place=localFrame(put,(last.x+next.x)/2,(last.z+next.z)/2,yaw);
          const depth=malta?32:river?8:14;
          const wall=limestone?0xd0b58b:river?0xae8562:0x897c70;
          place(wall,0,(height+water-4)/2,1-depth/2,len+1.8,height-water+4,depth,'quay');
          place(limestone?0xf4dfb4:0xd0bca5,0,height,1-depth/2,len+2,2.1,depth+2,'quay');
          if (malta) {
            place(0xccac75,0,height+3,1,len+1,6,3.5);
            if(i%6===2) place(0xe0c59b,0,height-1,2,5,12,5,'turret');
          } else if (i%3===1) {
            place(metal,0,height+2,0,1.4,4,1.4,'turret');
          }
          if (busy && i%5===3 && depth>=12) {
            const lantern=(color,u,y,v,w,h,d,kind)=>place(color,u,height+y,v,w,h,d,kind);
            lamp(lantern,0,-7);
          }
        }
      }
      last=next;
    }
  }
}

export function wharfTown(id,{put,height,density,seaLevel,phase}) {
  const plan=plans[id];
  if(!plan) return;
  const busy=density>0.7, fine=density>0.9, water=seaLevel*1000;
  const ground=(x,z)=>1000*height(x/1000,z/1000);
  const malta=id==='valletta', inland=id==='rauma_town', africa=id==='juba_nile'||id==='bangui_quay';
  const norwegian=id==='bryggen_wharf', canal=id==='nyhavn';
  const noise=(i,j)=>{
    const n=sin(27.7*i+39.86*j+phase)*17268.24;
    return n-Math.floor(n);
  };
  if(canal) nyhavnBasin(put,ground,water,busy);
  else if(!inland) embankment(id,put,ground,water,busy);
  const {pitch,bearing}=plan;
  for(const [row,v] of plan.rows.entries()) {
    const rowShift=(noise(row,5)-0.5)*pitch;
    for(let i=-Math.ceil(425/pitch);i<=Math.ceil(425/pitch);i++) {
      const seed=noise(i,row), index=Math.floor(10000*noise(row+8,i));
      const u=i*pitch+rowShift;
      const bend=inland?11*sin(u*0.013+row):africa?6*sin(u*0.015+row):0;
      const x=malta?v:u, z=malta?u:v+bend+(seed-0.5)*3;
      const r=hypot(x,z), flank=abs(x*cos(bearing)-z*sin(bearing)), ahead=x*sin(bearing)+z*cos(bearing);
      const w=pitch*(africa?0.78:inland?0.86:0.94);
      const d=plan.depth*(0.88+0.12*seed);
      const dx=(malta?d:w)/2+2, dz=(malta?w:d)/2+2;
      if(hypot(max(0,abs(x)-dx),max(0,abs(z)-dz))<151 || hypot(abs(x)+dx,abs(z)+dz)>429) continue;
      if(ahead>38 && flank<132+0.23*ahead && !(canal && z<180 && x>60)) continue;
      if(northernLot(id,x/1000,z/1000)) continue;
      if(canal && row===3 && abs(x)>365) continue;
      if(!busy && r>350 && index%2===0) continue;
      const north=malta?x>0:z>100;
      const yaw=(malta?PI/2:0)+(north?PI:0)+(inland?-0.1*cos(u*0.013+row):0);
      const c=cos(yaw),s=sin(yaw);
      let low=Infinity, high=-Infinity;
      for(const ax of [-1,0,1]) for(const az of [-1,0,1]) {
        const g=ground(x+dx*ax,z+dz*az);
        low=min(low,g);
        high=max(high,g);
      }
      const center=ground(x,z);
      if(!inland && center<water+2) continue;
      const seaEdge=!inland && low<water+1;
      const steep=high-low>18;
      const park=index%(africa?3:inland?7:13)===1 || ((i+row)%8===0 && row>0);
      if (steep || seaEdge || park) {
        if(center>water+3 && (!seaEdge || center>water+8)) {
          const tree=(color,u,y,v,w,h,d,kind,turn=0,roll=0)=>
            put(kind||'terrace',color,(x+u)/1000,(center+y)/1000,(z+v)/1000,w/1000,h/1000,d/1000,turn,roll);
          plant(tree,africa && index%2?'palm':norwegian || inland?'pine':'plane',seed);
        }
        continue;
      }
      const part=localFrame(put,x,z,yaw);
      const close=africa || r<(!busy?235:fine?362:312) || (busy && row===0);
      const detail=fine && r<282;
      // Gradually lower the roofline on the two banks facing the viewer.
      let level=plan.storeys+(seed>0.72?1:seed<0.26?-1:0);
      if(ahead>66 || (canal && north)) level=min(level,canal && x>60?3:2);
      if(africa && row>2) level=1;
      house(id,plan,part,{w,d,low,grade:high,seed,index,close,detail,level:max(1,level)});
      if(!busy || !close || index%3===0) continue;
      const advance=d/2+(africa?13:9), offset=w*0.29;
      const lx=x+c*offset+s*advance, lz=z-s*offset+c*advance, y=ground(lx,lz);
      if(y<=water+1 || hypot(lx,lz)<155 || hypot(lx,lz)>423 || abs(y-high)>6) continue;
      const place=(color,u,h,v,w,rise,d,kind,angle=0,roll=0)=>
        put(kind||'terrace',color,(lx+u)/1000,(y+h)/1000,(lz+v)/1000,w/1000,rise/1000,d/1000,angle,roll);
      if(index%4===2 && (id!=='hanoi_lake' || index%3===1)) lamp(place,0,0);
      else if (index%2 && (africa || inland || id==='odesa_opera' || (id==='hanoi_lake' && index%5===1))) {
        plant(place,africa && index%5?'palm':'plane',seed*0.71);
      }
    }
  }
}

// The museum schooner occupies the central berth at (0,49). Carry the
// coping past both ends of its pier, and return it across the canal head.
function nyhavnBasin(put,ground,water,busy) {
  const part=localFrame(put,0,0,0);
  function coping(x,z,w,yaw) {
    const place=localFrame(put,x,z,yaw);
    place(0x736d68,0,15,-8,w,24,16,'quay');
    place(0xbdb3a2,0,27,-8,w,2,16.5,'quay');
    const n=Math.floor(w/30);
    for(let i=0;i<n;i++) {
      const u=w*((i+.5)/n-.5);
      place(metal,u,29,-2,1.3,3.6,1.3,'turret');
      place(wood,u,18,0,2.4,14,2.4);
      if(busy && i%4===1) lamp((c,a,y,b,...spec)=>place(c,a,28+y,b,...spec),u,-9);
    }
  }
  coping(0,113,756,PI);
  for(const s of [-1,1]) {
    coping(s*240,-6,249,0);
    coping(s*364,54,119,-s*PI/2);
    for(let j=0;j<4;j++) {
      const x=402*s,z=j*36;
      house('nyhavn',plans.nyhavn,localFrame(put,x,z,-s*PI/2),{
        w:35,d:32,low:ground(x,z),grade:ground(x,z),seed:(j*2+(s>0?.54:.22))/7,
        index:j+(s>0?2:3),close:true,detail:busy,level:[4,5,4,3][j]
      });
    }
  }
  // A low cycle bridge spans the canal between the two landing stages.
  part(0x455363,275,30,54,23,4,134,'quay');
  for(const s of [-1,1]) {
    part(0x85807b,275,18,54+51*s,26,24,13,'quay');
    part(0x36565b,275+10*s,38,54,1.3,1.5,134);
    for(let i=-6;i<=6;i++) part(0x36565b,275+10*s,35,54+10*i,1,7,1);
    part(0x9b9a92,275,29,54+73*s,16,3,23,'quay',PI/2,s*.23);
  }
  // Mooring lines slope from the rail of the central ship to the quay.
  function line(x,y,z,u,v,w,colour,r=.7) {
    const d=hypot(x-u,z-w);
    part(colour,(x+u)/2,(y+v)/2,(z+w)/2,hypot(d,v-y),r,r,'terrace',
      Math.atan2(z-w,u-x),Math.atan2(v-y,d));
  }
  for(const s of [-1,1]) line(s*40,25,40,s*64,28,-7,wood);
  for(const [x,z,r,colour,masted] of [[161,17,38,0x873425,true],[212,94,29,0x194a54,false],
    [-191,13,28,0x244151,false],[-292,92,40,0x663825,true],[103,96,25,0x9e492d,false]]) {
    part(colour,x,water+2,z,r,7,10,'hull');
    part(ivory,x,water+6,z,r*1.53,2,14);
    part(wood,x,water+7,z,r*1.46,1,13);
    part(ivory,x+7,water+10,z,15,6,10);
    part(colour,x+7,water+14,z,17,2,12);
    for(const s of [-1,1]) {
      part(metal,x+7,water+11,z+s*5,10,3,1);
      if(busy) line(x+s*r*.65,water+6,z,x+s*r*.77,28,z<50?-7:114,wood);
    }
    if(!masted) continue;
    part(wood,x-8,water+35,z,1.1,60,1.1,'turret');
    part(0x92282c,x-2,water+63,z,11,5,.7);
    part(ivory,x-8,water+48,z,25,1,1.5);
    for(const s of [-1,1]) line(x-8,water+61,z,x+s*r*.69,water+8,z,wood);
  }
}

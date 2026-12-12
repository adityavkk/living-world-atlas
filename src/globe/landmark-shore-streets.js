import {MathUtils} from 'three';

const {sin,cos,hypot,abs,max,min,PI}=Math;
const {smoothstep,lerp}=MathUtils;

// Preserve the modelled edge of each model where it meets the water.
// Away from the quays, extend the shoreline along the regional terrain.
export function shoreRelief(id,x,z,waves,y,seaLevel) {
  const r=hypot(x,z), blend=smoothstep(r,.145,.45);
  let land=.012+blend*(.005+.36*y), margin;
  if(id==='providence_island') {
    const island=.078-hypot(x*.6,z)+.003*sin(x*59)*cos(z*73);
    const river=max(-z-.155+.02*sin(13*x),abs(x)-.253+.025*waves,z-.54);
    margin=max(island,river);
    land+=.004*smoothstep(island,0,.022);
  } else if(id==='baucau_town') {
    margin=.24-z+blend*(.036*waves+.053*sin(12*x));
    land+=smoothstep(-z,.174,.69)*(.175+.065*waves);
  } else if(id==='doha_museum') {
    // Detached museum island; the causeway and slab carry their own walls.
    const island=min(.103-abs(x),.069-abs(z+.009));
    const pier=min(.019-abs(x),.056-abs(z+.115));
    margin=max(island,pier,-.158-z+.08*smoothstep(abs(x),.13,.57)+.014*blend*waves);
  } else if(id==='segou_town') {
    const bend=blend*(.04*sin(x*6)+.012*waves);
    margin=max(.073-z+bend,z-.46-bend);
  } else if(id==='victoria_clock') {
    margin=.222-z+blend*(.069*sin(12*x)+.044*waves);
    land+=smoothstep(-z,.24,.76)*(.17+.071*waves);
  } else {
    margin=.045-z+smoothstep(x,.112,.38)*.094+blend*(.045*waves+.022*sin(17*x));
    land+=smoothstep(-z,.2,.69)*(.115+.057*waves);
  }
  return lerp(seaLevel-.024,land,smoothstep(margin,-.012,.005));
}

const districts={
  providence_island:{
    pitch:55,depth:35,rows:[-196,-262,-327,-378,-48,18,90,152],
    walls:[0xe8b36d,0xf1dbc2,0xc67a53,0x7eb4a6,0xf1db93], trim:[0x983c2a,0x446677,0x806759,0x7a9b9e]
  },
  baucau_town:{
    pitch:60,depth:33,rows:[-17,52,-87,126,-155,-223,-289,-357],
    walls:[0xfcdbbc,0xeb9e7b,0xe9c478,0xe5dab3], trim:[0x86382a,0xaa533b,0xb65f41]
  },
  doha_museum:{
    pitch:50,depth:44,rows:[-224,-291,-356,-152],
    walls:[0xd3b98f,0xf4e2bf,0xecd5ac,0xbd9469,0xddc099], trim:[0x8c4232,0x2a6e78,0xaf793d]
  },
  segou_town:{
    pitch:60,depth:39,rows:[14,-57,-126,-198,-269,-343],
    walls:[0xc47b47,0xda9456,0xaf6041,0xe8ad73], trim:[0x9d5537,0x863a2d,0xc66946]
  },
  victoria_clock:{
    pitch:50,depth:36,rows:[-15,66,-95,140,-170,-241,-315,-373],
    walls:[0xe8c778,0xfff1ce,0xf69a83,0x84c8bf,0xb1dcdf], trim:[0x913d2f,0x407674,0xa64c36,0x4a7d96]
  },
  dili_statue:{
    pitch:64,depth:39,rows:[-14,54,-90,-165,-233,-305,-373],
    walls:[0xffedcf,0xf5c36a,0xf1a483,0xede9dc], trim:[0x994530,0x39726d,0xc66848,0x41739a]
  }
};

const ivory=0xfdeac6, wood=0x624633, lantern=0xffb65e;
const cloth=[0x1a6571,0xba3341,0xe8a938,0x56367e,0x398c64];

export function shoreStreets(id,{put,height,density,seaLevel,phase=0}) {
  const {pitch,depth,rows,walls,trim}=districts[id];
  const doha=id==='doha_museum', mali=id==='segou_town', creole=id==='victoria_clock';
  const base=(x,z)=>height(x*.001,z*.001)*1000;
  const water=seaLevel*1000;
  const P=(kind,c,x,y,z,w,h,d,a=0,roll=0)=>
    put(kind,c,x*.001,y*.001,z*.001,w*.001,h*.001,d*.001,a,roll);
  function palm(x,z,h) {
    const y=base(x,z);
    if (y<=water+1) return;
    P('trunk',wood,x,y+h*.5-1,z,2.5,h+2,2.5);
    if(mali) {
      for(let k=-1;k<=1;k++) P('crown',k?0x687e31:0x597937,x+10*k,y+h-abs(k)*5,z,13,11,13);
    } else {
      for(let k=0;k<5;k++) {
        const a=k*2*PI/5;
        P('crown',k%2?0x438744:0x668839,x+7*cos(a),y+h,z-7*sin(a),11,2.3,4,a,-.19);
      }
    }
  }
  function seller(x,z,n) {
    const y=base(x,z);
    if (y<=water+1) return;
    P('terrace',cloth[n%5],x,y+3,z,2.8,6,2.5);
    P('crown',mali?0x71442f:0x975932,x,y+7,z,1.5,1.6,1.5);
    P('turret',ivory,x,y+8.2,z,1.7,1,1.7);
  }
  // The walkway meets the model causeway at -152. Behind it a central
  // market lane gives a clear view through to a wind tower.
  if(doha) {
    P('quay',0xe4cfae,0,7,-184,47,20,64);
    for(const s of [-1,1]) {
      P('terrace',ivory,s*22,18,-184,2,3,64);
      for(let j=0;j<4;j++) {
        P('terrace',wood,s*19,25,-161-j*15,1,16,1);
        P('streetlight',lantern,s*19,34,-161-j*15,2,3,2);
      }
    }
  }
  for (const [j,z] of rows.entries()) for(let i=-8;i<=8;i++) {
    const n=19*j+i+9, noise=sin(phase+23*n);
    const x=i*pitch+(j%2?pitch*.48:0);
    const r=hypot(x,z), near=r<308, detail=near && density>.6;
    const w=pitch-(doha?3:mali?9:10)+noise*2, d=depth+noise*4;
    if(hypot(max(0,abs(x)-w/2),max(0,abs(z)-d/2))<154 ||
       hypot(abs(x)+w/2,abs(z)+d/2)>418 || (z>50&&abs(x)<171)) continue;
    if(!near && density<.6 && n%3===0) continue;
    if(doha && j===0 && i===0) continue;
    const grades=[base(x,z)];
    for(const u of [-1,1]) for(const v of [-1,1]) grades.push(base(x+u*w/2,z+v*d/2));
    const floor=max(...grades), low=min(...grades)-3;
    if(low<water-1) continue;
    if((!doha && n%5===1) || (doha && j===3)) {
      palm(x,z,40+7*noise);
      if(detail) palm(x+17,z-10,28);
      continue;
    }
    const mat=walls[n%walls.length], cap=trim[n%trim.length];
    const top=floor+(doha?33:mali?22:creole?31:20)+noise*6+(n%3===0?12:0);
    const front=z+d/2;
    P('house',mat,x,(top+low)/2,z,w,top-low,d);
    if(doha||mali) {
      P('terrace',mali?cap:ivory,x,top,z,w+2,2,d+2);
      P('terrace',mat,x,top+2,z,w-3,3,d-3);
      if(doha && (n%7===0 || (i===0&&j===2))) {
        const X=x+8;
        P('terrace',mat,X,top+16,z,17,31,17);
        P('terrace',wood,X,top+24,z+8.6,12,12,1);
        P('terrace',ivory,X,top+32,z,21,2,21);
        for(let k=-1;k<=1;k++) P('terrace',mat,X+k*5,top+25,z+9,1.8,14,2);
      }
      if(mali) for(let k=-2;k<=2;k++) {
        P('terrace',mat,x+k*w*.21,(top+low)/2+2,front,3,top-low+6,5);
        if(detail) P('trunk',wood,x+k*w*.21,top-5,front+3,1,1,6);
      }
    } else {
      P('roof',cap,x,top+6,z,w*.77,12,d*.78,PI/4);
      P('terrace',ivory,x,top-1,z,w+2,2,d+2);
      if(near) {
        P('terrace',ivory,x,top-13,front+3,w,2,7);
        P('terrace',cap,x,top-9,front+6,w,1,1);
        for(let k=-2;k<=2;k++) P('terrace',ivory,x+k*w*.23,(low+top)/2,front+5,1.5,top-low,1.5);
      }
    }
    if(!near) continue;
    // Overhanging produce stalls, hanging textiles and lanterns shelter
    // under each veranda. Keep the pavement and central approach clear.
    P('terrace',wood,x,floor+5,front+1,7,11,2);
    P('terrace',doha?cap:cloth[n%5],x,floor+12,front+5,w*.72,1.4,11);
    P('streetlight',lantern,x+8,floor+9,front+3,2,3,2);
    if(detail) {
      P('terrace',wood,x-5,floor+2,front+7,18,4,5);
      for(let k=0;k<4;k++) {
        if(mali) P('crown',0xb75735,x-11+k*4,floor+5,front+7,2,2,2);
        else if(creole) P('crown',k%2?0xffad28:0x79922a,x-11+k*4,floor+5,front+7,2,1.7,2);
        else P('terrace',cloth[(n+k)%5],x-11+k*4,floor+8,front+5,3,7,1);
      }
      seller(x+6,front+9,n);
    }
  }
  if(id==='providence_island') {
    // The mainland bridge spans the river behind the commemorative grove.
    P('quay',0xbebbb3,0,29,-112,586,7,24);
    for(let i=-4;i<=4;i++) {
      for(const s of [-1,1]) {
        P('quay',0x9d9489,66*i,11,-112+7*s,8,40,6);
        P('terrace',ivory,66*i,35,-112+11*s,66,5,1);
      }
      P('terrace',wood,66*i,43,-102,1,21,1);
      P('streetlight',lantern,66*i,54,-102,3,2,2);
    }
    for(const s of [-1,1]) P('quay',0xbebbb3,s*327,23,-112,73,7,24,0,-s*.17);
  } else if (doha) {
    for(const x of [-16,16]) for(let i=0;i<3;i++) palm(x,-227-i*21,33);
  } else {
    // Landing stages have piles reaching below the waterline, independent
    // of tide or the position of the hillside under the inner end.
    for(const s of [-1,1]) {
      const x=(creole?214:202)*s;
      let z=18;
      while(z<332 && base(x,z)>water+1) z+=3;
      const start=z-(creole?18:10);
      const top=max(base(x,start)+1,water+8);
      P('quay',wood,x,top-2,start+37,14,4,74);
      for(let k=0;k<4;k++) for(const side of [-1,1])
        P('turret',wood,x+side*6,water-8,start+5+21*k,1.4,2*(top-water+11),1.4);
      P('hull',mali?0x79402a:ivory,x+21,water+1,start+55,7,5,27);
      P('terrace',mali?0xe7a658:0x337984,x+21,water+5,start+55,10,2,29);
      if(!mali) {
        P('turret',wood,x+21,water+22,start+56,.8,37,.8);
        P('sail',ivory,x+21,water+23,start+46,1,30,12,0);
      }
    }
  }
}

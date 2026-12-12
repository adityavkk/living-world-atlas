// Local coordinates are east, south, elevation, in thousandths. Connect
// the joints with tapered silhouettes rather than exposed rectangular struts.
function primate(parts, species, x, z, y, scale) {
  const s=Math.abs(scale), dark='furSable', pale='furCream', skin='furUmber';
  function oval(u,v,h,w,d,r,coat) {
    return parts.oval(x+scale*u,z+s*v,y+s*h,w*s,d*s,r*s,coat);
  }
  function limb([a,b,c],[u,v,h],width,coat) {
    const dx=(u-a)*Math.sign(scale), dz=v-b, dy=h-c;
    const part=oval((a+u)/2,(b+v)/2,(c+h)/2,width,width,
      Math.hypot(dx,dy,dz)/2+width*.57,coat);
    part.rotation.set(Math.atan2(dz,Math.hypot(dy,dx)),0,-Math.atan2(dx,dy),'ZXY');
  }
  function arc(path,r,coat) {
    for(let i=1;i<path.length;i++) limb(path[i-1],path[i],r,coat);
  }
  const sloth=species==='sloth', golden=species==='goldenMonkey', monkey=golden||species==='capuchin', orang=species==='orangutan';
  const gorilla=species==='gorilla', panda=species==='panda', indri=species==='indri';
  const light=panda || monkey || indri, branch=orang || monkey || sloth;
  const coat=golden?'furTawny':orang?'furRusset':sloth?'furTawny':panda?pale:gorilla?'furSlate':indri?'furPearl':dark;
  if(sloth) {
    oval(0,0,6,17,9,9,coat);
    for(const side of [-1,1]) {
      const k=side*12;
      arc([[k,6,5],[k+side*5,6,18],[k+side*3,1,26]],3.5,coat);
      for(let j=-1;j<=1;j++)limb([k+side*3+j,1,26],[k+side*3+j,-3,25],.87,pale);
    }
  } else if(monkey) {
    limb([-9,0,9],[7,0,13],7,coat);
    oval(7,0,14,7,7,8,golden?'furRusset':pale);
    for(const side of [-1,1]) {
      arc([[-7,side*4,9],[-1,side*5,6],[-9+side*2,side*4,0]],2.6,dark);
      arc([[7,side*4,13],[6+side*3,side*6,6],[9+side*3,side*4,0]],2.2,dark);
    }
    arc([[-11,0,10],[-19,-2,13],[-24,0,20],[-27,1,28],[-33,3,30],[-37,4,26],[-34,5,23]],1.7,dark);
  } else if(orang) {
    limb([-4,0,14],[2,0,36],11,coat);
    for(const side of [-1,1]) {
      arc([[-2,0,15],[side*13,4,14],[side*8,5,3]],4.7,coat);
      oval(side*8,5,2,4,4,2,dark);
      const hand=side<0?[-26,0,61]:[24,7,16];
      arc([[side*6,1,34],[side*22,1,side<0?44:30],hand],5.3,coat);
      oval(...hand,3.6,3.4,4,dark);
      for(let i=0;i<4;i++)limb([side*(12+i*2),4,34],[side*(14+i*2),5,23+i],1.4,coat);
    }
  } else {
    const torso=gorilla?14:11;
    limb([-11,0,16],[5,0,29],torso,coat);
    oval(5,0,27,12,torso+1,12,coat);
    if(gorilla) {
      oval(-8,0,24,12,12,9,'furAsh');
      oval(4,0,33,10,13,9,'furSlate');
    }
    for(const side of [-1,1]) {
      const step=side*4;
      arc([[-10,side*6,16],[-5+step,side*8,10],[-12+step,side*8,2]],5.3,dark);
      oval(-10+step,side*8,2,6,4,2,dark);
      const hand=[(gorilla?15:9)+step,side*12,3];
      arc([[4,side*8,30],[(gorilla?5:0)+side*3,side*14,17],hand],gorilla?6.4:4.8,dark);
      oval(...hand,4.5,4.4,3,species==='gibbon'?pale:dark);
    }
  }
  const [u,v,h,r]=sloth?[14,3,10,7]:orang?[4,2,40,10]:monkey?[10,2,20,6.8]:[11,2,35,panda?12:10];
  oval(u,v,h,r,r*.86,r,coat);
  const mask=golden?dark:sloth||monkey||panda?pale:skin;
  oval(u+1,v+r*.62,h-r*.07,r*.81,r*.36,r*.73,mask);
  for(const side of [-1,1]) {
    const eye=u+1+side*r*.35;
    if(!branch || orang)oval(u+side*r*.87,v,h+(panda?.75:.18)*r,r*.23,r*.23,r*(orang?.58:.27),orang?skin:dark);
    if(sloth||panda)oval(eye,v+r*.91,h+r*.12,r*.29,r*.11,r*(panda?.34:.19),skin);
    if(!light && !sloth)limb([eye-r*.29,v+r*.91,h+r*.28],[eye+r*.29,v+r*.91,h+r*.25],r*.125,dark);
    oval(eye,v+r,h+r*.09,r*.112,r*.079,r*.105,'furInk');
  }
  oval(u+1,v+r*.95,h-r*.29,r*.43,r*.27,r*.27,light||sloth?'furTawny':'furUmber');
  oval(u+1,v+r*1.19,h-r*.18,r*.23,r*.11,r*.117,'furInk');
}

// Animal plans face along the bank, with left/right reversal for groups.
// Offsets use the same thousandths as the terrain plans.
export function mammal(parts, species, x, z, y, scale=1) {
  const s=Math.abs(scale);
  const body=(u,v,h,w,d,r,mat)=>parts.oval(x+scale*u,z+v*s,y+h*s,w*s,d*s,r*s,mat);
  const bone=(a,b,w,mat)=>{
    const p=([u,v,h])=>[x+scale*u,z+v*s,y+h*s];
    parts.truss(p(a),p(b),w*s,w*s,mat);
  };
  const elephant=species==='elephant', hippo=species==='hippo', cat=species==='jaguar';
  const black='furSable', white='furCream';
  if (['panda','gorilla','gibbon','chimp','indri','orangutan','sloth','capuchin','goldenMonkey'].includes(species)) {
    return primate(parts,species,x,z,y,scale);
  }
  const okapi=species==='okapi', goat=species==='ibex', bison=species==='bison';
  const fur=elephant?'furSlate':hippo?'furUmber':okapi?'furRusset':cat?'furHoney':goat?'furTawny':'furSable';
  const hip=hippo?13:cat?17:okapi?32:25;
  const head=okapi?56:goat?39:cat?21:hippo?15:29;
  body(0,0,hip,elephant?24:22,cat?8:13,cat?8:goat?10:15,fur);
  if(bison) body(9,0,32,15,14,15,fur);
  if(goat||okapi) bone([12,0,hip],[23,0,head],11,fur);
  body(23,0,head,elephant?15:11,hippo?13:9,elephant?14:10,fur);
  if(!elephant) body(31,0,head-4,7,8,5,hippo?'furSable':okapi?white:black);
  for(const side of [-1,1]) {
    for(const dx of [-13,13]) {
      const v=side*7, w=elephant?9:hippo?7:5;
      bone([dx,v,hip],[dx+side*3,v,0],w,fur);
      if(okapi) for(let i=1;i<5;i++) body(dx+side,v,i*4+6,3.7,3.7,1.2,white);
    }
    body(26,side*8,head+2,1.8,1.8,1.8,black);
    if (elephant) {
      body(15,side*11,31,10,6,13,'furAsh');
      bone([30,side*6,22],[43,side*7,17],2.6,white);
    } else body(20,side*6,head+9,3,3,4,fur);
    if (goat||bison) {
      bone([21,side*5,head+7],[20,side*11,head+15],3,white);
      if(goat) bone([20,side*11,head+15],[6,side*11,head+21],2,white);
    }
    if(cat) for(let i=-3;i<=3;i++) body(i*5,side*7,hip+(i%2)*3,2,2,1.6,black);
  }
  if(elephant) {
    bone([33,0,27],[39,0,8],7,'furSlate');
    bone([39,0,8],[46,0,11],5,'furSlate');
  } else if(cat) {
    bone([-17,0,19],[-34,3,13],4,fur);
    bone([-34,3,13],[-42,6,23],3,fur);
  }
}

export function flock(parts, species, x, z, y, count) {
  const monarch=species==='monarch', bat=species==='bat';
  for (let i=0;i<count;i++) {
    const u=x+Math.sin(i*4.2)*Math.sqrt(i)*14, v=z+Math.cos(i*3.3)*Math.sqrt(i)*9;
    const h=y+Math.sin(i*1.73)*24, size=monarch?0.45:bat?0.67:1;
    if (species==='hornbill') {
      // Stagger the wingbeats and separate the outer primaries. Keep
      // the long bill, casque and pale tail band legible in silhouette.
      const spread=i%2 ? 6 : -3;
      parts.oval(u,v,h,3.4,9,3.1,'furInk');
      parts.oval(u,v+6,h+2,2.8,3.2,3,'furSable');
      parts.oval(u,v+11,h+1.5,1.6,4.7,1.15,'furHoney');
      parts.oval(u,v+9.6,h+2.9,1.15,2.2,.86,'furRusset');
      parts.oval(u,v-10,h,3.2,6,.76,'furCream');
      for (const side of [-1,1]) {
        const elbow=[u+side*10,v+1,h+spread];
        parts.truss([u,v,h],elbow,2.9,9,'furInk');
        for(let k=0;k<5;k++) {
          const tip=[u+side*(21-k*1.34),v+5-k*3,h+spread*1.41-.29*k];
          parts.truss([elbow[0],elbow[1]-k,elbow[2]],tip,1.12,2.19,k>2?'furCream':'furSable');
        }
      }
      continue;
    }
    const mat=monarch?'furHoney':bat || species==='blackParrot'?'furInk':i%2?'crimson':'slateBlue';
    parts.oval(u,v,h,3*size,8*size,4*size,monarch?'furSable':mat);
    for (const s of [-1,1]) {
      const elbow=[u+s*11*size,v,h+9*size];
      parts.truss([u,v,h],elbow,3*size,10*size,mat);
      if (monarch) parts.oval(...elbow,3,4,2,'furRusset');
      else parts.truss(elbow,[u+s*23*size,v-3,h+5*size],2*size,5*size,bat?'furInk':'furSable');
    }
    if (!bat && !monarch) parts.oval(u,v+8,h,2,6,2,'gold');
  }
}

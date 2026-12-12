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
  const panda=species==='panda', gorilla=species==='gorilla', gibbon=species==='gibbon', white='marbleWarm', black='archShadow';
  if (panda || gorilla || gibbon || species==='chimp' || species==='indri' || species==='orangutan') {
    const fur=panda?white:species==='orangutan'?'terracottaDk':species==='indri'?'graniteLt':gorilla?'ironDark':'woodDark';
    body(-4,0,21,17,14,20,fur);
    body(4,0,42,14,13,14,fur);
    body(6,9,40,10,5,9,panda?white:black);
    body(6,14,38,4,2,2,panda?black:'woodDark');
    for(const side of [-1,1]) {
      const arm=[side*17,7,22];
      bone([side*11,0,31],arm,10,black);
      bone(arm,[side*19,14,5],8,black);
      body(side*19,13,4,5,6,4,gibbon?white:black);
      body(side*9,2,9,9,11,9,black);
      body(4+side*11,0,50,5,4,5,black);
      body(6+side*5,13,44,panda?3.5:1.5,1.5,panda?4:1.5,panda?black:'gold');
    }
    return;
  }
  const okapi=species==='okapi', goat=species==='ibex', bison=species==='bison';
  const fur=elephant?'granite':hippo?'ironBronze':okapi?'woodWarm':cat?'ochrePlaza':goat?'adobe':'woodDark';
  const hip=hippo?13:cat?17:okapi?32:25;
  const head=okapi?56:goat?39:cat?21:hippo?15:29;
  body(0,0,hip,elephant?24:22,cat?8:13,cat?8:goat?10:15,fur);
  if(bison) body(9,0,32,15,14,15,fur);
  if(goat||okapi) bone([12,0,hip],[23,0,head],11,fur);
  body(23,0,head,elephant?15:11,hippo?13:9,elephant?14:10,fur);
  if(!elephant) body(31,0,head-4,7,8,5,hippo?'woodDark':okapi?white:black);
  for(const side of [-1,1]) {
    for(const dx of [-13,13]) {
      const v=side*7, w=elephant?9:hippo?7:5;
      bone([dx,v,hip],[dx+side*3,v,0],w,fur);
      if(okapi) for(let i=1;i<5;i++) body(dx+side,v,i*4+6,3.7,3.7,1.2,white);
    }
    body(26,side*8,head+2,1.8,1.8,1.8,black);
    if (elephant) {
      body(15,side*11,31,10,6,13,'graniteLt');
      bone([30,side*6,22],[43,side*7,17],2.6,white);
    } else body(20,side*6,head+9,3,3,4,fur);
    if (goat||bison) {
      bone([21,side*5,head+7],[20,side*11,head+15],3,white);
      if(goat) bone([20,side*11,head+15],[6,side*11,head+21],2,white);
    }
    if(cat) for(let i=-3;i<=3;i++) body(i*5,side*7,hip+(i%2)*3,2,2,1.6,black);
  }
  if(elephant) {
    bone([33,0,27],[39,0,8],7,'granite');
    bone([39,0,8],[46,0,11],5,'granite');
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
    const mat=monarch?'ochrePlaza':bat || species==='blackParrot'?'archShadow':i%2?'crimson':'slateBlue';
    parts.oval(u,v,h,3*size,8*size,4*size,monarch?'woodDark':mat);
    for (const s of [-1,1]) {
      const elbow=[u+s*11*size,v,h+9*size];
      parts.truss([u,v,h],elbow,3*size,10*size,mat);
      if (monarch) parts.oval(...elbow,3,4,2,'terracotta');
      else parts.truss(elbow,[u+s*23*size,v-3,h+5*size],2*size,5*size,bat?'archShadow':'ironDark');
    }
    if (!bat && !monarch) parts.oval(u,v+8,h,2,6,2,'gold');
  }
}

// Street furniture in the pedestrian forecourt. The first stop is the
// signature of a precinct, the remaining stops form its smaller side lanes.
const squares = [
  [/souq waqif|doha/i, 'arcade spice rug tea fruit brass'],
  [/jeddah|al-balad/i, 'rug brass lanterns spice pergola tea'],
  [/hanoi|hội an|phnom penh/i, 'lanterns fruit tea books cloth pergola'],
  [/tirana|skopje/i, 'pergola cafe flowers stage books fruit'],
  [/bruges|antwerp/i, 'flowers books cafe lace tea arcade'],
  [/minsk|vilnius/i, 'stage flowers books cafe pergola bakery'],
  [/chișinău|chisinau/i, 'stage pergola flowers fruit cafe books'],
  [/tartu|trinity college/i, 'books stage cafe flowers bakery pergola'],
  [/bern\b/i, 'arcade fountain books bakery cafe flowers'],
  [/lviv/i, 'cafe books arcade bakery flowers stage'],
  [/wellington|auckland/i, 'books pergola cafe stage fruit flowers'],
  [/riga\b/i, 'flowers lace bakery books cafe stage'],
  [/zadar|dubrovnik/i, 'pergola fruit cafe arcade lace books'],
  [/nicosia/i, 'arcade cloth tea pergola brass fruit'],
  [/stockholm|nyhavn/i, 'bakery flowers cafe books stage pergola'],
  [/warsaw/i, 'books bakery fountain cafe flowers stage'],
  [/sarajevo|prizren/i, 'brass tea rug arcade spice cafe'],
  [/rauma/i, 'lace bakery books flowers cafe pergola'],
  [/tokyo|taipei|kuala lumpur|dihua street/i, 'lanterns books tea fruit cloth cafe'],
  [/kuwait towers|dubai|doha corniche/i, 'tea pergola spice brass cloth arcade'],
  [/gardens by the bay/i, 'flowers pergola cafe lanterns tea books'],
  [/astana/i, 'fountain pergola flowers cafe stage books'],
  [/modernist art deco|valparaíso|potosí/i, 'cafe flowers books fruit pergola stage'],
  [/timbuktu|sankoré/i, 'books tea cloth brass spice fruit'],
  [/marrakesh|tadjoura|zanzibar/i, 'spice lanterns cloth fruit tea brass'],
  [/bryggen/i, 'cloth bakery books cafe flowers stage'],
  [/bangui|s[eé]gou/i, 'fruit cloth pergola stage spice tea']
];
const neighbourhoods = {
  medina:'spice arcade tea cloth brass rug', coral:'cloth tea fruit lanterns spice pergola',
  punjab:'cloth spice lanterns tea fruit arcade', yemeni:'brass spice rug tea cloth fruit',
  blue:'rug cloth tea flowers fruit arcade', stone:'arcade tea brass books fruit cloth',
  courtyard:'lanterns tea fruit books pergola cloth', alpine:'bakery arcade flowers cafe fountain books',
  tile:'cafe pergola fruit flowers books arcade', mansard:'books cafe bakery flowers fountain stage',
  veranda:'fruit cloth pergola cafe flowers tea', nordic:'flowers bakery cafe books cloth pergola',
  havana:'stage cafe fruit pergola books cloth', persia:'rug arcade spice tea brass flowers'
};

const {cos,sin,abs,hypot,PI}=Math;
const iron=0x303942, wood=0x8a5132, chestnut=0x633c29, linen=0xffefd2, brass=0xd99c45;
const cloth=[0xa73935,0x30746a,0xc85e34,0x345f8c,0xf0bb55,0x795682];
const produce=[0xe99829,0x9bb945,0xb13121,0xecc547,0x456e39];
const dimensions = {
  arcade:[64,25], pergola:[53,24], lanterns:[49,23], stage:[37,24], fountain:[25,25],
  cafe:[42,21], tea:[34,20], rug:[34,20], cloth:[34,20], lace:[34,20]
};

// The dimensions of conical, round and leafy instances are radii in X/Z.
// Use projected extents of rolled parts as well as axis-aligned buildings.
function occupied(kinds) {
  const boxes=[];
  for (const [key,items] of kinds) {
    const radial=['pine','crown','leaves','rock','turret','roof','mansard','bazaarDome','hull','barge'].includes(key);
    for(const [matrix] of items) {
      const e=matrix.elements,x=e[12],z=e[14];
      if (abs(x)>0.52 || abs(z)>0.52) continue;
      const k=radial?1:0.5;
      boxes.push({x,z,dx:k*(abs(e[0])+abs(e[4])+abs(e[8])),dz:k*(abs(e[2])+abs(e[6])+abs(e[10]))});
    }
  }
  return boxes;
}

// Use thousandths of a world unit so a six-unit pedestrian matches the
// scale of the carriageway traffic. Positive local Z faces the square.
function furnish(type, part, paint, trim, fine, busy) {
  const box=(...args)=>part('terrace',...args);
  const globe=(...args)=>part('crown',...args);
  const drum=(...args)=>part('turret',...args);
  function lantern(x,y,z) {
    part('streetlight',0xffd69c,x,y,z,2.1,3,2.1);
    for(const s of [-1,1]) box(iron,x,y+s*1.65,z,2.8,0.6,2.8);
  }
  function person(x,z,coat,seated=false,hat=false) {
    const h=seated?1.5:2.6;
    if(!seated) box(iron,x,1.2,z,1.55,2.6,1.3);
    box(coat,x,h+1.2,z,2.2,2.9,1.7);
    globe(coat===paint?0x9d6042:0xd9a17a,x,h+3.3,z,1,1.1,1);
    if(hat) part('pine',0xe7bc79,x,h+4.6,z,2.1,1.55,2.1);
    if(fine) box(coat,x+1.2,h+1.3,z+0.6,0.65,2,0.7,0,0.38);
  }
  function table(x,z,parasol,tea=false) {
    const color=x<0?paint:trim;
    drum(iron,x,1.6,z,0.6,3.4,0.6);
    drum(tea?wood:linen,x,3.1,z,3.8,0.7,3.8);
    if(parasol) {
      box(wood,x,8.6,z,0.65,11,0.65);
      part('pine',color,x,13,z,8.3,4.8,8.3);
      part('pine',linen,x,14.6,z,3.8,2.4,3.8);
    }
    for(const s of [-1,1]) {
      box(chestnut,x+5*s,1,z,2.8,2,2.7);
      box(color,x+6.3*s,3,z,0.55,2.6,2.7);
      if(s<0 || fine) person(x+5*s,z,s<0?trim:paint,true);
      if(fine) drum(linen,x+2*s,3.9,z,0.55,1,0.55);
    }
  }
  if(type==='cafe' || type==='tea') {
    const tea=type==='tea';
    for(const side of [-1,1]) table((tea?8:10)*side,side*1.5,!tea || side===1,tea);
    if(busy) person(0,5,linen);
    return;
  }
  if(type==='fountain') {
    drum(0xb6a288,0,1,0,10,2,10);
    drum(0x62abaf,0,2,0,9,1,9);
    drum(0xe6ccb1,0,6,0,2.3,8,2.3);
    drum(0x8d7661,0,10,0,5,1.4,5);
    drum(0x76bfcd,0,11,0,4,0.7,4);
    globe(0x498679,0,13,0,2,3,2);
    if(busy) person(8,8,paint);
    return;
  }
  if(type==='arcade') {
    // The masonry arch springs from a shadowed shopfront. Buttress
    // each opening with freestanding piers and light its inner soffit.
    box(0xbe9568,0,10,-8,60,20,4);
    box(0xdcc29d,0,19,0,61,4,20);
    box(paint,0,21.5,0,62,1.4,21);
    for(const i of [-3,-1,1,3]) {
      box(0xe5cfaa,i*9.5,8.5,7,3,17,3);
      box(0xf0d8b2,i*9.5,12,7,4,1.4,4);
    }
    for(const i of [-19,0,19]) {
      box(0x51362b,i,7,-5,12,14,1);
      for(const s of [-1,1]) {
        box(0xe5cfaa,i+6*s,14.6,7,8,2.7,3,0,s*-0.85);
        box(0xe5cfaa,i+2*s,17,7,5,2.8,3,0,s*-0.2);
      }
      if(busy || !i) lantern(i,15,1);
      box(wood,i,2,0,12,4,4);
      if(fine) for(let j=-1;j<=1;j++) globe(produce[2+j],i+j*3,4.8,0,1.5,1.4,1.5);
    }
    person(5,7,paint);
    return;
  }
  if(type==='pergola' || type==='lanterns') {
    const silk=type==='lanterns';
    for(const s of [-1,1]) {
      for(const i of [-1,1]) box(chestnut,i*21,8,s*7,1.6,16,1.6);
      box(wood,0,16,s*7,46,1.6,1.7);
    }
    for(let i=-3;i<=3;i++) {
      const x=i*7;
      box(wood,x,17,0,1.6,1.4,19);
      if(silk) {
        const y=10+(i%2)*2;
        box(iron,x,(y+17)/2,4,0.4,17-y,0.4);
        globe(i%2?0xc93925:0xe69b25,x,y,4,2,2.6,2);
        part('streetlight',0xffbd5a,x,y-2.5,4,1,1,1);
      } else {
        globe(i%2?0x52774c:0x718647,x,18,3*sin(i),5,2.9,6.8);
        if(fine) globe(i%2?0xb8799c:linen,x+1,18,6,1.5,1.6,1.6);
      }
    }
    table(0,-1,false,true);
    if(busy) person(-14,3,paint,false,silk);
    return;
  }
  if(type==='stage') {
    box(wood,0,1,0,33,2,19);
    for(const s of [-1,1]) {
      box(chestnut,s*14,8,-7,1.6,16,1.6);
      box(paint,s*14,12,-7,4,7,1.8);
      lantern(s*14,15,-7);
    }
    box(brass,0,15,-7,28,0.5,0.6);
    for(let i=-3;i<=3;i++) part('sail',i%2?trim:paint,i*3.5,13.5,-7,1.8,3,1,0,PI);
    for(const x of [-8,0,8]) {
      box(iron,x,3.5,0,1.6,3,1.5);
      box(x?paint:linen,x,5.8,0,2.5,2.8,2);
      globe(0xc39171,x,8,0,1,1.1,1);
      globe(brass,x+0.8,6.1,1.3,1.8,1,0.8);
    }
    if(busy) person(4,10,trim);
    return;
  }
  if(type==='cloth' || type==='rug' || type==='lace') {
    for(const x of [-14,14]) box(wood,x,7,-3,1.2,14,1.2);
    box(wood,0,14,-3,31,1.4,1.4);
    for(let j=-1;j<=1;j++) {
      const color=type==='lace'?linen:j?paint:trim;
      box(color,j*9,8,-3,8,11,0.7);
      if(type==='cloth') box(color,j*9,11,-3,9,3,1.5);
      else for(const y of [4,11]) box(type==='lace'?0xc69c71:brass,j*9,y,-2.4,8,0.9,0.7);
      if(fine) box(j?trim:paint,j*9,7.4,-2.4,3.5,3.5,0.7,0,PI/4);
    }
    box(chestnut,0,1.8,4,23,3.6,5);
    for(let i=-2;i<=2;i++) box(i%2?trim:linen,i*4,4.1,4,3.7,1.5,4);
    person(13,4,paint);
    return;
  }
  // Pushcarts use horizontal axle ends for the wheels. Give booksellers
  // upright spines, spice stalls conical heaps and florists tall bouquets.
  for(const s of [-1,1]) {
    part('turret',iron,0,2.1,s*4,2.2,1,2.2,PI/2,PI/2);
    box(wood,s*8,1.9,0,1,4,1);
    box(wood,s*9,8,0,0.9,11,0.9);
  }
  box(wood,0,4,0,20,2.6,8);
  for(let i=-2;i<=2;i++) {
    const x=i*4;
    box(i%2?linen:paint,x,13,0,4.1,1.4,13);
    box(i%2?linen:paint,x,12,6,4.1,2.1,1);
    if(type==='books') {
      box(cloth[i+2],x,7,0,3.3,3.5+sin(i),5);
      if(fine) box(linen,x,6,2.5,2.4,0.6,0.5);
    } else if(type==='brass') {
      drum(brass,x,6,0,1.8,1.9,1.8);
      drum(0xb76826,x,7.2,0,1.2,1,1.2);
    } else if(type==='flowers') {
      drum(0x638455,x,7,0,1.1,3.4,1.1);
      globe(cloth[i+2],x,9,0,2,1.8,2);
    } else if(type==='spice') part('pine',produce[i+2],x,6.6,0,2,3.4,2);
    else globe(type==='bakery'?0xdfac69:produce[i+2],x,6,0,1.8,1.3,2.8);
  }
  person(-3,-6,trim,false,type==='fruit');
  if(busy) person(8,8,paint);
}

export function publicSquare({put,height,style,density,sea,seaLevel,phase,country,landmark,kinds,paris,paved}) {
  const name=landmark.name;
  if (paris || /archaeological|ruins|tomb|war memorial|battlefield|national park|monaster|sacred (grove|mountain)|treaty grounds|taj mahal|giza|forbidden city|shaki khans|great wall/i.test(name)) return;
  // Keep ceremonial compounds, remote shrines and exposed excavation
  // sites free of commercial street furniture even in a town profile.
  if (/chan chan|hill of crosses|patriarchate of peja|painted churches|wooden churches|mausoleum|sukur cultural|sistine chapel|royal domain|lednice|nesvizh|rundāle|tiébélé|tata somba|niagassola|istana nurul/i.test(name)) return;
  const specific=squares.find(([pattern])=>pattern.test(name));
  const regional=neighbourhoods[style];
  if (!specific && !regional && !paved) return;
  const service=specific?.[1] || (country.iso2==='NZ'?'books pergola cafe flowers':regional || 'cafe books flowers');
  const buildings=occupied(kinds);
  const fine=density>0.9, busy=density>0.7;
  const limit=paved&&!specific ? (fine?3:1) : fine?6:busy?4:2;
  const plans=service.split(' ');
  if (!specific) {
    const n=Math.floor(phase*1.75)%plans.length;
    plans.push(...plans.splice(0,n));
  }
  const gridDistance=value=>abs(abs(value)%0.141-0.0705);
  let placed=0;
  for (const [index,type] of plans.entries()) {
    if (placed>=limit) break;
    const [w,d]=dimensions[type] || [27,21];
    const offset=phase+index*2.39996;
    for (let i=0; i<44; i++) {
      const angle=offset+i*2.39996;
      const r=0.215+0.066*((i%7)/6)+0.009*sin(angle*31);
      const x=r*sin(angle), z=r*cos(angle);
      // Keep the main approach open and no tall stalls in front of the
      // principal facade. Rear galleries face the landmark across the lane.
      if(z>0 && (abs(x)<0.104 || (w>45 && z>0.095))) continue;
      const yaw=angle+PI+0.1*sin(phase*7+index);
      const c=cos(yaw), s=sin(yaw);
      const dx=(abs(c)*w+abs(s)*d)/2000+0.002;
      const dz=(abs(s)*w+abs(c)*d)/2000+0.002;
      if (abs(x)<dx+0.016 || abs(z)<dz+0.016) continue;
      if (paved && (gridDistance(x)<dx+0.013 || gridDistance(z)<dz+0.013)) continue;
      if (buildings.some(p=>abs(x-p.x)<dx+p.dx && abs(z-p.z)<dz+p.dz)) continue;
      // Check an oriented footprint at its corners, midpoints and centre.
      // Reject steep spots instead of balancing furniture on stilts.
      let low=Infinity, high=-Infinity;
      for(let u=-1;u<=1;u++) for(let v=-1;v<=1;v++) {
        const px=x+(c*u*w+s*v*d)/2000, pz=z+(-s*u*w+c*v*d)/2000;
        const ground=height(px,pz);
        low=Math.min(low,ground);
        high=Math.max(high,ground);
      }
      if (high-low>0.0034 || (sea && low<=seaLevel+0.0015)) continue;
      const grade=high+0.00045;
      const local=(kind,color,u,y,v,a,b,h,turn=0,roll=0)=>{
        put(kind,color,x+(c*u+s*v)/1000,grade+y/1000,z+(-s*u+c*v)/1000,
          a/1000,b/1000,h/1000,yaw+turn,roll);
      };
      const base=low-0.0012;
      put('terrace',type==='stage'?wood:style==='medina'?0xcbae85:0xc6bbaa,x,(grade+base)/2,z,
        w/1000,grade-base,d/1000,yaw);
      const tint=(Math.floor(phase*4)+index)%cloth.length;
      furnish(type,local,cloth[tint],cloth[(tint+2)%cloth.length],fine,busy);
      buildings.push({x,z,dx:dx+0.012,dz:dz+0.012});
      placed++;
      break;
    }
  }
}

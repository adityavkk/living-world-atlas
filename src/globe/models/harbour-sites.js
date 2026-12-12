import { addArchedWall, addCone, addDome } from './primitives.js';
import { waterside } from './waterside-parts.js';

// Each named quay has its own street plan. The six traditional merchant
// streets in merchant-quarter.js remain for Bridgetown, Cap-Haïtien, Bata,
// Casco Viejo, Levuka and Grand-Bassam.
const harbours = new Set(['CV','CO','GW','SN','CU','SR','UY','CL','MU','TL','LR','MZ','TG','CF','NZ']);

export function harbourSite(ctx) {
  const id = ctx.country?.iso2;
  if (!harbours.has(id)) return false;
  const {bank,slab,roof,round,oval,rock,truss,tree,canoe} = waterside(ctx);
  function quay(x,z,w,d,mat='travertine') {
    slab(x,z,9,w,d,18,mat);
    slab(x,z+d/2,25,w+1,6,4,'marbleWarm');
  }
  function arcade(x,z,y,n,bay,h,mat='whitewash') {
    for (let i=0;i<n;i++) addArchedWall(ctx,bay/1000,h/1000,0.006,bay*0.00069,h*0.00078,mat,
      (x+(i-(n-1)/2)*bay)/1000,y/1000,z/1000);
  }
  function house(x,z,y,w,h,mat,cap='terracotta',balcony=false) {
    slab(x,z,y,w,31,h,mat);
    if (cap) roof(x,z,y+h,w+3,35,11,cap);
    else slab(x,z,y+h,w+2,33,4,'marbleWarm');
    const bays=Math.max(2,Math.floor(w/13));
    for (let i=0;i<bays;i++) {
      const dx=x+(i-(bays-1)/2)*w/bays;
      slab(dx,z+16,y+3,6,2,15,i?'slateRoof':'woodDark');
      for (let floor=23;floor+11<h;floor+=19) slab(dx,z+16,y+floor,6,2,11,'windowAmber');
    }
    if (balcony) {
      slab(x,z+21,y+19,w,12,3,'woodWarm');
      slab(x,z+26,y+31,w,2,2,'ironDark');
      for (let j=0;j<=6;j++) slab(x+w*(j/6-0.5),z+26,y+21,1,2,11,'ironDark');
    }
  }
  if (id==='CL') {
    // Two funicular cars on the hillside between staggered terraces.
    const facades=['pastelBlue','ochrePlaza','vermilion','whitewash','emeraldLt','pastelCoral'];
    for (let i=0;i<3;i++) {
      const y=33+35*i, z=7-42*i;
      slab(0,z,10,222-i*17,42,y-10,'granite');
      slab(0,z+18,y,222-i*17,5,3,'whitewash');
      for (let k=0;k<4;k++) {
        const x=(k<2?-1:1)*((k%2)*41+37-i*2);
        house(x,z,y,36,32+9*((k+2*i)%3),facades[(k*2+i)%6],(k+i)%2?'slateRoof':'terracotta');
      }
    }
    for (const x of [-9,9]) truss([x,59,13],[x,-78,127],3,3,'ironDark');
    for (const [z,y] of [[27,41],[-40,96]]) {
      slab(0,z,y,23,19,18,'ochrePlaza');
      slab(0,z+10,y+6,17,2,9,'slateRoof');
      slab(0,z,y+18,26,22,3,'marbleWarm');
    }
  } else if (id==='CO' || id==='MZ') {
    const fort=id==='CO';
    quay(0,-25,221,111,fort?'sandstone':'limestone');
    if (fort) {
      for (let i=0;i<4;i++) {
        const x=39+i*4, z=-25-i*8;
        slab(x,z,26+16*i,120-i*22,90-i*15,17,'sandstone',0.1*i);
        slab(x,z,42+16*i,122-i*22,92-i*15,3,'travertine',0.1*i);
      }
      for (const [i,x] of [-91,-58,-25].entries()) {
        house(x,-32,27,31,37+i*7,['pastelCoral','ochrePlaza','whitewash'][i],'terracotta',true);
        for (let j=0;j<4;j++) oval(x+j*4-11,-4,46+j*3,6,4,4,'violetBloom');
      }
      slab(9,19,26,187,12,14,'adobe');
      for (const x of [-78,95]) round(x,19,23,12,27,'travertine',16);
    } else {
      for (const x of [-80,80]) for(const z of [-53,4]) slab(x,z,26,42,40,44,'limestone',0.58);
      slab(0,-60,26,156,13,38,'limestone');
      slab(0,6,26,152,16,32,'travertine');
      house(-9,-33,27,71,47,'whitewash','terracotta');
      slab(8,15,27,14,4,21,'archShadow');
      tree(45,-24,27,'palm',1.04);
      canoe(-26,77,48);
    }
  } else if (id==='CF' || id==='LR' || id==='NZ') {
    if (id==='CF') {
      for (const [x,z,r,h] of [[-53,-53,68,53],[22,-62,67,77],[82,-23,42,29]]) bank(x,z,r,r*0.79,h,'forestDark');
      bank(-8,-8,127,49,17,'emeraldLt');
      for(let i=-4;i<=4;i++) tree(i*25,12+4*Math.cos(i),15,'tropical',0.58+0.11*Math.cos(i));
      for (let i=0;i<3;i++) canoe(i%2?41:-39,46+i*21,42-6*i,i%2?'terracotta':'woodDark');
    } else if (id==='LR') {
      bank(0,0,66,124,21,'emeraldLt',0.49);
      for (const [x,z] of [[-52,-67],[-18,-45],[17,-2],[44,54]]) tree(x,z,21,'tropical',1.35);
      slab(-53,24,24,83,13,4,'woodWarm');
      for (const x of [-92,-72,-53]) slab(x,24,11,4,6,13,'woodDark');
      canoe(-67,49,33);
    } else {
      bank(0,-37,123,71,20,'emeraldLt');
      for (const x of [-91,-70,72,94]) tree(x,-37,17,'broadleaf',0.85);
      slab(0,-38,25,81,64,33,'woodWarm');
      roof(0,-30,58,96,100,42,'terracottaDk',Math.PI/2);
      for (const x of [-38,0,38]) slab(x,17,21,5,6,x?39:84,'vermilion');
      for (const s of [-1,1]) {
        truss([s*50,21,57],[0,21,101],6,6,'vermilion');
        slab(s*18,-5,28,15,3,24,'archShadow');
        for (let i=0;i<4;i++) oval(s*(9+i*10),24,90-i*9,3,2,3,'marbleWarm');
      }
      canoe(0,74,89,'terracottaDk');
      for (const s of [-1,1]) truss([s*86,74,20],[s*95,74,41],5,5,'woodDark');
    }
  } else if (id==='SN') {
    quay(-18,-32,182,86);
    for (const [i,x] of [-80,-36,8,52].entries()) house(x,-36,27,42,44+i%2*8,i%2?'ochrePlaza':'pastelCoral','terracotta',true);
    // Faidherbe bridge with a through truss on each side of the deck.
    slab(0,52,28,224,24,4,'ironDark');
    for (const x of [-105,-35,35,105]) round(x,52,10,6,18,'granite');
    for (const z of [41,63]) for (const x of [-70,0,70]) {
      let last=[x-35,z,32];
      for(let j=1;j<=6;j++) {
        const a=j*Math.PI/6, point=[x-35*Math.cos(a),z,32+23*Math.sin(a)];
        truss(last,point,2,2,'ironDark');
        if(j<6) slab(point[0],z,32,1.4,1.4,point[2]-32,'ironDark');
        last=point;
      }
    }
  } else if (id==='CU') {
    quay(0,-22,220,123);
    slab(0,30,27,212,13,2,'granite');
    for (const x of [-87,84]) house(x,-27,27,44,60,x<0?'pastelBlue':'pastelCoral',null,true);
    slab(0,-39,27,112,57,54,'marbleWarm');
    arcade(0,-4,27,7,16,24,'limestone');
    for (let i=-4;i<=4;i++) round(i*11,-2,51,3,28,'whitewash');
    slab(0,-4,79,108,14,6,'marbleWarm');
    round(0,-39,81,27,24,'limestone');
    addDome(ctx,0.029,1.16,16,7,'verdigris',0,0.105,-0.039);
    round(0,-39,137,4,10,'gold');
    for (const x of [-71,35]) {
      slab(x,28,29,24,10,5,x<0?'pastelCoral':'turquoise');
      slab(x,28,34,14,9,4,'whitewash');
      for(const dx of [-7,7]) oval(x+dx,33,31,2,1,2,'ironDark');
    }
  } else if (id==='TG' || id==='SR') {
    const timber=id==='SR';
    quay(0,-27,208,94);
    house(-14,-40,27,64,57,timber?'ochrePlaza':'whitewash','slateRoof');
    for (const x of [-47,19]) {
      slab(x,-22,27,22,26,76,timber?'ochrePlaza':'marbleWarm');
      slab(x,-8,75,9,2,18,'archShadow');
      slab(x,-22,101,26,30,4,'whitewash');
      addCone(ctx,0.017,timber?0.043:0.026,timber?8:4,'slateRoof',x/1000,0.105,-0.022);
    }
    arcade(-14,-12,27,3,14,25);
    if (timber) {
      house(65,-35,27,43,45,'whitewash','terracotta',true);
      house(-80,-35,27,33,34,'whitewash','slateRoof');
      for(let i=-2;i<=2;i++) slab(-14+8*i,-23,53,3,4,26,'slateRoof');
    } else {
      for (const x of [-81,59,91]) tree(x,-24,27,'palm',0.96);
      canoe(18,64,65);
    }
  } else if (id==='TL') {
    bank(48,-34,78,68,71,'olive');
    for(let j=0;j<4;j++) rock(64+j*13,3,23,16,24,27-j*4,'granite');
    round(46,-34,74,18,12,'limestone');
    oval(46,-34,97,17,17,17,'slateBlue');
    round(46,-34,113,6,36,'ironBronze',12);
    oval(46,-34,155,7,7,8,'ironBronze');
    for (const sign of [-1,1]) truss([46,-34,143],[46+sign*29,-34,151],6,6,'ironBronze');
    quay(-62,-13,94,81);
    for (const [i,x] of [-90,-61,-32].entries()) {
      for(const dx of [-10,10]) slab(x+dx,0,27,2,3,24,'woodWarm');
      roof(x,0,51,29,39,9,['terracotta','pastelBlue','ochrePlaza'][i]);
      slab(x,5,27,26,14,10,'woodDark');
    }
  } else if (id==='UY') {
    quay(0,-22,215,122);
    for (const x of [-83,-39,68]) house(x,-37,27,42,x===68?56:43,x<0?'limestone':'roseStone',null,true);
    for (const [y,w,h] of [[27,64,56],[83,46,39],[122,30,16],[138,20,12]]) {
      slab(14,-34,y,w,w,h,'travertine');
      slab(14,-34,y+h-3,w+4,w+4,4,'marbleWarm');
      for (let i=-1;i<=1;i++) slab(14+w*i*0.24,-34+w/2,y+4,4,2,h-8,'ironBronze');
    }
    round(14,-34,149,6,11,'slateRoof',11);
    for (let i=-3;i<=3;i++) slab(i*29,17,27,18,5,5,'limestone');
  } else if (id==='MU') {
    quay(-3,-31,209,89,'granite');
    for (let i=0;i<10;i++) slab(-39,58-i*5,10,54,6,4+i*1.5,'graniteLt');
    for (const x of [-70,-8]) truss([x,60,17],[x,9,34],5,8,'basalt');
    house(-39,-36,27,99,34,'graniteLt','slateRoof');
    arcade(-39,-12,27,5,18,31,'granite');
    house(58,-44,27,57,55,'pastelCoral','terracotta');
    for(const x of [37,67]) roof(x,-6,39,28,20,8,'ochrePlaza');
    slab(52,-8,27,56,17,12,'woodWarm');
  } else if (id==='CV') {
    quay(0,-29,210,89);
    house(33,-39,27,91,51,'ochrePlaza','terracotta');
    arcade(33,-16,27,6,15,23);
    slab(33,-37,71,28,34,28,'whitewash');
    round(33,-37,99,2,16,'ironDark');
    slab(40,-37,108,14,2,7,'slateBlue');
    slab(-58,13,11,54,63,24,'travertine');
    slab(-60,1,35,39,38,62,'whitewash');
    for (const x of [-80,-40]) for (const z of [-17,20]) {
      round(x,z,85,6,19,'limestone');
      addCone(ctx,0.007,0.009,8,'terracotta',x/1000,0.104,z/1000);
    }
    for (const y of [49,74]) arcade(-60,22,y,3,12,16,'limestone');
    canoe(36,67,43,'slateBlue');
  } else {
    // Bolama's deep, shaded neoclassical portico and spreading kapok.
    bank(0,-18,120,84,20,'olive');
    slab(-18,-20,18,147,81,13,'limestone');
    slab(-18,-31,31,124,45,52,'travertine');
    for (let i=-3;i<=3;i++) {
      round(i*19-18,11,31,3,51,'marbleWarm',4);
      slab(i*19-18,-8,39,8,3,34,'archShadow');
    }
    slab(-18,-12,82,136,66,6,'marbleWarm');
    roof(-18,-12,88,70,140,26,'limestone',Math.PI/2);
    tree(78,-3,19,'tropical',1.65);
    tree(91,-34,19,'tropical',1.04);
  }
  return true;
}

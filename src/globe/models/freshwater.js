import { addCone, addCyl, addPyramid } from './primitives.js';
import { waterside } from './waterside-parts.js';

function waterVillages(ctx, id, parts) {
  const {bank,slab,roof,oval,truss,tree,canoe} = parts;
  function stilt(x,z,floor,w,wall,cap) {
    for (const side of [-1,1]) for (const end of [-1,1]) {
      slab(x+side*w*0.4,z+end*14,10,3,3,floor-10,'woodDark');
    }
    slab(x,z,floor,w+6,44,3,'woodWarm');
    slab(x,z-4,floor+3,w,28,22,wall);
    roof(x,z-4,floor+25,w+7,37,14,cap);
    slab(x,z+11,floor+3,8,2,17,'woodDark');
    for (const sign of [-1,1]) slab(x+sign*w*0.3,z+11,floor+11,6,2,8,'windowAmber');
    truss([x-w*0.4,z+14,12],[x+w*0.4,z+14,floor],2,2,'woodWarm');
  }
  if (id === 'IN') {
    // A Kerala kettuvallam has a barrel-vaulted woven cabin and upturned prow.
    bank(-6,-72,110,49,19,'emerald');
    for (let i=-3;i<=3;i++) tree(i*27,-57+13*Math.sin(3*i),22,'palm',0.86+0.27*Math.cos(i*2));
    oval(0,25,17,97,27,14,'woodDark');
    for (const s of [-1,1]) truss([73*s,25,20],[101*s,25,36],7,6,'woodWarm');
    slab(-8,25,26,126,45,27,'woodWarm');
    oval(-8,25,52,74,27,16,'savannaGrass');
    for (let i=-3;i<=3;i++) {
      slab(i*16-8,25,33,12,46,14,'archShadow');
      if (ctx.hi) oval(i*16-8,25,52,1,28,17-0.55*i*i,'woodDark');
    }
    canoe(27,84,39);
  } else if (id === 'MM') {
    stilt(-60,-52,42,53,'woodWarm','slateRoof');
    stilt(14,-68,34,46,'adobe','terracotta');
    for (let i=-3;i<=3;i++) {
      const x=i*26, z=25+3*i;
      oval(x,z,14,10,68,5,'olive',0.18);
      for (let j=-2;j<=2;j++) {
        const dx=x+j*4, dz=z+j*21;
        oval(dx,dz,20,8,10,6,'emeraldLt');
        if (j%2) slab(dx,dz,13,1.5,1.5,24,'woodWarm');
      }
    }
    canoe(-22,107,39);
  } else if (id === 'PG') {
    bank(0,-34,117,65,15,'emerald');
    for (const x of [-93,-68,73,98]) tree(x,-39,15,'tropical',1.05);
    // Haus Tambaran with long ridge, steep decorated end and projecting finials.
    for (const x of [-35,0,35]) slab(x,-27,16,6,68,34,'woodDark');
    slab(0,-27,46,86,78,29,'woodWarm');
    roof(0,-27,72,99,100,87,'savannaGrass',Math.PI/2);
    for (const sign of [-1,1]) {
      truss([sign*51,24,71],[0,24,161],5,4,'woodDark');
      truss([sign*36,25,73],[0,25,137],4,3,'vermilion');
      truss([0,-27+sign*42,147],[0,-27+sign*56,175],4,5,'woodWarm');
      oval(sign*12,25,98,6,2,8,'marbleWarm');
    }
    oval(0,26,88,5,4,14,'woodDark');
    canoe(7,68,83);
  } else if (id === 'KH') {
    for (const [x,z] of [[-93,-28],[-56,-72],[1,-91],[81,-46],[101,1]]) tree(x,z,10,'tropical',1.3);
    stilt(-50,-14,68,49,'adobe','pastelBlue');
    stilt(11,-43,57,46,'woodWarm','terracotta');
    stilt(61,8,74,40,'woodWarm','slateBlue');
    truss([-48,6,69],[-48,62,14],4,12,'woodWarm');
    canoe(24,78,55,'vermilion');
  } else {
    // Kampong Ayer walkways connect dwellings on both sides of a water lane.
    for (const [x,z,w,wall,cap] of [[-71,-57,43,'pastelBlue','slateRoof'],[-13,-61,53,'whitewash','emerald'],
      [49,-55,48,'ochrePlaza','terracotta'],[-82,9,48,'pastelCoral','crimson'],[67,20,54,'whitewash','pastelBlue']]) {
      stilt(x,z,34,w,wall,cap);
    }
    slab(-2,-33,34,188,12,3,'woodWarm');
    for (const x of [-52,33]) {
      slab(x,5,34,10,76,3,'woodWarm');
      for (const z of [-23,10,39]) slab(x,z,11,3,3,23,'woodDark');
    }
    canoe(6,82,44);
    slab(6,82,25,39,15,3,'whitewash');
    for (const x of [-9,21]) slab(x,82,17,2,2,9,'woodDark');
  }
}

function woodedLake(ctx, id, parts) {
  const {bank,slab,roof,oval,rock,round,tree} = parts;
  if (id === 'FI') {
    bank(0,-20,99,63,19,'granite');
    slab(0,-20,20,123,57,45,'granite');
    roof(0,-20,65,126,60,19,'terracottaDk');
    for (const [x,z,h] of [[-57,2,73],[6,-48,93],[55,4,67]]) {
      round(x,z,17,21,h,'granite',25);
      round(x,z,17+h,24,9,'graniteLt');
      addCone(ctx,0.025,0.024,12,'slateRoof',x/1000,(26+h)/1000,z/1000);
      for (const dx of [-10,0,10]) slab(x+dx,z+20,h-4,3,4,13,'archShadow');
    }
    slab(-10,66,22,12,100,4,'woodWarm');
    for (const z of [44,76,107]) slab(-10,z,11,8,5,11,'woodDark');
  } else if (id === 'HU') {
    bank(-36,-25,95,86,44,'emeraldLt');
    slab(-22,-31,46,58,57,30,'whitewash');
    roof(-22,-31,76,62,62,17,'terracottaDk');
    for (const x of [-45,1]) {
      slab(x,-2,41,16,17,58,'marbleWarm');
      slab(x,7,78,6,2,13,'archShadow');
      addCone(ctx,0.013,0.027,8,'verdigris',x/1000,0.099,-0.002);
    }
    for (let i=0;i<5;i++) oval(-79+15*i,21,39+2*i,6,21,4,'violetBloom',0.34);
  } else if (id === 'ME') {
    for (let i=0;i<12;i++) {
      const x=86*Math.cos(0.53*i), z=73*Math.sin(0.53*i)-10;
      round(x,z,12,14,2,'olive');
      if (i%2) oval(x,z,15,5,5,4,'whitewash');
    }
    for (const [x,z] of [[-40,23],[31,-15]]) {
      oval(x,z,20,25,13,13,'whitewash');
      oval(x-6,z+7,23,17,8,9,'graniteLt');
      oval(x+13,z,34,7,7,16,'marble');
      oval(x+17,z,48,9,7,8,'whitewash');
      oval(x+30,z,43,14,4,4,'ochrePlaza');
      oval(x+19,z+6,50,2,2,2,'archShadow');
    }
  } else {
    const tower = id === 'TW', ruin = id === 'LU';
    const style = id === 'HN' ? 'tropical' : tower ? 'pine' : 'broadleaf';
    const plan = tower ? [[-68,-44,58,74],[23,-76,49,53],[86,-39,42,47],[-89,27,35,30]]
      : ruin ? [[-63,-25,65,74],[84,-22,42,33],[62,54,52,25]]
      : id === 'HN' ? [[-69,-31,62,77],[8,-70,60,91],[76,-32,49,55],[91,28,34,24]]
      : [[-64,-65,49,68],[-6,-59,72,56],[68,-32,60,44],[-88,23,32,20],[-42,76,25,12]];
    for (const [x,z,r,h] of plan) {
      bank(x,z,r,r*0.89,h,ruin?'granite':'olive');
      for (let i=0;i<(ctx.hi?6:4);i++) {
        const a=2.4*i;
        tree(x+Math.cos(a)*r*0.64,z+Math.sin(a)*r*0.56,6+h*0.70,style,0.44+0.15*(i%3));
      }
    }
    if (tower) {
      round(-68,-44,77,8,83,'vermilion',13);
      for (let i=0;i<9;i++) round(-68,-44,80+10*i,6,5,'ochrePlaza',21-i*0.9);
      round(-68,-44,165,1,12,'gold',3);
    } else if (ruin) {
      slab(-63,-25,76,28,30,40,'limestone');
      for (const x of [-75,-52]) slab(x,-25,116,5,31,12,'limestone');
      slab(-63,-9,91,7,3,13,'archShadow');
      for (let i=0;i<4;i++) slab(-42+7*i,-38,55,8,7,48-i*6,'graniteLt');
    } else if (id === 'IE') {
      for (let i=-2;i<=2;i++) rock(11+i*12,35+5*i,13,14,9,6+3*Math.cos(i),'granite');
      tree(6,33,16,'broadleaf',0.75);
    }
  }
}

export function freshwater(ctx, variant) {
  const id = ctx.country?.iso2;
  addCyl(ctx, 0.145, 0.15, 0.012, ctx.hi ? 32 : 16, 'oceanDeep');
  const parts = waterside(ctx);
  if (variant === 'stilt_village') return waterVillages(ctx,id,parts);
  if (variant === 'wooded') return woodedLake(ctx,id,parts);
  const {bank,slab,oval,rock,round,truss,tree,canoe} = parts;
  if (id === 'BI') {
    bank(0,-18,124,106,45,'emeraldLt');
    for (let i=-3;i<=3;i++) tree(i*26,-66+3*i,32,'broadleaf',0.63);
    slab(-6,-19,48,64,64,7,'granite');
    addPyramid(ctx,0.029,0.059,'graniteLt',-0.006,0.055,-0.019);
    slab(-6,5,63,14,5,11,'ironBronze');
    let previous;
    for (let i=0;i<=18;i++) {
      const t=i/18, x=-6+Math.sin(t*6)*18, z=15+t*74;
      const y=9+45*Math.sqrt(Math.max(0,1-((z+18)/106)**2-(x/124)**2));
      const point=[x,z,y];
      if (previous) truss(previous,point,9,5,'turquoise');
      previous=point;
    }
  } else if (id === 'KH') {
    bank(-1,-79,107,43,20,'emerald');
    for (let i=-3;i<=3;i++) tree(i*29,-71,17,'tropical',0.75+0.17*Math.cos(i));
    for (const [x,z,h] of [[-41,32,35],[38,-6,28],[46,73,17]]) {
      oval(x,z,h,30,12,12,'granite').rotation.z=0.27;
      oval(x+21,z,h+4,13,12,12,'granite');
      oval(x+26,z+10,h+5,2,2,2,'archShadow');
      oval(x-25,z,h*0.71,18,7,7,'granite').rotation.z=0.55;
      oval(x-39,z,14,7,15,3,'granite');
      oval(x-1,z+10,h-4,6,3,12,'slateRoof').rotation.z=-0.8;
      oval(x-39,z,13,17,20,2,'waterFoam');
    }
  } else if (id === 'CO') {
    for (let i=-4;i<=4;i++) {
      const z=25*i, bend=23*Math.sin(i*0.84);
      // Macarenia beds grow in ragged patches between exposed bars of quartzite.
      // Keep the centre of the channel clear to show reflections in the gaps.
      const n = ctx.hi ? 12 : 6;
      const colours = ['crimson','coralPink','crimson','emeraldLt','ochrePlaza','coralPink'];
      for (let j=0;j<n;j++) {
        const k = i*7.14+j*2.43;
        const x = bend+Math.sin(k)*(26+14*Math.cos(k*2.17));
        const mat = colours[(j+2*(i+4))%colours.length];
        oval(x,z+11*Math.sin(k*2),12+0.36*Math.sin(k),5+4*Math.abs(Math.sin(k)),11+4*Math.cos(k),1.6,mat,0.52*Math.cos(k));
      }
      for (const s of [-1,1]) rock(bend+s*64,z,12,20,20,8+7*Math.cos(i+s)**2,'sandstone');
    }
    for (const x of [-104,100]) tree(x,-6,11,'tropical',0.77);
  } else if (id === 'MU' || id === 'NR') {
    const garden=id==='MU';
    for (let i=0;i<10;i++) {
      const a=i*Math.PI/5;
      if (garden && Math.sin(a)>0.3) continue;
      const x=102*Math.cos(a), z=99*Math.sin(a);
      bank(x,z,37,35,15,'emerald');
      tree(x,z,20,'palm',0.74+0.23*Math.sin(4*i));
    }
    if (garden) for (let i=0;i<10;i++) {
      const x=52*Math.cos(i*2.4), z=55*Math.sin(i*2.4)+20;
      round(x,z,12,15,4,'olive');
      round(x,z,16,13,1,'emeraldLt');
      if (i%3===0) oval(x,z,18,5,5,6,'cherryBlossom');
    }
  } else if (id === 'BO' || id === 'RW') {
    const inca=id==='BO';
    for (const [x,z,r,n] of inca ? [[-53,-44,65,6],[30,-31,67,4],[71,17,44,2]] : [[-74,-21,56,5],[42,-55,71,7],[96,1,36,3]]) {
      for(let i=0;i<n;i++) {
        const w=r*(1-i*0.12);
        round(x,z,10+i*10,w-4,10,inca?'sandstone':'adobe',w);
        round(x,z,20+i*10,w-5,2,inca?'steppeGrass':'emeraldLt');
      }
      if (inca) {
        slab(x,z,12+n*10,22,18,12,'travertine');
        slab(x,z+9,12+n*10,6,2,8,'woodDark');
      } else tree(x,z,12+n*10,'broadleaf',0.58);
    }
    if (!inca) for (let i=0;i<3;i++) canoe(-21,53+i*19,39);
  } else if (id === 'EE') {
    for (const [x,z,r] of [[-64,-43,57],[67,-56,46],[69,44,52],[-78,33,38]]) {
      bank(x,z,r,r,16,'savannaGrass');
      for (let i=-1;i<=1;i++) tree(x+16*i,z,20,'pine',0.63+0.13*i);
    }
    const path=[[-61,97,25],[-22,31,25],[27,9,25],[-24,-23,25],[-2,-113,25]];
    for (const [i,p] of path.entries()) {
      if (i) {
        const [x,z]=path[i-1], dx=p[0]-x, dz=p[1]-z;
        slab(x+dx/2,z+dz/2,24,13,Math.hypot(dx,dz)+6,3,'woodWarm',Math.atan2(dx,dz));
      }
      slab(p[0],p[1],10,5,5,15,'woodDark');
    }
  } else if (id === 'GM' || id === 'BN') {
    const islands = id==='GM' ? [[-74,-54,45],[8,-78,40],[71,-30,42],[-46,24,39],[20,59,32]]
      : [[-59,-35,68],[56,-41,59],[81,23,40]];
    for (const [x,z,r] of islands) {
      bank(x,z,r,r*0.85,16,'forestDark');
      for (let i=0;i<6;i++) tree(x+r*0.54*Math.cos(2.4*i),z+r*0.43*Math.sin(2.4*i),19,'tropical',0.51+0.1*(i%4));
    }
    if (id==='BN') for (let i=0;i<4;i++) {
      const x=33*i-60, y=63+17*Math.sin(2*i);
      oval(x,30,y,3,6,3,'woodDark');
      oval(x,34,y,3.2,1.3,3.1,'whitewash');
      oval(x,36,y,2.6,2.5,2.5,'woodDark');
      for (const s of [-1,1]) {
        truss([x,30,y],[x+s*11,28,y+7],3,6,'woodDark');
        truss([x+s*11,28,y+7],[x+s*19,24,y+4],2,4,'woodDark');
      }
    }
  } else if (id==='TD' || id==='SS') {
    const chad=id==='TD';
    bank(-14,-44,113,64,18,chad?'sandLight':'steppeGrass');
    for (const [x,z,w,h] of chad ? [[-44,-49,42,58],[1,-38,25,43],[31,-29,16,24],[74,-39,15,26]]
      : [[-48,-39,51,43],[-6,-63,49,61],[39,-45,43,36]]) rock(x,z,18+h*0.45,w,w,h*0.72,chad?'sandstone':'granite');
    if (chad) for (let i=0;i<20;i++) {
      const x=83*Math.cos(i*0.31), z=46+24*Math.sin(i*0.31), h=16+(i%4)*4;
      round(x,z,11,1,h,'olive');
      oval(x,z,11+h,6,6,3,'emeraldLt');
    } else {
      for (let i=-3;i<=3;i++) tree(i*26,-4,14,'broadleaf',0.47);
      canoe(11,68,63);
    }
  } else if (id==='MW') {
    bank(-43,-61,79,52,19,'sandLight');
    for (let i=-3;i<=3;i++) rock(i*29,-48+3*i,16,35,31,43-6*Math.abs(i),'graniteLt');
    tree(-48,-68,37,'broadleaf',0.68);
    tree(-16,-63,41,'broadleaf',0.82);
    for (const [x,z,mat] of [[-50,28,'gold'],[36,16,'slateBlue'],[19,76,'pastelCoral']]) {
      // Seen through the shallows, only their backs break the ripples.
      oval(x,z,12,23,8,3,mat);
      oval(x-22,z,12,8,7,2,mat);
      for (let i=-1;i<=1;i++) oval(x+i*7,z,14,1.4,7,1,'slateRoof');
      oval(x+14,z+4,14,1.3,1.3,1,'archShadow');
      oval(x+8,z-12,13,19,1.2,0.7,'saltMirror');
    }
  } else {
    const tugay = id==='TJ';
    for (const s of [-1,1]) {
      bank(77*s,-16*s,49,98,24,tugay?'sandLight':'emeraldLt',0.19);
      for (let i=-3;i<=3;i++) tree(78*s+8*Math.sin(i),22*i,21,tugay?'cypress':'tropical',0.53+0.1*Math.cos(i));
    }
    if (id==='UG') {
      canoe(8,55,34,'terracotta');
      for (let i=-2;i<=2;i++) oval(i*11,-39+i*6,14,5,23,2,'saltMirror',0.29);
    }
  }
}

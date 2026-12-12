import { addArchedWall, addCyl } from './primitives.js';
import { forestTerrain } from './forest-terrain.js';

// Short title prefixes distinguish reserves that share a climate, sometimes
// even a river or mountain range. Elevations and plan coordinates use 1/1000.
const forests = {
  Khosrov({grove,ridge,animal,rock}) {
    ridge('arid',-46,-57,59,104,'sandstone','graniteLt');
    ridge('rolling',58,-47,55,61,'olive','steppeGrass');
    grove('juniper',7,-90,1,87,14,71);
    rock(-39,52,19,35,20,16,'granite');
    animal('ibex',-41,53,0.95,30);
    animal('ibex',42,67,-0.63);
  },
  Srimangal({grove,oval,animal}) {
    grove('kapok',5,-78,-50,67,-66,133);
    for(let j=0;j<5;j++) for(let i=-5;i<=5;i++) {
      const z=j*17+8*Math.cos(i*0.82);
      oval(i*18,z,14,13,7,10+j%2*3,j%2?'emerald':'emeraldLt');
    }
    animal('gibbon',-31,-24,0.79);
  },
  Belovezhskaya({grove,animal,rock}) {
    grove('fir',8,-76,-43,71,-58,132);
    grove('oak',4,-93,-32,-81,51,97);
    rock(-15,28,13,55,25,4,'steppeGrass');
    animal('bison',-13,31,1.33);
    animal('bison',52,79,-0.64);
  },
  Cockscomb({grove,ridge,animal,river}) {
    ridge('tropical',-5,-62,73,171);
    grove('rain',7,-94,5,91,-28,88);
    river([21,65,83,77,37],15);
    animal('jaguar',-4,28,1.14);
  },
  Madidi({grove,ridge,river}) {
    ridge('snowy',-61,-42,53,181,'granite','snow');
    ridge('snowy',6,-71,61,122,'graniteLt','snow');
    grove('rain',6,-70,8,71,-15,60);
    grove('kapok',3,91,-35,93,26,119);
    river([4,39,44,88,64],16);
  },
  Sutjeska({grove,ridge,river}) {
    ridge('snowy',38,-56,67,165,'granite','graniteLt');
    ridge('tropical',-56,-56,48,112,'olive','granite');
    grove('fir',7,-98,-31,-38,66,99);
    grove('oak',5,20,0,94,24,66);
    river([73,93,64,50,2],11);
  },
  'Ulu Temburong'({grove,bridge,river,canoe}) {
    grove('rain',9,-87,-36,73,-55,124);
    river([14,61,85,70,26],23);
    bridge([[-79,12,147],[14,-4,132],[79,27,168]],10,15,true);
    canoe(-7,85,44);
  },
  Kibira({grove,ridge,flowers}) {
    for (const [x,z,r,h] of [[-68,-28,56,118],[-17,-53,55,166],[36,-58,63,118],[81,-23,48,80]]) ridge('rolling',x,z,r,h);
    grove('rain',5,-81,41,27,3,62);
    grove('oak',3,42,17,83,46,79);
    flowers(-16,69,12,'violetBloom',8);
  },
  Dja({grove,river,stem,flowers}) {
    river([-12,49,79,51,-15],23);
    grove('kapok',5,-61,-42,52,-69,145);
    grove('rain',5,-51,-8,46,1,79);
    for(const [x,z,h] of [[-27,17,76],[33,22,59]]){
      stem(x,z,11,h,'fan');
      flowers(x+8,z+5,12,'coralPink',4);
    }
  },
  SGang({grove,river,round,oval,slab,truss,rock},ctx) {
    river([52,89,93,80,41],14,true);
    grove('fir',10,-78,-73,72,-77,151);
    // Remnants of the house frames inland from the seaward row of
    // weathered red cedar poles. Keep the outer faces above high tide.
    for(const x of [-54,31]){
      for(const s of [-1,1]){
        const u=x+32*s;
        round(u,-27,10,3.7,31,'woodDark');
        round(u,-56,10,3.7,24,'woodDark');
        truss([u,-56,32],[u,-27,38],5,6,'woodWarm');
        truss([u,-53,13],[u,-13,13],6,4,'woodDark');
      }
      truss([x-34,-27,40],[x+34,-27,40],6,6,'woodWarm');
    }
    for(const [x,z,h,num] of [[-72,6,62,2],[-35,1,112,3],[6,9,93,3],[55,0,127,4]]){
      const timber=num===3?'woodWarm':'cocoaHill';
      round(x,z,10,7,h,timber,11);
      for(let j=0;j<num;j++){
        const y=18+j*(h-8)/num,w=9.5-j*.49;
        const beak=(j+num)%2;
        oval(x,z+6,y+10,w,6,11,timber);
        for(const s of [-1,1]){
          oval(x+s*w*.47,z+10,y+13,4,2.1,2.95,'woodDark');
          oval(x+s*w*.48,z+11.1,y+13,2.8,1.5,1.92,'travertine');
          oval(x+s*w*.48,z+12.4,y+13,1.28,.6,1.57,'archShadow');
          truss([x+s,z+10,y+16],[x+s*w,z+6,y+18],2.3,3,timber);
          if(ctx.hi)oval(x+s*w*.69,z+8,y+7,2,1.8,3,'terracottaDk');
        }
        truss([x,z+11,y+14],[x,z+13+beak*5,y+8],3.5,4,'woodWarm');
        oval(x,z+11,y+4,6,1.5,2.1,'woodDark');
        slab(x,z+12,y+4,8,1.4,1,'terracottaDk');
      }
      if(num===3)for(const s of [-1,1])round(x+s*4,z,h+8,1.8,7,timber,3);
    }
    for(let i=0;i<20;i++)rock(93*Math.sin(i*2.39),39+7*Math.sin(i),12,5,3,2+i%3,'granite');
  },
  'Dzanga Bai'({grove,pool,animal}) {
    grove('kapok',7,-87,-39,84,-49,122);
    pool(0,36,98,49,'adobe');
    animal('elephant',-44,10,1.08,15);
    animal('elephant',49,37,-0.92,16);
    animal('elephant',-21,71,0.63,16);
  },
  Wolong({grove,ridge,animal}) {
    ridge('rolling',-23,-67,65,114);
    grove('bamboo',6,-79,-24,78,-41,100);
    grove('bamboo',3,75,4,76,52,78);
    animal('panda',-19,39,1.46);
    animal('panda',32,58,-0.83);
  },
  Cocora({ridge,grove,stem}) {
    ridge('rolling',-53,-55,58,85,'emeraldLt','olive');
    ridge('rolling',44,-49,63,113,'emeraldLt','emerald');
    grove('wax',5,-89,-12,81,-7,182,14);
    stem(-38,57,12,161,'wax');
    stem(54,35,12,122,'wax');
  },
  'Serranía'({grove,ridge,painting}) {
    ridge('mesa',-43,-36,66,153,'roseStone','emerald');
    ridge('mesa',50,-31,55,109,'sandstone','forestDark');
    painting(-66,91,5);
    grove('rain',8,-91,56,82,32,57);
  },
  Monteverde({grove,bridge,flowers}) {
    grove('rain',7,-82,-27,72,-53,145);
    bridge([[-81,-5,138],[4,41,98],[86,23,133]],19,16,true);
    for(const x of [-72,-24,34,71]) flowers(x,58,12,'cherryBlossom');
  },
  'Manuel Antonio'({grove,river,rock}) {
    river([83,42,28,47,73],13,true);
    grove('rain',7,-84,-57,79,-46,108);
    grove('fan',3,-78,11,5,-27,93);
    rock(78,60,16,33,21,24,'granite');
    rock(49,77,14,17,11,11,'graniteLt');
  },
  'Day Forest'({grove,ridge,rock}) {
    ridge('arid',-25,-59,70,111,'granite','olive');
    grove('juniper',5,-80,-19,81,-5,123);
    grove('juniper',4,-87,56,41,38,69);
    for(let i=0;i<6;i++) rock(41+i*10,74-10*i,13,13,14,7+i,'basalt');
  },
  Okapi({grove,animal,stem,flowers}) {
    grove('kapok',4,-77,-26,60,-58,182);
    stem(84,9,11,144,'kapok');
    animal('okapi',-15,51,1.19);
    flowers(-77,42,12,'cherryBlossom');
  },
  Salonga({grove,animal,river}) {
    grove('rain',8,-70,-53,83,-38,127);
    river([4,23,51,66,29],17);
    animal('chimp',-47,70,1.03);
    animal('chimp',47,7,-0.68);
  },
  Lola({grove,animal,path,truss}) {
    grove('rain',6,-82,-40,80,-56,111);
    path([[-105,35],[-36,25],[44,73],[83,85]]);
    truss([-63,25,18],[70,21,28],14,14,'woodDark');
    animal('chimp',-30,23,0.94,25);
    animal('chimp',23,22,-0.8,29);
  },
  Kahuzi({ridge,grove,animal}) {
    ridge('cone',-49,-53,58,138,'forestDark','olive');
    ridge('cone',45,-56,62,104,'forestDark','emerald');
    grove('rain',7,-92,8,88,14,70);
    animal('gorilla',12,65,1.19);
  },
  'Monte Alén'({grove,cascade,ridge,animal}) {
    ridge('rolling',-45,-64,52,128);
    grove('rain',4,-99,-27,-82,48,106);
    grove('rain',5,-31,-43,87,-37,108);
    cascade(-24,0,87);
    animal('gorilla',55,44,-0.91);
  },
  Filfil({ridge,grove}) {
    ridge('mesa',-57,-31,59,141,'adobe','olive');
    ridge('tropical',18,-59,61,113);
    grove('juniper',4,-89,14,-28,43,97);
    grove('rain',6,24,-14,79,51,75);
  },
  Loango({grove,river,animal}) {
    river([45,73,56,41,48],19,true);
    grove('rain',7,-80,-10,80,-43,113);
    animal('elephant',-41,47,1.1,13);
    animal('hippo',51,73,-0.84,14);
  },
  Lopé({grove,rock,slab,stem}) {
    grove('rain',6,-94,9,25,-81,123);
    stem(83,-6,12,84,'oak');
    for(const [x,z,r] of [[-41,38,34],[27,27,23],[55,42,13]]) {
      rock(x,z,14,r,r*0.7,r,'granite');
      for(let i=-1;i<=1;i++) slab(x+6*i,z+r*0.51,17,2,6,r*0.49,'woodDark');
    }
  },
  Minkébé({grove,ridge}) {
    for (const [x,z,r,h] of [[-74,-35,42,94],[-16,-53,48,164],[44,-53,47,124],[81,-12,41,83]]) ridge('dome',x,z,r,h,'granite','graniteLt');
    grove('rain',9,-94,9,95,24,73);
    grove('rain',4,-45,67,55,53,46);
  },
  Abuko({grove,pool,birds}) {
    grove('kapok',5,-80,11,5,-80,129);
    grove('fan',3,38,-50,78,20,91);
    pool(-8,39,71,54);
    birds('parrot',14,58,91,5);
  },
  Mtirala({grove,flowers,ridge}) {
    ridge('rolling',31,-54,62,104);
    grove('oak',6,-82,-34,67,-9,115);
    for(let i=-3;i<=3;i++) flowers(i*28,48-12*Math.cos(i),12,i%2?'cherryBlossom':'violetBloom',7);
  },
  'Black Forest'({grove,cascade,slab,roof}) {
    grove('fir',7,-77,-52,74,-51,139);
    grove('fir',4,-95,-13,-78,72,96);
    cascade(-24,-12,96);
    slab(57,39,12,52,42,42,'marbleWarm');
    roof(57,39,54,66,56,34,'woodDark',Math.PI/2);
    for(const dx of [-17,0,17]) slab(57+dx,61,12,5,3,40,'woodWarm');
    slab(57,62,38,51,3,5,'woodWarm');
  },
  Kakum({grove,bridge}) {
    grove('rain',8,-72,-51,81,-65,86);
    bridge([[-86,-14,93],[-44,-44,109],[22,-35,122],[86,-10,103],[76,49,120],[17,71,105],[-44,62,116],[-83,35,99]],13,12);
  },
  Cantanhez({grove,river,birds}) {
    river([43,77,65,28,-8],20,true);
    grove('kapok',4,-57,-55,64,-64,142);
    grove('fan',5,-76,12,45,-29,90);
    birds('hornbill',44,41,82,3);
  },
  Iwokrama({grove,bridge,river}) {
    grove('kapok',5,-74,-54,72,-47,129);
    river([34,78,55,88,53],14);
    bridge([[-93,36,116],[-11,-9,142],[96,22,99]],16);
  },
  'Río Plátano'({grove,river,canoe,roof,slab}) {
    river([6,30,61,42,26],24);
    grove('rain',7,-91,-38,74,-69,113);
    for(const x of [-35,21]) {
      slab(x,-12,12,41,28,22,'woodWarm');
      roof(x,-12,34,48,39,18,'savannaGrass');
    }
    canoe(0,57,40);
  },
  Taï({grove,animal,rock,truss}) {
    grove('kapok',6,-74,-41,74,-49,142);
    grove('rain',3,89,12,82,61,71);
    animal('chimp',-25,41,1.17);
    rock(17,62,14,22,17,10,'granite');
    truss([-9,61,24],[11,66,33],4,4,'woodWarm');
  },
  'Al-Shouf'({grove,stem,ridge}) {
    ridge('arid',12,-60,67,122,'graniteLt','limestone');
    grove('cedar',4,-90,-9,79,-22,89);
    stem(-25,49,11,142,'cedar');
    stem(67,46,11,74,'cedar');
  },
  Sapo({grove,pool,animal}) {
    pool(0,43,92,59,'oceanDeep');
    grove('rain',8,-93,-10,82,-43,144);
    animal('hippo',-16,26,1.33,15);
    animal('hippo',50,65,-0.69,13);
  },
  Andasibe({grove,stem,animal,truss}) {
    grove('rain',6,-80,-48,67,-57,122);
    stem(-56,32,11,135,'kapok');
    truss([-58,32,53],[43,22,80],8,8,'woodDark');
    animal('indri',-9,28,0.94,67);
  },
  Kinabatangan({grove,river,animal,birds}) {
    river([-24,54,74,44,-33],21);
    grove('kapok',4,-60,-54,38,-63,134);
    animal('orangutan',-7,8,1.08);
    animal('elephant',-65,76,0.69);
    birds('hornbill',54,36,106,2);
  },
  Monarch({grove,birds}) {
    grove('fir',7,-79,-42,78,-56,155);
    grove('fir',3,-91,28,-71,67,88);
    birds('monarch',4,39,78,31);
  },
  'Osun-Osogbo'({grove,river,oval,truss}) {
    grove('kapok',5,-73,-48,71,-53,145);
    river([22,68,91,52,30],12);
    for(const x of [-50,-9,37]) {
      const h=x===-9?88:59;
      oval(x,17,12+h/2,12,9,h/2,'limestone');
      oval(x,17,13+h,10,9,13,'graniteLt');
      for(const s of [-1,1]) truss([x,17,h*0.62],[x+s*19,16,h+6],6,7,'limestone');
    }
  },
  Lekki({bridge,river,grove}) {
    river([17,42,57,82,31],30,true);
    grove('fan',6,-76,-29,73,-55,93);
    bridge([[-93,-5,77],[-48,12,87],[12,26,103],[88,47,89]],7,14,true);
  },
  Darién({grove,ridge,river}) {
    ridge('tropical',-54,-43,52,142);
    ridge('tropical',40,-54,61,115);
    river([52,27,69,35,60],13);
    grove('rain',8,-91,-24,87,2,91);
    grove('wax',3,28,86,74,71,86);
  },
  Białowieża({grove,animal,stem}) {
    grove('oak',6,-83,-32,61,-72,138);
    stem(78,4,12,126,'oak');
    animal('bison',32,29,-1.22);
    animal('bison',-46,62,0.88);
  },
  Odzala({grove,animal,pool}) {
    grove('rain',7,-89,7,20,-82,121);
    grove('kapok',3,48,-48,86,17,164);
    pool(17,62,65,31,'olive');
    animal('gorilla',-38,14,1.02);
    animal('elephant',54,46,-1.02,15);
  },
  'Nouabalé'({grove,animal,flowers}) {
    grove('kapok',4,-67,-45,74,-33,173);
    grove('rain',3,-98,-19,-72,55,81);
    animal('chimp',-17,54,1.03);
    animal('chimp',34,24,-0.83);
    flowers(69,65,12,'coralPink');
  },
  Nyungwe({grove,bridge,ridge}) {
    ridge('rolling',-54,-62,52,95);
    ridge('rolling',51,-55,59,81);
    grove('rain',7,-84,-34,73,-11,92);
    bridge([[-87,45,161],[86,19,146]],34,22,true);
  },
  Wingfield({grove,rock,slab},ctx) {
    grove('rain',5,-73,-60,66,-58,123);
    for(let i=-3;i<=3;i++) {
      addArchedWall(ctx,0.027,0.06,0.016,0.018,0.044,'graniteLt',0.027*i,0.012,0);
    }
    slab(0,0,72,196,22,5,'limestone');
    for(const x of [-57,13,65]) {
      rock(x,52,16,28,21,22,'basalt');
      for (let i=-1;i<=1;i++) slab(x+i*5,68,17,2,5,8+i,'limestone');
    }
  },
  'St. Vincent'({grove,pool,flowers,path,birds}) {
    grove('fan',5,-72,-42,65,-45,104);
    pool(32,29,52,36);
    path([[-99,65],[-53,15],[1,-5],[73,-8],[90,44]]);
    for(const [x,z] of [[-67,69],[-86,11],[-31,34],[3,81],[46,78]]) flowers(x,z,12,'crimson',7);
    birds('parrot',10,26,83,3);
  },
  Ôbo({ridge,grove,birds,flowers}) {
    ridge('tropical',-22,-48,47,181,'granite','emerald');
    grove('rain',6,-78,-9,83,-34,88);
    for(const x of [-72,-43,-12,47]) flowers(x,42,12,'coralPink',9);
    birds('parrot',51,28,76,2);
  },
  'Island of Príncipe'({river,ridge,grove,slab}) {
    ridge('tropical',-63,-50,47,128,'granite','forestDark');
    ridge('tropical',-15,-52,35,157,'granite','olive');
    river([69,33,54,78,24],21,true);
    grove('fan',4,-41,-1,76,-28,91);
    slab(67,17,12,16,10,23,'graniteLt');
    slab(67,22,17,11,2,13,'ironBronze');
  },
  Vallée({grove,birds}) {
    grove('fan',4,-70,-47,66,-56,157);
    grove('fan',4,-65,13,64,14,109);
    grove('fan',2,-57,64,51,68,85);
    birds('blackParrot',6,58,125,2);
  },
  'Tiwai Island'({grove,animal,river}) {
    river([-46,47,75,33,-5],26);
    river([-41,-66,-92,-65,-4],13);
    grove('rain',5,-59,-22,57,-31,143);
    animal('chimp',12,1,-0.85);
  },
  Tacugama({grove,animal,truss,ridge}) {
    ridge('rolling',-43,-45,67,119);
    grove('rain',5,-75,-12,74,-20,137);
    for(const x of [-47,46]) truss([x,39,12],[x,39,76],7,7,'woodDark');
    truss([-50,39,53],[50,39,53],8,8,'woodWarm');
    animal('chimp',6,37,1.04,55);
  },
  Gola({grove,stem,flowers}) {
    grove('rain',7,-85,-23,81,-41,113);
    stem(-35,5,11,198,'kapok');
    grove('rain',4,30,12,89,39,65);
    flowers(-52,70,12,'gold',10);
  },
  'Singapore Botanic'({grove,roof,slab,round,flowers,path}) {
    grove('fan',5,-78,-34,71,-43,92);
    path([[-68,95],[-87,21],[-25,-9],[74,21],[87,72]]);
    slab(0,13,12,75,49,7,'whitewash');
    for(const x of [-32,32]) for(const z of [-7,32]) round(x,z,19,2,41,'marble');
    roof(0,13,60,86,64,21,'emerald');
    for(let i=-3;i<=3;i++) flowers(i*26,71-3*i*i,12,['cherryBlossom','violetBloom','gold'][Math.abs(i)%3],6);
  },
  'Bukit Timah'({grove,stem,ridge,path}) {
    ridge('rolling',-34,-53,68,102);
    grove('rain',5,-89,-3,42,-51,124);
    stem(53,6,12,191,'kapok');
    path([[-46,99],[19,50],[-34,29],[16,-15]],'adobe');
  },
  'Central Suriname'({grove,ridge,river}) {
    ridge('dome',-36,-44,65,182,'granite','graniteLt');
    grove('kapok',3,42,-46,88,22,103);
    grove('rain',5,-97,31,22,12,63);
    river([14,57,71,56,86],12);
  },
  Brownsberg({grove,ridge,river}) {
    ridge('mesa',21,-36,83,102,'adobe','forestDark');
    grove('rain',6,-88,-15,-35,44,91);
    grove('rain',4,13,12,89,-2,65);
    river([61,79,58,67,21],19,true);
  },
  'Khao Yai'({grove,birds,animal,stem}) {
    grove('rain',6,-71,-60,57,-45,144);
    stem(-84,12,12,123,'kapok');
    animal('gibbon',-29,24,0.91);
    birds('hornbill',39,35,96,4);
  },
  'Nino Konis'({grove,ridge,pool,painting}) {
    ridge('mesa',48,-39,69,121,'sandstone','olive');
    grove('rain',5,-93,-36,-29,-51,122);
    pool(-31,53,61,39);
    painting(23,57,5);
  },
  'Tobago Main Ridge'({ridge,grove,birds}) {
    for(let i=-2;i<=2;i++) ridge('rolling',i*38,-46+8*i,42,107-19*Math.abs(i));
    grove('rain',6,-98,12,81,-4,73);
    grove('fan',3,-31,63,57,45,72);
    birds('parrot',28,62,114,2);
  },
  Bwindi({ridge,grove,animal}) {
    ridge('rolling',-50,-47,57,148);
    ridge('rolling',45,-55,60,131);
    grove('rain',6,-83,-10,84,-1,98);
    animal('gorilla',-18,45,1.38);
    animal('gorilla',34,64,-0.73);
  },
  Kasanka({grove,pool,birds}) {
    pool(-32,38,62,46,'olive');
    grove('rain',8,-87,-48,82,-31,104);
    grove('oak',3,39,30,93,14,76);
    birds('bat',-4,26,151,24);
  }
};

const prefixes=Object.keys(forests);
export function forestScene(ctx) {
  const id=prefixes.find(prefix=>ctx.landmark?.name?.startsWith(prefix));
  if(!id) return false;
  const meadow=['Khosrov','Day Forest','Lopé','Filfil'].includes(id);
  const ground=meadow?'steppeGrass':['Cocora','Singapore Botanic','St. Vincent'].includes(id)?'emeraldLt':'olive';
  addCyl(ctx,0.144,0.15,0.012,ctx.hi?30:16,ground);
  forests[id](forestTerrain(ctx,id),ctx);
  return true;
}

import { ExtrudeGeometry, Shape } from 'three';
import { attachMesh, addCyl, addBox, addPoly, addSphere, addDome, addGableRoof,
  addStrut, addTree } from './primitives.js';
import { addRelief } from './nature-relief.js';
import { portal } from './architecture-details.js';

// Plans, rock profiles and engraving strokes use thousandths of a model unit.
function ground(ctx, mat) {
  addCyl(ctx,0.144,0.15,0.014,ctx.hi?32:16,mat);
}

function rock(ctx,x,y,z,w,h,d,mat,yaw=0) {
  return addPoly(ctx,'dodeca',0.001,mat,x/1000,y/1000,z/1000,w,h,d,yaw);
}

function box(ctx,x,y,z,w,h,d,mat,yaw=0) {
  return addBox(ctx,w/1000,h/1000,d/1000,mat,x/1000,y/1000,z/1000,0,yaw);
}

function slab(ctx,points,z,depth,mat) {
  attachMesh(ctx,'slab_'+points.flat().join('_'),()=>{
    const s=new Shape();
    for (const [i,[x,y]] of points.entries()) {
      if (i) s.lineTo(x/1000,y/1000);
      else s.moveTo(x/1000,y/1000);
    }
    s.closePath();
    return new ExtrudeGeometry(s,{depth:0.025,bevelThickness:0.001,bevelSize:0.0018,bevelSegments:1});
  },mat,0,0,(z-depth)/1000,0,0,0,1,1,depth/25);
}

// Ochre outlines follow the flat sheltered faces. Vary body length and neck
// height for the long-necked animals, and carry each line around the horns.
function engraving(ctx,x,y,z,k,mat,neck=9) {
  const line=(points,w)=>{
    for(let i=1;i<points.length;i++) {
      const place=([a,b])=>[(x+a*k)/1000,(y+b*k)/1000,z/1000];
      addStrut(ctx,place(points[i-1]),place(points[i]),w*k/1000,0.0013,mat);
    }
  };
  line([[-13,9],[-8,15],[9,14],[12,8],[-7,7],[-13,9]],1.65);
  line([[-13,9],[-16,1]],1.3);
  for(const i of [-8,8]) line([[i-3,0],[i,8],[i+3,0]],1.4);
  line([[10,10],[14,14+neck],[19,14+neck]],2.2);
  line([[13,13+neck],[10,18+neck]],1.4);
  line([[16,14+neck],[17,18+neck]],1.3);
}

function scrub(ctx,x,z,size=1) {
  for(let i=-1;i<=1;i++) rock(ctx,x+i*7*size,15+4*size,z,8*size,(8-i*i*3)*size,8*size,i?'olive':'emerald',x);
}

function gobustan(ctx) {
  ground(ctx,'steppeGrass');
  slab(ctx,[[-98,14],[-82,69],[-42,99],[-9,93],[12,62],[3,14]],6,48,'travertine');
  slab(ctx,[[0,14],[21,67],[73,85],[98,55],[88,14]],-10,52,'limestone');
  engraving(ctx,-46,38,8,1.45,'cocoaHill',5);
  engraving(ctx,52,26,-7,1.16,'woodWarm',5);
  for(const [x,z,r] of [[40,56,41],[-20,82,26],[92,21,22]]) {
    addCyl(ctx,r*0.00036,r/1000,r*0.00079,12,'volcanicAsh',x/1000,0.014,z/1000);
    addCyl(ctx,r*0.00028,r*0.00028,0.001,12,'pitchTar',x/1000,0.014+r*0.00079,z/1000);
    addDome(ctx,r*0.00014,0.65,8,4,'graniteLt',x/1000,0.015+r*0.00079,z/1000);
  }
  for(const [x,z] of [[-99,20],[-73,54],[3,-76]]) scrub(ctx,x,z,0.81);
}

function kopjes(ctx) {
  ground(ctx,'savannaGrass');
  // Weathering along horizontal joints leaves smooth, precariously
  // counterbalanced granite blocks. Two distant kopjes frame the shelter.
  for(const [x,y,z,w,h,d,t] of [[-31,38,-11,78,34,51,0.06],[-54,77,-20,44,28,41,0.15],
    [-39,111,-22,51,18,35,-0.16],[-17,146,-22,65,23,40,0.09],
    [68,39,-26,47,37,37,-0.2],[78,82,-28,29,24,32,0.12],[62,109,-26,43,12,34,-0.07],
    [-70,25,50,36,20,29,0.21],[24,26,53,53,23,28,0]]) {
    addSphere(ctx,0.001,ctx.hi?18:10,ctx.hi?10:6,y>110?'graniteLt':'granite',
      x/1000,y/1000,z/1000,w,h,d).rotation.z=t;
  }
  addTree(ctx,'acacia',0.078,0.014,0.063,0.95);
  for(const [x,z] of [[-100,12],[5,80],[81,11],[-56,71]]) scrub(ctx,x,z,0.7);
}

function belogradchik(ctx) {
  ground(ctx,'olive');
  for(const [x,z,r,h] of [[-91,-9,37,133],[-61,-52,38,194],[-24,-55,34,165],
    [2,-63,26,96],[34,-46,37,147],[68,-18,36,184],[99,4,31,118]]) {
    addRelief(ctx,'arid',x/1000,z/1000,r/1000,h/1000,x*0.16,'roseStone','terracottaDk');
  }
  for(const s of [-1,1]) {
    box(ctx,s*43,14,42,63,36,12,'travertine',s*0.4);
    box(ctx,s*43,50,42,66,4,14,'limestone',s*0.4);
    addCyl(ctx,0.019,0.022,0.046,7,'travertine',s*0.075,0.014,0.028);
    addTree(ctx,'pine',0.092*s,0.014,0.068,0.73);
  }
  portal(ctx,0,0.014,0.054,0.037,0.044,'limestone');
  box(ctx,0,58,54,40,4,16,'travertine');
  for(let i=0;i<9;i++) box(ctx,0,14,95-4*i,28,1+i,4,'graniteLt');
}

function ngwenya(ctx) {
  ground(ctx,'olive');
  // Exposed iron-bearing benches descend to a dark ochre working.
  for(let i=0;i<5;i++) {
    const r=48+14*i;
    for(let j=-5;j<=5;j++) {
      const t=j*0.395, h=(16+14*i)*(1.1-0.15*Math.sin(j*3+i));
      const x=Math.sin(t)*r, z=-Math.cos(t)*r;
      box(ctx,x,13,z,r*0.43,h,20,['cocoaHill','terracottaDk','cocoaHillLt','roseStone','cocoaHill'][i],-t);
      if (i===4) rock(ctx,x,13+h,z,22,10,13,'olive',-t);
    }
  }
  addCyl(ctx,0.038,0.044,0.004,17,'oceanDeep',0,0.014,0);
  for(let i=0;i<9;i++) rock(ctx,17*i-68,21,66+11*Math.sin(i),14,13,14,i%2?'brick':'cocoaHill',i);
}

function shelters(ctx,namibia) {
  ground(ctx,namibia?'sandLight':'olive');
  const face=namibia?'roseStone':'graniteLt',upper=namibia?'terracottaDk':'granite';
  slab(ctx,[[-75,13],[-65,79],[-24,98],[24,82],[44,16]],16,62,face);
  if (namibia) {
    engraving(ctx,-27,29,19,1.26,'woodDark',28);
    engraving(ctx,15,24,19,0.76,'cocoaHill',4);
    for(let i=0;i<4;i++) rock(ctx,-56,37+i*10,18,2.5,4,1.7,'cocoaHill',0.1);
    for (let i=0;i<5;i++) rock(ctx,61+i*4,18+16*i,-4,41-i*3,16,54,upper,0.03*i);
    for(let i=0;i<7;i++) rock(ctx,27*i-82,21,77+Math.sin(i)*9,16,14,14,i%2?face:upper,i);
  } else {
    engraving(ctx,-36,33,19,1.12,'terracottaDk',6);
    engraving(ctx,4,32,19,0.85,'brick',8);
    addRelief(ctx,'dome',0.051,-0.03,0.073,0.163,0.1,'granite','graniteLt');
    rock(ctx,-24,105,-10,89,26,67,upper,0.07);
    for (const s of [-1,1]) addTree(ctx,'acacia',s*0.082,0.014,0.05,0.95);
  }
}

function olumo(ctx) {
  ground(ctx,'emerald');
  addRelief(ctx,'dome',-0.043,-0.013,0.083,0.145,0.11,'granite','graniteLt');
  rock(ctx,57,63,-14,62,64,64,'granite',-0.17);
  rock(ctx,12,113,-10,84,33,63,'graniteLt',0.21);
  rock(ctx,8,48,24,27,44,14,'archShadow');
  for(let j=0;j<16;j++) box(ctx,-19+j*3,14,98-j*4,17,3+4*j,5,'travertineLt');
  for(let i=0;i<5;i++) {
    const x=0.044+i*0.014,z=0.083-i*0.008;
    addBox(ctx,0.014,0.014,0.016,'travertine',x,0.014,z);
    addGableRoof(ctx,0.016,0.018,0.007,'terracotta',x,0.028,z);
  }
  addTree(ctx,'tropical',-0.08,0.014,0.068,0.92);
}

function kokino(ctx) {
  ground(ctx,'steppeGrass');
  for(let i=-6;i<=6;i++) {
    const h=82+42*Math.sin(1.93*i)+17*Math.cos(i);
    const x=i*17,z=-48+0.75*i*i;
    slab(ctx,[[x-13,13],[x-7,h],[x+7,h-8],[x+18,13]],z,39,'basalt');
  }
  for(let i=-2;i<=2;i++) {
    const x=31*i;
    box(ctx,x,14,18,30,33,57,'granite');
    box(ctx,x,47,0,29,22+3*Math.sin(i),18,'graniteLt');
    box(ctx,x+13,47,20,6,11,37,'graniteLt');
  }
  for(let i=-4;i<5;i++) rock(ctx,i*22,19,62+12*Math.sin(i),14,14,15,'granite',i);
}

function standingStones(ctx,iso) {
  const turkey=iso==='TR', palau=iso==='PW', wassu=iso==='GM';
  ground(ctx,turkey?'sandLight':wassu?'savannaGrass':'olive');
  if (palau) {
    for (let i=0;i<37;i++) {
      const x=(i%7-3)*29, z=(Math.floor(i/7)-2)*32;
      const h=31+32*Math.sin(i*2.3)**2;
      addCyl(ctx,0.008,0.012,h/1000,6,'basalt',x/1000,0.014,z/1000);
      if (i%6===0) {
        for (const s of [-1,1]) box(ctx,x+s*4,h+5,z+8,6,2,3,'archShadow');
        box(ctx,x,h-1,z+9,3,8,4,'granite');
        box(ctx,x,h-5,z+9,8,2,2,'archShadow');
      }
    }
    for (const x of [-0.098,0.094]) addTree(ctx,'palm',x,0.014,-0.068,0.65);
    return;
  }
  const clusters=turkey?[[0,0,90,10]]:wassu?[[-41,10,64,11],[66,-41,36,8]]:
    [[-49,-31,45,8],[64,-19,38,6],[20,69,30,5]];
  for(const [u,v,r,n] of clusters) for(let i=0;i<n;i++) {
    const a=i*2*Math.PI/n,x=u+r*Math.sin(a),z=v+r*Math.cos(a);
    const h=(r>50?72:47)+(turkey?5:16)*Math.sin(4*i+u);
    if(turkey) {
      box(ctx,x,14,z,14,h,26,'travertine',a);
      box(ctx,x,14+h,z,17,15,41,'limestone',a);
      box(ctx,x*1.19,14,z*1.19,69,31,15,'adobe',a);
    } else if (wassu) {
      addCyl(ctx,0.009,0.012,h/1000,8,'cocoaHill',x/1000,0.014,z/1000);
      rock(ctx,x,13+h,z,10,4,9,'cocoaHillLt',a);
    } else {
      slab(ctx,[[x-8,14],[x-5,h+13],[x+4,h+18],[x+9,14]],z+6,14,'granite');
    }
  }
  if (turkey) for (const s of [-1,1]) {
    box(ctx,s*26,14,0,28,112,40,'travertineLt');
    box(ctx,s*26,126,0,31,22,64,'limestone');
    box(ctx,s*26,57,21,27,4,2,'sandstone');
    engraving(ctx,s*26,78,22,0.57,'adobe',4);
  }
}

function mounds(ctx,iso) {
  ground(ctx,iso==='BH'?'sandLight':'olive');
  if(iso==='DK') {
    for(const s of [-1,1]) addDome(ctx,0.06,0.89,18,7,'olive',s*0.067,0.014,-0.042);
    box(ctx,0,14,-16,66,39,34,'whitewash');
    addGableRoof(ctx,0.07,0.038,0.021,'terracotta',0,0.053,-0.016);
    box(ctx,-25,14,-18,23,67,31,'whitewash');
    addGableRoof(ctx,0.026,0.035,0.017,'terracotta',-0.025,0.081,-0.018);
    slab(ctx,[[-40,14],[-29,65],[-6,74],[27,34],[31,14]],79,34,'granite');
    for(let i=-3;i<=2;i++) {
      box(ctx,7*i,21,81,1.5,19,1.6,'ironBronze');
      box(ctx,7*i+2,29,81,1.5,8,1.6,'ironBronze').rotation.z=i%2?0.5:-0.5;
    }
    rock(ctx,60,32,55,21,33,18,'graniteLt');
    return;
  }
  if(iso==='BH') {
    for(let i=0;i<17;i++) {
      const r=0.029*Math.sqrt(i),a=2.4*i, x=r*Math.cos(a),z=r*Math.sin(a);
      const w=i===0?0.053:0.021+0.009*Math.sin(i)**2;
      addCyl(ctx,w*0.5,w,w*0.9,12,i%2?'adobe':'sandstone',x,0.014,z);
      addCyl(ctx,w*0.43,w*0.46,0.003,12,'travertine',x,0.014+w*0.9,z);
      addBox(ctx,w*0.29,0.002,w*0.64,'woodDark',x,0.016+w*0.9,z);
    }
    return;
  }
  for(const [x,z,r] of [[-63,-42,42],[30,-56,38],[-23,39,44],[65,30,33]]) {
    addCyl(ctx,r/1000,r*0.0011,0.021,15,'graniteLt',x/1000,0.014,z/1000);
    addCyl(ctx,r*0.00094,r/1000,0.034,15,'travertine',x/1000,0.035,z/1000);
    addCyl(ctx,r*0.00106,r*0.00107,0.006,15,'woodWarm',x/1000,0.069,z/1000);
    addDome(ctx,r/1000,0.21,16,5,'sandLight',x/1000,0.075,z/1000);
    box(ctx,x,17,z+r,14,28,5,'archShadow');
    for(let j=-2;j<=2;j++) box(ctx,x+j*10,69,z+r-3,3,4,12,'woodDark');
  }
}

function compounds(ctx,malta) {
  ground(ctx,malta?'sandLight':'olive');
  if(malta) {
    for(const s of [-1,1]) for(let i=0;i<13;i++) {
      const t=i*0.37-0.64;
      const x=s*(45+43*Math.sin(t)),z=-16+73*Math.cos(t);
      const h=51+15*Math.cos(3*t);
      box(ctx,x,14,z,23,h,16,'travertine',t*s);
      box(ctx,x,14+h,z,25,9,19,'limestone',t*s);
    }
    for(const s of [-1,1]) box(ctx,s*23,14,68,21,72,27,'limestone');
    box(ctx,0,86,68,72,17,30,'travertineLt');
  } else {
    for(let j=-2;j<=2;j++) addRelief(ctx,'rolling',0.035*j,-0.071,0.041,0.099+0.044*Math.sin(j*2.5),j,'forestDark','emerald');
    for(let j=0;j<8;j++) {
      for(const s of [-1,1]) for(let i=-2;i<3;i++) {
        box(ctx,i*38+3*(j%2),14+7*j,24+s*42,37,6,13,j%2?'basalt':'granite');
        if(i!==2) box(ctx,s*89,14+7*j,36+i*24,14,6,23,'basalt');
      }
    }
    for(const s of [-1,1]) addTree(ctx,'palm',s*0.072,0.014,0.088,0.7);
  }
}

function tiwanaku(ctx) {
  ground(ctx,'steppeGrass');
  for (let j=0;j<3;j++) box(ctx,0,14+j*8,-8,195-12*j,8,144-8*j,'granite');
  for (const s of [-1,1]) {
    box(ctx,32*s,38,-25,36,62,19,'graniteLt');
    box(ctx,s*14,38,-25,5,56,21,'granite');
    for (let i=0;i<5;i++) box(ctx,s*78,38,-54+i*24,11,19+(i%2)*7,19,'basalt');
  }
  box(ctx,0,100,-25,100,28,19,'graniteLt');
  box(ctx,0,113,-14,14,15,4,'sandstone');
  for(let i=-4;i<=4;i++) {
    box(ctx,i*10,103,-15,6,6,3,'granite');
    if(i) box(ctx,i*10,115,-15,6,8,3,'granite');
  }
  for(let i=0;i<6;i++) box(ctx,0,14,89-i*5,66,4*(i+1),5,'graniteLt');
}

function diquis(ctx) {
  ground(ctx,'emerald');
  for(const [x,z,r] of [[-70,-20,36],[4,-20,31],[68,-20,25],[45,46,21],[-13,46,17],[-69,46,14]]) {
    addCyl(ctx,r*0.00116,r*0.00125,0.003,16,'olive',x/1000,0.014,z/1000);
    addSphere(ctx,r/1000,ctx.hi?24:14,ctx.hi?16:8,r%2?'granite':'basalt',x/1000,0.016+r/1000,z/1000);
  }
  for(const [x,z] of [[-51,-92],[0,-85],[62,-81],[99,38]]) addTree(ctx,'tropical',x/1000,0.014,z/1000,0.92);
}

export const rockSanctuaries = {
  CR:diquis, BO:tiwanaku, AZ:gobustan, ZW:kopjes, BG:belogradchik, SZ:ngwenya, NG:olumo, MK:kokino,
  NA:ctx=>shelters(ctx,true), MW:ctx=>shelters(ctx,false),
  TR:ctx=>standingStones(ctx,'TR'), CF:ctx=>standingStones(ctx,'CF'),
  GM:ctx=>standingStones(ctx,'GM'), PW:ctx=>standingStones(ctx,'PW'),
  CY:ctx=>mounds(ctx,'CY'), DK:ctx=>mounds(ctx,'DK'), BH:ctx=>mounds(ctx,'BH'),
  MT:ctx=>compounds(ctx,true), FM:ctx=>compounds(ctx,false)
};

import { LatheGeometry, Vector2 } from 'three';
import { HALF_PI, attachMesh, addArchedWall, addBox, addCone, addCyl, addDome, addGableRoof,
  addPoly, addPyramid, addSphere, addStrut, addTorus, addTree } from './primitives.js';
import { sides } from './architecture-details.js';

export const rules = [
  ['warsaw_castle', 'PL', /warsaw rebuilt/, 'Warsaw Royal Castle & Castle Square'],
  ['belgrade_fort', 'RS', /belgrade fortress/, 'Kalemegdan & the Victor'],
  ['bern_old_town', 'CH', /old city of bern/, 'Bern Zytglogge & Kramgasse'],
  ['stockholm_palace', 'SE', /gamla stan/, 'Stockholm Royal Palace & Stortorget'],
  ['krumlov_castle', 'CZ', /krumlov/, 'Český Krumlov Castle & Cloak Bridge'],
  ['lalbagh_fort', 'BD', /lalbagh fort/, 'Lalbagh Fort & Pari Bibi’s Tomb']
].map(([modelId, country, pattern, label]) => ({
  modelId, label, archetype: 'fortress_castle',
  match: (name, iso) => iso === country && pattern.test(name)
}));

// All the plans here are drawn in thousandths of a model unit. Streets meet
// the landscape at 12. The visitor looks towards the main frontage from +z.
function street(ctx, material='limestone') {
  addCyl(ctx,0.145,0.15,0.012,ctx.hi?36:22,material);
}

function block(ctx,x,y,z,w,h,d,mat,yaw=0) {
  return addBox(ctx,w/1000,h/1000,d/1000,mat,x/1000,y/1000,z/1000,0,yaw);
}

function round(ctx,x,y,z,r,h,mat,n=12,base=r) {
  return addCyl(ctx,r/1000,base/1000,h/1000,n,mat,x/1000,y/1000,z/1000);
}

function gable(ctx,x,y,z,w,d,h,mat,yaw=0) {
  addGableRoof(ctx,w/1000,d/1000,h/1000,mat,x/1000,y/1000,z/1000,yaw);
}

function arch(ctx,x,y,z,w,h,d,mat,yaw=0,pointed=false) {
  addArchedWall(ctx,w/1000,h/1000,d/1000,w*0.00071,h*0.00084,mat,
    x/1000,y/1000,z/1000,yaw,1,1,1,{pointed});
}

// Recessed pairs of front and rear windows, stone lintels and a cornice.
function wing(ctx,x,y,z,w,d,rows,bays,mat,roof,yaw=0,rise=18) {
  const height=rows*rise+3, pitch=w/bays, pane=Math.min(6.5,pitch*0.5);
  const cos=Math.cos(yaw), sin=Math.sin(yaw);
  block(ctx,x,y,z,w,height,d,mat,yaw);
  for(let j=0;j<rows;j++) {
    const sill=y+rise*j+4;
    for(let i=0;i<bays;i++) {
      const u=(i+0.5)*pitch-w/2, cx=x+u*cos, cz=z-u*sin;
      block(ctx,cx,sill,cz,pane,rise*0.55,d+1.1,(i+j*2)%4?'operaGlass':'windowAmber',yaw);
      if(ctx.hi) block(ctx,cx,sill-1.4,cz,pane+2,1.5,d+2.5,'travertineLt',yaw);
    }
  }
  block(ctx,x,y+height,z,w+3,2.5,d+3,'travertineLt',yaw);
  if (roof) gable(ctx,x,y+height+2.5,z,w+4,d+4,d*0.44,roof,yaw);
  return y+height+2.5;
}

// A flared lantern base, broad shoulder and pinched neck. Normalise the
// final lathe row too so the steep copper neck catches the studio light.
function lanternRoof(ctx,x,y,z,r,h,mat) {
  const n=ctx.hi?20:12;
  attachMesh(ctx,'palaceLantern'+n,()=>{
    const profile=[[0.78,0],[0.86,0.10],[1,0.28],[0.98,0.43],[0.86,0.55],
      [0.62,0.69],[0.34,0.81],[0.18,0.92],[0.14,1]];
    const geo=new LatheGeometry(profile.map(([u,v])=>new Vector2(u,v)),n);
    geo.normalizeNormals();
    return geo;
  },mat,x/1000,y/1000,z/1000,0,0,0,r/1000,h/1000,r/1000);
}

function dial(ctx,x,y,z,r,face='slateRoof') {
  addCyl(ctx,r/1000,r/1000,0.002,20,face,x/1000,y/1000,z/1000,HALF_PI);
  addTorus(ctx,r/1000,0.0013,5,20,'gold',x/1000,y/1000,(z+2)/1000);
  for(let j=0;j<12;j++) {
    const a=j*Math.PI/6;
    const mark=block(ctx,x+Math.sin(a)*r*0.78,y+Math.cos(a)*r*0.78-0.75,z+2.4,1,1.5,0.8,'gold');
    mark.rotation.z=-a;
  }
  for(const a of [-1.1,0.45]) addStrut(ctx,[x/1000,y/1000,(z+3)/1000],
    [(x+r*0.65*Math.sin(a))/1000,(y+r*0.65*Math.cos(a))/1000,(z+3)/1000],0.0014,0.0014,'gold');
}

function lamps(ctx,x,z) {
  round(ctx,x,12,z,1,17,'ironDark',6,1.7);
  round(ctx,x,29,z,2.6,5,'lanternWarm',6);
  addCone(ctx,0.0036,0.004,6,'ironDark',x/1000,0.034,z/1000);
}

function warsaw(ctx) {
  street(ctx);
  // The castle's splayed rear wings close around a broad brick court.
  wing(ctx,0,12,23,207,36,3,17,'roseStone','verdigris');
  wing(ctx,0,12,-78,112,28,3,9,'travertineLt','verdigris');
  for(const s of sides) {
    wing(ctx,s*75,12,-35,93,27,3,7,'roseStone','verdigris',-s*1.03);
    block(ctx,s*86,12,30,27,68,33,'roseStone');
    block(ctx,s*86,80,30,30,3,35,'travertineLt');
    addPyramid(ctx,0.017,0.026,'verdigris',s*0.086,0.083,0.03);
    for(let j=0;j<3;j++) for(const k of sides)
      block(ctx,s*86+k*6,21+j*18,47,6,10,2,j?'operaGlass':'windowAmber');
    for(let i=0;i<4;i++) {
      const x=s*(28+13*i);
      block(ctx,x,71,36,7,10,12,'marbleWarm');
      block(ctx,x,73,42,4,6,1,'operaGlass');
      addPyramid(ctx,0.005,0.006,'verdigris',x/1000,0.081,0.037);
    }
    lamps(ctx,s*73,73);
  }
  // Sigismund tower: square clock stage beneath the copper double lantern.
  block(ctx,0,12,33,39,99,39,'roseStone');
  arch(ctx,0,12,54,24,29,6,'travertineLt');
  block(ctx,0,12,53,17,24,2,'archShadow');
  for(const h of [42,75,109]) block(ctx,0,h,33,42,3,42,'travertineLt');
  for(const x of [-10,0,10]) block(ctx,x,52,53,6,13,2,'windowAmber');
  dial(ctx,0,93,53,12);
  addPyramid(ctx,0.022,0.023,'verdigris',0,0.112,0.033);
  round(ctx,0,128,33,11,17,'ironDark',8);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    round(ctx,11*Math.sin(a),128,33+11*Math.cos(a),1.3,17,'verdigris',5);
  }
  lanternRoof(ctx,0,145,33,15,25,'verdigris');
  round(ctx,0,167,33,3,9,'ironDark',8);
  addCone(ctx,0.006,0.023,8,'verdigris',0,0.176,0.033);
  round(ctx,0,196,33,0.8,21,'gold',5);
  block(ctx,9,211,33,18,5,1,'whitewash');
  block(ctx,9,206,33,18,5,1,'crimson');
  // Sigismund's Column stands clear of the portal in Castle Square.
  const x=-48,z=96;
  for(let j=0;j<3;j++) block(ctx,x,12+j*4,z,31-j*6,4,31-j*6,'graniteLt');
  round(ctx,x,24,z,4,64,'cocoaHill',12,5);
  round(ctx,x,88,z,8,5,'gold',10);
  round(ctx,x,93,z,3,13,'verdigris',6,5);
  addSphere(ctx,0.0036,7,5,'ironBronze',x/1000,0.109,z/1000);
  block(ctx,x+5,95,z,1.5,20,2,'ironBronze');
  block(ctx,x+5,108,z,9,1.5,2,'ironBronze');
}

function belgrade(ctx) {
  street(ctx,'olive');
  // The lower scarps change direction around a recessed entrance. A second
  // brick enceinte rises behind them, leaving the western promontory open.
  const wall=(points,base,h,d,mat)=>{
    for(let i=1;i<points.length;i++) {
      const [a,b]=points[i-1], [u,v]=points[i];
      const x=(a+u)/2,z=(b+v)/2,w=Math.hypot(u-a,v-b),yaw=Math.atan2(b-v,u-a);
      block(ctx,x,base,z,w+6,h,d,mat,yaw);
      block(ctx,x,base+h,z,w+6,3,d+2,'travertineLt',yaw);
      for(let j=0;j<Math.floor(w/15);j++) {
        const t=(j+0.5)/Math.floor(w/15);
        block(ctx,a+(u-a)*t,base+h-8,b+(v-b)*t,3,6,d+1,'archShadow',yaw);
      }
    }
  };
  for(const side of sides) {
    wall([[side*18,52],[side*53,72],[side*104,24],[side*94,-49],[side*54,-84]],12,31,16,'travertine');
    round(ctx,side*54,12,71,15,36,'travertine',8,21);
    round(ctx,side*54,48,71,16,3,'limestone',8);
    round(ctx,side*54,51,71,13,1,'olive',8);
    wall([[side*16,7],[side*61,25],[side*78,-18],[side*41,-60]],12,50,14,'brick');
    for(let j=0;j<3;j++) addTree(ctx,'broadleaf',side*(0.08+j*0.014),0.012,0.047-j*0.022,0.53);
  }
  wall([[-54,-84],[54,-84]],12,33,13,'travertine');
  arch(ctx,0,12,53,39,35,17,'limestone');
  arch(ctx,0,12,6,37,52,29,'travertine');
  block(ctx,0,12,80,23,3,68,'woodWarm');
  for(let i=0;i<6;i++) block(ctx,0,12,35-i*4,23,1+i,4,'limestone');
  // The white Sahat Kula and its narrow, two-stage clock roof.
  round(ctx,0,64,6,14,39,'whitewash',8,17);
  round(ctx,0,100,6,16,4,'travertineLt',8);
  dial(ctx,0,86,20,8);
  addCone(ctx,0.017,0.027,8,'slateRoof',0,0.104,0.006);
  round(ctx,0,129,6,4,10,'ironDark',6);
  addCone(ctx,0.006,0.013,6,'slateRoof',0,0.139,0.006);
  // Pobednik's column facing the confluence.
  const x=-58,z=-42;
  block(ctx,x,12,z,23,19,23,'graniteLt');
  round(ctx,x,31,z,5,88,'limestone',12,7);
  block(ctx,x,119,z,15,6,15,'graniteLt');
  for(const s of sides) block(ctx,x+s*2.3,125,z,3.4,11,4,'verdigris');
  round(ctx,x,135,z,5,13,'verdigris',8,3.8);
  addSphere(ctx,0.0038,8,6,'verdigris',x/1000,0.151,z/1000);
  addStrut(ctx,[-0.061,0.146,-0.042],[-0.072,0.144,-0.041],0.0034,0.0034,'verdigris');
  addPoly(ctx,'icosa',0.003,'verdigris',-0.072,0.148,-0.041,1.5,1.1,0.8);
  lamps(ctx,-17,92);
  lamps(ctx,17,92);
}

function bern(ctx) {
  street(ctx,'graniteLt');
  // The arcaded street runs under the clock gate. Shopfronts sit well
  // behind the piers, leaving a covered footway on either side.
  for(const s of sides) {
    for(let j=0;j<5;j++) {
      const z=77-36*j, x=s*75;
      const h=wing(ctx,x,33,z,35,34,2,3,j%2?'limestone':'travertine',null,HALF_PI,16+(j%3)*2);
      block(ctx,x,12,z,32,21,35,'graniteLt');
      block(ctx,s*59,12,z,2,17,29,'operaGlass');
      for(const k of sides) arch(ctx,s*50,12,z+k*8.8,17.6,22,7,'travertineLt',HALF_PI);
      block(ctx,s*54,34,z,12,h-34,35,'travertineLt');
      for(const k of sides) for(let i=0;i<2;i++) {
        block(ctx,s*48,40+i*16,z+k*8.8,2,10,7,i===j%2?'windowAmber':'archShadow');
        block(ctx,s*47,39+i*16,z+k*8.8,3,1.5,10,'whitewash');
      }
      gable(ctx,s*70,h,z,36,48,20,j%2?'terracottaDk':'terracotta',HALF_PI);
      block(ctx,s*78,h+11,z+9,6,14,7,'brick');
      if(j%2===0) block(ctx,s*41,30,z,12,2,19,j?'emerald':'crimson');
    }
    lamps(ctx,s*35,60);
    block(ctx,s*37,12,-49,25,54,34,'travertine');
    gable(ctx,s*37,66,-49,27,38,19,'terracotta');
  }
  arch(ctx,0,12,-49,57,46,46,'travertineLt');
  block(ctx,0,58,-49,57,81,46,'travertine');
  block(ctx,0,139,-49,62,5,51,'limestone');
  // An astronomical dial below the great black and gold clock face.
  dial(ctx,0,110,-25,21);
  dial(ctx,-6,71,-25,11,'slateBlue');
  block(ctx,16,60,-23,12,20,7,'woodDark');
  for(let i=0;i<3;i++) round(ctx,12+4*i,61,-18,1.4,7,'gold',6);
  addPyramid(ctx,0.035,0.049,'terracottaDk',0,0.144,-0.049).scale.z=0.86;
  round(ctx,0,177,-49,8,20,'verdigris',8);
  addDome(ctx,0.01,1.27,10,6,'verdigris',0,0.197,-0.049);
  round(ctx,0,209,-49,0.8,13,'gold',6);
  // Painted guild fountain in the middle of Kramgasse.
  round(ctx,0,12,58,19,7,'limestone',8,18);
  round(ctx,0,19,58,16,1,'turquoise',8);
  round(ctx,0,20,58,4,19,'vermilion',8);
  round(ctx,0,39,58,6,3,'gold');
  round(ctx,0,42,58,3,9,'cobalt',7,5);
  addSphere(ctx,0.003,8,5,'gold',0,0.054,0.058);
}

function stockholm(ctx) {
  street(ctx);
  // Shallow-pitched copper roofs and long, rusticated palace ranges
  // enclose the inner court. The rear church spire rises above the roofs.
  for(const s of sides) {
    const x=s*83;
    wing(ctx,x,12,-30,81,27,3,7,'travertine','slateRoof',HALF_PI,15);
    wing(ctx,0,12,-30+s*53,188,26,3,15,'travertine','slateRoof',0,15);
    for(const z of [-79,21]) {
      wing(ctx,x,12,z,28,35,3,2,'sandstone','slateRoof',0,17);
      for(const k of sides) block(ctx,x+k*12,12,z,3,54,37,'travertineLt');
    }
    block(ctx,s*52,14,39,6,41,5,'travertineLt');
  }
  for(let i=-2;i<=2;i++) {
    block(ctx,i*12,12,40,4,45,7,'travertineLt');
    if(i<2) arch(ctx,i*12+6,12,39,12,18,5,'limestone');
  }
  block(ctx,0,57,40,55,5,8,'travertineLt');
  // Slender spire of the German Church above the old merchants' houses.
  block(ctx,-111,12,4,24,98,26,'brick');
  wing(ctx,-111,12,-34,47,21,2,4,'brick','verdigris',HALF_PI);
  arch(ctx,-111,12,19,15,25,5,'limestone');
  block(ctx,-111,84,4,25,15,27,'travertineLt');
  dial(ctx,-111,92,18,7);
  addPyramid(ctx,0.016,0.023,'verdigris',-0.111,0.11,0.004);
  round(ctx,-111,131,4,6,12,'ironDark',8);
  addCone(ctx,0.009,0.046,8,'verdigris',-0.111,0.143,0.004);
  // Stortorget: coloured façades and stepped gables, with a narrow
  // sightline between them towards the palace entrance.
  const walls=['sandstone','brick','ochrePlaza','roseStone','travertineLt'];
  for(const [i,x] of [-77,-52,-27,45,70].entries()) {
    const z=76-(i%2)*4, h=wing(ctx,x,12,z,24,31,3,2,walls[i],null,0,14+i%3);
    gable(ctx,x,h,z,33,24,19,'terracottaDk',HALF_PI);
    for(let j=0;j<3;j++) {
      block(ctx,x,h+j*5,z+16,24-6*j,5,3,walls[i]);
      block(ctx,x,h+j*5+4,z+16,25-6*j,1.5,4,'marbleWarm');
    }
    block(ctx,x,h+4,z+18,4,6,1,'operaGlass');
    block(ctx,x,12,z+16,6,12,2,'woodDark');
  }
  round(ctx,8,12,98,14,6,'granite',10);
  round(ctx,8,18,98,6,17,'graniteLt',8);
  addDome(ctx,0.008,1.15,8,6,'verdigris',0.008,0.035,0.098);
  for(const s of sides) lamps(ctx,s*36,112);
}

function krumlov(ctx) {
  street(ctx,'olive');
  // Granite outcrop divided by a deep ravine. The three levels of the
  // Cloak Bridge span the gap between the upper castle and theatre wing.
  for(const [x,w] of [[-94,38],[40,128]]) {
    const count=Math.ceil(w/17);
    for(let i=0;i<count;i++) {
      const u=x-w/2+w*(i+0.5)/count;
      round(ctx,u,12,-22,17,46,i%2?'graniteLt':'granite',7,24).scale.z=1.74;
    }
    block(ctx,x,56,-25,w,8,53,'travertine');
    wing(ctx,x,64,-25,w,47,2,Math.round(w/13),x<0?'sandLight':'travertineLt','terracotta',0,16);
  }
  // The long gallery turns onto the gable ends above the Vltava.
  for(const s of sides) {
    const face=s===1?104:-113;
    for(const y of [69,85]) for(const v of [-40,-25,-10]){
      block(ctx,face,y-2,v,4,2,10,'marbleWarm');
      block(ctx,face,y,v,2,9,7,v===-25?'windowAmber':'operaGlass');
      block(ctx,face+s,y,v,2,9,1,'travertine');
      block(ctx,face,y+10,v,3,2,9,'marbleWarm');
    }
    for(const y of [65,81,97])block(ctx,face,y,-25,3,1.5,48,'travertineLt');
  }
  arch(ctx,-50,12,-27,55,34,22,'limestone');
  for(let j=0;j<2;j++) {
    for(let i=-1;i<=1;i++) arch(ctx,-50+i*18,46+j*19,-27,18,19,16,'travertineLt');
    block(ctx,-50,63+j*19,-27,58,2,18,'limestone');
  }
  wing(ctx,-50,84,-27,53,17,1,6,'marbleWarm','terracotta',0,12);
  // Painted circular tower with an arcaded gallery and a copper lantern.
  const x=63,z=0;
  round(ctx,x,12,z,22,73,'brick',16,26);
  round(ctx,x,85,z,21,54,'sandLight',16,22);
  for(let j=0;j<3;j++) {
    const y=85+17*j;
    round(ctx,x,y,z,22.5,2.5,'roseStone',16);
    for(let k=0;k<12;k++) {
      const a=k*Math.PI/6;
      block(ctx,x+21.5*Math.sin(a),y+5,z+21.5*Math.cos(a),5,9,2,(j+k)%4?'operaGlass':'windowAmber',a);
    }
  }
  round(ctx,x,137,z,26,5,'travertineLt',18,22);
  round(ctx,x,142,z,17,20,'ironDark',16);
  for(let k=0;k<12;k++) {
    const a=k*Math.PI/6;
    round(ctx,x+22*Math.sin(a),142,z+22*Math.cos(a),1.7,20,'marbleWarm',6);
  }
  round(ctx,x,162,z,26,3,'travertineLt',18);
  lanternRoof(ctx,63,165,0,25,36,'verdigris');
  round(ctx,x,199,z,6,12,'ironDark',8);
  addCone(ctx,0.009,0.026,8,'verdigris',0.063,0.211,0);
  for(let j=0;j<6;j++) {
    const u=-81+j*32, v=56+10*Math.sin(j*0.83);
    wing(ctx,u,12,v,30,30,1+j%2,3,['marbleWarm','ochrePlaza','roseStone'][j%3],'terracotta',0,14);
  }
  for (const s of sides) addTree(ctx,'broadleaf',s*0.086,0.012,-0.076,0.76);
}

function lalbagh(ctx) {
  street(ctx,'olive');
  // The mausoleum, three-domed mosque and audience hall share a garden
  // axis. Keep the formal watercourse open all the way to the foreground.
  block(ctx,0,12,25,34,2,205,'travertineLt');
  block(ctx,0,12,41,204,2.2,22,'travertineLt');
  block(ctx,0,14,69,13,1,107,'turquoise');
  block(ctx,0,14.2,41,168,1,8,'turquoise');
  round(ctx,0,14,41,18,2,'marble',12);
  round(ctx,0,16,41,15,1,'turquoise',12);
  for(const s of sides) {
    for(let i=0;i<4;i++) {
      addTree(ctx,'cypress',s*0.023,0.012,0.063+i*0.019,0.42+i*0.04);
      block(ctx,s*51,12,61+i*15,41,4,3,'emerald');
    }
    for(let i=0;i<3;i++) addTree(ctx,'broadleaf',s*(0.042+i*0.028),0.012,-0.089+i*0.013,0.68);
  }
  block(ctx,0,12,-28,78,5,72,'limestone');
  block(ctx,0,17,-28,68,39,60,'roseStone');
  for(let i=-1;i<=1;i++) {
    block(ctx,i*21,17,3,16,28,2,'operaGlass');
    arch(ctx,i*21,17,6,21,34,5,'marbleWarm',0,true);
  }
  block(ctx,0,56,-28,73,3,65,'whitewash');
  round(ctx,0,59,-28,20,11,'roseStone',12);
  addDome(ctx,0.022,1.04,16,8,'ironBronze',0,0.07,-0.028);
  addCone(ctx,0.003,0.015,6,'gold',0,0.091,-0.028);
  for(const s of sides) for(const t of sides) {
    const x=s*32,z=-28+t*28;
    round(ctx,x,17,z,6,48,'travertineLt',8);
    round(ctx,x,65,z,7,3,'marbleWarm',8);
    addDome(ctx,0.006,1.25,8,5,'roseStone',x/1000,0.068,z/1000);
  }
  // Red and white Mughal bays under three fluted mosque domes.
  block(ctx,-85,12,-12,67,46,37,'roseStone');
  block(ctx,-85,58,-12,71,4,41,'whitewash');
  for(let i=-1;i<=1;i++) {
    const x=-85+22*i;
    block(ctx,x,12,7,14,31,2,'archShadow');
    arch(ctx,x,12,10,20,38,6,'marbleWarm',0,true);
    round(ctx,x,62,-12,10,6,'roseStone');
    lanternRoof(ctx,x,68,-12,11,19,'whitewash');
    addCone(ctx,0.002,0.009,5,'gold',x/1000,0.087,-0.012);
  }
  // Diwan-i-Aam: open upper hall and deep pointed arcade.
  block(ctx,85,12,-19,55,63,47,'roseStone');
  for (const y of [12,43]) {
    for(let i=-1;i<=1;i++) {
      block(ctx,85+i*17,y,5,11,23,2,y===12?'windowAmber':'archShadow');
      arch(ctx,85+i*17,y,8,17,28,6,'marbleWarm',0,true);
    }
    block(ctx,85,y+28,-15,59,3,54,'travertineLt');
  }
  for(const s of sides) {
    round(ctx,85+s*26,12,8,4,69,'roseStone',8);
    addDome(ctx,0.005,1.38,8,5,'whitewash',(85+s*26)/1000,0.081,0.008);
  }
  gable(ctx,85,75,-19,57,47,12,'terracottaDk');
}

export const builders = {
  warsaw_castle:warsaw, belgrade_fort:belgrade, bern_old_town:bern,
  stockholm_palace:stockholm, krumlov_castle:krumlov, lalbagh_fort:lalbagh
};

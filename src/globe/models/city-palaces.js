import { ExtrudeGeometry, LatheGeometry, Shape, Vector2 } from 'three';
import { HALF_PI, attachMesh, addArchedWall, addBox, addCone, addCyl, addDome, addGableRoof,
  addPoly, addPyramid, addSphere, addStrut, addTorus, addTree } from './primitives.js';
import { sides } from './architecture-details.js';

export const rules = [
  ['winter_palace', 'RU', /state hermitage|winter palace/, 'Winter Palace & Alexander Column'],
  ['warsaw_castle', 'PL', /warsaw rebuilt/, 'Warsaw Royal Castle & Castle Square'],
  ['belgrade_fort', 'RS', /belgrade fortress/, 'Kalemegdan & the Victor'],
  ['bern_old_town', 'CH', /old city of bern/, 'Bern Zytglogge & Kramgasse'],
  ['stockholm_palace', 'SE', /gamla stan/, 'Stockholm Royal Palace & Stortorget'],
  ['krumlov_castle', 'CZ', /krumlov/, 'Český Krumlov Castle & Cloak Bridge'],
  ['lalbagh_fort', 'BD', /lalbagh fort/, 'Lalbagh Fort & Pari Bibi’s Tomb']
].map(([modelId, country, pattern, label]) => ({
  modelId, label, archetype: modelId==='winter_palace' ? 'lowland_palace' : 'fortress_castle',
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

// Rastrelli's long elevations have three storeys behind one giant order.
// The central range is pierced by three arches into the inner courtyard.
function winterPalace(ctx) {
  street(ctx,'graniteLt');
  const mint='verdigris',white='whitewash',metal='ironBronze';
  function range(x,z,w,d,bays,yaw=0,portals=false,extra=0) {
    const c=Math.cos(yaw),s=Math.sin(yaw),pitch=w/bays,top=54+extra;
    const part=(u,y,v,a,h,b,m)=>block(ctx,x+c*u+s*v,y,z-s*u+c*v,a,h,b,m,yaw);
    const face=d/2;
    if(portals) {
      for(let j=-1;j<=1;j++)arch(ctx,x+j*w/3,12,z,w/3,17,d,white);
      part(0,29,0,w,top-29,d,mint);
    } else {
      part(0,12,0,w,top-12,d,mint);
      part(0,12,0,w+1,3,d+1,'graniteLt');
    }
    for(const h of [28,top-3,top])part(0,h,0,w+.8,1.6,d+2,h===top-3?'marbleWarm':white);
    part(0,top+1.6,0,w,2.6,d-1,'slateRoof');
    gable(ctx,x,top+4.2,z,w,d-3,3.8,'slateRoof',yaw);
    part(0,top+4,face,w+.7,1.2,2.6,white);
    for(let j=0;j<bays;j++) {
      const u=(j+.5)*pitch-w/2;
      for(let floor=portals?1:0;floor<3;floor++) {
        const y=[17,32,45][floor], h=[8,10,5+extra][floor], pane=pitch*(portals?.48:.44);
        const glass=(j+floor*3+Math.round(x))%5===0?'windowAmber':'ironDark';
        if(ctx.hi || floor===1)part(u,y-1,0,pane+1.8,h+2,d+.8,white);
        part(u,y,0,pane,h,d+1.2,glass);
        if(ctx.hi && floor===1) {
          part(u,y,face+.8,.55,h,.7,white);
          part(u,y+6,face+.8,pane,.65,.7,white);
          part(u,y-1.7,face,pane+2.6,1.2,3.2,white);
          if(j%2===0)gable(ctx,x+c*u+s*face,y+h+1,z-s*u+c*face,3.4,pane+2.6,1.7,white,yaw+HALF_PI);
          else part(u,y+h+1,face,pane+3,1.5,3,white);
        }
      }
    }
    for(let j=0;j<=bays;j++) {
      const u=j*pitch-w/2;
      if(!ctx.hi && j%2 && j!==bays)continue;
      const cx=x+c*u+s*(face+1),cz=z-s*u+c*(face+1);
      part(u,15,face,2.7,13,2.2,white);
      round(ctx,cx,29,cz,1.27,top-32,white,ctx.hi?8:5,1.56);
      part(u,top-4,face+1,3.7,2,3.6,'museumBrass');
      part(u,top+1,face,2.3,4.6,2.4,white);
      if(j%2===0 || portals) {
        // Bronze figures and urns punctuate the white roof balustrade.
        round(ctx,cx,top+5,cz,1.2,3.5,metal,6,1.6);
        if(ctx.hi)addSphere(ctx,.0012,6,4,metal,cx/1000,(top+9)/1000,cz/1000);
      }
    }
  }
  for(const side of sides) {
    range(side*62,0,70,28,7,0,false);
    range(side*110,0,26,37,3,0,false,3);
    range(side*108,-39,48,29,5,side*HALF_PI);
    range(side*102,-74,29,29,3,Math.PI,false,2);
    range(side*57,-74,61,24,6,Math.PI);
  }
  range(0,-74,53,29,5,Math.PI,false,2);
  range(0,1,54,38,3,0,true,4);
  block(ctx,0,30,23,56,2,8,white);
  for(let j=-9;j<=9;j++)block(ctx,j*2.85,32,26,.8,4,.8,metal);
  block(ctx,0,36,26,54,.9,1.1,'gold');
  for(const sign of sides) {
    for(const x of [10,24])round(ctx,x*sign,13,22,1.8,17,white,8,2.3);
    addStrut(ctx,[0,.064,.022],[.014*sign,.07,.022],.004,.002,'gold');
    addStrut(ctx,[0,.063,.022],[.019*sign,.059,.022],.002,.003,white);
    for(const j of [44,89])lamps(ctx,j*sign,31);
  }
  addDome(ctx,.0054,1.1,10,5,'gold',0,.062,.022);
  round(ctx,0,60,0,.55,32,'ironDark',5);
  for(let i=0;i<3;i++)block(ctx,7,84+i*2.5,0,14,2.5,.6,['crimson','cobalt','whitewash'][i]);
  // A gold onion cupola marks the Grand Church in the eastern wing.
  round(ctx,106,60,-29,8.6,10,white,12,10);
  for(let i=0;i<8;i++) {
    const a=Math.PI*i/4;
    round(ctx,106+8.9*Math.cos(a),61,-29+8.9*Math.sin(a),.8,9,'gold',5);
  }
  lanternRoof(ctx,106,70,-29,9.5,14,'gold');
  block(ctx,106,83,-29,1.3,8,1.3,'gold');
  block(ctx,106,87,-29,5,1,1,'gold');
  // Alexander Column: granite monolith, bronze reliefs, winged angel.
  const z=95;
  for(let j=0;j<3;j++)block(ctx,0,12+j*1.8,z,27-j*4,1.8,27-j*4,'granite');
  block(ctx,0,17.4,z,15,11,15,metal);
  for(const side of sides) {
    block(ctx,0,19,z+side*7.6,11,7,.7,'museumBrass');
    block(ctx,7.6*side,19,z,.7,7,11,'museumBrass');
  }
  round(ctx,0,28,z,7,3,metal);
  round(ctx,0,31,z,3.6,34,'terracottaDk',16,4.6);
  round(ctx,0,65,z,6.1,3,metal,12,4.3);
  block(ctx,0,68,z,12,2,12,metal);
  round(ctx,0,70,z,1.7,7,metal,6,3);
  addSphere(ctx,.0017,7,5,metal,0,.078,.095);
  for(const side of sides)addStrut(ctx,[0,.074,.094],[side*.005,.08,.093],.002,.0015,metal);
  block(ctx,3,71,z+2,.8,12,.8,metal);
  block(ctx,3,80,z+2,5,.8,.8,metal);
  for(const side of sides)for(const sign of sides)lamps(ctx,side*19,z+sign*19);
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
  // A bevelled limestone point replaces the larger ridge on the turntable.
  // Keep the whole upper town on the same 74 mm datum as the river scene.
  const foot=[[-122,7],[-129,-48],[-117,-83],[-102,-103],[-49,-112],
    [21,-107],[79,-94],[116,-66],[126,-20],[126,43],[105,88],
    [58,109],[20,124],[-24,123],[-77,104],[-107,77]];
  const edge=new Shape(foot.map(([x,z])=>new Vector2(x/1000,-z/1000)));
  for(const [name,mat,y,h,s] of [
    ['Foot','graniteLt',.012,.025,1.044],['Shelf','travertine',.037,.012,1.025],
    ['Bluff','limestone',.049,.021,1.012],['Turf','olive',.07,.004,1]
  ]) {
    const rock=attachMesh(ctx,'kalemegdan'+name,()=>{
      const geo=new ExtrudeGeometry(edge,{depth:h-.002,bevelThickness:.001,bevelSize:.001,bevelSegments:1});
      geo.rotateX(-HALF_PI);
      return geo;
    },mat,0,y+.001,0,0,0,0,s,1,s);
    rock.userData.bridgeBank=true;
  }
  const first=ctx.group.children.length;
  // The upper town is a filled limestone promontory. The outer path
  // and the clock gate rise in two flights from the timber drawbridge.
  const crown=[[-18,8],[-59,24],[-79,-16],[-62,-53],[-39,-63],[42,-63],
    [73,-37],[77,-9],[58,24],[18,8]];
  attachMesh(ctx,'kalemegdanTerrace',()=>{
    const shape=new Shape(crown.map(([x,z])=>new Vector2(x/1000,-z/1000)));
    const geo=new ExtrudeGeometry(shape,{depth:.027,bevelEnabled:false});
    geo.rotateX(-HALF_PI);
    return geo;
  },'olive',0,.012,0);
  function curtain(line,top,d,inner) {
    for(let i=1;i<line.length;i++) {
      const [a,b]=line[i-1], [u,v]=line[i];
      const x=(a+u)/2,z=(b+v)/2,len=Math.hypot(u-a,v-b),yaw=Math.atan2(b-v,u-a);
      const mat=inner?'travertine':'limestone', w=len+3;
      block(ctx,x,12,z,w,top-12,d,mat,yaw);
      block(ctx,x,12,z,w+1,(top-12)*.42,d+3,'travertine',yaw);
      block(ctx,x,top-8,z,w+.6,2,d+.8,'roseStone',yaw);
      block(ctx,x,top-6,z,w+1,1.5,d+1.5,'travertineLt',yaw);
      block(ctx,x,top,z,w+1,2.2,d+1,'limestone',yaw);
      block(ctx,x,top+2.2,z,w,.9,d-3,'olive',yaw);
      const n=Math.max(1,Math.floor(len/14));
      for(let j=0;j<n;j++) {
        const t=(j+.5)/n,cx=a+(u-a)*t,cz=b+(v-b)*t;
        block(ctx,cx,top-4.2,cz,2.2,3.8,d+.6,'archShadow',yaw);
        if(ctx.hi) {
          block(ctx,cx,top-11,cz,3.4,1.6,d+.7,'graniteLt',yaw);
          block(ctx,cx,top-4.6,cz,3.5,.9,d+1,'travertineLt',yaw);
        }
      }
    }
  }
  for(const side of sides) {
    // Western descending wall runs down to the river. The eastern
    // approach folds inwards to meet the church and the Despot's Gate.
    curtain([[side*18,52],[side*54,72]],35,14,false);
    if(side<0) {
      curtain([[-54,72],[-99,23],[-103,-31]],32,14,false);
      curtain([[-103,-31],[-116,-57],[-93,-83],[-54,-84]],23,11,false);
    } else {
      curtain([[54,72],[95,48],[106,16],[98,-43],[54,-84]],35,14,false);
    }
    const bx=side*54;
    round(ctx,bx,12,71,16,27,'travertine',12,20);
    round(ctx,bx,37,71,17.5,2.5,'limestone',12);
    round(ctx,bx,39,71,16,6,'travertine',12);
    round(ctx,bx,45,71,17,1.4,'marbleWarm',12);
    round(ctx,bx,46.4,71,15,.8,'olive',12);
    for(let j=-2;j<=2;j++) {
      const a=j*.64;
      block(ctx,bx+15.7*Math.sin(a),40,71+15.7*Math.cos(a),2,4,1.2,'archShadow',a);
    }
    // The Zindan Gate is distinguished by its twin rounded towers and
    // deep corbelled crowns, with the parapets open toward the bridge.
    for(let j=-4;j<=4;j++) {
      const a=j*.53,cx=bx+15*Math.sin(a),cz=71+15*Math.cos(a);
      block(ctx,cx,46,cz,4.1,4.7,3.5,'travertine',a);
      if(ctx.hi) {
        block(ctx,cx,50.7,cz,4.6,.9,4.2,'limestone',a);
        block(ctx,cx,35,cz,2.6,3.7,5,'travertineLt',a);
      }
    }
    // A narrow stone lintel, quoins and lamps frame both gatehouses.
    for(const [v,h] of [[53,36],[6,59]]) {
      block(ctx,side*16,12,v,5,h-12,20,'travertine',0);
      for(let i=0;i<5;i++)block(ctx,side*16,14+i*4,v+10,5,2.4,2,'travertineLt');
      block(ctx,side*15,21,v+12,2,5,2,'lanternWarm');
    }
    for(let j=0;j<8;j++)block(ctx,side*11.4,15,61+j*7,1.3,6,1.6,'woodDark');
    block(ctx,side*11.4,21,86,1.6,1.3,53,'woodWarm');
    for(let j=0;j<3;j++)addTree(ctx,'broadleaf',side*(.02+.012*j),.039,-.038-.004*j,.49);
  }
  curtain(crown,48,11,true);
  curtain([[-54,-84],[-18,-96],[24,-89],[54,-84]],32,13,false);
  // River-facing northeast bastion. Set the watch house on the curtain,
  // with the low powder store and the arched undercroft below the lawn.
  wing(ctx,14,15,-76,44,15,1,6,'ochrePlaza','terracottaDk',-.142,21);
  for(let i=-2;i<=2;i++) {
    block(ctx,15+7*i,19,-96+1.17*i,4,7,1.1,'archShadow',-.166);
    arch(ctx,15+7*i,18,-96.4+1.17*i,7,9,1.6,'travertineLt',-.166);
  }
  for(const [x,z] of [[-54,-84],[54,-84],[91,-51]]) {
    block(ctx,x,12,z,16,26,16,'travertine');
    block(ctx,x,37,z,18,2.3,18,'limestone');
    block(ctx,x,39,z,16,1.2,16,'olive');
    for(let j=-1;j<=1;j++) {
      block(ctx,x+5*j,28,z-8,1.8,5,1.2,'archShadow');
      block(ctx,x+6*j,40,z-7,3,3,3,'travertineLt');
    }
  }
  // The isolated, octagonal Nebojša Tower overlooks the lower rampart.
  round(ctx,-97,12,-91,12,40,'travertine',8,14);
  for(const y of [22,33,44,51])round(ctx,-97,y,-91,13.6,1.7,'limestone',8);
  for(let j=0;j<8;j++) {
    const a=Math.PI*(j+.5)/4;
    for(const y of [26,38,46])block(ctx,-97+11.9*Math.sin(a),y,-91+11.9*Math.cos(a),
      2.8,4.2,1.7,y===38&&j%3===0?'windowAmber':'archShadow',a);
  }
  addCone(ctx,.0145,.0085,8,'terracottaDk',-.097,.052,-.091);
  round(ctx,-97,60,-91,.65,6,'ironDark',6);
  // The arcaded ochre facade of the museum on the park side.
  wing(ctx,92,12,51,51,18,2,6,'ochrePlaza','terracottaDk',.56,10);
  for(let j=-2;j<=2;j++) {
    const x=98+7*j,z=61-4.4*j;
    block(ctx,x,12,z,6,7,1.9,'woodDark',.56);
    arch(ctx,x,12,z+1,8.4,10,3,'travertineLt',.56);
  }
  // Ivy on the little Ružica church climbs into the eastern rampart.
  wing(ctx,101,13,-39,36,14,1,4,'graniteLt','terracottaDk',1.11,17);
  block(ctx,95,13,-22,13,34,13,'limestone');
  block(ctx,95,45,-22,15,2.3,15,'marbleWarm');
  round(ctx,95,47,-22,6,8,'verdigris',8);
  addDome(ctx,.007,1.13,10,5,'verdigris',.095,.055,-.022);
  block(ctx,95,62,-22,.9,8,1,'gold');
  block(ctx,95,67,-22,5,1,1,'gold');
  for(let j=0;j<11;j++) {
    const x=101+8*Math.cos(j*1.72),z=-37+j*1.32;
    addPoly(ctx,'icosa',.004,'emerald',x/1000,.021+.01*Math.cos(j*2.32),z/1000,1.1,2.6,1.36);
  }
  // Despot's Gate and its square lookout overlooking the upper town.
  wing(ctx,55,32,-47,23,24,2,2,'travertine',null,14);
  block(ctx,55,65,-47,26,3,26,'marbleWarm');
  for(const s of sides)for(let i=-2;i<=2;i++) {
    block(ctx,55+i*5.5,68,-47+s*11,3.4,4,3.5,'travertine');
    if(Math.abs(i)<2)block(ctx,55+s*11,68,-47+i*5.5,3.5,4,3.4,'travertine');
  }
  wing(ctx,46,39,-6,23,17,1,2,'limestone','terracottaDk',HALF_PI,12);
  block(ctx,0,39,-31,20,1,51,'sandLight');
  block(ctx,-26,39,-37,63,1,10,'sandLight');
  arch(ctx,0,12,53,39,26,17,'limestone');
  block(ctx,0,38,53,40,3,20,'travertineLt');
  block(ctx,0,41,53,38,2,16,'olive');
  for(const s of sides) {
    for(let j=0;j<4;j++)block(ctx,13.8*s,13+j*3.1,62.1,3,2.8,2.2,'travertineLt');
    addStrut(ctx,[s*.012,.035,.062],[s*.0114,.021,.091],.0009,.0009,'ironDark');
  }
  for(let i=-5;i<=5;i++) {
    const a=i*.275;
    const stone=block(ctx,13.6*Math.sin(a),23+12.4*Math.cos(a),62,3.3,3.2,2.2,
      i%2?'travertineLt':'marbleWarm');
    stone.rotation.z=-a;
  }
  block(ctx,0,37,62,5,3,2,'museumBrass');
  arch(ctx,0,12,6,37,42,19,'travertine');
  block(ctx,0,54,6,38,9,21,'limestone');
  block(ctx,0,62,6,40,2,22,'travertineLt');
  block(ctx,0,12,80,23,2.8,68,'woodDark');
  for(let i=0;i<17;i++)block(ctx,0,14.8,48+i*4,23,.7,3.65,'woodWarm');
  for(let i=0;i<19;i++)block(ctx,0,12,45-i*3.4,22,3+i*1.34,3.6,'limestone');
  // The white Sahat Kula and its narrow, two-stage clock roof.
  const tower=ctx.group.children.length;
  round(ctx,0,64,6,14,39,'whitewash',8,17);
  round(ctx,0,100,6,16,4,'travertineLt',8);
  for(const h of [67,76,97])round(ctx,0,h,6,17-h*.008,1.6,'travertineLt',8);
  dial(ctx,0,86,20,8);
  for(const s of sides) {
    addCyl(ctx,.0077,.0077,.002,16,'slateRoof',s*.014,.086,.006,0,0,-s*HALF_PI);
    addTorus(ctx,.0077,.001,5,18,'gold',s*.016,.086,.006,0,HALF_PI);
    block(ctx,16.8*s,86,6,.8,5,.8,'gold');
    block(ctx,16.8*s,86,8,.8,.9,4,'gold');
  }
  lanternRoof(ctx,0,104,6,16,21,'slateRoof');
  round(ctx,0,123,6,6,2,'ironDark',8);
  for(let j=0;j<6;j++) {
    const a=j*Math.PI/3;
    round(ctx,4*Math.cos(a),124,6+4*Math.sin(a),.74,9,'ironDark',5);
  }
  round(ctx,0,126,6,2.2,5,'museumBrass',8);
  addCone(ctx,.007,.012,8,'slateRoof',0,.133,.006);
  round(ctx,0,144,6,.65,5,'gold',6);
  const clockEnd=ctx.group.children.length;
  // The Serbian tricolour hangs from the upper-town overlook.
  round(ctx,-42,39,4,.8,50,'steel',6);
  for(let j=0;j<3;j++) {
    block(ctx,-47,79+3.3*j,4,10,3.3,.65,['whitewash','slateBlue','crimson'][j],.16);
    block(ctx,-56,78+3.3*j,4.1,9,3.3,.65,['whitewash','slateBlue','crimson'][j],-.17);
  }
  // Pobednik looks west over the two rivers, falcon on his left hand.
  const victor=ctx.group.children.length;
  const x=-51,z=-33;
  for(let i=0;i<3;i++)block(ctx,x,39+i*3,z,22-4*i,3,22-4*i,'graniteLt');
  round(ctx,x,48,z,7.3,4,'marbleWarm',16);
  round(ctx,x,52,z,4.1,63,'limestone',16,5.6);
  round(ctx,x,115,z,6,3,'marbleWarm',16,4.4);
  block(ctx,x,118,z,13,3,13,'graniteLt');
  const limb=(a,b,r)=>addStrut(ctx,[x+a[0],a[1],z+a[2]].map(n=>n/1000),
    [x+b[0],b[1],z+b[2]].map(n=>n/1000),r/1000,r/1000,'verdigris');
  for(const s of sides) {
    limb([s*2,121,s*2],[s*1.6,133,s*1.4],2.8);
    addPoly(ctx,'icosa',.0024,'verdigris',(x+s*2-1)/1000,.122,(z+s*2)/1000,1.4,.56,.8);
  }
  round(ctx,x,132,z,3.9,12,'verdigris',9,2.9);
  addSphere(ctx,.0032,8,6,'verdigris',x/1000,.146,z/1000);
  limb([-2,142,2],[-9,139,3],2.6);limb([-9,139,3],[-13,140,3],2.4);
  limb([2,142,-2],[3,132,-4],2.4);
  addPoly(ctx,'icosa',.0025,'verdigris',-.064,.143,-.03,.98,1.25,.72);
  addSphere(ctx,.0016,6,4,'verdigris',-.065,.146,-.03);
  limb([-12,142,3],[-9,139,3],1.55);
  const victorEnd=ctx.group.children.length;
  lamps(ctx,-17,92);
  lamps(ctx,17,92);
  // Smaller landmark silhouettes leave the curtain walls and the actual
  // ground profile dominant. Transform complete assemblies, including all
  // tilted and rotated trim, so the copper fins and paving stay in contact.
  for(let i=first;i<ctx.group.children.length;i++) {
    const part=ctx.group.children[i];
    if(i>=tower && i<clockEnd) {
      part.position.x*=.64;
      part.position.y=.064+.64*(part.position.y-.064);
      part.position.z=.006+.64*(part.position.z-.006);
      part.scale.multiplyScalar(.64);
    }
    if(i>=victor && i<victorEnd) {
      part.position.x=-.052+.78*(part.position.x+.051);
      part.position.y=.039+.78*(part.position.y-.039);
      part.position.z=-.043+.78*(part.position.z+.033);
      part.scale.multiplyScalar(.78);
    }
    part.updateMatrix();
    // Apply this in world axes, including to horizontal cylinders.
    for(const k of [1,5,9])part.matrix.elements[k]*=.86;
    part.matrix.elements[13]=.074+.86*(part.matrix.elements[13]-.012);
    part.matrixAutoUpdate=false;
  }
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
  winter_palace:winterPalace, warsaw_castle:warsaw, belgrade_fort:belgrade, bern_old_town:bern,
  stockholm_palace:stockholm, krumlov_castle:krumlov, lalbagh_fort:lalbagh
};

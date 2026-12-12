import { ExtrudeGeometry, Shape } from 'three';
import { HALF_PI, addArchedWall, addBox, addCyl, addDome, addGableRoof, addPoly, addPyramid,
  addSphere, addStrut, addTree, attachMesh } from './primitives.js';
import { portal, sides } from './architecture-details.js';

// Architectural plans use thousandths of a model unit. Every shoreline
// has its own footprint, shared by the masonry and its coping or turf.
function foundation(ctx, mat = 'turquoise') {
  addCyl(ctx, 0.145, 0.15, 0.013, ctx.hi ? 36 : 20, mat);
}

function terrace(ctx, plan, y, height, mat) {
  return attachMesh(ctx, 'bastion_' + plan.flat().join('_'), () => {
    const shape = new Shape();
    for (const [i, [x,z]] of plan.entries()) {
      if (i) shape.lineTo(x/1000, -z/1000);
      else shape.moveTo(x/1000, -z/1000);
    }
    shape.closePath();
    return new ExtrudeGeometry(shape, { depth:1, bevelEnabled:false }).rotateX(-HALF_PI);
  }, mat, 0, y/1000, 0, 0, 0, 0, 1, height/1000, 1);
}

function block(ctx, x, y, z, w, h, d, mat, yaw = 0) {
  return addBox(ctx, w/1000, h/1000, d/1000, mat, x/1000, y/1000, z/1000, 0, yaw);
}

function course(ctx, points, y, h, d, mat) {
  for (let i=1; i<points.length; i++) {
    const [x,z] = points[i-1], [u,v] = points[i];
    block(ctx, (x+u)/2, y, (z+v)/2, Math.hypot(x-u,z-v)+d*0.5, h, d, mat, Math.atan2(z-v,u-x));
  }
}

function gallery(ctx, x, y, z, w, d, floors, count, stone, roof) {
  block(ctx,x,y,z,w,22*floors,d,stone);
  for (let j=0;j<floors;j++) {
    const sill = y+22*j;
    for (let i=0;i<count;i++) {
      const u=x+w*((i+0.5)/count-0.5);
      block(ctx,u,sill+5,z,Math.min(7,w/count*0.48),12,d+1,(i+j)%4?'operaGlass':'windowAmber');
      if (ctx.hi) block(ctx,u,sill+17,z,9,1.8,d+2,'travertineLt');
    }
    block(ctx,x,sill+21,z,w+3,2.2,d+3,'limestone');
  }
  if (roof) addGableRoof(ctx,(w+5)/1000,(d+6)/1000,0.012,roof,x/1000,(y+23*floors)/1000,z/1000);
}

function fincastle(ctx) {
  foundation(ctx, 'olive');
  // The ascent follows a narrow ravine cut into Bennett's Hill. Keep all
  // 66 limestone treads on the turntable, paired in the distance model.
  const hill = [[-111,-13],[-91,-78],[-36,-115],[62,-104],[108,-55],[109,-13]];
  terrace(ctx,hill,12,65,'limestone');
  terrace(ctx,hill,77,3,'olive');
  const n=ctx.hi?66:33;
  for (let i=0; i<n; i++) {
    const z=114-(i+0.5)*127/n;
    block(ctx,0,13,z,39,67*(i+1)/n,127/n+0.15,i%2?'travertineLt':'limestone');
  }
  for (const s of sides) {
    for(let i=0;i<7;i++) {
      const width=80-5*i, x=s*(19+width/2), z=-2+i*17;
      const h=67-3*i+4*Math.sin(2*i+s);
      block(ctx,x,12,z,width,h,18,'travertine');
      block(ctx,x,12+h,z,width,3,18,'olive');
      for (let j=0;j<3;j++) block(ctx,s*(19+Math.sin(i+j)),17+j*13,z,3,4,17,'limestone');
      if (i%2===0) addTree(ctx,i===2?'palm':'tropical',x/1000,(15+h)/1000,z/1000,0.63);
    }
    addTree(ctx,'palm',s*0.048,0.013,0.108,0.73);
  }
  const prow = [[-88,-40],[-45,-78],[28,-83],[58,-67],[62,-43],[42,-26],[-38,-25]];
  terrace(ctx,prow,80,38,'limestone');
  terrace(ctx,prow,118,3,'travertineLt');
  course(ctx,[...prow,prow[0]],121,8,5,'limestone');
  portal(ctx,-0.006,0.08,-0.025,0.025,0.03,'travertine');
  for (let i=0;i<5;i++) block(ctx,-28+i*16,111,-26-i*0.2,6,5,4,'archShadow');
  addCyl(ctx,0.018,0.021,0.027,12,'whitewash',0.022,0.121,-0.053);
  addCyl(ctx,0.022,0.022,0.003,12,'limestone',0.022,0.148,-0.053);
  addCyl(ctx,0.013,0.013,0.012,10,'windowAmber',0.022,0.151,-0.053);
  addDome(ctx,0.016,0.57,12,5,'slateRoof',0.022,0.163,-0.053);
}

function suomenlinna(ctx) {
  foundation(ctx);
  // Six low granite islands, with the turf-covered curtains of Kustaanmiekka
  // facing the channel. Leave open water between the two principal islands.
  const star = [[-104,31],[-65,11],[-69,-18],[-43,-50],[3,-24],[51,-36],[66,-11],
    [48,11],[75,53],[33,51],[17,85],[-21,65],[-59,81],[-62,48]];
  terrace(ctx,star,11,27,'granite');
  terrace(ctx,star,38,4,'olive');
  course(ctx,[...star,star[0]],41,6,7,'graniteLt');
  const shore = [[-54,-73],[-13,-112],[45,-105],[69,-73],[49,-57],[-6,-50]];
  terrace(ctx,shore,11,14,'granite');
  terrace(ctx,shore,25,3,'olive');
  for (const [x,z,r] of [[-103,-32,31],[101,-23,25],[89,81,16],[-22,111,17]]) {
    addCyl(ctx,r*0.00083,r/1000,0.014,7,'granite',x/1000,0.012,z/1000);
    addCyl(ctx,r*0.00075,r*0.00084,0.003,7,'olive',x/1000,0.026,z/1000);
    if (r>20) addTree(ctx,'pine',x/1000,0.029,z/1000,0.67);
  }
  gallery(ctx,6,28,-78,80,23,1,6,'roseStone','slateRoof');
  gallery(ctx,-31,42,12,56,23,1,5,'brick','terracottaDk');
  addStrut(ctx,[-0.026,0.028,-0.065],[-0.031,0.043,-0.026],0.014,0.004,'woodWarm');
  // Church tower doubling as a harbour light.
  block(ctx,21,42,0,38,34,44,'whitewash');
  block(ctx,21,76,0,26,36,26,'limestone');
  block(ctx,21,95,0,8,12,28,'archShadow');
  block(ctx,21,112,0,31,4,31,'slateRoof');
  addCyl(ctx,0.009,0.01,0.011,8,'windowAmber',0.021,0.116,0);
  addDome(ctx,0.012,0.83,10,6,'verdigris',0.021,0.127,0);
  block(ctx,-2,13,68,34,28,16,'granite');
  portal(ctx,-0.002,0.014,0.076,0.028,0.029,'travertineLt');
  block(ctx,-2,13,83,35,2,19,'graniteLt');
}

function kuntaKinteh(ctx) {
  foundation(ctx);
  const bank = [[-117,-19],[-87,-51],[-28,-75],[36,-68],[96,-42],[115,13],
    [73,57],[3,62],[-19,76],[-103,41]];
  terrace(ctx,bank,11,8,'sandLight');
  terrace(ctx,bank,19,3,'steppeGrass');
  // Eroded masonry survives in fragments around the open court.
  for(const [x,z,w,d,h] of [[-48,-22,13,61,36],[-13,-47,68,12,23],
    [52,-21,12,51,28],[-42,17,23,10,16],[32,21,36,10,9],[6,-3,11,30,15]]) {
    block(ctx,x,22,z,w,h,d,'cocoaHillLt');
    const n = Math.ceil(Math.max(w,d)/10);
    for(let j=0;j<n;j++) {
      const a=(j+0.5)/n-0.5;
      block(ctx,x+(w>d?w*a:0),22+h,z+(d>w?d*a:0),w>d?w/n:10,
        4+3*Math.sin(j+x),d>w?d/n:10,'adobe');
    }
  }
  portal(ctx,-0.027,0.022,-0.039,0.031,0.029,'sandstone');
  for(let i=0;i<15;i++) {
    const a=i*2.4, r=0.055+0.011*Math.sin(i*1.7);
    addPoly(ctx,'dodeca',0.006,i%2?'adobe':'cocoaHillLt',r*Math.cos(a),0.024,0.7*r*Math.sin(a),1.3,0.67,0.9,a);
  }
  // Spreading baobabs frame the ruins and the wooden landing.
  for (const [x,z,h] of [[-0.079,-0.009,0.075],[0.075,-0.018,0.058]]) {
    addCyl(ctx,0.009,0.016,h,8,'woodWarm',x,0.022,z);
    for(let i=0;i<6;i++) {
      const dx=0.021*Math.cos(i*2.4), dz=0.019*Math.sin(i*2.4);
      const top=0.036+h+0.009*Math.sin(i);
      addStrut(ctx,[x,0.015+h,z],[x+dx,top,z+dz],0.006,0.006,'woodWarm');
      addPoly(ctx,'dodeca',0.018,i%2?'olive':'forestDark',x+dx,top,z+dz,1.2,0.58,1);
    }
  }
  block(ctx,17,22,96,17,4,83,'woodWarm');
  for (const s of sides) for (let j=0;j<4;j++) block(ctx,17+s*8,13,74+j*20,3,17,3,'woodDark');
}

function capeCoast(ctx) {
  foundation(ctx);
  const white='whitewash', cap='marbleWarm', sill='travertineLt';
  const rock=[[-128,-18],[-96,-80],[66,-92],[123,-43],[138,4],[121,47],
    [79,82],[55,68],[-53,68],[-102,80],[-133,36]];
  terrace(ctx,rock,10,15,'basalt');
  terrace(ctx,rock,25,5,'granite');
  // Angled headland, open courtyard and stepped seaward terrace. The
  // limewash stops short of the dark intertidal rock at the waterline.
  const apron=[[-122,-21],[-87,-73],[66,-78],[115,-36],[128,12],[112,47],
    [81,76],[55,58],[-55,58],[-99,72],[-125,34]];
  terrace(ctx,apron,27,27,white);
  terrace(ctx,apron,54,3,sill);
  const edge=[[-122,-21],[-125,34],[-99,72],[-55,58],[55,58],[81,76],[112,47],[128,12],[115,-36]];
  course(ctx,edge,56,7,5,white);
  course(ctx,edge,62,2,6,cap);
  // Regular pairs of projecting white parapets and the narrow openings
  // between them follow the full broken line of the Atlantic facade.
  for(let j=1;j<edge.length;j++) {
    const [x,z]=edge[j-1],[u,v]=edge[j],yaw=Math.atan2(z-v,u-x);
    const L=Math.hypot(x-u,z-v),n=Math.round(L/13);
    for(let k=0;k<n;k++) {
      const X=x+(u-x)*(k+.5)/n,Z=z+(v-z)*(k+.5)/n;
      block(ctx,X,64,Z,L/n-4.4,6,5,white,yaw);
      if(ctx.hi) block(ctx,X,70,Z,L/n-3.8,1,5.8,cap,yaw);
      if((k+j)%2 && (Math.abs(X)>40 || j!==4)) {
        block(ctx,X,39,Z,3.2,7,2,'operaGlass',yaw);
        block(ctx,X,46,Z,5,1.5,3,cap,yaw);
      }
    }
  }
  // A deeply recessed sea gate and the dark rock-cut landing below it.
  block(ctx,-24,25,63,29,5,28,'granite');
  block(ctx,-24,30,59,16,20,2,'archShadow');
  addArchedWall(ctx,.027,.025,.009,.012,.018,white,-.024,.030,.063);
  block(ctx,-24,55,63,30,2,12,cap);
  for(let i=0;i<9;i++) block(ctx,-24,12,79+4*i,23,17-i*1.8,4.2,'graniteLt');
  // Cape Coast's lower white galleries face a paved court. A higher
  // red-roofed keep recalls Elmina on the western end of the headland.
  gallery(ctx,21,57,-48,130,34,2,13,white);
  block(ctx,21,101,-48,132,4,36,cap);
  block(ctx,21,105,-48,128,2,32,'graniteLt');
  course(ctx,[[-44,-31],[86,-31],[86,-65],[-44,-65],[-44,-31]],105,4,3,white);
  for(let i=0;i<10;i++){
    const x=-37.5+13*i;
    addArchedWall(ctx,.013,.022,.004,.009,.018,white,x*.001,.057,-.020);
    block(ctx,x,79,-25,13,2,16,cap);
    if(ctx.hi) {
      block(ctx,x,81,-18,13,1,1,'ironDark');
      block(ctx,x,86,-18,13,1,1,'ironDark');
      for(const t of [-5,0,5]) block(ctx,x+t,81,-18,.8,6,.8,'ironDark');
    }
  }
  gallery(ctx,-67,57,-43,44,44,3,4,white,'terracottaDk');
  block(ctx,-91,57,-16,25,51,45,white);
  addPyramid(ctx,.015,.011,'terracotta',-.091,.108,-.016);
  block(ctx,-91,71,6,6,12,2,'operaGlass');
  block(ctx,-91,90,6,6,12,2,'operaGlass');
  // The thick returns wrap the court and finish in projecting bastions.
  for(const s of sides) {
    const x=s*84;
    block(ctx,x,56,4,22,22,55,white);
    block(ctx,x,78,4,25,3,57,cap);
    block(ctx,x+s*10,81,4,4,5,57,white);
    for(let i=0;i<5;i++) block(ctx,x,59,-15+10*i,23,13,5,'operaGlass');
    for(let i=0;i<9;i++) block(ctx,x-s*18,57,27-i*4,13,2.6*(i+1),4.2,'limestone');
    addCyl(ctx,.018,.021,.036,12,white,x*.001,.043,.041);
    addCyl(ctx,.019,.019,.003,12,cap,x*.001,.079,.041);
    for(let k=0;k<9;k++) {
      const a=k*Math.PI*2/9;
      block(ctx,x+16*Math.sin(a),82,41+16*Math.cos(a),7,5,4,white,a);
    }
  }
  block(ctx,20,57,9,68,1,43,'limestone');
  // Small flag above the central roofline.
  addCyl(ctx,.0007,.001,.032,6,'ironDark',.019,.107,-.048);
  for(const [i,colour] of ['emerald','gold','crimson'].entries()) block(ctx,28,131+4*i,-48,18,4,1,colour);
  block(ctx,28,135,-48,3,3,1.2,'pitchTar');
  for(let i=0;i<26;i++) {
    const x=-119+9.5*i,z=74+6*Math.cos(4*i)-.002*x*x;
    if(Math.abs(x+24)<17) continue;
    addPoly(ctx,'dodeca',.010,'basalt',x*.001,.016,z*.001,1.1,.73+.21*Math.sin(i),.84,1.2*i);
  }
}

function valletta(ctx) {
  foundation(ctx);
  const wall = [[113,1],[98,54],[61,46],[34,91],[-12,63],[-51,69],[-91,38],[-113,-17]];
  const plan = [...wall,[-66,-86],[6,-111],[73,-79]];
  terrace(ctx,plan,11,48,'travertine');
  terrace(ctx,plan,59,4,'travertineLt');
  course(ctx,wall,63,7,6,'limestone');
  for(const [x,z] of [[98,54],[34,91],[-91,38]]) {
    addCyl(ctx,0.009,0.007,0.021,6,'travertineLt',x/1000,0.065,z/1000);
    block(ctx,x,75,z,4,7,18,'archShadow');
    addDome(ctx,0.01,0.55,8,5,'limestone',x/1000,0.086,z/1000);
  }
  for (const [i,[x,z,h]] of [[-69,5,2],[-39,21,2],[-9,19,1],[21,28,2],[51,16,1],[81,0,2]].entries()) {
    gallery(ctx,x,63,z,28,31,h,2,i%2?'travertine':'sandLight');
    const shade = ['emerald','vermilion','slateBlue'][i%3];
    block(ctx,x,68+(h-1)*22,z+18,16,13,7,shade);
    for(const s of sides) block(ctx,x+4*s,72+(h-1)*22,z+22,5,7,1,'windowAmber');
  }
  // Twin belfries of St John's, and the ribbed dome on the city skyline.
  gallery(ctx,-42,63,-42,62,45,2,4,'travertineLt');
  for(const x of [-64,-20]) {
    block(ctx,x,92,-27,21,48,23,'travertine');
    portal(ctx,x/1000,0.117,-0.016,0.016,0.021,'limestone');
    block(ctx,x,140,-27,24,3,26,'limestone');
    addDome(ctx,0.01,0.79,8,5,'sandLight',x/1000,0.143,-0.027);
  }
  gallery(ctx,31,63,-39,67,58,2,5,'travertine');
  addCyl(ctx,0.031,0.032,0.029,16,'travertineLt',0.031,0.107,-0.039);
  addDome(ctx,0.034,1.36,ctx.hi?24:12,8,'travertine',0.031,0.136,-0.039);
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6;
    block(ctx,31+31*Math.sin(a),111,-39+31*Math.cos(a),7,18,2,'operaGlass',a);
    if (ctx.hi) {
      const point=t=>[0.031+0.034*Math.cos(t)*Math.sin(a),0.136+0.047*Math.sin(t),-0.039+0.034*Math.cos(t)*Math.cos(a)];
      for(let j=0;j<5;j++) addStrut(ctx,point(j*Math.PI/10),point((j+1)*Math.PI/10),0.0016,0.0018,'limestone');
    }
  }
  addCyl(ctx,0.005,0.007,0.012,8,'limestone',0.031,0.181,-0.039);
}

function galle(ctx) {
  foundation(ctx);
  const edge = [[-112,-11],[-81,53],[-44,50],[8,70],[68,70],[98,39],[78,11],[98,-47]];
  const headland = [...edge,[49,-86],[-47,-93]];
  // In the explorer the peninsula continues inland into the old town.
  // Only the ocean-facing scarp and its weathered stones remain visible.
  terrace(ctx,headland,12,26,'olive').userData.earthwork=true;
  course(ctx,edge,12,26,9,'basalt');
  course(ctx,edge,32,5,10,'granite');
  course(ctx,edge,37,6,7,'graniteLt');
  for (let j=1;j<edge.length;j++) {
    const [x,z]=edge[j-1], [u,v]=edge[j];
    const span=Math.hypot(x-u,z-v);
    const count=Math.ceil(span/11);
    for(let i=0;i<count;i++) {
      const t=(i+0.5)/count, r=0.007+0.003*Math.sin(i*5+j);
      const a=(x+(u-x)*t-8*(v-z)/span)/1000;
      const b=(z+(v-z)*t+8*(u-x)/span)/1000;
      addPoly(ctx,'dodeca',r,i%3?'granite':'basalt',a,0.014,b,1.28,0.83,1,j-i);
      if (ctx.hi) addPoly(ctx,'icosa',r*0.47,'graniteLt',a,0.014+r*0.89,b,1.03,0.75,1,i);
    }
  }
  // Coral gatehouse and a covered passage into the old quarter.
  block(ctx,-91,37,-10,23,29,24,'limestone');
  block(ctx,-91,66,-10,27,4,26,'whitewash');
  portal(ctx,-0.091,0.038,0.003,0.022,0.027,'whitewash');
  block(ctx,4,38,-31,19,1.2,91,'travertineLt');
  block(ctx,25,38,12,64,1.2,12,'travertineLt');
  gallery(ctx,-37,38,-35,95,46,2,7,'whitewash','terracotta');
  gallery(ctx,44,38,-48,51,34,1,4,'sandLight','terracottaDk');
  for(let i=0;i<6;i++) portal(ctx,-0.074+i*0.015,0.038,-0.008,0.015,0.025,'whitewash');
  // Point Utrecht lighthouse with twin galleries and a glazed lantern.
  const x=0.047,z=0.026;
  addCyl(ctx,0.022,0.026,0.014,12,'limestone',x,0.038,z);
  addCyl(ctx,0.013,0.021,0.107,16,'whitewash',x,0.052,z);
  portal(ctx,x,0.039,0.05,0.015,0.024,'limestone');
  for (let i=0;i<4;i++) {
    const zFace=46-i*1.7;
    block(ctx,47,61+i*23,zFace,5,9,3,'archShadow');
    block(ctx,47,60+i*23,zFace,8,1.6,4,'limestone');
  }
  if (ctx.hi) {
    for (let i=0;i<16;i++) {
      const a=i*Math.PI/8;
      addCyl(ctx,0.0005,0.0005,0.009,4,'ironDark',x+0.018*Math.sin(a),0.164,z+0.018*Math.cos(a));
    }
    addCyl(ctx,0.0183,0.0183,0.001,16,'ironDark',x,0.173,z,0,0,0,true);
  }
  for(const y of [0.15,0.16]) addCyl(ctx,0.019,0.016,0.004,16,'limestone',x,y,z);
  addCyl(ctx,0.012,0.012,0.016,12,'windowAmber',x,0.164,z);
  for(let j=0;j<10;j++) {
    const a=j*Math.PI/5;
    addCyl(ctx,0.0008,0.0008,0.016,5,'ironDark',x+0.012*Math.cos(a),0.164,z+0.012*Math.sin(a));
  }
  addDome(ctx,0.014,0.68,12,6,'ironDark',x,0.18,z);
  for(const [u,v] of [[-72,24],[-42,17],[-9,36],[65,-4]]) addTree(ctx,'palm',u/1000,0.038,v/1000,0.87);
  for(const [u,v] of [[-0.058,0.083],[-0.014,0.104]]) {
    addCyl(ctx,0.0013,0.002,0.039,5,'woodDark',u,0.013,v);
    addBox(ctx,0.017,0.002,0.003,'woodWarm',u,0.037,v);
    addSphere(ctx,0.0038,7,5,'vermilion',u+0.005,0.043,v,0.87,1.42,0.83);
    addSphere(ctx,0.003,7,5,'woodWarm',u+0.005,0.05,v);
    addCyl(ctx,0.002,0.005,0.002,8,'sandLight',u+0.005,0.052,v);
    addStrut(ctx,[u+0.005,0.044,v],[u+0.024,0.053,v+0.012],0.0008,0.0008,'woodDark');
    addStrut(ctx,[u+0.024,0.053,v+0.012],[u+0.026,0.013,v+0.015],0.0003,0.0003,'ironDark');
    addStrut(ctx,[u+0.005,0.041,v],[u+0.01,0.03,v+0.005],0.003,0.003,'woodWarm');
    addStrut(ctx,[u+0.005,0.041,v],[u+0.003,0.032,v+0.006],0.003,0.003,'woodWarm');
  }
}

function anping(ctx) {
  foundation(ctx,'olive');
  const wall = [[-107,18],[-69,68],[-29,49],[42,49],[74,67],[111,11],[82,-15],[80,-66],
    [15,-91],[-74,-64]];
  terrace(ctx,wall,12,37,'brick');
  terrace(ctx,wall,49,4,'olive');
  course(ctx,[...wall,wall[0]],53,5,6,'terracottaDk');
  // Anping's narrow white observation tower above the Dutch brickwork.
  block(ctx,-27,53,-13,30,93,31,'whitewash');
  for(let i=0;i<4;i++) {
    block(ctx,-27,64+20*i,-13,6,11,33,'operaGlass');
    block(ctx,-27,64+20*i,-13,32,11,6,'operaGlass');
  }
  block(ctx,-27,146,-13,46,5,45,'limestone');
  block(ctx,-27,151,-13,38,21,37,'glassSky');
  for(let i=-2;i<=2;i++) for(const s of sides) {
    block(ctx,-27+i*9,151,-13+s*19,2,21,2,'whitewash');
    if (Math.abs(i)<2) block(ctx,-27+s*19,151,-13+i*9,2,21,2,'whitewash');
  }
  addPyramid(ctx,0.027,0.022,'terracotta',-0.027,0.172,-0.013);
  gallery(ctx,41,53,-22,61,46,1,5,'brick','terracottaDk');
  for(const s of sides) {
    addStrut(ctx,[0.041,0.088,0.003],[0.041+s*0.037,0.095,0.003],0.003,0.003,'terracotta');
    addTree(ctx,'tropical',s*0.075,0.053,0.018,0.78);
  }
  portal(ctx,0,0.014,0.05,0.036,0.032,'travertine');
  // Banyan roots growing down the surviving outer wall.
  for(let i=0;i<3;i++) {
    const x=-0.058+0.009*i,z=0.064-0.004*i;
    addStrut(ctx,[x,0.057,z],[x+0.004,0.015,z+0.007],0.003,0.003,'woodWarm');
  }
  addTree(ctx,'tropical',-0.055,0.053,0.042,1.14);
  for(let i=0;i<7;i++) block(ctx,0,13,57+6*i,36,7-i,6,'travertineLt');
}

export const maritimeBastions = {
  BS: fincastle, FI: suomenlinna, GM: kuntaKinteh, GH: capeCoast,
  MT: valletta, LK: galle, TW: anping
};

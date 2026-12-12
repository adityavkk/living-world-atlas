import { BufferGeometry, Float32BufferAttribute, Shape, ShapeGeometry } from 'three';
import { addArchedWall, addCone, addCyl, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';

export const rules = [
  ['providence_island','colonial_plaza','Providence Island and Mesurado landing','LR',/providence island/],
  ['baucau_town','colonial_plaza','Baucau market and Lospalos ancestral houses','TL',/baucau old town/],
  ['doha_museum','adobe_citadel','Doha Museum of Islamic Art and Souq Waqif','QA',/museum of islamic art/],
  ['victoria_clock','colonial_plaza','Victoria Clocktower and Sir Selwyn Clarke Market','SC',/victoria clocktower/],
  ['dili_statue','colonial_plaza','Dili Cristo Rei and Tais Market','TL',/dili waterfront/],
  ['segou_town','adobe_citadel','Ségou waterfront and pottery guilds','ML',/segou niger/]
].map(([modelId,archetype,label,country,pattern]) =>
  ({modelId,archetype,label,match:(name,iso)=>country===iso && pattern.test(name)}));

const {PI,cos,sin}=Math;
const pale='marbleWarm', shadow='archShadow', timber='woodDark';
const dyes=['vermilion','cobalt','gold','emerald','crimson','violetBloom'];

// Plan coordinates are in thousandths, in east, south, elevation order.
// The explorer replaces the turntable's water with one continuous sea.
function coast(ctx,material,z) {
  addCyl(ctx,.146,.15,.012,ctx.hi?48:28,material);
  if (z===0) addCyl(ctx,.145,.145,.002,48,'oceanDeep',0,.011,0).userData.quayWater=true;
  else if (z) {
    const mesh=attachMesh(ctx,'shore-cut'+z,()=>{
      const s=new Shape(), end=Math.asin(z/145);
      s.absarc(0,0,.145,PI+end,2*PI-end,false);
      s.closePath();
      return new ShapeGeometry(s,24).rotateX(-PI/2);
    },'oceanDeep',0,.013,0);
    mesh.userData.quayWater=true;
  }
  return waterside(ctx);
}

function boat(ctx,p,x,z,r,dhow=false) {
  const start=ctx.group.children.length;
  if(dhow) {
    // Sweep the gunwales up toward both ends. The lower edge of the sail
    // clears the canvas shelter over the stern.
    p.oval(x,z,14,r*.91,7,5,timber);
    for(const s of [-1,1]) {
      let last;
      for(let i=-5;i<=5;i++) {
        const t=i/5, point=[x+t*r,z+s*6.4*(1-t*t),16+6*t**4];
        if(last) {
          p.truss(last,point,4.3,2,'woodWarm');
          p.truss([last[0],last[1],last[2]+2], [point[0],point[1],point[2]+2],.87,1,pale);
        }
        last=point;
      }
      for(const u of [-16,-3])p.round(x+u,z+4*s,16,.6,10,timber);
      p.truss([x-24*s,z,18],[x+2,z,57],.43,.43,'ironBronze');
    }
    p.slab(x-10,z,26,18,11,1.3,pale);
    p.slab(x+10,z,17,8,8,4,'woodWarm');
    p.round(x+2,z,17,.85,42,timber);
    p.truss([x-19,z,32],[x+14,z,59],1.25,1.25,timber);
    for(const s of [-1,1])attachMesh(ctx,'mia-lateen-'+s,()=>{
      const sail=new Shape();
      sail.moveTo(-.018,.032);
      sail.lineTo(.013,.057);
      sail.quadraticCurveTo(.012,.042,.023,.029);
      sail.quadraticCurveTo(.008,.027,-.018,.032);
      const g=new ShapeGeometry(sail,7);
      if(s<0) {
        const order=g.index.array;
        for(let k=0;k<order.length;k+=3)[order[k],order[k+1]]=[order[k+1],order[k]];
        g.computeVertexNormals();
      }
      return g;
    },pale,x/1000,0,(z+1)/1000);
  } else {
    p.canoe(x,z,r);
    for(let j=-1;j<=1;j++) p.oval(x+j*7,z,21,3.7,4,4,j?'terracotta':'sandstone');
  }
  for(const m of ctx.group.children.slice(start)) m.userData.quayBoat=true;
}

function doha(ctx) {
  const p=coast(ctx,'travertine',0);
  const stone='travertineLt';
  p.slab(0,-9,-2,215,147,19,'travertine');
  p.slab(0,-107,-1,47,90,18,stone);
  p.slab(0,-9,17,209,140,2,pale);
  // The atrium is cut back between the cantilevering stone galleries.
  p.slab(-12,-14,19,123,95,46,stone);
  p.slab(-12,-14,65,93,81,27,pale);
  addCyl(ctx,.033,.053,.017,4,stone,-.012,.092,-.014,0,PI/4);
  p.slab(-12,-14,109,45,45,28,pale);
  addCyl(ctx,.017,.031,.008,4,stone,-.012,.137,-.014,0,PI/4);
  for (const s of [-1,1]) {
    p.slab(-12+s*43,36,19,35,17,47,pale);
    p.slab(-12+s*35,29,66,23,9,26,stone);
    for (let j=0;j<4;j++) {
      const a=j*PI/2;
      p.slab(-12+sin(a)*22.6+cos(a)*s*5,-14+cos(a)*22.6-sin(a)*s*5,114,6,1,15,'operaGlass',a);
    }
  }
  p.slab(-12,34,19,51,2,46,'slateRoof');
  p.slab(-12,27,65,49,2,23,'slateBlue');
  for(let i=-2;i<=2;i++) {
    p.slab(-12+10*i,35.5,19,1,1,46,'ironBronze');
    p.slab(-12+10*i,28.5,65,1,1,23,'ironBronze');
    if(ctx.hi) {
      p.slab(-12,35.8,41+i*8,51,1,.7,'windowAmber');
      p.slab(-12,28.5,76+i*4,48,1,.65,'titanium');
    }
  }
  // Stepped terraces and a reflecting channel run beside the glass lobby.
  for(let i=0;i<3;i++)p.slab(-12,39+i*3,18,49-i*4,3.4,4-i,'limestone');
  p.slab(-12,51,19,43,6,1.1,'turquoise');
  for(const s of [-1,1]) {
    p.slab(-12+s*22,51,19,1.4,8,1.7,'travertineLt');
    for(const y of [33,46,59])p.slab(-12+s*43,44.55,y,35,.45,.56,'travertine');
    for(let j=-1;j<=1;j++) {
      p.slab(-12+43*s+j*10,49,19,8,4,1.9,stone);
      if(ctx.hi)p.slab(-12+43*s+j*10,49,20.9,8.6,4.4,.65,pale);
    }
  }
  for(let i=0;i<4;i++) addArchedWall(ctx,.011,.026,.005,.007,.019,stone,.061+i*.011,.019,.044);
  p.slab(77.5,34,44,45,25,2,pale);
  p.slab(79,7,19,38,62,17,'limestone');
  p.slab(79,5,36,39,65,2,stone);
  // The landward elevation is entered from the palm-lined causeway.
  // A projecting canopy spans a tall glazed recess in the limestone.
  p.slab(0,-62,19,31,2,35,'slateRoof');
  p.slab(0,-68,40,38,15,2,pale);
  p.slab(0,-65,18,39,16,1.5,stone);
  p.slab(0,-56,68,22,4,19,'operaGlass');
  p.slab(0,-58,85,24,4,2,pale);
  for(let i=-2;i<=2;i++) {
    p.slab(i*6,-63.6,19,1,1,35,'ironBronze');
    p.slab(i*4,-58.5,68,1.3,1,18,'ironBronze');
    if(ctx.hi) p.slab(0,-63.8,38+i*6,31,1,.75,i?'ironBronze':'windowAmber');
  }
  for(const s of [-1,1]) {
    p.slab(s*17,-65,19,4,9,38,pale);
    p.slab(s*16,-73,19,2,2,22,'limestone');
    p.slab(s*5,-64.2,19,8,1,14,'operaGlass');
    p.slab(s*5,-64.9,33,8,.7,1.1,'windowAmber');
    p.slab(s*10,-56,69,2,6,18,pale);
    // Narrow ribbon windows are shaded by deep projecting stone reveals.
    const x=-12+s*61.5;
    p.slab(x,-14,62,2,95,3,pale);
    p.slab(x,-14,26,3,88,4,'operaGlass');
    p.slab(x+s,-14,30,5,90,1.6,pale);
    p.slab(-12+s*47,-14,67,1,63,3,'slateRoof');
    p.slab(-12+s*47,-14,70,2.6,65,1.5,stone);
    p.slab(-12+s*43,44.7,21,31,1.1,3,'ironBronze');
    p.slab(-12+s*43,45,24,32,1.8,1.6,pale);
    for(let j=0;j<5;j++) {
      const z=-46+j*16;
      p.slab(x+s*1.8,z,26,1.4,2,4,stone);
      if(ctx.hi) {
        p.slab(x+s*.6,z,39,1.3,2.6,13,'operaGlass');
        p.slab(x+s*1.9,z-1.6,38,2,1.9,15,pale);
        p.slab(x+s*1.9,z,52,2,5,1,pale);
      }
    }
    const u=s<0?-46:33;
    p.slab(u,-62,25,s<0?48:27,1.4,4,'operaGlass');
    p.slab(u,-63,29,s<0?50:29,2.4,1.3,pale);
    for(let i=0;i<4;i++)p.slab(u+(i-1.5)*(s<0?11:6),-62.5,25,1.6,1,4,stone);
    for(let j=0;j<4;j++) {
      const a=j*PI/2;
      p.slab(-12+sin(a)*22.8+cos(a)*s*5,-14+cos(a)*22.8-sin(a)*s*5,129,9,2.5,1.2,stone,a);
    }
  }
  // The education wing receives daylight through a roof lantern.
  for(let j=0;j<6;j++) {
    p.slab(98.4,-19+9*j,23,1.5,4.6,9,'operaGlass');
    p.slab(99.3,-21+9*j,22,2,1.4,11,stone);
  }
  p.slab(79,-24.5,23,30,1.5,8,'slateRoof');
  p.slab(79,4,38,29,45,1,'travertine');
  p.slab(79,4,39,25,41,1,'slateBlue');
  for(let i=-2;i<=2;i++)p.slab(79,4+i*8,40,26,1,1,'titanium');
  for(const s of [-1,1])p.slab(79+s*13,4,39,1,43,1.5,pale);
  for(let i=-5;i<=5;i++) {
    p.round(i*19,57,18,1.15,3.6,'ironBronze');
    if(ctx.hi)p.round(i*19,57,21,1.3,1.2,'lanternWarm');
  }
  for(const z of [-81,65])p.slab(0,z,8,212,1.6,2,'ironBronze');
  for(const s of [-1,1]) for(let j=0;j<3;j++) p.tree(17*s,-90-j*21,17,'palm',.39);
  p.tree(-93,34,19,'palm',.57);
  boat(ctx,p,42,99,33,true);
}

function victoria(ctx) {
  const p=coast(ctx,'travertine');
  const metal='titanium', trim='ironDark';
  p.slab(0,18,12,46,224,1,'granite');
  p.slab(0,18,12,266,34,.8,'granite');
  p.round(0,18,13,36,3,pale);
  p.round(0,18,16,32,2,'emeraldLt');
  for(const [w,y,h,mat] of [[43,18,4,trim],[37,22,5,metal],[31,27,21,'steel'],[35,48,4,metal],
    [23,52,56,metal],[30,108,5,trim],[34,113,33,metal],[40,146,4,'steel']]) p.slab(0,18,y,w,w,h,mat);
  for(let j=0;j<4;j++) {
    const a=j*PI/2, face=(u,v,y,w,d,h,m)=>p.slab(u*cos(a)+v*sin(a),18+v*cos(a)-u*sin(a),y,w,d,h,m,a);
    for(const s of [-1,1]) face(s*10,11,52,2,3,56,'steel');
    face(0,11.6,57,12,1,45,trim);
    if(ctx.hi) for(let k=-1;k<=1;k++) face(k*3,12.4,58,1,1,43,metal);
    for (const [depth,r,m] of [[17,15,trim],[18.4,12.7,'windowAmber']])
      addCyl(ctx,r/1000,r/1000,.002,24,m,sin(a)*depth/1000,.1295,.018+cos(a)*depth/1000,PI/2,0,-a);
    const hand=(u,y)=>p.truss([21*sin(a),18+21*cos(a),129.5],[u*cos(a)+21*sin(a),18+21*cos(a)-u*sin(a),y],1.5,1.5,trim);
    hand(-6,134); hand(7,137);
    if(ctx.hi) for(let i=0;i<12;i++) face(10.8*sin(i*PI/6),20.6,129+10.8*cos(i*PI/6),1,.7,1.6,trim);
    const x=16*(sin(a)+cos(a)), z=18+16*(cos(a)-sin(a));
    p.round(x,z,144,1.7,17,metal);
    p.oval(x,z,161,2,2,2,'gold');
  }
  addCyl(ctx,.010,.027,.017,4,metal,0,.15,.018,0,PI/4);
  p.round(0,18,167,7,9,trim);
  p.oval(0,18,176,8,8,6,metal);
  addCone(ctx,.004,.016,8,metal,0,.18,.018);
  // Airy corrugated market hall with open bays and fruit counters.
  for(const x of [-63,6,75]) {
    const z=x?-62:-86;
    p.slab(x,z,12,59,46,4,'sandLight');
    p.roof(x,z,49,65,53,16,'terracottaDk');
    p.roof(x,z,64,59,14,5,'vermilion');
    for(const s of [-1,1]) for(let j=-2;j<=2;j++) p.slab(x+j*14,z+s*20,16,2,2,34,'emerald');
    for(let i=-1;i<=1;i++) {
      p.slab(x+i*17,z+14,16,16,10,8,'woodWarm');
      for(let j=-1;j<=1;j++) p.oval(x+i*17+j*4,z+14,25,3,4,3,dyes[2+i]);
    }
    p.slab(x,z+20,44,59,2,5,'whitewash');
    p.slab(x,z,40,50,3,2,'windowAmber');
  }
  for(const [x,z] of [[-111,-13],[117,-16],[-82,63],[75,75],[-51,-104]]) p.tree(x,z,12,'palm',.65);
}

function dili(ctx) {
  const p=coast(ctx,'olive',45);
  p.bank(44,-20,84,84,75,'olive');
  p.bank(73,-36,54,64,53,'emerald');
  for(let i=0;i<10;i++) {
    const a=i*.25;
    p.rock(43+79*cos(a),-21+81*sin(a),14,11,10,9+4*cos(i),'granite');
  }
  // Stairs descend the headland from the pedestal to the waterfront.
  for(let i=0;i<16;i++) {
    const a=(i+1)*.083;
    p.slab(44,-20+83*sin(a),63*cos(a),15,10,23,'limestone');
  }
  const copper='ironBronze', dark='woodDark';
  p.round(44,-20,77,24,10,'limestone',29);
  p.round(44,-20,87,17,10,'granite',22);
  p.oval(44,-20,110,18,18,18,'verdigris');
  for(const [x,y,w,h] of [[38,113,6,7],[41,104,3,5],[50,114,7,4],[52,109,3,6]])
    p.oval(x,-4,y,w,2,h,copper);
  // Sculpt the tunic and sleeves from closed fabric sections. The long
  // folds release below the waist, while the bell sleeves hang vertically
  // beneath the raised elbows. The forearms and palms clear both cuffs.
  attachMesh(ctx,'cristo-rei-robe-'+ctx.hi,()=>{
    const vertices=[],indices=[],n=ctx.hi?48:24;
    function loft(rows,point,flip=false) {
      const base=vertices.length/3;
      const face=(a,b,c)=>flip?indices.push(a,c,b):indices.push(a,b,c);
      for(const [i,row] of rows.entries()){
        for(let j=0;j<n;j++){
          const [x,z,y]=point(row,2*PI*j/n);
          vertices.push((44+x)/1000,y/1000,(z-20)/1000);
          if(!i)continue;
          const a=base+n*(i-1)+j,b=base+n*(i-1)+(j+1)%n;
          face(a,b,b+n);face(a,b+n,a+n);
        }
      }
      for(const end of [0,rows.length-1]){
        const start=base+n*end,center=vertices.length/3;
        for(let k=0;k<3;k++){
          let v=0;
          for(let j=0;j<n;j++)v+=vertices[3*(start+j)+k];
          vertices.push(v/n);
        }
        for(let j=0;j<n;j++){
          const a=start+j,b=start+(j+1)%n;
          if(end)face(center,a,b);else face(center,b,a);
        }
      }
    }
    loft([[126,12,8,0],[128,12.5,8.3,0],[138,10.4,7,.65],[150,9,5.8,.9],
      [161,8,5.2,.4],[165,7.6,5.4,0],[173,9.8,6.4,0],[182,12,6.2,0],
      [185,12,5.8,0],[188,8,4.4,0],[189,3.9,3.8,0]],([h,w,d,z],a)=>{
      const fold=(h<165?.096:.042)*sin(8*a+.033*h+sin(a));
      return [(1+fold)*w*sin(a),z+(1+fold)*d*cos(a),h];
    });
    for(const s of [-1,1]){
      loft([[6,180,5.4,7],[11,179,6.1,9],[16,178,5.4,9.8],[21,179.7,5,9.2],
        [25,180.5,5,10.4],[29,180.8,5.9,11.8],[30,181,5.95,12]],([u,h,d,r],a)=>
        [s*(u+.9*sin(a)),u*.09+d*cos(a)*(1+.08*cos(6*a)),h+r*sin(a)],s>0);
    }
    const geo=new BufferGeometry();
    geo.setAttribute('position',new Float32BufferAttribute(vertices,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  },copper);
  p.round(44,-20,186,3.1,8,copper);
  p.oval(44,-21,197,5.5,5,7.3,dark);
  p.oval(44,-18,196,4.45,4.25,5.7,copper);
  p.oval(44,-15.1,192.6,3.25,1.7,3.25,dark);
  p.oval(44,-13.7,195.9,.76,.94,1.65,copper);
  for(const s of [-1,1]){
    p.oval(44+s*4.2,-20,194,1.7,3.2,5.7,dark);
    p.truss([44,-13.6,179],[44+s*6,-16.6,188],1.4,1.6,'woodWarm');
    p.oval(44+s*33,-17,190,6,2.35,2.55,copper).rotation.z=s*.34;
    p.oval(44+s*39,-16,193,3.2,1.36,2.2,copper).rotation.z=s*.69;
    p.oval(44+s*37.5,-15.7,194.5,.86,.8,1.75,copper);
    if(ctx.hi) {
      p.truss([44+s*.75,-13.9,197.2],[44+s*3,-14.5,197.5],.48,.47,dark);
      for(let k=0;k<4;k++) {
        const x=44+s*(39+k*.85);
        p.oval(x,-16,195.3-k*.69,.55,.74,1.92-.18*k,copper).rotation.z=-s*(.61+k*.086);
      }
    }
  }
  // Rows of handwoven tais on the shaded market racks.
  for (const [x,z] of [[-84,9],[-70,-50]]) {
    for(const s of [-1,1]) for(const t of [-1,1]) p.round(x+32*s,z+t*16,12,1.5,32,timber);
    p.roof(x,z,44,77,46,14,'terracotta');
    for(let j=0;j<6;j++) {
      const X=x+(j-2.5)*10;
      p.slab(X,z+13,18,9,1,26,dyes[j]);
      for(let k=0;k<(ctx.hi?4:2);k++) p.slab(X,z+14,21+k*5,9,1,1,k%2?'gold':pale);
    }
  }
  for (const [x,z] of [[-40,31],[-119,-24],[10,-91],[90,-77]]) p.tree(x,z,12,'palm',.58);
  boat(ctx,p,-46,86,31);
}

function segou(ctx) {
  const p=coast(ctx,'sandLight',73);
  p.slab(0,66,2,225,13,12,'adobe');
  for(const [x,z,w,h] of [[-54,-36,93,49],[43,-48,85,57],[0,-7,54,85]]) {
    p.slab(x,z,12,w,54,h,'adobe');
    p.slab(x,z,12+h,w+3,57,3,'roseStone');
    p.slab(x,z,15+h,w-3,51,2,'sandstone');
    for(let i=-2;i<=2;i++) {
      const X=x+i*w*.22;
      addCyl(ctx,.004,.009,(h+13)/1000,4,'adobe',X/1000,.012,(z+28)/1000,0,PI/4);
      p.oval(X,z+28,h+25,2.8,2.8,3,pale);
      if(i<2) {
        p.slab(X+w*.11,z+27,20,6,2,12,timber);
        p.slab(X+w*.11,z+28,h+1,5,1,6,'windowAmber');
      }
      for(let j=0;j<(ctx.hi?3:1);j++) p.slab(X,z+33,h-6-j*11,2.5,11,2.5,timber);
    }
    if(x) for(let j=-2;j<=2;j++) addArchedWall(ctx,w/5000,.03,.005,w/7600,.024,'sandstone',(x+j*w/5)/1000,.012,(z+41)/1000);
    if(x) p.slab(x,z+35,41,w+1,18,3,'woodWarm');
  }
  p.slab(0,24,12,11,9,32,timber);
  for(const [x,z] of [[-101,41],[-63,39],[72,31]]) {
    for(const s of [-1,1]) p.round(x+s*15,z-6,12,1.6,24,timber);
    p.slab(x,z-6,34,33,2,2,timber);
    p.slab(x,z-5,17,24,1,17,'woodWarm');
    if(ctx.hi) for(let j=-2;j<3;j++) p.slab(x+4*j,z-4,19,1,1,13,pale);
    for(let i=-1;i<=1;i++) {
      const X=x+i*12, r=i?5:7;
      p.oval(X,z+6,12+r,r,r,r+1,'terracotta');
      p.round(X,z+6,12+1.7*r,.7*r,3,'roseStone',r*.48);
      p.round(X,z+6,15+1.7*r,.5*r,.5,shadow);
    }
  }
  p.tree(-108,-60,12,'broadleaf',.6);
  p.tree(105,-29,12,'broadleaf',.81);
  boat(ctx,p,-57,101,31);
  boat(ctx,p,33,118,37);
}

function providence(ctx) {
  const p=coast(ctx,'olive',0);
  // A grassy point in the Mesurado. The continuous river terrain replaces
  // these concentric sand and grass caps in the full explorer.
  for(const [w,d,h,mat] of [[132,79,14,'sandLight'],[124,73,16,'olive']]) {
    const cap=addCyl(ctx,.121,.132,h*.001,36,mat);
    cap.scale.set(w/132,1,d/132);
    cap.userData.bridgeBank=true;
  }
  // Buttress roots, a spreading cotton tree and a shaded palaver hut.
  const X=-57,Z=-12;
  p.round(X,Z,14,7,67,'woodWarm',13);
  for(let i=0;i<8;i++) {
    const a=i*PI/4, x=X+28*cos(a), z=Z+24*sin(a), y=85+10*cos(3*a);
    p.truss([X,Z,37],[x,z,14],6,5,timber);
    p.truss([X,Z,55],[x,z,y],7,7,'woodWarm');
    p.rock(x,z,y,24,21,18,i%2?'emerald':'forestDark');
    if(ctx.hi) p.rock(x-5,z,y+9,16,17,12,'emeraldLt');
  }
  p.rock(X,Z,105,30,30,20,'emerald');
  p.round(24,-19,14,35,5,'sandLight');
  for(let i=0;i<10;i++) {
    const a=i*PI/5,x=24+27*cos(a),z=-19+27*sin(a);
    p.round(x,z,18,1.7,31,timber);
    p.round(x,z,42,2.1,4,'lanternWarm');
    if(sin(a)<.5) p.slab(x,z,20,16,4,6,'woodWarm',PI/2-a);
  }
  p.round(24,-19,48,35,3,timber);
  for(let j=0;j<4;j++) p.round(24,-19,51+j*7,28-9*j,8,'savannaGrass',39-9*j);
  p.round(24,-19,76,1.5,7,timber);
  // The iron peace tree at the landing, with upturned forked boughs.
  p.round(43,39,13,16,7,'granite');
  p.round(43,39,20,2,28,'ironDark',4);
  for(let i=0;i<7;i++) {
    const a=i*2.4, end=[43+10*cos(a),39+10*sin(a),43+i*2];
    p.truss([43,39,30+i*2],end,2,2,'ironDark');
    for(const s of [-1,1]) p.truss(end,[43+16*cos(a)+s*3,39+16*sin(a),end[2]+7],1.5,1.5,'ironBronze');
  }
  // Liberian flag and timber landing.
  p.round(-17,32,14,1.2,58,'ironDark');
  for(let k=0;k<11;k++) p.slab(-4,32,58+k*1.2,25,1,1.2,k%2?'whitewash':'crimson');
  p.slab(-13,32,64,7,1.4,7,'slateBlue');
  p.oval(-13,32,67,1.4,1,1.4,'whitewash');
  for(let k=0;k<14;k++) p.slab(-17,40+5.5*k,16,25,5.2,3,'woodWarm');
  for(let k=0;k<5;k++) for(const s of [-1,1]) p.round(-17+s*10,42+k*17,-3,1.6,26,timber);
  for(const [x,z] of [[89,20],[76,-30],[-96,-9]]) p.tree(x,z,14,'palm',.78);
  boat(ctx,p,21,103,23);
  boat(ctx,p,-65,89,27);
}

function baucau(ctx) {
  const p=coast(ctx,'olive');
  // Spring-fed limestone terraces run below the old municipal market.
  for(let k=0;k<3;k++) {
    const x=-18+10*k,z=98-31*k,y=17+6*k,w=96-10*k;
    p.slab(x,z,12,w,31,y-12,'limestone');
    p.slab(x,z,y,w-8,26,1,k?'turquoise':'saltMirror');
    for(const s of [-1,1]) p.slab(x+s*(w/2-2),z,y,4,31,3,pale);
    if(k) {
      p.slab(x,z+15,y-6,26,6,6,'turquoise');
      p.oval(x,z+18,y-5,14,2,1,'waterFoam');
    }
  }
  p.slab(-13,-36,12,182,103,20,'travertine');
  p.slab(-44,-54,32,106,43,41,'pastelCoral');
  p.roof(-44,-54,73,112,53,15,'terracottaDk');
  for(let i=-3;i<=3;i++) {
    const x=-44+15*i;
    addArchedWall(ctx,.015,.027,.006,.011,.021,pale,x*.001,.032,-.020);
    p.slab(x,-32,33,9,2,19,'operaGlass');
    p.slab(x,-32,61,7,2,9,'windowAmber');
    p.slab(x,-19,55,14,4,3,'pastelCoral');
  }
  p.slab(-44,-25,58,109,20,3,pale);
  p.roof(-44,-24,61,111,21,5,'terracotta');
  p.slab(-44,-26,61,25,12,22,'pastelCoral');
  p.roof(-44,-26,83,15,29,10,pale,PI/2);
  p.oval(-44,-19,74,6,1,6,pale);
  p.truss([-44,-17,74],[-41,-17,76],.8,.8,timber);
  p.truss([-44,-17,74],[-44,-17,78],.8,.8,timber);
  for(let i=0;i<6;i++) p.slab(-60,18+4*i,12,39,4,20-3*i,'limestone');
  // Raised Fataluku houses: four posts, a ladder, woven walls, deep
  // thatched eaves and paired horns silhouetted against the sky.
  function uma(x,z,y,s) {
    for(const u of [-1,1]) for(const v of [-1,1]) {
      p.round(x+u*15*s,z+v*15*s,y,2*s,35*s,timber,3*s);
      p.round(x+u*15*s,z+v*15*s,y+26*s,5*s,2*s,'woodWarm');
    }
    p.slab(x,z,y+33*s,43*s,43*s,4*s,timber);
    p.slab(x,z,y+37*s,38*s,38*s,23*s,'woodWarm');
    p.slab(x,z+19*s,y+37*s,10*s,2*s,17*s,shadow);
    for(const u of [-1,1]) {
      p.truss([x+u*5*s,z+30*s,y],[x+u*5*s,z+20*s,y+37*s],1.4,1.4,timber);
      for(let i=0;i<3;i++) p.slab(x+u*12*s,z+19.5*s,y+(40+i*6)*s,9*s,1*s,2*s,i===1?'gold':'roseStone');
    }
    for(let i=1;i<=7;i++) p.slab(x,z+(30-1.25*i)*s,y+4.5*i*s,10*s,2*s,1.2,timber);
    for(let j=0;j<7;j++) {
      const r=45-j*6;
      addCyl(ctx,(r-7)*s*.001,r*s*.001,13*s*.001,4,j%2?'woodDark':'operaGlass',x*.001,(y+(59+12*j)*s)*.001,z*.001,0,PI/4);
    }
    for(const u of [-1,1]) {
      p.truss([x,z,y+141*s],[x+9*u*s,z,y+147*s],3,3,timber);
      p.truss([x+9*u*s,z,y+147*s],[x+13*u*s,z,y+156*s],2,2,'travertineLt');
    }
  }
  uma(36,-43,32,1);
  uma(85,32,12,.8);
  p.tree(-108,39,12,'palm',.78);
  p.tree(87,-66,12,'palm',.71);
}

export const builders={providence_island:providence,baucau_town:baucau,doha_museum:doha,
  victoria_clock:victoria,dili_statue:dili,segou_town:segou};

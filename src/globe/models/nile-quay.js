import {BufferGeometry, Float32BufferAttribute, Shape, ShapeGeometry} from 'three';
import {addArchedWall,addCyl,addCone,attachMesh} from './primitives.js';
import {waterside} from './waterside-parts.js';

const {sin,cos,PI,abs}=Math;
const white='whitewash',ivory='marbleWarm',wood='woodDark',iron='ironDark',glass='operaGlass';
const sides=[-1,1],colours=['vermilion','ochrePlaza','verdigris','pastelBlue','crimson','pastelCoral'];
export const rules=[
  ['juba_nile','lake_wetland','Juba river landing and Mount Kujur','SS','juba white nile'],
  ['bata_paseo','colonial_plaza','Bata seafront and Torre de la Libertad','GQ','bata atlantic'],
  ['mindelo_bay','colonial_plaza','Mindelo waterfront and Torre de Belém','CV','mindelo bay']
].map(([modelId,archetype,label,country,name])=>({modelId,archetype,label,match:(n,iso)=>iso===country&&n.includes(name)}));
export const builders={juba_nile:juba,bata_paseo:bata,mindelo_bay:mindelo};

function quay(ctx,material,z) {
  addCyl(ctx,.147,.15,.012,ctx.hi?48:24,material);
  attachMesh(ctx,'port-cap-'+z,()=>{
    const shape=new Shape(),end=Math.asin(z/146);
    shape.absarc(0,0,.146,PI+end,2*PI-end,false);
    shape.closePath();
    return new ShapeGeometry(shape,28).rotateX(-PI/2);
  },'oceanDeep',0,.013,0).userData.quayWater=true;
  const p=waterside(ctx);
  const vessel=make=>{
    const start=ctx.group.children.length;
    make();
    for(const m of ctx.group.children.slice(start))m.userData.quayBoat=true;
  };
  function sailor(x,z,y,paint) {
    p.round(x,z,y,1.5,5,wood);
    p.round(x,z,y+5,2.2,5,paint);
    p.oval(x,z,y+11.8,1.75,1.7,2,wood);
    p.round(x,z,y+13,2.4,1,'sandLight');
  }
  return {...p,sailor,vessel};
}

function juba(ctx) {
  const p=quay(ctx,'savannaGrass',35);
  // The miniature outcrop is replaced by the entire granite ridgeline in
  // the explorer. Ribs descend from offset summits into a wooded apron.
  const ridge=ctx.group.children.length;
  attachMesh(ctx,'kujur-ridge-'+ctx.hi,()=>{
    const xyz=[],n=ctx.hi?46:23;
    let last;
    for(let i=0;i<=n;i++) {
      const u=i*2/n-1,crest=(.35+.64*Math.exp(-((u+.19)**2)/.2)+.28*Math.exp(-((u-.47)**2)/.04))*(1-u*u)**.5;
      const row=[];
      for(let k=-6;k<=6;k++) {
        const v=k/6, rib=abs(sin(12*u+v*1.4));
        row.push([u*.097,.011+crest*.093*(1-.14*rib+.039*cos(43*u+2*v))*(1-v*v)**.83,
          -.078+.031*v+.006*sin(4*u)+.006*rib]);
      }
      if(last)for(let j=1;j<row.length;j++)xyz.push(...last[j-1],...last[j],...row[j],...last[j-1],...row[j],...row[j-1]);
      last=row;
    }
    const geo=new BufferGeometry();
    geo.setAttribute('position',new Float32BufferAttribute(xyz,3));
    geo.computeVertexNormals();return geo;
  },'volcanicAsh');
  for(let i=-5;i<=5;i++)p.tree(i*17,-48+6*cos(i),12,'tropical',.45+.08*sin(i*3));
  for(const m of ctx.group.children.slice(ridge))m.userData.quayWater=true;
  // Konyo-Konyo traders under shallow tin roofs. The two open shops carry
  // different wares and keep views through to the trees in the back lane.
  for(const [i,x] of [-100,-60,-14,31,83].entries()){
    const z=-15+7*sin(i*3),w=i===4?44:36,h=22+(i%3)*4;
    if(i%2===0) {
      p.slab(x,z,11,w,27,h,'sandLight');
      p.slab(x,z+14,12,8,1,16,wood);
      for(const s of sides)p.slab(x+s*11,z+14,20,7,1,8,'windowAmber');
    } else {
      for(const s of sides)for(const t of sides)p.slab(x+s*16,z+t*10,12,2,2,h,wood);
      p.slab(x,z+9,12,32,9,7,wood);
      for(let k=-2;k<=2;k++){
        if(i===1)p.oval(x+6*k,z+10,20,3,4,3,colours[k+2]);
        else p.slab(x+6*k,z-6,19,5,1,16,colours[k+2]);
      }
    }
    const roof=i%2?'slateBlue':'terracottaDk';
    p.roof(x,z,11+h,w+4,34,8,roof);
    p.slab(x,z+17,27,w-3,11,1.5,colours[i]);
    for(const s of sides)p.slab(x+s*14,z+21,11,1,1,17,wood);
  }
  for(const x of [-123,-41,56,118])p.tree(x,9,12,'tropical',.76);
  p.slab(0,32,-2,226,8,16,'woodWarm');
  p.slab(-45,58,13,21,61,4,'woodWarm');
  for(const x of [-55,-35])for(const z of [42,61,83])p.slab(x,z,-2,3,3,23,wood);
  for(let i=0;i<17;i++)p.slab(-45,28+i*3.5,17,22,3,1,'travertine');
  for(let i=0;i<6;i++){
    p.slab(16+i*12,22,12,11,10,7,i%2?'woodWarm':'ochrePlaza');
    p.slab(16+i*12,22,19,12,11,1,wood);
  }
  p.sailor(-44,66,18,white);p.sailor(-20,26,12,'crimson');
  p.vessel(()=>{
    for(const [x,z] of [[-49,106],[74,76]]) {
      p.canoe(x,z,30,x>0?'verdigris':'vermilion');
      p.sailor(x-9,z,20,'ochrePlaza');
      p.truss([x-9,z,27],[x+7,z+11,11],1.1,1.1,wood);
    }
    p.oval(9,73,15,36,13,8,iron);
    p.slab(9,73,20,65,23,4,white);
    p.slab(0,73,24,38,21,13,white);
    for(let j=-3;j<=3;j++)p.slab(5*j,73,28,3,22,6,glass);
    p.slab(0,73,37,41,25,2,'pastelBlue');
    p.truss([6,73,39],[6,73,56],1,1,wood);
    for(const t of sides)p.slab(29,73+t*10,24,20,1,4,ivory);
  });
}

function mindelo(ctx) {
  const p=quay(ctx,'travertine',38);
  p.slab(0,34,-2,257,11,17,'granite');
  p.slab(0,36,15,258,8,1.7,ivory);
  p.slab(-62,43,-2,58,57,20,'limestone');
  // Torre de Belém replica. Projecting round corner turrets, balustrade,
  // recessed galleries and a crenellated parapet on the sea front.
  const x=-62,z=39;
  p.slab(x,z,18,42,39,72,'limestone');
  for(const y of [20,46,68,90])p.slab(x,z,y,47,43,3,ivory);
  for(let j=0;j<4;j++){
    const a=j*PI/2;
    const face=(u,v,y,w,d,h,m)=>p.slab(x+u*cos(a)+v*sin(a),z+v*cos(a)-u*sin(a),y,w,d,h,m,a);
    for(let i=-1;i<=1;i++){
      for(const level of [27,51,73]) {
        face(11*i,21.1,level,8,2,12,glass);
        if(ctx.hi)face(11*i,22.5,level,1,1,12,ivory);
      }
    }
    for(let i=-2;i<=2;i++)face(i*8,20,92,4.5,4,6,'limestone');
    face(0,23,47,36,8,2,ivory);
    face(0,26,54,36,1,1,ivory);
    for(let i=-4;i<=4;i++)face(i*4.4,26,49,1,1,5,ivory);
  }
  for(const s of sides)for(const t of sides) {
    const u=x+20*s,v=z+19*t;
    p.round(u,v,61,6,8,ivory,3);
    p.round(u,v,69,5,25,'limestone');
    p.round(u,v,94,6,2,ivory);
    addCone(ctx,.006,.012,10,'terracottaDk',u/1000,.096,v/1000);
    p.oval(u,v,108,1,1,1,'gold');
  }
  for(const u of [-74,-62,-50])addArchedWall(ctx,.012,.022,.004,.008,.018,ivory,u/1000,.025,.063);
  for(const [j,X] of [-90,-43,4,51,96].entries()){
    const Z=j<2?-46:-19+4*cos(j),H=36+(j%3)*10;
    p.slab(X,Z,12,43,37,H,['pastelBlue','roseStone','ochrePlaza','pastelCoral','verdigris'][j]);
    p.slab(X,Z,12+H,45,39,3,ivory);
    if(j%2)p.roof(X,Z,15+H,47,40,8,'terracottaDk');
    for(const s of sides) {
      for(let n=-1;n<2;n++){
        p.slab(X+12*n,Z+19*s,15,7,1.5,14,glass);
        p.slab(X+12*n,Z+19*s,H-7,9,2,16,ivory);
        p.slab(X+12*n,Z+20*s,H-6,7,1.5,14,n?'windowAmber':glass);
        if(ctx.hi)for(const t of sides)p.slab(X+n*12+t*4,Z+21*s,H-6,1.5,1,14,'verdigris');
      }
      p.slab(X+s*20,Z+18,12,2,4,H,ivory);
    }
    p.slab(X,Z+22,H-9,38,8,2,ivory);
    p.slab(X,Z+26,H-3,38,1,1,iron);
    for(let i=-3;i<=3;i++)p.slab(X+i*6,Z+26,H-9,1,1,6,iron);
  }
  // A pair of morna musicians by the cafe with a guitar and a double bass.
  for(const s of sides) {
    const u=43+s*12;
    p.sailor(u,18,12,s<0?'crimson':'slateBlue');
    p.oval(u,21,18,3,1.7,s>0?5:3,'woodWarm');
    p.truss([u,21,19],[u+(s>0?2:8),21,s>0?31:23],1.3,1,wood);
  }
  for(const u of [-113,-19,94])p.tree(u,12,12,'palm',.83);
  p.vessel(()=>{
    for(const [X,Z,m] of [[20,91,'slateBlue'],[71,66,'vermilion']]){
      p.canoe(X,Z,31,m);
      p.slab(X-6,Z,20,15,9,7,white);
      p.slab(X-6,Z,27,17,10,2,wood);
      p.round(X+5,Z,18,.9,39,wood);
      p.truss([X-22,Z,19],[X+5,Z,55],.6,.6,ivory);
      p.truss([X+22,Z,19],[X+5,Z,55],.6,.6,ivory);
    }
  });
}

function bata(ctx) {
  const p=quay(ctx,'sandLight',52);
  p.slab(0,48,-2,255,11,17,'granite');
  p.slab(0,47,15,256,11,2,ivory);
  // Torre de la Libertad. Four curved ribs span the promenade and gather
  // under the circular restaurant, with a lift shaft visible between them.
  const x=0,z=-17;
  p.round(x,z,12,66,2.5,'travertine');
  p.round(x,z,14,62,1.5,ivory);
  p.round(x,z,15,4.8,107,glass,6);
  for(const y of [16,44,93,100,109])p.round(x,z,y,y===44?12:9,3,white);
  for(const s of sides)for(const t of sides) {
    const n=ctx.hi?16:9;
    const rib=(u,r=0)=>{
      const f=5+39*(1-u)**2+r;
      return [s*f,z+t*f,15+88*u];
    };
    for(let i=0;i<n;i++){
      const u=i/n,v=(i+1)/n;
      p.truss(rib(u),rib(v),8-4*u,9-3*u,white);
      if(ctx.hi)p.truss(rib(u,3.1-1.15*u),rib(v,3.1-1.15*v),1,1,'beaconCyan');
    }
    p.slab(s*44,z+t*44,15,12,12,5,'granite');
  }
  p.round(x,z,111,18,7,ivory,8);
  p.round(x,z,118,17,9,glass,18);
  for(let i=0;i<18;i++) {
    const a=i*PI/9;
    p.slab(17.6*cos(a),z+17.6*sin(a),118,1,1,9,i%3?white:'windowAmber');
  }
  p.round(x,z,127,12,5,white,18);
  p.round(x,z,132,4,8,glass,8);
  p.round(x,z,140,.7,36,white,3);
  p.oval(x,z,176,1.4,1.4,1.6,'beaconCyan');
  for(const s of sides){
    for(const [u,v,k] of [[117,8,.9],[65,35,.68],[78,-72,1],[94,-54,.8],[114,-32,.72]])p.tree(u*s,v,12,'palm',k);
    p.slab(87*s,-9,11,33,29,4,ivory);
    for(const i of sides)for(const j of sides)p.round(87*s+14*i,-9+j*12,15,.9,19,wood);
    p.roof(87*s,-9,34,38,34,9,s<0?'terracottaDk':'verdigris');
    p.slab(87*s,3,15,30,9,7,wood);
    // Carved masks on wooden stands face the paseo.
    for(let j=-1;j<=1;j++){
      const u=87*s+j*9;
      p.round(u,3,22,1,3,wood);
      p.oval(u,3,28,3.2,1.7,4.8,wood);
      p.oval(u,4,28,2.7,1.3,4.2,j?'woodWarm':ivory);
      if(ctx.hi){
        for(const t of sides)p.oval(u+1.3*t,5.1,29,.67,.45,.41,iron);
        p.oval(u,5.4,27.9,.5,.46,1.43,wood);
      }
    }
    p.sailor(94*s,12,12,s<0?'ochrePlaza':'vermilion');
    for(const u of [32,100]) {
      p.round(u*s,46,17,.8,23,iron);
      p.oval(u*s,46,40,2.5,2.5,2.5,'windowAmber');
      p.sailor((u-9)*s,41,15,s<0?'vermilion':'slateBlue');
    }
  }
  p.vessel(()=>{
    p.canoe(-61,86,27,'verdigris');
    p.canoe(46,105,33,'slateBlue');
    p.sailor(39,105,21,white);
    p.truss([39,105,28],[51,119,13],1,1,wood);
  });
}

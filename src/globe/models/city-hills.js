import {addCyl, addDome, addCone, addArchedWall} from './primitives.js';
import {waterside} from './waterside-parts.js';
import {terrainStrips} from './nature-relief.js';

const {sin,cos,PI,hypot,atan2}=Math;
export const rules=[
  {modelId:'erbil_tell',archetype:'adobe_citadel',label:'Erbil Citadel and South Gate',match:(n,c)=>c==='IQ' && n.includes('erbil citadel')},
  {modelId:'narikala',archetype:'fortress_castle',label:'Narikala, Abanotubani and the Mtkvari',match:(n,c)=>c==='GE' && n.includes('old tbilisi')}
];

// Several millennia of occupation built up the tell. A continuous rim of
// outward-facing house walls rises from the slope, pierced at the south gate.
function erbil(ctx) {
  const {slab,round,truss}=waterside(ctx);
  addCyl(ctx,.149,.152,.012,48,'sandLight');
  const n=ctx.hi?120:60;
  const hill=terrainStrips(ctx,'hawlerMound'+n);
  addCyl(ctx,.102,.102,.054,n,'adobe',0,.011,-.012).scale.z=.86;
  let prev;
  for(let i=0;i<=n;i++) {
    const a=PI*2*i/n, fold=sin(a*13)+.76*cos(a*27)+.43*sin(a*41);
    const row=[[102,65],[111,59],[118+1.6*fold,44],[132+2.9*fold,21],[141+2*fold,11]]
      .map(([r,y])=>[r*sin(a)/1000,y/1000,(-12+.86*r*cos(a))/1000]);
    hill.join(prev,row,['ochrePlaza','adobe',i%7?'sandstone':'adobe','sandLight']);
    prev=row;
  }
  hill.finish();
  for(let i=1;i<36;i++) {
    const a=i*PI/18, x=99*sin(a),z=85*cos(a)-12,t=atan2(.86*sin(a),cos(a));
    const mat=['adobe','sandstone','ochrePlaza','adobe','terracotta'][i%5];
    const top=84+3*(i%4)+sin(7*a)*3;
    const part=(u,v,y,w,d,h,m)=>slab(x+u*cos(t)+v*sin(t),z+v*cos(t)-u*sin(t),y,w,d,h,m,t);
    part(0,0,58,18.9,17,top-58,mat);
    part(0,0,top,19.2,17.8,1.6,'sandLight');
    part(0,0,top+1.6,16.6,15.3,.5,'adobe');
    if(i%3!==0) part(0,8.6,74,18,1.3,1.3,'travertine');
    for(const u of [-5,0,5]){
      part(u,8.7,top-9,2.35,1,5.3,(i+u)%4?'woodDark':'windowAmber');
      if(ctx.hi)part(u,9.2,top-9.7,3.7,1.1,1,'sandLight');
    }
    if(ctx.hi)part(-7.1,9,60,2.5,2.4,top-60,mat);
  }
  // Two irregularly spaced rings of houses with internal courtyards.
  for(const [r,count] of [[69,17],[43,11]])for(let j=1;j<count;j++){
    const a=2*PI*j/count, x=r*sin(a),z=.86*r*cos(a)-12;
    const h=11+(j*7)%9;
    slab(x,z,64,20,18,h,j%3?'sandstone':'adobe',a);
    slab(x,z,64+h,21,19,1.3,'travertine',a);
    slab(x,z,65+h,11,9,.8,'woodWarm',a);
    if(j%2)slab(x,z,66+h,6,5,4,'sandLight',a);
  }
  slab(-5,-8,65,33,27,21,'sandstone');
  addDome(ctx,.012,.78,14,6,'emerald',-.005,.086,-.008);
  round(12,-18,65,4.8,47,'adobe',6);
  for(const y of [88,107,111]) round(12,-18,y,6,2,y===107?'faience':'sandLight');
  round(12,-18,113,3.4,7,'sandstone');
  addCone(ctx,.004,.009,10,'verdigris',.012,.12,-.018);
  addArchedWall(ctx,.023,.033,.017,.013,.021,'adobe',0,.064,.076);
  for(const s of [-1,1]) {
    slab(13*s,77,55,9,19,46,'sandstone');
    slab(13*s,77,99,11,21,3,'travertine');
    for(let j=0;j<3;j++)slab(13*s,87,69+9*j,2,1,6,'archShadow');
    truss([s*10,84,66],[s*16,138,14],2.5,3,'travertine');
  }
  for(let j=0;j<24;j++)slab(0,85+j*2.32,11,20+j*.52,2.5,54-j*2.24,'travertineLt');
}

// A ridge section, tiled balcony streets, and the sulphur baths on the
// river terrace. Tower bases follow the same crest as the curtain wall.
function narikala(ctx) {
  const {slab,roof,round,truss,tree}=waterside(ctx);
  addCyl(ctx,.149,.152,.012,44,'olive');
  const spine=[[-116,30],[-98,55],[-76,69],[-53,80],[-31,85],[-8,99],[17,94],[43,76],[68,63],[94,50],[113,23]];
  const hill=terrainStrips(ctx,'narikalaRidge');
  let prev;
  for(let i=0;i<spine.length;i++) {
    const [x,h]=spine[i],z=-49+9*cos(i*1.3);
    const row=[[-75,11],[-66,h*.54],[z-10,h],[z+10,h],[-11,h*.53],[8,12]].map(([u,y])=>[x/1000,y/1000,u/1000]);
    hill.join(prev,row,['olive','limestone','olive',i%3?'sandstone':'graniteLt','olive']);
    prev=row;
    if(i===0)continue;
    const [u,v]=spine[i-1],b=-49+9*cos((i-1)*1.3);
    for(let j=0;j<5;j++){
      const t=(j+.5)/5;
      slab(u+(x-u)*t,b+(z-b)*t,v+(h-v)*t-12,6,9,26,'sandstone');
      slab(u+(x-u)*t,b+(z-b)*t,v+(h-v)*t+14,3.6,8,3,'travertine');
    }
    if(i%2) {
      round(x,z,h-15,9,37,'sandstone',11);
      round(x,z,h+21,10,2,'travertine');
      for(let j=0;j<9;j++)slab(x+8*sin(j*PI*2/9),z+8*cos(j*PI*2/9),h+23,3,3,4,'adobe');
    }
  }
  hill.finish();
  slab(32,-43,72,22,23,31,'travertine');
  round(32,-43,103,8,14,'sandstone');
  addCone(ctx,.0095,.018,10,'slateRoof',.032,.117,-.043);
  for(let i=0;i<8;i++){
    const x=-102+24*i,z=11+9*sin(i*1.7),h=25+4*(i%4);
    const paint=['pastelBlue','pastelCoral','whitewash','emerald'][i%4];
    slab(x,z,11,23,23,h,'travertineLt');
    roof(x,z,11+h,24,25,8,'terracotta');
    for(let j=0;j<2;j++){
      const y=13+h*.46*j;
      slab(x,z+14,y,24,7,1.5,paint);
      slab(x,z+17,y+4,23,1.5,1.4,paint);
      for(const u of [-9,-3,3,9]) {
        slab(x+u,z+12,y+1,3.2,1.1,8,j?'operaGlass':'woodDark');
        slab(x+u,z+17,y,1.1,1.1,h*.46,paint);
        if(ctx.hi)truss([x+u,z+17,y+h*.46-4],[x+u+2,z+17,y+h*.46],.9,.9,paint);
      }
    }
  }
  for(let i=0;i<6;i++) {
    const x=18+(i%3)*24,z=41+Math.floor(i/3)*22;
    round(x,z,12,11.5,4,'brick');
    addDome(ctx,.0115,.68,14,6,'terracottaDk',x/1000,.016,z/1000);
    round(x,z,23,2.6,2,'limestone');
  }
  for(const x of [-110,-85,-24,-8,96]) tree(x,48,12,'broadleaf',.46);
  for(let j=0;j<11;j++){
    const z=78+j*6;
    slab(0,z,11,2*Math.sqrt(145**2-z*z),6.2,2,'turquoise').userData.quayWater=true;
  }
  // A pedestrian bow over the Mtkvari.
  let last;
  for(let i=0;i<=18;i++){
    const t=i/18, z=70+69*t;
    slab(-34,z,16,14,4,2,'graniteLt');
    const y=26+7*sin(PI*t)**2, w=9-3*sin(PI*t);
    for(const s of [-1,1]){
      if(last)truss([-34+s*last.w,last.z,last.y],[-34+s*w,z,y],1.5,1.5,'steel');
      if(s===1)slab(-34,z,y-1,w*2,4,1.5,'glassSky');
      if(!(i%3))slab(-34+s*w,z,17,1.1,1.1,y-17,'titanium');
    }
    last={w,z,y};
  }
}
export const builders={erbil_tell:erbil,narikala};

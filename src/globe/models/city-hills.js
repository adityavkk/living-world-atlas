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

// Ridge, escarpment and bastions share the same crest. Fold the bedding
// planes around outcrops and place the shrubs on the resulting ledges.
function narikalaRidge(ctx) {
  const {slab,roof,round,rock,tree}=waterside(ctx);
  const n=ctx.hi ? 102 : 50;
  const surface=terrainStrips(ctx,'narikalaLedges'+n);
  const crown=x=>12+Math.max(0,1-(x/124)**2)*(69+9*cos(x*.052+1.2)+5*sin(x*.098));
  const spine=x=>-59+5*sin(x*.07)+4*cos(x*.14);
  let prev;
  for(let i=0;i<=n;i++) {
    const x=244*(i/n-.5), h=crown(x), z=spine(x);
    const f=sin(x*.29)+.54*cos(x*.49)+.52*sin(x*.86);
    const tilt=sin(x*.083)+.21*cos(x*.38);
    const back=-107+36*(x/122)**2;
    const shelf=-21+3*tilt+2*f;
    const row=[[back,10],[back+5,34],[z-12,95],[z-4,100],[z+8,99],
      [-40+3*f,91],[-39+4*f,81+3*tilt],[-35+3*f,78+3*tilt],
      [-31+4*f,63+6*tilt],[shelf-4,59+6*tilt],[shelf-2,52+6*tilt],
      [shelf+3,47+6*tilt],[shelf+5,33+4*tilt],[-6+3*f,24+3*tilt],[3,1]]
      .map(([u,r])=>[x/1000,(10+(h-10)*r/100)/1000,u/1000]);
    surface.join(prev,row,['olive','forestDark','olive','olive','olive',i%9<3?'cocoaHillLt':'adobe',
      'cocoaHillLt','olive','steppeGrass','adobe','cocoaHillLt',i%7<2?'adobe':'olive','olive','forestDark']);
    prev=row;
    if(Math.abs(x)>112) continue;
    const a=row[i%3===0?5:9];
    if(i%3===0) rock(x,a[2]*1000,a[1]*1000,7,5,4,i%2?'cocoaHillLt':'adobe');
    if(i%5) {
      rock(x,a[2]*1000,a[1]*1000+1,4+2*cos(i),4,3+i%3,i%3?'forestDark':'emerald');
      if(i%7===1) tree(x,a[2]*1000,a[1]*1000-3,'cypress',.28);
    }
  }
  surface.finish();
  for(let i=0;i<47;i++) {
    const x=-115+5*i, z=spine(x), y=crown(x);
    const a=atan2(spine(x-2.5)-spine(x+2.5),5);
    const h=12+1.6*sin(i*.8)+2*cos(i*.34);
    slab(x,z,y-15,7,9,h+15,'travertine',a);
    slab(x,z,y+h,6.7,10,1.7,'adobe',a);
    if(i%11>1) slab(x,z,y+h+1.7,3.3,8,3,'travertine',a);
    if(ctx.hi) {
      slab(x,z+4.4,y+3+i%4,4,2,2,i%2?'adobe':'sandstone',a);
      if(i%3===1) slab(x,z+4.6,y+5,1.8,2,5,'woodDark',a);
    }
  }
  for(const x of [-94,-59,-21,64,102]) {
    const z=spine(x)+2, y=crown(x), h=x===-21?33:x===64?26:20;
    const r=x===-21?12:9;
    round(x,z,y-20,r,h+20,'adobe',r+3);
    round(x,z,y+h-5,r+1,2,'travertine');
    round(x,z,y+h,r+1,2,'sandstone');
    round(x,z,y+h+2,r-1,.5,'cocoaHill');
    for(let j=0;j<10;j++) {
      const a=j*PI/5;
      if(j%2) slab(x+r*sin(a),z+r*cos(a),y+h-13,1.8,2,5,'woodDark',a);
      if(!(j===3 && x===-59)) slab(x+r*sin(a),z+r*cos(a),y+h+2,3.5,3,3+(j%3),'travertine',a);
    }
  }
  // St Nicholas church, with a cross-gabled nave and a faceted drum.
  const x=27,z=-57,y=crown(x)+15;
  slab(x,z,y-29,32,18,30,'travertineLt');
  slab(x,z,y-28,17,29,30,'travertineLt');
  roof(x,z,y+1,35,20,9,'slateRoof');
  roof(x,z,y+2,32,19,9,'slateRoof',PI/2);
  round(x,z,y+4,8,18,'travertine',8.5);
  for(let j=0;j<10;j++){
    const a=j*PI/5;
    slab(x+8*sin(a),z+8*cos(a),y+12,1.9,1,8,j%4?'archShadow':'windowAmber',a);
  }
  round(x,z,y+22,9,1.5,'limestone');
  addCone(ctx,.010,.016,10,'slateRoof',x/1000,(y+23.5)/1000,z/1000);
  slab(x,z,y+39,1,1,6,'gold');
  slab(x,z,y+42,4,1,1,'gold');
  addArchedWall(ctx,.011,.015,.003,.006,.011,'sandstone',x/1000,(y-13)/1000,(z+15)/1000);
  slab(x,z+14.5,y-13,7,1,11,'woodDark');
}

// A ridge section, tiled balcony streets, and the sulphur baths on the
// river terrace. Tower bases follow the same crest as the curtain wall.
function narikala(ctx) {
  const {slab,roof,round,truss,tree}=waterside(ctx);
  addCyl(ctx,.149,.152,.012,44,'olive');
  narikalaRidge(ctx);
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
        slab(x+u,z+12,y+1,3.2,1.1,8,j ? ((u+i)%3 ? 'operaGlass':'windowAmber'):'woodDark');
        slab(x+u,z+17,y,1.1,1.1,h*.46,paint);
        if(ctx.hi) {
          truss([x+u,z+17,y+h*.46-4],[x+u+2,z+17,y+h*.46],.9,.9,paint);
          for(const v of [-1.5,1.5]) slab(x+u+v,z+17,y+.8,.55,.64,3.4,paint);
        }
      }
    }
  }
  // The brick spring baths sit below a tiled entrance portal. Roof
  // vents follow the crown of each drum rather than resting on top.
  slab(91,17,12,33,22,21,'brick');
  addArchedWall(ctx,.022,.034,.007,.013,.027,'faience',.091,.012,.030,0,1,1,1,{pointed:true});
  slab(91,27,12,13,2,26,'woodDark');
  for(const s of [-1,1]) {
    slab(91+s*10,34,12,2,1,34,'marbleWarm');
    round(91+s*14,29,12,2.4,27,'faience');
    addDome(ctx,.003,1.4,8,4,'cobalt',.091+s*.014,.039,.029);
  }
  for(let i=0;i<6;i++) {
    const x=18+(i%3)*24,z=41+Math.floor(i/3)*22;
    round(x,z,12,11.5,4,'brick');
    addDome(ctx,.0115,.68,14,6,'terracottaDk',x/1000,.016,z/1000);
    round(x,z,22.8,3.3,1.4,'brick');
    round(x,z,24,2.4,1.4,'windowAmber');
    round(x,z,25.4,2.8,1,'ironBronze');
    if(ctx.hi) for(let j=0;j<8;j++) {
      const a=j*PI/4;
      slab(x+10*sin(a),z+10*cos(a),15,5,2,2,'brick',a);
    }
  }
  for(const x of [-110,-85,-24,96]) tree(x,48,12,'broadleaf',.46);
  for(const x of [-96,-62,-11,87]) {
    round(x,62,12,.85,15,'ironDark');
    round(x,62,27,1.6,3,'lanternWarm');
    round(x,62,30,1.7,1,'ironDark');
  }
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

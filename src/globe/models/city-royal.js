import { addArchedWall, addCone, addCyl, addDome, addPyramid, addTorus } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { sides, taper } from './architecture-details.js';
import { waterside } from './waterside-parts.js';

export const rules=[
  ['phnom_penh_palace','pagoda_temple','Royal Palace and Silver Pagoda','KH',/phnom penh royal palace/],
  ['qaboos_mosque','mosque_minaret','Sultan Qaboos Grand Mosque','OM',/sultan qaboos/]
].map(([modelId,archetype,label,country,pattern])=>
  ({modelId,archetype,label,match:(name,iso)=>country===iso&&pattern.test(name)}));
export const builders={phnom_penh_palace:phnomPenh,qaboos_mosque:qaboos};

const {cos,sin,PI}=Math;
const ivory='marbleWarm',brass='museumBrass',gold='gold',jade='forestDark',warm='windowAmber';
const mm=([x,z,y])=>[x/1000,y/1000,z/1000];

// Each plane of glazed tiles sweeps up from the low projecting eaves.
// A second set of gables runs across the throne hall under the central spire.
function khmerRoof(p,skin,x,z,y,w,d,rise,transverse,field,rich) {
  const plan=(u,v,h)=>transverse?[x+v,z-u,y+h]:[x+u,z+v,y+h];
  const profile=t=>rise*(.29*t+.71*t*t);
  const bands=[0,.06,.14,.34,.58,.82,.9,.97,1];
  const tiles=[gold,jade,field,field,field,field,jade,gold];
  for(const s of sides) {
    let last;
    for(let j=0;j<bands.length;j++){
      const t=bands[j],u=s*w*(1-t),h=profile(t);
      const row=[-d,-d+2,d-2,d].map(v=>mm(plan(u,v,h)));
      if(j)skin.join(last,row,[gold,tiles[j-1],gold],s>0);
      last=row;
    }
    p.truss(plan(s*w,-d,0),plan(s*w,d,0),2,2,gold);
    for(const end of sides){
      // Cast gable outline under the curved bargeboard.
      let prev;
      for(const t of [0,.2,.4,.6,.8,1]){
        const u=s*w*(1-t),h=profile(t);
        const row=[-2,h].map(a=>mm(plan(u,d*end,a)));
        skin.join(prev,row,['woodDark'],s!==end);
        prev=row;
      }
      const v=(d+.8)*end;
      p.truss(plan(s*w,v,0),plan(s*(w+2),v+end*2,5),1.5,1.5,gold);
      p.truss(plan(s*(w+2),v+end*2,5),plan(s*(w+1),v+end*3,10),1,1,gold);
      if(rich) {
        for(let i=1;i<=4;i++) {
          const t=.2*i;
          p.truss(plan(s*w*(1-t),v,0),plan(s*w*(1-t)*.55,v,profile(t)),1.1,1.1,gold);
        }
      }
    }
    p.truss(plan(0,s*d,rise),plan(0,s*(d+3),rise+9),1.5,1.5,gold);
    p.truss(plan(0,s*(d+3),rise+9),plan(0,s*(d+2),rise+14),.85,.9,gold);
    p.oval(...plan(0,s*(d+1),rise*.36),2,2,4,gold);
  }
  p.truss(plan(0,-d,rise),plan(0,d,rise),2.6,2.6,gold);
  p.slab(x,z,y-2,transverse?2*d:2*w,transverse?2*w:2*d,2,brass);
}

function phnomPenh(ctx) {
  const p=waterside(ctx),skin=terrainStrips(ctx,'khmerGables_'+ctx.detail);
  addCyl(ctx,.147,.15,.014,ctx.hi?44:26,'travertineLt');
  function hall(x,z,w,d,royal) {
    const wall=royal?'sandLight':ivory;
    const floor=royal?31:24,ceiling=royal?69:53;
    p.slab(x,z,14,w+7,d+7,3,'limestone');
    p.slab(x,z,17,w,d,floor-17,wall);
    p.slab(x,z,floor-3,w+4,d+4,3,royal?ivory:'titanium');
    p.slab(x,z,floor,w-21,d-24,ceiling-floor,wall);
    for(const s of sides) {
      for(let j=-3;j<=3;j++){
        const v=z+j*(d-6)/6, u=x+s*(w/2-3);
        p.slab(u,v,floor,3.4,3.4,ceiling-floor,wall);
        p.slab(u,v,ceiling-6,5,5,5,brass);
        p.slab(u,v,floor,5,5,3,ivory);
        if(j!==-3&&j!==3){
          p.slab(x+s*(w/2-10),v,floor+5,1.7,8,ceiling-floor-9,'crimson');
          p.slab(x+s*(w/2-9),v,floor+8,1,5,ceiling-floor-15,j%2?'operaGlass':warm);
          if(royal)p.slab(x+s*w/2,v,19,1,5,7,'operaGlass');
        }
      }
      p.slab(x+s*(w/2-3),z,floor+6,2,d-5,1.6,ivory);
      if(ctx.hi)for(let j=-14;j<=14;j++)
        p.round(x+s*(w/2-3),z+j*(d-7)/29,floor,.58,6,ivory);
      for(const k of [-1,0,1]){
        const u=x+k*w*.26,v=z+s*(d/2-12);
        p.slab(u,v,floor,11,2,ceiling-floor-5,'crimson');
        p.slab(u,v+s,floor+1,7,2,ceiling-floor-9,k?'woodDark':warm);
        p.slab(u,v+s,ceiling-5,12,3,2,gold);
      }
      for(const t of sides) {
        p.slab(x+t*w*.155,z+s*(d/2-3),floor,3.6,4,ceiling-floor,wall);
        p.slab(x+t*w*.155,z+s*(d/2-3),ceiling-5,6,5,4,brass);
      }
    }
    for(let j=0;j<7;j++)p.slab(x,z+d/2+20-3*j,14,24,3.1,(j+1)*(floor-14)/7,ivory);
    for(const s of sides) {
      p.truss([x+s*13,z+d/2+21,17],[x+s*13,z+d/2,4+floor],2.7,2.7,brass);
      p.oval(x+13*s,z+d/2+21,20,2.2,2.2,4,gold);
    }
    p.slab(x,z,ceiling-3,w+6,d+6,4,ivory);
    // Apricot tiles, dark green margins and alternating ridges.
    const field=royal?'ochrePlaza':'terracotta';
    p.slab(x,z,ceiling+2,w*.86,d*.92,6,'woodDark');
    p.slab(x,z,ceiling+10,w*.76,d*.68,6,'woodDark');
    khmerRoof(p,skin,x,z,ceiling+2,w*.61,d*.55,14,false,field,false);
    khmerRoof(p,skin,x,z,ceiling+10,w*.465,d*.485,w*.45,false,field,ctx.hi);
    khmerRoof(p,skin,x,z,ceiling+18,w*.425,d*.365,w*.48,false,field,ctx.hi);
    if(royal) {
      p.slab(x,z,ceiling+1,102,42,12,wall);
      khmerRoof(p,skin,x,z,ceiling+15,27,56,36,true,'ochrePlaza',ctx.hi);
    }
  }
  hall(-32,-12,75,136,true);
  hall(72,12,52,92,false);
  skin.finish();
  // Four-faced crown, diminishing square galleries and gilded needle.
  for(let j=0;j<5;j++){
    const y=110+j*9,w=35-j*5;
    taper(ctx,w/1000,(w-6)/1000,.010,'ochrePlaza',-.032,y/1000,-.012);
    p.slab(-32,-12,y,w+2,w+2,2.4,gold);
    for(const s of sides)for(const t of sides)
      addCone(ctx,.00165,.009,6,gold,(-32+s*w*.48)/1000,(y+1)/1000,(-12+t*w*.48)/1000);
  }
  p.round(-32,-12,153,6,14,brass,8);
  for(let j=0;j<4;j++){
    const a=j*PI/2;
    p.oval(-32+6*sin(a),-12+6*cos(a),160,3.1,2,4.5,gold,a);
    if(ctx.hi)for(const s of sides)
      p.oval(-32+7.9*sin(a)+s*cos(a),-12+7.9*cos(a)-s*sin(a),161,.68,.48,.45,'ironBronze',a);
  }
  addCone(ctx,.008,.047,12,gold,-.032,.165,-.012);
  for(let j=0;j<6;j++)p.round(-32,-12,166+4*j,8-j,1.4,brass);
  p.round(-32,-12,209,.6,8,gold);
  // Carved white memorial stupas guarding the Silver Pagoda.
  for(const [x,z,r] of [[39,84,13],[99,78,12],[74,-65,16],[-99,36,14]]) {
    for(let j=0;j<3;j++)p.slab(x,z,14+4*j,r*(2.3-.23*j),r*(2.3-.23*j),4,ivory);
    p.round(x,z,26,r*.64,12,'marble',r*.94);
    p.round(x,z,38,r*.78,3,ivory);
    p.round(x,z,41,r*.36,20,'marble',r*.66);
    for(let j=0;j<5;j++)p.round(x,z,60+2.6*j,r*(.42-.058*j),2,ivory);
    addCone(ctx,.0024,.017,7,gold,x/1000,.072,z/1000);
    for(const s of sides) {
      p.slab(x+s*r*.78,z,24,4,7,12,ivory);
      addPyramid(ctx,.004,.008,ivory,(x+s*r*.78)/1000,.036,z/1000);
    }
  }
  for(const x of [-70,6])for(const z of [73,95]){
    p.round(x,z,14,4,6,'travertine');
    p.oval(x,z,25,7,7,7,'emerald');
    p.oval(x,z,32,4,4,5,'forestDark');
  }
}

function minaret(ctx,p,x,z,principal) {
  const h=principal?214:117,r=principal?12.8:9.1;
  const limestone=principal?ivory:'travertineLt';
  p.slab(x,z,14,r*2.12,r*2.12,h*.16,limestone);
  const octagon=(y,radius,length,material,base=radius)=>
    addCyl(ctx,radius/1000,base/1000,length/1000,8,material,x/1000,(14+y)/1000,z/1000,0,PI/8);
  octagon(h*.155,r*.86,h*.515,limestone,r);
  octagon(h*.654,r*1.03,h*.035,ivory,r*.86);
  octagon(h*.689,r*.85,h*.135,limestone);
  octagon(h*.824,r*.94,h*.024,ivory);
  octagon(h*.848,r*.62,h*.092,limestone);
  octagon(h*.94,r*.1,h*.06,ivory,r*.59);
  p.round(x,z,14+h,.59,10,'titanium');
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    const slit=(t,rad,w,len,mat)=>p.slab(x+rad*r*sin(a),z+rad*r*cos(a),14+h*t,w,1.25,h*len,mat,a);
    slit(.475,.843,r*.21,.154,'operaGlass');
    slit(.711,.789,r*.27,.093,i%2?'archShadow':warm);
    if(i%2)continue;
    slit(.855,.573,r*.35,.066,'archShadow');
    if(ctx.hi||principal)for(const s of sides) {
      const u=x+.84*r*sin(a)+s*r*.265*cos(a),v=z+.84*r*cos(a)-s*r*.265*sin(a);
      p.slab(u,v,14+.475*h,r*.135,1.4,.154*h,'ironBronze',a);
    }
    if(ctx.hi)for(let j=0;j<4;j++)slit(.286+j*.037,.885,r*.114,.021,'ironBronze');
  }
}

function filigreeDome(ctx,p) {
  const r=37,h=39,z=-35,base=86;
  const drum=(y,radius,height,stone)=>addCyl(ctx,radius/1000,radius/1000,height/1000,32,stone,0,y/1000,z/1000);
  drum(69,39,16,ivory);
  drum(83,40,3,'travertineLt');
  for(let i=0;i<24;i++) {
    const a=i*PI/12,u=39*sin(a),v=z+39*cos(a);
    p.slab(u,v,73,5,1.8,7,i%3?'archShadow':warm,a);
    p.oval(u,v,80,2.5,1,2.25,i%3?'archShadow':warm,a);
  }
  addDome(ctx,.037,h/r,ctx.hi?48:24,14,'ironBronze',0,.086,z/1000);
  // Envelop the glazed inner dome with intersecting diagonal tracery.
  // Slightly proud radial ribs run between the diamond-patterned panels.
  const shell=terrainStrips(ctx,'qaboosLattice_'+ctx.detail);
  const segments=ctx.hi?22:13;
  for(const dir of [-1,0,1]){
    const count=dir===0?16:ctx.hi?32:16;
    for(let j=0;j<count;j++){
      let prev;
      for(let i=0;i<=segments;i++){
        const t=i/segments*1.488,a=j*2*PI/count+dir*t;
        const raised=dir===0?1.4:dir<0?.6:.9;
        const rad=(r+raised)*cos(t),da=(dir===0?.84:.44)/(rad+1);
        const row=sides.map(s=>mm([rad*sin(a+s*da),z+rad*cos(a+s*da),base+(h+raised)*sin(t)]));
        shell.join(prev,row,[dir===0?'marble':brass]);
        prev=row;
      }
    }
  }
  shell.finish();
  p.oval(0,z,126,4,4,2.5,brass);
  p.round(0,z,126,.67,13,gold,1.9);
  addTorus(ctx,.0033,.0007,5,16,gold,0,.141,-.035,0,0,PI*.77,PI*1.46);
}

function qaboos(ctx) {
  addCyl(ctx,.147,.15,.014,ctx.hi?48:24,'marbleWarm');
  const p=waterside(ctx),sand='travertineLt';
  const arch=(x,z,y,w,h,d,angle=0,mat=ivory)=>addArchedWall(ctx,w/1000,h/1000,d/1000,
    w*.00068,h*.00081,mat,x/1000,y/1000,z/1000,angle,1,1,1,{pointed:true});
  // Main prayer hall: parapets, patterned lintels and deeply recessed
  // pointed portals. Carry both storeys around the ends and rear.
  p.slab(0,-35,14,130,107,49,sand);
  p.slab(0,-35,60,133,110,4,ivory);
  p.slab(0,-35,64,123,102,2,'limestone');
  p.slab(0,-35,66,86,86,5,ivory);
  filigreeDome(ctx,p);
  for(const s of sides){
    const z=-35+s*54;
    for(let j=-4;j<=4;j++){
      const x=j*13;
      p.slab(x,z,17,10,2,33,j%3?'archShadow':warm);
      arch(x,z+s*3,16,13,39,5);
      p.slab(x,z+s*3,32,12,4,2.1,sand);
      p.slab(x,z+s*3,52,8,3,3,'travertine');
    }
    p.slab(0,z,56,133,13,3,ivory);
    for(let k=-3;k<=3;k++) {
      const v=-35+14*k;
      p.slab(65*s,v,21,2,10,26,k%2?warm:'operaGlass');
      arch(68*s,v,19,14,34,5,PI/2);
      p.slab(68*s,v,35,5,11,2,sand);
      p.slab(63*s,v,63,6,9,5,ivory);
    }
    p.slab(66*s,-35,55,9,106,3,ivory);
    // The perimeter riwaqs link the four secondary minarets.
    for(let j=-5;j<=5;j++) {
      const v=j*14.5;
      arch(97*s,v,14,14.5,27,8,PI/2,sand);
      if(ctx.hi)arch(109*s,v,14,14.5,27,6,PI/2,sand);
      p.slab(103*s,v,40,20,14.5,3,ivory);
    }
    for(const t of sides)minaret(ctx,p,103*s,87*t,false);
    p.slab(34*s,64,14,12,75,18,sand);
    p.slab(34*s,64,32,14,78,3,ivory);
    for(let j=-2;j<=2;j++){
      const u=s*(65+j*11.6);
      arch(u,88,14,11.6,27,7,0,sand);
      p.slab(u,83,40,12,19,3,ivory);
    }
  }
  minaret(ctx,p,103,-6,true);
  p.slab(0,79,14,67,41,23,ivory);
  p.slab(0,101,14,57,6,23,'archShadow');
  for(let j=-2;j<=2;j++){
    arch(j*12,108,14,12,25,9);
    p.slab(j*12,103,16,4,2,13,j%2?'windowAmber':'woodDark');
  }
  p.slab(0,86,37,72,55,3,sand);
  for(const s of sides){
    p.slab(33*s,104,14,12,16,29,ivory);
    addDome(ctx,.006,.91,12,6,'marble',.033*s,.043,.104);
    p.round(33*s,104,48,.55,5,brass);
    for(let i=0;i<5;i++)p.oval(s*(55+8*i),59,17,4.5,6,3.2,'emerald');
  }
  for(let j=0;j<6;j++)p.slab(0,131-j*3.3,14,57,3.6,1+j,ivory);
}

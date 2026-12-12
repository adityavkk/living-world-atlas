import { addArchedWall, addBox, addCyl, addDome, addPoly, addTree } from './primitives.js';

const sides=[-1,1], plaster='whitewash', teak='woodWarm', dark='woodDark', stone='travertineLt';
const screens=['verdigris',teak,'slateBlue',dark,'emerald'];
export function coralSite(name){
  return /jeddah/i.test(name) ? 'balad' : /shangani/i.test(name) ? 'shangani' : null;
}

// Coordinates are in thousandths. The lanes, stoops and seafront walls
// meet the full landscape at the same elevation as the miniature.
function masonry(ctx){
  const box=(c,x,z,y,w,d,h)=>addBox(ctx,w/1000,h/1000,d/1000,c,x/1000,y/1000,z/1000);
  const arch=(c,x,z,y,w,d,h)=>addArchedWall(ctx,w/1000,h/1000,d/1000,(w-4)/1000,(h-3)/1000,c,x/1000,y/1000,z/1000);
  function terrace(c,x,z,y,w,d){
    box('limestone',x,z,y,w+2,d+2,1.7);
    for(const s of sides){
      box(c,x,z+s*(d/2-1),y+1.7,w,2,5);
      box(c,x+s*(w/2-1),z,y+1.7,2,d-4,5);
    }
  }
  return {box,arch,terrace,hi:ctx.hi};
}

// Al-Balad's rawashin stack projecting wooden bays on carved brackets.
// Louvres shelter the top lights, with sliding screens immediately below.
function merchantHouse({box,arch,terrace,hi},[x,z,w,d,stories,index]){
  const wood=screens[index], wall=[plaster,'marbleWarm','limestone',stone,plaster][index];
  const front=z+d/2, roof=36+stories*23;
  box(wall,x,z,12,w,d,roof-12);
  box(stone,x,z,12,w+1,d+1,4);
  box(dark,x,front+1,12,15,2,21);
  arch(wood,x,front+3,12,19,3,22);
  const bays=w>56 ? 3 : 2;
  for(let s=0;s<stories;s++){
    const y=36+23*s;
    box('agedCedar',x,z,y,w+1,d+1,1.3);
    for(const side of sides){
      const glass=(s+index+side)%3===0 ? 'windowAmber' : 'archShadow';
      box(glass,x,z+side*d*.23,y+5,w+1.5,7,12);
      box(wood,x,z+side*d*.23,y+3,w+3,10,2);
      box(glass,x+side*w*.21,z-d/2,y+5,8,2,12);
      if(hi)box(wood,x,z+side*d*.23,y+17,w+4,11,1.5);
    }
    for(let j=0;j<bays;j++){
      const u=x+(j-(bays-1)/2)*w*.84/bays, b=w*.79/bays, out=front+7;
      box(wood,u,front+3,y+1,b,7,21);
      box((index+j+s)%4 ? 'archShadow':'windowAmber',u,out,y+5,b-2,1,15);
      box(dark,u,front+4,y,b+2,10,2);
      box(wood,u,front+4,y+21,b+3,11,2);
      if(!hi)continue;
      for(let k=-2;k<=2;k++)box(wood,u+k*(b-2)/4,out+1,y+4,.9,1.1,16);
      for(const k of [5,13,15,17,19])box(wood,u,out+1.15,y+k,b,1.2,.8);
      for(const side of sides)box(dark,u+side*b*.32,front+2,y-3,1.8,5,4);
    }
  }
  terrace(wall,x,z,roof,w,d);
  if(index%2===0){
    box(wall,x-w*.18,z-6,roof+1,w*.47,d*.53,12);
    box(wood,x-w*.18,z-6,roof+13,w*.5,d*.58,2);
    box(dark,x-w*.18,z-5+d*.265,roof+4,w*.34,1.8,7);
  }
}

function balad(ctx){
  const kit=masonry(ctx),{box}=kit;
  for(const plan of [
    [-85,-8,47,48,3,2],[-31,-14,53,49,5,1],[36,-22,61,52,4,0],[91,-8,42,42,3,3],
    [-66,-80,43,43,4,0],[-14,-84,48,47,3,4],[51,-82,58,42,5,3],
    [-96,55,35,35,2,1],[94,58,36,43,3,4]
  ])merchantHouse(kit,plan);
  // Textile stalls at the entrance to the souq.
  for(const [x,z,c] of [[-59,65,'brick'],[-29,69,'emerald'],[61,45,'slateBlue']]){
    for(const s of sides)for(const t of sides)box(dark,x+s*11,z+t*6,12,1.4,1.4,16);
    for(let k=-3;k<=3;k++)box(k%2 ? plaster:c,x+4*k,z,28,4,18,1.5);
    box(teak,x,z+3,12,23,7,6);
    for(let j=-2;j<=2;j++)box(['ochrePlaza','terracotta','pastelBlue','emerald','crimson'][j+2],x+4*j,z+3,18,3.8,7,1.6);
  }
  addTree(ctx,'palm',.062,.012,.082,.84);
  addTree(ctx,'palm',-.063,.012,.036,.61);
}

function shangani(ctx){
  const {box,arch,terrace,hi}=masonry(ctx);
  // The turntable sand is replaced by a gently shelving beach.
  box('sandLight',0,-16,9,224,163,12).userData.gardenCap=true;
  // Coral-stone prayer hall, shaded arcade and round tapered minaret.
  box(plaster,6,-8,21,83,52,45);
  box('limestone',6,23,21,88,14,2);
  for(let i=-2;i<=2;i++){
    const u=6+17*i;
    box(i%2?'windowAmber':'archShadow',u,18,23,13,1,23);
    arch(plaster,u,26,23,17,6,29);
    box('limestone',u,26,51,17,8,2);
    box('archShadow',u,18,56,6,1.3,6);
  }
  terrace(plaster,6,-8,66,83,52);
  for(const s of sides)for(let j=-1;j<=1;j++)
    box('archShadow',6+s*41.5,-8+13*j,32,1.6,6,17);
  addCyl(ctx,.023,.024,.007,16,'limestone',.006,.067,-.009);
  addDome(ctx,.022,.78,hi?24:12,7,plaster,.006,.074,-.009);
  const x=-.048,z=.009;
  addCyl(ctx,.011,.016,.087,16,stone,x,.021,z);
  for(const y of [.038,.089,.104,.111])addCyl(ctx,.014,.013,.003,16,plaster,x,y,z);
  addCyl(ctx,.009,.01,.022,12,plaster,x,.113,z);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    addBox(ctx,.003,.009,.002,'archShadow',x+.0095*Math.sin(a),.117,z+.0095*Math.cos(a),0,a);
  }
  addCyl(ctx,.011,.011,.003,16,stone,x,.133,z);
  addDome(ctx,.01,.72,14,5,plaster,x,.136,z);
  addCyl(ctx,.0005,.0012,.009,6,'gold',x,.143,z);
  // Two-storey houses with sea-facing arcades and paired shutters.
  for(const [i,[u,v,w,n]] of [[-87,-10,38,1],[84,-4,49,1],[-75,-64,48,2],[-14,-75,53,1],[49,-70,58,2]].entries()){
    const trim=['faience','slateBlue','verdigris'][i%3],wall=[plaster,'pastelBlue',stone,plaster,'pastelCoral'][i];
    box(wall,u,v,21,w,32,22+20*n);
    for(const k of [-1,0,1]){
      const x=u+k*w/3;
      box(dark,x,v+16,21,w/3-3,2,17);
      arch(plaster,x,v+21,21,w/3,5,22);
      for(let j=0;j<n;j++){
        const y=47+j*20;
        box((j+k+i)%3?'archShadow':'windowAmber',x,v,y,5,33,11);
        for(const side of sides)box(trim,x+side*4,v+17,y,2.8,1.5,11);
        box(plaster,x,v+17,y-2,11,3,2);
      }
    }
    box('limestone',u,v+20,42,w+1,9,2);
    terrace(plaster,u,v,43+20*n,w,32);
  }
  for(const [u,v,s] of [[-.088,.037,.84],[.067,.039,.72],[.098,.029,.93]])addTree(ctx,'palm',u,.021,v,s);
  for(const [u,v,c] of [[-.053,.106,'slateBlue'],[.026,.119,'terracotta']]){
    addPoly(ctx,'dodeca',.009,c,u,.014,v,2.5,.52,.84,.21);
    addPoly(ctx,'dodeca',.008,'marbleWarm',u,.016,v,2.42,.48,.78,.21);
    addPoly(ctx,'dodeca',.007,dark,u,.017,v,2.3,.49,.7,.21);
  }
}

export function coralQuarter(ctx){
  const site=coralSite(ctx.landmark?.name);
  if(!site)return false;
  const hejaz=site==='balad';
  addCyl(ctx,.154,.158,.012,ctx.hi?64:24,hejaz?'limestone':'turquoise');
  if(hejaz)balad(ctx);
  else shangani(ctx);
  return true;
}

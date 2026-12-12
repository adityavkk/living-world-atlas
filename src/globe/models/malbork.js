import { addArchedWall, addPyramid } from './primitives.js';

const {PI,cos,sin}=Math;
const brick='brick', clay='terracottaDk', tile='terracotta', lime='travertineLt';
const shade='archShadow', oak='woodDark', glass='windowAmber';

// Ranges are laid out in millimetres around the High Castle's inner court.
// +z is the gate road, the Nogat runs down the left side of the model.
export function malbork(ctx,p){
  const arch=(x,z,y,w,h,d,opening,rise,m,a=0)=>addArchedWall(ctx,
    w/1000,h/1000,d/1000,opening/1000,rise/1000,m,x/1000,y/1000,z/1000,a,1,1,1,{pointed:true});
  const cap=(x,z,y,width,h,m)=>addPyramid(ctx,width/2000,h/1000,m,x/1000,y/1000,z/1000);
  function facade(x,z,a=0){
    const point=(u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v];
    const part=(u,v,y,w,d,h,m)=>p.slab(...point(u,v),y,w,d,h,m,a);
    function lancet(u,y,w,h,lit=false,stone=clay){
      part(u,.45,y,w-1,1.7,h-1,lit?glass:shade);
      arch(...point(u,1.8),y,w,h,2.2,w-2.6,h-1.6,stone,a);
      if(ctx.hi){
        part(u,2,y-1,w+.8,3,1.4,stone);
        if(w>7)part(u,2.5,y,1,1,h-4,bronze);
      }
    }
    return {point,part,lancet};
  }
  const bronze='ironBronze';
  function ridge(x,z,y,length,width,h,a=0){
    p.slab(x,z,y-1.8,length,width,2,oak,a);
    p.roof(x,z,y,length,width,h,tile,a);
    p.slab(x,z,y+h-1,length+1,2.6,2.4,clay,a);
    if(ctx.hi)for(const sign of [-1,1]){
      const f=facade(x,z,a);
      for(let j=1;j<5;j++){
        const t=j/5;
        f.part(0,sign*(width*.5*(1-t)+.18),y+h*t-.29,length-.7,1.1,1.14,clay);
      }
    }
  }

  // Elevated cloister and its projecting timber gallery. The two gates
  // on the approach share a clear passage into the paved courtyard.
  p.slab(-19,-6,12,93,108,1.2,'travertine');
  for(const [x,z,a,count] of [[-19,-47,0,6],[-19,36,PI,6],[-57,-5,PI/2,7],[19,-5,-PI/2,7]]){
    const f=facade(x,z,a);
    for(let i=0;i<count;i++){
      const u=(i-(count-1)/2)*12;
      if(a===PI&&u<-6)continue;
      arch(...f.point(u,0),13,12,20,4,9,17,brick,a);
      if(ctx.hi)arch(...f.point(u,0),35,12,18,3,9,15,lime,a);
      else f.part(u,0,35,2.6,3,18,brick);
      f.part(u,-4,33,12,12,2,oak);
      f.part(u,-4,52,12,13,2,clay);
      if(ctx.hi)f.part(u,-7,35,4,2,10,i%3?shade:glass);
    }
  }
  p.round(-22,-6,13,8,4,'limestone');
  p.round(-22,-6,17,6,1,shade);
  for(const s of [-1,1])p.slab(-22+s*6,-6,16,1.4,1.4,12,oak);
  cap(-22,-6,28,15,9,'verdigris');
  p.round(-22,-6,36,.7,5,'gold');

  // Three brick ranges. A granite footing, glazed friezes and a narrow
  // defensive gallery run around the outer elevations below the eaves.
  function range(x,z,a,len,d,top,count,gate=false){
    const f=facade(x,z,a),v=d/2;
    if(gate){
      arch(0,z,12,54,top-12,d,22,30,brick);
      f.part(-27,0,12,len-54,d,top-12,brick);
    }
    else f.part(0,0,12,len,d,top-12,brick);
    if(!gate)f.part(0,0,12,len+1,d+1.5,7,'granite');
    f.part(0,0,top-18,len+1,d+1.6,1.5,clay);
    f.part(0,0,top-13,len+1,d+1.4,1.4,lime);
    f.part(0,0,top-3,len+2,d+3,3,clay);
    ridge(x,z,top,len+4,d+5,d*.84,a);
    const g=facade(...f.point(0,v),a);
    for(let i=0;i<count;i++){
      const u=(i-(count-1)/2)*(len-6)/count;
      if(gate&&Math.abs(u+x)<22)continue;
      g.lancet(u,top-38,7.5,19,i%4===2);
      g.part(u,.8,top-10,3.2,2,6,shade);
      g.part(u,.8,26,2.7,2,9,shade);
      if(ctx.hi){
        g.part(u-4,1,top-5,2.4,4,4,brick);
        g.part(u,1,top-12,4,2.5,1,clay);
        if(i%2===0){
          g.part(u+5,1.9,12,4.7,6,24,brick);
          g.part(u+5,1.2,36,3.6,3.5,14,clay);
        }
      }
    }
  }
  range(-82,-7,-PI/2,142,32,78,11);
  range(-26,-78,PI,144,40,86,11);
  range(-20,62,0,94,36,76,7,true);
  // The front west corner carries a smaller return gable.
  p.slab(-82,69,12,33,22,66,brick);
  ridge(-82,71,78,20,37,26,PI/2);
  for(const x of [-91,-82,-73]){
    facade(x,80).lancet(0,40,7,22,x===-82);
    p.slab(x,81,72,2.3,2,12,shade);
  }

  // The Church of the Blessed Virgin extends along the eastern flank.
  // Deep bays alternate with stepped buttresses and copper-tipped pinnacles.
  p.slab(53,-14,12,50,133,84,brick);
  p.slab(53,-14,12,53,134,7,'granite');
  for(const y of [40,45,85,93])p.slab(53,-14,y,52.4,134,2,y===45?lime:clay);
  ridge(53,-14,96,137,54,38,PI/2);
  for(const dir of [-1,1]){
    const side=facade(53+25*dir,-14,dir*PI/2);
    for(let j=-3;j<=3;j++){
      const u=j*18;
      side.lancet(u,51,12.7,31,j%3===0);
      side.part(u,3,67,10,1.2,1.2,'ironBronze');
      side.part(u,1,26,3,2.2,10,shade);
      if(dir<0)continue;
      const k=u+8.7;
      for(const [y,d,h] of [[12,11,25],[37,8,19],[56,5.5,32]]){
        side.part(k,d/2,y,5,d,h,brick);
        side.part(k,d/2,y+h-1,6,d+1,2,clay);
      }
      if(ctx.hi)side.part(k,5.6,63,2,1,19,lime);
      cap(...side.point(k,3),88,7,8,clay);
    }
  }
  // Stepped Baltic brick gable with pale blind lancets, crockets and
  // the gilded figure in the chapel niche.
  function stepped(x,z,a,y,w,h,n){
    const f=facade(x,z,a), pitch=w/(2*n+1);
    for(let i=-n;i<=n;i++){
      const u=i*pitch, rise=h*(1-Math.abs(i)/(n+1));
      f.part(u,0,y,pitch+.02,4,rise,brick);
      f.part(u,0,y+rise,pitch+.35,5,1.6,clay);
      f.part(u-pitch*.43,2,y,1.9,3.1,rise+4,clay);
      cap(...f.point(u-pitch*.43,2),y+rise+4,2.9,5,clay);
      if(rise>10){
        f.part(u,2.1,y+2,pitch*.59,1,rise-5,lime);
        if(ctx.hi)f.part(u,2.7,y+2,1,.7,rise-6,clay);
      }
    }
  }
  stepped(53,54,0,94,51,44,3);
  stepped(53,-83,PI,94,51,44,3);
  const east=facade(53,53);
  east.lancet(0,52,20,36,false,clay);
  for(const dx of [-16,16])east.lancet(dx,57,8,25,true);
  p.oval(53,57,77,3.8,1.1,4.2,'gold');
  p.oval(53,58,77,2.5,1.3,2.8,lime);
  p.round(53,57,55,2.6,19,'museumBrass',5);
  p.oval(56,59,71,2.2,1.4,3.6,'gold');
  p.slab(53,58,54,12,5,2,'travertine');
  for(const s of [-1,1]){
    p.slab(53+s*22,54,46,4,7,50,brick);
    cap(53+s*22,54,96,6,10,clay);
  }

  // The west elevation is visible from the Nogat. The projecting
  // dormers and the corbelled gallery break up its long tiled roof.
  stepped(-82,82,0,77,36,27,2);
  stepped(-99,-78,-PI/2,85,41,33,2);
  for(let i=0;i<5;i++){
    const z=-47+i*24;
    p.slab(-95,z,81,12,8.4,8,brick);
    p.slab(-101,z,82.5,1,3.6,5.5,shade);
    p.roof(-95,z,89,14,10,5.8,clay);
    p.slab(-95,z,94,15,1.2,1.4,clay);
    p.slab(-100,z,80,4,10,1.2,lime);
    if(i%2===0) {
      p.slab(-81,z,100,6,7,16,brick);
      p.slab(-81,z,115,8,9,2,clay);
      p.slab(-81,z,117,5,6,1,shade);
    }
  }
  // A covered timber hoarding on the gate court side.
  for(const s of [-1,1]){
    const dx=s<0?-43:42;
    const dz=s<0?86:70;
    const run=s<0?49:42;
    p.slab(dx,dz,13,run,9,3,'graniteLt');
    for(let i=-3;i<=3;i++){
      const x=dx+i*(run-3)/6;
      p.slab(x,dz,16,1.7,2,19,oak);
      if(i<3&&ctx.hi)p.truss([x,dz,27],[x+5,dz,35],.72,.72,oak);
    }
    p.slab(dx,dz,34,run+2,9,2,oak);
    ridge(dx,dz,36,run+3,12,6);
  }
  // Projecting west and north bartizans stand clear of the main ridge.
  for(const [x,z] of [[-99,-86],[-97,73],[73,-79]]) {
    p.slab(x,z,12,9,9,69,brick);
    p.slab(x,z,79,12,12,3,clay);
    p.slab(x,z,81,11,11,18,brick);
    for(const y of [82,96])p.slab(x,z,y,12,12,1.5,lime);
    p.slab(x,z,85,12,2.8,8,shade);
    p.slab(x,z,85,2.8,12,8,shade);
    cap(x,z,99,14,13,tile);
    p.round(x,z,111,.65,4,'ironBronze');
  }
  // Square belfry rising behind the north range. Recessed paired sound
  // openings sit beneath a projecting corbel course and a low hip roof.
  const bx=5,bz=-67;
  p.slab(bx,bz,40,34,34,114,brick);
  for(const h of [115,121,144,150])p.slab(bx,bz,h,36,36,2,h===121?lime:clay);
  for(let i=0;i<4;i++){
    const f=facade(bx,bz,i*PI/2),g=facade(...f.point(0,17),i*PI/2);
    for(const u of [-8,0,8]){
      g.lancet(u,124,7.9,19);
      g.part(u,1,101,3,2,11,shade);
      if(ctx.hi)for(const v of [127,131,135])g.part(u,2,v,5,1,.8,oak);
    }
    for(const u of [-14,-7,0,7,14])g.part(u,1,146,4,4,5,brick);
    g.part(0,1,152,35,4,4,clay);
  }
  for(const i of [-1,1])for(const j of [-1,1]){
    p.slab(bx+16*i,bz+16*j,109,4,4,45,brick);
    p.slab(bx+16*i,bz+16*j,151,5,5,2,lime);
    cap(bx+16*i,bz+16*j,154,5,6,clay);
  }
  cap(bx,bz,155,40,22,tile);
  p.round(bx,bz,176,.85,13,'ironDark');
  p.oval(bx,bz,180,1.8,1.8,2,'gold');
  p.slab(bx+6,bz,184,12,.8,4,'crimson');

  // The outer arch and vaulted entry are open, with a timber gangway
  // continuing in a straight line to the gate in the landscape.
  arch(0,85,12,39,62,18,22,30,brick);
  arch(0,95,12,31,34,4,21,29,'travertine');
  for(const s of [-1,1]){
    p.slab(s*17,95,12,5,6,55,brick);
    p.slab(s*15,99,27,2,2,4,'lanternWarm');
    p.slab(s*17,95,67,7,7,2,clay);
    cap(s*17,95,69,7,10,clay);
    p.truss([s*11,98,34],[s*11,134,15],.9,.9,'ironDark');
    p.truss([s*12,97,20],[s*12,139,20],1,1,oak);
    for(let j=0;j<6;j++)p.slab(s*12,99+j*8,12,1.4,1.4,9,oak);
  }
  for(let j=0;j<12;j++)p.slab(0,96+j*3.8,12,23,3.65,2.1,'woodWarm');
  for(const x of [-8,0,8])facade(x,94).lancet(0,50,7,16,x!==0);
  p.slab(0,85,72,41,22,3,clay);
  ridge(0,85,75,24,40,22,PI/2);
  stepped(0,97,0,74,38,26,2);

  // A raised passage on pointed arches leads to the isolated Dansker.
  for(let i=0;i<2;i++){
    const x=-105-i*14;
    arch(x,-15,12,14,26,12,9,21,brick);
    p.slab(x,-15,38,14,12,13,brick);
    p.slab(x,-15,41,3,13,7,shade);
  }
  ridge(-112,-15,51,28,14,9);
  p.slab(-135,-15,12,24,25,54,brick);
  p.slab(-135,-15,63,26,27,4,clay);
  for(const t of [-6,0,6]){
    p.slab(-135+t,-15,47,2.7,26,11,shade);
    p.slab(-135,-15+t,47,25,2.7,11,shade);
  }
  cap(-135,-15,67,29,23,tile);
}

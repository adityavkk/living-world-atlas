import { terrainStrips } from './nature-relief.js';
import { addTorus } from './primitives.js';

const {PI,sin,cos,tan}=Math;
const signs=[-1,1];
const stucco='marbleWarm',rustic='travertine',white='marble',shadow='archShadow';
const X=-28,Z=-3,back=-52;

// The chamfered stage house and the long barrel of the auditorium share
// a ridge. Sweep the section down one flank, around the foyer and back.
// Keeping the stage end open here avoids a second dome over the fly loft.
function foyer(ctx,p){
  const sweep=terrainStrips(ctx,'odesaArcade'+ctx.detail);
  const profile=[[57,12],[57,16],[56,16.5],[56,30],[58,30.5],[58,32],
    [56.5,32.5],[56.5,49],[58,49.5],[58,51.5],[56,52],[33,55.5],
    [33,57],[31,57],[31,60],[32,61],[32,62],[31,62.5]];
  const surface=['limestone',stucco,rustic,white,stucco,white,stucco,white,
    stucco,white,'graniteLt','steel','ironDark','steel',stucco,'steel','ironDark'];
  const m=ctx.hi?9:5;
  for(let i=1;i<=m;i++){
    const t=i*PI/(m*2);
    profile.push([.45+30.55*cos(t),62.5+13*sin(t)]);
    surface.push('steel');
  }
  const n=ctx.hi?48:24;
  let previous;
  function span(a,z){
    // The central barrel meets the pitched fly loft farther back than
    // the two lower loggias meet the flat side roofs.
    const row=profile.map(([r,y])=>[(X+r*sin(a))/1000,y/1000,((z===back&&r>33?-39:z)+r*cos(a))/1000]);
    sweep.join(previous,row,surface,true);
    previous=row;
  }
  span(-PI/2,back);
  for(let i=0;i<=n;i++)span(i*PI/n-PI/2,Z);
  span(PI/2,back);
  sweep.finish();
  p.slab(X,(Z+back)/2,74,1.3,Z-back,2.1,'graniteLt');
  // Junctures of the pressed metal sheets turn from radial to parallel
  // where the auditorium roof continues back towards the stage.
  for(let i=-6;i<=6;i++){
    const a=i*PI/12;
    const at=t=>[X+(.45+30.7*cos(t))*sin(a),Z+(.45+30.7*cos(t))*cos(a),62.7+13.3*sin(t)];
    const k=ctx.hi?5:3;
    for(let j=0;j<k;j++)p.truss(at(j*PI/(2*k)),at((j+1)*PI/(2*k)),.81,.86,'granite');
    if(ctx.hi||i%2===0){
      p.truss([X+55*sin(a),Z+55*cos(a),52.3],[X+33*sin(a),Z+33*cos(a),55.8],.6,.6,'steel');
      if(i%2===0)p.slab(X+41*sin(a),Z+41*cos(a),54,2.7,3.1,2,'slateRoof',a);
    }
  }
  for(const s of signs)for(let j=1;j<=3;j++){
    const z=Z-9*j;
    const at=t=>[X+s*(.45+30.7*cos(t)),z,62.7+13.3*sin(t)];
    for(let k=0;k<5;k++)p.truss(at(k*PI/10),at((k+1)*PI/10),.81,.86,'granite');
  }
  p.round(X,Z,74,10,1.8,'graniteLt');
  p.round(X,Z,75.8,8.2,5.3,'slateRoof');
  for(let i=0;i<10;i++)p.round(X+8*sin(i*PI/5),Z+8*cos(i*PI/5),75.7,.64,5.7,'steel');
  p.round(X,Z,81,9,1,'graniteLt');
  p.dome(X,Z,82,8.7,5.5,'steel');
  p.round(X,Z,87,1,4,'ironBronze');
  p.oval(X,Z,91,1.25,1.25,1.5,'gold');

  // Radial bays: darker rustication below, then pale paired pilasters,
  // moulded arches, portrait medallions and the roof balustrade.
  for(const s of signs)for(let i=0;i<6;i++){
    const da=(PI/2-.24)/6,a=s*(.24+(i+.5)*da);
    const bay=(r,t=0)=>[X+r*sin(a)+t*cos(a),Z+r*cos(a)-t*sin(a)];
    p.slab(...bay(56),17,5.6,1.6,10,i%3?'operaGlass':'windowAmber',a);
    p.slab(...bay(56.9),16.4,7.6,2,1.2,stucco,a);
    p.slab(...bay(56.6),33.5,7,1.5,12,i%2?'windowAmber':'operaGlass',a);
    p.arch(...bay(57.7),33,11,15.7,2.7,white,a);
    p.slab(...bay(58),33,1,2.3,10,stucco,a);
    p.slab(...bay(58),41,8,2.35,1,stucco,a);
    p.slab(...bay(58),32,9.2,3,1.4,white,a);
    const b=a+s*da/2;
    p.column(X+57.5*sin(b),Z+57.5*cos(b),32,17.5,1.18,white);
    if(ctx.hi){
      p.slab(...bay(56.5,5.6*s),16,2.6,2,14,'travertineLt',a);
      p.oval(...bay(59),47,1.65,.62,1.45,'ironBronze',a);
      p.oval(...bay(59.5),47.3,.8,.45,.85,white,a);
      for(let j=-1;j<=1;j++)p.round(...bay(56,j*4),51.4,.72,2,stucco);
      p.slab(...bay(56),53.3,2*56*tan(da/2)+.15,1.5,1,white,a);
    }
  }
}

function stage(ctx,p){
  const y=-71;
  p.slab(X,y,12,103,65,38,rustic);
  p.slab(X,y,49,106,67,3,stucco);
  p.slab(X,y,52,105,66,2,'slateRoof');
  p.windows(X,y,17,96,65,10,2,15);
  for(const s of signs){
    for(let i=0;i<5;i++){
      const z=y-25+i*12;
      for(const base of [17,32])p.slab(X+s*51.5,z,base,2,5,10,i%3?'operaGlass':'windowAmber');
      p.slab(X+s*52,z+5,16,2,2,32,stucco);
    }
    p.slab(X+s*56,-21,12,13,37,37,stucco);
    p.slab(X+s*57,-21,49,15,39,3,white);
    p.slab(X+s*58,-21,52,13,37,2,'graniteLt');
    for(let j=-1;j<=1;j++){
      p.slab(X+s*62,-21+j*12,14,3,8,14,shadow);
      p.arch(X+s*64,-21+j*12,13,12,17,4,stucco,PI/2);
      p.slab(X+s*62,-21+j*12,34,3,7,11,j?'windowAmber':'operaGlass');
      p.column(X+s*64,-21+j*12-5,31,18,1.3);
    }
    for(const t of signs){
      p.slab(X+s*48,y+t*26,12,9,14,39,stucco);
      p.slab(X+s*37,y+t*27,53,3.8,4,23,white);
    }
  }
  p.slab(X,y,52,74,55,18,'travertineLt');
  p.slab(X,y,70,76,57,3,white);
  p.roof(X,y,73,77,58,9,'graniteLt',0);
  p.slab(X,y,79,18,16,4,'steel');
  p.roof(X,y,83,20,18,3,'slateRoof');
  for(let i=-5;i<=5;i++)p.slab(X+i*6.2,y-27.6,57,3.7,1.2,9,i%3?'slateRoof':'windowAmber');
}

// A sculpted group above the entrance and the two allegorical groups at
// street level. Small torso and arm gestures keep the skyline legible.
function statue(p,x,z,y,s,mat){
  p.round(x,z,y,1.24*s,5*s,mat,2.3*s);
  p.oval(x,z,y+6*s,1.7*s,1.25*s,2.6*s,mat);
  p.oval(x,z,y+9*s,1.13*s,1.05*s,1.4*s,mat);
  for(const t of signs){
    const elbow=[x+t*2.8*s,z+.4*s,y+(6+t*1.2)*s];
    p.truss([x,z,y+7*s],elbow,1*s,1*s,mat);
    p.truss(elbow,[x+t*4*s,z+s,y+(6+t*2.7)*s],.84*s,.84*s,mat);
  }
}

function portal(ctx,p){
  // A single deep carriage arch is separate from the harbour stairway.
  p.slab(X,58,12,28,19,1.7,'limestone');
  p.slab(X,54,13,17,4,19,shadow);
  p.arch(X,61,13,28,19,11,rustic);
  p.arch(X,66.5,13,23,18,2.4,stucco);
  p.slab(X,60,32,28,14,24,stucco);
  p.slab(X,60,31,31,16,2.1,white);
  p.slab(X,67,34,13,1.2,15,'operaGlass');
  p.arch(X,67.5,33,20,19,2.2,white);
  for(let i=-1;i<=1;i++){
    p.slab(X+i*4.1,67.8,34,3,1.2,11,'windowAmber');
    p.slab(X+i*4.1,68,40,4,.95,1,'ironDark');
  }
  for(const s of signs){
    const x=X+s*11.6;
    p.slab(x,65,13,5.7,6,20,rustic);
    for(const t of signs)p.column(x+t*1.65,68,33,19.5,1.2,white);
    p.slab(x,68,13,6,7,5,stucco);
    statue(p,x,69,18,.86,white);
    p.slab(x,64,56,4,4,3,white);
    p.oval(x,64,60,1.66,1.66,2,white);
    p.lamp(X+s*21,68);
  }
  for(const h of [51.5,55])p.slab(X,60,h,31,18,1.7,white);
  p.slab(X,60,56.6,19,13,4,stucco);
  p.slab(X,60,60.5,20,14,1.5,white);
  statue(p,X,60,62,1.12,white);
  for(const s of signs){
    p.oval(X+s*5,63,64,2.4,3,1.7,stucco);
    p.oval(X+s*5,66,65.5,1.7,1.5,1.8,white);
    if(ctx.hi)addTorus(ctx,.0023,.0006,4,10,'gold',(X+s*3)/1000,.064,.066);
  }
  // Paired parterres and a shallow fountain occupy the opera forecourt.
  for(const s of signs){
    const x=X+s*32;
    p.slab(x,92,12,29,31,1.1,'olive');
    p.oval(x,92,13.2,11,12,1.7,'emerald');
    for(let i=0;i<6;i++)p.oval(x+7*sin(i*PI/3),92+8*cos(i*PI/3),14.3,2,2,1.4,i%2?'coralPink':'cherryBlossom');
    p.tree(X+s*58,65,12,'broadleaf',.56);
    p.tree(X+s*66,47,12,'broadleaf',.48);
  }
  p.round(X,111,12,13.5,1.8,'limestone');
  p.round(X,111,13.8,11.8,.7,'turquoise');
  p.round(X,111,14.5,1.35,6,stucco,2.1);
  p.round(X,111,20,5.2,2,white,1.7);
  p.round(X,111,22,1.5,3.7,'waterFoam');
}

// Ten flights descend independently from the boulevard and Richelieu
// monument to the quay. The converging edges change width on every tread.
function potemkin(ctx,p){
  const x=86,crest=74,quay=12;
  const steps=terrainStrips(ctx,'odesaStair'+ctx.detail);
  let prev,z=106,y=quay,w=27;
  function row(material){
    const next=[[(x-w)/1000,y/1000,z/1000],[(x+w)/1000,y/1000,z/1000]];
    steps.join(prev,next,[material]);
    prev=next;
  }
  row();
  for(let i=0;i<10;i++){
    // Dark stone risers, pale tread faces and wide granite landings read
    // separately even when the individual treads fall below one pixel.
    const n=ctx.hi?(i===0||i===9?20:19):5;
    for(let j=0;j<n;j++){
      y+=(crest-quay)/(10*n);
      row(j%4===0?'granite':'graniteLt');
      z-=8.05/n;
      w-=1.05/n;
      row('marbleWarm');
    }
    z-=3.15;
    row('graniteLt');
    for(const s of signs){
      const u=x+s*(w+2.15),v=z+5.6;
      p.slab(u,v,quay,4.2,11.44,y-quay+1.5,'travertine',s*.094);
      p.slab(u,v,y+1.5,4.8,11.4,1.1,white,s*.094);
      if(i===0||i===4||i===9)p.lamp(u,v,y+2.6);
      if(i<2)continue;
      const t=u+8.2*s;
      p.slab(t,v,quay,12.4,11.3,y-quay-4,'limestone',s*.094);
      p.slab(t,v,y-4,12.4,11.3,2.4,'olive',s*.094);
      p.oval(t,v,y-1,4.8,5.8,3.2,i%2?'emerald':'forestDark');
      if(i===3||i===7)p.tree(t+s*2,v,y-1.6,'broadleaf',.32);
    }
  }
  steps.finish();
  p.slab(x,-41.5,quay,53,71,crest-quay-2,'travertine');
  p.slab(x,-41.5,crest-2,54,71,2,'limestone');
  for(const s of signs){
    p.slab(x+s*30,-41.5,quay,8,71,crest-quay-9,'travertine');
    p.slab(x+s*30,-41.5,crest-9,9,71,2,'olive');
    p.slab(x+s*23,-41.5,crest,7,71,.8,'olive');
    for(let i=0;i<4;i++){
      const z=-16-i*17;
      p.tree(x+s*25,z,crest,'broadleaf',.37+.06*(i%2));
      if(i%2===0)p.lamp(x+s*17,z,crest);
      p.slab(x+s*34,z,quay,2,5,crest-quay-8,stucco);
    }
  }
  p.slab(x,-22,crest,16,16,2,'granite');
  p.slab(x,-22,crest+2,12,12,3,'graniteLt');
  p.slab(x,-22,crest+5,9,9,10,'granite');
  p.slab(x,-22,crest+15,10,10,1.8,'ironBronze');
  statue(p,x,-22,crest+16.8,1.27,'ironBronze');
}

export function odesaOpera(ctx,p){
  foyer(ctx,p);
  stage(ctx,p);
  portal(ctx,p);
  potemkin(ctx,p);
}

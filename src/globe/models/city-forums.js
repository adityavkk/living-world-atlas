import { Shape, ShapeGeometry } from 'three';
import { HALF_PI, addArchedWall, addCone, addCyl, addDome, addPyramid, addTorus, attachMesh } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

export const rules = [
  ['odesa_opera','historic_hall','Odesa Opera & Potemkin Stairs','UA',/odesa opera/],
  ['chisinau_park','cathedral_spire','Chișinău Cathedral Park & Triumphal Arch','MD',/chisinau cathedral/],
  ['tartu_university','historic_hall','Tartu University','EE',/tartu university/],
  ['plovdiv_theatre','ancient_ruins','Plovdiv Roman Theatre','BG',/plovdiv roman/],
  ['zadar_forum','ancient_ruins','Zadar Forum, St. Donatus & Sea Organ','HR',/zadar sea organ/],
  ['hanoi_lake','colonial_plaza','Hanoi Old Quarter & Water Puppetry','VN',/hanoi old quarter/]
].map(([modelId,archetype,label,country,pattern])=>({
  modelId, archetype, label, match:(name,iso)=>iso===country && pattern.test(name)
}));

const { PI, sin, cos } = Math;
const sides = [-1,1];
const ivory='marbleWarm', cream='travertineLt', zinc='slateRoof', recess='archShadow';

// Plan coordinates (east, south, elevation) are in thousandths of the
// sculpture unit. Even the freestanding details land on the same street.
function precinct(ctx,mat) {
  addCyl(ctx,0.145,0.15,0.012,ctx.hi?40:24,mat);
  const p=waterside(ctx);
  function arch(x,z,y,w,h,d,stone,angle=0) {
    addArchedWall(ctx,w/1000,h/1000,d/1000,w*0.00067,h*0.00085,stone,x/1000,y/1000,z/1000,angle);
  }
  function dome(x,z,y,r,h,mat) {
    addDome(ctx,r/1000,h/r,ctx.hi?24:12,ctx.hi?9:6,mat,x/1000,y/1000,z/1000);
  }
  function column(x,z,y,h,r,stone=ivory) {
    const shoe=1.4*r;
    p.slab(x,z,y,r*3.2,r*3.2,shoe,stone);
    p.round(x,z,y+shoe,r*0.85,h-2*shoe,stone,r);
    p.round(x,z,y+h-shoe,r*1.44,shoe,stone,r*0.91);
    if(ctx.hi) p.round(x,z,y+shoe,r*1.18,r*0.65,'limestone');
  }
  function portico(x,z,y,n,pitch,h,rise) {
    const w=n*pitch;
    for(let i=0;i<n;i++) column(x+pitch*(i-(n-1)/2),z,y,h,pitch*0.16,'marble');
    p.slab(x,z-5,y+h,w,20,6,ivory);
    p.slab(x,z-5,y+h+6,w+5,22,2,'marble');
    p.roof(x,z-5,y+h+8,22,w+4,rise,'marble',HALF_PI);
    p.roof(x,z+6,y+h+9,1.3,w-11,rise*0.72,'travertine',HALF_PI);
    for (const s of sides) p.truss([x+s*(w/2+3),z+7,y+h+8],[x,z+7,y+h+8+rise],2,2,ivory);
    if (ctx.hi) for(let j=0;j<2*n-1;j++) p.slab(x+(j-n+1)*pitch/2,z+5,y+h+3,2,2,2,'marble');
  }
  function windows(x,z,y,w,d,n,stories,step,frame=ivory) {
    const pitch=w/n;
    for(let i=0;i<n;i++) for(let j=0;j<stories;j++) {
      const u=x+pitch*(i-(n-1)/2),base=y+j*step;
      p.slab(u,z,base,pitch*0.48,d+1,step*0.58,(i+2*j)%4?'operaGlass':'windowAmber');
      if(ctx.hi) {
        p.slab(u,z,base-1.2,pitch*0.63,d+2.4,1.2,frame);
        p.slab(u,z,base,1,d+1.4,step*0.59,frame);
      }
    }
  }
  function cross(x,z,y) {
    p.slab(x,z,y,1.4,1.4,11,'gold');
    p.slab(x,z,y+6,7,1.4,1.4,'gold');
  }
  function lamp(x,z,y=12) {
    p.round(x,z,y,0.9,14,'ironDark',1.4);
    p.oval(x,z,y+16,2.6,2.6,3,'lanternWarm');
    dome(x,z,y+18,3,2,'ironDark');
  }
  return {...p, arch, dome, column, portico, windows, cross, lamp};
}

// The turntable closes the circular segment. The explorer expands the
// shoreline into the surrounding city and supplies the water surface.
function sea(ctx,mat) {
  const water=attachMesh(ctx,'forum-water-70',()=>{
    const shape=new Shape(), end=Math.asin(70/145);
    shape.absarc(0,0,0.145,PI+end,2*PI-end,false);
    shape.closePath();
    return new ShapeGeometry(shape,32).rotateX(-HALF_PI);
  },mat,0,0.013,0);
  water.userData.quayWater=true;
}

function potemkin(ctx,p) {
  // Each successive flight narrows towards the theatre. A single folded
  // surface preserves the fine treads without hundreds of drawables.
  const steps=terrainStrips(ctx,'potemkin_'+ctx.detail);
  let prev;
  function row(z,y,w) {
    const next=[[-w/1000,y/1000,z/1000],[w/1000,y/1000,z/1000]];
    steps.join(prev,next,['limestone']);
    prev=next;
  }
  let z=129,y=12,w=46;
  row(z,y,w);
  for(let i=0;i<10;i++) {
    const count=ctx.hi ? (i===0 || i===9 ? 20 : 19) : 5;
    for(let j=0;j<count;j++) {
      y+=2.7/count;
      row(z,y,w);
      w-=1.83/count;
      z-=6.7/count;
      row(z,y,w);
    }
    z-=2.1;
    row(z,y,w);
    for(const s of sides) {
      p.slab(s*(w+3),z+4.4,12,5,9,y-10,'travertine',-s*0.205);
      p.slab(s*(w+3),z+4.4,y+2,6,9.1,1.5,ivory,-s*0.205);
      if (i===0 || i===5 || i===9) p.lamp(s*(w+3),z+4.4,y+3.5);
    }
  }
  steps.finish();
}

function odesa(ctx) {
  const p=precinct(ctx,'olive');
  potemkin(ctx,p);
  // Long lateral galleries meet the curved entrance loggia of the
  // horseshoe auditorium. The fly tower rises beyond the main dome.
  p.slab(0,-61,12,113,63,103,'travertine');
  p.windows(0,-61,72,104,63,9,2,18);
  p.slab(0,-61,115,118,67,5,ivory);
  p.roof(0,-61,120,120,66,14,zinc);
  for(const s of sides) {
    p.slab(s*76,-30,12,51,87,74,'travertine');
    p.slab(s*76,-30,86,55,90,5,ivory);
    p.roof(s*76,-30,91,92,55,16,zinc,HALF_PI);
    p.windows(s*76,-30,24,45,87,4,3,20);
    for(let i=0;i<6;i++) {
      const z=-64+i*13;
      p.slab(102*s,z,24,2,7,15,i%3?'operaGlass':'windowAmber');
      p.slab(102*s,z,51,2,7,22,i%3?'windowAmber':'operaGlass');
      p.column(103*s,z-5.8,44,40,1.8);
    }
    for(const h of [20,43,80]) p.slab(s*76,-30,h,55,90,3,ivory);
    p.tree(s*83,57,12,'broadleaf',0.71);
    p.tree(s*97,26,12,'broadleaf',0.56);
  }
  p.round(0,-18,12,59,89,'travertine');
  for (const y of [39,62,95,101]) p.round(0,-18,y,63,4,ivory);
  for(let i=-5;i<=5;i++) {
    const a=i*0.25;
    const x=60*sin(a),z=-18+60*cos(a);
    p.slab(x,z,43,10,4,16,'operaGlass',a);
    p.arch(63*sin(a),-18+63*cos(a),43,15.8,19,5,ivory,a);
    p.slab(x,z,68,9,4,20,i%2?'windowAmber':'operaGlass',a);
    p.column(63*sin(a+0.125),-18+63*cos(a+0.125),65,30,2);
    if(ctx.hi) p.slab(x,z,88,12,7,2,ivory,a);
  }
  p.dome(0,-18,105,58,40,zinc);
  const count=ctx.hi?16:10;
  for(let j=0;j<count;j++) {
    const a=j*2*PI/count;
    const point=t=>[58.5*cos(t)*sin(a),-18+58.5*cos(t)*cos(a),105+40.5*sin(t)];
    for(let i=0;i<5;i++) p.truss(point(i*PI/10),point((i+1)*PI/10),1.4,1.4,'steel');
  }
  p.round(0,-18,144,8,7,'gold');
  p.dome(0,-18,151,8,9,'ironBronze');
  p.slab(0,43,12,58,9,27,'travertine');
  for(let i=-1;i<=1;i++) {
    p.slab(i*17,45,39,13,3,21,'archShadow');
    p.arch(i*17,47,39,17,26,5,'marble');
    p.slab(i*17,43,69,11,4,20,'windowAmber');
  }
  p.portico(0,49,65,4,15,29,15);
  // Crown of the entrance, with a gilded lyre and stone acroteria.
  for(const s of sides) {
    p.round(26*s,49,103,3,8,'limestone');
    p.oval(26*s,49,113,3,3,3,ivory);
  }
  addTorus(ctx,0.005,0.0012,5,12,'gold',0,0.111,0.057);
  p.slab(0,56,106,1.4,2,12,'gold');
}

function chisinau(ctx) {
  const p=precinct(ctx,'olive');
  p.slab(0,7,12,43,248,1.2,'travertine');
  p.slab(0,38,12,247,24,1.5,'limestone');
  // Nativity Cathedral: a dark drum and low dome on a white Greek-cross
  // plan, opening to the park through six columns.
  p.slab(-22,-47,12,96,68,56,'whitewash');
  p.slab(-22,-47,12,122,35,51,'marbleWarm');
  p.slab(-22,-47,68,102,73,4,ivory);
  p.roof(-22,-47,72,104,74,12,'slateRoof');
  p.portico(-22,-2,15,6,13,41,16);
  for(let i=0;i<4;i++) p.slab(-22,15-i*4,12,82-2*i,5,1+i,'limestone');
  p.windows(-22,-47,24,85,68,7,1,30);
  p.round(-22,-47,77,32,25,zinc);
  for(let j=0;j<14;j++) {
    const a=j*PI/7;
    p.slab(-22+32*sin(a),-47+32*cos(a),82,6,2,15,j%3?'glassSky':'windowAmber',a);
  }
  p.round(-22,-47,102,35,3,'ironDark');
  p.dome(-22,-47,105,34,25,zinc);
  p.round(-22,-47,130,4,5,'gold');
  p.cross(-22,-47,135);
  // Open bell stages, with a bronze bell suspended from each vault.
  // Narrower returns leave genuine sightlines through the four arches.
  const bx=53,bz=4;
  p.slab(bx,bz,12,51,51,3,'limestone');
  for(const [j,w,y,h] of [[0,41,15,30],[1,33,49,28],[2,25,81,22]]) {
    const edge=(w-5)/2;
    for(const s of sides) {
      p.arch(bx,bz+s*edge,y,w,h,5,ivory);
      p.arch(bx+s*edge,bz,y,w-10,h,5,ivory,HALF_PI);
      for(const t of sides) {
        p.column(bx+s*edge,bz+t*(edge+3),y,h-1,j===0?2:1.5,'marble');
        if(ctx.hi) p.slab(bx+s*(edge+3),bz+t*edge,y,2,3,h,'marble');
      }
    }
    p.slab(bx,bz,y+h-1,w+2,w+2,2,'travertine');
    p.slab(bx,bz,y+h+1,w+5,w+5,3,'marble');
    if(j) {
      p.round(bx,bz,y+16,1.2,h-15,'ironDark');
      p.round(bx,bz,y+8,3,9,'ironBronze',6);
      p.round(bx,bz,y+7,6,2,'gold',7);
      p.oval(bx,bz,y+6,1.8,1.8,2,'ironBronze');
    }
  }
  p.round(bx,bz,107,13,4,zinc,15);
  p.dome(bx,bz,111,13,14,zinc);
  p.round(bx,bz,125,2.5,3,'gold');
  p.cross(bx,bz,128);

  // Four ornate piers and paired columns carry the clock attic.
  for(const s of sides) {
    p.arch(0,86+14*s,13,47,34,9,'limestone');
    p.arch(19*s,86,13,28,34,9,'limestone',HALF_PI);
    for(const t of sides) {
      const x=19*s,z=86+14*t;
      p.slab(x,z,13,14,17,4,ivory);
      p.slab(x,z,42,13,16,3,cream);
      p.column(x,z+6*t,17,25,2.3,'marble');
      p.column(x+5*s,z,17,25,2.3,'marble');
      if(ctx.hi) {
        p.column(x-4*s,z+6*t,17,25,1.55,'marble');
        p.column(x+5*s,z-5*t,17,25,1.55,'marble');
      }
      p.slab(x+2*s,z+2*t,52,4,4,14,ivory);
    }
    p.slab(0,86+19*s,41,4,2,6,'marble');
    p.lamp(32*s,102);
  }
  for(const [y,w,d,h,stone] of [[45,51,40,3,ivory],[48,54,43,2,cream],
    [50,55,44,2,'marble'],[52,43,33,14,'whitewash'],[66,48,37,2,cream],
    [68,51,40,2,'marble'],[70,49,38,2,zinc]]) p.slab(0,86,y,w,d,h,stone);
  for(const s of sides) {
    const z=86+17*s;
    p.oval(0,z,59,6.3,1,6.3,'ironDark');
    addTorus(ctx,.006,.0006,4,18,'gold',0,.059,(z+s)*.001);
    p.truss([0,z+1.4*s,59],[-3,z+1.4*s,62],.8,.8,'gold');
    p.truss([0,z+1.4*s,59],[4,z+1.4*s,60],.8,.8,'gold');
    if(ctx.hi) {
      for(let i=0;i<12;i++) {
        const a=i*PI/6;
        p.slab(5*sin(a),z+1.2*s,58.6+5*cos(a),.6,.5,.9,ivory);
      }
      for(let i=-6;i<=6;i++) p.slab(i*3.8,86+20*s,47,1.5,2,2,'marble');
    }
  }

  // Parterres follow the two park axes. Keep the central promenade
  // open to the clock and the columned west front.
  for(const s of sides) {
    p.slab(88*s,2,12,38,41,1.1,'olive');
    p.slab(69*s,70,12,67,37,1.2,'emeraldLt');
    p.slab(58*s,95,12,47,10,1.3,'olive');
    p.slab(91*s,-39,12,25,57,1.3,'emeraldLt');
    for(const [x,z,scale] of [[100,-53,.84],[112,-16,.81],[99,16,.97],[93,65,.76],[54,-100,.88]]) {
      p.tree(x*s,z,13,'broadleaf',scale);
    }
    p.tree(67*s,86,13,'sakura',.56);
    p.lamp(64*s,46);
    // Rose beds and benches along the crosswalk.
    for(const x of [49,84]) {
      p.oval(x*s,61,14,13,6,3,'forestDark');
      if(ctx.hi) for(let i=-3;i<=3;i++) p.oval(x*s+3*i,61+2*sin(i*2),17,2.4,2.4,1.9,
        i%2?'cherryBlossom':'crimson');
    }
    if(ctx.hi) {
      p.slab(48*s,49,17,19,5,1.5,'woodWarm');
      p.slab(48*s,51,18,19,1.4,5,'woodWarm');
      for(const t of sides) p.slab(48*s+t*7,49,12,1.5,4,6,'ironDark');
      p.lamp(s*84,-9);
    }
  }
}

function tartu(ctx) {
  const p=precinct(ctx,'olive');
  p.slab(0,42,12,217,64,1.6,'graniteLt');
  p.slab(0,92,12,97,66,1.4,'limestone');
  // The university's six monumental columns front a pale, long building.
  // Emphasise the two lower storeys and the shorter row of attic windows.
  p.slab(0,-15,12,224,62,78,'whitewash');
  p.slab(0,-15,12,227,64,9,'graniteLt');
  p.slab(0,-15,90,230,66,4,'marble');
  p.roof(0,-15,94,233,67,22,'slateRoof');
  for (const x of [-88,-55,55,88]) {
    p.slab(x,-21,104,8,10,16,'limestone');
    p.slab(x,-21,120,10,12,2,'marble');
  }
  for(const s of sides) {
    // Returning wings leave an open quadrangle on the river side.
    p.slab(89*s,-62,12,41,42,68,'travertineLt');
    p.windows(89*s,-62,19,34,42,3,3,20);
    p.roof(89*s,-62,80,46,45,18,zinc,HALF_PI);
    for(let i=0;i<4;i++) {
      const x=s*(53+16*i);
      for (const [y,h] of [[23,17],[48,18],[74,9]]) {
        p.slab(x,-15,y,9,63,h,(i+y)%3?'operaGlass':'windowAmber');
        p.slab(x,-15,y-1,12,65,1.8,'marble');
        if(ctx.hi) {
          p.slab(x,-15,y,1,64,h,'whitewash');
          p.slab(x,-15,y+h*0.64,9,64,1,'whitewash');
        }
      }
      p.roof(x,18,67,4,13,3,'marble',HALF_PI);
      for(let j=0;j<3;j++) p.slab(s*112,i*14-36,25+j*21,2,7,13,'operaGlass');
    }
    for(const y of [42,71,87]) p.slab(s*79,-15,y,67,65,2,ivory);
    for(const x of [60,92]) p.lamp(x*s,46);
    p.tree(85*s,78,12,'broadleaf',0.94);
  }
  p.windows(0,-15,26,79,62,5,2,26);
  for(let i=0;i<7;i++) p.slab(0,57-i*4,13,104-i*2,5,1.6*(i+1),'limestone');
  p.slab(0,24,13,94,21,11,ivory);
  p.portico(0,32,24,6,15,63,19);
  p.oval(0,40,101,5,1,4,'museumBrass');
  for(let i=-2;i<=2;i++) {
    const x=i*15;
    p.slab(x,17,24,11,3,19,'woodDark');
    p.slab(x,19,40,10,2,4,'windowAmber');
  }
  // A bicycle rack, a characteristic detail of the university street.
  for(const x of [-42,-22]) {
    for(const s of sides) addTorus(ctx,0.004,0.00065,4,10,'ironDark',(x+s*6)/1000,0.018,0.077);
    p.truss([x-6,77,18],[x-1,77,24],1,1,'brick');
    p.truss([x-1,77,24],[x+6,77,18],1,1,'brick');
    p.truss([x-6,77,18],[x+6,77,18],1,1,'ironDark');
    p.truss([x+6,77,18],[x+5,77,26],1,1,'ironDark');
  }
}

function plovdiv(ctx) {
  const p=precinct(ctx,'olive');
  // A continuous fan of marble seats, split into wedges by radial stairs.
  // Each row shares its rear edge with the riser above, avoiding light gaps.
  const steps=terrainStrips(ctx,'plovdivSeating_'+ctx.detail);
  const flanks=terrainStrips(ctx,'plovdivFlanks_'+ctx.detail);
  const count=ctx.hi?24:14, cuts=ctx.hi?8:4;
  p.round(0,-12,12,56,2,'travertineLt');
  for(let sector=0;sector<7;sector++) {
    let last;
    for(let k=0;k<=cuts;k++) {
      const a=-PI/2+(sector+(k/cuts)*0.94+0.03)*PI/7;
      const point=(r,y)=>[r*sin(a)/1000,y/1000,(r*cos(a)-12)/1000];
      const profile=[point(49,12)], colors=[];
      for(let j=0;j<count;j++) {
        const y=15+46*j/count;
        profile.push(point(49+81*j/count,y),point(49+81*(j+1)/count,y));
        colors.push('travertine',j%5?'limestone':'marbleWarm');
      }
      profile.push(point(130,12));
      colors.push('travertine');
      if (k===0 || k===cuts) {
        for(let j=0;j<count;j++) {
          const r=49+81*j/count, h=15+46*j/count;
          const start=[point(r,12),point(r,h)];
          const end=[point(r+81/count,12),point(r+81/count,h)];
          flanks.join(start,end,['travertine'],k===0);
        }
      }
      steps.join(last,profile,colors);
      last=profile;
    }
    const a=-PI/2+sector*PI/7;
    p.truss([49*sin(a),49*cos(a)-12,14],[130*sin(a),130*cos(a)-12,59],4,4,'graniteLt');
  }
  steps.finish();
  flanks.finish();
  // Two restored registers of the scaenae frons, with uneven surviving
  // columns and isolated stone pediments above the three stage doors.
  p.slab(0,-45,12,195,41,14,'travertine');
  p.slab(0,-45,26,197,44,3,ivory);
  for (const [x,h] of [[-69,49],[0,72],[69,59]]) {
    p.slab(x,-58,29,41,12,h,'travertine');
    p.slab(x,-51,29,16,3,24,'archShadow');
    p.arch(x,-48,29,26,31,6,'marbleWarm');
    if (h>50) p.slab(x,-51,72,11,3,14,'operaGlass');
  }
  for(let i=-6;i<=6;i++) {
    const x=14*i, z=i%3?-34:-41;
    p.column(x,z,29,34,2.8);
    const short=i===-4||i===6;
    if (i!==-6 && i!==4) p.column(x,z,67,short?13:29,2.5);
    if (i<6) p.slab(x+7,-37,63,15,17,4,'limestone');
  }
  for (const x of [-22,20,64]) {
    p.slab(x,-37,96,30,17,4,'marble');
    p.roof(x,-37,100,15,30,8,ivory,HALF_PI);
  }
  // Bay windows overhanging the lower timber storey of Revival houses.
  for (const [x,z,color] of [[-72,-87,'pastelBlue'],[-22,-108,'ochrePlaza'],[36,-101,'roseStone'],[79,-84,'whitewash']]) {
    p.slab(x,z,12,33,26,47,'cocoaHill');
    p.windows(x,z,21,28,26,3,2,17);
    p.slab(x,z,59,39,31,25,color);
    p.windows(x,z,65,34,31,4,1,19);
    p.roof(x,z,84,43,36,12,'terracottaDk');
    for (const s of sides) p.slab(x+s*18,z,59,2,32,25,'woodDark');
  }
}

function zadar(ctx) {
  const p=precinct(ctx,'limestone');
  sea(ctx,'oceanDeep');
  // Seven lengths of the Sea Organ descend in a staggered rhythm to the
  // quay. The small slots in the paving are the air vents of the pipes.
  for(let i=0;i<7;i++) {
    const x=31*(i-3), n=5+Math.abs(i-3), d=30/n;
    for(let j=0;j<n;j++) {
      const h=15+(n-j-1)*1.7;
      p.slab(x,70-(n-j-0.5)*d,0,31,d+0.2,h,'marble');
    }
    for (const s of sides) p.slab(x+s*6,42,15+(n-1)*1.7,4,1.4,0.6,recess);
  }
  // St Donatus: broad ambulatory, three apses and a taller rotunda.
  const x=-33,z=-27;
  p.round(x,z,12,51,48,'travertineLt');
  p.round(x,z,60,54,2,'terracotta',54);
  addCone(ctx,0.054,0.029,24,'terracotta',-0.033,0.06,-0.027);
  p.round(x,z,68,32,39,'limestone');
  p.round(x,z,106,34,3,ivory);
  addCone(ctx,0.036,0.018,24,'terracottaDk',-0.033,0.109,-0.027);
  for(let i=0;i<16;i++) {
    const a=i*PI/8;
    p.slab(x+32*sin(a),z+32*cos(a),84,4,2,13,i%4?'archShadow':'windowAmber',a);
    p.slab(x+51*sin(a),z+51*cos(a),30,4,2,13,'archShadow',a);
    p.slab(x+51*sin(a+0.19),z+51*cos(a+0.19),12,4,4,46,'travertine',a+0.19);
  }
  for (let i=-1;i<=1;i++) {
    const u=x-46*cos(i*0.53),v=z+46*sin(i*0.53);
    p.round(u,v,12,15,37,'limestone');
    addCone(ctx,0.017,0.014,12,'terracotta',u/1000,0.049,v/1000);
  }
  // Campanile of St Anastasia, with progressively more open upper tiers.
  const u=47,v=-62;
  p.slab(u,v,12,31,31,74,'travertineLt');
  for(let j=0;j<3;j++) {
    const y=86+j*22;
    p.slab(u,v,y,33,33,3,'marble');
    for(const s of sides) for (let i=0;i<j+2;i++) {
      const pitch=28/(j+2),dx=(i-(j+1)/2)*pitch;
      p.arch(u+dx,v+s*13,y+3,pitch,19,4,ivory);
      p.arch(u+s*13,v+dx,y+3,pitch,19,4,ivory,HALF_PI);
    }
  }
  p.slab(u,v,152,35,35,4,'marble');
  addPyramid(ctx,0.017,0.041,zinc,u/1000,0.156,v/1000);
  p.cross(u,v,196);
  p.slab(58,-87,12,80,27,44,'travertine');
  p.roof(58,-87,56,84,30,17,'terracotta');
  for (let i=0;i<5;i++) {
    p.column(25+i*19,16,12,[52,12,21,9,33][i],4,'travertineLt');
    p.slab(25+i*19,-7,12,13,15,3,'graniteLt');
  }
}

function hanoi(ctx) {
  const p=precinct(ctx,'travertineLt');
  sea(ctx,'turquoise');
  // Narrow merchant houses, shaded balconies, vertical signboards and
  // projecting striped awnings along the north end of the lake.
  const paint=['ochrePlaza','pastelBlue','whitewash','roseStone','sandLight','pastelCoral'];
  for(let i=-4;i<=4;i++) {
    const x=i*24,z=-68+i*i*1.8, levels=2+(i+5)%3;
    const top=33+levels*19;
    p.slab(x,z,12,23.8,47,top-12,paint[(i+4)%6]);
    p.slab(x,z+24,12,18,2,17,'woodDark');
    for (let j=0;j<levels;j++) {
      const y=33+j*19;
      for(const s of sides) p.slab(x+s*5,z,y,7,48,14,(j+i+s)%3?'operaGlass':'windowAmber');
      p.slab(x,z+27,y,24,9,2,ivory);
      p.slab(x,z+31,y+7,23,1.2,1.6,'ironDark');
      for(const s of sides) p.slab(x+10*s,z+31,y,1.2,1.2,8,'ironDark');
      if(ctx.hi) for(let k=-2;k<=2;k++) p.slab(x+k*3,z+31,y,0.8,0.8,7,'ironDark');
    }
    p.slab(x,z,top,25,50,3,ivory);
    if(i%2) p.roof(x,z,top+3,49,24,10,'terracottaDk',HALF_PI);
    else p.slab(x,z-8,top+3,16,20,9,'whitewash');
    for(let j=-2;j<=2;j++) p.slab(x+j*4,z+29,28,4,12,2,j%2?'marbleWarm':i%2?'vermilion':'emerald');
    p.slab(x+10,z+34,30,5,3,20,i%3?'crimson':'cobalt');
    for(let j=0;j<3;j++) p.slab(x+10,z+36,34+j*5,3,1,2,'windowAmber');
  }
  p.slab(0,59,0,236,22,15,'graniteLt');
  p.slab(0,67,15,232,6,2,'limestone');
  // The puppet pavilion uses raised eaves, a two-tier roof and bamboo
  // blinds across the water stage. Lanterns hang below the outer beams.
  function eaves(x,z,y,w,d,h) {
    p.roof(x,z,y,w,d,h,'terracottaDk');
    p.slab(x,z,y+h-1,w+4,3,3,'gold');
    for(const s of sides) {
      for(const t of sides) {
        p.truss([x+s*w*0.31,z+t*d/2,y],[x+s*w*0.51,z+t*d/2,y+6],3,3,'terracotta');
        p.truss([x+s*w*0.51,z+t*d/2,y+6],[x+s*w*0.54,z+t*d/2,y+12],2,2,'gold');
      }
      p.truss([x+s*w*0.43,z,y+h],[x+s*w*0.53,z,y+h+6],2.5,2.5,'gold');
    }
  }
  p.slab(-14,21,15,86,4,47,'crimson');
  for(let j=-8;j<=8;j++) p.slab(-14+4*j,26,16,3.4,3,37,j%2?'woodWarm':'cocoaHill');
  for(const x of [-56,-39,11,28]) {
    p.round(x,57,15,3,47,'vermilion');
    p.round(x,57,56,5,6,'gold');
  }
  p.slab(-14,57,53,95,5,8,'crimson');
  p.slab(-14,57,59,102,7,3,'gold');
  eaves(-14,40,62,109,51,18);
  p.slab(-14,40,76,60,24,13,'vermilion');
  p.windows(-14,40,77,55,24,8,1,12);
  eaves(-14,40,89,77,38,15);
  for(const x of [-56,-39,11,28]) {
    p.slab(x,65,46,1,1,14,'gold');
    p.oval(x,65,46,4,4,6,'lanternWarm');
    p.slab(x,65,37,1,1,4,'vermilion');
  }
  for (const s of sides) {
    p.tree(91*s,18,12,'tropical',0.93);
    p.lamp(101*s,54,15);
    p.lamp(69*s,54,15);
  }
  // Floor and piers remain on the embankment. Lower the figures and
  // ripples with the lake surface when the explorer takes over.
  const first=ctx.group.children.length;
  for (const [x,z,coat] of [[-46,88,'emerald'],[-17,102,'vermilion'],[10,85,'gold']]) {
    p.oval(x,z,16,6,5,7,coat);
    p.oval(x,z,25,4,4,4,'ochrePlaza');
    addCone(ctx,0.007,0.004,10,'sandLight',x/1000,0.028,z/1000);
    for(const s of sides) p.truss([x+s*4,z,20],[x+s*9,z,23+s*3],2.5,2.5,coat);
    addTorus(ctx,0.011,0.00065,4,16,'waterFoam',x/1000,0.0134,z/1000,HALF_PI).scale.y=0.53;
  }
  // Turtle Tower occupies its own low, tree-fringed islet in Sword Lake.
  p.oval(68,98,13,35,16,5,'olive');
  p.slab(68,98,16,38,21,3,'graniteLt');
  for (let j=0;j<2;j++) {
    const w=33-6*j,y=19+j*11;
    p.slab(68,98,y,w-3,14,10,'archShadow');
    for(let i=-1;i<=1;i++) p.arch(68+i*w/3,106,y,w/3,10,2.5,'limestone');
    p.slab(68,98,y+10,w+3,20,1.7,'travertineLt');
  }
  p.slab(68,98,41,14,12,8,'limestone');
  p.slab(68,104,41,5,1,6,'archShadow');
  addPyramid(ctx,0.009,0.007,'slateRoof',0.068,0.049,0.098);
  p.tree(44,98,15,'tropical',0.29);
  for(const mesh of ctx.group.children.slice(first)) mesh.userData.quayBoat=true;
}

export const builders = {
  odesa_opera:odesa, chisinau_park:chisinau, tartu_university:tartu,
  plovdiv_theatre:plovdiv, zadar_forum:zadar, hanoi_lake:hanoi
};

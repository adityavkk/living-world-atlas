import { addArchedWall, addCone, addCyl, addDome } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

const { sin, cos, hypot, PI } = Math;
const sides = [-1, 1];
const point = (x, z, y) => [x/1000, y/1000, z/1000];

// The excavated Round and Square Halls are read against the larger broken
// curtain. Sweep a battered wall with an eroded core along each trench.
export function oldNisa(ctx) {
  const p = waterside(ctx);
  addCyl(ctx, .132, .146, .037, 32, 'sandstone', 0, .012, 0).userData.earthwork = true;
  const earth = terrainStrips(ctx, 'nisaExcavations_' + ctx.detail);
  const floor = 49;
  function wall(path, width, outer = false) {
    let last;
    for (let i=1; i<path.length; i++) {
      const [a,b,h0] = path[i-1], [c,d,h1] = path[i];
      const length = hypot(c-a,d-b);
      const n = Math.ceil(length / (ctx.hi ? 4 : 8));
      for (let j=last ? 1 : 0; j<=n; j++) {
        const t = j/n, x = a+(c-a)*t, z = b+(d-b)*t;
        const u = outer ? x/hypot(x,z) : (d-b)/length;
        const v = outer ? z/hypot(x,z) : (a-c)/length;
        const weather = sin(1.4*x+0.61*z) + 0.68*sin(.33*x-.42*z);
        const buttress = outer ? Math.max(0, cos(.179*length*t+i))**2 : 0;
        const h = Math.max(2,h0+(h1-h0)*t+weather*(outer ? 2 : .6)+buttress*6);
        const w = width*(1+weather*.056);
        const at = (r,y) => point(x+u*r,z+v*r,floor+y);
        const row = [
          at(w+buttress*6,-2), at(w*.75+buttress*6,h*.21),
          at(w*.49+buttress*5,h*.79), at(w*.32+buttress*4,h),
          at(-w*.28,h-0.6), at(-w*.48,h*.72), at(-w*.72,-1)
        ];
        const colors=['sandstone','adobe','sandstone','sandLight','sandstone','adobe'];
        // Carry the eroded ends down into the excavation floor so a view
        // through the entrances cannot see a hollow or a single-sided cut.
        if (!last || (i===path.length-1 && j===n)) {
          const run=(last ? 1 : -1)*Math.min(width*.6, h*.4);
          const foot=row.map(([px,,pz])=>[px+(c-a)/length*run/1000,.048,pz+(d-b)/length*run/1000]);
          if (last) earth.join(row,foot,colors);
          else earth.join(foot,row,colors);
        }
        earth.join(last,row,colors);
        last=row;
      }
    }
  }
  wall([[-12,104,10],[-48,84,6],[-91,58,21],[-98,9,26],[-95,-23,16],
    [-99,-59,35],[-76,-65,21],[-36,-72,37],[-22,-73,23],[28,-80,31],
    [46,-83,14],[68,-87,32],[92,-25,19],[104,28,27],[70,60,7],[37,83,15],[12,102,10]],13,true);

  // Cut-away room walls stop short at the doorways. Keep the low southern
  // court open so visitors can see the four surviving column foundations.
  function court(x,z,r,h) {
    p.slab(x,z,floor,2*r,2*r,1,'sandLight');
    wall([[x-r+8,z+r,4],[x-r,z+r,7],[x-r,z,h*.7],[x-r,z-r,h],
      [x+4,z-r,h*.66],[x+r,z-r,h*.93],[x+r,z+r,5],[x+8,z+r,4]],5);
    wall([[x-8,z+r,3],[x-r+6,z+r,4]],4);
  }
  court(39,11,33,24);
  for (const s of sides) for (const t of sides) {
    const x=39+s*15,z=11+t*15;
    p.slab(x,z,50,13,13,2,'travertine');
    p.slab(x,z,52,11,11,1.5,'limestone');
    p.round(x,z,53.5,4.6,1.5,'travertineLt',5.5);
    p.round(x,z,55,4,1.2,'marbleWarm',4.6);
    p.round(x,z,56,3.5,t>0 ? 2 : 8+s*3,'limestone',4);
    if(ctx.hi) {
      const rim=t>0?58:64+s*3;
      p.rock(x+1,z-1,rim,2.6,2.3,1.3,'travertineLt');
      for(const side of sides) p.slab(x+side*5,z,52,1,11,1,'marbleWarm');
    }
  }
  court(-44,9,30,18);
  const circle=[];
  for (let i=1; i<32; i++) {
    const a=-i*PI/16;
    circle.push([-44+sin(a)*21,9+cos(a)*21,13-7*cos(a)+sin(4*a)]);
  }
  wall(circle,4);
  // Low surviving plinths line the Round Hall. Keep the exposed floor
  // and doorway clear so the circular plan reads from the lower view.
  for(let i=1;i<12;i++) {
    const a=i*PI/6;
    p.slab(-44+17*sin(a),9+17*cos(a),50,5,4,3+i%3,'adobe',a);
  }
  if(ctx.hi) {
    for(let i=0;i<14;i++) {
      const x=25+(i%5)*7,z=6+Math.floor(i/5)*6;
      p.slab(x,z,50,6.7,5.6,.4+(i%3)*.15,i%3?'travertine':'sandstone');
    }
    // Shielded amber path markers at the entrance to the excavation.
    for(const s of sides) for(const z of [49,79,98]) {
      const x=s*(z===49?6:9);
      p.round(x,z,49,1.3,2.5,'ironBronze');
      p.round(x,z,51.5,1,1,'lanternWarm');
      p.round(x,z,52.5,1.2,.4,'ironDark');
    }
  }
  for (let j=0; j<2; j++) {
    const x=-76+81*j;
    wall([[x,-26,11],[x,-56,23],[x+62,-56,18],[x+62,-32,7]],5);
    for(let k=1;k<5;k++) {
      const u=x+k*12;
      wall([[u,-56,15],[u,-33+3*cos(k*3.2),8]],3.8);
    }
    wall([[x,-30,9],[x+39,-30,6]],4);
  }
  for (let i=-2;i<=2;i++) {
    const x=17*i;
    wall([[x,51,8],[x,67,5],[x+13,67,4]],3);
  }
  earth.finish();
  // Talus accumulates along the feet of the exposed walls.
  for(let i=0;i<(ctx.hi ? 90 : 31);i++) {
    const x=sin(i*2.4)*(81+4*cos(i)),z=cos(i*2.4)*(71+6*sin(i*3));
    if (z>0 && Math.abs(x)<11) continue;
    const size=1.2+2.6*(.5+.5*sin(i*8));
    p.rock(x,z,49.5,size*1.4,size,size*.8,i%3?'sandstone':'adobe');
  }
}

// Cut alternating shelves and deep overhangs into a single sandstone scarp.
// The profile doubles back to form a shaded cave band partway up the face.
export function bandiagara(ctx) {
  const p=waterside(ctx);
  const cliff=terrainStrips(ctx,'dogonEscarpment_'+ctx.detail);
  const n=ctx.hi ? 74 : 42;
  let last;
  const brow=x=>7*sin(x*.099)+3*cos(.26*x)+.001*x*x;
  for (let j=0;j<=n;j++) {
    const x=128*(1-2*j/n), bend=brow(x);
    const end=Math.max(0,(Math.abs(x)-100)/28);
    const h=Math.max(134,171+13*sin(.064*x)+9*cos(.126*x)-37*end);
    const back=-101+43*(x/128)**2;
    const at=(z,y)=>point(x,z,y);
    const shelf=61+4*sin(.097*x);
    const row=[at(bend+29,9),at(bend+15,41),at(bend+9,shelf),
      at(bend-10,shelf+2),at(bend-17,shelf+21),at(bend-14,shelf+32),
      at(bend+3,shelf+40),at(bend+4,shelf+46),at(bend-4,h-20),
      at(bend-2,h-16),at(bend-9,h-6),at(bend-13,h),
      at(back+20,h-4),at(back+6,h*.57),at(back,9)];
    cliff.join(last,row,['adobe','cocoaHillLt','sandstone','woodDark','cocoaHill','cocoaHillLt',
      'sandstone','adobe','roseStone','adobe','sandstone','ochrePlaza','adobe','cocoaHillLt']);
    if (j===0 || j===n) {
      const base=row.map((_,k)=>point(x,33-7.5*k,8));
      cliff.join(base,row,Array(14).fill('adobe'),j===n);
    }
    last=row;
  }
  cliff.finish();
  for (let i=-6;i<=6;i++) {
    const x=16*i, z=brow(x)-5, y=60+4*sin(.097*x);
    p.slab(x,z,y-3,14,15,17+i%3,'adobe');
    p.slab(x,z+8,y+3,4,2,6,'archShadow');
    if(ctx.hi) {
      p.slab(x,z+8,y+9,7,2,1.5,'woodDark');
      p.rock(x,z,y+14+i%3,9,8,4,'sandstone');
    }
  }
  // Stepped compounds and raised, straw-capped granaries.
  const granary=(x,z,y,r,h)=>{
    for(const s of sides) p.slab(x+s*r*.5,z,y,3,r,6,'cocoaHill');
    p.slab(x,z,y+5,2*r,2*r,h,'adobe');
    p.slab(x,z+r,y+h-5,5,2,7,'woodDark');
    p.round(x,z,y+h+4,r*1.31,3,'woodWarm');
    addCone(ctx,r*.00146,.019,ctx.hi?12:7,'ochrePlaza',x/1000,(y+h+7)/1000,z/1000);
    p.round(x,z,y+h+24,1.4,5,'woodDark');
    if(ctx.hi) for(let i=0;i<8;i++) {
      const a=i*PI/4;
      p.truss([x+r*1.47*sin(a),z+r*1.47*cos(a),y+h+7],[x,z,y+h+26],1,1,'sandLight');
    }
  };
  for (const [x,z,h] of [[-88,48,36],[-30,35,48],[13,36,30],[75,49,45],[-50,82,26],[41,91,22]]) {
    p.slab(x,z,12,38,33,h,'adobe');
    p.slab(x,z,12+h,40,35,4,'sandstone');
    p.slab(x,z+17,12,8,3,16,'woodDark');
    for(const s of sides) {
      p.slab(x+s*11,z,h,5,35,7,'archShadow');
      p.slab(x+s*18,z,16+h,3,34,5,'adobe');
    }
    if(ctx.hi) for(let j=-2;j<=2;j++) p.slab(x+j*8,z,h+9,2,40,2,'woodDark');
    if(h>34) granary(x-4,z,16+h,8,16);
  }
  for(const [x,z,r,h] of [[-103,79,10,19],[-74,89,8,25],[51,58,9,27],[6,77,10,23],[88,83,11,19],[-24,105,8,16]])
    granary(x,z,12,r,h);
  for(const [x,z,h] of [[-16,54,50],[63,67,47]]) {
    for(const s of sides) p.truss([x+s*4,z+15,12],[x+s*4,z-3,h+16],1.8,2,'woodDark');
    for(let i=0;i<7;i++) p.slab(x,z+13-2.4*i,17+(h-1)*i/7,10,2,2,'woodWarm');
  }
  p.tree(108,31,12,'acacia',.95);
  p.tree(-12,77,12,'acacia',.65);
}

// The lane climbs between staggered terraces, opening out to a belvedere
// and the white domes at the top of the village.
export function sidiBouSaid(ctx) {
  addCyl(ctx,.144,.149,.012,28,'limestone');
  const p=waterside(ctx);
  for(let i=0;i<24;i++) {
    const x=6*sin(i*.26);
    p.slab(x,116-i*7,12,34,7.5,2.5*(i+1),i%3?'limestone':'marbleWarm');
  }
  const house=(x,z,w,d,base,h,style)=>{
    const front=z+d/2, top=base+h;
    if(base>12) p.slab(x,z,12,w+2,d+3,base-12,'limestone');
    p.slab(x,z,base,w,d,h,'whitewash');
    p.slab(x,z,top-3,w+3,d+3,3,'marbleWarm');
    for(const s of sides) {
      p.slab(x,z+s*(d/2-1),top,w,2,5,'whitewash');
      p.slab(x+s*(w/2-1),z,top,2,d-3,5,'whitewash');
      for(const y of h>50?[base+6,top-20]:[top-20]) {
        p.slab(x,z+s*9,y,w+2,8,12,'cobalt');
        if(ctx.hi) p.slab(x,z+s*9,y-2,w+4,10,2,'marble');
      }
    }
    const door=x+(style%2?-.18:.18)*w;
    p.slab(door,front+1,base,14,3,21,'cobalt');
    addArchedWall(ctx,.023,.025,.004,.014,.021,'marbleWarm',door/1000,base/1000,(front+3)/1000);
    if(ctx.hi) {
      p.slab(door,front+2.6,base,1,1,19,'slateRoof');
      for(const s of sides) {
        p.oval(door+3*s,front+3,base+10,1.2,.7,1.3,'gold');
        for(let i=0;i<4;i++) p.slab(door+5*s,front+2.7,base+3+4*i,1,1,1,'ironDark');
      }
    }
    const count=h>50 ? 2 : 1;
    for(let j=0;j<count;j++) {
      const u=count===1?2*x-door:x+(j-.5)*w*.46;
      const y=top-20;
      p.slab(u,front+1,y,10,3,12,'cobalt');
      p.slab(u,front+3,y+1,7,2,10,style===2?'windowAmber':'operaGlass');
      if(ctx.hi) {
        p.slab(u,front+4,y,1.3,2,12,'cobalt');
        p.slab(u,front+4,y+6,8,2,1.3,'cobalt');
        p.slab(u,front+2,y-2,14,6,2,'cobalt');
      }
    }
    if(style===1) {
      // Projecting blue lattice balcony.
      p.slab(x,front+5,top-25,w*.83,12,3,'cobalt');
      p.slab(x,front+5,top-7,w*.87,13,2,'cobalt');
      for(let j=-4;j<=4;j++) p.slab(x+w*j*.095,front+10,top-22,1.5,2,16,'cobalt');
      p.slab(x,front+10,top-14,w*.8,2,2,'cobalt');
    } else if(style===2) {
      for (const s of sides) for (const t of sides)
        p.slab(x+s*13,z+t*12,top,2,2,17,'cobalt');
      for (let j=-3;j<=3;j++) p.slab(x+j*5,z,top+16,3,32,2,j%2?'whitewash':'cobalt');
      for (const t of sides) p.slab(x,z+t*12,top+14,32,2,2,'cobalt');
    }
    if(style===0 || style===1) {
      // Cascading bougainvillea growing over the parapet.
      const side=Math.sign(x);
      for (let j=0;j<8;j++) {
        const u=x+side*(w/2-3-Math.max(0,3-j)*5),y=top+5-Math.max(0,j-3)*5;
        p.rock(u,front+3,y,6,4,6,'forestDark');
        p.rock(u+2*sin(j),front+6,y+2*cos(j),5,3,4,j%3?'coralPink':'violetBloom');
      }
    }
  };
  // Back terraces, shrine, and small square lantern tower.
  p.slab(-4,-76,12,123,54,60,'whitewash');
  p.slab(-4,-76,72,127,57,3,'marbleWarm');
  for(const [x,r] of [[-31,22],[11,15]]) {
    p.slab(x,-75,75,2*r+3,2*r+3,24,'whitewash');
    addDome(ctx,r/1000,.96,ctx.hi?20:10,7,'marble',x/1000,.099,-.075);
    p.round(x,-75,97+r,1.1,8,'gold');
  }
  p.slab(42,-74,75,25,26,67,'whitewash');
  for(const s of sides) {
    p.slab(42+5*s,-74,120,5,28,15,'cobalt');
    p.slab(42,-74+s*5,120,27,5,15,'cobalt');
  }
  p.slab(42,-74,140,30,31,4,'cobalt');
  p.slab(42,-74,144,16,16,16,'marble');
  addDome(ctx,.009,1,10,5,'whitewash',.042,.16,-.074);
  p.round(42,-74,168,1,10,'gold');
  house(-86,-56,39,53,48,48,2);
  house(85,-43,43,47,43,42,0);
  house(-37,-24,48,48,50,57,1);
  house(31,-20,47,53,52,36,3);
  house(-89,-5,47,45,25,52,0);
  house(83,5,50,44,28,41,2);
  house(-41,32,45,52,32,52,2);
  house(46,33,41,45,31,55,1);
  house(-81,47,34,50,12,42,3);
  house(-34,79,39,39,12,40,0);
  house(38,81,37,38,12,39,3);
  p.tree(79,71,12,'palm',1.3);
  p.tree(-111,51,12,'cypress',1.11);
  p.tree(-93,86,12,'cypress',.78);
  p.tree(108,-38,12,'cypress',1.35);
  p.tree(102,33,12,'cypress',.88);
}

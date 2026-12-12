import { addArchedWall, addCone, addCyl } from './primitives.js';
import { waterside } from './waterside-parts.js';

const sides=[-1,1];
const pale='marbleWarm', dark='woodDark', rust='terracottaDk';

// The corner works project in plan beyond the curtain walls. Their wider
// foot carries a lighter stone coping and small ochre sentry boxes.
function amura(ctx,p) {
  const stone='adobe', x=40,z=-24;
  p.slab(x,z,14,109,91,3,'sandLight');
  p.slab(x,z-46,14,113,13,33,stone);
  p.slab(x,z-46,47,113,14,3,'travertine');
  for(const s of sides) {
    p.slab(x+s*54,z,14,14,98,33,stone);
    p.slab(x+s*54,z,47,16,98,3,'travertine');
    p.slab(x+s*35,z+47,14,42,14,33,stone);
    p.slab(x+s*35,z+47,47,42,16,3,'travertine');
    p.slab(x+s*35,z+54,16,42,5,8,'roseStone');
    for(const t of sides) {
      const X=x+55*s, Z=z+46*t;
      addCyl(ctx,.020,.026,.036,4,'roseStone',X*.001,.014,Z*.001);
      addCyl(ctx,.021,.022,.003,4,pale,X*.001,.05,Z*.001);
      addCyl(ctx,.017,.018,.002,4,'adobe',X*.001,.053,Z*.001);
      const a=X+8*s,b=Z+6*t;
      p.round(a,b,53,5,13,'sandstone');
      p.slab(a,b,58,2,11,5,'operaGlass');
      p.round(a,b,65,6,2,pale);
      addCone(ctx,.007,.006,8,rust,a*.001,.067,b*.001);
    }
  }
  // Recessed arched gate and double doors with a white pediment.
  addArchedWall(ctx,.029,.039,.019,.017,.025,'travertineLt',.040,.014,.023);
  p.slab(40,16,14,19,2,26,'emerald');
  p.slab(40,17,14,1,1,24,dark);
  for(const s of sides) {
    p.slab(40+s*11,33,14,3,3,38,pale);
    p.slab(40+s*11,33,15,5,5,6,'travertine');
    p.slab(40+s*4,18,22,1,1,2,'gold');
  }
  p.slab(40,23,52,34,23,3,pale);
  p.roof(40,24,55,20,33,7,pale,Math.PI/2);
  p.slab(40,33,43,11,1.3,6,'ochrePlaza');
  p.slab(40,-44,16,72,25,36,'ochrePlaza');
  p.roof(40,-44,52,77,31,12,'terracotta');
  for(let i=-3;i<=3;i++) p.slab(40+i*10,-31,28,5,2,14,i%2?'emerald':'windowAmber');
  p.tree(9,-10,17,'palm',1.05);
  p.tree(71,-12,17,'palm',.83);
  p.round(34,3,17,.9,80,'ironDark');
  p.slab(39,3,83,9,1,14,'crimson');
  p.slab(52,3,90,17,1,7,'gold');
  p.slab(52,3,83,17,1,7,'emerald');
  p.oval(39,3,90,2,.9,2,'pitchTar');
}

function townhouse(ctx,p,x,z,w,h,wall,shutters,roof) {
  const y=h+14, bays=Math.round(w/14), pitch=w/bays;
  p.slab(x,z,14,w,35,h,wall);
  p.slab(x,z+2,35,w+2,53,3,pale);
  p.slab(x,z+3,y-2,w+3,53,3,pale);
  p.roof(x,z+3,y+1,w+5,56,13,roof);
  p.slab(x,z+28,44,w,1.3,1.5,shutters);
  for(let j=0;j<bays;j++) {
    const X=x+(j+.5-bays/2)*pitch;
    addArchedWall(ctx,pitch*.001,.021,.005,pitch*.00071,.018,pale,X*.001,.014,(z+25)*.001);
    p.slab(X,z+18,14,8,1.5,17,dark);
    p.slab(X,z+18,39,6.3,2,h-30,j%2?'windowAmber':'operaGlass');
    for(const s of sides) {
      p.slab(X+s*4.5,z+18.8,39,2.4,1.3,h-30,shutters);
      if(ctx.hi) p.slab(X+s*2.8,z+28,38,1,1,7,shutters);
    }
    p.slab(X-pitch/2,z+28,38,1.8,1.8,h-25,pale);
  }
  p.slab(x+w/2,z+28,38,1.8,1.8,h-25,pale);
  for(const s of sides) for(const t of sides) {
    p.slab(x+s*w/2,z+9*t,21,1.5,7,10,'operaGlass');
    p.slab(x+s*w/2,z+9*t,42,1.5,7,h-34,shutters);
  }
}

export function bissauVelho(ctx) {
  const p=waterside(ctx);
  amura(ctx,p);
  // Staggered, shuttered gallery houses lead into a little feira.
  townhouse(ctx,p,-58,-82,46,44,'pastelCoral','verdigris',rust);
  townhouse(ctx,p,-87,-21,56,54,'ochrePlaza','emerald','terracotta');
  townhouse(ctx,p,-93,39,43,41,'pastelBlue','slateBlue',rust);
  p.slab(-40,13,14,15,107,1,'limestone');
  p.slab(-8,64,14,80,15,1,'limestone');
  for(const [i,x,z] of [[0,-34,87],[1,-7,87],[2,89,56]]) {
    const mat=['crimson','emerald','ochrePlaza'][i];
    p.slab(x,z,14,22,10,7,'woodWarm');
    for(const s of sides) p.round(x+s*10,z,14,.9,23,dark);
    for(let j=-2;j<=2;j++) {
      p.roof(x+5*j,z,36,5,19,5,j%2?pale:mat);
      p.oval(x+4*j,z,22,2,3,2,j%2?'savannaGrass':'terracotta');
    }
  }
  p.tree(62,85,14,'palm',.73);
  p.tree(-68,91,14,'tropical',.77);
  // Carved gumbe drums at the edge of the square.
  for(const [x,z] of [[-11,36],[0,41],[2,30]]) {
    p.round(x,z,14,3,5,'woodWarm',4.5);
    p.round(x,z,19,5,6,dark,3);
    p.round(x,z,25,5.2,1,'sandLight');
    if(ctx.hi) for(const s of sides) p.truss([x,z+3,19],[x+3*s,z+4,25],.8,.8,'gold');
  }
}

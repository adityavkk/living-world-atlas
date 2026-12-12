import { addCyl, addDome, addPyramid, addTorus } from './primitives.js';
import { terrainStrips } from './nature-relief.js';
import { portal, sides, stairs } from './architecture-details.js';
import { waterside } from './waterside-parts.js';

const { cos,sin,PI }=Math;
const point=(x,z,y)=>[x/1000,y/1000,z/1000];

export function sainteAnne(ctx) {
  const p=waterside(ctx), x=-18;
  const clay='terracottaDk', plaster='travertineLt';
  addCyl(ctx,.145,.15,.014,32,'sandLight');
  p.slab(x,-11,14,95,177,32,clay);
  p.slab(x,-11,44,99,179,4,plaster);
  // Spear-point profile of the ceramic roof. Separate tile courses sit
  // between reinforced ribs and flare gently over the paired side aisles.
  const vault=terrainStrips(ctx,'sainteAnne_'+ctx.detail);
  const steps=ctx.hi ? 18 : 10;
  function at(t) {
    return [53*(1-t**1.5),46+102*t-5*sin(PI*t)];
  }
  for(const s of sides) {
    let prev;
    for(let j=0;j<=steps;j++) {
      const [w,y]=at(j/steps);
      const row=[];
      for(let k=0;k<=18;k++) row.push(point(x+s*w,-103+k*10.25,y));
      const tile=j%5===0 ? 'forestDark' : 'emerald';
      vault.join(prev,row,Array(18).fill(tile),s>0);
      prev=row;
    }
    for(let i=0;i<=8;i++) {
      const z=79-i*22;
      p.slab(x+s*46,z,14,9,4,34,plaster);
      p.slab(x+s*49,z,14,7,5,7,'adobe');
      if(i<8) {
        p.slab(x+s*48,z-11,21,2,13,20,i%3?'operaGlass':'windowAmber');
        p.slab(x+s*49,z-11,21,2,1.5,21,clay);
      }
      for(let j=0;j<6;j++) {
        const [a,h]=at(j/6), [b,k]=at((j+1)/6);
        p.truss([x+s*a,z,h],[x+s*b,z,k],2.4,2.4,'forestDark');
      }
    }
  }
  vault.finish();
  p.slab(x,-11,146,3,188,4,'emerald');
  // Fan the front and rear glazing from the springing line to the ridge.
  for(const end of sides) {
    const z=end>0?79:-101;
    const tympanum=terrainStrips(ctx,'basilicaGlass'+end+'_'+ctx.detail);
    let prev;
    for (let i=0;i<=steps;i++) {
      const [w,y]=at(.997*i/steps);
      const row=[point(x-w,z,y),point(x+w,z,y)];
      tympanum.join(prev,row,[end>0?'operaGlass':'terracottaDk'],end<0);
      prev=row;
    }
    tympanum.finish();
    for(let i=-5;i<=5;i++) {
      const span=i*8, t=(1-Math.abs(span)/53)**(2/3);
      const [,y]=at(t);
      p.slab(x+span,z+end,46,2,3,y-46,plaster);
    }
    for(const s of sides) for(let j=0;j<9;j++) {
      const [a,h]=at(j/9),[b,k]=at((j+1)/9);
      p.truss([x+s*a,z+2*end,h],[x+s*b,z+2*end,k],5,4,plaster);
    }
  }
  for(let i=-2;i<=2;i++) {
    const w=i===0?20:16;
    portal(ctx,(x+i*17)/1000,.014,.079,w/1000,i===0?.045:.033,plaster,true,i?'woodDark':'windowAmber');
  }
  p.slab(x,88,61,3,4,40,'gold');
  p.slab(x,88,89,23,4,3,'gold');
  // Open belfry framed by four cream concrete fins, with a needle spire.
  const tx=59,tz=54;
  p.slab(tx,tz,14,33,33,101,'adobe');
  for(const s of sides) {
    p.slab(tx+s*16,tz,44,2,7,71,'archShadow');
    p.slab(tx,tz+s*16,44,7,2,71,'archShadow');
    for(const t of sides) p.truss([tx+s*20,tz+t*20,14],[tx+s*11,tz+t*11,153],6,6,plaster);
  }
  for(const y of [115,127,139,151]) p.slab(tx,tz,y,30,30,3,plaster);
  p.round(tx,tz,115,6,38,'ironBronze');
  addPyramid(ctx,.018,.057,'emerald',.059,.154,.054);
  p.slab(tx,tz,209,1.4,1.4,13,'gold');
  p.slab(tx,tz,217,8,1.4,1.5,'gold');
  for(const [x,z] of [[-101,17],[-91,-47],[86,-69],[65,-15],[104,39]]) p.tree(x,z,14,'palm',.97);
}

// Copper pavilions flank the main entrance. The higher, red and gold
// drum of the Salle Garnier looks out toward the sea at the rear.
function mirrorFountain(ctx,p) {
  const n=ctx.hi?40:24;
  addCyl(ctx,.029,.029,.003,n,'marbleWarm',0,.014,.107);
  addCyl(ctx,.026,.026,.001,n,'turquoise',0,.017,.107);
  addTorus(ctx,.027,.0014,6,n,'marble',0,.018,.107,PI/2);
  // A shallow concave mirror, tipped skyward. The silver lip catches the
  // light separately from the cool, curved face and its small pedestal.
  p.round(0,107,18,3,6,'steel',7);
  const angle=.34, radius=11.5, bowl=terrainStrips(ctx,'skyMirror_'+ctx.detail);
  addCyl(ctx,.0115,.0115,.001,n,'titanium',0,.031,.107,PI/2-angle);
  addTorus(ctx,.0115,.00068,6,n,'titanium',0,.032,.1098,-angle);
  let prev;
  for(let j=0;j<=n;j++) {
    const v=radius*sin(3.1*(j/n-.5)), span=Math.sqrt(radius**2-v**2);
    const row=[];
    for(let k=-5;k<=5;k++) {
      const x=span*k/5, d=1.15+1.85*(x*x+v*v)/radius**2;
      row.push(point(x,107-v*sin(angle)+d*cos(angle),31+v*cos(angle)+d*sin(angle)));
    }
    bowl.join(prev,row,Array(10).fill(j<n*.26?'steel':'glassSky'));
    prev=row;
  }
  bowl.finish();
  const jets=ctx.hi?12:8;
  for(let j=0;j<jets;j++) {
    const a=(j+.5)*2*PI/jets;
    let last;
    for(let k=0;k<=6;k++) {
      const t=k/6,r=24-10*t;
      const v=[r*sin(a),107+r*cos(a),18+4*t*(1-t)*(j%2?6:9)];
      if(last) p.truss(last,v,.52,.52,'waterFoam');
      last=v;
    }
    p.oval(...last,1.5,1.4,1,'waterFoam');
    p.oval(24*sin(a),107+24*cos(a),18,1,1,1,'beaconCyan');
  }
}

export function monteCarlo(ctx) {
  const p=waterside(ctx);
  const cream='marbleWarm', buff='travertineLt', copper='verdigris';
  p.slab(0,-22,14,222,69,63,buff);
  p.slab(0,-22,77,228,74,5,cream);
  p.slab(0,-25,82,216,58,7,'slateRoof');
  p.round(0,-66,14,45,86,'brick');
  p.round(0,-66,96,48,5,cream);
  p.round(0,-66,101,42,8,'terracottaDk');
  addDome(ctx,.043,.63,24,8,copper,0,.109,-.066);
  p.round(0,-66,135,5,7,'gold');
  p.oval(0,-66,142,3.2,3.2,4,'gold');
  for(let j=0;j<20;j++) {
    const a=j*PI/10;
    const x=46*sin(a), z=-66+46*cos(a);
    p.round(x,z,26,2.4,68,cream);
    if(ctx.hi) p.slab(x,z,92,5,5,3,'gold',a);
    const b=a+PI/20;
    p.slab(45*sin(b),-66+45*cos(b),47,8,3,33,j%2?'windowAmber':'operaGlass',b);
  }
  for(const s of sides) {
    const x=s*48;
    p.slab(x,10,14,32,43,88,cream);
    p.slab(x,10,99,37,46,4,buff);
    p.slab(x,10,103,29,36,12,'terracottaDk');
    p.slab(x,10,114,35,40,4,cream);
    addDome(ctx,.019,1.48,ctx.hi?20:12,7,copper,x/1000,.118,.010);
    p.round(x,10,145,4.5,6,'gold',5.5);
    p.oval(x,10,152,3,3,5,'gold');
    for(const sign of sides) {
      p.round(x+sign*13,33,18,2.4,80,buff,3);
      p.round(x+sign*13,33,95,4,5,cream);
      p.round(x+sign*13,27,115,2,11,'gold');
    }
    for(let j=-1;j<=1;j++) {
      p.slab(x+j*8,32,105,4,2,8,'operaGlass');
      p.slab(x+j*8,32,83,4,2,9,'gold');
    }
    portal(ctx,x/1000,.041,.032,.019,.038,buff,false,'windowAmber');
    for(let i=0;i<3;i++) {
      const u=s*(72+i*15);
      portal(ctx,u/1000,.022,.013,.015,.027,cream);
      portal(ctx,u/1000,.053,.013,.015,.021,cream,false,i%2?'operaGlass':'windowAmber');
      p.slab(u,16,48,16,16,3,cream);
      p.slab(u,19,79,5,5,8,buff);
      p.oval(u,19,88,2.5,2.5,3,cream);
    }
    p.tree(107*s,47,14,'palm',1.02);
    p.tree(67*s,83,14,'palm',.85);
    p.oval(74*s,83,16,19,16,5,'emerald');
    for(let j=-1;j<=1;j++) p.oval(74*s+7*j,91,19,5,5,4,'coralPink');
  }
  p.slab(0,21,14,64,36,79,buff);
  for(let i=-1;i<=1;i++) {
    portal(ctx,i*.020,.022,.040,.020,.029,cream,false,'operaGlass');
    portal(ctx,i*.020,.058,.040,.020,.030,cream,false,'windowAmber');
  }
  for(let j=-3;j<=3;j+=2) {
    p.round(j*10,53,22,1.9,62,cream,2.6);
    p.round(j*10,53,83,3.2,4,'gold');
    p.oval(j*10,44,96,3,3,5,cream);
  }
  p.slab(0,49,52,67,15,3,cream);
  p.slab(0,42,87,68,29,5,cream);
  p.roof(0,44,92,26,66,16,cream,PI/2);
  addCyl(ctx,.008,.008,.003,20,'marble',0,.099,.057,PI/2);
  addTorus(ctx,.008,.0015,6,20,'gold',0,.099,.06);
  p.truss([0,62,99],[5,62,102],1.2,1.2,'ironDark');
  p.truss([0,62,99],[-2,62,104],1.2,1.2,'ironDark');
  stairs(ctx,.072,.014,.075,.002,.006,4);
  mirrorFountain(ctx,p);
  for(const s of sides) {
    p.round(s*45,83,14,1,29,'ironDark');
    for(const j of [-1,0,1]) p.oval(s*45+j*3,83,43+3*(1-Math.abs(j)),2,2,3,'lanternWarm');
  }
}

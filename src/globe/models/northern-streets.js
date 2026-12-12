import { addArchedWall, addCyl, addTorus } from './primitives.js';
import { sides, taper } from './architecture-details.js';
import { terrainStrips } from './nature-relief.js';
import { waterside } from './waterside-parts.js';

const { sin,cos,PI }=Math;
const white='whitewash', slate='slateRoof', iron='ironDark';
const point=(x,z,y)=>[x/1000,y/1000,z/1000];

// Amsterdam's merchant houses have narrow plots, high entrance steps,
// different cornice profiles and projecting hoists above the attic.
function grachtenpand(ctx,p,i,wall,h,style) {
  const x=33*i, z=-37, face=-3, top=27+h;
  p.slab(x,z,27,32,68,h,wall);
  p.slab(x,z,27,33,69,5,'graniteLt');
  p.slab(x,z,top-2,33,69,3,'limestone');
  p.roof(x,z,top,67,32,19,i%2?'terracottaDk':slate,PI/2);
  if(style===0) {
    // Trapgevel with projecting dressed caps at every step.
    for(let j=0;j<4;j++) {
      p.slab(x,face,top+6*j,32-7*j,5,6,wall);
      p.slab(x,face,top+6*j+5,33-7*j,6,1.5,white);
    }
  } else if(style===3) {
    p.slab(x,face,top-2,34,8,5,white);
    p.slab(x,face,top+3,33,7,3,'graniteLt');
    p.slab(x,-16,top+4,14,14,12,wall);
    p.slab(x,-9,top+7,8,2,7,'glassSky');
    p.roof(x,-16,top+16,17,17,5,slate,PI/2);
  } else {
    // Curve a bell gable or a narrow neck gable over the roof end.
    const cornice=terrainStrips(ctx,'merchantGable'+i+'_'+ctx.detail);
    let last;
    for(let j=0;j<=14;j++) {
      const t=j/14, y=top+t*23;
      const radius=style===1 ? 16-9*sin(PI*t*.5)**1.7 : 7+9*(1-Math.min(1,t*1.65))**1.6;
      const row=[-radius-1.2,-radius,radius,radius+1.2].map(u=>point(x+u,face+2.8,y));
      cornice.join(last,row,[white,wall,white]);
      last=row;
    }
    cornice.finish();
    p.slab(x,face,top+22,18,7,2,white);
    p.oval(x,face,top+24,6,2,3,white);
    p.slab(x,face,top+2,13,5,21,wall);
  }
  if(style!==3) {
    // Recess the sash into its surround below the iron lifting beam.
    p.slab(x,face+3,top+5,8,1,10,white);
    p.slab(x,face+3.5,top+6,6.2,.5,8,i%2?'slateBlue':'windowAmber');
    p.slab(x,face+3.8,top+5,.7,.5,10,white);
    p.slab(x,face+3.8,top+10,7,.5,.7,white);
    p.slab(x,face+5,top+19,1.4,7,1.6,iron);
    if(ctx.hi) {
      p.truss([x,face+3,top+15],[x,face+7,top+19],.8,.8,iron);
      addTorus(ctx,.0009,.00028,4,8,'ironBronze',x/1000,(top+18.4)/1000,.005);
    }
  }
  const n=h>95?4:3;
  for(let j=0;j<n;j++) {
    const y=34+j*(h-6)/n;
    for(let k=-1;k<=1;k++) {
      const u=x+k*9.5;
      p.slab(u,z,y,6.7,69,15,white);
      p.slab(u,z,y+1,5.3,70,13,(i+j+k)%4?'slateBlue':'windowAmber');
      p.slab(u,face+1.4,y+9,6,1,1,white);
      if(ctx.hi) p.slab(u,face+1.4,y,1,1,14,white);
    }
    if(Math.abs(i)===3) for(const t of [-1,0,1]) {
      p.slab(x+Math.sign(i)*16,z+17*t,y,1.5,8,15,white);
      p.slab(x+Math.sign(i)*16.7,z+17*t,y+1,1,6,13,j%3?'operaGlass':'windowAmber');
    }
  }
  p.slab(x-9.5,0,30,8,3,18,white);
  p.slab(x-9.5,1.5,30,6,1,17,i%2?'forestDark':iron);
  p.slab(x-9.5,2,43,5,1,3,'windowAmber');
  if(ctx.hi) {
    p.slab(x-9.5,2,32,4.5,.6,4,'ironBronze');
    p.oval(x-7.5,2.3,38,.54,.6,.54,'gold');
  }
  p.slab(x-9.5,1,47,9,5,2,white);
  for(let j=0;j<3;j++) p.slab(x-9.5,7-2*j,27,9,2.4,1.3+j*1.3,'graniteLt');
  p.slab(x+8,-51,top+7,5,7,15,'brick');
}

// Low salon launch. The sheer line turns up at the bow and the glazing
// follows the barrel of the canopy rather than a flat cabin roof.
function salonLaunch(ctx,p) {
  const z=70, shell=terrainStrips(ctx,'salonLaunch_'+ctx.detail);
  let prev;
  for(const [x,w,y] of [[-39,.4,18],[-35,7,17],[-29,9,17],[5,9,17],[14,7,18],[23,.3,20]]) {
    const row=[[-w,y],[-w,y-1.5],[-w*.83,10],[w*.83,10],[w,y-1.5],[w,y],[0,y+.4],[-w,y]]
      .map(([dz,h])=>point(x,z+dz,h));
    shell.join(prev,row,[white,'slateBlue','slateBlue','slateBlue',white,'woodWarm','woodWarm'],true);
    prev=row;
  }
  p.slab(-9,z,17,41,14,7,'glassSky');
  prev=null;
  for(let j=0;j<=6;j++) {
    const x=-29.5+41*j/6, row=[];
    p.slab(x,z,17,1,15,7,white);
    for(let k=-2;k<=2;k++) {
      const y=26-.5*k*k;
      row.push(point(x,z+3.7*k,y));
      if(k>-2 && (ctx.hi||j%3===0))
        p.truss([x,z+3.7*(k-1),26-.5*(k-1)**2],[x,z+3.7*k,y],.75,.75,white);
    }
    shell.join(prev,row,['glassSky','titanium','titanium','glassSky']);
    prev=row;
  }
  shell.finish();
  for(const s of sides) {
    p.slab(-9,z+s*7.2,23.7,42,1,1,white);
    addTorus(ctx,.0023,.00065,5,14,'terracotta',-.025,.020,(z+s*7.8)/1000);
    p.oval(15,z+4*s,19,.8,.8,1,'lanternWarm');
  }
  p.round(-35,z,17,.5,10,iron);
  p.slab(-37,z,24,4,.5,3,white);
  p.slab(-37,z,26,4,.6,1,'crimson');
  p.slab(-37,z,24,4,.6,1,'slateBlue');
}

export function amsterdam(ctx) {
  const p=waterside(ctx);
  addCyl(ctx,.149,.153,.012,40,'turquoise');
  p.slab(0,-29,10,241,98,17,'granite');
  p.slab(0,12,25,244,17,2,'limestone');
  const blocks=[['brick',85,0],[iron,105,1],['woodDark',94,2],['terracottaDk',107,0],
    ['slateRoof',93,3],['brick',102,2],['woodWarm',80,1]];
  blocks.forEach(([material,h,profile],j)=>grachtenpand(ctx,p,j-3,material,h,profile));
  // The bridge runs across the channel. Each arch reaches below the
  // animated water so the masonry meets the surface at any view angle.
  p.slab(11,122,10,142,18,16,'granite');
  for(let j=-1;j<=1;j++) {
    addArchedWall(ctx,.032,.021,.026,.025,.017,'brick',.054,.011,(66+j*32)/1000,PI/2);
    for(const s of sides) {
      addTorus(ctx,.0128,.0015,5,16,'travertine',.054+s*.013,.015,.066+j*.032,0,PI/2,0,PI);
    }
  }
  p.slab(54,66,32,29,98,2,'graniteLt');
  for(const s of sides) {
    p.slab(54+s*13,66,42,1.3,98,1.3,iron);
    for(let j=0;j<=12;j++) p.slab(54+s*13,18+j*8,34,1.1,1.1,8,iron);
    for(let j=0;j<4;j++) p.slab(54,66+s*(49+j*3),26,28,3,8-2*j,'graniteLt');
  }
  for(const x of [-106,-48,23,87]) {
    p.round(x,17,27,1,16,iron);
    p.round(x,17,43,2,5,'lanternWarm');
    p.round(x,17,48,2.6,1,iron);
  }
  for(const x of [-82,104]) p.tree(x,13,27,'broadleaf',.82);
  // Moored houseboat, low canal launch and a pair of bicycles.
  p.oval(-55,39,14,42,10,6,iron);
  p.slab(-55,39,18,63,14,9,'marbleWarm');
  p.slab(-55,39,27,68,17,2,slate);
  for(let i=-3;i<=3;i++) p.slab(-55+i*8,39,21,5,15,4,i%3?'glassSky':'windowAmber');
  salonLaunch(ctx,p);
  if(ctx.hi) for(const [x,z] of [[-15,16],[6,14]]) {
    for(const s of sides) addTorus(ctx,.0034,.0006,4,10,iron,(x+5*s)/1000,.0305,z/1000);
    p.truss([x-5,z,30],[x+2,z,35],1,1,'terracotta');
    p.truss([x+5,z,30],[x+2,z,37],1,1,iron);
    p.truss([x-3,z,35],[x+3,z,35],1,1,'terracotta');
    p.slab(x-3,z,35,3,1.4,.8,iron);
    p.slab(x+2,z,37,.9,4,.8,iron);
  }
}

export function hallgrimskirkja(ctx) {
  const p=waterside(ctx);
  addCyl(ctx,.145,.15,.014,32,'graniteLt');
  // Long luminous nave and the rounded eastern choir.
  p.slab(0,-24,14,68,137,67,'limestone');
  p.roof(0,-24,81,140,72,28,'steel',PI/2);
  p.round(0,-90,14,34,66,white);
  p.round(0,-90,80,6,27,'steel',35);
  for(let i=0;i<11;i++) {
    const a=PI*(i/10+.5);
    p.slab(34*sin(a),-90+34*cos(a),25,4,2,49,'windowAmber',a);
  }
  for(const s of sides) {
    for(let j=-4;j<=4;j++) {
      const z=-26+j*14;
      p.slab(s*34,z,26,2,9,51,slate);
      p.slab(s*35,z,28,1.5,5,48,j%3?'glassSky':'windowAmber');
      p.slab(s*36,z-6,14,6,3,68,white);
    }
    // Cast hexagonal shafts rise in a continuous concave sweep to the
    // bell tower. The backs step down to two low side chapels.
    const n=ctx.hi?18:12;
    for(let j=0;j<n;j++) {
      const t=j/(n-1), x=s*(23+85*t), z=62-28*t;
      const h=38+172*(1-t)**2.8;
      const r=53/n;
      addCyl(ctx,r/1000,r/1000,h/1000,6,'whitewash',x/1000,.014,z/1000);
      p.slab(x,z-12,14,89/n,23,h*.96,'limestone');
      p.slab(x,z-12,14+h*.96,90/n,25,1.5,'steel');
      if(j>n*.31) p.slab(x,z-24,20,54/n,2,18,'operaGlass');
    }
  }
  p.slab(0,44,14,43,45,229,white);
  for(let j=-2;j<=2;j++) {
    const foot=97+Math.abs(j)*8;
    p.slab(j*6,44,foot,3,46,203-foot,'slateBlue');
    for(let y=169;y<203;y+=11) p.slab(j*6,44,y,3.2,47,2,white);
    if(ctx.hi) p.slab(j*6,44,foot,.55,47,169-foot,'steel');
  }
  for(const s of sides) {
    p.slab(20*s,44,14,5,49,230,'marble');
    for(let i=-1;i<=1;i++) p.slab(22*s,44+i*9,125,2,5,77,'archShadow');
  }
  p.roof(0,44,242,48,46,31,white,PI/2);
  p.slab(0,44,272,1.7,1.7,18,iron);
  p.slab(0,44,283,10,1.7,1.5,iron);
  addTorus(ctx,.012,.0014,6,30,iron,0,.228,.068);
  for(let j=0;j<12;j++) p.slab(9*sin(j*PI/6),68,227+9*cos(j*PI/6),1.6,2,2,iron);
  p.truss([0,69,228],[-6,69,232],1.5,1.5,iron);
  p.truss([0,69,228],[3,69,236],1.5,1.5,iron);
  p.slab(0,69,14,28,5,53,'marbleWarm');
  p.slab(0,72,14,22,3,48,'operaGlass');
  for(let i=-2;i<=2;i++) p.slab(i*4.3,74,16,1.4,2,47,'ironBronze');
  p.slab(0,74,40,23,3,2,'gold');
  for(let i=0;i<4;i++) p.slab(0,87-i*3,14,44,3.5,i+1,'limestone');
  // The bronze explorer on the forecourt's sloping stone prow.
  taper(ctx,.021,.011,.018,'granite',-.017,.014,.115);
  for(const s of sides) p.truss([-17+3*s,115+s*2,32],[-17,115,42],2.3,2.6,'verdigris');
  p.oval(-17,115,45,4,3,6,'verdigris');
  p.oval(-17,115,52,2.6,2.4,3,'verdigris');
  p.truss([-21,114,48],[-24,111,36],4,4,'verdigris');
  p.truss([-14,115,48],[-11,119,43],2,2,'verdigris');
  p.truss([-11,119,47],[-12,120,32],1.4,1.4,'ironBronze');
}

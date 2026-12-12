import { titano, spis, petrovaradin } from './titano.js';
import { gravensteen } from './gravensteen.js';
import { mir } from './mir.js';
import { kronborg } from './kronborg.js';
import { malbork } from './malbork.js';
import { addArchedWall, addCone, addCyl, addPyramid } from './primitives.js';
import { waterside } from './waterside-parts.js';
import { portal, sides } from './architecture-details.js';

// Plan coordinates are millimetres in the model. Follow the batter of a
// tower so that every opening and corbel sits on the masonry at its height.
function drum(p, x, z, y, top, r, brick, roofHeight, hi) {
  const stone = brick ? 'brick' : 'travertine', trim = brick ? 'terracottaDk' : 'limestone';
  p.round(x,z,y,r,top-y,stone,r+3);
  p.round(x,z,y,r+3,9,trim,r+6);
  p.round(x,z,top-12,r+3,4,trim,r);
  p.round(x,z,top-8,r+3,8,stone);
  p.round(x,z,top,r+5,3,'woodDark');
  for (let i=0;i<10;i++) {
    const a = Math.PI*i/5, u = Math.sin(a), v = Math.cos(a);
    p.slab(x+u*r,z+v*r,top-30,5,4,15,i%4===2 ? 'windowAmber' : 'archShadow',a);
    if (hi) p.slab(x+u*(r+1),z+v*(r+1),top-17,4,5,6,trim,a);
    if (i%2) {
      const b=a+0.22;
      p.slab(x+Math.sin(b)*(r+2),z+Math.cos(b)*(r+2),y+(top-y)*0.35,3,4,12,'archShadow',b);
    }
    if (hi) p.truss([x+(r+6)*u,z+(r+6)*v,top+3],[x,z,top+3+roofHeight],1.4,1.4,brick?'terracottaDk':'woodWarm');
  }
  p.round(x,z,top+3,r+1,5,brick?'terracottaDk':'woodDark',r+7);
  p.cone(x,z,top+3,r+6,roofHeight,brick?'terracotta':'woodWarm');
  p.round(x,z,top+roofHeight,1.5,10,'ironDark');
  p.oval(x,z,top+roofHeight+9,2.5,2.5,3,'gold');
}

function soroca(ctx,p) {
  // Four round bastions and the rectangular gate interrupt a double ring of galleries.
  p.round(0,0,12,85,2,'ochrePlaza');
  for(let i=1;i<30;i++) {
    const a=i*Math.PI/15, u=Math.sin(a), v=Math.cos(a);
    const bay=(r,y,w,d,h,m)=>p.slab(r*u,r*v,y,w,d,h,m,a);
    bay(94,12,22,16,73,'travertine');
    bay(95,12,23,20,9,'limestone');
    bay(94,82,23,19,4,'limestone');
    bay(95,86,11,16,9,'travertine');
    bay(102,64,4,3,10,'archShadow');
    if (ctx.hi) {
      bay(103,36+i%3*5,9,1.5,4,'limestone');
      bay(102,57,22,2,2,'travertineLt');
    }
    bay(72,14,3,3,68,'woodDark');
    for (const y of [36,61]) {
      bay(79,y,20,17,3,'woodWarm');
      if (ctx.hi) bay(72,y+10,17,2,2,'woodDark');
    }
  }
  for(let i=1;i<=4;i++) {
    const a=i*Math.PI*0.4;
    drum(p,97*Math.sin(a),97*Math.cos(a),12,115,25,false,44,ctx.hi);
  }
  addArchedWall(ctx,.056,.111,.049,.026,.041,'travertine',0,.012,.095);
  addArchedWall(ctx,.041,.054,.007,.026,.041,'limestone',0,.012,.122);
  p.slab(0,95,116,60,53,6,'limestone');
  p.slab(0,95,122,65,58,4,'woodDark');
  addPyramid(ctx,.033,.047,'woodWarm',0,.126,.095);
  for(const x of [-16,0,16]) {
    p.slab(x,95,91,6,51,15,'archShadow');
    if(ctx.hi) p.slab(x,121,88,10,4,3,'limestone');
  }
  p.slab(0,131,12,31,30,2,'woodWarm');
  p.round(-18,-10,14,9,8,'travertine');
  p.round(-18,-10,22,6,1,'archShadow');
}

function turaida(ctx,p) {
  // The long, irregular bailey follows the Gauja bluff. Only the main
  // bergfried rises above the bishop's hall and squat western tower.
  p.slab(-6,-59,12,180,19,51,'brick');
  p.slab(5,57,12,161,14,37,'brick');
  p.slab(-85,-2,12,16,126,44,'brick');
  p.slab(81,0,12,15,124,63,'brick');
  p.slab(81,0,75,19,130,5,'terracottaDk');
  p.slab(-2,57,12,38,17,55,'brick');
  portal(ctx,-.002,.012,.066,.035,.041,'terracottaDk',true);
  p.roof(-2,57,67,44,23,15,'terracottaDk');
  p.slab(-2,97,12,26,56,2,'sandLight');
  p.slab(-12,-44,12,142,48,82,'brick');
  p.roof(-12,-44,94,148,55,42,'terracottaDk');
  p.slab(-12,-44,134,150,4,4,'terracotta');
  for(let i=-3;i<=3;i++) {
    const x=i*17-11;
    p.slab(x,-44,68,8,51,16,i%3 ? 'archShadow':'windowAmber');
    if (ctx.hi) {
      p.slab(x,-44,65,11,52,3,'terracottaDk');
      p.slab(x,-44,36,4,51,11,'archShadow');
    }
  }
  for(const s of sides) for(let i=0;i<4;i++) {
    const x=s*(27+13*i);
    p.slab(x,57,49,8,15,8,'brick');
    if (ctx.hi) p.slab(x,64,25+i%2*5,10,2,3,'terracottaDk');
  }
  for (let i=-2;i<=2;i++) {
    p.slab(89,i*18,52,3,5,13,'archShadow');
    if (ctx.hi) p.slab(90,i*18+7,12,6,5,34,'terracottaDk');
  }
  drum(p,-78,34,12,94,28,true,31,ctx.hi);
  drum(p,61,-36,12,174,33,true,53,ctx.hi);
  p.round(61,-36,107,35,3,'terracottaDk');
  for(const [x,z] of [[-105,-63],[116,32],[-60,99],[76,90],[-41,-109]])
    p.tree(x,z,12,'pine',0.9+z*.002);
}

function ambohimanga(ctx,p) {
  p.bank(0,0,132,120,32,'olive');
  p.slab(0,-4,15,171,126,24,'roseStone');
  p.slab(0,-4,39,172,128,4,'ochrePlaza');
  for (const s of sides) {
    p.slab(s*51,56,38,67,9,13,'adobe');
    p.slab(s*51,56,51,68,11,3,'terracottaDk');
    p.slab(s*82,-3,40,7,115,17,'adobe');
    p.slab(s*15,56,37,7,12,31,'woodDark');
  }
  p.slab(0,56,68,42,16,5,'woodDark');
  for (let i=0;i<7;i++) p.slab(0,66+i*8,12,28,8,30-i*4,'roseStone');
  // High-pitched timber palace with crossed gable horns.
  p.slab(-43,-16,43,51,68,60,'woodDark');
  p.roof(-43,-16,103,81,62,72,'basalt',Math.PI/2);
  for (const s of sides) {
    for(const z of [-55,23]) p.truss([-43+31*s,z,102],[-43-5*s,z,186],3,3,'woodWarm');
    p.slab(-43+s*17,-16,43,3,71,60,'woodWarm');
  }
  p.slab(-43,19,43,15,3,35,'archShadow');
  if (ctx.hi) for (let i=-3;i<=3;i++) p.slab(-43,18,85+5*i,50,2,1.5,'woodWarm');
  // Pale summer pavilion with two storeys of open timber galleries.
  p.slab(34,-19,43,56,48,62,'whitewash');
  for(const y of [43,74]) {
    p.slab(34,-14,y,74,68,3,'woodWarm');
    for (let i=-2;i<=2;i++) {
      p.slab(34+i*17,18,y,2,2,31,'whitewash');
      if(Math.abs(i)<2) p.slab(34+i*17,-19,y+5,8,50,19,i?'operaGlass':'woodDark');
    }
    p.slab(34,18,y+12,70,2,2,'whitewash');
    if (ctx.hi) for(let i=-10;i<=10;i++) p.slab(34+3.3*i,18,y+3,1,1,9,'whitewash');
  }
  p.roof(34,-14,105,81,75,43,'slateRoof');
  // Twin sacred basins on the granite terrace. The lower courses and
  // descending steps remain visible above the inset water surface.
  for(const x of [-56,-31]) {
    p.slab(x,37,43,25,24,1.7,'granite');
    p.slab(x,37,44.7,21,19,.6,'turquoise');
    for (const s of sides) {
      p.slab(x+11*s,37,44.7,2,23,3,'graniteLt');
      p.slab(x,37+10.5*s,44.7,20,2,3,'graniteLt');
    }
    for(let i=0;i<3;i++)p.slab(x,29+i*1.9,45,9,2,2.6-i*.95,'granite');
  }
  for (let i=1;i<14;i++) {
    const a=i*Math.PI/7;
    if(Math.cos(a)<.42) p.tree(Math.sin(a)*112,Math.cos(a)*106,12,'tropical',.87+i%4*.12);
  }
}

function bock(ctx,p) {
  // Irregular sandstone beds cut through by embrasures below the corniche.
  for (let i=-4;i<=4;i++) {
    const x=i*25, z=8*Math.cos(i*1.7), top=100-3*i;
    p.slab(x,z,12,27,91,top-12,'sandstone');
    p.rock(x,z+25,43,29,37,41,'limestone');
    p.slab(x,z,top-10,28,97,5,'travertine');
    p.slab(x,z,top,27,94,6,'olive');
    p.slab(x,z+39,top+6,27,8,11,'limestone');
    p.slab(x,z+39,top+17,27,10,3,'granite');
    p.slab(x,z,top-31,10,93,11,'archShadow');
    if(ctx.hi) {
      p.slab(x,z+47,top-33,14,5,3,'travertineLt');
      p.slab(x-6,z+45,top-48,11,3,4,'roseStone');
    }
    if (i%2===0) p.tree(x,z+20,top+6,'broadleaf',.55);
  }
  for (let i=-2;i<=2;i++) {
    const x=i*34, y=105-i*4, h=37+9*(i%3+1);
    p.slab(x,-15,y-8,33,41,h+8,i%2?'ochrePlaza':'whitewash');
    p.roof(x,-15,y+h,37,45,24,'slateRoof');
    for(const s of sides) for (const j of [0,1])
      p.slab(x+s*8,-15,y+h-15-j*17,6,43,11,j?'operaGlass':'windowAmber');
  }
  p.slab(-72,-15,112,29,30,81,'travertine');
  p.slab(-72,-15,173,9,32,15,'archShadow');
  addPyramid(ctx,.019,.054,'slateRoof',-.072,.193,-.015);
  for(let i=-4;i<=4;i++) {
    p.slab(i*24,89,12,25,32,2,'turquoise');
    if(i%2===0) p.tree(i*24,65,12,'broadleaf',.67);
  }
}

// Kuressaare has a square convent court of pale dolomite and two
// rectangular towers. The gate opens between the two tower bases.
function kuressaare(ctx,p) {
  const rock='travertine',trim='limestone', tile='terracottaDk';
  for(const s of sides){
    p.slab(0,s*49,12,128,26,60,rock);
    p.slab(s*50,0,12,28,76,60,rock);
    p.roof(0,s*49,72,130,29,21,tile);
    p.roof(s*50,0,72,100,31,21,tile,Math.PI/2);
    p.slab(0,s*49,71,130,28,3,trim);
    p.slab(s*50,0,71,30,80,3,trim);
    for(let i=-4;i<=4;i++){
      if(i || s===-1)p.slab(i*11,62*s,46,2.5,2,12,'archShadow');
      p.slab(64*s,i*10,46,2,3,12,'archShadow');
      if(ctx.hi){
        p.slab(i*11,62*s,59,5,3,1,trim);
        p.slab(i*11,35*s,31,5,2,17,'woodDark');
      }
    }
    // The narrow watchtower and the wider, lower defence tower have
    // different roof pitches. The machicolations sit below the eaves.
    const watch=s===1, x=s*49,z=49,h=watch?131:106,w=watch?24:36, rise=watch?37:29;
    p.slab(x,z,12,w,w,h-12,rock);
    for(let j=-1;j<=1;j++){
      const a=j*w*.27;
      for(const t of sides){
        p.slab(x+a,z+t*w*.5,h-22,2.2,1.3,9,'archShadow');
        p.slab(x+t*w*.5,z+a,h-22,1.3,2.2,9,'archShadow');
        p.slab(x+a,z+t*w*.51,h-10,4,4,8,trim);
        p.slab(x+t*w*.51,z+a,h-10,4,4,8,trim);
      }
    }
    for(const y of [h-26,h-12,h-3])p.slab(x,z,y,w+3,w+3,2,trim);
    p.slab(x,z,h-1,w+6,w+6,2,'woodDark');
    addPyramid(ctx,(w+6)/2000,rise/1000,tile,x/1000,(h+1)/1000,z/1000);
    p.round(x,z,h+rise,.8,14,'ironDark');
    p.oval(x,z,h+rise+2,2.3,2.3,2.3,'gold');
    if(watch) p.slab(x+6,z,h+rise+7,12,1,6,'brick');
    // Low arcade and slit windows below the eaves of each range.
    for(let i=-4;i<=4;i++){
      p.slab(i*10,62*s,65,4,2,4,'archShadow');
      p.slab(s*64,i*10,65,2,4,4,'archShadow');
      if(ctx.hi){
        p.slab(i*10,62*s,63,6,3,1.2,trim);
        p.slab(s*64,i*10,63,3,6,1.2,trim);
      }
    }
  }
  portal(ctx,0,.012,.063,.019,.025,trim,true);
  p.slab(0,63,12,14,5,22,'woodDark');
  for(const s of sides)p.slab(s*9,64,12,4,6,24,trim);
  p.slab(0,64,35,22,6,4,trim);
  for(let j=0;j<22;j++)p.slab(0,68+j*3,12,23,2.85,2,'woodWarm');
  for(const s of sides){
    p.truss([s*11,68,21],[s*11,133,21],1,1,'woodDark');
    for(let j=0;j<7;j++)p.slab(s*11,68+j*11,12,1,1,10,'woodDark');
    for(let j=-2;j<=2;j++)p.tree(s*(98+5*Math.cos(j*7)),j*21,12,'broadleaf',.31+.14*Math.sin(j)**2);
    for(let j=0;j<3;j++)p.tree(s*(91-j*10),-68-j*9,12,'broadleaf',.9);
  }
}

const sites = {
  SM: [/guaita|cesta tower/i,titano], SK: [/spi[šs] castle/i,spis], RS: [/petrovaradin/i,petrovaradin],
  EE: [/kuressaare/i, kuressaare], LV: [/turaida/i, turaida],
  MG: [/ambohimanga/i, ambohimanga], MD: [/soroca/i, soroca], LU: [/bock/i, bock],
  BE: [/gravensteen/i, gravensteen], BY: [/mir castle/i, mir], DK: [/kronborg/i, kronborg], PL: [/malbork/i, malbork]
};

export function hillFort(ctx) {
  const site=sites[ctx.country?.iso2];
  if (!site || !site[0].test(ctx.landmark.name)) return false;
  // Site-specific finishes take precedence over the generic castle palette.
  ctx.palette = {};
  addCyl(ctx,.146,.149,.012,32,'olive');
  const p=waterside(ctx);
  p.cone=(x,z,y,r,h,m)=>addCone(ctx,r/1000,h/1000,ctx.hi?20:10,m,x/1000,y/1000,z/1000);
  site[1](ctx,p);
  return true;
}

// The three keeps step down over a spine of outcrops. Connect the upper
// rooms with covered ranges and support the exposed side on stone spurs.
export function ridgeCastle(ctx,form) {
  const p=waterside(ctx), id=ctx.country?.iso2;
  const palace=['AT','LI','LU'].includes(id), stone=palace?'travertine':'graniteLt';
  const roof=id==='AL' || id==='LU'?'slateRoof':'terracottaDk';
  addCyl(ctx,.143,.15,.016,28,'olive');
  for (let i=-2;i<=2;i++) {
    const x=i*44, y=56-14*i;
    p.rock(x,0,12+y*.36,49,71,y*.47,'granite');
    p.slab(x,0,13,46,58,y+31,stone);
    for (const s of sides) {
      p.rock(x+s*10,36,12+y*.32,22,31,y*.42,'graniteLt');
      p.slab(x+s*14,31,18,8,13,y+18,'limestone');
      if (ctx.hi) p.slab(x+s*14,31,y+35,10,15,4,'travertine');
    }
    p.slab(x,0,y+40,47,62,4,'limestone');
    if(i%2) {
      const h=palace?48:25;
      p.slab(x,-9,y+44,54,34,h,stone);
      p.roof(x,-9,y+44+h,58,39,19,roof);
      for(let j=-1;j<=1;j++) {
        p.slab(x+j*12,-9,y+24+h,6,36,13,j?'archShadow':'windowAmber');
        p.slab(x+j*14,24,y+44,9,11,10,stone);
      }
      continue;
    }
    p.slab(x,-14,y,55,61,121,stone);
    p.slab(x,-14,y+116,59,65,5,'granite');
    p.slab(x,-14,y+121,61,69,11,stone);
    for (const s of sides) {
      p.slab(x+s*11,-14,y+84,7,64,19,'archShadow');
      p.slab(x,-14+s*10,y+84,58,6,19,'archShadow');
      p.slab(x+s*11,-14,y+57,4,64,12,'windowAmber');
      if(ctx.hi) for(let j=-2;j<=2;j++) {
        p.slab(x+j*11,-14+s*31,y+110,5,8,8,'limestone');
        p.slab(x+s*28,-14+j*12,y+110,7,5,8,'limestone');
      }
    }
    p.slab(x,-14,y+78,57,63,3,'limestone');
    const capped=[[],[-2],[-2,0,2],[0],[-2,2],[-2,0]][form].includes(i);
    if(capped) {
      p.slab(x,-14,y+132,64,70,4,'woodDark');
      if(palace) p.roof(x,-14,y+136,66,74,40,roof);
      else addPyramid(ctx,.036,i ? .048 : .066,roof,x/1000,(y+136)/1000,-.014);
    } else {
      for(let j=-1;j<=1;j++) for(const s of sides) {
        p.slab(x+j*24,-14+s*29,y+132,12,11,14,stone);
        p.slab(x+s*24,-14+j*15,y+132,11,9,14,stone);
      }
    }
    if(i===2) portal(ctx,x/1000,.024,.029,.027,.039,'travertine',true);
  }
}

export function courtDetails(ctx,brick) {
  const p=waterside(ctx), trim=brick?'terracottaDk':'limestone';
  p.slab(0,-46,141,145,60,4,trim);
  p.slab(0,-46,185,153,5,4,trim);
  p.slab(0,109,16,34,58,2,'woodWarm');
  addArchedWall(ctx,.048,.057,.007,.032,.045,trim,0,.016,.09);
  for (const s of sides) {
    p.slab(s*43,77,74,38,23,4,trim);
    p.slab(s*74,0,88,44,145,4,trim);
    p.slab(s*74,0,120,5,151,5,'terracotta');
    for(let j=-2;j<=2;j++) {
      p.slab(s*74,j*18,60,41,6,16,j%2?'windowAmber':'archShadow');
      if(ctx.hi) p.slab(s*74,j*18,57,44,9,3,trim);
    }
    for(const t of sides) {
      const x=s*78,z=t*71;
      p.round(x,z,16,26,12,trim,29);
      p.round(x,z,83,25,3,trim);
      for(let j=0;j<8;j++) {
        const a=Math.PI*j/4, u=Math.sin(a),v=Math.cos(a);
        if(j%4) p.slab(x+23*u,z+23*v,98,4,4,17,'archShadow',a);
        if(ctx.hi) p.slab(x+24*u,z+24*v,125,5,5,7,trim,a);
        if(brick&&ctx.hi) p.truss([x+30*u,z+30*v,140],[x,z,198],1.5,1.5,'terracotta');
      }
    }
    for(const i of [31,48]) {
      p.slab(s*i,87,47,4,3,14,'archShadow');
      p.slab(s*i,89,16,8,9,23,trim);
    }
  }
  if(ctx.hi) for(let i=-3;i<=3;i++) {
    p.slab(i*17,-46,100,12,60,3,trim);
    p.slab(i*17,-46,102,2,58,25,'woodDark');
    p.slab(i*17,-46,118,10,58,2,'woodDark');
  }
}

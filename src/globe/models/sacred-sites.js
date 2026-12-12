import { leonCathedral } from './leon.js';
import { BoxGeometry, ExtrudeGeometry, Shape, Path } from 'three';
import {
  addArchedWall, addBox, addCyl, addPoly, addStrut, addTorus, addTree, attachMesh
} from './primitives.js';

const { sin, cos, PI } = Math;
const sides = [-1, 1];
const white = 'whitewash', wood = 'woodDark', gold = 'gold', red = 'brick', pink = 'roseStone';

// Wide Kandyan hipped roofs, with a shallower pitch below the knee.
function canopy(ctx, x, y, z, w, d, rise, finish) {
  const tier = (bottom, top, h, lift) => {
    attachMesh(ctx, ['hip', w, d, bottom, top, h].join('_'), () => {
      const g = new BoxGeometry(w, h, d);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const t = p.getY(i) > 0 ? top : bottom;
        p.setXYZ(i, p.getX(i) * (1 - (1 - t) * d / w), p.getY(i) + h / 2, p.getZ(i) * t);
      }
      g.computeVertexNormals();
      return g;
    }, finish, x, y + lift, z);
  };
  addBox(ctx, w, .002, d, finish === gold ? 'museumBrass' : wood, x, y - .002, z);
  tier(1, .62, rise * .26, 0);
  tier(.62, .045, rise * .74, rise * .26);
  addBox(ctx, w - d + .007, .0024, .003, finish, x, y + rise - .001, z);
  if (ctx.hi || finish === gold) for (const s of sides) for (const t of sides) {
    const hip = u => [x + s * (w - d + d * u) / 2, y + rise * (u === 1 ? 0 : u ? .26 : 1), z + t * d * u / 2];
    addStrut(ctx, hip(1), hip(.62), .002, .002, finish);
    addStrut(ctx, hip(.62), hip(0), .002, .002, finish);
  }
}

function pinnacle(ctx, x, y, z) {
  addCyl(ctx, .0015, .003, .004, 8, gold, x, y, z);
  addPoly(ctx, 'dodeca', .0024, gold, x, y + .005, z);
  addCyl(ctx, 0, .0018, .01, 8, gold, x, y + .006, z);
}

function pattirippuwa(ctx) {
  const x = .066, z = .044, angle = PI / 8;
  const drum = (y, r, top, h, mat) => addCyl(ctx, top, r, h, 8, mat, x, y, z, 0, angle);
  drum(.009, .036, .034, .019, 'granite');
  drum(.028, .034, .031, .04, white);
  drum(.068, .032, .036, .004, 'marbleWarm');
  drum(.072, .036, .036, .003, white);
  drum(.075, .022, .022, .026, wood);
  drum(.075, .035, .035, .009, white);
  drum(.084, .036, .036, .0018, wood);
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, b = a + angle;
    const face = (y, r, w, h, mat) =>
      addBox(ctx, w, h, .002, mat, x + sin(a) * r, y, z + cos(a) * r, 0, a);
    face(.042, .03, .008, .016, wood);
    face(.086, .02, .008, .012, i % 2 ? 'windowAmber' : 'archShadow');
    const u = x + sin(b) * .032, v = z + cos(b) * .032;
    addCyl(ctx, .0016, .002, .017, 6, white, u, .085, v);
    if (!ctx.hi) continue;
    face(.056, .03, .011, .002, 'marbleWarm');
    face(.041, .031, .011, .002, 'marbleWarm');
    face(.042, .0316, .0008, .014, 'museumBrass');
    addBox(ctx, .005, .003, .005, white, u, .098, v, 0, b);
    for (let j = -2; j <= 2; j++) {
      addBox(ctx, .002, .0045, .001, wood, x + sin(a)*.0325 + cos(a)*j*.0043,
        .078, z + cos(a)*.0325 - sin(a)*j*.0043, 0, a);
    }
  }
  drum(.1, .044, .044, .002, wood);
  drum(.102, .044, .027, .007, 'terracotta');
  drum(.109, .027, .003, .024, 'terracotta');
  if (ctx.hi) for (let i = 0; i < 8; i++) {
    const a = i * PI / 4 + angle;
    const point = (r,y) => [x + sin(a)*r, y, z + cos(a)*r];
    addStrut(ctx, point(.044,.102), point(.027,.109), .002, .002, 'terracottaDk');
    addStrut(ctx, point(.027,.109), point(.003,.133), .002, .002, 'terracottaDk');
  }
  pinnacle(ctx,x,.132,z);
}

// The cloud wall has a pierced triangle in each scallop.
function cloudWall(ctx, x, z, y, count) {
  const pitch = .011;
  attachMesh(ctx, 'walakulu_' + count, () => {
    const shape = new Shape();
    const start = -pitch * count / 2;
    shape.moveTo(start, 0);
    shape.lineTo(start, .005);
    for (let i = 0; i < count; i++) {
      const u = start + i * pitch;
      shape.bezierCurveTo(u + .003, .005, u + .002, .01, u + .0055, .01);
      shape.bezierCurveTo(u + .009, .01, u + .008, .005, u + pitch, .005);
      const hole = new Path();
      hole.moveTo(u + .003, .003);
      hole.lineTo(u + .008, .003);
      hole.lineTo(u + .0055, .0073);
      hole.closePath();
      shape.holes.push(hole);
    }
    shape.lineTo(-start, 0);
    shape.closePath();
    return new ExtrudeGeometry(shape, {depth:.0025, bevelEnabled:false, curveSegments:4});
  }, white, x, y, z);
}

function kandy(ctx) {
  addCyl(ctx,.155,.156,.012,40,'turquoise');
  addBox(ctx,.222,.016,.133,'granite',0,.006,-.024);
  addBox(ctx,.222,.003,.133,'travertineLt',0,.022,-.024);
  addBox(ctx,.195,.014,.02,'granite',0,.006,.095);
  addBox(ctx,.195,.002,.02,'travertineLt',0,.02,.095);
  cloudWall(ctx,-.065,.041,.022,8);
  cloudWall(ctx,.026,.041,.022,3);
  cloudWall(ctx,-.059,.084,.021,7);
  cloudWall(ctx,.053,.084,.021,8);
  addBox(ctx,.036,.01,.073,'limestone',-.006,.012,.068);
  for (const s of sides) {
    const x = -.006 + s * .017;
    addBox(ctx,.003,.009,.053,white,x,.022,.066);
    addBox(ctx,.004,.001,.054,'marbleWarm',x,.031,.066);
    for (const z of [.048,.089]) {
      addBox(ctx,.005,.014,.005,white,x,.022,z);
      addCyl(ctx,.0004,.003,.005,6,'museumBrass',x,.036,z);
    }
  }
  // Royal palace galleries flanking the vaulted entrance.
  for (const [x,w,n] of [[-.065,.084,6],[.056,.078,5]]) {
    addBox(ctx,w,.039,.041,white,x,.025,.009);
    addBox(ctx,w,.002,.042,'marbleWarm',x,.041,.009);
    for (let i=0; i<n; i++) {
      const u=x+w*((i+.5)/n-.5);
      addBox(ctx,.007,.015,.002,wood,u,.046,.03);
      if (ctx.hi) {
        addBox(ctx,.008,.002,.003,white,u,.06,.031);
        addBox(ctx,.001,.014,.001,'museumBrass',u,.046,.0313);
        addBox(ctx,.004,.006,.002,'archShadow',u,.031,.03);
      }
    }
    canopy(ctx,x,.064,.009,w+.01,.056,.023,'terracotta');
  }
  addArchedWall(ctx,.041,.042,.049,.022,.031,white,-.004,.025,.011);
  for(let i=0;i<5;i++) addBox(ctx,.026,.001,.003,'limestone',-.004,.022+i*.0009,.048-i*.003);
  addTorus(ctx,.0118,.0013,6,16,'marbleWarm',-.004,.045,.036,0,0,0,PI);
  canopy(ctx,-.004,.068,.014,.054,.05,.026,'terracottaDk');
  // The gold canopy stands clear above the surrounding palace roofs.
  addBox(ctx,.085,.057,.052,wood,-.013,.025,-.05);
  for(const s of sides) {
    addBox(ctx,.084,.012,.002,'crimson',-.013,.071,-.05+s*.026);
    for(let j=-3;j<=3;j++) {
      const x=-.013+j*.014;
      addCyl(ctx,.0016,.0019,.032,8,gold,x,.067,-.05+s*.029);
      if(ctx.hi) addBox(ctx,.007,.011,.002,'windowAmber',x,.082,-.05+s*.024);
    }
  }
  addBox(ctx,.083,.014,.046,wood,-.013,.082,-.05);
  canopy(ctx,-.013,.097,-.05,.123,.078,.029,gold);
  canopy(ctx,-.013,.114,-.05,.096,.053,.026,gold);
  for (const s of sides) pinnacle(ctx,-.013+s*.022,.14,-.05);
  pattirippuwa(ctx);
  for (const s of sides) {
    addTree(ctx,'palm',s*.093,.025,-.055,1.25);
    addTree(ctx,'tropical',s*.075,.025,-.074,.81);
  }
  if(ctx.hi) for (const x of [-.097,-.061,.026,.101]) {
    addCyl(ctx,.0005,.0007,.033,6,'ironBronze',x,.026,.041);
    ['cobalt','gold','crimson',white,'terracotta'].forEach((mat,i)=>
      addBox(ctx,.0021,.008,.0006,mat,x-.001-i*.002,.05,.041));
  }
}

function trinidad(ctx) {
  addCyl(ctx,.155,.156,.012,40,'olive');
  addBox(ctx,.126,.004,.17,'cocoaHill',0,.012,-.031);
  addBox(ctx,.122,.002,.168,'adobe',0,.016,-.031);
  let seed = 104;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stone = () => [red,pink,red,'cocoaHillLt','cocoaHill'][Math.floor(rand()*5)];
  // Broken courses with staggered joints across the top of each standing bay.
  function rubble(x,z,y,w,d,n) {
    for(let i=0;i<n;i++) {
      const a = (i+.5)/n-.5;
      const h = .002+.007*rand();
      addBox(ctx,w>d?w/n:w,h,w>d?d:d/n,stone(),x+(w>d?a*w:0),y,z+(w>d?0:a*d));
    }
  }
  function arch(x,z,y,w,h,d,side=false) {
    const yaw = side?PI/2:0, span = w*.71, spring = h-.009-span/2;
    addArchedWall(ctx,w,h,d,span,h-.009,red,x,y,z,yaw,1,1,1,{segs:12});
    for(const s of sides) {
      const offset = s*w*.425;
      const u=x+(side?0:offset), v=z-(side?offset:0);
      addBox(ctx,w*.18,.005,d+.005,pink,u,y,v,0,yaw);
      addBox(ctx,w*.188,.003,d+.004,'cocoaHillLt',u,y+spring-.003,v,0,yaw);
      addBox(ctx,w*.215,.002,d+.006,pink,u,y+spring,v,0,yaw);
    }
    // The local Y axis is tangent to the arch. Shift the seated block
    // half a joint back along that tangent to centre each voussoir.
    if (ctx.hi) for(let j=0;j<13;j++){
      const a = (j+.5)*PI/13, r=span/2+.002, length=r*.233;
      const dx=cos(a)*r+sin(a)*length/2, dy=sin(a)*r-cos(a)*length/2;
      addBox(ctx,j===6?.006:.0045,length,d+.0018,j===6?'adobe':(j%3?pink:'cocoaHillLt'),
        x+(side?0:dx),y+spring+dy,z-(side?dx:0),0,yaw,a);
    }
    rubble(x,z,y+h,side?d:w,side?w:d,5);
  }
  // An open basilica, with the tallest remaining masonry around the chancel.
  for(let i=-1;i<=1;i++) {
    const x=i*.04, h=i===0?.083:i===1?.074:.062;
    arch(x,-.091,.018,.04,h,.014);
    addBox(ctx,.04,h-.009,.007,'cocoaHill',x,.018,-.101);
    addBox(ctx,.04,.006,.019,pink,x,.018+h-.01,-.091);
    if(ctx.hi) for(let j=-1;j<=1;j++) {
      const u=x+j*.012, y=.018+h-.007;
      // Musician angels in relief beneath the chancel cornice.
      addPoly(ctx,'icosa',.0026,'adobe',u,y,-.081,1,1.2,.62);
      for(const s of sides) addPoly(ctx,'octa',.003,pink,u+s*.0034,y,-.081,.65,1.23,.7).rotation.z=-s*.58;
    }
  }
  for(const s of sides){
    for(let j=0;j<4;j++){
      const z=-.068+j*.034;
      if(j<2 || s===1 && j===2) arch(s*.056,z,.018,.034,.064-.011*j,.011,true);
      else {
        const h=.01+.017*rand();
        addBox(ctx,.011,h,.034,red,s*.056,.018,z);
        rubble(s*.056,z,.018+h,.011,.034,5);
      }
      const h=[.069,.052,.021,.009][j] + .007*rand();
      const x=s*.029;
      addBox(ctx,.018,.006,.018,'cocoaHillLt',x,.018,z);
      addBox(ctx,.014,h,.014,red,x,.024,z);
      addCyl(ctx,.004,.0045,h,9,pink,x-s*.007,.024,z);
      addBox(ctx,.021,.004,.018,pink,x,.024+h,z);
      rubble(x,z,.028+h,.016,.013,3);
    }
    arch(s*.041,.047,.018,.038,s===1?.057:.041,.013);
    // The low arcaded Guaraní dwellings face the grass of the plaza.
    for(let j=0;j<5;j++){
      const z=-.027+j*.03;
      if(j!==0 || s===1) arch(s*.09,z,.012,.03,.031,.008,true);
      addBox(ctx,.021,.004,.03,'cocoaHillLt',s*.104,.012,z);
      addBox(ctx,.024,.008+.01*rand(),.005,red,s*.105,.012,z-.015);
    }
    for(let j=0;j<12;j++){
      const x=s*(.067+.013*rand()), z=.048-.146*rand();
      addPoly(ctx,'dodeca',.005,stone(),x,.014,z,1,.53,1.4,j);
    }
  }
  // Carved stone pulpit alongside the wooden visitor walkway.
  for(let j=0;j<3;j++) addBox(ctx,.04-j*.004,.003,.019-j*.003,pink,0,.018+.003*j,-.071);
  addCyl(ctx,.007,.009,.013,8,red,-.018,.018,-.018);
  addCyl(ctx,.011,.006,.006,8,pink,-.018,.031,-.018);
  addCyl(ctx,.011,.011,.01,8,red,-.018,.037,-.018);
  addCyl(ctx,.012,.012,.002,8,'adobe',-.018,.047,-.018);
  for(let j=0;j<8;j++){
    const a=j*PI/4;
    addPoly(ctx,'octa',.0025,pink,-.018+.011*cos(a),.042,-.018+.011*sin(a),1,1.6,1);
  }
  addBox(ctx,.011,.0016,.183,wood,0,.018,-.06+.0915);
  if(ctx.hi) for(let j=0;j<61;j++) addBox(ctx,.011,.0005,.0028,'agedCedar',0,.0196,-.0585+j*.003);
  for(const s of sides) for(let i=0;i<9;i++) {
    addBox(ctx,.001,.008,.001,wood,s*.005,.012,.057+i*.008);
  }
}
export function sacredSite(ctx) {
  const name = ctx.landmark?.name;
  if (/^León Cathedral/i.test(name)) leonCathedral(ctx);
  else if (/Sacred City of Kandy/i.test(name)) kandy(ctx);
  else if (/Jesuit Missions.*Trinidad/i.test(name)) trinidad(ctx);
  else return false;
  return true;
}

import { CylinderGeometry } from 'three';
import { HALF_PI, attachMesh, addBox, addCyl, addDome, addSphere, addTree, addTorus,
  addPyramid, addCone, addGableRoof, addStrut, addArchedWall } from './primitives.js';
import { sides, portal, stairs } from './architecture-details.js';

// The atlas's "modern skyline" category includes six low-rise civic sites.
// Preserve the diagnostic section and roof plan even in the globe version.
function alexandria(ctx) {
  const n = ctx.hi ? 48 : 24;
  addCyl(ctx, 0.132, 0.134, 0.003, n, 'turquoise', 0, 0.014, 0);
  // Keep the drum level on the water. Only the roofline tilts towards the sea.
  attachMesh(ctx, 'alexandriaDrum'+n, () => {
    const g = new CylinderGeometry(0.099, 0.099, 0.082, n);
    const p = g.attributes.position;
    for (let i=0; i<p.count; i++) if (p.getY(i)>0) p.setY(i, 0.041-0.48*p.getZ(i));
    g.computeVertexNormals();
    return g;
  }, 'graniteLt', -0.018, 0.057, -0.014);
  const angle = Math.atan(0.48);
  const disc = addCyl(ctx, 0.101, 0.101, 0.004, n, 'steel', -0.018, 0.098, -0.014, angle);
  disc.scale.z = 1 / Math.cos(angle);
  for (let j=-6; j<=6; j++) {
    const z = j*0.014;
    const w = 2*Math.sqrt(0.095**2 - z*z);
    addBox(ctx, w, 0.003, 0.011, j%3 ? 'slateRoof' : 'glassSky', -0.018, 0.103-z*0.48, z-0.014, angle);
    if (ctx.hi) for(let i=1; i<w/0.015; i++) {
      addBox(ctx, 0.0017, 0.004, 0.013, 'titanium', -0.018-w/2+i*0.015, 0.103-z*0.48, z-0.014, angle);
    }
  }
  addBox(ctx, 0.197, 0.007, 0.019, 'marble', 0, 0.025, 0.091);
  for(let i=-3; i<=3; i++) addBox(ctx, 0.004, 0.012, 0.016, 'steel', i*0.03, 0.015, 0.091);
  addSphere(ctx, 0.029, 14, 10, 'pitchTar', 0.092, 0.04, 0.035);
  for(const offset of [-0.012,0,0.012]) {
    addTorus(ctx, Math.sqrt(0.029**2-offset**2), 0.0011, 4, 18, 'beaconCyan', 0.092+offset, 0.04, 0.035, 0, HALF_PI);
  }
}

function pristina(ctx) {
  // Eleven interlocked volumes. Each carries nine translucent domes.
  const blocks = [[-1,-1,3],[0,-1,5],[1,-1,4],[-2,0,2],[-1,0,4],[0,0,6],
    [1,0,3],[2,0,2],[-1,1,2],[0,1,3],[1,1,2]];
  for (const [u,v,floors] of blocks) {
    const x=u*0.051, z=v*0.051-0.009, h=floors*0.021;
    addBox(ctx, 0.051, h, 0.051, 'ironBronze', x, 0.014, z);
    addBox(ctx, 0.052, 0.003, 0.052, 'graniteLt', x, 0.014+h, z);
    for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) {
      addDome(ctx, 0.0078, 0.87, ctx.hi?10:6, ctx.hi?5:3, 'operaSail', x+i*0.017, 0.017+h, z+j*0.017);
    }
    for (const [dx,dz] of [[0,1],[1,0],[0,-1],[-1,0]]) {
      const lower = blocks.find(([a,b])=>u+dx===a && v+dz===b)?.[2] || 0;
      for(let j=lower;j<floors;j++) {
        const y=0.014+0.021*j, fx=x+dx*0.026, fz=z+dz*0.026;
        addBox(ctx, 0.051, 0.002, 0.002, 'titanium', fx, y, fz, 0, dx*HALF_PI);
        if (ctx.hi) for (const s of sides) for (const k of sides) {
          addStrut(ctx,[fx+s*dz*0.025,y,fz+s*dx*0.025],[fx,y+0.01+k*0.01,fz],0.0015,0.0015,'steel');
        }
      }
    }
  }
  stairs(ctx,0.061,0.014,0.101,0.002,0.007,5);
  addBox(ctx,0.048,0.023,0.006,'glassSky',0,0.022,0.069);
  addBox(ctx,0.059,0.004,0.019,'titanium',0,0.045,0.075);
}

function doha(ctx) {
  // The desert rose is a low chain of interlocked galleries enclosing
  // a court. Sloping discs shade recessed glazing along the outer street.
  const n=ctx.hi?36:18;
  const lens=(x,y,z,r,tilt,heading,finish)=>{
    const panel=addSphere(ctx,r,n,8,finish,x,y,z,1,0.076,1);
    panel.rotation.set(tilt,heading,0,'YXZ');
    if (ctx.hi) {
      const ring=addTorus(ctx,r*0.993,0.00065,4,n,'limestone',x,y,z);
      ring.rotation.copy(panel.rotation);
      ring.rotateX(HALF_PI);
    }
  };
  // Gallery centres, heights, roof pitches and radius in thousandths.
  const chain=[
    [-42,50,25,0.19,31],[-85,32,39,-0.39,40],[-91,-17,43,0.38,43],
    [-61,-59,35,-0.22,39],[-12,-68,49,0.31,42],[44,-62,38,-0.37,43],
    [87,-25,31,0.18,40],[79,25,42,-0.27,45],[40,55,32,0.25,36]
  ];
  for (const [i,[u,v,rise,tilt,size]] of chain.entries()) {
    const x=u/1000, z=v/1000, h=rise/1000, r=size/1000;
    const a=Math.atan2(x,z);
    addCyl(ctx,r*0.66,r*0.58,h*0.74,14,'glassSky',x,0.014,z);
    addCyl(ctx,r*0.65,r*0.64,h*0.34,14,'sandLight',x,0.014+h*0.69,z);
    lens(x,0.014+h,z,r,tilt,a,'marbleWarm');
    // Lean one disc into the street side of selected galleries. The
    // lower edge meets the pavement and the upper edge cuts the roofline.
    if(i%2 || i===4) {
      const radius=r*0.75, slope=1.13;
      lens(x+0.49*r*Math.sin(a),0.014+radius*Math.sin(slope),z+0.49*r*Math.cos(a),
        radius,slope,a+0.26,'sandLight');
    }
  }
  // Restored old palace with its arched courtyard visible in the centre.
  addBox(ctx,0.065,0.025,0.027,'limestone',0,0.014,-0.018);
  addBox(ctx,0.067,0.002,0.03,'marbleWarm',0,0.039,-0.018);
  for(let i=-2;i<=2;i++) portal(ctx,i*0.012,0.014,-0.004,0.012,0.021,'marbleWarm');
  addBox(ctx,0.079,0.002,0.071,'marbleWarm',0,0.014,0.032);
  addBox(ctx,0.028,0.001,0.058,'turquoise',0,0.016,0.035);
  for (const s of sides) addTree(ctx,'palm',s*0.056,0.014,0.095,0.62);
}

function asmara(ctx) {
  // The service station's cantilevered aircraft wings face the boulevard.
  addBox(ctx,0.078,0.055,0.068,'ochrePlaza',0,0.014,0.037);
  addBox(ctx,0.081,0.024,0.059,'operaGlass',0,0.031,0.048);
  for(let i=-3;i<=3;i++) addBox(ctx,0.0025,0.025,0.004,'marble',i*0.012,0.031,0.078);
  addBox(ctx,0.046,0.017,0.046,'whitewash',0,0.069,0.036);
  for(const s of sides) {
    addBox(ctx,0.112,0.006,0.057,'marbleWarm',s*0.079,0.075,0.044,0,0,s*0.17);
    addStrut(ctx,[s*0.025,0.041,0.034],[s*0.084,0.079,0.034],0.005,0.01,'travertineLt');
    for(const dz of [-0.023,0.023]) addTree(ctx,'palm',s*0.105,0.014,-0.05+dz,0.66);
  }
  addBox(ctx,0.138,0.086,0.055,'pastelCoral',0,0.014,-0.057);
  addBox(ctx,0.047,0.126,0.061,'ochrePlaza',-0.028,0.014,-0.055);
  for(let i=0;i<3;i++) {
    addBox(ctx,0.145,0.004,0.062,'marbleWarm',0,0.06+i*0.016,-0.056);
    addBox(ctx,0.006,0.091,0.007,'marbleWarm',-0.042+i*0.014,0.055,-0.022);
  }
  addBox(ctx,0.137,0.01,0.023,'crimson',0,0.048,-0.015);
  for(let i=-2;i<=2;i++) addBox(ctx,0.014,0.027,0.01,'windowAmber',i*0.026,0.014,-0.024);
}

function whiteCity(ctx) {
  // Rounded corner balconies, vertical stairwell glazing and a rooftop
  // pergola. Glazing sits behind the pale balcony edge so it casts a shadow.
  const n=ctx.hi?28:14;
  const x=-0.056, z=-0.048;
  for(let i=0;i<4;i++) {
    const y=0.014+i*0.027;
    addBox(ctx,0.067,0.027,0.049,'marble',x-0.017,y,z);
    addCyl(ctx,0.0245,0.0245,0.027,n,'marble',x+0.016,y,z);
    addCyl(ctx,0.025,0.025,0.013,n,'slateRoof',x+0.016,y+0.009,z);
    addBox(ctx,0.063,0.013,0.05,'slateRoof',x-0.013,y+0.009,z);
    addCyl(ctx,0.031,0.031,0.006,n,'whitewash',x+0.016,y+0.002,z);
    addBox(ctx,0.065,0.006,0.062,'whitewash',x-0.016,y+0.002,z);
    for (let j=-2;j<3;j++) addBox(ctx,0.0018,0.013,0.051,'titanium',x+j*0.012,y+0.009,z);
  }
  addBox(ctx,0.019,0.128,0.062,'marbleWarm',-0.098,0.014,z);
  addBox(ctx,0.008,0.11,0.063,'glassSky',-0.098,0.021,z);
  for (const side of sides) for (let i=0;i<4;i++) {
    addCyl(ctx,0.0015,0.0015,0.017,6,'marble',-0.081+0.016*i,0.122,z+side*0.02);
  }
  for(let i=0;i<8;i++) addBox(ctx,0.005,0.002,0.046,'marble',-0.081+0.007*i,0.139,z);

  // The second block rises on slender pilotis, with a recessed corner,
  // a service tower and full-length sunshades beside a line of portholes.
  addBox(ctx,0.038,0.121,0.052,'marble',0.088,0.014,-0.033);
  for(let i=0;i<5;i++) {
    addCyl(ctx,0.0045,0.0045,0.002,12,'slateRoof',0.089,0.026+0.022*i,-0.007,HALF_PI);
    addTorus(ctx,0.005,0.001,4,12,'whitewash',0.089,0.026+0.022*i,-0.004);
  }
  for(const s of sides) for(let i=0;i<4;i++)
    addCyl(ctx,0.002,0.0024,0.022,6,'whitewash',0.023+0.016*i,0.014,-0.045+s*0.019);
  for(let i=0;i<4;i++) {
    const base=0.036+i*0.023;
    addBox(ctx,0.065,0.023,0.048,'whitewash',0.046,base,-0.046);
    addBox(ctx,0.057,0.011,0.049,'operaGlass',0.045,base+0.006,-0.046);
    addBox(ctx,0.069,0.003,0.06,'marble',0.045,base,-0.046);
    for (let j=0;j<5;j++) addBox(ctx,0.002,0.011,0.051,'marble',0.026+j*0.01,base+0.006,-0.046);
  }
  addBox(ctx,0.067,0.004,0.056,'marble',0.046,0.128,-0.046);
  addBox(ctx,0.036,0.014,0.032,'marbleWarm',0.058,0.132,-0.054);
  // A broad cinema frontage with scalloped balconies and a projecting
  // marquee faces the palm-lined square. Leave an open lane to the sea.
  addBox(ctx,0.121,0.069,0.043,'marbleWarm',0,0.014,0.051);
  for(let i=-2;i<=2;i++) {
    const u=i*0.022;
    addBox(ctx,0.016,0.021,0.044,'operaGlass',u,0.014,0.051);
    addBox(ctx,0.001,0.02,0.045,'gold',u,0.014,0.051);
  }
  for(let i=0;i<2;i++) {
    const base=0.039+i*0.022;
    for(const s of sides) {
      const u=s*0.036;
      addCyl(ctx,0.023,0.023,0.015,n,'slateRoof',u,base,0.069).scale.z=0.52;
      addCyl(ctx,0.025,0.025,0.006,n,'marble',u,base,0.069).scale.z=0.75;
      addBox(ctx,0.034,0.011,0.002,'slateRoof',u,base+0.005,0.029);
    }
  }
  addBox(ctx,0.022,0.055,0.02,'marble',0,0.038,0.071);
  for(let i=-1;i<=1;i++) addBox(ctx,0.003,0.044,0.002,'glassSky',i*0.005,0.043,0.081);
  addBox(ctx,0.116,0.004,0.024,'marble',0,0.035,0.082);
  addBox(ctx,0.111,0.002,0.003,'windowAmber',0,0.033,0.091);
  for(const s of sides) {
    addTree(ctx,'palm',s*0.095,0.014,0.056,0.86);
    addTree(ctx,'palm',s*0.077,0.014,0.095,0.66);
    addBox(ctx,0.014,0.002,0.063,'olive',s*0.078,0.014,0.065);
  }
}

function vaduz(ctx) {
  addBox(ctx,0.188,0.088,0.107,'pitchTar',-0.011,0.014,-0.039);
  // A recessed, lit gallery and thin glazing bars below the polished
  // black concrete monolith. Let reflected light catch the parapet.
  addBox(ctx,0.158,0.025,0.109,'slateBlue',0,0.014,-0.039);
  for(let i=-4;i<4;i++) {
    const x=(i+.5)*.017;
    addBox(ctx,.014,.021,.001,i%3?'windowAmber':'glassSky',x,.015,.016);
    addBox(ctx,.014,.003,.001,'ironBronze',x,.033,.0167);
  }
  addBox(ctx,.189,.0016,.108,'titanium',-.011,.102,-.039);
  addBox(ctx,.167,.002,.009,'titanium',0,.039,.019);
  addBox(ctx,.056,.002,.013,'basalt',.025,.014,.023);
  for (const s of sides) {
    addBox(ctx,.003,.06,.109,'basalt',-.011+s*.093,.041,-.039);
    addBox(ctx,.006,.002,.005,'windowAmber',s*.076,.036,.018);
  }
  for(let i=-4;i<=4;i++) addBox(ctx,0.002,0.025,0.11,'titanium',i*0.017,0.014,-0.039);
  addBox(ctx,0.082,0.009,0.065,'basalt',0,0.014,0.063);
  for(const s of sides) {
    addTorus(ctx,0.032,0.007,6,22,'ironBronze',0,0.059,0.063,0,s*0.75,s*0.28);
    addTree(ctx,'broadleaf',0.084*s,0.014,0.067,0.86);
  }
}

export const modernCities = { EG:alexandria, XK:pristina, ER:asmara, QA:doha, IL:whiteCity, LI:vaduz };

// Masonry elevations share classical details, but differ in plan, heights,
// and the cadence of recesses from one civic building to another.
function facade(ctx, x, z, w, d, h, mat, count, floors, base=0.014) {
  addBox(ctx,w,h,d,mat,x,base,z);
  addBox(ctx,w+0.004,0.004,d+0.004,'marbleWarm',x,base+h,z);
  const pitch=w/count;
  for(let j=0;j<floors;j++) {
    const y=base+h*j/floors;
    if (j) addBox(ctx,w+0.003,0.003,d+0.003,'limestone',x,y,z);
    for(let i=0;i<count;i++) {
      const px=x+(i-(count-1)/2)*pitch;
      addBox(ctx,pitch*0.5,h*0.53/floors,d+0.002,(i+j)%4?'operaGlass':'windowAmber',px,y+h*0.22/floors,z);
      if(ctx.hi) addBox(ctx,pitch*0.61,0.002,d+0.004,'travertineLt',px,y+h*0.19/floors,z);
    }
  }
}

function brussels(ctx) {
  // Long asymmetrical Gothic town hall, open-work octagonal spire and
  // gilded stepped guildhall gables enclosing the ends of the square.
  facade(ctx,0,-0.046,0.207,0.054,0.079,'limestone',13,2);
  addGableRoof(ctx,0.213,0.061,0.049,'slateRoof',0,0.097,-0.046);
  for(let i=-5;i<=5;i++) {
    const x=i*0.018;
    addArchedWall(ctx,0.018,0.032,0.008,0.013,0.027,'marbleWarm',x,0.014,-0.011,0,1,1,1,{pointed:true});
    addBox(ctx,0.009,0.013,0.013,'limestone',x,0.104,-0.023);
    addPyramid(ctx,0.006,0.012,'slateRoof',x,0.117,-0.023);
  }
  const x=0.011;
  addBox(ctx,0.035,0.142,0.045,'travertineLt',x,0.014,-0.021);
  for(let j=0;j<3;j++) {
    const y=0.156+j*0.023, r=0.019-0.002*j;
    addCyl(ctx,r,r,0.021,8,'archShadow',x,y,-0.021);
    addCyl(ctx,r+0.004,r+0.004,0.002,8,'marble',x,y+0.021,-0.021);
    for(let i=0;i<8;i++) addCyl(ctx,0.002,0.002,0.021,5,'marbleWarm',x+r*Math.sin(i*Math.PI/4),y,-0.021+r*Math.cos(i*Math.PI/4));
  }
  addCone(ctx,0.017,0.068,8,'slateRoof',x,0.225,-0.021);
  addSphere(ctx,0.004,6,5,'gold',x,0.294,-0.021);
  for(const side of sides) for(let i=0;i<3;i++) {
    const x=side*(0.056+i*0.029), z=0.068-0.013*i;
    const h=0.05+0.011*((i+side+1)%3);
    facade(ctx,x,z,0.028,0.034,h,i===1?'brick':'sandstone',2,2);
    for(let j=0;j<3;j++) {
      addBox(ctx,0.027-j*0.007,0.007,0.032,'travertineLt',x,0.018+h+0.007*j,z);
      addBox(ctx,0.028-j*0.007,0.002,0.034,'gold',x,0.023+h+0.007*j,z);
    }
  }
}

function andorra(ctx) {
  facade(ctx,0,-0.019,0.177,0.088,0.085,'granite',5,2);
  addGableRoof(ctx,0.194,0.099,0.046,'slateRoof',0,0.103,-0.019);
  portal(ctx,0,0.014,0.028,0.035,0.044,'graniteLt');
  for(const s of sides) addBox(ctx,0.014,0.04,0.017,'basalt',s*0.069,0.122,-0.021);
  addCyl(ctx,0.019,0.018,0.109,12,'graniteLt',0.084,0.014,0.021);
  addCone(ctx,0.022,0.046,12,'slateRoof',0.084,0.123,0.021);
  addTree(ctx,'broadleaf',-0.082,0.014,0.067,0.95);
  addBox(ctx,0.078,0.005,0.076,'emeraldLt',0.063,0.014,0.072);
}

function dublin(ctx) {
  for(const s of sides) {
    facade(ctx,s*0.086,-0.024,0.043,0.119,0.074,'graniteLt',3,3);
    addGableRoof(ctx,0.123,0.046,0.017,'ironDark',s*0.086,0.092,-0.024,HALF_PI);
    addBox(ctx,0.055,0.003,0.081,'emerald',s*0.074,0.014,0.077);
  }
  facade(ctx,0,-0.08,0.145,0.04,0.069,'travertine',9,2);
  addGableRoof(ctx,0.147,0.042,0.018,'slateRoof',0,0.087,-0.08);
  addArchedWall(ctx,0.06,0.079,0.05,0.036,0.063,'limestone',0,0.014,0.029);
  for(const y of [0.09,0.123,0.176]) addBox(ctx,0.064,0.006,0.055,'marbleWarm',0,y,0.029);
  addBox(ctx,0.053,0.031,0.047,'graniteLt',0,0.094,0.029);
  addCyl(ctx,0.011,0.011,0.051,16,'archShadow',0,0.109,0.0035,HALF_PI);
  addCyl(ctx,0.009,0.009,0.052,16,'marble',0,0.109,0.003,HALF_PI);
  for(let i=0;i<8;i++) addCyl(ctx,0.003,0.004,0.047,6,'limestone',0.022*Math.cos(i*Math.PI/4),0.129,0.029+0.022*Math.sin(i*Math.PI/4));
  addCyl(ctx,0.008,0.015,0.017,8,'ironBronze',0,0.155,0.029);
  addDome(ctx,0.029,1.1,12,6,'verdigris',0,0.182,0.029);
  addCyl(ctx,0.002,0.004,0.022,6,'gold',0,0.211,0.029);
}

function monaco(ctx) {
  addCyl(ctx,0.143,0.143,0.003,24,'oceanDeep',0,0.014,0);
  for(let i=-5;i<=5;i++) {
    const x=i*0.021;
    addCyl(ctx,0.021,0.032,0.075,7,'graniteLt',x,0.017,-0.011);
    addCyl(ctx,0.015,0.023,0.048+0.019*Math.cos(i*5),6,'limestone',x,0.017,0.02+0.013*Math.sin(2*i));
  }
  addBox(ctx,0.22,0.079,0.073,'graniteLt',0,0.017,-0.026);
  for(let i=-6;i<=6;i++) addArchedWall(ctx,0.017,0.059,0.018,0.01,0.052,'travertine',i*0.017,0.037,0.019);
  facade(ctx,0,-0.023,0.219,0.084,0.058,'marbleWarm',13,2,0.096);
  for(const i of [-1,0,1]) {
    facade(ctx,i*0.087,-0.018,0.048,0.098,0.074,'limestone',3,2,0.096);
    addGableRoof(ctx,0.101,0.051,0.013,'slateRoof',i*0.087,0.174,-0.018,HALF_PI);
  }
}


function classicalGallery(ctx, spain) {
  const wall=spain?'brick':'whitewash';
  facade(ctx,0,-0.034,0.22,0.082,0.081,wall,13,2);
  addGableRoof(ctx,0.228,0.09,0.025,spain?'terracotta':'slateRoof',0,0.099,-0.034);
  stairs(ctx,0.117,0.014,0.078,0.004,0.009,5);
  for(let i=-2.5;i<=2.5;i++) {
    addCyl(ctx,0.0045,0.006,0.074,10,'marble',i*0.019,0.034,0.042);
    addBox(ctx,0.014,0.005,0.014,'marbleWarm',i*0.019,0.103,0.042);
  }
  addBox(ctx,0.121,0.011,0.05,'travertineLt',0,0.108,0.026);
  if(spain) {
    addBox(ctx,0.121,0.025,0.05,'limestone',0,0.119,0.026);
    for(const s of sides) facade(ctx,s*0.089,0.021,0.049,0.05,0.087,'travertine',3,2);
    addBox(ctx,0.027,0.018,0.021,'graniteLt',0,0.014,0.111);
    addSphere(ctx,0.011,8,5,'ironBronze',0,0.043,0.111,0.62,1.25,0.67);
    addSphere(ctx,0.005,8,5,'ironBronze',0,0.06,0.111);
  } else {
    addGableRoof(ctx,0.053,0.124,0.031,'marble',0,0.119,0.026,HALF_PI);
    for(const s of sides) addTree(ctx,'broadleaf',0.093*s,0.014,0.064,1.05);
  }
}

function courtyard(ctx) {
  for(const s of sides) {
    for(let i=-2;i<=2;i++) {
      const z=0.037*i;
      facade(ctx,s*0.073,z,0.048,0.037,0.066,'travertineLt',3,2);
      addArchedWall(ctx,0.037,0.036,0.009,0.026,0.029,'marbleWarm',s*0.047,0.014,z,HALF_PI);
    }
    addGableRoof(ctx,0.19,0.052,0.016,'terracotta',s*0.073,0.084,0,HALF_PI);
  }
  facade(ctx,0,-0.075,0.113,0.039,0.096,'ochrePlaza',7,3);
  addGableRoof(ctx,0.116,0.043,0.015,'terracotta',0,0.114,-0.075);
  addBox(ctx,0.073,0.003,0.126,'olive',0,0.014,0.016);
  addCyl(ctx,0.022,0.025,0.008,14,'travertine',0,0.017,0.026);
  addSphere(ctx,0.022,16,10,'gold',0,0.046,0.026);
  addTorus(ctx,0.022,0.0014,4,16,'ironBronze',0,0.046,0.026,0.63,0.27);
}

function buenosAires(ctx) {
  facade(ctx,0,-0.041,0.212,0.101,0.095,'travertineLt',13,3);
  addGableRoof(ctx,0.214,0.108,0.029,'slateRoof',0,0.113,-0.041);
  facade(ctx,0,-0.006,0.104,0.063,0.117,'limestone',5,3);
  addGableRoof(ctx,0.07,0.11,0.024,'marbleWarm',0,0.135,-0.006,HALF_PI);
  for(let i=-2;i<=2;i++) {
    portal(ctx,i*0.02,0.014,0.027,0.02,0.042,'marbleWarm');
    addCyl(ctx,0.003,0.0035,0.063,6,'marble',i*0.02,0.059,0.033);
  }
  addBox(ctx,0.116,0.006,0.014,'travertine',0,0.122,0.033);
  const colors=['pastelBlue','ochrePlaza','vermilion','emerald','pastelCoral','cobalt'];
  for(let i=0;i<6;i++) {
    const x=(i<3?-1:1)*(0.041+i%3*0.028);
    const h=0.037+0.009*(i%3);
    facade(ctx,x,0.077,0.028,0.034,h,colors[i],2,2);
    addBox(ctx,0.028,0.002,0.009,'ironDark',x,h/2+0.014,0.098);
  }
}

function minsk(ctx) {
  facade(ctx,0,-0.022,0.174,0.091,0.079,'whitewash',11,2);
  addGableRoof(ctx,0.182,0.096,0.038,'verdigris',0,0.097,-0.022);
  addBox(ctx,0.044,0.157,0.044,'marble',0,0.014,0.013);
  for(const s of sides) {
    for(let j=0;j<4;j++) addCyl(ctx,0.004,0.005,0.072,8,'marble',s*(0.02+0.019*j),0.014,0.052);
    addBox(ctx,0.08,0.007,0.04,'travertineLt',0.045*s,0.086,0.039);
    addGableRoof(ctx,0.044,0.083,0.023,'whitewash',0.045*s,0.093,0.039,HALF_PI);
  }
  addCyl(ctx,0.015,0.015,0.046,12,'ironDark',0,0.145,-0.01,HALF_PI);
  addCyl(ctx,0.013,0.013,0.047,12,'marble',0,0.145,-0.0105,HALF_PI);
  addPyramid(ctx,0.027,0.047,'verdigris',0,0.171,0.013);
  addCone(ctx,0.003,0.036,6,'gold',0,0.218,0.013);
}

export const civicSites = {
  BE: brussels, AD: andorra, IE: dublin, MC: monaco, VA: courtyard, BY: minsk,
  ES: ctx => classicalGallery(ctx, true), EE: ctx => classicalGallery(ctx, false), AR: buenosAires
};

function bruges(ctx) {
  addBox(ctx,0.204,0.003,0.053,'oceanDeep',0,0.014,0.077);
  for(const s of sides) {
    addBox(ctx,0.204,0.01,0.005,'graniteLt',0,0.014,0.077+s*0.028);
    for(let i=0;i<2;i++) {
      const x=s*(0.053+i*0.042), h=0.082-i*0.018;
      facade(ctx,x,-0.022,0.041,0.077,h,i?'sandstone':'brick',2,2);
      addGableRoof(ctx,0.078,0.041,0.036,'slateRoof',x,h+0.018,-0.022,HALF_PI);
      for(let j=0;j<4;j++) addBox(ctx,0.042-0.01*j,0.01,0.008,'brick',x,h+0.018+j*0.01,0.018);
    }
    addArchedWall(ctx,0.081,0.034,0.005,0.053,0.024,'limestone',s*0.019,0.014,0.077,HALF_PI);
  }
  addBox(ctx,0.042,0.004,0.085,'travertine',0,0.048,0.077);
  addBox(ctx,0.062,0.144,0.064,'brick',0,0.014,-0.027);
  for(const y of [0.067,0.117,0.154]) addBox(ctx,0.067,0.005,0.07,'travertineLt',0,y,-0.027);
  addCyl(ctx,0.017,0.017,0.066,14,'ironDark',0,0.091,-0.06,HALF_PI);
  addCyl(ctx,0.014,0.014,0.068,14,'gold',0,0.091,-0.061,HALF_PI);
  addCyl(ctx,0.029,0.029,0.067,8,'limestone',0,0.159,-0.027);
  for(let i=0;i<8;i++) {
    const a=(i+0.5)*Math.PI/4;
    addBox(ctx,0.009,0.038,0.003,'archShadow',0.027*Math.sin(a),0.17,-0.027+0.027*Math.cos(a),0,a);
    addBox(ctx,0.011,0.009,0.006,'travertine',0.027*Math.sin(a),0.226,-0.027+0.027*Math.cos(a),0,a);
  }
  addCyl(ctx,0.033,0.033,0.005,8,'marbleWarm',0,0.221,-0.027);
}

function balkanSquare(ctx, tirana) {
  const x=tirana?-0.031:0.031;
  addBox(ctx,0.089,0.065,0.085,'limestone',x,0.014,-0.043);
  addCyl(ctx,0.043,0.047,0.017,12,'travertineLt',x,0.079,-0.043);
  addDome(ctx,0.043,0.76,16,8,'slateRoof',x,0.096,-0.043);
  for(let i=-2;i<=2;i++) {
    addArchedWall(ctx,0.019,0.041,0.007,0.013,0.035,'marble',x+i*0.019,0.014,0.018);
    addBox(ctx,0.009,0.018,0.087,'operaGlass',x+i*0.017,0.032,-0.043);
  }
  addBox(ctx,0.098,0.006,0.027,'slateRoof',x,0.055,0.01);
  const minaret=x*2.77;
  addCyl(ctx,0.009,0.012,0.159,10,'whitewash',minaret,0.014,-0.014);
  addCyl(ctx,0.015,0.009,0.013,10,'travertine',minaret,0.13,-0.014);
  addCone(ctx,0.011,0.054,10,'slateRoof',minaret,0.173,-0.014);
  if(tirana) {
    addBox(ctx,0.035,0.137,0.035,'limestone',0.064,0.014,-0.046);
    addCyl(ctx,0.013,0.013,0.036,12,'marble',0.064,0.129,-0.064,HALF_PI);
    addBox(ctx,0.002,0.009,0.037,'ironDark',0.064,0.129,-0.064+0.018);
    addPyramid(ctx,0.024,0.039,'terracotta',0.064,0.151,-0.046);
    for(let i=0;i<4;i++) addTree(ctx,'broadleaf',0.089,0.014,0.001+i*0.026,0.47);
  } else {
    for(let i=-2;i<=2;i++) {
      const z=i*0.036;
      facade(ctx,-0.081,z,0.057,0.035,0.036,'woodWarm',3,1);
      addPyramid(ctx,0.021,0.016,'terracotta',-0.08,0.054,z);
    }
    // The timber Sebilj fountain stands clear of the bazaar roofs.
    addCyl(ctx,0.023,0.026,0.009,8,'limestone',0,0.014,0.079);
    addCyl(ctx,0.013,0.016,0.049,8,'woodWarm',0,0.023,0.079);
    addCyl(ctx,0.016,0.032,0.012,8,'woodDark',0,0.072,0.079);
    addDome(ctx,0.016,0.85,8,5,'verdigris',0,0.084,0.079);
  }
}

export const townSquares = { BE: bruges, AL: ctx => balkanSquare(ctx,true), BA: ctx => balkanSquare(ctx,false) };

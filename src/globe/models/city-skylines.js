import { waterside } from './waterside-parts.js';
import { terrainStrips } from './nature-relief.js';
import { kunstmuseum } from './kunst-museum.js';
import { bronzeCast, skanderbeg } from './clock-square.js';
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

// A screen of octagons and small connecting diamonds, joined by finish
// so even the full lattice around the upper storeys needs few batches.
function libraryScreen(ctx) {
  const frame=terrainStrips(ctx,'pristinaWeave_'+ctx.detail);
  function bay(dx,dz,x,z,y,lit) {
    const pos=(u,v,d)=>[x+.001*(dz*u+dx*d),y+.001*v,z+.001*(dz*d-dx*u)];
    const line=(u,v,a,b,m,w,d)=>{
      const k=.5*w/Math.hypot(a-u,b-v);
      const end=(x,y)=>[-1,1].map(s=>pos(x+s*(b-v)*k,y-s*(a-u)*k,d));
      frame.join(end(u,v),end(a,b),[m]);
    };
    const n=ctx.hi?5:3, step=51/n;
    for(let j=0;j<n;j++) {
      const u=-25.5+step*(j+.5), r=step*.44;
      line(u,2,u,19,lit && j%2?'windowAmber':'operaGlass',step*.85,.25);
      if(ctx.hi)line(u,3,u,18,'ironDark',1,.48);
      const rows=ctx.hi?2:1;
      for(let k=0;k<rows;k++) {
        const v=(k+.5)*21/rows;
        const points=[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]];
        for(let i=0;i<8;i++) {
          const [a,b]=points[i], [c,d]=points[(i+1)%8];
          line(u+a*r,v+b*r,u+c*r,v+d*r,'titanium',ctx.hi?.87:1.4,1);
        }
        if(ctx.hi) for(const s of sides) line(u,v+s*r,u,v+s*5.5,'titanium',1.5,1);
      }
    }
    line(-25,1,25,1,'steel',2,1);
    for(const s of sides) line(s*25,0,s*25,21,'steel',1.6,1);
  }
  return {bay, finish:frame.finish};
}

function pristina(ctx) {
  const screen=libraryScreen(ctx);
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
        if (!u && v===1 && dz===1 && j===0) continue;
        screen.bay(dx,dz,fx,fz,y,(u+v+j)%3===0);
      }
    }
  }
  screen.finish();
  stairs(ctx,0.061,0.014,0.101,0.002,0.007,5);
  addBox(ctx,0.048,0.023,0.006,'glassSky',0,0.022,0.069);
  addBox(ctx,0.059,0.004,0.019,'titanium',0,0.045,0.075);
  const p=waterside(ctx);
  for(let i=-3;i<=3;i++) {
    p.slab(i*7,72,24,6,2,19,i%3?'slateBlue':'windowAmber');
    p.slab(i*7+3,73,24,1.1,1.6,20,'ironDark');
  }
  p.slab(0,74,39,46,1,1.6,'titanium');
  for(const s of sides) p.round(s*25,81,21,1.6,24,'steel');
  // The freestanding NEWBORN sculpture beside the library.
  const glyphs=[
    [[0,0],[0,10],[7,0],[7,10]],[[7,0],[0,0],[0,10],[7,10]],
    [[0,10],[1,0],[3.5,6],[6,0],[7,10]],[[0,0],[0,10],[5,10],[7,8],[5,5],[0,5],[5,5],[7,2],[5,0],[0,0]],
    [[0,0],[0,10],[7,10],[7,0],[0,0]],[[0,0],[0,10],[6,10],[7,7],[5,5],[0,5],[7,0]]
  ];
  glyphs.push(glyphs[0]);
  p.slab(-69,89,14,75,8,1.5,'graniteLt');
  for(const [i,letter] of glyphs.entries()) {
    const x=-102+10*i;
    for(let j=1;j<letter.length;j++) {
      const [a,b]=letter[j-1],[c,d]=letter[j];
      p.truss([x+a,89,b+15.5],[x+c,89,d+15.5],2.1,3,'gold');
    }
    if(i===1) p.slab(x+3,89,19.5,6,3,2,'gold');
  }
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
  // A return balcony and louvred stair on the exposed side elevation.
  for(let i=0;i<5;i++){
    const y=.022+.022*i;
    addBox(ctx,.002,.011,.032,i%3?'slateRoof':'windowAmber',.107,y,-.038);
    for(const v of [-.047,-.033])addBox(ctx,.003,.012,.0018,'titanium',.108,y,v);
    addBox(ctx,.01,.002,.037,'whitewash',.11,y-.002,-.038);
    addBox(ctx,.001,.004,.037,'marbleWarm',.114,y,-.038);
    for(const v of [-.056,-.02])addBox(ctx,.009,.004,.001,'marbleWarm',.11,y,v);
  }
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
  // The Kunstmuseum's polished basalt volume spans a long recessed lobby.
  // A shorter side wing leaves the older gables visible along Städtle.
  kunstmuseum(ctx);
  // Narrow Swiss houses with projecting eaves, green shutters and a
  // decorated civic gable frame the square beside the modern gallery.
  for(let i=0;i<3;i++) {
    const z=-.065+i*.053, x=-.077;
    const h=i===1?.083:i===2?.052:.061, w=i===1?.056:.046;
    addBox(ctx,w,h,.052,i===1?'ochrePlaza':'marbleWarm',x,.014,z);
    addBox(ctx,w+.004,.003,.053,'woodWarm',x,.014+h,z);
    addGableRoof(ctx,.055,w+.013,.029,'terracottaDk',x,.017+h,z,HALF_PI);
    for(const s of sides) {
      addBox(ctx,.002,h,.053,'woodWarm',x+s*(w/2-.002),.014,z);
      addBox(ctx,w+.001,.003,.053,'travertine',x,.036,z);
      for(let j=0;j<3;j++) {
        const u=z+(j-1)*.016;
        for(let k=0;k<(i===1?3:2);k++) {
          const y=.04+k*.017;
          addBox(ctx,.002,.010,.007,(j+k)%3?'operaGlass':'windowAmber',x+s*w/2,y,u);
          if(ctx.hi) for(const dx of sides)
            addBox(ctx,.002,.010,.002,'emerald',x+s*w/2,y,u+dx*.005);
        }
      }
    }
    for(let j=-1;j<=1;j++) portal(ctx,x+j*.014,.014,z+.026,.014,.02,'travertine');
    if(i===1) {
      addBox(ctx,.008,.03,.009,'brick',x-.012,.106,z-.012);
      addBox(ctx,.01,.003,.011,'marbleWarm',x-.012,.136,z-.012);
    }
    if(i===2) {
      for(const s of sides) {
        addBox(ctx,.009,.014,.003,s<0?'windowAmber':'operaGlass',x+s*.011,.043,z+.026);
        addBox(ctx,.014,.002,.005,'woodWarm',x+s*.011,.041,z+.026);
        addBox(ctx,.01,.002,.004,'crimson',x+s*.011,.043,z+.028);
      }
      addCyl(ctx,.008,.008,.002,16,'whitewash',x,.079,z+.028,HALF_PI);
      addTorus(ctx,.008,.0012,5,16,'gold',x,.079,z+.03);
      addStrut(ctx,[x,.079,z+.031],[x-.004,.083,z+.031],.001,.001,'ironDark');
      addStrut(ctx,[x,.079,z+.031],[x+.004,.079,z+.031],.001,.001,'ironDark');
    }
  }
  addBox(ctx,.185,.001,.05,'limestone',.005,.014,.04);
  for(let i=0;i<6;i++) addBox(ctx,.001,.0008,.065,'graniteLt',-.039+i*.026,.015,.034);
  addBox(ctx,.05,.005,.035,'basalt',.028,.015,.042);
  for(const s of sides)
    addTorus(ctx,.019,.0032,7,28,'ironBronze',.028,.041,.042,0,s*.79,s*.21);
  for (const x of [-.058,.087]) {
    addTree(ctx,'broadleaf',x,.014,.084,.66);
    addBox(ctx,.026,.003,.007,'woodWarm',x,.021,.101);
    for(const side of sides) addBox(ctx,.003,.007,.006,'ironDark',x+side*.009,.014,.101);
  }
  for(const x of [-.019,.014]) {
    addCyl(ctx,.001,.001,.026,5,'woodWarm',x,.014,.101);
    addCone(ctx,.014,.006,9,x<0?'crimson':'marbleWarm',x,.040,.101);
    addCyl(ctx,.007,.007,.002,10,'whitewash',x,.024,.101);
    for(const s of sides) addBox(ctx,.005,.006,.006,'woodWarm',x+s*.010,.014,.101);
  }
  for (const [x,z] of [[-.032,.054],[.091,.036],[-.04,-.042]]) {
    addCyl(ctx,.001,.0015,.024,6,'ironDark',x,.015,z);
    addSphere(ctx,.003,8,5,'lanternWarm',x,.04,z);
  }
}

export const modernCities = { EG:alexandria, XK:pristina, ER:asmara, QA:doha, IL:whiteCity, LI:vaduz };

// Masonry elevations share classical details, but differ in plan, heights,
// and the cadence of recesses from one civic building to another.
function facade(ctx, x, z, w, d, h, mat, count, floors, base=0.014) {
  addBox(ctx,w,h,d,mat,x,base,z);
  addBox(ctx,w+0.004,0.004,d+0.004,'marbleWarm',x,base+h,z);
  // Return the gallery order around the short elevations. The cornice
  // and slightly projecting quoins continue across the roof gables.
  const bays = Math.max(2, Math.round(d*count/w));
  for (const s of sides) {
    const edge=x+s*w*.5;
    for (let i=0;i<bays;i++) {
      const v=z+d*((i+.5)/bays-.5);
      addBox(ctx,.003,h*.83,.0028,'travertineLt',edge,base+.003,v-d*.41/bays);
      for (let j=0;j<floors;j++) {
        const b=base+(j+.21)*h/floors;
        addBox(ctx,.003,h*.57/floors,d*.55/bays,'archShadow',edge,b,v);
        if(ctx.hi){
          addBox(ctx,.003,h*.47/floors,d*.38/bays,j?'operaGlass':'windowAmber',edge+s*.0007,b+.001,v);
          addBox(ctx,.005,.0018,d*.69/bays,'marbleWarm',edge,b-.001,v);
          addBox(ctx,.004,.0018,d*.66/bays,'travertineLt',edge,b+h*.57/floors,v);
          addBox(ctx,.005,h*.53/floors,.0012,'woodDark',edge,b,v);
        }
      }
    }
  }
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

// The clock bezel, markers and hands sit proud of the masonry on all
// four sides. Local coordinates follow the orientation of each dial.
function towerClock(ctx,z,y,halfW,halfD,r,dark=false) {
  const p=waterside(ctx), ink=dark?'gold':'ironDark';
  for(let i=0;i<4;i++) {
    const a=i*HALF_PI, dx=Math.sin(a), dz=Math.cos(a);
    const pos=(u,v,d)=>[u*dz+dx*d,z-u*dx+dz*d,y+v];
    const d=(i%2?halfW:halfD);
    addCyl(ctx,r/1000,r/1000,.0022,24,dark?'ironDark':'marble',dx*d/1000,y/1000,(z+dz*d)/1000,HALF_PI,0,-a);
    addTorus(ctx,r/1000,.001,5,24,dark?'gold':'ironDark',dx*(d+2)/1000,y/1000,(z+dz*(d+2))/1000,0,a);
    for(let k=0;k<12;k++){
      const b=k*Math.PI/6;
      p.truss(pos(.68*r*Math.sin(b),.68*r*Math.cos(b),d+2.6),pos(.84*r*Math.sin(b),.84*r*Math.cos(b),d+2.6),1,1,ink);
    }
    p.truss(pos(0,0,d+3),pos(.45*r,.27*r,d+3),1.6,1.4,ink);
    p.truss(pos(0,0,d+3),pos(-.6*r,.41*r,d+3),1.3,1.3,ink);
  }
}

// Recessed sash windows along the return elevations of the quadrangles.
function sideBays(ctx,x,z,w,d,n,floors,h) {
  const p=waterside(ctx);
  for(let j=0;j<n;j++) {
    const u=z+(j-(n-1)/2)*d/n;
    const span=d/n*.51;
    for(let i=0;i<floors;i++) {
      const y=14+(i+.22)*h/floors;
      p.slab(x,u,y,w+2,span,h/floors*.53,(i+j)%4?'operaGlass':'windowAmber');
      p.slab(x,u,y-1.8,w+4,span+2,2,'travertineLt');
      if(ctx.hi) {
        p.slab(x,u,y+h/floors*.32,w+3,span,1.2,'marbleWarm');
        p.slab(x,u,y,w+3,1,h/floors*.52,'marbleWarm');
      }
    }
  }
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
  towerClock(ctx,29,109,26.5,23.5,10);
  const p=waterside(ctx);
  for(const s of sides){
    sideBays(ctx,s*86,-24,43,119,7,3,74);
    for(const end of sides) {
      const x=s*24,z=29+end*25;
      p.round(x,z,14,3.6,74,'marbleWarm',4.5);
      for(const y of [14,69,85]) p.slab(x,z,y,10,10,5,'travertineLt');
      p.round(x,z,129,3,5,'limestone');
      p.oval(x,z,138,3,3,6,'ironBronze');
      p.oval(x,z,145,2,2,2,'ironBronze');
    }
    for(let j=-1;j<=1;j++) {
      p.slab(s*86,-23+j*41,101,6,8,15,'brick');
      p.slab(s*86,-23+j*41,115,8,10,2,'ironDark');
    }
    portal(ctx,s*.086,.014,.036,.016,.021,'limestone');
    p.slab(s*86,41,24,1,14,8,'woodWarm');
    p.slab(s*74,77,17,5,81,1,'limestone');
  }
  portal(ctx,0,.014,-.058,.026,.032,'limestone');
  p.slab(0,-52,14,1.5,13,22,'woodWarm');
  for(const s of sides) p.slab(s*30,29,35,2,22,29,'graniteLt');
  p.round(0,29,175,28,5,'travertineLt');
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


function velazquez(ctx) {
  const {slab,round,oval,truss}=waterside(ctx);
  const cast=bronzeCast(ctx,'velazquez'), sweep=cast.sweep;
  const bronze='ironBronze', dark='pitchTar', brass='museumBrass';
  slab(0,111,14,34,31,3,'graniteLt');
  slab(0,111,17,31,29,2,'marbleWarm');
  slab(0,111,19,28,26,14,'limestone');
  slab(0,111,33,31,28,2,'marbleWarm');
  slab(0,111,35,29,27,1.4,bronze);
  slab(0,124,22,26,1,7,dark);
  if(ctx.hi) {
    // Cast lettering on the plinth, sharing one strip mesh.
    const strokes={V:['0630','3066'],E:['0600','0060','0363','0666'],L:['0600','0060'],
      A:['0036','3660','1353','2769'],Z:['0666','6600','0060'],
      Q:['0060','6066','6606','0600','3360'],U:['0600','0060','6066']};
    const letters=terrainStrips(ctx,'pradoInscription');
    for(const [j,key] of [...'VELAZQUEZ'].entries()) for(const stroke of strokes[key]) {
      const [a,b,c,d]=[...stroke].map(Number),dx=c-a,dy=d-b,k=.52/Math.hypot(dx,dy);
      const row=(x,y)=>[-1,1].map(s=>[(j*2.72-11.85+.32*(x+s*dy*k))/1000,
        (23.8+.53*(y-s*dx*k))/1000,.1247]);
      letters.join(row(a,b),row(c,d),[brass]);
    }
    letters.finish();
  }
  // The back of the chair remains visible behind the flared mantle.
  slab(0,106,46,15,11,1.8,dark);
  for(const s of sides) {
    round(s*6,102,36,1,25,bronze);
    round(s*6,110,36,1,12,dark);
    oval(s*6,102,61,1.2,1.2,1.2,bronze);
  }
  slab(0,102,54,13,1.8,6,bronze);
  sweep([[0,107,47,6,4],[0,107,53,4.5,3.8],[0,107.4,60,6,4.2],
    [-.3,108,62,5,3.7],[-.3,108,63,2,2.5]],bronze,.05);
  sweep([[0,101,37,8,2.7],[-1,102,43,8.2,3],[-1,103,51,7.5,3.2],
    [0,104,60,6,2.5],[0,107,62,4,2]],dark,.18);
  for(const s of sides) {
    // One boot advances while the other withdraws under the chair.
    const ankle=s>0?120:112, knee=s>0?117:115;
    sweep([[s*3,106,49,3.3],[s*4,111,49,3.5],[s*5,knee,49,2.7],
      [s*5,knee,46,2.5],[s*5,ankle,38,1.35]],bronze,.08);
    oval(s*5,ankle+1.2,37.6,2,3.7,1.4,dark,-.24*s);
    sweep([[s*10,107,39,.7,2.5],[s*7.3,108,46,1.7,5],[s*6,107,53,2,4],
      [s*5,106,61,1.5,2.4]],dark,.13);
    sweep([[s*5,107,60,2.4],[s*7,108,55,2.2],[s*7.7,110,52,2],
      [s*7,114,52,1.8],[s*6,117,53,1.1]],bronze,.1);
    oval(s*6,117,53,1.4,1.7,1.3,bronze);
    truss([s*4,110,62],[0,112,59],1.1,1.2,brass);
  }
  round(0,108,62,1.9,4,bronze);
  // Parted curls framing the face, brow, moustache and pointed beard.
  oval(-.3,108.8,67.1,3.3,3,4.2,bronze);
  oval(-.2,107.5,69,3.9,3,3.2,dark);
  oval(-.95,111.7,66.7,.55,.77,1.2,bronze);
  oval(-.55,110.7,64.1,1,.8,1.2,dark);
  for(const s of sides) {
    for(let i=0;i<4;i++) oval(-.2+s*(2.3+.4*i),108.8-i*.65,69.3-i*1.35,1.55,1.7,2.3,dark);
    oval(-.7+s*1.2,111.48,67.6,.67,.43,.32,dark);
    truss([-.8,111.7,65.8],[-.7+s*2.2,111.2,65.2],.62,.64,dark);
  }
  oval(8.4,117,54,5.2,.78,3.7,bronze,.35).rotation.x=-.38;
  oval(6.9,118,53.5,.74,.54,.74,dark);
  for(let i=0;i<3;i++) oval(9+i,117.3-i*.48,55-i*.48,.48,.48,.48,brass);
  truss([-4,117,50],[-13,119,61],.56,.56,brass);
  oval(-13,119,61,.56,.56,1.23,dark).rotation.z=.66;
  cast.finish();
}

function classicalGallery(ctx, spain) {
  const wall=spain?'brick':'whitewash';
  facade(ctx,0,-0.034,0.22,0.082,0.081,wall,13,2);
  addGableRoof(ctx,0.228,0.09,0.025,spain?'terracotta':'slateRoof',0,0.099,-0.034);
  for(const side of sides) {
    const end=side*.1145;
    for (const s of sides) addStrut(ctx,[end,.124,-.034],[end,.099,-.034+s*.045],.0035,.0035,'travertineLt');
    addCyl(ctx,.005,.005,.002,12,'archShadow',end,.108,-.034,0,0,Math.PI*.5);
    for(let i=-2;i<=2;i++) addBox(ctx,.003,.015,.002,'travertineLt',side*.061,.123,.026+i*.01);
  }
  stairs(ctx,0.117,0.014,0.078,0.004,0.009,5);
  for(let i=-2.5;i<=2.5;i++) {
    addCyl(ctx,0.0045,0.006,0.074,10,'marble',i*0.019,0.034,0.042);
    addBox(ctx,0.014,0.005,0.014,'marbleWarm',i*0.019,0.103,0.042);
  }
  addBox(ctx,0.121,0.011,0.05,'travertineLt',0,0.108,0.026);
  if(spain) {
    // A recessed sculpted frieze above the Doric portico. Vary the
    // grouping, garment folds and profile of the standing figures.
    addBox(ctx,.117,.017,.042,'travertine',0,.119,.023);
    addBox(ctx,.112,.013,.0018,'sandstone',0,.12,.045);
    for(const [y,w,d] of [[.118,.124,.051],[.134,.122,.049],[.137,.125,.051]])
      addBox(ctx,w,.0026,d,'travertineLt',0,y,.024);
    for(const s of sides)for(const z of [.005,.023,.042])
      addBox(ctx,.004,.014,.004,'marbleWarm',s*.058,.12,z);
    for(let j=-7;j<=7;j++){
      const x=.0071*j,y=.12,h=.008+.0018*Math.cos(2*j);
      addCyl(ctx,.0016,.0028,h,7,'marbleWarm',x,y,.046);
      addSphere(ctx,.00165,8,5,'marbleWarm',x+.0004,y+h+.001,.046);
      for(const sign of sides){
        addStrut(ctx,[x+sign*.0008,y+h-.001,.046],[x+sign*.003,y+h*(.63+.27*Math.cos(j+sign)),.047],.0012,.0014,'marbleWarm');
        if(ctx.hi)addStrut(ctx,[x,y+h-.001,.047],[x+sign*.0017,y,.048],.00065,.0007,'travertineLt');
      }
    }
    for(let i=-10;i<=10;i++)addBox(ctx,.0025,.003,.003,'marbleWarm',i*.0056,.115,.05);
    const p=waterside(ctx);
    for(const s of sides) {
      facade(ctx,s*0.089,0.021,0.049,0.05,0.087,'travertine',3,2);
      for(let j=-1;j<=1;j++) {
        const u=s*89+j*49/3;
        for(const y of [23,66.5]){
          p.slab(u,47,y+22,11,2,2,'marbleWarm');
          p.slab(u,47,y,1,1.3,22,'ironBronze');
          p.slab(u,47,y+15,9,1.6,1,'ironBronze');
        }
        p.round(u-7,47,60,1.5,34,'marbleWarm',2);
        p.slab(u-7,47,94,5,5,3,'marble');
        if(ctx.hi) p.roof(u,47,90,4,12,3,'marbleWarm',HALF_PI);
      }
      p.slab(s*89,21,96,52,54,3,'limestone');
      p.slab(s*89,21,105,42,43,2,'terracottaDk');
    }
    for(let i=-2.5;i<=2.5;i++) {
      const u=19*i;
      p.round(u,42,34,7,2.5,'marbleWarm');
      p.round(u,42,36,6.5,2.5,'travertineLt');
      p.round(u,42,100,7,3,'marbleWarm',4.7);
    }
    for(let i=-6;i<=6;i++){
      const u=i*220/13;
      p.slab(u,-76,20,1.3,1.3,67,'ironBronze');
      for(const y of [39,79])p.slab(u,-76,y,9,1.5,1.3,'ironBronze');
      p.slab(u,-76,87,11,2,2,'marbleWarm');
      if(ctx.hi) {
        p.round(u+7,-76,57,1.8,35,'marbleWarm');
        p.slab(u+7,-76,92,5,5,3,'marble');
      }
    }
    portal(ctx,0,.034,.009,.017,.036,'marbleWarm',false,'woodDark');
    velazquez(ctx);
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
  const p=waterside(ctx);
  towerClock(ctx,13,145,22,22,14);
  sideBays(ctx,0,-22,174,91,5,2,79);
  for (const y of [106,119,166]) p.slab(0,13,y,47,47,4,'marbleWarm');
  portal(ctx,0,.019,.036,.030,.044,'travertineLt',false,'woodDark');
  p.slab(0,43,19,1.2,12,29,'gold');
  p.slab(0,48,48,22,1,2,'gold');
  for(const s of sides) {
    for(let i=0;i<4;i++) {
      const x=s*(20+19*i);
      p.slab(x,52,14,13,13,5,'limestone');
      p.slab(x,52,81,12,12,5,'marbleWarm');
    }
    p.oval(45*s,62,101,5,1.6,5,'gold');
    p.slab(17*s,35,65,3,3,38,'travertineLt');
    p.slab(15*s,36,73,1.5,1.4,17,'operaGlass');
    p.round(44*s,85,14,1.5,30,'ironDark');
    p.oval(44*s,85,45,3,3,4,'lanternWarm');
  }
  stairs(ctx,.036,.014,.065,.0018,.006,3);
  addPyramid(ctx,0.027,0.047,'verdigris',0,0.171,0.013);
  addCone(ctx,0.003,0.036,6,'gold',0,0.218,0.013);
}

export const civicSites = {
  BE: brussels, AD: andorra, IE: dublin, MC: monaco, VA: courtyard, BY: minsk,
  ES: ctx => classicalGallery(ctx, true), EE: ctx => classicalGallery(ctx, false), AR: buenosAires
};

function bruges(ctx) {
  const p=waterside(ctx);
  addBox(ctx,0.204,0.003,0.053,'oceanDeep',0,0.014,0.077).userData.quayWater=true;
  for(const s of sides) {
    addBox(ctx,0.204,0.01,0.005,'graniteLt',0,0.014,0.077+s*0.028);
    for(let i=0;i<2;i++) {
      const x=s*(0.053+i*0.042), h=0.082-i*0.018;
      facade(ctx,x,-0.022,0.041,0.077,h,i?'sandstone':'brick',2,2);
      addGableRoof(ctx,0.078,0.041,0.036,'slateRoof',x,h+0.018,-0.022,HALF_PI);
      for(let j=0;j<4;j++) {
        addBox(ctx,0.042-0.01*j,0.01,0.008,'brick',x,h+0.018+j*0.01,0.018);
        p.slab(x*1000,18,h*1000+27+j*10,43-10*j,9,1.5,'travertineLt');
      }
      if(i) sideBays(ctx,x*1000,-22,41,77,4,2,h*1000);
      const u=x*1000;
      p.slab(u,22,h*1000+20,6,2,11,'operaGlass');
      p.slab(u,24,h*1000+32,2,10,2,'woodWarm');
      portal(ctx,x,.014,.017,.016,.028,'travertineLt');
      for(const sign of sides) {
        p.slab(u+sign*10,18,19+h*250,11,1,1.4,'marbleWarm');
        p.slab(u+sign*10,18,19+h*750,11,1,1.4,'marbleWarm');
      }
    }
    addArchedWall(ctx,0.081,0.034,0.005,0.053,0.024,'limestone',s*0.019,0.014,0.077,HALF_PI);
  }
  addBox(ctx,0.042,0.004,0.085,'travertine',0,0.048,0.077);
  addBox(ctx,0.062,0.144,0.064,'brick',0,0.014,-0.027);
  for(const y of [0.067,0.117,0.154]) addBox(ctx,0.067,0.005,0.07,'travertineLt',0,y,-0.027);
  towerClock(ctx,-27,91,31,32,15,true);
  portal(ctx,0,.014,.006,.039,.046,'travertineLt',true,'woodDark');
  for(let j=-1;j<=1;j++) {
    const u=j*16;
    portal(ctx,u/1000,.125,.006,.015,.024,'brick',true);
    p.slab(0,u-27,126,64,6,20,'archShadow');
    p.slab(0,u-27,124,66,9,2,'limestone');
  }
  for(const s of sides) {
    p.slab(s*6,17,22,1.2,1.2,21,'ironBronze');
    p.slab(30*s,-27,110,4,66,46,'travertine');
    for(let j=0;j<8;j++){
      const z=38+j*11;
      p.slab(s*19,z,52,2,2,8,'ironDark');
    }
    p.slab(s*19,77,60,2,84,2,'ironDark');
    p.slab(s*19,77,56,1,84,1,'ironDark');
    p.round(s*19,39,58,1,9,'ironDark');
    p.oval(s*19,39,68,2,2,3,'lanternWarm');
    for(let j=0;j<7;j++) p.slab(0,77+s*(44+j*3),14,38,3.2,37-j*5.2,'limestone');
  }
  for(let j=0;j<8;j++) {
    const a=(j+.5)*Math.PI/4;
    const x=27.6*Math.sin(a),z=-27+27.6*Math.cos(a);
    p.slab(x,z,174,1.7,2,34,'travertineLt',a);
    p.slab(x,z,211,8,2,4,'ironBronze',a);
    p.slab(x,z,234,12,7,2,'marbleWarm',a);
  }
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
    skanderbeg(ctx);
    const p=waterside(ctx);
    for(const i of [-1,1]){
      addBox(ctx,.003,.06,.087,'roseStone',x+i*.042,.014,-.043);
      addBox(ctx,.091,.003,.089,'terracotta',x,.065+.009*i,-.043);
      for(let j=-1;j<=1;j++){
        const z=-43+j*23;
        p.slab(-31+44*i,z,26,3,15,25,'travertine');
        p.slab(-31+45*i,z,28,2,11,21,j?'windowAmber':'slateBlue');
        p.slab(-31+46*i,z,28,1.5,1,21,'woodWarm');
        p.slab(-31+46*i,z,41,1.5,12,1,'woodWarm');
        p.slab(-31+45*i,z,50,4,16,2,'marbleWarm');
        addArchedWall(ctx,.014,.012,.002,.007,.009,'travertineLt',x+i*.045,.052,z/1000,HALF_PI);
        p.slab(-31+44*i,z,54,2,7,7,'slateBlue');
      }
    }
    // Painted portico with carved capitals and a continuous tiled lean-to.
    for(let j=0;j<6;j++){
      const u=-31+(j-2.5)*19;
      p.round(u,22,14,2,29,'travertineLt',2.3);
      p.round(u,22,41,3.4,3,'roseStone',1.9);
      p.slab(u,22,44,6.6,5,2,'marbleWarm');
      if(j<5) {
        addTorus(ctx,.0065,.0009,5,14,'roseStone',(u+9.5)/1000,.0424,.0225,0,0,0,Math.PI);
        p.oval(u+9.5,22,52,1.8,.8,1.8,'verdigris');
      }
    }
    p.slab(-31,22,54,100,2,2,'terracottaDk');
    addBox(ctx,.101,.003,.029,'slateRoof',x,.061,.010,.23);
    for(let j=-2;j<=2;j++)p.slab(-31+j*17,1,30,11,2,2,'marbleWarm');
    portal(ctx,x,.014,.001,.018,.033,'travertine',true,'woodDark');
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8,s=Math.sin(a),c=Math.cos(a);
      p.slab(minaret*1000+14*s,-14+14*c,145,1.6,1.6,7,'travertineLt',a);
      p.slab(minaret*1000+14*s,-14+14*c,152,5.7,2,1.6,'marbleWarm',a);
      if(j%2===0)p.slab(minaret*1000+9*s,-14+9*c,156,2,2,9,'archShadow',a);
    }
    p.round(minaret*1000,-14,142,16,3,'marbleWarm');
    p.round(minaret*1000,-14,223,.7,10,'gold');
    for(let j=0;j<12;j++){
      const a=(j+.5)*Math.PI/6;
      p.slab(-31+43*Math.sin(a),-43+43*Math.cos(a),82,5,2,10,'operaGlass',a);
    }
    p.round(-31,-43,127,1.2,11,'museumBrass');
    p.oval(-31,-43,132,3,3,3,'gold');
    addBox(ctx,0.035,0.137,0.035,'limestone',0.064,0.014,-0.046);
    for(const y of [.034,.096,.112,.146])addBox(ctx,.04,.003,.04,'whitewash',.064,y,-.046);
    portal(ctx,.064,.014,-.028,.014,.019,'travertineLt',false,'woodDark');
    // Four recessed dials, hands and indices in front of the white face.
    for(let k=0;k<4;k++){
      const a=k*HALF_PI,s=Math.sin(a),c=Math.cos(a);
      const pt=(u,v,h)=>[64+c*u+s*v,-46-s*u+c*v,h];
      p.oval(...pt(0,17.5,129),12.8,2.3,12.8,'ironDark',a);
      p.oval(...pt(0,18.9,129),11.5,1.6,11.5,'whitewash',a);
      for(let j=0;j<12;j++){
        const b=j*Math.PI/6;
        p.slab(...pt(9.5*Math.sin(b),20,128+9.5*Math.cos(b)),1.2,1.4,2,'pitchTar',a);
      }
      p.truss(pt(0,21,129),pt(-6,21,132),1.4,1.5,'pitchTar');
      p.truss(pt(0,21,129),pt(3,21,138),1.4,1.5,'pitchTar');
      for(let j=0;j<4;j++){
        p.slab(...pt(0,17.6,43+j*13),5,2,8,'woodDark',a);
        p.slab(...pt(0,18,42+j*13),7,3,1.5,'marbleWarm',a);
      }
      for(let j=-3;j<=3;j++)p.slab(...pt(j*6,20,99),1.2,1.3,8,'ironDark',a);
      p.slab(...pt(0,20,107),42,1.6,1.5,'ironDark',a);
    }
    addPyramid(ctx,0.024,0.039,'terracotta',0.064,0.151,-0.046);
    for(let i=0;i<4;i++) addTree(ctx,'broadleaf',0.089,0.014,0.001+i*0.026,0.47);
  } else {
    for(let i=-2;i<=2;i++) {
      const z=i*0.036;
      facade(ctx,-0.081,z,0.057,0.035,0.036,'woodWarm',3,1);
      addPyramid(ctx,0.021,0.016,'terracotta',-0.08,0.054,z);
    }
    const p=waterside(ctx);
    // Open copper-smithing workshops face the fountain. Sorrel and
    // russet awnings shelter the counters on the edge of the square.
    for(let i=-2;i<=2;i++){
      const z=36*i;
      p.slab(-52,z,14,2,25,27,'woodDark');
      p.slab(-49,z,15,4,22,18,i%2?'operaGlass':'windowAmber');
      p.slab(-47,z,14,7,26,8,'woodWarm');
      p.slab(-45,z,22,11,27,2,'museumBrass');
      for(const s of sides) {
        p.slab(-41,z+13*s,14,1.7,1.7,25,'woodDark');
        p.round(-46,z+s*6,24,2.7,4,'ironBronze',2);
        p.round(-46,z+s*6,28,1.4,2,'gold');
      }
      for(let j=-2;j<=2;j++) p.slab(-46,z+5.6*j,37,16,5.6,2,j%2?'sandLight':'terracotta').rotation.z=-.24;
    }
    for(let j=-1;j<=1;j++) {
      const z=-43+21*j;
      p.slab(31,z,30,91,9,19,'operaGlass');
      p.slab(31,z,29,94,12,2,'travertine');
      p.slab(31,z,31,92,1,18,'limestone');
      p.slab(31,z,41,92,9,1.4,'limestone');
      p.slab(31,z,61,91,5,10,'windowAmber');
    }
    for(const s of sides) p.slab(x*1000+s*43,-43,16,4,87,6,'travertine');
    portal(ctx,x,.014,.001,.018,.034,'travertineLt',true,'woodDark');
    p.round(minaret*1000,-14,142,16,3,'marbleWarm');
    for(let j=0;j<16;j++) {
      const a=j*Math.PI/8, u=minaret*1000+14*Math.sin(a), z=-14+14*Math.cos(a);
      p.slab(u,z,145,2,2,7,'marbleWarm',a);
      p.slab(u,z,151,6,2,1.6,'marbleWarm',a);
      if(j%2===0) p.slab(u-Math.sin(a)*4,z-Math.cos(a)*4,155,2,2,8,'archShadow',a);
    }
    p.round(minaret*1000,-14,224,.9,9,'gold');
    p.oval(minaret*1000,-14,230,2,2,2,'gold');
    // The timber Sebilj fountain stands clear of the bazaar roofs.
    addCyl(ctx,0.023,0.026,0.009,8,'limestone',0,0.014,0.079);
    addCyl(ctx,0.013,0.016,0.049,8,'woodWarm',0,0.023,0.079);
    addCyl(ctx,0.016,0.032,0.012,8,'woodDark',0,0.072,0.079);
    addDome(ctx,.016,.85,8,5,'verdigris',0,.084,.079);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const x=.016*Math.sin(a),z=.079+.016*Math.cos(a);
      addBox(ctx,.0026,.047,.0026,'woodDark',x,.025,z);
      addBox(ctx,.006,.022,.002,'operaGlass',x*.87,.046,.079+(z-.079)*.87,0,a+Math.PI/8);
      addBox(ctx,.003,.008,.003,'museumBrass',x,.033,z);
    }
    for(const y of [.027,.043,.069])addCyl(ctx,.018,.018,.002,8,'woodWarm',0,y,.079);
    // The small cupolas cover the porch on the bazaar side.
    for(let j=-2;j<=2;j++){
      addDome(ctx,.0093,.82,14,6,'slateRoof',x+j*.019,.061,.012);
      addCyl(ctx,.0022,.0026,.034,8,'travertine',x+j*.019-.009,.014,.022);
      addArchedWall(ctx,.015,.024,.002,.008,.017,'travertine',x+j*.016,.051,.0008);
      addBox(ctx,.006,.011,.002,'operaGlass',x+j*.016,.056,.0012);
    }
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6;
      addBox(ctx,.008,.012,.002,'operaGlass',x+.042*Math.sin(a),.081,-.043+.042*Math.cos(a),0,a);
    }
    addCyl(ctx,.0012,.0019,.012,8,'gold',x,.126,-.043);
    for(const y of [.13,.145,.17])addCyl(ctx,.011,.011,.002,14,'travertine',minaret,y,-.014);
  }
}

export const townSquares = { BE: bruges, AL: ctx => balkanSquare(ctx,true), BA: ctx => balkanSquare(ctx,false) };

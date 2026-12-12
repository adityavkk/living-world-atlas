export const etoileCenter = { x: .492, z: -1.105 };
export const avenue = .213, crossStreet = .168;

// Diagonal avenues through the left-bank neighbourhoods. Integer endpoints
// are shared by the paving shader and building plots, so traffic on the
// original cross streets still runs clear of the new pointed corner lots.
export const cuts = [
  [-1, 0, -2, 1], [1, 2, 3, 0]
];

export function parisBoulevards(pitchX, pitchZ) {
  return cuts.map(([i,j,k,l]) => {
    const start = 'vec2(' + (i*pitchX).toFixed(5) + ',' + (j*pitchZ).toFixed(5) + ')';
    const delta = 'vec2(' + ((k-i)*pitchX).toFixed(5) + ',' + ((l-j)*pitchZ).toFixed(5) + ')';
    return `{
      vec2 fromCorner = p-${start}, run = ${delta};
      float along = clamp(dot(fromCorner,run)/dot(run,run),0.,1.);
      road = min(road, length(fromCorner - along*run) - .012);
    }`;
  }).join('\n');
}

export function parisParcel({ put, height, density, frontage, avenue, crossStreet }, i, j, plan, width) {
  const x = (i+.5)*avenue, z = (j+.5)*crossStreet;
  const offset = (i,j) => height(x+i,z+j);
  const slate = 0x445161, cream = 0xefd8ae;
  // Formal axial end to the Champ de Mars. The slate-roofed central
  // pavilion rises above galleries and the flanking courts.
  if ((i===0 || i===-1) && j===4) {
    if (i===-1) return true;
    const wing = (u,v,w,d,h) => {
      const y = height(u,v);
      put('block',cream,u,y+h/2-.004,v,w,h+.008,d);
      put('terrace',0xf5e5c8,u,y+h,v,w+.002,.003,d+.004);
      put('terrace',slate,u,y+h+.006,v,w,.012,d);
      for (const side of [-1,1])
        put('terrace',0x637380,u,y+h+.006,v+side*d/2,.002,.014,w,Math.PI/2,-side*.46);
    };
    wing(0,z-.035,.364,.037,.033);
    for (const side of [-1,1]) {
      for (const u of [.073,.164]) wing(u*side,z+.018,.036,.069,.032);
      wing(.126*side,z+.051,.113,.021,.029);
      wing(.16*side,z-.035,.052,.046,.043);
    }
    const y = height(0,z-.035);
    put('terrace',cream,0,y+.03,z-.035,.064,.054,.054);
    put('mansard',slate,0,y+.07,z-.035,.047,.027,.04,Math.PI/4);
    put('terrace',0xd2b788,0,y+.084,z-.035,.041,.003,.032);
    put('terrace',0x574944,0,y+.02,z-.062,.05,.04,.002);
    for (let k=-2;k<=2;k++) put('turret',0xffedce,.011*k,y+.021,z-.065,.0025,.044,.0025);
    return true;
  }
  if (j<0 || j>5) return false;

  // Larger public grounds cut through the local side streets. Reserve the
  // full area for them, but build each complex only once, even on mobile.
  if (i===3 && j<=2) {
    if (j===0) invalides(put,height,x);
    return true;
  }
  if ((i===-4 || i===-3) && (j===2 || j===3)) {
    if (i===-3 && j===2) garden(put,height,density);
    return true;
  }
  if (i===-2 && (j===1 || j===2)) {
    if (j===1) exhibition(put,height,x);
    return true;
  }
  if (i===4 && j<3) {
    lanes(put,height,x,z,plan);
    return true;
  }

  // Shallow iron-and-glass market halls and awnings around an open forecourt.
  if (i===2 && j===1) {
    frontage(x,z-.05,width,.032,0,.42,-1);
    for (const side of [-1,1]) {
      const u=side*.026,y=offset(u,.008);
      put('house',0x698883,x+u,y+.009,z+.008,.048,.024,.064);
      for (const sign of [-1,1]) {
        put('terrace',0xa8ced1,x+u+sign*.012,y+.026,z+.008,.027,.002,.069,0,-sign*.41);
        for(let k=-2;k<=2;k++) {
          put('terrace',0x2c625d,x+u+sign*.012,y+.027,z+.008+k*.015,.028,.0016,.002,0,-sign*.41);
          put('terrace',0x325c56,x+u+sign*.025,y+.01,z+.008+k*.015,.002,.024,.002);
        }
      }
      for (let k=-3;k<=3;k++) {
        const a=side*.066,b=.015+k*.014,h=offset(a,b);
        put('terrace',0x885a34,x+a,h+.002,z+b,.01,.005,.013);
        put('terrace',k%2?0xa43934:0xffebc4,x+a,h+.007,z+b,.013,.002,.014);
      }
    }
    return true;
  }

  const avenueCut = cuts.find(([a,b,c,d]) => i>=Math.min(a,c) && i<Math.max(a,c)
    && Math.abs((j+.5)-b-(i+.5-a)*(d-b)/(c-a))<.01);
  if (!avenueCut) return false;
  const [a,b,c,d] = avenueCut;
  const slope = (d-b)/(c-a), norm = Math.hypot(avenue,crossStreet);
  const dx=avenue/norm, dz=slope*crossStreet/norm;
  const yaw=-Math.atan2(dz,dx);
  for(const side of [-1,1]) {
    const nx=-dz*side, nz=dx*side;
    // Align plane trees and parked cars with the new street edge.
    for (const k of [-1,0,1]) {
      const pos = k*.036;
      const tx=x+nx*.016+pos*dx,tz=z+nz*.016+pos*dz,y=height(tx,tz);
      put('trunk',0x513c2d,tx,y+.009,tz,.002,.019,.002);
      put('crown',k?0x577430:0x698438,tx,y+.018,tz,.007,.009,.007);
      if(k===0 && density>.7) {
        const mx=x+nx*.008+dx*(plan-.5)*.06,mz=z+nz*.008+dz*(plan-.5)*.06;
        const road=height(mx,mz);
        put('terrace',side>0?0x334d60:0xd2bb99,mx,road+.0014,mz,.009,.003,.004,yaw);
        put('terrace',0x718996,mx,road+.003,mz,.005,.0016,.0037,yaw);
      }
    }
  }
  return true;
}

// A tree-shaded public garden with a winding footpath replaces two
// intersections. The eastern esplanade is formal, with a straight axis.
export const parisGrounds = `
  vec2 jardin = p - vec2(-.639,.504);
  vec2 jardins = abs(jardin)-vec2(.155,.113);
  float border = length(max(jardins,vec2(0.))) + min(max(jardins.x,jardins.y),0.) - .037;
  float loopPath = abs(length(jardin*vec2(.76,1.))-.098);
  float streamPath = abs(jardin.y-.041*sin(jardin.x*23.));
  vec3 lawnColor = mix(vec3(.083,.206,.048),vec3(.73,.61,.4),
    1.-smoothstep(.004,.007,min(loopPath,streamPath)));
  diffuseColor.rgb = mix(diffuseColor.rgb,lawnColor,1.-smoothstep(-.001,.003,border));
  vec2 esplanade=vec2(abs(p.x-.7455),p.y);
  float axisLawn=max(esplanade.x-.082,abs(esplanade.y-.129)-.109);
  float axisPaths=min(abs(esplanade.x-.056),min(esplanade.x,abs(p.y-.13)));
  vec3 turf=mix(vec3(.18,.315,.085),vec3(.73,.635,.504),1.-smoothstep(.005,.008,axisPaths));
  diffuseColor.rgb=mix(diffuseColor.rgb,turf,1.-smoothstep(-.001,.001,axisLawn));
`;

function tree(put,height,x,z,h,colour) {
  const y=height(x,z);
  put('trunk',0x6b4f3b,x,y+h*.38,z,.0025,h*.86,.0025);
  put('crown',colour,x,y+h*.87,z,h*.42,h*.53,h*.42);
}

function garden(put,height,density) {
  const x=-.639,z=.504;
  const leaf=[0x21462e,0x30532f,0x567a32,0x758e39,0x426e3d];
  for (let i=0;i<195*density;i++) {
    const a=i*2.39996;
    const u=.174*Math.sin(a),v=.131*Math.cos(a*3.11);
    if(Math.abs(v-.041*Math.sin(u*23))<.014 ||
       Math.abs(Math.hypot(.76*u,v)-.098)<.013 || Math.hypot(u+.049,v-.049)<.044) continue;
    tree(put,height,x+u,z+v,.032+.015*Math.sin(a*2.63),leaf[i%5]);
  }
  // Pool rim, water and a small bandstand on opposite sides of the path.
  const y=height(x-.049,z+.049);
  put('turret',0xdabb8d,x-.049,y-.005,z+.049,.043,.017,.031);
  put('turret',0x508f96,x-.049,y+.004,z+.049,.038,.011,.028);
  put('turret',0xd8d1bd,x-.049,y+.015,z+.049,.004,.014,.004);
  const bx=x+.065,bz=z-.043,h=height(bx,bz);
  put('turret',0xe6d2aa,bx,h,bz,.023,.009,.023);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    put('terrace',0x314644,bx+.016*Math.sin(a),h+.016,bz+.016*Math.cos(a),.0018,.025,.0018);
  }
  put('pine',0x497264,bx,h+.034,bz,.024,.016,.024);
}

// The Invalides dome belongs on the same bank as the tower. The northern
// esplanade leads to the two wings, courtyard and gilded lantern.
function invalides(put,height,x) {
  const stone=0xf1d4a9, slate=0x354459;
  for(const side of [-1,1]) {
    for(let i=0;i<13;i++)
      tree(put,height,x+side*.069,.032+i*.016,.023,i%3 ? 0x486226:0x6c8339);
    for(let i=0;i<5;i++)for(const v of [.077,.18]){
      const u=x+side*(.016+i*.006);
      put('terrace',i%2?0x5a782c:0x8fa542,u,height(u,v),v,.005,.003,.07);
    }
  }
  function range(u,v,w,d,rise) {
    const y=height(x+u,v);
    put('block',stone,x+u,y+rise/2-.005,v,w,rise+.01,d);
    put('terrace',0xffebcc,x+u,y+rise,v,w+.003,.002,d+.004);
    put('terrace',slate,x+u,y+rise+.006,v,w,.011,d);
  }
  range(0,.25,.17,.031,.033);
  for(const s of [-1,1]) {
    range(s*.066,.327,.031,.133,.032);
    range(s*.067,.253,.038,.043,.04);
    range(s*.043,.45,.03,.064,.031);
  }
  range(0,.387,.16,.041,.033);
  const z=.415,y=height(x,z);
  put('terrace',stone,x,y+.024,z,.077,.06,.076);
  for(let i=-3;i<=3;i++) {
    put('turret',0xffefc8,x+i*.009,y+.023,z+.041,.0028,.048,.0028);
    put('turret',0xffefc8,x+i*.009,height(x,.25)+.017,.231,.002,.037,.002);
  }
  for(const s of [-1,1])for(const t of [-1,1]) {
    put('turret',stone,x+s*.03,y+.055,z+t*.03,.01,.019,.01);
    put('bazaarDome',slate,x+s*.03,y+.064,z+t*.03,.011,.009,.011);
  }
  put('turret',stone,x,y+.064,z,.033,.029,.033);
  put('turret',0x414753,x,y+.067,z,.031,.016,.031);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    put('turret',0xffebc1,x+.032*Math.sin(a),y+.067,z+.032*Math.cos(a),.002,.021,.002);
  }
  put('turret',0xb68635,x,y+.08,z,.035,.006,.035);
  put('bazaarDome',0xefae25,x,y+.082,z,.034,.046,.034);
  put('turret',0x895523,x,y+.133,z,.008,.014,.008);
  put('bazaarDome',0xf8c357,x,y+.14,z,.009,.011,.009);
  put('turret',0xe7b240,x,y+.155,z,.0011,.014,.0011);
  put('terrace',0xe7b240,x,y+.158,z,.009,.0015,.0013);
}

// A long barrel-vaulted nave and lower side aisles. Panels and ribs share
// the same arc so there are no gaps at the crown of the glazing.
function exhibition(put,height,x) {
  const z=.336, y=height(x,z), iron=0x335f58, glass=0x8cc4c5;
  put('house',0xd7bc92,x,y+.008,z,.131,.03,.25);
  for(const s of [-1,1]) {
    put('terrace',0x587168,x+s*.052,y+.025,z,.032,.007,.25);
    for(let j=-7;j<=7;j++){
      const v=z+j*.016;
      put('terrace',0xffe3b8,x+s*.066,y+.012,v,.005,.029,.005);
    }
  }
  for(let k=-4;k<=4;k++){
    const angle=k*.29,u=x+.039*Math.sin(angle),v=y+.023+.037*Math.cos(angle);
    put('terrace',k%2?glass:0xabdcda,u,v,z,.012,.002,.248,0,-angle);
    for(let i=-6;i<=6;i++)
      put('terrace',iron,u,v+.001,z+i*.02,.012,.0028,.002,0,-angle);
  }
  for(const side of [-1,1]){
    const v=z+side*.126;
    put('terrace',0xdfc49d,x,y+.018,v,.086,.046,.006);
    // Ribbed fanlight closes the end of the barrel vault.
    for(let j=-5;j<=5;j++) {
      const halfHeight=.018*Math.sqrt(1-(j/5.7)**2);
      put('terrace',j%2?0x668e93:glass,x+.006*j,y+.04+halfHeight*.5,v,.006,halfHeight,.004);
      put('terrace',iron,x+.006*j,y+.04+halfHeight*.5,v+side*.002,.001,halfHeight,.001);
    }
    put('terrace',iron,x,y+.017,v+side*.004,.067,.035,.002);
    for(let i=-4;i<=4;i++)
      put('turret',0xffebcc,x+.009*i,y+.017,v+side*.007,.002,.039,.002);
    put('terrace',0xede1c5,x,y+.039,v+side*.005,.093,.006,.014);
    for(let i=-2;i<=2;i++)
      put('terrace',i%2?0xb88b52:0x467362,x+i*.018,y+.006,v+side*.018,.016,.008,.009);
  }
}

function lanes(put,height,x,z,plan) {
  for (const lane of [-1,0,1]) {
    const count=lane===0?7:6;
    for(let i=0;i<count;i++) {
      const u=(i+.5-count/2)*.023;
      const bend=plan*2.2+u*15;
      const v=lane*.041+.011*Math.sin(bend);
      const yaw=-Math.atan(.165*Math.cos(bend));
      const y=height(x+u,z+v),h=.018+.004*((i+lane+1)%5);
      const wall=[0xd2b899,0xf1d3a7,0xc69c78,0xe9dcc7][(i+lane+1)%4];
      put('house',wall,x+u,y+h/2-.004,z+v,.023,h+.008,.028,yaw);
      for (const s of [-1,1]) {
        put('terrace',i%3?0x3d4b5e:0x6c7886,x+u+s*.0055,y+h+.005,z+v,
          .016,.002,.03,yaw,-s*.65);
      }
      if (i%3===0)put('chimney',0x945747,x+u-.007,y+h+.01,z+v-.01,.003,.009,.003);
    }
  }
}

// Reserve the whole business district, including a margin for the widest
// background lots. The promenade through the arch remains open at both ends.
export function inBusinessQuarter(x,z) {
  return Math.abs(x-.144)<.245 && Math.abs(z+1.265)<.18;
}

export function laDefense(put,height) {
  const x=.155,z=-1.24,y=height(x,z);
  const stone=0xdcded7,steel=0x889ba3,glass=0x304c62;
  put('terrace',0xb5aa9a,x,y-.005,z,.159,.016,.149);
  for(const s of [-1,1]) {
    const u=x+s*.052;
    put('block',glass,u,y+.061,z,.028,.13,.075);
    for(const t of [-1,1]) {
      put('terrace',stone,u,y+.063,z+t*.037,.028,.126,.004);
      put('terrace',steel,x+s*.038,y+.063,z+t*.024,.002,.126,.003);
    }
    // Twin suspended lift shafts inside the opening.
    put('terrace',steel,x+s*.007,y+.056,z,.003,.111,.003);
  }
  put('terrace',stone,x,y+.122,z,.132,.024,.078);
  put('terrace',glass,x,y+.135,z,.118,.003,.069);

  // Stagger the taller glass slabs in two rows. Keep the cluster low
  // enough for the iron tower to dominate from the river and the garden.
  const towers=[
    [-.026,-1.241,.043,.106,0x547183],
    [ .027,-1.205,.041,.143,0x3e6779],
    [ .062,-1.291,.042,.189,0x394e66],
    [ .005,-1.325,.048,.127,0x708b99],
    [ .254,-1.204,.042,.099,0x67797e],
    [ .274,-1.285,.049,.163,0x4e6777],
    [ .319,-1.34, .038,.146,0x638a98],
    [ .227,-1.346,.038,.114,0x506679]
  ];
  towers.forEach(([u,v,w,h,color],i)=>{
    const b=height(u,v),d=w*.84;
    put('block',color,u,b+h/2-.004,v,w,h+.008,d);
    for(let k=1;k<4;k++)
      put('terrace',steel,u,b+h*k/4,v,w+.002,.002,d+.002);
    put('terrace',steel,u,b+h,v,w+.002,.003,d+.002);
    if (i%3===1) {
      put('block',glass,u,b+h+.008,v,w*.77,.015,d*.76);
      put('terrace',steel,u,b+h+.016,v,w*.81,.003,d*.79);
    } else if(i%3===2) {
      for(const side of [-1,1]){
        const a=u+side*w*.33;
        put('terrace',steel,a,b+h*.51,v,.003,h*1.02,d+.003);
      }
      put('terrace',glass,u,b+h+.006,v,w*.68,.009,d*.93);
      put('turret',steel,u,b+h+.018,v,.0009,.023,.0009);
    }
  });
}

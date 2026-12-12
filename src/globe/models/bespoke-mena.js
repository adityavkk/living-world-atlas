import { waterside } from './waterside-parts.js';
import { khalifa } from './skyline-icons.js';
import * as THREE from 'three';

import { TWO_PI, HALF_PI, attachMesh, addBox, addCyl, addCone, addPyramid, addDome, addSphere, addTorus, addPoly, addStrut, addArchedWall, addGableRoof, addOnionDome, addTree } from './primitives.js';

function plateau(ctx, material = 'sandLight') {
  addCyl(ctx, 0.146, 0.151, 0.012, ctx.hi ? 24 : 12, material);
}

// Rectangular battered walls with independently scaled depth.
function batter(ctx, x, y, z, width, height, depth, taper, material) {
  const radius = width / Math.SQRT2;
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.scale.z = depth / width;
  ctx.group.add(group);
  addCyl({ ...ctx, group }, radius * taper, radius, height, 4, material, 0, 0, 0, 0, Math.PI / 4);
}

// Join rounded cross sections along the spine or up the head. Each row gives
// the station, the lower and upper extent, half breadth and lateral offset.
function sphinxSurface(ctx, name, stone, sections, upright = false, open = false) {
  return attachMesh(ctx, 'sphinx_' + name, () => {
    const count = ctx.hi ? 16 : 8;
    const positions = [], indices = [];
    const curve = t => Math.sign(t) * Math.abs(t) ** 0.68;
    for (const [station, low, high, breadth, offset = 0] of sections) {
      const start = positions.length / 3;
      for (let i = 0; i < count; i++) {
        const angle = TWO_PI * i / count;
        const v = (high + low + (high - low) * curve(Math.cos(angle))) / 2;
        const z = breadth * curve(Math.sin(angle));
        if (upright) positions.push(v, station, offset - z);
        else positions.push(station, v, offset + z);
        if (start) {
          const a = start + i, b = start + (i + 1) % count;
          indices.push(a - count, b - count, a, a, b - count, b);
        }
      }
    }
    const end = positions.length / 3 - count;
    if (!open) {
      for (let i = 1; i < count - 1; i++) {
        indices.push(0, i + 1, i, end, end + i, end + i + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }, stone);
}

function greatSphinx(ctx) {
  const group = new THREE.Group();
  group.position.set(0.025, 0.012, 0.104);
  group.rotation.y = -0.43;
  group.scale.setScalar(0.001);
  ctx.group.add(group);
  const s = { ...ctx, group };

  // The back dips behind the shoulders. The folded hind legs wrap around
  // the flanks and end in low heels against the bedrock.
  sphinxSurface(s, 'body', 'sandstone', [
    [-34, 0, 5, 3], [-32, 0, 8.5, 6.2], [-26, 0, 10.3, 7.4], [-18, 0, 10, 7],
    [-8, 0, 9.2, 6.3], [1, 0, 10.2, 6.9], [8, 0, 13, 8], [13, 0, 14, 8.4],
    [16, 0, 13.6, 7.6], [19, 0, 10.7, 5.6], [20, 0, 5, 3.7]
  ]);
  for (const side of [-1, 1]) {
    sphinxSurface(s, 'haunch', 'sandstone', [
      [-33, 0, 4, 1.8, 5], [-29, 0, 7.7, 3.7, 6], [-23, 0, 9, 4.4, 6],
      [-18, 0, 8, 3.8, 6.1], [-14, 0, 4.5, 2.8, 6.6], [-9, 0, 3, 2, 7],
      [-6, 0, 1.8, 1.4, 7]
    ]).scale.z = side;
    sphinxSurface(s, 'paw', 'sandstone', [
      [4, 0, 4, 1.5, 4.4], [8, 0, 9, 3.4, 5.3], [12, 0, 10, 3.8, 5.6], [17, 0, 6, 3.4, 5.6],
      [21, 0, 3.6, 3.1, 5.8], [29, 0, 3.1, 2.8, 5.8], [33, 0, 3.6, 3.1, 5.8],
      [35, 0, 2.5, 2.6, 5.8]
    ]).scale.z = side;
    if (ctx.hi) {
      for (const toe of [-1, 0, 1]) {
        addSphere(s, 1.2, 8, 5, 'sandstone', 35 - 0.4 * Math.abs(toe), 1.44, 5.8 * side + toe * 1.9, 1.6, 1.2, 0.89);
      }
    }
  }
  // The small red granite Dream Stele between the forelegs.
  addBox(s, 1.3, 4, 4, 'roseStone', 20.6, 0, 0);
  if (ctx.hi) addSphere(s, 2, 10, 6, 'roseStone', 20.6, 4, 0, 0.32, 0.8, 1);

  // The nemes flares over the shoulders, narrowing beside the cheeks.
  // Recess the edges of successive folds into the stone.
  const nemes = [
    [9, 8, 16.4, 6.6], [10.7, 7.3, 17.9, 9.6], [12.6, 8, 18.5, 8.3],
    [14.5, 8.9, 18.3, 6.9], [16.4, 9.8, 18.1, 5.5], [18.3, 10, 18.4, 6.2],
    [20.2, 10.5, 20.8, 7.5], [22.1, 11.5, 20.8, 6]
  ];
  if (ctx.hi) {
    for (let i = 0; i < nemes.length - 1; i++) {
      const a = nemes[i], b = nemes[i + 1];
      const lip = a.map((value, j) => value + 0.8 * (b[j] - value));
      const groove = [lip[0] + 0.18, lip[1] + 0.25, lip[2] - 0.25, lip[3] - 0.3];
      sphinxSurface(s, 'fold' + i, 'sandstone', [a, lip], true, true);
      sphinxSurface(s, 'groove' + i, 'cocoaHillLt', [lip, groove, b], true, true);
    }
  } else {
    sphinxSurface(s, 'nemes', 'sandstone', nemes, true, true);
  }
  sphinxSurface(s, 'crown', 'sandstone', [nemes.at(-1), [22.9, 12.4, 20, 4.9], [23.2, 14, 18, 3]], true);
  sphinxSurface(s, 'face', 'adobe', [
    [13.3, 16, 19.5, 1.9], [14.2, 15, 20.6, 2.8], [15.8, 15, 20.8, 3.6],
    [17.1, 15, 20.55, 3.9], [18.2, 15, 20.2, 3.8], [19.1, 15, 20.9, 4.2],
    [20, 15, 20, 4.5]
  ], true);
  if (ctx.hi) {
    for (const side of [-1, 1]) {
      addSphere(s, 1, 8, 6, 'adobe', 17.9, 17.2, side * 4.6, 1.1, 1.5, 0.8);
      addSphere(s, 1, 8, 5, 'cocoaHill', 20.2, 17.9, side * 1.85, 0.38, 0.42, 1.2);
      addSphere(s, 1, 8, 5, 'sandstone', 20.35, 18.65, side * 1.8, 0.6, 0.48, 1.8);
    }
    addSphere(s, 1, 8, 6, 'adobe', 20.6, 17.4, 0, 0.74, 1.25, 0.72);
    addSphere(s, 1, 8, 5, 'cocoaHillLt', 20.65, 15.3, 0, 0.44, 0.29, 1.6);
  }
}

function khafreCauseway(ctx) {
  const group = new THREE.Group();
  group.position.set(0.085, 0.012, 0.039);
  group.rotation.y = -0.1;
  group.scale.setScalar(0.001);
  ctx.group.add(group);
  const c = { ...ctx, group };

  // Flagstones between the surviving sections of the causeway walls.
  const bays = ctx.hi ? 8 : 3;
  const length = 34 / bays;
  for (let i = 0; i < bays; i++) {
    const z = (i + 0.5) * length;
    addBox(c, 10, 1.1, length - 0.18, i % 3 ? 'travertine' : 'limestone', 0, 0, z);
    for (const side of [-1, 1]) {
      if (ctx.hi && (i === 4 + side || i === 6 + side)) continue;
      addBox(c, 2.2, 2.3 + 0.55 * ((i + side + 1) % 3), length - 0.15, 'sandstone', side * 6, 0, z);
    }
  }
  // The valley temple's open court, entrances and broken granite colonnade.
  addBox(c, 34, 1.2, 26, 'travertine', 0, 0, 47);
  for (const side of [-1, 1]) {
    addBox(c, 12, 5, 4, 'sandstone', side * 11, 1.2, 36);
    addBox(c, 4, side < 0 ? 3.6 : 6, 15, 'sandstone', side * 15, 1.2, 45.5);
    addBox(c, 6, 5.4, 7, 'sandstone', side * 14, 1.2, 56.5);
    if (ctx.hi) {
      for (const z of [41, 47, 53]) {
        addBox(c, 3, side > 0 && z === 53 ? 3 : 7, 3, 'roseStone', side * 6, 1.2, z);
      }
      addBox(c, 3.5, 2, side < 0 ? 15 : 9, 'adobe', side * 6, 8.2, side < 0 ? 47 : 44);
    }
  }
  addBox(c, 13, 4.3, 4, 'sandstone', 0, 1.2, 58);
  addBox(c, 3, 0.5, 1.6, 'lanternWarm', 8.7, 1.2, 58);
}

export const builders = {
  tree_of_life(ctx) {
    plateau(ctx);
    addDome(ctx, 0.125, 0.19, 17, 5, 'sandstone', 0, 0.011, 0);
    // Low split trunk, exposed roots and long horizontal branches of the mesquite.
    addCyl(ctx, 0.012, 0.024, 0.051, 8, 'woodDark', 0, 0.031, 0, -0.12, 0, 0.19);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, r = 0.068 + (i % 3) * 0.015;
      const y = 0.113 + 0.024 * Math.sin(4 * a);
      const point = (r, y, t = a) => [Math.cos(t) * r, y, Math.sin(t) * r];
      addStrut(ctx, [0, 0.051, 0], point(0.069, 0.027), 0.009, 0.009, 'woodWarm');
      const fork = point(r * 0.55, y - 0.026, a - 0.19);
      addStrut(ctx, [-0.007, 0.062, -0.004], fork, 0.013, 0.013, 'woodDark');
      for (const side of [-1, 1]) {
        const tip = point(r, y + 0.009 * side, a + 0.21 * side);
        addStrut(ctx, fork, tip, 0.007, 0.007, 'woodWarm');
        addPoly(ctx, 'icosa', 0.038, side < 0 ? 'olive' : 'emerald', ...tip, 1.22, 0.54, 1.04, a);
      }
    }
    addPoly(ctx, 'dodeca', 0.051, 'olive', -0.01, 0.14, -0.011, 1.41, 0.59, 1.17);
  },

  // Giza plateau with Khufu, Khafre and Menkaure.
  giza_pyramids(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.146, 0.152, 0.012, hi ? 20 : 12, 'sandLight', 0, 0, 0);
    // Give each base its own clear footprint, including the subsidiary
    // pyramids and eastern causeway. Keep the distinct face slopes.
    const pyramids = [
      { x: -0.047, z: -0.047, w: 0.057, h: 0.0726 },
      { x: 0.068, z: -0.016, w: 0.053, h: 0.070 },
      { x: -0.059, z: 0.057, w: 0.028, h: 0.035 }
    ];
    for (const { x, z, w } of pyramids) {
      addBox(ctx, w * 2.025, 0.002, w * 2.025, 'travertine', x, 0.012, z);
    }
    for (const { x, z, w, h } of [pyramids[0], pyramids[2]]) {
      addPyramid(ctx, w, h, 'sandstone', x, 0.014, z);
    }
    // Fit the surviving casing and its lowest limestone course flush with
    // Khafre's slope, preserving the original height and footprint.
    const { x, z, w, h } = pyramids[1];
    const r = w * Math.SQRT2;
    addCyl(ctx, r * 0.26, r, h * 0.74, 4, 'sandstone', x, 0.014, z, 0, Math.PI / 4);
    addCyl(ctx, r * 0.22, r * 0.26, h * 0.04, 4, 'limestone', x, 0.014 + h * 0.74, z, 0, Math.PI / 4);
    addPyramid(ctx, w * 0.22, h * 0.22, 'travertine', x, 0.014 + h * 0.78, z);
    for (let i = 0; i < 3; i++) {
      addPyramid(ctx, 0.008, 0.010, 'travertine', -0.079 + i * 0.019, 0.012, 0.100);
    }
    if (hi) {
      for (let i = 0; i < 7; i++) {
        addBox(ctx, 0.006, 0.003, 0.012, 'sandstone', -0.094 + i * 0.014, 0.012, 0.019);
      }
    }
    khafreCauseway(ctx);
    greatSphinx(ctx);
  },

  // 13. KARNAK TEMPLE COMPLEX (EG) — Monumental Twin Sandstone Pylons + Hypostyle Papyrus Columns + Obelisk!
  karnak_temple(ctx) {
    const hi = ctx.hi;
    // Warm sunlit Luxor desert sandstone terrace
    addBox(ctx, 0.228, 0.014, 0.204, 'sandLight', 0, 0, 0);
    addBox(ctx, 0.194, 0.008, 0.172, 'travertine', 0, 0.012, 0);

    // Monumental battered TWIN ENTRANCE PYLONS framing the sacred portal (front +Z)!
    const pY = 0.018;
    for (const px of [-0.056, 0.056]) {
      addCyl(ctx, 0.036, 0.044, 0.126, 4, 'sandstone', px, pY, 0.054, 0, Math.PI * 0.25, 0);
      addBox(ctx, 0.068, 0.010, 0.034, 'travertineLt', px, pY + 0.124, 0.054);
    }
    // Central monumental lintel portal & recessed temple threshold
    addBox(ctx, 0.054, 0.018, 0.026, 'travertine', 0, pY + 0.094, 0.054);
    addBox(ctx, 0.032, 0.092, 0.012, 'archShadow', 0, pY, 0.052);
    addBox(ctx, 0.022, 0.058, 0.014, 'lanternWarm', 0, pY + 0.006, 0.050);

    // GREAT HYPOSTYLE HALL: Avenue of towering carved sandstone papyrus-capital columns!
    const colXs = hi ? [-0.060, -0.024, 0.024, 0.060] : [-0.046, -0.018, 0.018, 0.046];
    const colZs = hi ? [0.004, -0.032, -0.068] : [0.002, -0.048];
    for (const cx of colXs) {
      const isCentral = Math.abs(cx) < 0.030;
      const colH = isCentral ? 0.136 : 0.104;
      for (const cz of colZs) {
        addCyl(ctx, 0.0085, 0.0105, colH, hi ? 8 : 6, 'sandstone', cx, pY, cz);
        // Flared open lotus/papyrus capital!
        addCyl(ctx, 0.0145, 0.0085, 0.012, hi ? 8 : 6, 'travertineLt', cx, pY + colH, cz);
      }
      // Surviving massive stone architrave lintel spanning each colonnade aisle
      addBox(ctx, 0.016, 0.012, 0.088, 'travertine', cx, pY + colH + 0.011, -0.032);
    }

    // Soaring pink-granite OBELISK OF HATSHEPSUT with gilded pyramidion rising behind the columns!
    addCyl(ctx, 0.006, 0.013, 0.214, 4, 'roseStone', 0, pY, -0.032, 0, Math.PI * 0.25, 0);
    addPyramid(ctx, 0.007, 0.022, 'gold', 0, pY + 0.214, -0.032);

    // Mini Avenue of Ram-Headed Sphinxes lining the entrance approach!
    for (const sx of [-0.026, 0.026]) {
      addBox(ctx, 0.012, 0.014, 0.024, 'travertineLt', sx, pY, 0.088);
    }
  },

  // 29. BURJ KHALIFA (AE)
  burj_khalifa: khalifa,

  // 34. HAGIA SOPHIA (TR)
  hagia_sophia(ctx) {
    const p=waterside(ctx), {hi}=ctx;
    const {PI,sin,cos}=Math, sides=[-1,1];
    const plaster='pastelCoral', trim='travertineLt', lead='slateRoof', stone='roseStone';
    addCyl(ctx,.147,.15,.014,hi?48:28,'limestone');
    const drum=(x,z,y,r,h,mat)=>addCyl(ctx,r/1000,r/1000,h/1000,hi?32:16,mat,x/1000,y/1000,z/1000);
    function windows(x,z,y,r,h,n,arc=TWO_PI) {
      for(let j=0;j<n;j++){
        const a=(j+.5)*arc/n-arc/2,w=r*arc/n*.53;
        const u=x+r*sin(a),v=z+r*cos(a);
        p.slab(u,v,y,w,2,h,j%3?'operaGlass':'windowAmber',a);
        if(hi) p.oval(u,v,y+h,w*.5,1.1,w*.5,j%3?'operaGlass':'windowAmber',a);
      }
    }
    // The great dome springs from forty arched lights. A shallow lead
    // shell with meridional seams covers the pendentives below the drum.
    p.slab(0,0,14,100,100,104,plaster);
    drum(0,0,114,54,18,stone);
    drum(0,0,117,54.7,2,trim);
    windows(0,0,120,54,9,hi?40:24);
    drum(0,0,131,55,3,lead);
    addDome(ctx,.055,.81,hi?48:24,12,lead,0,.134,0);
    if(hi)for(let j=0;j<20;j++) {
      const a=j*PI/10;
      let last;
      for(let k=0;k<=7;k++) {
        const t=k*.21,r=55*cos(t),next=[r*sin(a),r*cos(a),134+44.6*sin(t)];
        if(k)p.truss(last,next,.96,1.15,'steel');
        last=next;
      }
    }
    p.round(0,0,177,1,15,'gold',2);
    p.oval(0,0,182,3,3,3,'gold');
    addTorus(ctx,.003,.0008,5,18,'gold',0,.192,0,0,0,PI*.78,PI*1.44);

    for(const s of sides) {
      // East and west conches with a lower exedra to either side.
      const z=46*s;
      drum(0,z,14,44,79,plaster);
      drum(0,z,90,45,3,trim);
      attachMesh(ctx,'sophiaConch'+hi,()=>new THREE.SphereGeometry(.046,hi?24:12,
        hi?10:6,0,PI,0,HALF_PI),lead,0,.093,z/1000,0,s<0?PI:0,0,1,.77,1);
      for(let j=-4;j<=4;j++){
        const a=j*.28;
        p.slab(44*sin(a),z+s*44*cos(a),73,5,2,12,j%3?'operaGlass':'windowAmber',s*a);
      }
      p.slab(0,s*85,14,109,23,39,stone);
      p.slab(0,s*85,52,114,26,4,lead);
      for(let j=-3;j<=3;j++){
        p.slab(j*15,s*97,15,11,2,27,j%3?'operaGlass':'woodDark');
        addArchedWall(ctx,.015,.034,.007,.010,.028,trim,j*.015,.014,s*.100);
        p.slab(j*15,s*100,45,10,6,3,plaster);
      }
      for(const t of sides) {
        const u=46*t,v=s*65;
        drum(u,v,14,22,54,stone);
        drum(u,v,66,23,3,trim);
        windows(u,v,55,22,8,12);
        addDome(ctx,.023,.82,hi?18:10,5,lead,u/1000,.069,v/1000);
        // Great transverse buttresses step down toward the aisle roofs.
        for(const [dx,b,w] of [[56,113,19],[69,94,14],[80,73,11]]){
          p.slab(s*dx,t*37,14,w,20,b-14,dx===69?trim:stone);
          p.slab(s*dx,t*37,b,w+2,23,3,lead);
        }
        p.slab(s*56,t*37,115,21,20,5,plaster);
        addPyramid(ctx,.012,.012,lead,s*.056,.120,t*.037);
      }
      // Rows of paired windows below each large lunette.
      p.slab(62*s,0,14,31,69,46,plaster);
      p.slab(62*s,0,59,31,71,3,lead);
      for(let j=-2;j<=2;j++){
        for(const y of [23,43,69,87]){
          const u=s*(y<60?78:50);
          p.slab(u,j*10,y,2,5.5,11,j%2?'operaGlass':'windowAmber');
          p.slab(u,j*10,y-1,3,8,1.3,trim);
        }
      }
      addTorus(ctx,.027,.0021,5,22,trim,.0505*s,.086,0,0,HALF_PI,0,PI);
      for(const y of [19,38,56])p.slab(78*s,0,y,3,57,1.7,trim);
      for(let j=-1;j<=1;j++)p.slab(50*s,j*9,101,2,5,7,'operaGlass');
    }
    // The southeast minaret is fired brick. The later western pair has
    // broader shafts, corbelled balconies and fluted lower galleries.
    for(const sx of sides)for(const sz of sides){
      const u=sx*87,v=sz*77,r=sz>0?9:7.4,y=sz>0?164:159;
      const fabric=sx>0&&sz<0?'terracotta':'marbleWarm';
      p.slab(u,v,14,23,23,26,stone);
      p.round(u,v,40,r+1,16,fabric,14.6);
      p.round(u,v,56,r*.78,y-63,fabric,r+1);
      p.round(u,v,y-7,r+4,7,trim,r*.78);
      p.round(u,v,y,r+4.5,2.4,'marbleWarm');
      p.round(u,v,y+2,r*.68,28,fabric,r*.77);
      p.round(u,v,y+9,r+3.9,1.7,trim);
      for(let j=0;j<(hi?16:8);j++){
        const a=TWO_PI*j/(hi?16:8);
        p.round(u+(r+3)*sin(a),v+(r+3)*cos(a),y+2,.85,7,trim);
        if(j%4===0)p.slab(u+r*.72*sin(a),v+r*.72*cos(a),y+14,2.2,1.7,7,'archShadow',a);
      }
      addCone(ctx,(r+1)/1000,.044,hi?16:9,lead,u/1000,(y+30)/1000,v/1000);
      p.round(u,v,y+72,.65,7,'gold');
      p.oval(u,v,y+77,1.35,1.35,1.6,'gold');
    }
  },

  // 35. PETRA TREASURY — AL-KHAZNEH (JO)
  petra_treasury(ctx) {
    const hi = ctx.hi;
    addCyl(ctx, 0.136, 0.142, 0.014, hi ? 18 : 10, 'sandstone', 0, 0, 0);
    addBox(ctx, 0.196, 0.264, 0.086, 'roseStone', 0, 0.012, -0.036);
    addPoly(ctx, 'icosa', 0.062, 'terracotta', -0.080, 0.248, -0.034, 1.0, 0.85, 0.75);
    addPoly(ctx, 'icosa', 0.060, 'terracotta',  0.080, 0.242, -0.034, 1.0, 0.85, 0.75);
    for (const cx of [-0.065, -0.043, -0.021, 0.021, 0.043, 0.065]) {
      addCyl(ctx, 0.007, 0.008, 0.098, hi ? 8 : 6, 'sandstone', cx, 0.016, 0.024);
      if (hi) addCyl(ctx, 0.011, 0.007, 0.012, 8, 'travertine', cx, 0.101, 0.024);
    }
    addBox(ctx, 0.154, 0.015, 0.034, 'adobe', 0, 0.112, 0.019);
    addGableRoof(ctx, 0.022, 0.106, 0.024, 'sandstone', 0, 0.127, 0.029, HALF_PI);
    for (const side of [-1, 1]) {
      addPoly(ctx, 'dodeca', 0.039, 'terracotta', side * 0.101, 0.139, -0.019, 0.88, 3.7, 1.43);
      addStrut(ctx, [side * 0.071, 0.208, 0.028], [side * 0.032, 0.233, 0.028], 0.01, 0.027, 'sandstone');
      for (const x of [0.037, 0.061]) {
        addCyl(ctx, 0.006, 0.007, 0.077, 6, 'sandstone', side * x, 0.131, 0.034);
      }
    }
    addSphere(ctx, 0.009, 7, 5, 'travertine', 0, 0.247, 0.016, 1, 1.4, 1);
    addCyl(ctx, 0.023, 0.025, 0.068, hi ? 12 : 8, 'adobe', 0, 0.138, 0.016);
    addCone(ctx, 0.025, 0.038, hi ? 12 : 8, 'roseStone', 0, 0.206, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone', -0.048, 0.138, 0.016);
    addBox(ctx, 0.030, 0.068, 0.020, 'roseStone',  0.048, 0.138, 0.016);
    addBox(ctx, 0.028, 0.058, 0.012, 'archShadow', 0, 0.016, 0.011);
    addBox(ctx, 0.018, 0.042, 0.014, 'lanternWarm', 0, 0.018, 0.012);
  },

  // 62. SOCOTRA ARCHIPELAGO — DRAGON'S BLOOD FOREST (YE) — Umbrella Dracaena Trees on Arid Limestone Plateau & Cove!
  socotra_dragons(ctx) {
    const hi = ctx.hi;
    // Shimmering Arabian Sea turquoise cove base + delicate white surf arc
    addCyl(ctx, 0.144, 0.150, 0.012, hi ? 22 : 12, 'turquoise', 0, 0, 0);
    addTorus(ctx, 0.118, 0.0036, 4, hi ? 18 : 10, 'waterFoam', 0, 0.013, 0.016, HALF_PI, 0, 0.15, Math.PI * 0.85);

    // Arid terraced pale limestone Diksam plateau cliffs rising cleanly above the front turquoise cove
    addCyl(ctx, 0.114, 0.126, 0.036, hi ? 14 : 9, 'travertine', 0, 0.010, -0.020);
    addCyl(ctx, 0.096, 0.106, 0.034, hi ? 14 : 9, 'limestone',  -0.006, 0.044, -0.026);
    addPoly(ctx, 'icosa', 0.034, 'sandstone', -0.072, 0.044,  0.016, 1.25, 0.72, 1.0);
    addPoly(ctx, 'icosa', 0.032, 'travertine', 0.074, 0.042,  0.006, 1.18, 0.70, 1.0);

    // Helper: Iconic Umbrella-Crowned Dragon's Blood Tree (Dracaena cinnabari)
    const addDragonTree = (x, yBase, z, s) => {
      const trunkH = 0.056 * s;
      const forkY = yBase + trunkH;
      const crownY = yBase + 0.094 * s;
      // Pale silvery-ochre stout trunk
      addCyl(ctx, 0.0072 * s, 0.0115 * s, trunkH, 7, 'travertineLt', x, yBase, z);
      // Iconic inverted-cone crown of upward-forking pale branches!
      const bCount = hi ? 6 : 4;
      for (let i = 0; i < bCount; i++) {
        const a = (i / bCount) * TWO_PI + 0.3;
        const bx = x + Math.cos(a) * 0.028 * s;
        const bz = z + Math.sin(a) * 0.028 * s;
        addStrut(ctx, [x, forkY - 0.004 * s, z], [bx, crownY + 0.004 * s, bz], 0.0042 * s, 0.0042 * s, 'limestone');
      }
      // Thick dense mushroom-umbrella evergreen crown!
      addCyl(ctx, 0.044 * s, 0.032 * s, 0.008 * s, hi ? 12 : 8, 'forestDark', x, crownY - 0.004 * s, z);
      addDome(ctx, 0.046 * s, 0.50, hi ? 12 : 8, 5, 'emerald', x, crownY + 0.002 * s, z);
      if (hi) {
        addDome(ctx, 0.032 * s, 0.42, 10, 4, 'olive', x + 0.006 * s, crownY + 0.012 * s, z - 0.004 * s);
      }
    };

    // 4 sculptural Dragon's Blood trees crowning the Diksam limestone plateau
    addDragonTree(-0.012, 0.076, -0.026, 1.42); // Hero ancient giant Dracaena
    addDragonTree( 0.056, 0.070, -0.010, 1.02); // East plateau Dracaena
    addDragonTree(-0.068, 0.062,  0.006, 0.92); // West cliff Dracaena
    addDragonTree( 0.014, 0.074, -0.072, 0.86); // North ridge Dracaena

    // 2 Endemic Socotra Bottle Trees (Adenium socotranum) with vivid pink Desert Rose blooms!
    addSphere(ctx, 0.014, 8, 6, 'sandstone', -0.032, 0.058,  0.046, 0.95, 1.45, 0.95);
    addSphere(ctx, 0.010, 7, 5, 'coralPink', -0.032, 0.080,  0.046, 1.25, 0.75, 1.20);
    addSphere(ctx, 0.012, 7, 5, 'sandstone',  0.042, 0.052,  0.044, 0.95, 1.38, 0.95);
    addSphere(ctx, 0.009, 6, 4, 'coralPink',  0.042, 0.070,  0.044, 1.20, 0.75, 1.15);

    // Warm golden limestone canyon glow
    addSphere(ctx, 0.0075, 6, 4, 'lanternWarm', 0.004, 0.054, 0.048);
  },

  abu_simbel(ctx) {
    plateau(ctx);
    batter(ctx, 0, 0.012, -0.031, 0.234, 0.174, 0.105, 0.83, 'adobe');
    addBox(ctx, 0.207, 0.014, 0.035, 'sandstone', 0, 0.18, 0.008);
    addBox(ctx, 0.225, 0.016, 0.082, 'travertine', 0, 0.012, 0.042);
    addBox(ctx, 0.032, 0.077, 0.018, 'archShadow', 0, 0.028, 0.02);
    addSphere(ctx, 0.01, 8, 5, 'gold', 0, 0.144, 0.021);
    // The second colossus has lost its upper body. Its head lies at the feet.
    for (const x of [-0.084, -0.035, 0.035, 0.084]) {
      addBox(ctx, 0.042, 0.05, 0.052, 'sandstone', x, 0.028, 0.039);
      for (const side of [-1, 1]) {
        addCyl(ctx, 0.011, 0.009, 0.051, 6, 'travertine', x + side * 0.011, 0.028, 0.063);
        if (ctx.hi) addBox(ctx, 0.017, 0.009, 0.029, 'travertineLt', x + side * 0.011, 0.028, 0.068);
      }
      if (x < 0 && x > -0.05) {
        addPoly(ctx, 'dodeca', 0.019, 'sandstone', x, 0.03, 0.096);
        continue;
      }
      batter(ctx, x, 0.077, 0.033, 0.035, 0.046, 0.032, 1.27, 'travertine');
      batter(ctx, x, 0.121, 0.034, 0.043, 0.033, 0.029, 0.64, 'sandstone');
      addSphere(ctx, 0.013, 7, 5, 'travertineLt', x, 0.136, 0.046, 1, 1.22, 0.82);
      if (ctx.hi) addCyl(ctx, 0.011, 0.013, 0.018, 7, 'travertine', x, 0.153, 0.034);
    }
  },

  meroe_pyramids(ctx) {
    plateau(ctx);
    // Steep Nubian tombs with small east-facing funerary chapels.
    for (const [x, z, w, h] of [
      [-0.081, -0.045, 0.033, 0.117], [0, -0.052, 0.043, 0.168],
      [0.082, -0.028, 0.031, 0.106], [-0.048, 0.045, 0.029, 0.09],
      [0.035, 0.052, 0.024, 0.061]
    ]) {
      addPyramid(ctx, w, h, x < 0 ? 'adobe' : 'sandstone', x, 0.012, z);
      const front = z + w;
      addBox(ctx, w, w * 0.72, 0.026, 'roseStone', x, 0.012, front);
      addBox(ctx, w * 0.4, w * 0.6, 0.005, 'archShadow', x, 0.012, front + 0.013);
      if (ctx.hi) {
        for (const side of [-1, 1]) {
          batter(ctx, x + side * w * 0.4, 0.012, front + 0.014, w * 0.45, w, 0.012, 0.78, 'travertine');
        }
      }
    }
  },

  samarra_minaret(ctx) {
    plateau(ctx);
    addBox(ctx, 0.179, 0.023, 0.179, 'adobe', 0, 0.012, -0.012);
    addCyl(ctx, 0.021, 0.068, 0.206, ctx.hi ? 24 : 12, 'adobe', 0, 0.035, -0.012);
    // Tangent blocks overlap to form one continuous five-turn spiral ramp.
    const steps = ctx.hi ? 24 : 12;
    for (let i = 0; i < steps * 5; i++) {
      const t = i / (steps * 5);
      const a = t * TWO_PI * 5;
      const r = 0.069 - t * 0.047;
      addBox(ctx, r * 7 / steps, 0.019, 0.02, 'sandstone',
        Math.sin(a) * r, 0.03 + t * 0.202, Math.cos(a) * r - 0.012, 0, a, 0.04 / (TWO_PI * r));
    }
    addCyl(ctx, 0.023, 0.023, 0.032, 12, 'travertine', 0, 0.237, -0.012);
    addCyl(ctx, 0.026, 0.026, 0.007, 12, 'sandstone', 0, 0.267, -0.012);
    if (ctx.hi) {
      for (let i = 0; i < 8; i++) {
        const a = i * TWO_PI / 8;
        addBox(ctx, 0.008, 0.016, 0.004, 'woodWarm', Math.sin(a) * 0.022, 0.248, Math.cos(a) * 0.022 - 0.012, 0, a);
      }
    }
  },

  ziggurat_ur(ctx) {
    plateau(ctx);
    batter(ctx, 0, 0.012, -0.022, 0.218, 0.069, 0.157, 0.88, 'adobe');
    batter(ctx, 0, 0.081, -0.034, 0.149, 0.042, 0.1, 0.85, 'sandstone');
    batter(ctx, 0, 0.123, -0.043, 0.093, 0.025, 0.062, 0.89, 'adobe');
    // Three stairs meet at a single gate on the first terrace.
    const steps = ctx.hi ? 12 : 6;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const rise = (i + 1) * 0.069 / steps;
      addBox(ctx, 0.033, rise, 0.084 / steps, 'travertine', 0, 0.012, 0.137 - t * 0.084);
      for (const side of [-1, 1]) {
        addBox(ctx, 0.105 / steps, rise, 0.023, 'sandstone', side * (0.105 - t * 0.105), 0.012, 0.062);
      }
    }
    addArchedWall(ctx, 0.045, 0.034, 0.03, 0.021, 0.026, 'roseStone', 0, 0.078, 0.053);
    if (ctx.hi) {
      for (const side of [-1, 1]) {
        for (let i = 1; i <= 4; i++) {
          addBox(ctx, 0.01, 0.068, 0.014, 'sandstone', side * i * 0.022, 0.012, 0.051, -0.13);
        }
        addStrut(ctx, [side * 0.014, 0.023, 0.137], [side * 0.014, 0.089, 0.055], 0.005, 0.014, 'roseStone');
      }
    }
  },

  kuwait_towers(ctx) {
    plateau(ctx, 'turquoise');
    addCyl(ctx, 0.117, 0.124, 0.014, 12, 'limestone', 0, 0.012, -0.012);
    const segs = ctx.hi ? 20 : 10;
    for (const [x, z, h, r] of [[-0.046, 0.022, 0.325, 0.019], [0.055, -0.02, 0.26, 0.016], [0, -0.079, 0.192, 0.009]]) {
      addCone(ctx, r, h, segs, 'marble', x, 0.026, z);
      addSphere(ctx, 0.003, 5, 4, 'beaconCyan', x, h + 0.024, z);
    }
    for (const [x, z, y, r] of [[-0.046, 0.022, 0.149, 0.047], [-0.046, 0.022, 0.247, 0.026], [0.055, -0.02, 0.13, 0.044]]) {
      addSphere(ctx, r, segs, ctx.hi ? 12 : 7, 'oceanDeep', x, y, z);
      addDome(ctx, r * 1.012, 1, segs, 5, 'turquoise', x, y, z);
      if (x < 0) addCyl(ctx, r * 0.98, r * 1.03, r * 0.3, segs, 'glassSky', x, y, z);
      if (ctx.hi) addTorus(ctx, r, 0.002, 4, segs, 'titanium', x, y, z, HALF_PI);
    }
  },

  sheikh_zayed(ctx) {
    addBox(ctx, 0.221, 0.013, 0.207, 'turquoise');
    addBox(ctx, 0.203, 0.009, 0.187, 'marbleWarm', 0, 0.013);
    addBox(ctx, 0.162, 0.06, 0.088, 'marble', 0, 0.022, -0.033);
    const segs = ctx.hi ? 16 : 8;
    for (const [x, r] of [[0, 0.041], [-0.061, 0.023], [0.061, 0.023]]) {
      addCyl(ctx, r * 0.87, r, 0.016, segs, 'marbleWarm', x, 0.082, -0.033);
      addOnionDome(ctx, r, r * 1.46, segs, 'whitewash', x, 0.098, -0.033);
      addCone(ctx, 0.004, 0.018, 6, 'gold', x, 0.097 + r * 1.46, -0.033);
    }
    for (const x of [-0.093, 0.093]) {
      for (const z of [-0.084, 0.084]) {
        addCyl(ctx, 0.006, 0.012, 0.178, 8, 'marble', x, 0.022, z);
        for (const y of [0.121, 0.175]) addCyl(ctx, 0.012, 0.008, 0.009, 8, 'gold', x, y, z);
        addOnionDome(ctx, 0.008, 0.023, 8, 'gold', x, 0.198, z);
      }
      for (let i = 0; i < 3; i++) {
        const z = 0.022 + i * 0.024;
        addArchedWall(ctx, 0.024, 0.04, 0.017, 0.017, 0.032, 'marble', x * 0.86, 0.022, z, HALF_PI);
        addDome(ctx, 0.011, 1, segs, 4, 'whitewash', x * 0.86, 0.062, z);
      }
    }
    addBox(ctx, 0.138, 0.047, 0.006, 'operaGlass', 0, 0.022, 0.012);
    for (let i = -3; i <= 3; i++) {
      addArchedWall(ctx, 0.02, 0.05, 0.014, 0.014, 0.043, 'whitewash', 0.02 * i, 0.022, 0.021, 0, 1, 1, 1, { pointed: true });
      if (ctx.hi) addDome(ctx, 0.009, 1.2, 10, 4, 'marble', 0.02 * i, 0.072, 0.021);
    }
  },

  persepolis(ctx) {
    plateau(ctx);
    addBox(ctx, 0.224, 0.027, 0.164, 'travertine', 0, 0.012, -0.009);
    for (const x of [-0.075, -0.025, 0.025, 0.075]) {
      for (const z of [-0.066, -0.016]) {
        const h = x === 0.025 && z < -0.05 ? 0.046 : 0.133;
        addCyl(ctx, 0.007, 0.009, h, ctx.hi ? 12 : 6, 'limestone', x, 0.039, z);
        if (ctx.hi) addCyl(ctx, 0.011, 0.015, 0.013, 8, 'graniteLt', x, 0.039, z);
        if (h < 0.1) continue;
        addCyl(ctx, 0.014, 0.007, 0.014, 7, 'travertine', x, 0.172, z);
        // Opposed bull protomes on the Apadana columns.
        for (const side of [-1, 1]) {
          addPoly(ctx, 'icosa', 0.009, 'granite', x + side * 0.009, 0.19, z, 1.28, 1, 0.82);
        }
      }
    }
    for (const side of [-1, 1]) {
      const x = side * 0.036;
      addBox(ctx, 0.026, 0.091, 0.036, 'graniteLt', x, 0.039, 0.044);
      addBox(ctx, 0.019, 0.047, 0.028, 'travertine', x, 0.039, 0.069);
      addPoly(ctx, 'dodeca', 0.012, 'limestone', x, 0.093, 0.077, 1, 1.46, 1);
    }
    addBox(ctx, 0.102, 0.014, 0.041, 'limestone', 0, 0.129, 0.044);
    for (let i = 0; i < 4; i++) addBox(ctx, 0.065, 0.007, 0.046 - i * 0.01, 'travertineLt', 0, 0.012 + i * 0.007, 0.095 - i * 0.005);
  },

  cappadocia(ctx) {
    plateau(ctx);
    for (const [x, z, h, r] of [
      [-0.085, -0.022, 0.122, 0.044], [-0.008, -0.049, 0.169, 0.055],
      [0.077, -0.014, 0.093, 0.047], [-0.043, 0.051, 0.076, 0.041],
      [0.036, 0.072, 0.054, 0.034]
    ]) {
      const segs = ctx.hi ? 9 : 6;
      addCyl(ctx, r * 0.32, r, h, segs, 'travertine', x, 0.012, z);
      addCyl(ctx, r * 0.45, r * 0.31, h * 0.16, segs, 'adobe', x, h + 0.012, z);
      addPoly(ctx, 'dodeca', r * 0.68, 'cocoaHillLt', x, h * 1.16 + 0.013, z, 1.1, 0.65, 0.94);
      addBox(ctx, 0.011, 0.019, 0.012, 'archShadow', x, 0.012 + h * 0.24, z + r * 0.76, -0.21);
      if (ctx.hi) addSphere(ctx, 0.004, 6, 4, 'windowAmber', x, 0.012 + h * 0.55, z + r * 0.59);
    }
    // A banded balloon above the valley.
    addSphere(ctx, 0.036, ctx.hi ? 16 : 8, 8, 'vermilion', 0.078, 0.239, 0.015, 1, 1.12, 1);
    addCyl(ctx, 0.036, 0.036, 0.013, ctx.hi ? 16 : 8, 'gold', 0.078, 0.232, 0.015);
    addCyl(ctx, 0.028, 0.008, 0.032, 8, 'terracotta', 0.078, 0.184, 0.015);
    addBox(ctx, 0.015, 0.014, 0.015, 'woodWarm', 0.078, 0.171, 0.015);
  },

  ait_benhaddou(ctx) {
    plateau(ctx);
    addCyl(ctx, 0.057, 0.123, 0.101, 9, 'adobe', 0, 0.012, -0.023);
    addBox(ctx, 0.071, 0.046, 0.053, 'roseStone', 0, 0.112, -0.044);
    for (const [x, z, y] of [[-0.052, -0.014, 0.055], [0.059, -0.01, 0.043], [-0.012, 0.062, 0.012]]) {
      addBox(ctx, 0.085, y + 0.055, 0.053, 'terracotta', x, 0.012, z);
      for (const side of [-1, 1]) {
        const tx = x + side * 0.036;
        const top = y + 0.092;
        batter(ctx, tx, 0.012, z + 0.021, 0.034, top - 0.012, 0.035, 0.72, 'roseStone');
        addBox(ctx, 0.027, 0.007, 0.028, 'sandstone', tx, top - 0.008, z + 0.021);
        addBox(ctx, 0.006, 0.015, 0.005, 'woodDark', tx, top - 0.031, z + 0.034);
        if (ctx.hi) {
          for (const dx of [-0.01, 0.01]) addBox(ctx, 0.006, 0.009, 0.007, 'terracotta', tx + dx, top - 0.001, z + 0.031);
        }
      }
    }
    addArchedWall(ctx, 0.04, 0.045, 0.012, 0.022, 0.032, 'adobe', -0.012, 0.012, 0.095);
    addBox(ctx, 0.024, 0.033, 0.005, 'archShadow', -0.012, 0.012, 0.09);
    addTree(ctx, 'palm', 0.074, 0.012, 0.074, 0.96);
  },

  mzab_valley(ctx) {
    plateau(ctx);
    addCyl(ctx, 0.046, 0.128, 0.092, 10, 'adobe', 0, 0.012, -0.009);
    // Concentric tiers of flat-roofed houses below Ghardaïa's tapered minaret.
    for (const [count, radius, y] of [[14, 0.104, 0.012], [10, 0.068, 0.048]]) {
      for (let i = 0; i < count; i++) {
        const a = i * TWO_PI / count + y * 9;
        const x = radius * Math.sin(a);
        const z = radius * Math.cos(a) - 0.009;
        const h = 0.037 + (i % 3) * 0.009;
        addBox(ctx, 0.044, h, 0.038, ['roseStone', 'travertine', 'sandstone'][i % 3], x, y, z, 0, a);
        if (ctx.hi) addBox(ctx, 0.009, 0.016, 0.005, 'woodDark', x + 0.019 * Math.sin(a), y + 0.008, z + 0.019 * Math.cos(a), 0, a);
      }
    }
    addBox(ctx, 0.08, 0.04, 0.07, 'marbleWarm', 0, 0.084, -0.01);
    batter(ctx, 0, 0.124, -0.01, 0.054, 0.111, 0.054, 0.5, 'sandstone');
    for (const x of [-0.011, 0.011]) {
      for (const z of [-0.021, 0.001]) addCone(ctx, 0.005, 0.019, 5, 'adobe', x, 0.234, z);
    }
    addBox(ctx, 0.007, 0.021, 0.005, 'archShadow', 0, 0.204, 0.006, -0.12);
  },

  el_jem(ctx) {
    plateau(ctx);
    // Open arena and broken upper galleries. Scale the whole ring into an ellipse.
    const group = new THREE.Group();
    ctx.group.add(group);
    group.scale.z = 0.76;
    const arena = { ...ctx, group };
    const count = ctx.hi ? 24 : 16;
    const span = 0.242 * Math.tan(Math.PI / count);
    for (let i = 0; i < count; i++) {
      const a = i * TWO_PI / count;
      const tiers = Math.cos(a) > 0.58 ? 1 : Math.sin(a) > 0.77 ? 2 : 3;
      for (let j = 0; j < tiers; j++) {
        addArchedWall(arena, span, 0.042, 0.027, span * 0.65, 0.033,
          j === 1 ? 'travertine' : 'sandstone', 0.12 * Math.sin(a), 0.012 + j * 0.042, 0.12 * Math.cos(a), a);
      }
      if (ctx.hi) addBox(arena, span, 0.006, 0.032, 'travertineLt', 0.12 * Math.sin(a), 0.012 + tiers * 0.042, 0.12 * Math.cos(a), 0, a);
    }
    for (let i = 0; i < 3; i++) addTorus(arena, 0.077 + i * 0.012, 0.009, 4, count, 'adobe', 0, 0.016 + i * 0.009, 0, HALF_PI);
    addBox(arena, 0.025, 0.003, 0.119, 'woodWarm', 0, 0.012, 0);
  },

  leptis_magna(ctx) {
    plateau(ctx);
    // Severan quadrifrons over the crossing of two paved roads.
    for (const a of [0, HALF_PI]) {
      addBox(ctx, 0.059, 0.005, 0.27, 'travertine', 0, 0.012, 0, 0, a);
      for (const side of [-1, 1]) {
        addArchedWall(ctx, 0.125, 0.112, 0.029, 0.067, 0.097, 'limestone',
          Math.sin(a) * side * 0.048, 0.017, Math.cos(a) * side * 0.048, a);
      }
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        for (const [x, z] of [[0.048, 0.068], [0.068, 0.048]]) {
          addCyl(ctx, 0.006, 0.008, 0.106, ctx.hi ? 10 : 6, 'travertine', x * sx, 0.017, z * sz);
          if (ctx.hi) addCyl(ctx, 0.011, 0.006, 0.012, 8, 'marble', x * sx, 0.117, z * sz);
        }
        addStrut(ctx, [sx * 0.068, 0.138, sz * 0.07], [sx * 0.027, 0.16, sz * 0.07], 0.009, 0.016, 'marble');
      }
    }
    addBox(ctx, 0.153, 0.01, 0.153, 'travertineLt', 0, 0.129, 0);
    addBox(ctx, 0.13, 0.029, 0.13, 'sandstone', 0, 0.139, 0);
    addBox(ctx, 0.142, 0.008, 0.142, 'limestone', 0, 0.168, 0);
  },

  hegra(ctx) {
    plateau(ctx);
    // Qasr al-Farid, an isolated sandstone outcrop with a stepped tomb crown.
    batter(ctx, 0, 0.012, -0.02, 0.185, 0.203, 0.126, 0.81, 'adobe');
    addPoly(ctx, 'dodeca', 0.084, 'adobe', -0.006, 0.194, -0.023, 1.1, 0.69, 0.74);
    for (const side of [-1, 1]) {
      addPoly(ctx, 'icosa', 0.049, 'roseStone', side * 0.084, 0.108, -0.025, 0.94, 2.31, 1.18);
      for (let i = 0; i < 5; i++) {
        const w = 0.067 - i * 0.012;
        addBox(ctx, w, 0.011, 0.021, 'sandstone', side * (0.067 - w / 2), 0.151 + i * 0.011, 0.04);
      }
      for (const x of [0.029, 0.058]) {
        addBox(ctx, 0.012, 0.125, 0.018, 'travertine', x * side, 0.012, 0.048);
        if (ctx.hi) addBox(ctx, 0.019, 0.012, 0.022, 'travertineLt', x * side, 0.125, 0.048);
      }
    }
    addBox(ctx, 0.139, 0.014, 0.032, 'travertine', 0, 0.137, 0.044);
    addBox(ctx, 0.031, 0.057, 0.011, 'archShadow', 0, 0.012, 0.044);
    addGableRoof(ctx, 0.021, 0.053, 0.019, 'sandstone', 0, 0.069, 0.045, HALF_PI);
  }
};

export const rules = [
  ['BH', /tree of life/, 'tree_of_life', 'desert_arch_dunes', 'Tree of Life'],
  ['EG', /abu simbel/, 'abu_simbel', 'ancient_ruins', 'Abu Simbel Rock Temples'],
  ['SD', /meroe/, 'meroe_pyramids', 'stepped_pyramid', 'Nubian Pyramids of Meroë'],
  ['IQ', /samarra|malwiya/, 'samarra_minaret', 'mosque_minaret', 'Malwiya Spiral Minaret'],
  ['IQ', /ziggurat of ur\b/, 'ziggurat_ur', 'stepped_pyramid', 'Great Ziggurat of Ur'],
  ['KW', /kuwait towers/, 'kuwait_towers', 'modern_skyline', 'Kuwait Towers'],
  ['AE', /sheikh zayed grand mosque/, 'sheikh_zayed', 'mosque_minaret', 'Sheikh Zayed Grand Mosque'],
  ['IR', /persepolis|takht-e jamshid/, 'persepolis', 'ancient_ruins', 'Persepolis'],
  ['TR', /cappadocia|goreme/, 'cappadocia', 'karst_caves', 'Cappadocia & Göreme'],
  ['MA', /ait ben[ -]?haddou/, 'ait_benhaddou', 'adobe_citadel', 'Ksar of Aït Benhaddou'],
  ['DZ', /m[’' -]?zab/, 'mzab_valley', 'adobe_citadel', 'M’Zab Valley Pentapolis'],
  ['TN', /el d?jem\b/, 'el_jem', 'ancient_ruins', 'Amphitheatre of El Jem'],
  ['LY', /leptis magna/, 'leptis_magna', 'ancient_ruins', 'Leptis Magna · Arch of Septimius Severus'],
  ['SA', /hegra|madain salih/, 'hegra', 'ancient_ruins', 'Hegra · Qasr al-Farid']
].map(([iso2, pattern, modelId, archetype, label]) => ({
  modelId, archetype, label,
  match: (name, iso) => (!iso || iso === iso2) && pattern.test(name)
}));

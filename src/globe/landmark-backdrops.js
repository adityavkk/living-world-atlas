import { seine } from './landmark-districts.js';
import { tajGanj } from './landmark-agra.js';

// Secondary landmarks are drawn with the landscape's shared instance batches.
// Their coordinates are local to the composition, in the sculptors' units.
export function riverCrossings(put) {
  for (const x of [-0.426, 0, 0.426]) {
    const z = seine(x);
    put('quay', 0xb7ae9d, x, 0.017, z, 0.044, 0.008, 0.204);
    for (const s of [-1, 1]) {
      put('quay', 0xd8cbae, x + s * 0.021, 0.023, z, 0.004, 0.006, 0.204);
      for (const t of [-1, 1]) {
        put('quay', 0xb0a292, x, 0, z + t * 0.034, 0.046, 0.036, 0.009);
        put('quay', 0xb0a292, x + s * 0.019, 0.026, z + t * 0.076, 0.008, 0.018, 0.008);
      }
    }
  }
  for (const x of [-0.18, 0.246]) {
    const z = seine(x), yaw = -Math.atan((seine(x + 0.001) - seine(x - 0.001)) / 0.002);
    put('quay', 0x294358, x, 0.002, z, 0.061, 0.007, 0.016, yaw);
    put('quay', 0xfff7e6, x, 0.008, z, 0.046, 0.006, 0.014, yaw);
    put('quay', 0x6a8faa, x, 0.0115, z, 0.039, 0.002, 0.012, yaw);
  }
}

export function harbourBridge(put) {
  const center = -0.374, z = -0.421, iron = 0x394552;
  const arch = (x, upper) => 0.048 + (upper ? 0.136 : 0.112) * (1 - x * x);
  function beam(x, y, u, v, depth, thickness) {
    put('girder', iron, center + (x + u) / 2, (y + v) / 2, depth,
      Math.hypot(x - u, y - v) + thickness / 2, thickness, thickness, 0, Math.atan2(v - y, u - x));
  }
  put('girder', iron, center, 0.066, z, 0.812, 0.012, 0.058);
  // Sandstone abutments and approach viaducts bite into both headlands.
  for (const s of [-1, 1]) {
    put('girder', 0xad997a, center + s * 0.387, 0.024, z, 0.074, 0.078, 0.078);
    put('girder', 0xd6bf9d, center + s * 0.387, 0.061, z, 0.079, 0.009, 0.082);
    const depth = z + s * 0.023;
    for (const sign of [-1, 1]) {
      const x = center + sign * 0.27;
      put('girder', 0xb4a894, x, 0.062, depth, 0.036, 0.146, 0.029);
      put('girder', 0xe0cfb4, x, 0.134, depth, 0.041, 0.007, 0.034);
      put('girder', iron, x, 0.116, depth, 0.017, 0.015, 0.031);
      for (const a of [0.315, 0.367, 0.4]) put('girder', iron, center + sign * a, 0.03, depth, 0.009, 0.067, 0.009);
    }
    for (let i = 0; i < 24; i++) {
      const a = i / 12 - 1, b = (i + 1) / 12 - 1, x = a * 0.25, u = b * 0.25;
      for (const top of [true, false]) beam(x, arch(a, top), u, arch(b, top), depth, 0.006);
      beam(x, arch(a, i % 2), u, arch(b, !(i % 2)), depth, 0.003);
      if (i > 0) beam(x, 0.071, x, arch(a, false), depth, 0.0023);
    }
  }
}

export function agraRamparts(put, height) {
  // Continue the sculpture's marble channel through the four garden courts.
  const marble = 0xf8e8cd, stone = 0xc98365, water = 0x49b5c6;
  const pad = (color, x, z, w, d, top) => put('terrace', color, x, top-0.001, z, w, 0.002, d);
  pad(stone, 0, 0.29, 0.439, 0.029, 0.0102);
  pad(marble, 0, 0.29, 0.424, 0.016, 0.011);
  pad(water, 0, 0.29, 0.399, 0.011, 0.0114);
  pad(marble, 0, 0.296, 0.041, 0.373, 0.0112);
  pad(water, 0, 0.296, 0.029, 0.374, 0.012);
  pad(marble, 0, 0.29, 0.083, 0.076, 0.013);
  pad(water, 0, 0.29, 0.065, 0.061, 0.0135);
  for (let i = 0; i < 21; i++) {
    const z = 0.115 + i*0.0175;
    const h = i === 10 ? 0.014 : 0.005;
    put('turret', 0xc8f5ff, 0, 0.012 + h/2, z, 0.001, h, 0.001);
    put('turret', 0x98e3ed, 0, i === 10 ? 0.0136 : 0.0121, z, h*0.76, 0.0003, h*0.76);
  }
  for (const side of [-1, 1]) {
    pad(stone, side*0.046, 0.297, 0.012, 0.375, 0.0108);
    for (let i = 0; i < 24; i++) {
      const z = 0.115 + i*0.0155;
      if (Math.abs(z-0.29) < 0.04) continue;
      put('crown', i%2 ? 0x16432d : 0x245d37, side*0.03, 0.021, z, 0.005, 0.015, 0.005);
    }
    for (const z of [0.191, 0.389]) {
      const x = side*0.132;
      pad(0x639848, x, z, 0.146, 0.151, 0.0096);
      for (const edge of [-1, 1]) {
        put('terrace', 0x305f32, x+edge*0.073, 0.012, z, 0.004, 0.007, 0.152);
        put('terrace', 0x326635, x, 0.012, z+edge*0.075, 0.144, 0.007, 0.004);
        for (let j = -2; j <= 2; j++) {
          const u = x+edge*0.052, v = z+j*0.029;
          put('trunk', 0x64412e, u, 0.018, v, 0.003, 0.02, 0.003);
          put('crown', j%2 ? 0x387743 : 0x558841, u, 0.03, v, 0.014, 0.014, 0.015);
        }
      }
      pad(0xe9c79c, x, z, 0.14, 0.006, 0.0101);
      pad(0xe9c79c, x, z, 0.006, 0.145, 0.0102);
    }
    put('rampart', 0xa74732, side*0.223, 0.017, 0.19, 0.01, 0.023, 0.585);
    for (const z of [-0.09, 0.29, 0.48]) {
      put('turret', 0xb3492d, side*0.223, 0.025, z, 0.02, 0.04, 0.02);
      put('turret', marble, side*0.223, 0.045, z, 0.022, 0.004, 0.022);
      put('bazaarDome', marble, side*0.223, 0.047, z, 0.016, 0.013, 0.016);
      put('turret', 0xdb9937, side*0.223, 0.062, z, .0013,.006,.0013);
    }
  }

  tajGanj(put,height);
  // Give the fort its own reach of the Yamuna, beyond the turn to the
  // northwest. The ramparts face the old city across a planted forecourt.
  const sx=x=>-1.24+.77*(x+.444),sz=z=>-1.33+.77*(z+.56);
  agraFort((kind,color,x,y,z,w,h,d,a,b)=>put(kind,color,sx(x),.0085+.77*(y-.0085),sz(z),
    .77*w,.77*h,.77*d,a,b),(x,z)=>.0085+(height(sx(x),sz(z))-.0085)/.77,marble);
}

function agraFort(put,height,marble) {
  // The ramparts follow two arms of the near bank. Each bastion covers
  // a change in grade, with one level parapet between successive towers.
  const red=0xa94025, russet=0x87351f, rose=0xce704a, gold=0xe7ab49, shade=0x522823;
  const bank=x=>-.56+.18*Math.abs(x+.42);
  const ledge=x=>x<-.556?.137:x<-.42?.121:x<-.305?.102:.086;
  function round(color,x,y,z,r,h) {
    put('turret',color,x,y,z,r,h,r);
  }
  // Open chhatris, with a projecting eave sheltering the column ring.
  function pavilion(x,z,y,r,roof,columns) {
    round(marble,x,y,z,r*1.19,.004);
    for(let j=0;j<8;j++) {
      const a=j*Math.PI/4;
      round(columns,x+r*.78*Math.sin(a),y+.58*r,z+r*.78*Math.cos(a),r*.09,1.16*r);
    }
    put('streetlight',0xffcf79,x,y+.51*r,z,r*.22,r*.55,r*.22);
    round(columns,x,y+1.11*r,z,r*1.21,.0035);
    round(rose,x,y+1.27*r,z,r*.92,.003);
    put('bazaarDome',roof,x,y+1.32*r,z,r,.91*r,r);
    round(gold,x,y+2.44*r,z,.0015,.52*r);
    round(gold,x,y+2.69*r,z,.002,.0025);
  }
  const joints=[-.686,-.556,-.42,-.305,-.202];
  for(let i=1;i<joints.length;i++) {
    const a=joints[i-1],b=joints[i],x=(a+b)/2,z=bank(x);
    const angle=Math.atan2(bank(a)-bank(b),b-a),c=Math.cos(angle),s=Math.sin(angle);
    const top=ledge(x),width=(b-a)/c+.006;
    const base=Math.min(...[a,x,b].flatMap(u=>[-.038,.038].map(v=>height(u,bank(u)+v))))-.017;
    const facade=(color,y,w,h,d,u,v,kind='rampart')=>
      put(kind,color,x+u*c+v*s,y,z-u*s+v*c,w,h,d,angle);
    facade(i%2?red:0xb54d31,(base+top)/2,width,top-base,.07,0,0);
    facade(russet,top-.031,width,.006,.073,0,0);
    facade(russet,.019,width,.021,.075,0,0);
    facade(rose,.029,width,.003,.077,0,0);
    for(const u of [-.035,0,.035])facade(shade,.049,.004,.008,.003,u,.035);
    facade(rose,top-.012,width,.003,.076,0,0);
    facade(0xe5a579,top-.005,width,.0025,.074,0,0);
    for(let j=-4;j<=4;j++) {
      facade(rose,top+.0035,.009,.008,.009,j*width/9,.031);
      if(Math.abs(j)<3)facade(shade,top-.021,.0035,.008,.003,j*width/9,.035);
    }
    // The recesses of the riverfront palace alternate with fine white
    // stone piers. A second cornice overhangs the gallery on both faces.
    const paint=i<3?rose:marble,roof=top+(i===2?.036:.024);
    facade(shade,(top+roof)/2,width,roof-top,.034,0,-.01);
    for(let j=-5;j<=5;j++) {
      const u=width*j/11;
      facade(paint,(top+roof)/2,.0036,roof-top,.044,u,-.01);
      if(j%3===0)facade(0xfac374,top+.011,.004,.011,.001,u+.005,.0075,'streetlight');
    }
    facade(paint,roof-.005,width,.005,.046,0,-.01);
    facade(i<3?red:0xe2b88e,roof,width+.004,.004,.051,0,-.01);
    facade(marble,roof+.003,width,.0026,.047,0,-.01);
  }
  for(const [i,x] of joints.entries()) {
    const z=bank(x)+.029,r=i===1?.031:.025;
    const top=ledge(x-.002)+.011;
    const base=Math.min(height(x,z),height(x,z+r),height(x,z-r))-.021;
    round(russet,x,(top+base)/2,z,r,top-base);
    round(red,x,top-.028,z,r*1.03,.011);
    round(rose,x,top-.021,z,r*1.04,.003);
    round(rose,x,top-.003,z,r*1.08,.005);
    round(0xe8b183,x,top+.001,z,r*1.08,.003);
    for(let j=-2;j<=2;j++) {
      const a=.55*j;
      put('rampart',shade,x+r*.958*Math.sin(a),top-.013,z+r*.958*Math.cos(a),.004,.009,.002,a);
    }
    if(i===3) {
      // The marble Musamman Burj looks across the river towards the Taj.
      round(marble,x,top+.009,z,r*.89,.015);
      pavilion(x,z,top+.018,.019,0xb97545,marble);
    } else if(i===1||i===2) {
      pavilion(x,z,top+.003,.0135,i===1?marble:0xe6b577,0xe6ad83);
    } else {
      for(let j=0;j<10;j++){
        const a=j*Math.PI/5;
        put('rampart',red,x+.022*Math.sin(a),top+.006,z+.022*Math.cos(a),.009,.008,.006,a);
      }
    }
  }
  // From the garden and from the air the river side should show an
  // enclosed fort, with a second line of bastions and interior courts.
  const cx=-.444;
  put('terrace',rose,cx,.003,-.646,.483,.038,.184);
  put('terrace',0x658848,cx,.023,-.646,.417,.002,.122);
  put('terrace',russet,cx,.039,-.731,.469,.073,.019);
  put('terrace',rose,cx,.076,-.731,.469,.004,.022);
  for(const side of [-1,1]){
    const x=cx+side*.225;
    put('terrace',red,x,.038,-.625,.019,.076,.21);
    put('terrace',rose,x,.077,-.625,.021,.004,.213);
    for(let i=0;i<3;i++){
      const z=-.73+i*.075;
      round(russet,x,.041,z,.023,.085);
      round(rose,x,.084,z,.024,.005);
      pavilion(x,z,.086,.012,marble,red);
    }
    for(let i=0;i<2;i++){
      const u=cx+side*(.059+.098*i);
      put('terrace',marble,u,.037,-.687,.082,.028,.04);
      put('terrace',rose,u,.052,-.687,.088,.004,.042);
      for(let j=-1;j<=1;j++)pavilion(u+.026*j,-.687,.055,.008,marble,rose);
      put('terrace',marble,u,.025,-.623,.079,.002,.046);
      put('terrace',0x499596,u,.027,-.623,.069,.002,.036);
    }
  }
  for(let k=-14;k<=14;k++)put('terrace',red,cx+.015*k,.081,-.731,.008,.008,.019);
  for(let k=-12;k<=12;k++){
    if(Math.abs(k+2)<2)continue;
    const x=cx+.019*k,z=bank(x)+.095+.003*Math.sin(k);
    const y=height(x,z);
    round(0x7e593f,x,y+.009,z,.0016,.02);
    put('crown',k%3?0x658537:0x4a733a,x,y+.026,z,.009,.021,.01);
  }
  // Recessed sandstone gateway, pale inlaid arch and dark timber doors.
  const gx=-.487,gz=bank(gx)+.038,lintel=.146;
  const base=height(gx,gz)-.02;
  put('rampart',red,gx,(base+lintel)/2,gz,.064,lintel-base,.032);
  put('rampart',marble,gx,lintel,gz,.068,.003,.034);
  put('rampart',rose,gx,lintel+.004,gz,.069,.005,.037);
  put('rampart',shade,gx,.057,gz+.016,.035,.099,.002);
  put('rampart',russet,gx,.028,gz+.017,.029,.04,.001);
  put('rampart',rose,gx,.029,gz+.018,.001,.041,.001);
  put('rampart',shade,gx,.106,gz+.016,.024,.024,.002,0,Math.PI/4);
  for(const side of [-1,1]) {
    put('rampart',0xffdfb1,gx+side*.019,.058,gz+.017,.002,.099,.002);
    put('rampart',0xffdfb1,gx+side*.0095,.116,gz+.017,.027,.002,.002,0,-side*.7854);
    put('streetlight',0xffba5c,gx+side*.024,.102,gz+.018,.003,.005,.002);
  }
}

export function mervEarthworks(put, height, random) {
  // Broken mudbrick enclosures surrounding the corrugated Great Kyz Kala.
  for (const [cx, cz, w, d] of [[-0.24,-0.13,0.09,0.15], [0.245,-0.095,0.102,0.117], [0.036,-0.339,0.237,0.061]]) {
    for (const side of [-1, 1]) for (let j = -6; j <= 6; j++) {
      const x = cx + j*w/6, z = cz + side*d;
      const h = 0.022 + random()*0.028;
      put('ruin', 0xbb7947, x, height(x,z), z, w*0.178, h, 0.016);
      const u = cx+side*w, v = cz+j*d/6;
      put('ruin', 0xd89e64, u, height(u,v), v, 0.019, h*1.2, d*0.176);
      if (j%3 === 0) put('turret', 0xba7843, u, height(u,v), v, 0.014, h*1.68, 0.014);
    }
    const y = height(cx, cz);
    put('ruin', 0xcf8b4b, cx, y+0.015, cz, 0.075, 0.067, 0.064);
    for (let i = -3; i <= 3; i++) {
      put('turret', 0xd29254, cx+i*0.011, y+0.017, cz+0.029, 0.006, 0.061, 0.006);
    }
  }
}

function forum(put, height) {
  for (const [x, z, n] of [[-0.32, -0.3, 6], [0.12, -0.39, 4], [-0.23, -0.44, 3]]) {
    const y = height(x, z) + 0.016;
    put('rampart', 0xcab892, x, y - 0.023, z, n * 0.033 + 0.03, 0.046, 0.063);
    for (let i = 0; i < n; i++) {
      const u = x + (i - n / 2 + 0.5) * 0.033;
      put('turret', 0xe3d9c3, u, y + 0.047, z, 0.009, 0.094, 0.009);
      put('rampart', 0xf6ead6, u, y + 0.095, z, 0.024, 0.007, 0.024);
    }
    put('rampart', 0xd8c3a0, x, y + 0.104, z, n * 0.033, 0.011, 0.024);
  }
}

function flotilla(put, height, seaLevel) {
  for (const [x, z] of [[-0.212, -0.061], [0.176, -0.128], [-0.277, 0.161], [0.314, -0.144], [0.12, -0.33]]) {
    if (height(x, z) > seaLevel - 0.006) continue;
    put('hull', 0x78462f, x, seaLevel, z, 0.026, 0.006, 0.009);
    put('girder', 0x483327, x, seaLevel + 0.022, z, 0.001, 0.05, 0.001);
    put('sail', 0xf5e7cf, x - 0.007, seaLevel + 0.025, z, 0.017, 0.036, 0.003, 0, -0.24);
  }
}

function ramparts(put, height) {
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.034, z = -0.26 - 0.14 * Math.abs(x), y = height(x, z);
    put('rampart', 0xab4a32, x, y + 0.021, z, 0.035, 0.06, 0.018);
    for (const d of [-0.01, 0.01]) put('rampart', 0xb45539, x + d, y + 0.055, z, 0.008, 0.01, 0.015);
    if (i % 4) continue;
    put('rampart', 0xb85538, x, y + 0.041, z, 0.044, 0.104, 0.038);
    put('roof', 0x286959, x, y + 0.115, z, 0.038, 0.053, 0.038, Math.PI / 4);
    put('girder', 0xf3d169, x, y + 0.147, z, 0.003, 0.02, 0.003);
  }
}

function grove(put, height, level, blossoms) {
  for (let i = 0; i < 17; i++) for (const side of [-1, 1]) {
    const x = side * (0.196 + 0.02 * Math.sin(i * 0.51)), z = i * 0.029 - 0.27;
    const y = height(x, z);
    if (y < level) continue;
    put('trunk', 0x76532f, x, y + 0.013, z, 0.004, 0.035, 0.004);
    const tint = blossoms ? (i % 2 ? 0xeaa4ad : 0xffd9d1) : (i % 2 ? 0x416446 : 0x224832);
    put('crown', tint, x, y + 0.041, z, blossoms ? 0.027 : 0.011, blossoms ? 0.021 : 0.039, blossoms ? 0.024 : 0.011);
  }
}

function oasis(put, height, level) {
  for (let i = 0; i < 19; i++) {
    const x = 0.47 * Math.sin(i * 7.6), z = -0.433 - 0.047 * Math.sin(x * 4) - (i % 3) * 0.021;
    const y = height(x, z);
    if (y < level) continue;
    put('trunk', 0x845c3e, x, y + 0.022, z, 0.004, 0.046, 0.004);
    for (let j = 0; j < 4; j++) put('crown', j % 2 ? 0x76833a : 0x5e7536, x, y + 0.045, z, 0.026, 0.006, 0.007, j * 0.79, 0.21);
  }
}

function redwoodCoast(put, height, seaLevel) {
  flotilla(put, height, seaLevel);
  for (let i = 0; i < 68; i++) {
    const x = -0.23 - 0.34 * Math.abs(Math.sin(i * 6.87));
    const z = 0.34 * Math.cos(i * 7.9) - 0.158;
    const y = height(x, z);
    if (y < seaLevel || Math.abs(z) < 0.034) continue;
    const h = 0.055 + 0.049 * Math.sin(i * 2.4) ** 2;
    put('trunk', 0x744331, x, y + h * 0.24, z, 0.005, h * 0.64, 0.005);
    for (let j = 0; j < 3; j++) {
      const r = h * (0.19 - 0.033 * j);
      put('pine', j === 2 ? 0x356a53 : 0x254c38, x, y + h * (0.45 + j * 0.2), z, r, h * 0.49, r);
    }
  }
}

const sakura = (put, height, level) => grove(put, height, level, true);
export const backdrops = {
  eiffel_tower: riverCrossings, sydney_opera: harbourBridge, taj_mahal: agraRamparts,
  colosseum: forum, parthenon: forum, leptis_magna: forum, knossos: forum,
  st_basils: ramparts, giza_pyramids: oasis, karnak_temple: oasis, abu_simbel: oasis,
  japanese_pagoda: sakura, mount_fuji: sakura, korean_palace: sakura,
  vatican_gardens: grove, florence_duomo: grove, alhambra: grove, chateau_chambord: grove,
  golden_gate: redwoodCoast, christ_redeemer: flotilla, statue_liberty: flotilla,
  marina_bay_sands: flotilla, tower_bridge: flotilla, santorini_domes: flotilla,
  venice_campanile: flotilla, belem_tower: flotilla, nyhavn: flotilla,
  dubrovnik: flotilla, lake_bled: flotilla, milford_sound: flotilla,
  wat_arun: flotilla, trakai_castle: flotilla, mont_saint_michel: flotilla
};

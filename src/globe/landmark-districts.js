import { avenuePaving, buildAvenues, inParisQuarter } from './landmark-paris-avenues.js';
import { parisBoulevards, parisParcel, parisGrounds, etoileCenter, avenue, crossStreet } from './landmark-paris-quarters.js';
import { operaDistrict } from './landmark-harbour-boulevard.js';
import { pedestrian } from './landmark-pedestrians.js';
// Group houses into short street frontages. Separate foundations let the
// lots step along a riverbank or hillside without tilting the architecture.
const profiles = {
  pristina: { walls: [0xad9584, 0xc5beae, 0xe4d7c4, 0xb27850], rise: 0.082, gap: 0.36, flat: true },
  tuff: { walls: [0xc58778, 0xdca993, 0xc4958b, 0xf1c7ab], rise: 0.042, gap: 0.14, flat: true },
  danube: { walls: [0xf4d7a2, 0xf9edcf, 0xcba493, 0xd2d7bc], roofs: [0x93412e, 0xa25138, 0xb36342, 0x71584c], rise: 0.023, gap: 0.12 },
  baixa: { walls: [0xf3ce92, 0xeac5aa, 0x89b5a8, 0xf7e6cc], roofs: [0x9a513b, 0xb4734a, 0x687976], rise: 0.026, gap: 0.14 },
  punjab: { walls: [0xbe7253, 0xb58065, 0xffe4b5, 0xe6b781], rise: 0.024, gap: 0.31, flat: true },
  persia: { walls: [0xd8b07c, 0xe5c69d, 0xe2c59e, 0xcea777] },
  medina: { walls: [0xc89164, 0xf2d1a0, 0xd7a274, 0xe1bda2], rise: 0.031, gap: 0.36, flat: true },
  blue: { walls: [0x7099bd, 0x467db9, 0xaccfdd, 0xf3f1dd], rise: 0.035, gap: 0.32, flat: true },
  stone: { walls: [0xf2e1ba, 0xdac198, 0xdfcdaa], rise: 0.041, gap: 0.33, flat: true },
  coral: { walls: [0xf6e8cb, 0xe4d4b8, 0xeee5d7], rise: 0.027, gap: 0.48, flat: true },
  yemeni: { walls: [0xc99f72, 0xd5aa79, 0xa87552, 0xb88d68], rise: 0.105, gap: 0.23, flat: true },
  mansard: { walls: [0xdbc6a9, 0xf2e9d7, 0xc7b9a7, 0xe6d7c0], roofs: [0x384760, 0x68788a, 0x8b9aab, 0x687f79, 0x59535c, 0x9e7058], rise: 0.03, gap: 0.16 },
  skyline: { walls: [0x668398, 0xaac4cd, 0x849ea9, 0xe1d4b9], rise: 0.14, gap: 0.29 },
  nordic: { walls: [0xa54937, 0xe9c588, 0xd6e1db, 0x718d94], roofs: [0x444a53, 0x703d35], rise: 0.04, gap: 0.32 },
  alpine: { walls: [0x97634b, 0xe2bf94, 0xeee5d8], roofs: [0x65473e, 0x51433c], rise: 0.025, gap: 0.63 },
  veranda: { walls: [0xe6c49b, 0xffddaa, 0xbacac8, 0xcd956f], roofs: [0x875244, 0xb16b43, 0x506969], rise: 0.024, gap: 0.46 },
  courtyard: { walls: [0xe9ddca, 0xd7bd98, 0xc39c80], roofs: [0x4c565f, 0x4b5354], rise: 0.022, gap: 0.29 },
  tile: { walls: [0xf2d7ad, 0xe1ab8c, 0xebdcc1, 0xd9ad73], roofs: [0x81503f, 0xb35d3d, 0xa95839], rise: 0.046, gap: 0.22 }
};

export function districtStyle(country, landmark, id, biome) {
  if (id==='varanasi_ghats') return 'punjab';
  if (id==='dili_statue'||id==='victoria_clock') return 'veranda';
  if (id==='segou_town'||id==='doha_museum'||id==='erbil_tell') return 'medina';
  if (id==='narikala') return 'tile';
  if (id === 'modern_skyline') {
    return { IL: 'stone', EG: 'stone', QA: 'medina', LI: 'alpine', XK: 'pristina', ER: 'medina' }[country.iso2] || 'skyline';
  }
  if (/Yerevan Cascade/i.test(landmark.name)) return 'tuff';
  if (/Bratislava Castle/i.test(landmark.name)) return 'danube';
  if (/Maputo Central Railway/i.test(landmark.name)) return 'baixa';
  if (id === 'mosque_minaret' && country.iso2 === 'IR') return 'persia';
  if (id === 'mosque_minaret' && country.iso2 === 'PK') return 'punjab';
  if (id === 'mosque_minaret' && /^(KZ|UZ|SY|TN|OM|PS)$/.test(country.iso2)) return 'medina';
  if (id === 'colonial_plaza' && country.iso2 === 'CU' && /Havana/i.test(landmark.name)) return 'havana';
  if (/Chefchaouen/.test(landmark.name)) return 'blue';
  if (/Shibam|Sana.a|Zabid/i.test(landmark.name)) return 'yemeni';
  if (/Jerusalem|Hebron/i.test(landmark.name)) return 'stone';
  if (/\bport\b|pearling|shangani|lamu|zanzibar|jeddah/i.test(landmark.name) && id === 'adobe_citadel') return 'coral';
  if (/skyline|sydney|golden_gate|christ_redeemer|burj|petronas|marina_bay|taipei_101|statue_liberty|bayterek|kuwait_towers/.test(id)) return 'skyline';
  if (id === 'adobe_citadel' || biome === 'desert') return 'medina';
  if (/^(HR|MT|CY)$/.test(country.iso2)) return 'tile';
  if (/^(FR|BE|DE|AT|CZ|HU|PL|GB|IE|RU|UA|BY)$/.test(country.iso2)) return 'mansard';
  if (/^(SE|IS|DK|FI|NO|NL|EE|LV|LT)$/.test(country.iso2)) return 'nordic';
  if (/^(JP|KH|TH|BT|KR|VN|CN|MM)$/.test(country.iso2)) return 'courtyard';
  if (/boreal|alpine|arctic/.test(biome)) return 'alpine';
  if (/island|tropical|savanna/.test(biome)) return 'veranda';
  return 'tile';
}

export function addDistrict(style, options) {
  const { put, phase, height, sea, seaLevel, id, density } = options;
  if (id === 'odesa_opera') return operaDistrict(options);
  if (id === 'eiffel_tower') return parisBlocks(options);
  if (style === 'havana') return havanaBlocks(options);
  if (style === 'persia') return isfahanBlocks(options);
  const { walls, roofs, gap, rise, flat } = profiles[style];
  const spires = style === 'yemeni', modern = style === 'skyline';
  const danube = style === 'danube', tuff = style === 'tuff', baixa = style === 'baixa';
  if (baixa) stationSquare(options);
  if (tuff) manuscriptLibrary(options);
  if (danube) oldTown(options);
  const extent = density < 0.7 ? 0.65 : density < 1 ? 0.8 : 0.94;
  const compact = options.precinct && !tuff && !baixa && !danube && !spires && !modern;
  const spacing = spires ? 0.104 : modern ? 0.164 : compact ? 0.116 : 0.141;
  const curve = modern || tuff || baixa ? 0 : compact ? .007 : flat ? 0.039 : 0.022;
  const n = Math.ceil(extent / spacing);
  const inner = options.reserved || (tuff || baixa || danube ? .228 : compact ? .198 : .315);
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const lot = plotNoise(i+phase,j);
    if (lot < gap*(compact && Math.hypot(i,j)*spacing < .48 ? .19 : .6)) continue;
    const x = i*spacing + curve*Math.sin(j*0.89+phase);
    const z = j*spacing + curve*Math.cos(i*0.72-phase);
    const r = Math.hypot(x,z);
    if (r < inner || r > extent) continue;
    if (id === 'golden_gate' && x < 0) continue;
    if (id === 'sydney_opera' && (r < 0.6 || (z < -0.26 && x < 0.05))) continue;
    if (id === 'colosseum' && z < -0.24 && z > -0.49 && Math.abs(x) < 0.44) continue;
    if (tuff && Math.abs(x)<0.19 && z<0.4 && z>-0.49) continue;
    if (baixa && Math.abs(x)<0.14 && z<0.33 && z>-0.54) continue;
    if (danube && ((x< -0.19 && x> -0.37 && z< -0.25 && z> -0.67) ||
        (x > 0.16 && x < 0.37 && z < 0.02 && z > -0.19))) continue;
    // Alternate the direction of the long facade, keeping a clear avenue
    // between separate blocks. Plot choices persist across quality tiers.
    const turn = lot < 0.46;
    const count = modern || (baixa && lot>.53) ? 2 : lot < 0.71 ? 3 : 4;
    const width = (spacing - (spires ? 0.014 : 0.023))/count;
    const facing = turn ? Math.PI/2 : 0;
    // Opposite street fronts share courtyards. Short wings leave side
    // passages into some of the courts. Front lots stay below the view.
    const back = compact && r<.62 && lot>.26 ? (lot>.52 ? count : 1) : 0;
    for (let slot=0; slot<count+back; slot++) {
      const k = slot % count;
      const offset = compact ? (lot>.64 ? 1 : -1)*(slot<count ? .022 : -.022) : lot>.64 ? .026 : -.022;
      const seed = plotNoise(i*9+slot, j+phase);
      const u = (k-(count-1)*0.5)*width;
      const v = offset + (seed-0.5)*0.005;
      const a = x + (turn ? v : u), b = z + (turn ? -u : v);
      const d = spacing*(compact ? .255+seed*.068 : .26+seed*.115);
      const w = width*(modern ? 0.85 : 0.985);
      const [bottom, grade] = foundation(height,a,b,turn ? d+0.014 : width,turn ? width : d+0.014);
      if (grade-bottom > 0.03 || (sea && bottom < seaLevel)) continue;
      const detailed = density > 0.7 && r < 0.69;
      const wall = walls[Math.floor(seed*walls.length)];
      const floors = Math.floor((0.4*lot + 0.6*seed)*rise/0.011);
      const h = (spires ? 0.042 : modern ? 0.049 : 0.022) + floors*0.011;
      const close = compact && z > 0 && Math.abs(x) < .15 && r < .35;
      const top = grade + (close ? .016 : h * Math.min(1, r*(compact ? 3.1 : 2.2))) + .002;
      // One shared stone sidewalk edge per building with a solid retaining
      // wall beneath. On a slope the uphill face disappears into the grade.
      const base = bottom - 0.006;
      put('terrace', tuff ? 0x977465 : flat ? 0xb99872 : 0x998d76,
        a,(base+grade)/2,b,width,grade-base+0.003,d+0.014,facing);
      const sunshades=baixa && (seed>.48 || lot>.69);
      const roofTop=sunshades ? top+(lot>.56?.026+seed*.041:.006) : top;
      put(flat && !tuff ? 'house' : 'block',wall,a,(bottom+roofTop)/2,b,w,roofTop-bottom,d,facing);
      // Front doors face the inner streets. Leave the opposite faces clear
      // for courtyards and preserve the house/retaining wall footprint.
      const yaw = facing + ((turn ? a : b) > 0 ? Math.PI : 0);
      const near = detailRange(density, r, seed);
      if (near) streetFacade(put, style, a, b, yaw, w, d, grade, top, seed, near);
      if (sunshades) {
        // Deep concrete sunshades, stepped parapets and ribbon balconies on
        // the modernist offices interspersed with Baixa's tiled terraces.
        const roof=roofTop;
        put('terrace',0xfff2d7,a,roof,b,w+.001,.003,d+.003,facing);
        put('terrace',0xa19680,a,roof+.002,b,w*.86,.002,d*.81,facing);
        if (seed>.61)put('house',0xe3be8f,a,roof+.007,b,w*.56,.011,d*.4,facing);
        if(detailed) {
          for(let y=grade+.012;y<roof;y+=.012)
            put('terrace',0xefe3c9,a,y,b,w+.0006,.0016,d+.007,facing);
          if(w>.039)for(let j=-2;j<=2;j++){
            const off=j*w*.182;
            put('terrace',0xeee6cd,a+off*Math.cos(facing),(grade+roof)/2,b-off*Math.sin(facing),.0017,roof-grade,d+.004,facing);
          }
        }
      } else if (flat) {
        const rim = spires || style === 'blue' ? 0xffefdb : tuff ? 0xe9b49d : 0xeacfaa;
        put('terrace',rim,a,top,b,w+0.001,spires ? 0.007 : 0.003,d+0.002,facing);
        put('terrace',tuff ? 0x84645e : wall,a,top+(spires ? 0.004 : 0.002),b,w*0.83,0.002,d*0.83,facing);
        if (style === 'pristina') {
          for (let y=grade+0.013;y<top-0.004;y+=0.012) {
            put('terrace',0xeee9df,a,y,b,w+0.002,0.0025,d+0.006,facing);
          }
        } else if (detailed && !spires && seed > 0.58) {
          put('terrace',wall,a,top+0.008,b,w*0.55,0.013,d*0.43,facing);
        }
        if (style === 'stone' && seed < 0.28) put('crown',0xf4e7cd,a,top,b,w*0.46,0.014,d*0.46,facing);
      } else if (modern) {
        put('terrace',0x546b7b,a,top,b,w+0.001,0.002,d+0.001,facing);
        if (seed > 0.29) {
          const step = 0.012 + lot*0.02;
          put('block',0x92aebc,a,top+step/2,b,w*0.69,step,d*0.8,facing);
          if (seed>0.82) put('terrace',0xdadfdf,a,top+step+0.013,b,0.002,0.029,0.002);
        }
      } else {
        const mansard = style === 'mansard', east = style === 'courtyard';
        const eave = east || style === 'veranda' ? 0.86 : 0.738;
        const roof = roofs[Math.floor(plotNoise(j+k,i+phase)*roofs.length)];
        const rise = (style === 'alpine' || danube || style === 'nordic' ? 0.019 : east ? 0.009 : 0.012) * (0.86 + seed*0.29);
        if (detailed || mansard || baixa) put('terrace',0xf5e4cb,a,top,b,w+0.001,0.003,d+0.003,facing);
        // A square pyramid over a rectangular footprint leaves the eaves
        // askew. Two pitches instead meet at a ridge parallel to the street.
        if (style === 'alpine') {
          put('terrace',0x593323,a,top-0.009,b,w+0.002,0.005,d+0.009,facing);
        }
        if (danube || baixa || style === 'alpine' || style === 'nordic' || (detailed && !mansard && (east || seed > 0.39))) {
          const run = d/2+(style === 'alpine' ? 0.008 : 0.003);
          for (const side of [-1,1]) {
            const dz = side*run/2;
            put('tiles',roof,a+(turn ? dz : 0),top+rise/2,b+(turn ? 0 : dz),
              Math.hypot(run,rise),0.003,w+(style === 'alpine' ? 0.009 : 0.001),facing+Math.PI/2,side*Math.atan2(rise,run));
          }
          put('terrace',roof,a,top+rise*0.36,b,w*0.97,rise*0.72,d*0.37,facing);
        } else {
          const edge = Math.max(w,d)*eave;
          put(mansard ? 'mansard' : 'roof',roof,a,top+rise*0.45,b,edge,rise,edge,facing+Math.PI/4);
        }
        if (detailed && east) {
          put('terrace',0x353e49,a,top+rise,b,w*1.03,0.003,0.005,facing);
          if (near === 2) for (const s of [-1,1]) {
            put('terrace',0x353e49,a+(turn ? 0 : s*w*0.45),top+rise+0.001,b-(turn ? s*w*0.45 : 0),w*0.17,0.002,0.004,facing,s*0.46);
          }
        } else if (detailed && !baixa && style !== 'veranda' && seed>0.53) {
          put('terrace',0x947066,a+(turn ? 0 : w*0.28),top+rise,b-(turn ? w*0.28 : 0),0.005,0.018,0.005);
        }
      }
    }
    // Use the other half of the plot as a shaded courtyard or small grove.
    if (back === count) continue;
    const offset = lot > .64 ? .026 : -.022;
    const tx = x - (turn ? offset*1.7 : 0), tz = z - (turn ? 0 : offset*1.7);
    const ground = height(tx,tz);
    if (ground > (sea ? seaLevel+0.006 : -0.001) && !spires && lot>0.34) {
      streetTree(put,tx,ground,tz,lot,baixa);
    }
  }
}

function streetTree(put,x,y,z,seed,baixa) {
  const h = 0.019 + seed*0.014;
  put('trunk',0x5e4631,x,y+h*0.35,z,0.003,h,0.003);
  if (baixa && seed>0.59) {
    for (const i of [-1,0,1]) {
      put('trunk',0x654532,x+i*h*0.13,y+h*0.68,z,0.0028,h*0.55,0.0028,0,-0.53*i);
      put('crown',i===0 ? 0x9f86bb : 0x8661a4,x+i*h*0.29,y+h*(i ? 0.88 : 1.09),z+i*h*0.12,h*0.44,h*0.32,h*0.43);
    }
    return;
  }
  put('crown',seed>0.43 ? 0x537741 : 0x31644c,
    x,y+h,z,h*0.61,h*0.48,h*0.57);
}

// The station backs onto a covered platform and paired tracks. Short
// sections of ballast follow the local grade under the rails.
function stationSquare({ put, height, density }) {
  for (const s of [-1,1]) {
    for (let j=0; j<6; j++) {
      const z = 0.111 - j*0.046, x = s*0.157;
      streetTree(put,x,height(x,z),z,plotNoise(j,s),true);
    }
    for (let j=0; j<12; j++) {
      const x = s*0.041, z = -0.081-j*0.034;
      const [bottom,grade] = foundation(height,x,z,0.033,0.034);
      put('terrace',0x736862,x,(bottom+grade)/2,z,0.033,grade-bottom+0.001,0.034);
      for (const side of [-1,1]) {
        put('terrace',0x3b3936,x+side*0.007,grade+0.001,z,0.002,0.002,0.034);
      }
      if (density > 0.7) {
        for (const dz of [-0.012,0,0.012]) put('terrace',0x514238,x,grade+0.0006,z+dz,0.022,0.001,0.003);
      }
    }
    // Green and ivory coaches on the outer platforms, with the engine
    // beyond the end of the covered section.
    for(let car=0;car<5;car++) {
      const x=s*.041,z=-.207-.057*car+(s>0?.021:0);
      const y=height(x,z);
      put('terrace',0x233138,x,y+.005,z,.019,.008,.052);
      put('terrace',car===4?0xad3d2e:0x246250,x,y+.012,z,.021,.014,.054);
      put('terrace',0xf8ebca,x,y+.014,z,.022,.006,.054);
      put('terrace',0x586261,x,y+.02,z,.022,.003,.055);
      for(let i=-3;i<=3;i++)
        put('terrace',0x263948,x,y+.014,z+.007*i,.0225,.004,.005);
    }
    for (let j=0; j<5; j++) {
      const x = s*0.018, z = -0.078-j*0.036;
      const ground = height(x,z)-0.003;
      put('trunk',0x336659,x,(ground+0.061)/2,z,0.003,0.061-ground,0.003);
    }
    put('terrace',0x597c73,s*0.015,0.063,-0.149,0.031,0.005,0.18);
    // Jacarandas shade the paved entry and a pair of lawn beds.
    const y = height(s*0.081,0.105);
    put('terrace',0xabb47b,s*0.085,y,0.1,0.092,0.004,0.036);
    for (let k=0; k<3; k++) {
      const x = s*(0.054+0.033*k);
      streetTree(put,x,height(x,0.099),0.099,k%2 ? 0.22 : 0.85,true);
    }
  }
  const y=height(0,.068);
  put('terrace',0xc2b7a2,0,y,.066,.104,.003,.081);
  const paving=(x,z)=>Math.max(height(x,z),y+.0015);
  for(let i=0;i<44*density;i++){
    const x=.039*Math.sin(i*13.62),z=.068+.019*Math.cos(18.3*i);
    pedestrian(put,paving,x,z,i);
    if(i%5===0)put('terrace',0x67472d,x+.0018,paving(x,z)+.0015,z,.0018,.003,.0025);
  }
  for(const s of [-1,1])for(let i=-1;i<=1;i++){
    const x=s*.046,z=.066+i*.019;
    put('trunk',0x475953,x,paving(x,z)+.009,z,.001,.018,.001);
    put('streetlight',0xffdf99,x,paving(x,z)+.019,z,.002,.003,.002);
  }
}

function manuscriptLibrary({ put, height }) {
  // The archive overlooks the city from a high terrace east of the axis.
  const x=0.085, z=-0.221;
  const [base,grade] = foundation(height,x,z,0.095,0.053);
  put('terrace',0xb69c85,x,(base+grade)/2,z,0.095,grade-base+0.004,0.053);
  put('house',0xb8a38d,x,(grade+base+0.032)/2,z,0.084,grade-base+0.032,0.039);
  put('terrace',0xe5d6bf,x,grade+0.032,z,0.088,0.004,0.043);
  put('terrace',0xa78c76,x,grade+0.021,z+0.022,0.029,0.042,0.008);
  put('terrace',0x4d4140,x,grade+0.017,z+0.027,0.013,0.031,0.003);
  for (const side of [-1,1]) for (let i=0;i<3;i++) {
    put('terrace',0xe0cbb0,x+side*(0.019+i*0.009),grade+0.015,z+0.021,0.003,0.03,0.004);
  }
}

function oldTown({ put, height }) {
  const x=0.265, z=-0.091;
  const [base,grade] = foundation(height,x,z,0.078,0.109);
  put('terrace',0xb6a48e,x,(base+grade)/2,z,0.078,grade-base+0.004,0.109);
  put('house',0xe2cbab,x,(grade+base+0.042)/2,z,0.043,grade-base+0.042,0.09);
  for (const s of [-1,1]) {
    put('terrace',0x586563,x+s*0.012,grade+0.055,z,0.038,0.004,0.094,0,-s*0.83);
  }
  put('house',0xf5ddba,x,(grade+base+0.076)/2,z+0.04,0.027,grade-base+0.076,0.026);
  put('terrace',0xe6c792,x,grade+0.076,z+0.04,0.031,0.004,0.03);
  put('pine',0x3c776c,x,grade+0.104,z+0.04,0.017,0.056,0.017);
  put('crown',0xdfb85e,x,grade+0.132,z+0.04,0.003,0.004,0.003);
}

// Shared by the water cut, quays, bridge decks, embankments and river boats.
export const seine = x => -0.329 + 0.081 * Math.sin(4.8*x) - 0.039 * Math.cos(6.2*x);

export const parisStreets = `
  vec2 pitch = vec2(${avenue},${crossStreet});
  vec2 street = abs(mod(p+.5*pitch,pitch)-.5*pitch);
  float bank = abs(p.y+.329-.081*sin(4.8*p.x)+.039*cos(6.2*p.x));
  float quay = abs(bank-.113);
  float major = 1.-step(.46,abs(p.x));
  float lateral = min(street.y-.010,quay-.008);
  float road = min(street.x-.010-.004*major,lateral);
  ${parisBoulevards(avenue, crossStreet)}
  float radial = abs(abs(p.x) + .96*(p.y+.45));
  if(p.y < -.44) road = min(road,radial-.015);
  ${avenuePaving}
  float edgeAA = max(.0005,fwidth(road));
  float city = smoothstep(.192,.222,r)*smoothstep(.087,.103,bank)
             * (1.-smoothstep(1.47,1.87,r+.07*sin(9.*p.x+6.*p.y)));
  vec3 paving = mix(vec3(.26,.255,.24),vec3(.60,.55,.46),
                    smoothstep(-edgeAA,edgeAA,road));
  float lawn = 1.-smoothstep(.187,.202,abs(p.x));
  lawn *= 1.-smoothstep(.310,.335,abs(p.y));
  vec3 groundColour = mix(vec3(.45,.42,.36),diffuseColor.rgb,lawn);
  vec3 boulevard = mix(paving,groundColour,smoothstep(.006,.009,road));
  diffuseColor.rgb = mix(diffuseColor.rgb,boulevard,city);
  // Champ de Mars, a long lawn crossed by gravel walks and a pair of allées.
  float x = abs(p.x);
  float garden = max(x-.182,max(p.y-.637,-p.y-.24));
  float extent = (1.-smoothstep(-.002,.002,garden))*smoothstep(.092,.122,bank);
  float parterre = min(abs(x-.07),abs(x-.141));
  float crossWalk = abs(mod(p.y-.105,.122)-.061);
  float walk = min(parterre,min(crossWalk,abs(x-.64*abs(p.y-.344))));
  float path = 1.-smoothstep(.003,.006+fwidth(walk),walk);
  vec3 grass = vec3(.117,.236,.064) * (.96+.04*cos(190.*p.y));
  vec3 park = mix(grass,vec3(.78,.685,.505),path);
  float court = max(x-.119,abs(p.y)-.113);
  park = mix(vec3(.564,.496,.396),park,smoothstep(-.001,.004,court));
  diffuseColor.rgb = mix(diffuseColor.rgb,park,extent);
  ${parisGrounds}
  // The individual lamps become subpixel on the climb. Keep their
  // light on the actual avenues between the roofs, clear of the lawn.
  float aerial = parisNight*smoothstep(.23,1.32,cameraPosition.y);
  float boulevardLight = 1.-smoothstep(-.003,.006+edgeAA,road);
  totalEmissiveRadiance += vec3(.263,.115,.014)*aerial*city*(
    boulevardLight*(1.-extent)+.22*path*extent);
  diffuseColor.rgb *= mix(vec3(1.),vec3(.77,.46,.52),extent*aerial);
`;

// Keep plots, roof colours and heights independent of the terrain's random
// stream (mesh resolution and vegetation counts change between tiers).
function plotNoise(i, j) {
  const n = Math.sin(i * 47.13 + j * 73.71 + 17.23) * 21534.61;
  return n - Math.floor(n);
}

function foundation(height, x, z, w, d) {
  const a = w / 2, b = d / 2;
  const samples = [height(x, z), height(x-a, z-b), height(x-a, z+b), height(x+a, z-b), height(x+a, z+b)];
  return [Math.min(...samples) - 0.005, Math.max(...samples)];
}

function parisBlocks({ put, height, density }) {
  const zinc = [0x29374c, 0x667991, 0x95aeb8, 0x3d596b, 0x354352, 0x9faeb5, 0x5e817d, 0x785f59, 0x43536b, 0x695c64];
  const limestone = profiles.mansard.walls;
  const extent = density < 0.7 ? 4 : 5;
  function frontage(x, z, length, depth, yaw, seed, side=1) {
    const count = Math.max(1, Math.round(length / (0.043 + seed*0.023)));
    const span = length / count;
    const dx = Math.cos(yaw), dz = -Math.sin(yaw);
    for (let k = 0; k < count; k++) {
      const lot = plotNoise(k, seed);
      const t = (k+0.5)*span - length/2;
      const u = x+dx*t, v = z+dz*t;
      // Group glazed bow windows along the right bank and brick ateliers
      // around the exhibition grounds, with limestone between the rows.
      const bay = v<-.46 && seed>.31 && k%2===0;
      const atelier = !bay && (u<-.43 || v>.34) && seed<.56 && lot>.24;
      const wall = atelier ? (lot>.69 ? 0xb97558 : 0xcd9273) :
        bay ? 0xead4af : limestone[Math.floor(lot * limestone.length)];
      const [base, grade] = foundation(height, u, v,
        Math.abs(dx)*span+Math.abs(dz)*depth, Math.abs(dz)*span+Math.abs(dx)*depth);
      const top = grade + 0.023 + 0.0065 * Math.round(3.9*seed + 2.4*lot)
        + (bay ? .008 : atelier ? -.006 : 0);
      const near = detailRange(density, Math.hypot(u,v), lot);
      const front = yaw + (side < 0 ? Math.PI : 0);
      if (near) streetFacade(put,'paris',u,v,front,span,depth,grade,top,lot,near);
      put('block', wall, u, (base+top)/2, v, span, top-base, depth, yaw);
      put('terrace', 0xf6ecd7, u, top, v, span, 0.003, depth+0.003, yaw);
      if (density > 0.7 && lot < 0.78) {
        put('terrace', 0xb7a792, u, top-0.0115, v, span, 0.0016, depth+0.003, yaw);
      }

      // Some lots have a recessed attic or a corner pavilion. On the other
      // roofs only the two zinc pitches lean, keeping every facade vertical.
      const roof = zinc[Math.floor(plotNoise(seed,k)*zinc.length)];
      const pitch = plotNoise(k+9,seed);
      if (bay || atelier) {
        const face=depth/2, place=onLot(put,u,v,front);
        if (bay) {
          const r=Math.min(.011,span*.24);
          const h=top-grade;
          place(wall,0,grade+h*.5,face-.002,r,h,r,0,0,'turret');
          for(let floor=1;floor<=3;floor++){
            const level=grade+h*floor/4;
            place(0x465760,0,level,face-.002,r+.0005,.006,r+.0005,0,0,'turret');
            place(0xffebca,0,level-.004,face-.002,r+.0015,.002,r+.0015,0,0,'turret');
          }
          place(0x355465,0,top+.002,face-.002,r+.001,r*1.42,r+.001,0,0,'bazaarDome');
          place(0xb88a40,0,top+.002+r*1.55,face-.002,.001,.006,.001);
        } else {
          place(0x487083,0,top-.009,face+.001,span*.82,.014,.002);
          for(let n=-2;n<=2;n++)place(0x334454,span*.2*n,top-.009,face+.002,.0015,.015,.001);
          place(0xf1d5b0,0,top-.017,face+.002,span,.002,.004);
          place(0x455863,0,top+.004,0,span,.007,depth);
          place(0x8db6c1,0,top+.009,0,span*.88,.003,depth*.9);
          for(let n=-1;n<=1;n++)place(0x294657,span*.31*n,top+.011,0,.002,.002,depth*.9);
          continue;
        }
      }
      if (pitch>.82 && span>.036) {
        // Two pitches and a ridge cap over an older tiled house.
        const half=depth/2, rise=.009+pitch*.006;
        for(const s of [-1,1]){
          put('terrace',lot<.38?0x9e5940:roof,u-dz*s*half/2,top+.001+rise*.5,v+dx*s*half/2,
            Math.hypot(half,rise)+.002,.002,span,yaw-Math.PI/2,-s*Math.atan2(rise,half));
        }
        put('terrace',0xc2b39c,u,top+rise+.001,v,span,.0025,.003,yaw);
        put('terrace',roof,u,top+rise*.28,v,span-.001,rise*.56,half,yaw);
      } else if (lot > 0.79 && k === 0) {
        const radius = Math.min(span,depth)*0.68;
        put('mansard', roof, u, top+0.010, v, radius, 0.021, radius, yaw+Math.PI/4);
        put('turret', 0x606e71, u, top+0.022, v, 0.004, 0.009, 0.004);
      } else if (lot < 0.14) {
        put('house', wall, u, top+0.006, v, span*0.87, 0.011, depth*0.74, yaw);
        put('terrace', roof, u, top+0.012, v, span*0.91, 0.003, depth*0.8, yaw);
      } else {
        put('terrace', roof, u, top+0.006, v, span, 0.011, depth-0.009, yaw);
        for (const side of [-1,1]) {
          const offset = side*(depth/2-0.0025);
          put('terrace', roof, u-dz*offset, top+0.006, v+dx*offset,
            0.003, 0.012, span, yaw+Math.PI/2, -side*0.49);
        }
        if (near) {
          const place = onLot(put,u,v,front);
          // Zinc cheeks frame the attic lights. Recess the back edges
          // into the inclined roof plane and stagger neighbouring stacks.
          const count = near===2 && span>0.05 ? 3 : 2;
          for(let i=0; i<count; i++) {
            const offset = (i+0.5-count/2)*span/count;
            place(0xc4cbd0,offset,top+0.005,depth/2-0.003,0.007,0.009,0.007);
            place(0x314253,offset,top+0.005,depth/2+0.0006,0.004,0.005,0.001);
            if(near===2) place(roof,offset,top+0.010,depth/2-0.002,0.0085,0.0015,0.007);
          }
          if (lot<.62) {
            place(0xa7d1de,0,top+.0125,0,span*.53,.0024,depth*.29);
            for(const s of [-1,0,1]) place(0x3c5861,s*span*.15,top+.0138,0,.001,.001,depth*.31);
          }
        }
        if (density > 0.7 || k === 0) {
          const step = span*(lot-0.5)*0.7;
          put('chimney', 0x986e5c, u+dx*step, top+0.012, v+dz*step, 0.005, 0.014, 0.004, yaw);
          if (near===2) {
            put('terrace',0xc6b297,u+dx*step,top+0.019,v+dz*step,0.007,0.002,0.005,yaw);
            for (const end of [-1,1]) put('chimney',0xb76948,u+dx*(step+end*0.0017),top+0.021,v+dz*(step+end*0.0017),0.002,0.003,0.002,yaw);
          }
        }
      }
    }
  }
  const quarter = { put, height, density, frontage, avenue, crossStreet };
  buildAvenues(quarter);
  for (let i = -extent; i < extent; i++) {
    const x = (i + 0.5) * avenue;
    const w = avenue - (Math.abs(x) < 0.5 ? 0.056 : 0.035);
    const river = seine(x);
    for (let j = -6; j < 6; j++) {
      if (Math.abs(x) < avenue && j >= -2 && j < 4) continue;
      if (inParisQuarter(x,(j+.5)*crossStreet)) continue;
      let near = j*crossStreet + 0.018, far = (j+1)*crossStreet - 0.018;
      if (j === -2 || (Math.abs(x)<.269 && j<=-3 && j>=-5)) continue;
      if (j === -3) far = Math.min(far,river - 0.137);
      if (j === -4) far = Math.min(far,river - 0.137);
      if (j < -2 && Math.abs(Math.abs(x)+0.96*((near+far)/2+0.45)) < 0.146) continue;
      if (j === -1) near = Math.max(near, river + 0.142);
      const d = far - near, z = (near + far)/2;
      if (d < 0.038 || Math.hypot(x,z) > extent*0.245) continue;
      if (Math.hypot(x-etoileCenter.x,z-etoileCenter.z)<.207) continue;
      const plan = plotNoise(i,j);
      if (parisParcel(quarter, i, j, plan, w)) continue;
      const wing = Math.min(0.026 + 0.018*plan, d*0.31);
      if (d < 0.09) {
        frontage(x, z, w, 0.038, 0, plotNoise(i,j));
        continue;
      }
      for (const s of [-1, 1]) {
        if (s < 0 || plan > 0.21) {
          frontage(x, z+s*(d-wing)/2, w, wing, 0, plotNoise(i,j+s*0.2),s);
        }
        if (s > 0 || plan < 0.68) {
          frontage(x+s*(w-wing)/2, z, d-2*wing, wing, Math.PI/2, plotNoise(i+s*0.2,j),s);
        }
      }
      if (plan > 0.85) {
        frontage(x, z, d-2*wing, wing*0.78, Math.PI/2, plotNoise(j,i));
        continue;
      }
      // Long glazed passages, laundry courts and planted inner gardens.
      const y = height(x,z);
      if (plan<.25 && d>.12) {
        const run = w-2*wing;
        put('house',0xc2ad90,x,y+.006,z,run,.021,.031);
        for (const s of [-1,1])
          put('terrace',0x90b7bd,x,y+.020,z+s*.008,.019,.002,run,Math.PI/2,s*.39);
        for (let k=-3;k<=3;k++)
          put('terrace',0x355350,x+k*run*.14,y+.02,z,.0017,.006,.034);
      } else if (plan>.69) {
        put('turret',0xe6cb9f,x,y-.001,z,.019,.006,.019);
        put('turret',0x66a6a5,x,y+.002,z,.016,.002,.016);
        put('turret',0xe2deb7,x,y+.008,z,.002,.014,.002);
      } else {
        for (let k=0;k<1+Math.floor(3*plan);k++) {
          const u=x+(k-.5)*.026,v=z+(plotNoise(i+k,j)-.5)*.015;
          const grade=height(u,v);
          put('trunk',0x644531,u,grade+.010,v,.003,.024,.003);
          put('crown',k?0x375931:0x73924e,u,grade+.021,v,.012,.015,.012);
        }
      }
    }
  }
  for (const side of [-1,1]) for (const lane of [0.089,0.158]) {
    for (let i = -7; i <= 20; i++) {
      const x = lane*side, z = 0.03*i;
      if (Math.abs(z) < 0.13 || z < seine(x)+0.115) continue;
      const y = height(x,z), h = 0.017 + plotNoise(i,lane)*0.007;
      put('trunk', 0x695135, x, y+h*0.4, z, 0.003, h, 0.003);
      put('crown', i%2 ? 0x4d7939 : 0x3d7039, x, y+h, z, 0.013, 0.015, 0.013);
    }
  }
  // Twin rows of plane trees between the carriageway and the building line.
  for (let i = -2; i <= 2; i++) for (let j = -5; j < 5; j++) {
    for (let k = 0; k < 4; k++) for (const side of [-1, 1]) {
      const x = i*avenue + side*0.020, z = (j+(k+0.5)/4)*crossStreet;
      if (Math.hypot(x,z) < 0.204 || Math.abs(z-seine(x)) < 0.115 || inParisQuarter(x,z)) continue;
      if (i === 0 && z < 0.655 && z > -0.25) continue;
      const y = height(x,z), h = 0.019 + 0.005*plotNoise(i+k,j);
      put('trunk', 0x644531, x, y+h*0.4, z, 0.0028, h, 0.0028);
      put('crown', k%2 ? 0x5f803e : 0x446939, x, y+h, z, 0.010, 0.012, 0.010);
    }
  }
}

// Low plaster houses follow the coast in short terraces. The lots step
// independently in height so the buildings stay upright on the hillside.
function havanaBlocks({ put, height, density, seaLevel }) {
  const walls = [0xeba57f, 0xc6d9cc, 0xffdc98, 0xeec1aa, 0xf8eaca, 0x8eb6c3];
  const extent = density < 0.7 ? 5 : 8;
  for (let i = -extent; i <= extent; i++) for (let j = 1; j <= extent; j++) {
    const z = -0.097*j - 0.041 + 0.018*Math.cos(i*1.38);
    const x = 0.146*i + 0.025*Math.sin(j*1.07);
    if (Math.hypot(x,z) > extent*0.14 || plotNoise(i,j) < 0.12) continue;
    for (let k = -1; k <= 1; k++) {
      const u = x+0.041*k;
      const seed = plotNoise(i*3+k,j+0.5);
      const [bottom,grade] = foundation(height, u, z, 0.041, 0.058);
      if (bottom < seaLevel || grade-bottom > 0.034) continue;
      const top = grade + 0.024 + 0.029*seed;
      const plaster = walls[Math.floor(seed*walls.length)];
      put('house', plaster, u, (top+bottom)/2, z, 0.041, top-bottom, 0.058);
      put('terrace', 0xffefd4, u, top, z, 0.042, 0.004, 0.06);
      put('terrace', 0xad8772, u, top+0.002, z, 0.037, 0.002, 0.054);
      const near = detailRange(density,Math.hypot(u,z),seed);
      if(near) streetFacade(put,'havana',u,z,0,0.041,0.058,grade,top,seed,near);
      if (seed > 0.37 && (!near || top-grade>0.035)) {
        put('terrace', 0xf3dab2, u, top-0.019, z+0.033, 0.041, 0.002, 0.01);
        put('terrace', 0x5c493d, u, top-0.015, z+0.037, 0.041, 0.007, 0.001);
      }
    }
  }
}

function isfahanBlocks({ put, height, density }) {
  const { walls } = profiles.persia;
  const radius = density < 0.7 ? 0.72 : 0.94;
  for (let j = -8; j <= 8; j++) for (let i = -7; i <= 7; i++) {
    const seed = plotNoise(i,j);
    const x = i*0.136 + 0.066*Math.sin(j*1.7);
    const z = j*0.110 + 0.009*Math.sin(i*1.2+j);
    const r = Math.hypot(x,z);
    if (r < 0.295 || r > radius || (z > 0 && z < 0.56 && Math.abs(x) < 0.182)) continue;
    const w = 0.104 + 0.024*seed, d = 0.078 + 0.016*plotNoise(j,i);
    const wing = 0.023 + 0.007*seed;
    const brick = walls[Math.floor(seed*walls.length)];
    // Adjoining rooms step with the grade around an open garden. A low
    // street wall closes the entrance side on the smaller compounds.
    function room(u, v, a, b, rise) {
      const [base, grade] = foundation(height, u, v, a, b);
      const top = grade + rise;
      put('house', brick, u, (base+top)/2, v, a, top-base, b);
      put('terrace', 0xf1d5ab, u, top, v, a+0.001, 0.003, b+0.001);
      if (density > 0.7) put('terrace', 0xc79869, u, top+0.001, v, a-0.005, 0.002, b-0.005);
      return top;
    }
    const high = 0.020 + 0.011*seed;
    const north = z - (d-wing)/2;
    const roof = room(x, north, w, wing, high);
    const south = z+(d-wing)/2;
    const gate = room(x, south, w, wing, seed < 0.4 ? 0.007 : 0.014);
    const near = detailRange(density,r,seed);
    if (near) {
      const courtyard = onLot(put,x,south,0);
      courtyard(0xd4a272,0,gate+0.001,wing*0.32,0.022,0.015,0.015);
      courtyard(0x2e817f,0,gate+0.009,wing*0.32,0.024,0.002,0.016);
      courtyard(0x50362b,0,gate,wing*0.32+0.008,0.011,0.012,0.002);
      if (near===2) {
        const porch=onLot(put,x,north,0);
        arcade(porch,roof-high,wing/2,w*0.76,0xefd2a2);
        if(seed>0.68) {
          porch(0xe1bf8d,-0.028,roof+0.013,0,0.013,0.028,0.014);
          porch(0xf3d8ac,-0.028,roof+0.027,0,0.016,0.003,0.017);
          for(const dx of [-0.003,0.003]) porch(0x674934,-0.028+dx,roof+0.019,0.007,0.003,0.011,0.001);
        }
      }
    }
    for (const side of [-1, 1]) {
      room(x+side*(w-wing)/2, z, wing, d-2*wing, 0.013+0.011*plotNoise(i+side,j));
    }
    const grade = height(x,z);
    put('trunk', 0x63442e, x, grade+0.009, z, 0.003, 0.021, 0.003);
    put('crown', seed < 0.6 ? 0x345c43 : 0x6b803d, x, grade+0.021, z, 0.009, 0.019, 0.009);
    if (seed < 0.62) {
      for (let k = -1; k <= 1; k++) {
        put('crown', k ? 0xe3bd88 : 0xf1d1a1, x+k*0.029, roof, north, 0.015, k ? 0.009 : 0.013, 0.015);
      }
    } else if (seed > 0.93) {
      put('turret', 0xc28a55, x, roof+0.004, north, 0.018, 0.012, 0.018);
      put('crown', 0x479694, x, roof+0.009, north, 0.021, 0.022, 0.021);
      const u = x + 0.042;
      put('turret', 0xbf8856, u, roof+0.026, north, 0.005, 0.054, 0.005);
      put('turret', 0x347175, u, roof+0.045, north, 0.008, 0.005, 0.008);
      put('crown', 0x367c81, u, roof+0.053, north, 0.006, 0.008, 0.006);
    }
  }
}

// A plot has one stable detail threshold. Stagger the transition between
// streets, retaining the same architecture when a lower tier is selected.
function detailRange(density,r,seed) {
  const distance = r + 0.07*(seed-0.5);
  if (density < 0.7) return distance < 0.37 ? 1 : 0;
  if (density < 1) return distance < 0.39 ? 2 : distance < 0.5 ? 1 : 0;
  return distance < 0.51 ? 2 : distance < 0.62 ? 1 : 0;
}

// Local X runs along a facade and positive Z points into the street.
// Cornices, window hoods, timberwork and stairs share the terrace instance.
function onLot(put,x,z,yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return (color,u,y,v,w,h,d,turn=0,roll=0,kind='terrace') =>
    put(kind,color,x+c*u+s*v,y,z-s*u+c*v,w,h,d,yaw+turn,roll);
}

function arcade(place,grade,face,w,stone) {
  const bay = w/3, radius = Math.min(0.0055,bay*0.4);
  place(stone,0,grade+0.013,face+0.003,w,0.002,0.008);
  for (const i of [-1,0,1]) {
    place(0x574237,i*bay,grade+0.004,face+0.0006,2*radius,0.008,0.0015);
    // The end face of the horizontal drum makes a rounded transom in
    // the recessed wall. The free-standing piers support the gallery.
    place(0x574237,i*bay,grade+0.007,face+0.0006,0.005,0.0014,radius,Math.PI/2,Math.PI/2,'turret');
  }
  for (const i of [-1.5,-0.5,0.5,1.5]) {
    place(stone,i*bay,grade+0.005,face+0.005,0.002,0.015,0.002);
  }
}

function streetFacade(put,style,x,z,yaw,w,d,grade,top,seed,near) {
  const place=onLot(put,x,z,yaw), face=d/2, close=near===2;
  const pale=0xf6ead0, timber=0x60402d, iron=0x39404a;
  const paris=style==='paris', east=style==='courtyard';
  const coastal=style==='veranda' || style==='baixa' || style==='havana' || style==='coral';
  const balcony=(level,color,rail,span) => {
    place(color,0,level,face+0.002,span,0.0016,0.005);
    place(rail,0,level+0.004,face+0.004,span,0.001,0.001);
    for(const i of [-1,0,1]) place(rail,span*0.48*i,level+0.002,face+0.004,0.001,0.004,0.001);
  };
  const canopy=(color,width) => {
    place(color,0,grade+0.011,face+0.003,0.008,0.0013,width,Math.PI/2,0.31);
    place(color,0,grade+0.0095,face+0.0065,width,0.003,0.001);
    if(close) for(const side of [-1,1]) {
      place(pale,side*width*0.25,grade+0.0118,face+0.003,0.008,0.00055,width*0.09,Math.PI/2,0.31);
    }
  };
  if (style==='skyline' || style==='pristina') {
    // Lobby glazing, a service plant and a side lift core. The fins run
    // to the podium even on blocks with multiple setbacks.
    place(0x345362,0,grade+0.006,face+0.001,w*0.78,0.012,0.003);
    place(0xced4cf,0,grade+0.013,face+0.004,w*0.84,0.002,0.01);
    if (close || seed<0.55) for(const i of [-1,1]) {
      place(0xc0cbd2,i*w*0.41,(grade+top)/2,face,0.0025,top-grade,0.003);
    }
    if(seed<0.29) place(0x788893,w*0.2,top+0.004,0,w*0.29,0.008,d*0.38);
    return;
  }
  if (style==='yemeni') {
    for (let y=top-0.019; y>grade+0.008; y-=0.021) place(pale,0,y,0,w+0.001,0.0014,d+0.001);
    for (const i of [-1,1]) place(pale,i*w*0.45,top+0.006,face*0.8,0.003,0.007,0.004);
    return;
  }
  if (style==='medina' || style==='stone' || style==='blue' || style==='punjab') {
    const accent=style==='blue'?0x134c90:style==='punjab'?0xb16042:0x306f70;
    place(pale,-w*0.12,grade+0.0065,face+0.0006,0.012,0.014,0.002);
    place(accent,-w*0.12,grade+0.005,face+0.0017,0.008,0.011,0.001);
    if (close && seed<0.56) {
      for(const i of [-1,1]) place(timber,i*w*0.33,top+0.007,face*0.72,0.0015,0.013,0.0015);
      place(seed<0.3?0xd39852:accent,0,top+0.013,face*0.46,w*0.78,0.0015,d*0.44);
    }
    if(style==='punjab' && seed>0.45) balcony(top-0.013,0xe1b684,timber,w*0.81);
    return;
  }
  if ((coastal && seed<0.66) || (style==='tile' && seed<0.24)) {
    if (close) arcade(place,grade,face,w*0.91,pale);
    else canopy(style==='coral'?timber:0x377260,w*0.9);
    if (top-grade>0.035 && style!=='havana') balcony(top-0.012,pale,timber,w*0.87);
    return;
  }
  if (east) {
    place(timber,0,grade+0.006,face+0.001,w*0.85,0.012,0.002);
    place(0x40454d,0,grade+0.013,face+0.003,w,0.002,0.009);
    for(const i of [-1,1]) place(0x803a2c,i*w*0.40,grade+0.006,face+0.006,0.002,0.015,0.002);
    if(close) for(let i=-2;i<=2;i++) place(0xe7bd85,i*w*0.12,grade+0.006,face+0.002,0.001,0.01,0.001);
    return;
  }
  const chalet=style==='alpine' || style==='nordic';
  if (chalet || (paris && close) || seed>0.62) balcony(top-0.0114,chalet?timber:pale,chalet?timber:iron,w*0.93);
  if (chalet) {
    for (const side of [-1,1]) place(timber,side*w*0.44,(top+grade)/2,face,0.002,top-grade,0.003);
    return;
  }
  if (seed<0.44 || style==='tuff') {
    place(0x354346,0,grade+0.005,face+0.001,w*0.77,0.011,0.002);
    canopy(seed<0.16?0x7c2530:seed<0.3?0x216159:0xc77b38,w*0.83);
  } else {
    place(0xcfb691,-w*0.21,grade+0.006,face+0.0009,0.011,0.013,0.002);
    place(timber,-w*0.21,grade+0.005,face+0.002,0.008,0.011,0.001);
  }
}

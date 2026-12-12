// Landscape profiles govern the distant relief, tree line and the shape of
// individual crowns. Keep surveyed foregrounds (plazas, rivers, lakes and
// paths) independent of the slopes at the horizon.
import { MathUtils } from 'three';
const { sin, cos, abs, max, min } = Math;
const { smoothstep, lerp } = MathUtils;

// soil, upland, water, tree line, dominant canopy, foliage tints
const habitats = {
  rainforest: [0x276449,0x24464a,0x168477,0.32,'canopy',[0x1b553e,0x327c49,0x678935,0x134438]],
  rainforestRidge: [0x508346,0x2d5248,0x147f83,0.26,'canopy',[0x225747,0x397849,0x518848,0x779642]],
  rainforestPlain: [0x446939,0x234f42,0x437868,0.16,'canopy',[0x295b32,0x466c2c,0x173b2e,0x607936]],
  mangrove: [0x758d56,0x416146,0x278b80,0.091,'mangrove',[0x508038,0x6b983e,0x2a653c]],
  highland: [0x739950,0x355846,0x287782,0.17,'wood',[0x416829,0x336e47,0x227053,0x79853c]],
  floodplain: [0x8aa654,0xa88d59,0x297880,0.08,'acacia',[0x547744,0x537535,0x839039,0x385f41]],
  bushveld: [0xbca254,0x926341,0x48787c,0.125,'acacia',[0x637232,0x768544,0x535c2d,0x857332]],
  sandstone: [0xaf894b,0x9a5639,0x448581,0.12,'scrub',[0x878842,0x6e7738,0x545d39]],
  tundra: [0x897c5f,0x555567,0x3f7684,0.065,'scrub',[0x685634,0x73703a,0x857645]],
  alpine: [0x729151,0x687280,0x206480,0.146,'fir',[0x254139,0x215348,0x365545,0x3e6d57]],
  taiga: [0x547652,0x4d6168,0x265d7a,0.176,'fir',[0x2e503e,0x1d463d,0x29473e,0x3d6655]],
  snow: [0xc3d8e6,0x698699,0x285c74,0,'none',[]],
  maritime: [0x828954,0x57716d,0x205b78,0.104,'scrub',[0x515e27,0x647c50,0x807638]],
  atlantic: [0x61714e,0x56585c,0x124860,0,'none',[]],
  cay: [0x5e8745,0x3b7553,0x168e98,0.138,'palm',[0x426d35,0x37874f,0x678936]],
  orchard: [0x96a059,0x656843,0x226688,0.13,'cypress',[0x374f31,0x2e543d,0x5b7536]],
  woodland: [0x759457,0x405c53,0x287686,0.17,'wood',[0x345332,0x547237,0x435e2e,0x6f8937]],
  mixed: [0x647d42,0x334d49,0x276279,0.15,'mixed',[0x205941,0x4a713a,0x648242,0x6d8a4e]],
  karst: [0x80904d,0x546659,0x25948d,0.21,'wood',[0x346749,0x557d39,0x789142]],
  erg: [0xdbaa6f,0xb36647,0x32777d,0,'none',[]],
  plateau: [0xc49160,0x9c5f44,0x356c78,0,'none',[]]
};

function profile(landmark, country, model, biome) {
  const { name, lat } = landmark, { iso2 } = country;
  const { modelId: id, variant } = model;
  if (/sidi bou said/i.test(name)) return 'orchard';
  if (/bran castle/i.test(name)) return 'alpine';
  if (/cape coast/i.test(name)) return 'cay';
  if (id==='narikala') return 'orchard';
  if (id === 'coastal_dunes') {
    return variant === 'baltic' ? 'taiga' : variant === 'pacific' ? 'cay' : 'erg';
  }
  if (variant === 'mangrove' || /lekki/i.test(name)) return 'mangrove';
  if (/nyungwe/i.test(name)) return 'rainforestRidge';
  if (/skellig michael/i.test(name)) return 'atlantic';
  if (/dark view|boyoma|annandale|bouma|karera|bass[ií]n bleu|kpatawee/i.test(name)) return 'rainforestRidge';
  if (/gishora|kigali|rwenzori/i.test(name)) return 'highland';
  if (/icehotel/i.test(name)) return 'snow';
  if (/sidi bou said/i.test(name)) return 'orchard';
  if (/matobo|etosha|makgadikgadi|bandiagara/i.test(name)) return 'bushveld';
  if (/twyfelfontein|gobustan/i.test(name)) return 'plateau';
  if (/kakadu|juba white nile/i.test(name)) return 'floodplain';
  if (/taipei 101/i.test(name)) return 'rainforestRidge';
  if (/odesa opera/i.test(name)) return 'woodland';
  if (/isalo|sindou/i.test(name)) return 'sandstone';
  if (/chobe|liwonde|luangwa|kazinga|okavango|zambezi|zakouma/i.test(name)) return 'floodplain';
  if (/pamir|wakhan|deosai|altai tavan|sani pass|sulaiman-too|phobjikha|tibetan|ladakh/i.test(name)) return 'tundra';
  if (/high arctic|polar/.test(biome) || biome === 'arctic') return 'snow';
  if (id === 'rainforest_canopy') {
    if (['AM','DJ','LB'].includes(iso2)) return 'orchard';
    if (['BY','PL','BA','GE','CA','DE','CN','MX'].includes(iso2) || variant === 'temperate') return 'mixed';
    if (/lowland|amazon|swamp|flood|congo|rainforest reserve|primeval/i.test(name+' '+landmark.tagline)) return 'rainforestPlain';
    return /cloud|hills|ridge|mount|highland/i.test(name+' '+landmark.tagline) ? 'rainforestRidge' : 'rainforest';
  }
  if (biome === 'desert' || biome === 'dunes') return /desert|dunes|sahara|sand sea/i.test(name) ? 'erg' : 'plateau';
  if (biome === 'alpine') return 'alpine';
  if (biome === 'boreal') return 'taiga';
  if (biome === 'savanna' || biome === 'steppe') return 'bushveld';
  if (id === 'karst_caves' || id === 'ha_long_bay') return 'karst';
  if (variant === 'delta') return 'mangrove';
  if (biome === 'island' || biome === 'coast') return abs(lat)<26 ? 'cay' : abs(lat)>45 ? 'maritime' : 'orchard';
  if (biome === 'mediterranean') return 'orchard';
  if (biome === 'tropical') return id === 'waterfall_canyon' ? 'rainforestRidge' : 'rainforest';
  return 'woodland';
}

export function habitatFor(landmark,country,model,biome,phase) {
  const name = profile(landmark,country,model,biome);
  const [soil,high,water,line,crown,greens] = habitats[name];
  const angle = phase*0.63, sx=cos(angle), sz=sin(angle);
  const frequency = 7.3 + 2.7*sin(phase);
  function relief(x,z,r,waves,original) {
    if (r < 0.16) return original;
    const u = sx*x+sz*z, v = sx*z-sz*x;
    const ribs = abs(sin(u*frequency + 0.59*waves + phase));
    const seam = cos(12*v+phase)+0.36*sin(28*u+9*v+waves);
    const ridge = smoothstep(r+waves*0.045,0.32,0.92);
    const fold = max(0,0.52+0.33*waves+0.15*seam);
    let h;
    switch (name) {
      case 'atlantic': return -0.08;
      case 'floodplain': case 'mangrove': case 'rainforestPlain':
        h=0.008+0.022*fold+0.008*ribs; break;
      case 'cay': h=0.026+0.058*fold; break;
      case 'sandstone': case 'plateau':
        h=0.023+0.019*waves+(0.095+0.046*ribs)*smoothstep(fold,0.62,0.78); break;
      case 'erg': h=0.01+0.033*(1+cos(19*u+seam+phase))+0.023*fold; break;
      case 'bushveld': h=0.01+0.029*fold+0.038*smoothstep(seam,0.3,1.2)*ribs; break;
      case 'karst': h=0.028+0.196*smoothstep(fold*ribs,0.33,0.74); break;
      case 'alpine': case 'tundra': case 'snow':
        h=0.095+(0.16+0.17*fold)*(1-0.49*ribs)+0.026*seam; break;
      case 'rainforestRidge': case 'highland':
        h=0.047+0.118*fold+0.064*(1-ribs); break;
      case 'orchard': h=0.032+0.014*Math.floor(5*fold)+0.018*seam; break;
      case 'maritime': h=0.026+0.08*fold*ribs; break;
      default: h=0.026+0.074*fold+0.024*seam;
    }
    return lerp(original, max(0.002,h)*(0.19+0.81*ridge),smoothstep(r,0.17,0.54));
  }
  return { name, soil, high, water, crown, greens, line, relief };
}

// Plant a stand around a common root, using just the existing instanced
// buffers. At distance collapse small branching into a single crown.
export function plant({ put, pick, random, habitat },x,y,z,size,a,r) {
  let { crown, greens } = habitat;
  if (crown==='mixed') crown = random()<0.47 ? 'fir' : 'wood';
  const shade = pick(greens), close = r<0.57;
  const h = size*(crown==='palm' ? 3.6 : crown==='fir' ? 2.7 : crown==='scrub' ? 0.54 : 1.97);
  if (crown !== 'scrub') put('trunk',crown==='canopy'?0x684b36:0x5b432f,x,y+h*0.34,z,size*0.165,h*1.05,size*0.165);
  if (crown==='fir' || crown==='cypress') {
    const w=size*(crown==='fir'?0.77:0.38);
    put('firBoughs',shade,x,y+h*0.75,z,w,h*1.17,w);
    if (close) put('firBoughs',pick(greens),x,y+h*1.1,z,w*0.71,h*0.96,w*0.71);
  } else if (crown==='palm' && close) {
    for(let j=0;j<6;j++) {
      const yaw=a+j*Math.PI/3, span=size*0.78;
      put('frond',pick(greens),x+cos(yaw)*span,y+h,z-sin(yaw)*span,span*1.45,span*0.21,span*0.49,yaw,0.1+0.25*sin(j*5));
    }
  } else {
    const broad = crown==='acacia' || crown==='palm';
    const w = size*(broad?1.45:crown==='canopy'?1.36:1), depth = size*(broad?0.38:crown==='scrub'?0.62:0.89);
    const canopy=broad || crown==='scrub' ? 'umbrella' :
      crown==='canopy' || crown==='mangrove' ? 'rainCrown' : 'deciduous';
    put(canopy,shade,x,y+h*0.95,z,w,depth,w*0.93,a);
    if (!close) return;
    const lobes = crown==='canopy' ? 4 : 2;
    for(let j=0;j<lobes;j++) {
      const b=a+j*2.4, u=x+cos(b)*w*0.65, v=z+sin(b)*w*0.65;
      put(canopy,pick(greens),u,y+h*(0.9+0.17*sin(b)),v,w*0.68,depth*0.71,w*0.65,b);
      if (crown==='mangrove') put('trunk',0x523e2e,u,y+h*0.23,v,size*0.1,h*0.8,size*0.1,b,0.44);
    }
  }
}

// Haze and sky share a horizon colour at every camera angle. Values are
// display sRGB, as the sky shader writes directly to the screen.
export function atmosphere(habitat) {
  switch(habitat) {
    case 'atlantic': case 'taiga': case 'maritime':
      return [0xb5cdd2,0x3a648b,0.49];
    case 'alpine': case 'tundra': case 'snow':
      return [0xc5dbea,0x174c97,0.58];
    case 'erg': case 'plateau': case 'sandstone': case 'bushveld':
      return [0xf0dcb8,0x4680a3,0.66];
    case 'rainforest': case 'rainforestRidge': case 'rainforestPlain': case 'highland':
      return [0xc5dbcc,0x398dbc,0.45];
    case 'cay': case 'mangrove': case 'karst':
      return [0xb7e2e6,0x1683c0,0.53];
    default: return [0xc2e2ec,0x1769c7,0.53];
  }
}

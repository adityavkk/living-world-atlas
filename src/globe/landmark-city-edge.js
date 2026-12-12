// Lower-detail blocks behind the street-level neighbourhood. Read the
// terrain before adding a block so bays and steep ridges stay clear.
import { etoileCenter } from './landmark-paris-quarters.js';
import { seine } from './landmark-districts.js';

export function cityEdge({ put, height, style, density, sea, seaLevel, paris, phase, kinds }) {
  const walls = (kinds.get('block') || kinds.get('house'))?.map(([,color]) => color);
  if (!walls?.length || ['alpine','kampong','bukhara','kopet_dag'].includes(style)) return;
  const modern = style === 'skyline' || style === 'pristina';
  const pitched = ['tile','danube','veranda','nordic','baixa','mansard','courtyard'].includes(style);
  const end = density < 0.7 ? 0.65 : density < 1 ? 0.8 : 0.94;
  const gap = density < 0.7 ? 0.142 : 0.108;
  const limit = Math.ceil(1.65/gap);
  const noise = (x,z) => {
    const f = Math.sin(x*7.73+z*23.19+phase)*397.12;
    return f-Math.floor(f);
  };
  for (let i=-limit;i<=limit;i++) for(let j=-limit;j<=limit;j++) {
    const lot = noise(i,j);
    const x = (i+0.11*Math.sin(j))*gap, z=(j+0.11*Math.sin(i))*gap;
    const r = Math.hypot(x,z);
    if (r>1.61 || lot<0.08) continue;
    if (paris) {
      if (Math.hypot(x-etoileCenter.x,z-etoileCenter.z)<.195 || (z < -1.38 && Math.abs(x-.2)<.27)) continue;
      if (Math.abs(z-seine(x))<0.16) continue;
      if (Math.abs(x)<(density<0.7?0.9:1.11) && Math.abs(z)<1.06 && r<(density<0.7?1.06:1.31)) continue;
    } else if (r<end+0.08) continue;
    const g = gap*0.44;
    const grades = [height(x,z),height(x-g,z-g),height(x+g,z-g),height(x+g,z+g),height(x-g,z+g)];
    const bottom = Math.min(...grades)-0.006, top = Math.max(...grades);
    if (top>0.10 || top-bottom>0.037 || (sea && bottom<seaLevel)) continue;
    const seed = noise(j+0.23,i);
    const block = walls[Math.floor(lot*walls.length)];
    const w = gap*(.67+.23*lot), d = gap*(0.41+seed*0.41);
    const cornice = top + (modern ? 0.043+0.128*lot : 0.024+0.034*seed+.013*lot);
    const yaw = seed>0.5 ? Math.PI*0.5 : 0;
    put('block',block,x,(bottom+cornice)/2,z,w,cornice-bottom,d,yaw);
    if (pitched) {
      const zinc = paris || style==='mansard' || style==='courtyard';
      const roof = zinc ? (lot<0.37 ? 0x607282 : 0x465568) : (lot<0.41 ? 0x94503f : 0xa66c44);
      const rise = gap*(.082+lot*.123);
      if (seed<.39 || zinc) {
        put('mansard',roof,x,cornice+rise*.42,z,w*.73,rise,d*.73,yaw+Math.PI/4);
        if (lot>.7) put('terrace',block,x+gap*.19,cornice+rise,z,.008,.018,.008);
      } else {
        const run=d/2+.002;
        for(const s of [-1,1]) {
          const mid=s*run/2;
          put('tiles',roof,x+mid,cornice+rise*.5,z,Math.hypot(run,rise),.003,w+.003,0,-s*Math.atan2(rise,run));
        }
        put('terrace',roof,x,cornice+rise*.31,z,d*.42,rise*.65,w);
      }
    } else if (seed>0.5) {
      put('terrace',block,x,cornice+0.006,z,w*0.62,0.012,d*0.63,yaw);
    }
  }
  if (!paris) return;
  // The modern business quarter beyond the limestone belt, separated
  // into slabs and stepped-back glass crowns across the western horizon.
  const stone=0xdfded8, glassWall=0x516578;
  for(const s of [-1,1]) {
    const x=.202+s*.079,z=-1.566;
    const b=height(x,z);
    put('block',glassWall,x,(b+.231)/2-.005,z,.042,.241-b,.113);
    for(const sign of [-1,1])put('terrace',stone,x,.125,z+sign*.055,.043,.218,.005);
  }
  put('terrace',stone,.202,.22,-1.566,.204,.035,.116);
  put('terrace',glassWall,.202,.24,-1.566,.184,.005,.1);
  for (let i=0;i<20;i++) {
    const x = 0.024+0.055*(i%7), z = -1.55-0.063*Math.floor(i/7);
    if (Math.abs(x-.202)<.136 && z> -1.67) continue;
    const n = noise(i,1);
    const y = height(x,z), h = 0.087 + n*0.105;
    const glass = [0x567285,0x7f959e,0x658697,0x74879c][i%4];
    put('block',glass,x,y+h/2-0.006,z,0.049,h+0.012,0.052);
    put('terrace',0x9eb3be,x,y+h+0.002,z,0.052,0.005,0.054);
    for(let k=1;k<4;k++)put('terrace',0x87949e,x,y+k*h/4,z,.051,.002,.054);
    if (n>0.85) put('block',glass,x,y+h+0.014,z,0.032,0.022,0.032);
  }
}

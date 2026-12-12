// Lower-detail blocks behind the street-level neighbourhood. Read the
// terrain before adding a block so bays and steep ridges stay clear.
import { etoileCenter, inBusinessQuarter, laDefense } from './landmark-paris-quarters.js';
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
      if (Math.hypot(x-etoileCenter.x,z-etoileCenter.z)<.195 || inBusinessQuarter(x,z)) continue;
      if (Math.abs(z-seine(x))<0.16 || Math.hypot(x+.105,z+1.09)<.102) continue;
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
  if (paris) laDefense(put,height);
}

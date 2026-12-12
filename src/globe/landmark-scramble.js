// Crosswalk and headlight geometry use the same scale as the shopfronts.
// Two opposing streams follow each diagonal between the waiting areas.
const { sin, cos, PI } = Math;
export const crossingZ=-.388;
const levels=[.0009,.0009,.00265,.004,.00455];
const coats = [0xe6af26,0x345289,0x702d47,0x192837,0x24a693,0xce4a37,0xe6e0d9];

export function scramble({put, height}) {
  const z=crossingZ, y=height(0,z)+.0023;
  for(const side of [-1,1]){
    for (const k of [-1,1]) {
      const x=side*.055, v=z+k*.033;
      put('terrace',0x202936,x,y+.009,v,.001,.018,.001);
      put('terrace',0x223547,x-side*.006,y+.017,v,.013,.001,.001);
      put('terrace',0x11191d,x-side*.011,y+.016,v,.007,.003,.002);
      put('neon',0x5afda3,x-side*.009,y+.016,v+.0012,.0014,.0013,.0006);
      for(let j=0;j<6;j++){
        const a=x+side*(j+.5)*.009;
        put('terrace',0xffffed,a,y,v-k*.025,.005,.0004,.0005);
      }
    }
    // Taxis wait at the lights on both approaches.
    for(let k=0;k<3;k++){
      const x=side*(.064+k*.018), v=z-side*.014;
      put('terrace',k===0?0x2b6762:k===1?0x202136:0xd6a847,x,y+.002,v,.013,.0034,.006);
      put('terrace',0x2e4053,x,y+.004,v,.007,.0027,.0054);
      put('terrace',0xe2dbca,x,y+.0055,v,.005,.0006,.0056);
      put('neon',0xffba59,x,y+.006,v,.001,.001,.0026);
      for(const s of [-1,1]){
        put('neon',0xe0f8ff,x-side*.0066,y+.002,v+.002*s,.0004,.001,.0016);
        put('neon',0xe84430,x+side*.0066,y+.002,v+.002*s,.0004,.001,.0016);
      }
    }
  }

  const paths=[];
  for(let i=0;i<68;i++){
    const a=(i%2?1:-1)*PI/4, dir=i%4<2?1:-1;
    const offset=dir*(.001+.005*(.5+.5*cos(i*419)));
    const phase=i*.61803399%1;
    const person=(col,u,h,w,b,d)=>put('crossers',col,u,h,0,w,b,d,-a);
    const c=coats[i%coats.length];
    for(const s of [-1,1])person(0x233044,s,.0009,.00055,.0018,.00058);
    person(c,0,.00265,.00168,.0021,.0012);
    person(i%3?0xf5b496:0xb27348,0,.004,.001,.001,.001);
    person(i%7?0x212233:0x744731,0,.00455,.00125,.00065,.00117);
    paths.push({a,offset,phase,dir});
  }
  let last=-1;
  return function update(seconds,layers){
    const mesh=layers.get('crossers');
    if(!mesh||seconds===last)return;
    last=seconds;
    const data=mesh.instanceMatrix.array;
    let k=0;
    for(const {a,offset,phase,dir} of paths){
      const t=(seconds/10+phase)%1;
      const b=(2*t-1)*.069*dir;
      // Vanish under the shop awning before starting the next crossing.
      const level=y+.0001-.01*Math.max(0,1-30*Math.min(t,1-t));
      const stride=.00053*sin(seconds*11+phase*71);
      for(let part=0;part<5;part++,k+=16){
        const foot=part<2?2*part-1:0;
        const along=b+foot*stride, across=offset+foot*.00045;
        data[k+12]=along*cos(a)-across*sin(a);
        data[k+13]=level+levels[part];
        data[k+14]=z+along*sin(a)+across*cos(a);
      }
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}

// A bridge needs a human scale cue. Walkers share a single body layer
// and a head layer, following the deck profile even on the humped span.
const decks = {
  porto_bridge: [.133,.102,.0076],
  ljubljana_bridge: [.067,.044,.005],
  skopje_bridge: [.104,.036,.007],
  prizren_bridge: [.073,.052,.006]
};

const coats = [0xb9a289,0xbd6138,0x39474f,0x456574,0x943a35,0xfff3dd,0x2a364c,0xe4a61a];
const hair = [0x3a2621,0x624032,0x876452,0xc98b5f,0x41342d];
export function bridgeWalkers(id, {put,random,density}) {
  const [run,y,lane] = decks[id];
  const triple = id === 'ljubljana_bridge';
  const motion = [];
  const amount = Math.ceil((triple ? 43 : 184*run)*density);
  for(let i=0;i<amount;i++) {
    const s=i%2 ? 1 : -1;
    const path=triple ? i%3-1 : 0;
    const track=path*.043+s*lane*(.72+.23*random());
    const speed=s*(.002+.002*random());
    const u=random(), h=(id==='porto_bridge'?.0027:.0046)*(.86+.24*random());
    motion.push({track,speed,u,h,path});
    put('walker',coats[i%coats.length],0,0,0,.31*h,.78*h,.29*h);
    put('walkerHead',hair[i%hair.length],0,0,0,.27*h,.25*h,.27*h);
  }
  return (seconds,layers)=>{
    const bodies=layers.get('walker').instanceMatrix;
    const heads=layers.get('walkerHead').instanceMatrix;
    for(let i=0;i<amount;i++) {
      const {track,speed,u,h,path}=motion[i];
      const time=u+seconds*speed/(2*run);
      const t=time-Math.floor(time);
      const x=(2*t-1)*run;
      const z=track+path*x*Math.tan(.215);
      const grade=id==='prizren_bridge' ? y-Math.max(0,Math.abs(x)-.035)*(.016/.039) : y;
      // Fade into either entrance instead of teleporting at full height.
      const v=Math.min(1,t*24,(1-t)*24);
      const k=i*16;
      for(const a of [bodies.array,heads.array]) {
        a[k+12]=x;
        a[k+14]=z;
        const head=a===heads.array;
        a[k+5]=h*v*(head?.25:.78);
        a[k+13]=grade+h*v*(head?.9:.39);
      }
    }
    bodies.needsUpdate=heads.needsUpdate=true;
  };
}

const streetCoats = [0xb93b33, 0xe29d30, 0x539194, 0xf2e3c6, 0x25425d, 0x66538a];
export function pedestrian(put, height, x, z, index) {
  const y = height(x, z);
  put('terrace', 0x30394a, x, y + 0.0011, z, 0.0015, 0.0028, 0.0012);
  put('terrace', streetCoats[index % streetCoats.length], x, y + 0.0035, z, 0.002, 0.0027, 0.0016);
  put('crown', index%2 ? 0xd79a6c : 0x916044, x, y + 0.0056, z, 0.00097, 0.00112, 0.00097);
}

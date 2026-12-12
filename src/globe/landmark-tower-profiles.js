// Build upper storeys inside a mapped podium. The principal edge of the
// footprint defines the local axes. Height and crown shapes are illustrative.
const { sin, cos, atan2, abs, min, max, hypot, PI, round } = Math;
const palettes = {
  Tokyo: [0x446276,0x566b78,0x7f909b,0x3c4b73,0x505f6b],
  Taipei: [0x52889b,0x427878,0x527182,0x829490,0x8f7f73],
  Gulf: [0xbc985a,0x6998a4,0x447d8b,0x7599a9,0xbeac85],
  Dubai: [0x36647d, 0x759fab, 0x8299a5, 0x55838a, 0xbfa072],
  KL: [0x577c8a, 0x5b938e, 0x57949f, 0x3e606c, 0x627997],
  Astana: [0x6892ad, 0xc09a53, 0xabbbc6, 0x7696a8, 0x628987]
};

export function towerProfile(style, polygon, x, z, seed, top, ground) {
  const h=top-ground;
  if(h<.061 || !palettes[style])return null;
  let longest=0, angle=0;
  polygon.forEach((a,i)=>{
    const b=polygon[(i+1)%polygon.length], span=a.distanceTo(b);
    if(span>longest){longest=span;angle=atan2(b.y-a.y,b.x-a.x)}
  });
  const c=cos(angle), s=sin(angle);
  let left=Infinity,right=-Infinity,near=Infinity,far=-Infinity;
  for(const a of polygon){
    const u=(a.x-x)*c+(a.y-z)*s, v=(a.y-z)*c-(a.x-x)*s;
    left=min(left,u);right=max(right,u);near=min(near,v);far=max(far,v);
  }
  const u=(left+right)/2,v=(near+far)/2;
  const a=min(.058,(right-left)*.44), b=min(.049,(far-near)*.44);
  if(min(a,b)<.005)return null;
  const cx=x+c*u-s*v, cz=z+s*u+c*v;
  const kind=Math.floor(seed*57)%4;
  const podium=ground+min(.031,h*.25);
  const floors=round((top-podium)/.0065);
  const glass=palettes[style][Math.floor(89*seed)%5];
  const crown=style==='Astana'?0xe1c47b:style==='KL'?0xc6dcdf:0xdac3a4;
  const index=style==='Tokyo' ? [0,1,1,0][kind] : style==='Taipei' ? [0,0,1,2][kind] : style==='KL' ? [1,3,1,0][kind] : style==='Astana' ? [2,0,2,1][kind] : kind;
  const sides=index===2?16:8;
  // Ring parameters are elevation, width, depth and rotation in radians.
  // Horizontal ledges connect setbacks without any open roof seams.
  const rings=[
    [[0,1,1],[.62,1,1],[.62,.78,.85],[.89,.78,.85],[.89,.59,.61],[1,.59,.61]],
    [[0,1,1],[.31,1,1],[.31,.93,.93],[.66,.93,.93],[.66,.88,.88],[.98,.88,.88],[1,.84,.84]],
    [[0,.95,.87],[.52,1,.96],[.88,.98,.92],[.97,.88,.82],[1,.65,.61]],
    [[0,1,1],[.25,.96,.96,.12],[.5,.9,.9,.24],[.75,.84,.84,.37],[1,.68,.68,.51]]
  ][index];
  function section([e,w,d,twist=0]){
    const y=podium+e*(top-podium);
    return Array.from({length:sides},(_,j)=>{
      const theta=(j+.5)*2*PI/sides;
      const face=index===2?1:index===1?1.37:1.65;
      const px=a*w*max(-1,min(1,cos(theta)*face)), pz=b*d*max(-1,min(1,sin(theta)*face));
      const co=cos(angle+twist),si=sin(angle+twist);
      return [cx+px*co-pz*si,y,cz+pz*co+px*si];
    });
  }
  function draw({vertex,indices,xyz,tint,put,phase}){
    let last, level=0;
    for(const ring of rings){
      const next=section(ring);
      const upper=round(ring[0]*floors);
      if(last)for(let j=0;j<sides;j++){
        const k=(j+1)%sides, p=last[j], q=last[k], r=next[k], t=next[j];
        const bays=max(1,round(hypot(p[0]-q[0],p[2]-q[2])/.0055));
        const base=xyz.length/3;
        if(upper===level){
          tint.setHex(crown);
          vertex(...p);vertex(...t);vertex(...r);vertex(...q);
        }else{
          tint.setHex(glass).multiplyScalar(.91+.15*cos(j*.85));
          vertex(...p,phase,level);vertex(...t,phase,upper);
          vertex(...r,phase+bays,upper);vertex(...q,phase+bays,level);
        }
        indices.push(base,base+1,base+2,base,base+2,base+3);
      }
      level=upper;last=next;
    }
    const base=xyz.length/3;
    tint.setHex(crown);
    for(const p of last)vertex(...p);
    for(let j=1;j<sides-1;j++)indices.push(base,base+j+1,base+j);
    if(h>.098){
      const radius=min(a,b)*.43;
      put('turret',crown,cx,top+.002,cz,radius,.004,radius);
      if(index===0||index===3) {
        const mast=h*(.045+.065*seed);
        put('mast',0xa9a79e,cx,top+mast/2,cz,.0014,mast,.0014);
        put('streetlight',0xff884b,cx,top+mast,cz,.0016,.0016,.0016);
      }
    }
  }
  return {podium,draw};
}

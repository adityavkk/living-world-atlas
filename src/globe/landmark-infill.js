// Fill gaps in sparsely mapped towns with small illustrative buildings
// aligned to the street. A clearance grid keeps them clear of the mapped
// buildings, one another and intersecting roads. The exported data stays
// separate from these illustrations.
const {floor,ceil,hypot,sin,abs,min,max,round} = Math;
export function streetLots(style,blocks,paths) {
  if(!['Taj Ganj','porto_bridge','Berlin','Baltic','Cypriot','rauma_town','tartu_university','Gulf','Tunisian','Equatorial','Guinean','Pristina','bern_old_town','Ruthenian','warsaw_castle','sighisoara','thimphu','brazzaville'].includes(style)) return blocks;
  const agra=style==='Taj Ganj';
  const porto=style==='porto_bridge';
  const stride=agra?1:porto?1.5:6;
  const dim=1620/stride, occupied=new Uint8Array(dim*dim);
  function cells(x,z,w,d,write) {
    const left=floor((x-w)/stride)+dim/2,right=ceil((x+w)/stride)+dim/2;
    const near=floor((z-d)/stride)+dim/2,far=ceil((z+d)/stride)+dim/2;
    for(let j=max(0,near);j<min(dim,far);j++)for(let i=max(0,left);i<min(dim,right);i++){
      if(write) occupied[i+j*dim]=1;
      else if (occupied[i+j*dim]) return false;
    }
    return true;
  }
  for(const row of blocks) {
    let a=Infinity,b=-Infinity,c=Infinity,d=-Infinity;
    for(let i=1;i<row.length;i+=2) {
      a=min(a,row[i]);b=max(b,row[i]);c=min(c,row[i+1]);d=max(d,row[i+1]);
    }
    cells((a+b)/2,(c+d)/2,(b-a)/2,(d-c)/2,true);
  }
  const gulf=style==='Gulf';
  const segments=[];
  for(const path of paths)for(let i=3;i<path.length;i+=2) {
    const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z;
    const length=hypot(dx,dz),half=path[0]/2+1;
    if(length<1||length>1800)continue;
    const c=dx/length,s=dz/length;
    for(let u=0;u<length;u+=5)cells(x+u*c,z+u*s,half,half,true);
    if(length>12)segments.push({x,z,c,s,length,half});
  }
  const result=blocks.slice();
  for(const {x,z,c,s,length,half} of segments)for(const side of [-1,1]) {
    for(let u=7;u<length;u+=gulf?22:agra?12:15) {
      const seed=abs(sin(x+z*51+u*.51+side*4));
      const w=gulf?7+seed*6:agra?4+seed*1.8:5+seed*3;
      const d=gulf?9+seed*5:6+seed*3;
      const off=side*(d+half+(agra?3:porto?5:10));
      const a=x+c*u-s*off,b=z+s*u+c*off;
      if(hypot(a,b)>705 || (gulf && (b<32 || b>510))) continue;
      const dw=w*abs(c)+d*abs(s),dd=d*abs(c)+w*abs(s);
      if (!cells(a,b,dw,dd,false))continue;
      cells(a,b,dw,dd,true);
      const h=gulf ? 8+seed**4*77 : style==='Pristina' ? 9+seed*20 : 6+seed*6;
      const row=[round(h)];
      for(const [p,q] of [[-w,-d],[w,-d],[w,d],[-w,d]])row.push(round(a+c*p-s*q),round(b+s*p+c*q));
      result.push(row);
    }
  }
  // The Taj Ganj extract has many more streets than surveyed roofs.
  // Complete only unsurveyed plots. Use the closest road tangent to lay
  // out narrow terraces and larger courtyard buildings in the same block.
  if(agra) {
    let state=187;
    const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<26000;i++) {
      const x=round(1550*(rand()-.5)), z=round(1260*rand()-730);
      const lateral=abs(x);
      if(lateral<427 && z<152 || hypot(x,z+310)>780 || z< -595) continue;
      const shop=i>10000;
      const w=i<950?13+rand()*8:shop?3+rand()*2.5:6+rand()*5;
      const d=i<950?16+rand()*7:shop?4+rand()*3:8+rand()*6;
      if(!cells(x,z,w,d,false))continue;
      let nearest=Infinity, bearing;
      for(const seg of segments){
        const u=x-seg.x,v=z-seg.z;
        const t=max(0,min(seg.length,u*seg.c+v*seg.s));
        const dist=(u-t*seg.c)**2+(v-t*seg.s)**2;
        if(dist<nearest) {nearest=dist;bearing=seg}
      }
      if(!bearing || nearest>170**2 && rand()<.26)continue;
      const {c,s}=bearing;
      const dw=w*abs(c)+d*abs(s), dd=w*abs(s)+d*abs(c);
      if(!cells(x,z,dw,dd,false))continue;
      cells(x,z,dw,dd,true);
      const h=round(shop?6+rand()*5:9+rand()*15);
      const row=[h];
      const corners=[[-w,-d],[w,-d],[w,d]];
      if(i<950 && i%3===0) corners.push([w*.39,d],[w*.39,-d*.22],[-w*.37,-d*.22],[-w*.37,d]);
      corners.push([-w,d]);
      for (const [u,v] of corners) row.push(round(x+c*u-s*v),round(z+s*u+c*v));
      result.push(row);
    }
  }
  // Complete the blocks between the seafront boulevard and the skyline.
  if(gulf) for(let j=1;j<=15;j++)for(let i=-17;i<17;i++) {
    const a=i*31-j*3,b=28+j*30+i*3;
    const seed=abs(sin(a*.24+b*.65));
    if (hypot(a,b)<151 || b<45 || seed<.18 || !cells(a,b,11,11,false)) continue;
    cells(a,b,11,11,true);
    const h=round(8+seed**5*(b>238?94:22));
    result.push([h,a-9,b-11,a+11,b-9,a+9,b+11,a-11,b+9]);
  }
  return result;
}

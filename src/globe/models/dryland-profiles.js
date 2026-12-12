import { LatheGeometry, Vector2 } from 'three';
import { addCyl, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';
import { profileSurface } from './volcanic-profiles.js';

const sites=[
  [/tassili/i,'tassili'],[/wadi rum/i,'rum'],[/miradouro da lua/i,'lua'],[/tsodilo/i,'tsodilo'],
  [/ounianga/i,'ounianga'],[/atacama desert/i,'alma'],[/siwa oasis/i,'siwa'],[/makhtesh/i,'ramon'],
  [/dana biosphere/i,'dana'],[/ubari/i,'ubari'],[/flaming cliffs/i,'bayanzag'],[/erg chebbi/i,'erg'],
  [/land of frankincense/i,'dhofar'],[/al-ahsa/i,'ahsa'],[/al ain oasis/i,'ain'],[/liwa oasis/i,'liwa']
];
const {abs,min,max,hypot,exp,sin,cos,atan2,PI}=Math;
const fade=t=>t<0?0:t>1?1:t*t*(3-2*t);
const hill=(x,z)=>exp(-x*x-z*z);
const basins={
  siwa:[[-61,35,51,31],[57,49,31,22]],ubari:[[-31,28,48,32],[39,10,24,18]],
  ahsa:[[16,18,22,18],[-63,47,12,21]],liwa:[[-46,52,37,14]],erg:[[37,79,31,11]],
  ounianga:[[-67,-28,42,18],[5,-63,29,17],[68,-34,34,22],[0,4,45,18],[-64,50,38,20],
    [43,58,56,14],[-12,95,31,11],[78,13,21,13]]
};

export function drylandProfile(ctx) {
  const id=sites.find(([match])=>match.test(ctx.landmark?.name))?.[1];
  if(!id)return false;
  ctx.palette={};
  const p=waterside(ctx),pools=basins[id]||[];
  const oasis=pools.length>0||id==='ain';
  const coastal=id==='lua';
  addCyl(ctx,.145,.15,.014,ctx.hi?36:22,coastal?'turquoise':id==='rum'?'roseStone':'sandLight');
  const ripple=(x,z)=>sin(x*.124+z*.047)+.54*cos(12+x*.21-z*.081)+.33*sin(x*.315+.16*z);
  function water(x,z) {
    let r=8;
    for(const [u,v,w,d] of pools)r=min(r,hypot((x-u)/w,(z-v+4*sin(x*.05))/d));
    return r+.033*ripple(x,z);
  }
  const scarps={
    rum:[[-65,-16,45,67,111],[51,-48,64,45,81],[83,32,31,37,56]],
    tsodilo:[[-67,2,35,62,65],[-17,-35,42,51,106],[50,-42,25,39,54],[75,23,24,30,36]],
    tassili:[[-85,-20,22,55,89],[-43,-37,22,45,111],[1,-58,23,47,99],
      [47,-27,18,58,88],[86,-12,23,56,74],[-43,49,16,22,49]]
  };
  function terrain(x,z) {
    const n=ripple(x,z),ridge=sin(x*.062-z*.017);
    if(scarps[id]){
      let h=0;
      for(const [u,v,w,d,k] of scarps[id]){
        const r=hypot((x-u)/w,(z-v)/d)+n*.046;
        const flank=id==='tsodilo'?max(0,1-r*r*.7)**1.5:1-fade((r-.61)/.37);
        h=max(h,k*(.85+.08*n)*flank+15*max(0,1.4-r));
      }
      return 5+h+2*n;
    }
    if(id==='ramon'){
      const r=hypot((x-.27*z)/103,z/76)+n*.039;
      return 7+4*ridge+2*n+72*fade((r-.67)/.31)*(1-fade((r-.97)/.6))*(.72-.34*sin(atan2(z,x)));
    }
    if(id==='dana')return 5+75*fade((abs(x-24*sin(z*.051))+.016*x*x-12+6*n)/56)*
      (1-fade((z+32)/145))*(.85+.16*ridge);
    if(id==='lua'||id==='bayanzag') {
      const edge=z-16*n+8*ridge;
      const clay=fade((53-edge)/48)*(1-fade((-z-19)/91));
      return (coastal?-5:4)+max(0,clay*(coastal?81:64)*(1+.18*n)+14*hill(x/116,z/63));
    }
    if(id==='ahsa'||id==='ain'||id==='dhofar') {
      const cliff=id==='ahsa'?105:id==='ain'?55:41;
      return 5+cliff*fade((-z+11*n-16+16*ridge)/33)*(1-fade((-z-58)/63))*(.8+.09*n);
    }
    if(id==='alma')return 2+54*fade((-z+8*ridge-30)/45)*(.76+.23*ridge+.08*n);
    if(id==='siwa')return 4+39*hill((x-10)/50,(z+43)/45)+8*hill((x+81)/47,(z+63)/41);
    // Interlocking dunes. Asymmetric slip faces steepen to a narrow
    // scalloped crest, leaving smooth windward slopes between them.
    const turn=id==='erg'?.021:id==='liwa'?.035:.026;
    const crosswind=x+z*.29;
    const drift=z+45-18*sin(crosswind*turn);
    const dune=(d,w)=>exp(-abs(d)/(d<0?w:w*.48));
    const main=dune(drift,44)*hill((x+26)/88,0);
    const spur=dune(z-18+21*sin(crosswind*.031),35)*hill((x-54)/72,0);
    const lip=dune(z-37-.22*x+11*sin(x*.042),29)*hill((x+72)/63,0);
    const scale=id==='ounianga'?17:id==='liwa'?54:id==='erg'?48:31;
    return 4+scale*(main+.69*spur+.44*lip);
  }
  function field(x,z){
    const y=terrain(x,z);
    return pools.length?3+(y-3)*fade((water(x,z)-1)/.54):y;
  }
  const ground=profileSurface(ctx,id,field,(x,y,z,up)=>{
    const n=ripple(x,z),r=water(x,z);
    if(r<1)return r>.75?'turquoise':id==='ounianga'&&x*z<0?'emerald':'oceanDeep';
    if(r<1.16)return id==='siwa'?'saltCrust':'sandLight';
    if(oasis&&z>-16+6*n&&hypot(x,z)<106+7*n&&y<24&&id!=='liwa'&&id!=='erg'&&id!=='ounianga'&&id!=='ubari')return n>-.7?'olive':'emeraldLt';
    if(id==='erg'||id==='liwa'||id==='ubari')return y<22?'sandLight':'sandstone';
    if(id==='ahsa'||id==='dhofar')return y>69?'limestone':y>27?'travertine':'sandLight';
    if(id==='lua'||id==='bayanzag'||id==='rum'||id==='tassili'||id==='ramon'){
      if(y<21)return id==='rum'?'roseStone':'sandLight';
      const t=sin(.25*y+.02*x+.007*z)+.23*n;
      return up>.8?'ochrePlaza':t>.75?'sandstone':t<-.24?'terracotta':'roseStone';
    }
    if(id==='dana'&&y>68)return 'olive';
    if(id==='tsodilo')return y>61?'roseStone':y>28?'adobe':'steppeGrass';
    return y<22?'sandLight':up<.56?'adobe':y>61?'ochrePlaza':'sandstone';
  },14);

  if(oasis) {
    const count=id==='ahsa'||id==='ain'?54:id==='ounianga'?12:23;
    let placed=0;
    for(let i=0;i<420&&placed<(ctx.hi?count:Math.ceil(count*.58));i++) {
      const r=24+(i*26.31)%97,x=cos(2.4*i)*r,z=sin(2.4*i)*r;
      const y=ground(x,z),d=water(x,z);
      if(y>29||d<1.08||z<-8||id!=='ahsa'&&id!=='ain'&&d>1.72)continue;
      if(id==='ain'&&abs(x)<11||id==='liwa'&&x>5&&z<58)continue;
      p.rock(x,z,y-1,8,6,3,'olive');
      p.tree(x,z,y-1,'palm',.29+.14*(1+sin(12*i)));
      placed++;
    }
  }
  if(id==='ahsa'||id==='ain'){
    for(const x of [-3,3])p.slab(x,55,18,1.8,129,2,'travertine');
    p.slab(0,55,18,4.5,129,1.7,'turquoise');
    if(id==='ain')for(let i=0;i<4;i++){
      const x=-67+i*34,z=-11,y=ground(x,z);
      for(let j=0;j<6;j++)p.round(x,z,y-3+j*3,12-j*1.52,3.2,j%2?'adobe':'sandstone',13-j*1.5);
      p.slab(x,z+11,y,4,2,6,'archShadow');
    }
    if(id==='ahsa')for(const x of [-77,-22,43,67]){
      let z=-2;
      while(z>-72&&ground(x,z)<44)z--;
      p.oval(x,z,32,7,6,12,'archShadow');
      p.rock(x-8,z+1,23,5,8,8,'travertine');
    }
  }
  // A line of dromedaries crossing the lower ridge at Merzouga.
  if(id==='erg')for(let i=0;i<4;i++){
    const x=-85+i*23,z=24+9*sin(i*.85),y=ground(x,z)+9;
    const coat=i%2?'cocoaHill':'woodDark';
    p.oval(x,z,y,6.4,2.5,2.8,coat);
    p.oval(x-1,z,y+2,3.1,2.3,3.4,coat);
    p.truss([x+4,z,y],[x+8,z,y+1],2.4,2.5,coat);
    p.truss([x+8,z,y],[x+9,z,y+7],1.8,1.9,coat);
    p.oval(x+10,z,y+7,2.3,1.2,1.3,coat);
    for(const end of [-1,1])for(const side of [-1,1]){
      const u=x+end*4,v=z+side*1.6,foot=u+side*(i%2?1.4:-1.4);
      p.truss([u,v,y],[foot,v,ground(foot,v)-.8],1,1,coat);
      if(ctx.hi)p.oval(foot-3,v,ground(foot-3,v),1.4,.76,.31,'cocoaHillLt');
    }
    p.slab(x-1,z,y+2,5,5.7,1.8,i%2?'vermilion':'turquoise');
  }
  if(id==='siwa'||id==='liwa'){
    const siwa=id==='siwa';
    for(let i=0;i<(siwa?23:8);i++) {
      const x=siwa?9+37*cos(i*2.4)*Math.sqrt(i/23):16+i*8,z=siwa?-43+32*sin(i*2.4)*Math.sqrt(i/23):26;
      const y=ground(x,z),h=siwa?13+7*cos(i):17;
      p.slab(x,z,y-14,siwa?17:9,16,h+14,'adobe');
      p.slab(x,z+8,y+h-6,2,1,3,'archShadow');
    }
    if(!siwa)for(const x of [13,74]){
      const y=ground(x,26);
      p.round(x,26,y-6,9,33,'sandstone',12);
      for(let j=0;j<8;j++)p.slab(x+9*cos(j*PI/4),26+9*sin(j*PI/4),y+27,3,3,4,'adobe');
    }
  }
  if(id==='alma'){
    // Radio dishes on individual azimuth mounts. A closed paraboloid
    // gives both the reflector and the shaded back a visible surface.
    for(let i=0;i<(ctx.hi?66:18);i++){
      const a=i*2.4,r=97*Math.sqrt((i+.5)/66);
      const x=r*cos(a),z=32+.52*r*sin(a),y=ground(x,z),s=z>45?1.17:.79;
      p.round(x,z,y-1,2,10*s,'steel',3.5);
      attachMesh(ctx,'almaDish',()=>{
        const profile=[[.1,0],[4,1],[7,3.6],[7,4.1],[4,1.7],[.1,.5]];
        const dish=new LatheGeometry(profile.map(([u,v])=>new Vector2(u/1000,v/1000)),ctx.hi?12:8);
        dish.normalizeNormals();
        return dish;
      },'marbleWarm',x/1000,(y-1+10*s)/1000,z/1000,.62,.45,0,s,s,s);
    }
  }
  // A broken limestone enclosure above the frankincense groves.
  if(id==='dhofar'){
    for(const s of [-1,1])for(let i=-4;i<=4;i++) {
      const u=9*i,v=6*i;
      if(s<0||Math.abs(i)>1)p.slab(u,s*24,ground(u,s*24)-4,9,6,15+4*sin(i*3.5),'limestone');
      p.slab(s*36,v,ground(s*36,v)-5,6,6,13+4*cos(i*1.2),'travertine');
    }
    for(const s of [-1,1]){
      p.slab(14*s,23,14,11,11,23,'travertine');
      p.slab(14*s,23,37,12,12,2,'limestone');
      p.slab(14*s,29,25,2,2,5,'archShadow');
      for(let i=-1;i<=1;i++)p.slab(10*s,7*i,18,4,8,6,'limestone');
    }
  }
  if(id==='dana'){
    for(let i=0;i<9;i++){
      const x=76+11*(i%3),z=22+10*Math.floor(i/3),y=ground(x,z);
      p.slab(x,z,y-11,11,10,20,'travertine');
      p.slab(x,z,y+9,12,11,1,'sandstone');
      p.slab(x,z+5,y+3,2.5,1,4,'woodDark');
    }
  }
  if(id==='bayanzag'){
    // Exposed nest in a low crescent of weathered red matrix.
    for(let j=0;j<13;j++){
      const a=j*.42,x=-12+19*cos(a),z=79+11*sin(a);
      p.rock(x,z,ground(x,z),6,5,3,'terracottaDk');
      if(j%2===0){
        const u=-12+10*cos(a),v=79+6*sin(a);
        p.oval(u,v,ground(u,v)+2,5,2.5,2.6,'travertineLt',-a);
      }
    }
  }
  if(id==='dana'||id==='dhofar'||id==='tsodilo')for(let i=0;i<18;i++){
    const x=93*cos(i*2.4),z=58+17*sin(i*4);
    p.tree(x,z,ground(x,z)-1,'acacia',.26+.13*(1+sin(i)));
  }
  if(!oasis&&id!=='alma')for(let i=0;i<32;i++){
    const x=93*sin(i*2.4),z=51+27*cos(i*1.81),y=ground(x,z);
    if(y<16)continue;
    p.rock(x,z,y-1,4+i%6,4,2+i%5,id==='bayanzag'?'terracotta':'sandstone');
  }
  return true;
}

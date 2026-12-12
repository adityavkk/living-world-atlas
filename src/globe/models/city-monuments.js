import {ExtrudeGeometry,Shape,ShapeGeometry} from 'three';
import {addArchedWall,attachMesh} from './primitives.js';
import {waterside} from './waterside-parts.js';

const {sin,cos,PI}=Math;
const sides=[-1,1],chalk='marbleWarm',brick='travertine',stone='travertineLt',white='whitewash';
const iron='ironDark',glass='slateRoof',amber='windowAmber',gold='museumBrass',roof='pitchTar';

// Coordinates are east, south, elevation in thousandths. A local facade
// frame carries the mouldings and reveals around each corner.
function face(ctx,p,x,z,a=0) {
  const pos=(u,d,y)=>[x+cos(a)*u+sin(a)*d,z+cos(a)*d-sin(a)*u,y];
  const trim=(u,d,y,w,t,h,m)=>p.slab(...pos(u,d,y),w,t,h,m,a);
  function arch(u,d,y,w,h,t,opening,rise,m,gothic=false){
    const [X,Z]=pos(u,d,y);
    addArchedWall(ctx,w/1000,h/1000,t/1000,opening/1000,rise/1000,m,X/1000,y/1000,Z/1000,a,1,1,1,{pointed:gothic});
  }
  function window(u,y,w,h,m) {
    trim(u,.1,y,w,1.7,h,m);
    trim(u,.7,y-1,w+3,3,1.5,chalk);
    if(ctx.hi) {
      trim(u,1,y,.85,1,h,iron);
      trim(u,1,y+.64*h,w,1,.92,iron);
    }
  }
  return {pos,trim,arch,window};
}

function lamp(p,x,z,y=14) {
  p.round(x,z,y,1.7,3,iron);
  p.round(x,z,y+3,.65,19,iron,1);
  p.round(x,z,y+22,2.4,4,'lanternWarm',1.7);
  p.round(x,z,y+26,.5,2.1,iron,3);
}

function dial(ctx,p,x,z,h,r,a=0) {
  const {pos}=face(ctx,p,x,z,a);
  p.oval(x,z,h,r+1,1.45,r+1,iron,a);
  p.oval(...pos(0,1,h),r,1,r,chalk,a);
  if(ctx.hi)for(let i=0;i<12;i++) {
    const u=sin(i*PI/6)*r,v=cos(i*PI/6)*r;
    p.truss(pos(.72*u,2,h+.72*v),pos(.9*u,2,h+.9*v),.81,.86,roof);
  }
  p.truss(pos(0,2.3,h),pos(-.56*r,2.3,h+.44*r),1.05,1,roof);
  p.truss(pos(0,2.3,h),pos(.44*r,2.3,h+.2*r),1.15,1,roof);
}

export function pubblico(ctx) {
  const p=waterside(ctx),facing='limestone';
  // The loggia is open to the piazza on three sides. The council chamber
  // and turret share the same deep corbel course below the battlements.
  p.slab(0,-42,14,124,55,43,facing);
  p.slab(0,-29,57,124,81,78,facing);
  p.slab(0,-29,134,122,79,4,'terracottaDk');
  function crown(x,z,w,d,y,n,k) {
    for(const [h,out,r,m] of [[0,5,3,stone],[3,7,2,chalk],[5,4,2,facing]])p.slab(x,z,y+h,w+out,d+out,r,m);
    for(let j=0;j<4;j++) {
      const a=j*PI/2,b=j%2?w:d,count=j%2?k:n,span=j%2?d:w;
      const {trim}=face(ctx,p,x+sin(a)*b/2,z+cos(a)*b/2,a);
      for(let i=0;i<count;i++){
        const u=span*(i/count-.5);
        trim(u,0,y+7,7,6,7,facing);
        trim(u,0,y+14,8,7,1.3,stone);
        for(let l=0;l<2;l++)trim(u+span*l/(2*count),1,y-7,3,3,8,stone);
      }
    }
  }
  crown(0,-29,124,81,132,10,6);
  const front=face(ctx,p,0,11.5);
  for(const i of [-1,0,1]){
    const x=i*37;
    front.arch(x,-3,14,37,43,8,30,39,facing,true);
    front.arch(x,1,14,35,42,2.4,29,38,stone,true);
    p.slab(x,-13,14,24,4,32,'woodDark');
    for(let j=-2;j<=2;j++)p.slab(x+4*j,-10,15,1,2,30,iron);
    front.trim(x,.1,86,18,1.8,31,i===1?amber:glass);
    front.arch(x,2,86,24,34,2,18,30,stone,true);
    front.trim(x,1.3,86,1.5,1,30,iron);
    front.trim(x,1.3,102,18,1,1.4,iron);
    front.trim(x,2,84,21,4,3,chalk);
    front.window(x,120,9,6,i===0?amber:'operaGlass');
    if(i)for(const s of sides)front.window(x+4.7*s,65,8,11,glass);
    if(ctx.hi) for(let j=-2;j<=2;j++) {
      front.trim(x+j*4,3,80,1.5,2,5,stone);
      p.oval(x+j*4,15,83,1.9,1.2,1.9,chalk);
    }
  }
  for(const s of sides) {
    p.slab(s*58.75,0,14,6.5,23,43,facing);
    const f=face(ctx,p,s*62,-29,s*PI/2);
    for(let j=-1;j<=1;j++){
      const u=23*j;
      f.window(u,66,10,11,glass);
      f.window(u,89,13,21,j===1?amber:glass);
      f.arch(u,2.1,89,19,25,2,13,21,stone,true);
      if(s*j<1) f.window(u,24,8,16,j?'operaGlass':amber);
    }
    for(const i of [18.5,55.5])p.slab(s*i,8,14,10,12,4,stone);
    // Two sentries flank the open loggia.
    const x=87*s;
    for(const t of sides){
      p.round(x+t,17,14,1,6,'crimson');
      p.truss([x+2*t,17,25],[x+3*t,17,21],1.3,1.3,'emerald');
    }
    p.round(x,17,20,2.65,6,'emerald',2.2);
    p.round(x,17,21,2.5,1,white);
    p.oval(x,17,28,1.8,1.6,2,brick);
    p.round(x,17,29,2.2,1.9,iron);
    p.oval(x,17,31,1.2,1.2,1.8,'vermilion');
    p.oval(s*19,13,58,4,1.7,4,chalk);
    p.truss([s*7,13,74],[s*7,23,80],4,4,stone);
    lamp(p,s*75,30);
  }
  p.slab(0,-29,79,126,83,2,stone);
  const back=face(ctx,p,0,-69.5,PI);
  for(let i=-2;i<=2;i++)for(const y of [24,66,91])back.window(i*23,y,12,18,i%2?glass:amber);
  // Polygonal balcony, rail, heraldic shield and the white and blue flag.
  p.slab(0,18,80,25,13,3,stone);
  for(let j=-3;j<=3;j++)p.slab(4*j,24,83,1.5,2,6,chalk);
  p.slab(0,24,89,26,2,1.5,stone);
  for(const s of sides)p.slab(12*s,18,89,2,12,1.5,stone);
  p.oval(0,14,70,7,2,5,chalk);
  p.round(0,22,83,.65,35,iron);
  for(let j=0;j<4;j++)for(let k=0;k<2;k++)
    p.slab(3+j*5,22+1.6*sin(j),107+k*5+.65*cos(j),5.5,1.2,5.2,k?white:'pastelBlue',-.3*cos(j));
  p.oval(10,24.6,112,2,.8,2.2,gold);
  // Historic bell cage and the triptych set above the projecting clock hood.
  p.slab(-32,-34,135,43,43,59,facing);
  crown(-32,-34,43,43,192,4,4);
  dial(ctx,p,-32,-12,159,8);
  p.roof(-32,-7,168,16,33,6,'woodDark',PI/2);
  for(const j of [-1,0,1]){
    p.slab(-32+j*7,-12,173,6.5,1.5,11,'slateBlue');
    p.oval(-32+j*7,-10.9,178,2.3,1,2.5,gold);
    p.round(-32+7*j,-10.6,171,1.1,5,j?'crimson':white,2.1);
  }
  for(let k=1;k<4;k++){
    const a=k*PI/2,f=face(ctx,p,-32+21.5*sin(a),-34+21.5*cos(a),a);
    for(const s of sides)f.window(s*7,162,6,14,glass);
  }
  for(const s of sides) p.truss([-32+s*13,-34,198],[-32,-34,222],1.1,1,iron);
  p.round(-32,-34,208,3,8,'ironBronze',6);
  p.round(-32,-34,215,.8,15,iron);
  // White marble figure carrying a standard above the terraced overlook.
  for(const [y,w,h] of [[14,26,2],[16,22,2],[18,16,10],[28,19,2]])p.slab(0,80,y,w,w,h,chalk);
  p.round(0,80,30,2.5,11,white,5);
  p.round(0,80,41,3.8,6,white,2.5);
  p.oval(0,80,50,2.7,2.4,3.5,white);
  p.round(0,80,52,3,1.7,white);
  p.truss([-2,80,46],[-7,80,52],2,2,white);
  p.truss([3,80,46],[8,83,45],2,2,white);
  p.round(-7,80,30,.75,31,white);
  p.slab(-10,80,54,6,1,6,white);
  p.slab(-103,21,14,7,153,10,facing);
  p.slab(-103,21,24,9,154,2,chalk);
}

export function minsk(ctx) {
  const p=waterside(ctx);
  p.slab(0,-9,14,165,72,56,white);
  p.slab(0,-9,68,204,77,5,chalk);
  p.roof(0,-9,73,201,74,16,glass);
  function order(x,z){
    p.slab(x,z,14,10,10,2,chalk);
    p.round(x,z,16,3,50,white,3.8);
    p.round(x,z,65,4.4,2,chalk,3);
    p.slab(x,z,67,9,9,2,white);
    for(const s of sides)p.oval(x+s*3.2,z+3,66,1.4,1.5,1.43,chalk);
  }
  function rail(x,z,y,w,n,a=0) {
    const f=face(ctx,p,x,z,a);
    f.trim(0,0,y,w,2,1.7,chalk);
    f.trim(0,0,y+8,w,2,1.4,white);
    for(let j=0;j<=n;j++)f.trim(w*(j/n-.5),0,y+1,1.55,1.5,7,white);
  }
  for(const s of sides){
    for(const x of [15,34])order(x*s,48);
    for(const z of [-40,-9,23])order(s*95,z);
    for(const y of [14,40])p.slab(92*s,-9,y,20,73,2.7,chalk);
    rail(s*100,-9,42,67,14,PI/2);
    p.slab(s*65,-8,78,6,8,14,white);
    p.slab(s*65,-8,92,8,10,2,glass);
    const side=face(ctx,p,s*82.5,-9,s*PI/2);
    for(let i=-2;i<=2;i++)for(const y of [20,46])side.window(i*13,y,8,13,i===1?amber:glass);
    lamp(p,s*48,68);
    p.tree(s*102,55,14,'broadleaf',.79);
    p.tree(s*113,32,14,'broadleaf',.85);
  }
  const f=face(ctx,p,0,27),back=face(ctx,p,0,-45,PI);
  for(let i=-5;i<=5;i++) {
    const u=i*14.5;
    for(const y of [20,46]){
      back.window(u,y,8,14,i%3?glass:amber);
      if(i!==0||y>30)f.window(u,y,8,14,i%3?glass:amber);
    }
  }
  p.slab(0,28,14,12,2.8,20,'woodDark');
  p.slab(0,35,40,71,21,3,chalk);
  rail(0,44,43,67,19);
  p.slab(0,37,68,83,36,6,white);
  p.roof(0,37,74,35,84,21,white,PI/2);
  for(const s of sides){
    p.truss([s*43,55,74],[0,55,96],2,3,chalk);
    p.truss([s*43,55,76],[0,55,98],1.8,3,glass);
    if(ctx.hi)for(let i=0;i<9;i++)p.slab(s*(4+4*i),55,90-2*i,2.2,3.2,2.3,chalk);
  }
  p.oval(0,55,80,5,1.3,5,gold);
  // Stepped belvedere, four quarter-hour dials, shallow dark cap and vane.
  p.slab(0,8,73,43,43,38,white);
  for(const [y,w,h,m] of [[92,52,4,chalk],[112,44,3,chalk],[115,36,17,white],[132,40,2,chalk],[134,39,4,roof]])
    p.slab(0,8,y,w,w,h,m);
  for(let i=0;i<4;i++){
    const a=i*PI/2,X=sin(a),Z=cos(a);
    const g=face(ctx,p,X*21.5,8+Z*21.5,a);
    g.window(0,95,7,11,glass);
    rail(X*25,8+Z*25,96,50,12,a);
    dial(ctx,p,X*18,8+18*Z,123.5,5.6,a);
    for(const s of sides)g.trim(s*19,1,93,3.5,3,18,chalk);
  }
  p.round(0,8,137,.6,18,roof,2.6);
  p.truss([-7,8,151],[7,8,154],.8,.85,iron);
  p.slab(4,8,153,5,1,3,iron);
  // Trinity's narrow merchant houses face the river behind the town hall.
  for(let i=-2;i<=2;i++){
    const x=35*i,z=-91+2*i*i,h=31+(i+2)%3*7,top=h+14;
    p.slab(x,z,14,34,41,h,['pastelCoral','ochrePlaza','pastelBlue',chalk,'dolomitePink'][i+2]);
    p.slab(x,z,top,35,43,2,chalk);
    p.roof(x,z,top+2,45,35,i%2?13:18,i%2?'terracottaDk':'terracotta',PI/2);
    p.slab(x+10,z,top+8,4,6,13,brick);
    for(const s of sides){
      const g=face(ctx,p,x,z+20.5*s,s>0?0:PI);
      for(let j=-1;j<=1;j++)for(const y of [16,15+h/2])g.window(j*10,y,5.5,h*.34,j===0?amber:glass);
      g.trim(0,2.2,top+4,5,1.3,5,glass);
      if(i%2)g.trim(0,3.5,27,29,7,1.7,'vermilion');
    }
  }
}

// Erode the waterline through the larger of the two limestone stacks.
// Each bed has a different bedding plane and a lip shadow around the arch.
function raouche(ctx,p) {
  for(const [i,stratum] of [
    [[-34,-7],[-29,14],[-30,23],[-24,39],[-14,44],[8,40],[20,34],[26,20],[31,-7],
      [14,-7],[12,12],[8,19],[2,22],[-6,21],[-12,15],[-15,4],[-16,-7]],
    [[-27,27],[-25,37],[-20,44],[-10,46],[15,40],[22,32],[22,26],[-8,34]],
    [[-19,40],[-12,50],[-3,51],[11,44],[15,38]],
    [[-18,-6],[-12,14],[-14,18],[-8,30],[0,33],[6,27],[12,23],[15,5],[19,-6]],
    [[-12,19],[-8,31],[1,36],[7,32],[11,22],[0,25]]
  ].entries()){
    const depth=[25,28,17,23,19][i];
    attachMesh(ctx,'raouche-'+i,()=>{
      const s=new Shape();
      for(const [j,[u,v]] of stratum.entries())s[j?'lineTo':'moveTo'](u/1000,v/1000);
      s.closePath();
      const g=new ExtrudeGeometry(s,{depth:depth/1000,bevelEnabled:false});
      g.translate(0,0,-depth/2000);
      const pt=g.attributes.position;
      for(let j=0;j<pt.count;j++) {
        const x=pt.getX(j),y=pt.getY(j),z=pt.getZ(j);
        pt.setXYZ(j,x+z*.19*sin(401*y),y+z*.12,z*(1+.17*sin(218*x+77*y)));
      }
      g.computeVertexNormals();
      return g;
    },['travertine','limestone','olive','travertineLt','limestone'][i],i<3?.039:.091,0,i<3?.104:.082,0,i<3?-.21:.6);
  }
  for(const [x,z,h] of [[9,112,5],[91,95,7],[32,82,5],[-12,91,4]])p.rock(x,z,3,7,6,h+10,'limestone');
}

export function beirut(ctx) {
  const p=waterside(ctx),X=-8;
  attachMesh(ctx,'corniche-sea',()=>{
    const s=new Shape(),end=Math.asin(58/144);
    s.absarc(0,0,.144,PI+end,2*PI-end,false);
    s.closePath();
    return new ShapeGeometry(s,24).rotateX(-PI/2);
  },'oceanDeep',0,.015,0).userData.quayWater=true;
  raouche(ctx,p);
  // The museum's receding wings and four lotus-bud capitals face west.
  p.slab(X,-33,14,216,82,13,brick);
  p.slab(X,-38,26,207,64,54,brick);
  p.slab(X,-33,26,174,68,62,brick);
  p.slab(X,-35,63,213,65,2,stone);
  p.slab(X,-35,87,181,74,2,stone);
  p.slab(X,-38,89,162,61,5,brick);
  p.slab(X,-28,84,85,69,14,brick);
  p.slab(X,-23,96,105,83,3,stone);
  p.slab(X,-22,88,101,80,8,brick);
  p.slab(X,1,26,77,1,49,stone);
  p.slab(X,2,26,65,1.5,31,'archShadow');
  for(let j=-2;j<=2;j++){
    const u=X+j*12;
    p.slab(u,3,26,9,1,29,j%2?'operaGlass':'woodDark');
    p.slab(u,4,42,7,1,11,j%2?amber:iron);
    p.slab(u,4.8,42,1,1,11,gold);
    for(const y of [42,48])p.slab(u,4.5,y,9,1.5,1,gold);
  }
  for(let i=-1.5;i<=1.5;i++) {
    const u=X+17*i;
    p.round(u,14,27,3.3,46,stone,4.8);
    p.round(u,14,73,4.8,3,stone,3.3);
    p.round(u,14,76,3.6,9,stone,4.8);
    p.slab(u,14,85,9,9,4,chalk);
    if(ctx.hi)for(let j=0;j<8;j++){
      const a=PI*j/4;
      p.truss([u+4.66*sin(a),14+4.66*cos(a),28],[u+3.25*sin(a),14+3.25*cos(a),74],.66,.72,brick);
      p.truss([u+4.55*sin(a),14+4.55*cos(a),76],[u+3.51*sin(a),14+3.51*cos(a),85],.81,.86,chalk);
    }
  }
  for(let i=0;i<7;i++)p.slab(X,35-i*3,14,131,3.4,(i+1)*1.9,stone);
  for(const s of sides){
    p.slab(X+s*44,9,26,10,19,63,brick);
    for(let j=0;j<3;j++){
      const u=X+s*(56+10.5*j);
      p.slab(u,1.3,28,8,1,38,stone);
      p.slab(u,2,29,5,1.4,36,'ironBronze');
      p.slab(u,2.9,29,3,1,31,j===1?amber:roof);
      p.slab(u,4,26,8,7,2,chalk);
    }
    const side=face(ctx,p,X+s*103.5,-38,PI/2*s);
    for(let j=-2;j<=2;j++){
      const u=j*11;
      side.trim(u,0,28,6,1.5,27,stone);
      side.trim(u,1,29,3.5,1.3,22,j%2?roof:amber);
      side.trim(u,1.7,28,7,2,2,brick);
    }
    for(const x of [20,53]){
      const u=X+s*x;
      p.slab(u,37,14,6,6,7,brick);
      p.round(u,37,21,4,3,'terracotta',3);
      p.oval(u,37,25,4,4,2.8,'emerald');
    }
    p.tree(X+88*s,27,14,'broadleaf',.87);
    p.tree(109*s,34,14,'palm',.79);
  }
  const back=face(ctx,p,X,-70,PI);
  for(let j=-6;j<=6;j++)back.window(14*j,34,6,23,j%3?glass:amber);
  p.slab(0,54,-4,252,10,20,'granite');
  p.slab(0,54,16,253,11,1.5,stone);
  for(let i=-7;i<=7;i++){
    p.slab(17.4*i,58,17,1.2,1.5,5,iron);
    if(i%3===0)lamp(p,i*17.4,51,17);
    if(ctx.hi&&i!==7)p.slab(17.4*i+8.7,58,19,17.4,1,.65,'steel');
  }
  p.slab(0,58,22,246,1.5,1,iron);
}

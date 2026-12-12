import { BufferGeometry, Color, Float32BufferAttribute, MathUtils } from 'three';
import { addBox, addCyl, addPoly, addStrut, attachMesh } from './primitives.js';

const { sin, cos, abs, sqrt, atan2, min, max, hypot, PI } = Math;
const { smoothstep: fade, lerp } = MathUtils;
const snow = new Color(0xf7fbff), ash = new Color(0x63595e), grass = new Color(0x76904c);
const stone = new Color(0xb8b7a9), pine = new Color(0x295641);
const radius = .156;
const rib = (x,z) => sin(146*x+19*z)*cos(103*z-83*x)+.38*cos(308*z+193*x)+.19*sin(487*x-394*z);

// Radial gullies split on the lower slopes. Slight turns along the fall
// line carry tongues of snow well below the bare crests between them.
function flute(a,d){
  const b=a+.047*sin(77*d+3*a)+.031*cos(5*a-27*d);
  return .54*sin(9*b)+.37*cos(14*b+1.2)+.25*sin(23*b+5)+.13*cos(37*b-64*d);
}
function damavand(x,z){
  const d=hypot(x,z+.014), a=atan2(z+.014,x);
  const rough=rib(x,z);
  const foot=.027+.007*sin(53*z+2*sin(24*x))+.006*sin(42*x-33*z)+.003*rough;
  const r=max(0,d-.008);
  const flank=max(0,1-r/(.137+.009*cos(3*a)+.007*sin(5*a)));
  const ridges=flute(a,d)*.026*fade(d,.006,.05)+.0023*rough;
  const rim=.003*cos(a*5)+.001*sin(a*12);
  const cap=fade(d,.002,.01);
  const cone=.172*flank**1.38+flank*(ridges+rim*cap)-.012*(1-cap);
  return lerp(.029,foot,fade(d,.04,.13))+cone;
}
function volcanicTint(c,x,z,y){
  const d=hypot(x,z+.014), a=atan2(z+.014,x), rough=rib(x,z);
  const field=.53+.26*sin(47*x+18*z+sin(33*z))+.13*rough;
  const snowLine=.118+.033*flute(a,d)+.008*rough+.012*cos(3*a);
  c.setHex(0xc3a465).lerp(grass,field)
    .lerp(ash,fade(y+.011*rough,.041,.096))
    .multiplyScalar(1+.094*rough+.13*sin(y*372+41*x+2*rough))
    .lerp(snow,fade(y-snowLine,-.008,.008));
}

// The crossing lies at a pinch in the river. Its main arch clears the
// channel, then four short spans climb across the eastern limestone bench.
const crossing=.023;
export const tara = z => -.008-.017*sin(31*z)+.007*sin(52*z-1.5)+.018*sin(13*z)*fade(abs(z),.15,.35);
const lake = (x,z) => min(hypot((x+.098)/.023,(z+.051)/.017),hypot((x+.073)/.016,(z+.067)/.011));
function durmitor(x,z){
  const rough=rib(x,z), d=abs(x-tara(z)), t=abs(z-crossing);
  const width=.012+.002*cos(73*z)+.004*fade(z,.04,.14);
  const bank=d-width;
  const ledge=bank+.004*rough+.005*sin(100*z+x*12);
  const shoulder=.086+.009*sin(52*x+26*z)+.007*rough-.019*fade(z,.038,.125);
  const gullies=.013*abs(sin(167*x+29*z+rough*.36));
  const crags=max(0,.1-1.3*abs(z+.112-.027*sin(x*43))-.37*abs(x+.045)-gullies);
  const rock=.012+shoulder+crags*fade(d,.028,.063);
  let y=.005+.024*fade(bank,-.006,.021)+(rock-.029)*fade(ledge,.009,.052);
  // Retain two joined tarn basins high above the river.
  const l=lake(x,z)+.09*rough;
  y=lerp(.071+.02*fade(l,.55,1.28),y,fade(l,1,1.7));
  const bench=x<-.02 ? .1016 : .065+.0366*fade(x,.096,.122);
  const abutment=fade(abs(x+.02),.046,.059)*(1-fade(t,.012,.062));
  return lerp(y,bench,abutment);
}
function gorgeTint(c,x,z,y){
  const rough=rib(x,z), d=abs(x-tara(z));
  const wall=1-fade(d+.005*rough,.043,.067);
  const bare=max(wall,fade(y+.009*rough,.111,.143));
  c.setHex(0x749347).lerp(pine,.51+.25*sin(53*x+86*z)+.16*rough)
    .lerp(stone,bare).multiplyScalar(.91+.1*rough+.12*sin(467*y+24*z+rough))
    .lerp(snow,fade(y-.014*rough,.157,.184));
}

// Both views use the same elevation and colour fields. The full landscape
// continues the river and ridgelines beyond the edge of this circular cut.
export function mountainSite(name){
  if (/damavand/i.test(name)) return { sea:false, height:damavand, tint:volcanicTint };
  if (/durmitor/i.test(name)) return { sea:true, height:durmitor, tint:gorgeTint };
  return null;
}

function relief(site,n){
  const points=[], colors=[], indices=[], c=new Color(), stride=n+1;
  // Map a square grid into a disc, retaining even sampling in the gorge.
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const u=2*i/n-1,v=2*j/n-1;
    const x=radius*u*sqrt(1-v*v*.5), z=radius*v*sqrt(1-u*u*.5);
    const y=site.height(x,z);
    site.tint(c,x,z,y);
    points.push(x,y,z);
    colors.push(c.r,c.g,c.b);
    if(i&&j){
      const k=j*stride+i;
      indices.push(k-stride-1,k-1,k-stride,k-1,k,k-stride);
    }
  }
  // Separate normals keep the sliced edges crisp on the turntable.
  for(const [start,step] of [[0,1],[n,stride],[n*stride+n,-1],[n*stride,-stride]]){
    for(let i=0;i<=n;i++){
      const p=3*(start+i*step), k=points.length/3;
      points.push(points[p],points[p+1],points[p+2],points[p],.004,points[p+2]);
      c.setHex(site.sea ? 0x706e64 : 0x916c50);
      colors.push(c.r,c.g,c.b,c.r*.43,c.g*.43,c.b*.43);
      if(i)indices.push(k-2,k,k-1,k-1,k,k+1);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(points,3));
  geo.setAttribute('color',new Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function taraBridge(ctx){
  const deck=.102, z=crossing;
  addBox(ctx,.231,.003,.012,'limestone',.0035,deck-.003,z);
  addBox(ctx,.304,.0014,.009,'basalt',0,deck-.0007,z);
  for(const side of [-1,1]){
    const edge=z+.0055*side;
    addBox(ctx,.231,.001,.0009,'verdigris',.0035,deck+.0021,edge);
    if(ctx.hi)for(let i=0;i<=50;i++)
      addBox(ctx,.00055,.0022,.00055,'verdigris',-.112+.00462*i,deck,edge);
  }
  // A coach and two cars give the five spans a sense of scale.
  if(ctx.hi)for(const [x,side,w,c] of [[-.014,1,.009,'whitewash'],[.031,-1,.004,'brick'],[.054,-1,.004,'gold']]){
    const lane=z+.002*side;
    addBox(ctx,w,.0018,.0027,c,x,deck,lane);
    addBox(ctx,w*.82,.00096,.00275,'ironDark',x,deck+.0012,lane);
    addBox(ctx,w*.85,.00025,.0027,c,x,deck+.0022,lane);
  }
  for(const [left,span] of [[-.075,.11],[.035,.021],[.056,.021],[.077,.021],[.098,.021]]){
    const large=left<0;
    const count=large ? (ctx.hi?28:12) : (ctx.hi?10:6);
    const rise=large ? .047 : .013;
    for(const side of [-1,1]){
      const edge=z+.0039*side;
      const arch=t=>[left+span*t,deck-.005-rise*(2*t-1)**2,edge];
      const w=large ? .0034 : .002;
      for(let i=0;i<count;i++){
        const p=arch(i/count),q=arch((i+1)/count);
        addStrut(ctx,p,q,w,.0029,'limestone');
        if(i%2===0 && p[1]<deck-.006)
          addBox(ctx,.0015,deck-.002-p[1],.002,p[0]===left?'limestone':'marbleWarm',...p);
      }
    }
    if(!large)addBox(ctx,.0038,.054,.011,'limestone',left,.046,z);
  }
}

// Tapered, overlapping whorls, all the pines in a single draw.
function blackPines(hi){
  const p=[], colors=[], c=new Color(), n=hi?7:4;
  let seed=497;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<(hi?1450:290);i++){
    const x=random()*.3-.15, z=random()*.3-.15;
    if(hypot(x,z)>.151||abs(z-crossing)<.009||lake(x,z)<1.19)continue;
    const y=durmitor(x,z);
    if(y>.13||y<.073||abs(durmitor(x+.002,z)-y)>.0016||abs(durmitor(x,z-.002)-y)>.0016)continue;
    const h=.005+random()*.011;
    const tint=random();
    for(let j=0;j<(hi?3:1);j++){
      const r=h*(.268-j*.055);
      const skirt=a=>[x+r*cos(a),y+h*(j*.234-.13),z+r*sin(a)];
      c.setHex(0x134732).lerp(grass,.36*tint+.115*j);
      for(let k=0;k<n;k++){
        p.push(...skirt(k*2*PI/n+j),x,y+h*(hi ? .57+j*.22 : 1),z,...skirt((k+1)*2*PI/n+j));
        for(let v=0;v<3;v++)colors.push(c.r,c.g,c.b);
      }
    }
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(p,3));
  g.setAttribute('color',new Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  return g;
}

export function mountainPark(ctx){
  const site=mountainSite(ctx.landmark?.name);
  if(!site)return false;
  addCyl(ctx,.156,.158,.012,ctx.hi?96:40,site.sea?'turquoise':'steppeGrass');
  const n=ctx.hi ? 136 : 40;
  attachMesh(ctx,'mountainPark_'+site.sea+'_'+n,()=>relief(site,n),'bedrock');
  if(site.sea){
    taraBridge(ctx);
    attachMesh(ctx,'durmitorPines_'+ctx.hi,()=>blackPines(ctx.hi),'scrub');
    for(const [x,z,w,d] of [[-.098,-.051,.026,.019],[-.073,-.067,.019,.013]])
      addPoly(ctx,'icosa',w,'oceanDeep',x,.081,z,1,.043,d/w);
    for(let i=0;i<(ctx.hi?65:14);i++){
      const z=.145*sin(i*4.36), x=tara(z)+.009*cos(i*37);
      addPoly(ctx,'icosa',.0011,'waterFoam',x,.01225,z,1,.33,1.8,i);
    }
  }else{
    // Small clusters of weathered blocks break up the apron of ash.
    for(let i=0;i<(ctx.hi?73:17);i++){
      const a=i*2.4, r=.108+.026*cos(11.4*i);
      const x=r*cos(a), z=r*sin(a)-.014;
      const w=.0019+.0013*sin(29*i);
      addPoly(ctx,'dodeca',w,i%3 ? 'volcanicAsh' : 'basalt',x,damavand(x,z)-w*.36,z,1.39,.8,.7,-a);
    }
  }
  return true;
}

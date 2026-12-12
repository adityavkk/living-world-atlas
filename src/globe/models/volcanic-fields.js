import { addCyl, addTree } from './primitives.js';
import { drawSurface } from './alpine-terrain.js';
import { siteProportions } from './site-forms.js';
import { waterside } from './waterside-parts.js';
import { mammal } from './forest-fauna.js';

// Centre, two radii, rise, relative rim radius and crater floor. A densely
// wooded dome, a breached caldera and a stratovolcano use the same continuous
// height field so their fans, saddles and shorelines meet without seams.
const sites = {
  Cameroon: ['coast',[-23,-39,130,95,106,.1],[48,-26,81,85,66,.07]],
  'Pico do Fogo': ['ash',[-22,-22,122,107,65,.7,'basalt'],[28,-12,80,81,125,.1]],
  'Emi Koussi': ['sahara',[-5,-4,143,125,68,.51,'adobe'],[15,-8,36,33,35,.54,'sandLight']],
  Karthala: ['forest',[6,-16,143,121,101,.34,'basalt'],[-28,-11,42,40,58,.41]],
  Arenal: ['jungle',[0,-19,128,120,146,.072],[-75,-48,58,70,41,.1]],
  'Ardoukôba': ['rift',[-35,-24,88,83,45,.43],[37,-46,88,63,31,.21]],
  'Virunga National': ['rain',[-21,-21,112,102,148,.30,'lavaEmber'],[69,-55,75,69,79,.18]],
  'Santa Ana': ['forest',[3,-13,137,116,107,.47,'turquoise']],
  Coatepeque: ['forest',[-8,-4,143,124,59,.7,'glacierDeep'],[71,-73,50,45,72,.11]],
  'Grand Etang': ['cloud',[-7,0,136,126,72,.59,'oceanDeep'],[-66,-58,65,58,86,.17]],
  'Atitlán': ['forest',[0,9,143,119,43,.74,'oceanDeep'],[-69,-44,72,78,104,.10],
    [16,-74,70,66,84,.12],[76,-46,70,67,124,.08]],
  Pacaya: ['ash',[-30,-21,108,97,127,.13,'lavaEmber'],[61,-18,82,93,65,.19]],
  Etna: ['sicily',[-18,-33,129,112,121,.12,'lavaEmber'],[48,-37,80,65,66,.16],[45,15,41,48,36,.23]],
  Tongariro: ['tundra',[-44,-43,98,101,116,.18],[45,-56,91,73,89,.24],
    [32,29,62,63,45,.48,'turquoise'],[-45,60,51,42,32,.45,'glacierDeep']],
  Ometepe: ['island',[-57,-14,85,74,99,.085],[59,14,79,64,70,.26,'emerald']],
  Masaya: ['ash',[0,-6,139,124,81,.48,'lavaEmber'],[-74,-60,62,60,72,.24]],
  Paektu: ['snow',[0,-4,144,133,92,.56,'oceanDeep']],
  'Barú': ['cloud',[11,-16,126,118,111,.23],[-69,-41,77,83,74,.19],[61,-56,72,73,79,.18]],
  Rabaul: ['bay',[-46,-44,91,76,74,.32,'craterScorch'],[57,-57,74,67,48,.24],[84,1,51,49,33,.2]],
  Mayon: ['jungle',[-4,-17,136,120,157,.05]],
  'Sete Cidades': ['meadow',[-2,-3,145,127,67,.68,'oceanDeep']],
  'Volcanoes National Park (Virunga': ['cloud',[-96,-24,50,73,58,.18],[-56,-55,62,76,86,.12],
    [-9,-32,76,94,120,.11],[44,-56,57,76,98,.15],[87,-29,58,65,72,.18]],
  Liamuiga: ['cloud',[3,-9,133,119,123,.31,'emerald']],
  'La Soufrière': ['forest',[-23,-25,118,105,118,.31,'basalt'],[49,3,83,99,73,.12]],
  Jeju: ['island',[-42,-30,97,93,93,.19,'turquoise'],[76,33,49,42,45,.49,'emerald']],
  Teide: ['tundra',[0,-23,141,119,72,.57,'volcanicAsh'],[-17,-29,94,93,131,.09]],
  'Jebel Marra': ['upland',[0,-5,141,128,89,.67,'steppeGrass'],
    [-31,-4,45,52,46,.58,'turquoise'],[35,-1,37,42,48,.58,'oceanDeep']],
  Ngorongoro: ['savanna',[0,-2,144,132,58,.73,'savannaGrass']],
  'Hawaiʻi': ['basalt',[0,-16,141,122,68,.54,'basalt'],[19,6,74,64,51,.46,'lavaEmber']],
  Yasur: ['ash',[-9,-15,138,121,102,.37,'lavaEmber']]
};

const {sin,cos,hypot,atan2,max,min,abs,PI}=Math;
const smooth=t=>t<=0 ? 0 : t>=1 ? 1 : t*t*(3-2*t);

export function volcanoPeak(ctx, {landmark=ctx.landmark,form=0,variant}={}) {
  const id=Object.keys(sites).find(name=>landmark?.name.includes(name)) ||
    (variant==='caldera'?'Coatepeque':variant==='quiet'?'Liamuiga':'Yasur');
  const [habitat,...vents]=sites[id];
  const sea=['bay','coast','rift','island'].includes(habitat);
  const green=['jungle','cloud','forest','island','rain','coast','meadow'].includes(habitat);
  const ice=habitat==='snow', arid=habitat==='sahara'||habitat==='tundra';
  const base=sea?'oceanDeep':green?'emerald':ice?'olive':arid?'adobe':
    habitat==='savanna'?'savannaGrass':['sicily','upland'].includes(habitat)?'olive':'basalt';
  const phase=id.charCodeAt(0)*.38+id.length*1.93;
  const n=ctx.hi?76:36;
  const scale=1/siteProportions('volcano_peak',form).rise;
  const height=h=>(12+h*scale);
  addCyl(ctx,.145,.15,.012,ctx.hi?36:20,base);
  const ash=id==='Mayon' || id==='Arenal' ? 0.24:1;
  function field(x,z) {
    const range=hypot(x,z);
    const wave=sin(x*.061+phase+cos(z*.096))+.38*cos(z*.16+x*.11)+.25*sin(z*.29-x*.22);
    let h=sea?-4:0, floor=null, relative=0, scour=0;
    for(const [cx,cz,w,d,rise,mouth,bed='craterScorch'] of vents) {
      const u=(x-cx)/w,v=(z-cz)/d;
      const a=atan2(v,u), r=hypot(u,v);
      if(r>1.2) continue;
      const ridge=a+.13*sin(4*r+phase)+.04*wave;
      const groove=sin(11*ridge+phase)+.51*cos(17*ridge)+.33*sin(25*a+6*r);
      const broad=mouth>.41, notch=max(0,sin(a))**2;
      const rim=mouth*(1+ash*(.044*sin(a*5+phase)+.025*sin(11*a)));
      const summit=broad ? (1-.52*notch+.13*sin(3*a+phase)+.051*groove) :
        1+ash*(.037*groove+.035*cos(4*a)-.19*notch*min(1,mouth*4));
      const toe=1+ash*(.053*sin(4*a+phase)+.039*groove);
      const t=max(0,min(1,(r-rim)/(toe-rim)));
      // A nested vent must clear the wider crater floor around it.
      const deriba=id==='Jebel Marra' && (bed==='turquoise'||bed==='oceanDeep');
      const shelf=deriba ? .53 : bed==='lavaEmber' ? (broad ? .39 : .73) : broad ? .26 : .66;
      const wall=smooth((r/rim-.74)/.26);
      const inner=r<=rim;
      let level;
      if(inner) {
        level=rise*(shelf+(max(summit,shelf+.05)-shelf)*wall);
      } else {
        // Concave talus slopes pass from eroded ribs into a low, broad
        // apron. The packed snow and green shoulders follow the drainage.
        const skirt=(1-t)**(broad?1.12:1.42);
        const rib=sin(PI*t)**.86*(.064*groove+.035*wave)*ash;
        level=rise*max(0,skirt*max(shelf+.05,summit)+rib);
        if(sea&&t<1) level+=smooth((1-t)*4)*(3+wave);
      }
      if(level>h && r<toe) {
        h=level;
        relative=level/rise;
        scour=groove;
        floor=inner&&r<rim*.77?bed:null;
      }
    }
    const fade=1-smooth((range-121)/23);
    const y=height(h*fade-2*(1-fade))-.6*(1-smooth(h/2));
    let mat=floor;
    if(mat && id==='Sete Cidades') mat=abs(x-0.15*z)<3?'olive':x>0.15*z?'turquoise':'oceanDeep';
    if(mat && id==='Ngorongoro' && hypot((x+31)/33,(z-11)/18)<1) mat='turquoise';
    if(!mat){
      if(ice && h>48+wave*9+scour*5 || id==='Teide' && h>113+scour*4) mat='snow';
      else if(habitat==='rift') mat=abs(x-.31*z+7*sin(z*.065))<7?'craterScorch':wave>0?'basalt':'volcanicAsh';
      else if(habitat==='sahara') mat=relative>.68?'roseStone':wave>-.2?'adobe':'sandstone';
      else if(habitat==='savanna') mat=relative>.39?'olive':'savannaGrass';
      else if(habitat==='upland' && relative<.56) mat=wave>.1?'olive':'steppeGrass';
      else if(habitat==='sicily' && relative<.26) mat=wave>0?'olive':'steppeGrass';
      else if(sea && h<4.3) mat=habitat==='bay'?'basalt':'sandLight';
      else if(green && relative<(habitat==='cloud'?1.08:habitat==='jungle'?.59:.77)+.09*scour)
        mat=wave<-.52?'forestDark':wave+.4*scour<.46?'emerald':habitat==='meadow'?'olive':'emeraldLt';
      else if(ice&&h<17) mat='olive';
      else if((id==='Pacaya'||id==='Hawaiʻi') && h>8 && z>0 && abs(x-vents[0][0]-13*sin(z*.093))<2.6) mat='lavaEmber';
      else mat=wave+.6*scour<-.58?'volcanicAsh':scour>.92?'granite':'basalt';
    }
    return [y,mat];
  }
  const grid=[];
  for(let i=0;i<=n;i++){
    const x=284*(i/n-.5), edge=Math.sqrt(144**2-x*x), col=[];
    for(let j=0;j<=n;j++) {
      const z=edge*(2*j/n-1);
      col.push([x,field(x,z)[0],z]);
    }
    grid.push(col);
  }
  drawSurface(ctx,'volcanic_'+id+n,grid,(x,y,z)=>field(x,z)[1],.34);
  const p=waterside(ctx);
  const level=(x,z)=>max(12.3,field(x,z)[0]);
  let count=0;
  const target=ctx.hi?34:14;
  for(let i=0;i<320&&count<target;i++){
    const a=phase+2.4*i,r=26+99*((i*0.371)%1);
    const col=grid[Math.round((r*cos(a)/284+.5)*n)];
    const [x,y,z,,up]=col[Math.round((r*sin(a)/col.at(-1)[2]+1)*n/2)];
    if(y<12.2||up<.46||y>height(43)||hypot(x,z)>123) continue;
    const mat=field(x,z)[1];
    if(/turquoise|oceanDeep|glacierDeep|lavaEmber|craterScorch/.test(mat)) continue;
    if(green || ice || habitat==='sicily'||habitat==='savanna'){
      if(habitat==='savanna'&&count>=7||ice&&y>22)continue;
      const kind=ice?'pine':habitat==='sicily'?'cypress':habitat==='savanna'?'acacia':
        sea&&i%3===0?'palm':'tropical';
      addTree(ctx,kind,x/1000,(y-1.8)/1000,z/1000,.20+.12*(1+sin(i*5.7)));
    }else p.rock(x,z,y-1,3+2*cos(i),4+sin(i),3+sin(i),arid?'roseStone':'granite');
    count++;
  }
  accents(ctx,p,id,level,height);
}

// Secondary features on the lower slopes keep the island, ash plain and
// valley legible at the same distance as the summit.
function accents(ctx,p,id,level,height) {
  function village(x,z,n) {
    for(let i=0;i<n;i++){
      const u=x+12*i,v=z+7*sin(i*4),y=level(u,v);
      p.slab(u,v,y-3,9,7,10,i%2?'whitewash':'travertine');
      p.roof(u,v,y+7,11,9,4,'terracotta');
      p.slab(u,v+3.5,y+2,3,1,4,'windowAmber');
    }
  }
  switch(id) {
    case 'Etna': {
      // A Doric colonnade and stepped stylobate on the lower terrace.
      const y=level(5,87);
      p.slab(5,87,10,65,30,y-6,'sandstone');
      p.slab(5,87,y+4,61,27,2.4,'travertine');
      for(const s of [-1,1]) {
        for(let j=-3;j<=3;j++) p.round(5+j*8.6,87+s*10,y+6,1.76,16,'travertineLt',2.2);
        for(let j=-1;j<=1;j++)p.round(5+26*s,87+j*5,y+6,1.76,16,'travertineLt',2.2);
      }
      p.slab(5,87,y+22,59,25,3.3,'sandstone');
      p.roof(5,87,y+25,60,26,6,'travertine');
      village(-79,68,3);
      break;
    }
    case 'Atitlán': {
      village(-36,88,6);
      const start=ctx.group.children.length;
      p.canoe(18,48,12);
      for(const mesh of ctx.group.children.slice(start)) mesh.position.y+=(level(18,48)-12)/1000;
      break;
    }
    case 'Pico do Fogo':
      village(-86,49,4);
      for(let j=0;j<4;j++)for(let i=0;i<7;i++){
        const x=-34+9*i,z=71+8*j+5*cos(i*.7),y=level(x,z);
        p.rock(x,z,y,5,3.5,2,'basalt');
        p.oval(x,z,y+2.1,3.8,2.7,2.2,'olive');
      }
      break;
    case 'Ometepe':
      p.canoe(-16,85,18,'vermilion');
      break;
    case 'Rabaul':
      p.canoe(23,71,23);
      break;
    case 'Arenal': {
      for(let i=0;i<3;i++) {
        const x=-45+i*29,z=90+7*sin(i*3.7),y=level(x,z);
        p.rock(x,z,y,20,14,4,'granite');
        p.oval(x,z,y+3,15,10,1.6,'turquoise');
      }
      break;
    }
    case 'Virunga National':case 'Volcanoes National Park (Virunga':
      mammal(p,'gorilla',-26,87,level(-26,87),.63);
      break;
    case 'Ngorongoro':
      mammal(p,'elephant',28,21,height(58*.26),.57);
      mammal(p,'elephant',54,12,height(58*.26),.35);
      break;
    case 'Sete Cidades':
      p.slab(0,0,height(67*.26),4,134,1.9,'limestone',.149);
      break;
  }
}

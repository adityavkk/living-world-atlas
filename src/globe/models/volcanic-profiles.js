import { addCyl } from './primitives.js';
import { drawSurface } from './alpine-terrain.js';
import { waterside } from './waterside-parts.js';
import { mammal } from './forest-fauna.js';

const {sin,cos,exp,sqrt,abs,min,max,hypot,atan2,floor}=Math;
const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
const hill=(x,z)=>exp(-x*x-z*z);

// The grid follows the perimeter. Use the same triangle diagonal as
// drawSurface when seating small features on the ravines and shoulders.
export function profileSurface(ctx,id,field,finish,level=12) {
  const n=ctx.hi?72:36,grid=[];
  for(let i=0;i<=n;i++) {
    const x=284*(i/n-.5),w=sqrt(144**2-x*x),col=[];
    for(let j=0;j<=n;j++) {
      const z=w*(2*j/n-1),fade=smooth((141+2*sin(.11*x)*cos(.14*z)-hypot(x,z))/23);
      col.push([x,level-1.8+(1.8+field(x,z))*fade,z]);
    }
    grid.push(col);
  }
  drawSurface(ctx,'atlasProfile'+id+n,grid,finish,.23);
  return (x,z)=>{
    const u=(x/284+.5)*n,i=max(0,min(n-1,floor(u))),t=u-i;
    const w=(1-t)*grid[i][n][2]+t*grid[i+1][n][2];
    const v=(z/w+1)*n/2,j=max(0,min(n-1,floor(v))),r=v-j;
    const a=grid[i][j][1],b=grid[i][j+1][1],c=grid[i+1][j][1],d=grid[i+1][j+1][1];
    if(abs(a-d)<abs(b-c))return r>t?a+(b-a)*r+(d-b)*t:a+(c-a)*t+(d-c)*r;
    return t+r<1?a+(c-a)*t+(b-a)*r:d+(b-d)*(1-t)+(c-d)*(1-r);
  };
}

const cones=[
  [/liamuiga/i,'liamuiga'],[/nevis peak/i,'nevis'],[/la soufri/i,'soufriere'],
  [/morne seychellois/i,'mahe'],[/volcanoes national park \(virunga/i,'virunga'],
  [/pico basil[ée]/i,'bioko'],[/mount cameroon/i,'fako'],[/gros piton/i,'pitons']
];

// Karisimbi through Muhabura. The lower foreground cones have notched
// rims and share a saddle with the higher mountain range behind them.
const chain=[[-95,-30,47,53,80],[-47,-52,55,58,119],[-10,-13,46,57,84],
  [41,-48,46,54,96],[87,-14,52,65,104]];

export function volcanicProfileId(landmark) {
  return cones.find(([re])=>re.test(landmark?.name))?.[1];
}

export function volcanicProfile(ctx) {
  const id=volcanicProfileId(ctx.landmark);
  if(!id)return false;
  const p=waterside(ctx),island=['mahe','bioko','fako','pitons'].includes(id);
  ctx.palette={};
  addCyl(ctx,.145,.15,.012,ctx.hi?40:22,island?'turquoise':'emerald');
  const wave=(x,z)=>sin(.089*x+.036*z)+.51*cos(.142*z-.048*x)+.35*sin(.211*x+.16*z);
  function terrain(x,z) {
    const n=wave(x,z),u=x+13,v=z+20,a=atan2(v,u),r=hypot(u,v);
    const flutes=cos(7*a+.022*r)+.47*sin(15*a-.031*r)+.18*sin(a*27);
    switch(id) {
      case 'virunga': {
        let h=0;
        for(const [cx,cz,w,d,rise] of chain) {
          const b=atan2(z-cz,x-cx),t=hypot((x-cx)/w,(z-cz)/d);
          const rib=sin(6*b+.85*t)+.42*sin(b*13-2*t);
          const flank=max(0,1-abs(t-.11)*.91+.052*rib*smooth(t*4));
          h=max(h,rise*flank**1.43*(.88+.12*smooth(t/.13)));
        }
        return 7+h+(1.6*n+5*sin(x*.04+z*.06))*smooth((52-z)/35);
      }
      case 'mahe': {
        const ridge=98*hill((x+22)/53,(z+32-.21*x)/50)+55*hill((x-52)/42,(z+10)/47);
        const spur=39*hill((x+78)/32,(z-14)/62)+28*hill((x-62)/34,(z-48)/51);
        return ridge+spur+11*hill(x/114,(z+18)/88)+n*(2+.07*ridge)-6;
      }
      case 'pitons': {
        const cone=(x,z,w)=>max(0,1-hypot(x,z)/w)**1.36;
        return max(136*cone(x+43,z+19,78),113*cone(x-57,z+41,61))+
          27*hill(x/89,(z+45)/42)+n*2-4;
      }
      case 'bioko':case 'fako': {
        const ridge=id==='fako'?83*hill((x+31)/99,(z+46+.37*x)/50):
          116*hill((x-17)/63,(z+36)/61);
        return ridge+21*hill(x/110,z/85)+n*(2+.04*ridge)-6;
      }
      case 'nevis': {
        // A rounded cloud-forest dome, with ravines descending towards
        // the old cane fields and the deep cleft of the upper crater.
        const dome=121*hill((x-11)/58,(z+21)/65);
        return 4+dome*(1+.064*flutes*smooth(r/42))-19*hill((x-17)/10,(z+18)/15)
          +23*hill((x+57)/41,(z+21)/69)+1.6*n;
      }
      default: {
        const ash=id==='soufriere';
        const radius=ash?40:50,rad=hypot(u,v*1.13);
        const t=rad/(radius+2.4*sin(4*a)+1.8*cos(7*a));
        const breach=(ash?.46:.49)*smooth((sin(a)+.05)/1.05);
        const rim=(ash?107:97)*(1-breach+.063*cos(3*a)+.033*flutes);
        const floor=ash?36+14*hill((x+26)/13,(z+21)/18)+n:32+1.4*n;
        const apron=7+29*hill((x-65)/38,(z+18)/65);
        if(t<1)return floor+(rim-floor)*smooth((t-.62)/.38);
        const distance=(t-1)*radius;
        return apron+(rim-apron)*exp(-distance/37)+
          (flutes*6+2*n)*smooth(distance/18)*smooth((105-distance)/55);
      }
    }
  }
  function paint(x,y,z,up) {
    const n=wave(x,z);
    if(island&&y<17)return id==='fako'?'basalt':'sandLight';
    if(id==='soufriere'&&(y>58+n*8||hypot(x+13,z+20)<37))return y>91?'basalt':n<0?'volcanicAsh':'granite';
    if(id==='liamuiga'&&hypot(x+13,(z+20)*1.13)<32)return 'olive';
    if(id==='nevis' && y>110 && up<.53)return 'granite';
    if(id==='mahe' && y>50 && (up<.45||n<-.72))return n<-.8?'graniteLt':'granite';
    if(id==='fako'&&y>71)return n<.23?'basalt':'volcanicAsh';
    if(id==='virunga'&&z>49)return sin(.12*x+z*.033)*cos(.17*z-x*.025)>0?'olive':'emeraldLt';
    return up<.44||n<-.83?'forestDark':n>.77?'emeraldLt':'emerald';
  }
  const ground=profileSurface(ctx,id,terrain,paint);
  for(let i=0;i<(ctx.hi?162:68);i++){
    const a=2.4*i,r=30+96*((i*.383)%1),x=cos(a)*r,z=sin(a)*r,y=ground(x,z);
    if(y<17||y>94||id==='soufriere'&&y>53||id==='virunga'&&z>49&&abs(x)<46)continue;
    if(island&&y<23&&i%3===1)p.tree(x,z,y-2,'palm',.27);
    else if(i%5===0)p.tree(x,z,y-2,'tropical',.22+.06*cos(i));
    else p.rock(x,z,y-1,4+sin(a),5,4+cos(i),i%3?'emerald':'forestDark');
  }
  if(id==='virunga'){
    mammal(p,'gorilla',-17,76,ground(-17,76),.67);
    mammal(p,'gorilla',16,83,ground(16,83),-.38);
  }
  if(id==='nevis'||id==='bioko'){
    for(let i=0;i<5;i++) {
      const x=-41+i*17,z=85+7*cos(i*3.4),y=ground(x,z);
      p.slab(x,z,y-4,13,10,12,'whitewash');p.roof(x,z,y+8,15,12,6,'terracottaDk');
      p.slab(x,z+5,y+1,4,1,6,'woodDark');
    }
    if(id==='nevis'){
      const y=ground(-64,62);
      p.round(-64,62,y-6,8,30,'graniteLt',13);
      p.round(-64,62,y+23,8.8,2,'limestone');
      p.slab(-64,72,y,5,3,10,'archShadow');
    }
  }
  if(id==='mahe'||id==='pitons'||id==='fako'){
    p.canoe(-9,104,18,'vermilion');
    for(let i=0;i<12;i++){
      const x=48+i*5,z=63+12*sin(i*2.7);
      p.rock(x,z,max(11,ground(x,z))-1,8,6,5+i%4,'graniteLt');
    }
  }
  if(id==='soufriere')for(let i=0;i<29;i++) {
    const x=36+54*sin(i*5),z=64+14*cos(i*4),y=ground(x,z);
    p.truss([x,z,y-2],[x+2*sin(i),z+3,y+15+4*cos(i)],.7,.45,'olive');
    p.oval(x,z+1,y+13,2,2,6,'emerald');
  }
  return true;
}

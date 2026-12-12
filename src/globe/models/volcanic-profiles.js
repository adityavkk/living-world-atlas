import { Color, Float32BufferAttribute } from 'three';
import { addCyl } from './primitives.js';
import { drawSurface } from './alpine-terrain.js';
import { waterside } from './waterside-parts.js';
import { mammal } from './forest-fauna.js';

const {sin,cos,exp,sqrt,abs,min,max,hypot,atan2,floor}=Math;
const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
const hill=(x,z)=>exp(-x*x-z*z);

// Continuous elevation and slope tints keep long cliff faces free of
// hard triangle-sized color changes. The neutral finishes supply grain.
const tints={
  rum:[0xd79157,0xa85234,0xe19561],
  alma:[0xc6a175,0x8c6252,0xb49283],
  pitons:[0x618c48,0x205441,0x736e58],
  virunga:[0x729453,0x265c40,0x756d60]
};
export function tintSurface(geometry,id) {
  if(geometry.attributes.color)return;
  const [base,wall,crest]=tints[id].map(c=>new Color(c)),c=new Color();
  const {position,normal}=geometry.attributes;
  const color=new Float32BufferAttribute(new Float32Array(position.count*3),3);
  for(let i=0;i<position.count;i++){
    const x=1000*position.getX(i),y=1000*position.getY(i),z=1000*position.getZ(i);
    const slope=1-normal.getY(i);
    const n=sin(.09*x+.06*z)+.5*cos(.24*z-.13*x);
    if(id==='rum'){
      const bed=y+.07*x+.62*n;
      c.copy(base).lerp(wall,smooth((y-20)/10))
        .lerp(crest,.42*smooth((bed-61)/42)+.11*sin(.25*bed)+.23+.065*cos(.87*bed));
    }else if(id==='alma'){
      c.copy(base).lerp(wall,smooth((y-34)/34)).lerp(crest,smooth((y-66+5*n)/26));
    }else{
      c.copy(base).lerp(wall,smooth((y-13)/37)*.72+.23*slope);
      const exposed=id==='pitons'?smooth((slope-.66)/.17):smooth((y-74+5*n)/36);
      c.lerp(crest,exposed*.83);
    }
    c.multiplyScalar(1+.05*n);
    color.setXYZ(i,c.r,c.g,c.b);
  }
  geometry.setAttribute('color',color);
}

// The grid follows the perimeter. Use the same triangle diagonal as
// drawSurface when seating small features on the ravines and shoulders.
export function profileSurface(ctx,id,field,finish,level=12) {
  const detailed=!!tints[id];
  const n=ctx.hi?(detailed?128:72):36,grid=[];
  for(let i=0;i<=n;i++) {
    const x=284*(i/n-.5),w=sqrt(144**2-x*x),col=[];
    for(let j=0;j<=n;j++) {
      const z=w*(2*j/n-1),fade=smooth((141+2*sin(.11*x)*cos(.14*z)-hypot(x,z))/23);
      col.push([x,level-1.8+(1.8+field(x,z))*fade,z]);
    }
    grid.push(col);
  }
  const start=ctx.group.children.length;
  drawSurface(ctx,'atlasProfile'+id+n,grid,finish,detailed?.12:.23);
  if(detailed)for(const mesh of ctx.group.children.slice(start)){
    if(mesh.material.name==='bedrock'||mesh.material.name==='scrub')tintSurface(mesh.geometry,id);
  }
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
const chain=[[-93,-14,68,75,46,.16],[-54,-58,88,81,90,.16],[-9,-4,87,70,57,.27],
  [24,-77,73,59,64,.19],[72,-25,77,90,76,.21]];

// A broad, ribbed apron surrounds each summit. The windward lip
// drops into the crater, exposing its inner wall from the valley.
function virunga(x,z) {
  let h=0;
  for(const [cx,cz,w,d,rise,rim] of chain) {
    const u=(x-cx)/w,v=(z-cz)/d,b=atan2(v,u),t=hypot(u,v);
    const rib=sin(6*b+.85*t)+.5*sin(b*13-2*t)+.23*cos(23*b+t);
    const r=t*(1+(.03+.054*smooth((t-rim)/.36))*rib+.052*cos(3*b));
    const crest=1+(.024*sin(3*b+cx)-.048*sin(b))*smooth(t/rim);
    const flank=crest*max(0,1-max(0,r-rim))**1.62;
    const bowl=(.65-1.2*rim)*.46*smooth((rim-r)/(.62*rim));
    const height=rise*(flank-bowl)*(.91+.09*smooth(t/rim));
    const join=max(0,10-abs(h-height));
    h=max(h,height)+join*join/40;
  }
  const spurs=17*hill((x+72)/29,(z-41)/56)+13*hill((x-66)/38,(z-52)/48);
  return 5+h+spurs+12*hill(x/112,(z+34)/68);
}

// The two lava domes have different crest lengths and leaning axes.
// Buttresses fan apart down the seaward cliffs.
function piton(x,z,w,d,lean) {
  const u=(x+lean*z)/w,v=z/d,r=hypot(u,v),a=atan2(v,u);
  const ribs=.09*sin(4*a+r)+.055*sin(9*a-r*2)+.035*cos(16*a+r);
  const radius=r*(1+ribs)+.08*sin(5*u+v)*sin(4*v);
  return max(0,1-radius**1.64)**2.12;
}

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
      case 'virunga': return virunga(x,z)+n*1.3*smooth((65-z)/36);
      case 'mahe': {
        const ridge=98*hill((x+22)/53,(z+32-.21*x)/50)+55*hill((x-52)/42,(z+10)/47);
        const spur=39*hill((x+78)/32,(z-14)/62)+28*hill((x-62)/34,(z-48)/51);
        return ridge+spur+11*hill(x/114,(z+18)/88)+n*(2+.07*ridge)-6;
      }
      case 'pitons': {
        const gros=114*piton(x+48,z+18,79,68,.36);
        const petit=106*piton(x-59,z+38,49,68,-.28);
        const shoulder=53*piton(x+76,z-6,57,54,.24)+39*piton(x-79,z+9,43,62,-.2);
        const forest=28*hill(x/99,(z+49)/48)+17*hill((x+57)/50,(z-13)/51);
        return hypot(gros,petit,shoulder)+forest-6+n*1.5;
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
    if(id==='virunga'||id==='pitons')return 'scrub';
    return up<.44||n<-.83?'forestDark':n>.77?'emeraldLt':'emerald';
  }
  const ground=profileSurface(ctx,id,terrain,paint);
  if(id==='virunga'){
    // Montane forest fades into heath below the rims. Keep a small
    // clearing between the two spurs at the edge of the bamboo belt.
    for(let i=0;i<(ctx.hi?500:110);i++){
      const r=127*sqrt((i+.5)/(ctx.hi?500:110)),a=2.4*i;
      const x=r*cos(a)+3*sin(i*9),z=r*sin(a)+2*cos(i*7),y=ground(x,z);
      if(y<17||y>61+9*sin(.08*x)||hypot(x*.88,z-79)<24||z>83&&abs(x)<27)continue;
      if(abs(ground(x,z+2)-y)>2.6)continue;
      const size=.76+.23*sin(i*19);
      if(i%4===0)p.tree(x,z,y-1.6,'tropical',.3*size);
      else p.rock(x,z,y-.6,4*size,4*size,6*size,i%3?'forestDark':'emerald');
    }
    mammal(p,'gorilla',-10,77,ground(-10,77),.36);
    mammal(p,'gorilla',9,82,ground(9,82),-.21);
    return true;
  }
  for(let i=0;i<(ctx.hi?162:68);i++){
    const a=2.4*i,r=30+96*((i*.383)%1),x=cos(a)*r,z=sin(a)*r,y=ground(x,z);
    if(id==='pitons'&&(y>58||abs(ground(x,z+2)-y)>2))continue;
    if(y<17||y>94||id==='soufriere'&&y>53)continue;
    if(island&&y<23&&i%3===1)p.tree(x,z,y-2,'palm',.27);
    else if(i%5===0)p.tree(x,z,y-2,'tropical',.22+.06*cos(i));
    else p.rock(x,z,y-1,4+sin(a),5,4+cos(i),i%3?'emerald':'forestDark');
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
    if(id!=='pitons')for(let i=0;i<12;i++){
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

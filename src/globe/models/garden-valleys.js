import { BufferGeometry, Color, Float32BufferAttribute, MathUtils } from 'three';
import { addBox, addCyl, addDome, addPoly, addStrut, addTree, attachMesh } from './primitives.js';

const { sin, cos, PI, abs, hypot, min, max } = Math;
const flowers = [0xe43349,0xff8876,0xffbd21,0xffdf47,0xe94b84,0xc62a56,0xdbcaef,0x8964db,0xfdf3d5,0xf85623];
export const river = x => .033 + .047*sin(x*16) + .13*sin(x*5)*min(1,x*x*4);

export const benchHeight = (side,i) => .017 + (side<0 ? .0105 : .006)*i;

const {lerp,smoothstep}=MathUtils;
const bank=(x,side)=>river(x)+side*.033;
const spacing=(x,side)=>.016+.0025*sin(21*x+side);
function plot(x,side,row,estate=false) {
  const z=estate?-.067:bank(x,side)+side*spacing(x,side)*(row+.55);
  return {x,z,side,row,estate,y:benchHeight(side,row),w:estate?.077:.033,d:estate?.035:.02};
}

// The buildings lie wholly on one bench, including the cellars and
// forecourts. Each cut fans back into the adjacent contours on either side.
export const douroPlots=[
  plot(.018,-1,5,true),
  plot(-.165,-1,4),plot(.193,-1,3),plot(-.352,-1,5),plot(.31,-1,7),
  plot(-.516,-1,8),plot(.526,-1,4),
  plot(-.191,1,4),plot(.174,1,5),plot(-.368,1,6),plot(.39,1,3),
  plot(-.541,1,5),plot(.531,1,8)
];
const reach=p=>p.w/2+(p.estate?.046:.026);
export function douroSection(x,side) {
  const origin=bank(x,side),step=spacing(x,side);
  const plot=douroPlots.find(p=>p.side===side && abs(x-p.x)<reach(p));
  if(!plot)return {origin,step,row:0,front:0,back:step};
  const {row,w,d,z,estate}=plot;
  const blend=1-smoothstep(abs(x-plot.x),w/2+.004,reach(plot));
  const half=d/2+(estate?.006:.004);
  const start=max(row*.004,side*(z-origin)-half);
  const front=lerp(step*row,start,blend);
  const back=lerp(step*(row+1),start+half*2,blend);
  return {origin,step,row,front,back};
}

function contour({step,row,front,back},i) {
  if(i<row)return i*front/row;
  if(i<row+1)return lerp(front,back,i-row);
  return lerp(back+(i-row-1)*step,i*step,smoothstep(i,row+1,row+10));
}
export function bench(x,side,i) {
  const section=douroSection(x,side);
  return section.origin+side*contour(section,i);
}

// Three switchbacks connect the yard to the lower vineyard. Each turning
// point joins two adjacent terraces at exactly the same height.
export function driveway(side,row,x) {
  return side<0 && row>=2 && row<=5 && x>=.058 && x<=.138;
}
export function terraceY(x,side,i) {
  if(side>0 || i<3 || i>5)return benchHeight(side,i);
  const t=smoothstep(x,.061,.133);
  const drop=i%2?t*(1-smoothstep(x,.139,.166)):(1-t)*smoothstep(x,.036,.06);
  return benchHeight(side,i-drop);
}

function vineyard(face,detailed,panorama) {
  const extent=panorama?.81:.162;
  const columns=new Set([-extent,extent]);
  for(let j=0;j<extent;j+=j<.24?(detailed?.006:.012):.018) {
    columns.add(j);columns.add(-j);
  }
  // Include all boundaries explicitly even on the low detail mesh.
  for(const p of douroPlots)for(const s of [-1,1]){
    const x=p.x+s*(p.w/2+.004);
    if(abs(x)<extent)columns.add(x);
  }
  const xs=[...columns].sort((a,b)=>a-b).filter((x,i,a)=>!i || x-a[i-1]>.0002);
  const courses=[0x7e6b58,0x937e68,0x8c755f,0x927e6a,0x806e5c,0x907b67];
  for(const side of [-1,1]) {
    const sections=xs.map(x=>douroSection(x,side));
    for(let i=0;i<(panorama?20:14);i++) {
      const points=xs.map((x,j)=>{
        const section=sections[j];
        const edge=section.origin+side*contour(section,i);
        const end=section.origin+side*contour(section,i+1);
        const y=terraceY(x,side,i),base=i?terraceY(x,side,i-1):.011;
        const lip=edge+side*min(.0014,abs(edge-end)*.14);
        return {x,y,base,lip,edge,end};
      });
      for(let j=1;j<points.length;j++){
        const a=points[j-1],b=points[j],x=(a.x+b.x)/2;
        const plot=douroPlots.find(p=>p.side===side && p.row===i && abs(x-p.x)<p.w/2+.006);
        const road=driveway(side,i,x) || (side<0 && i===5 && x>.05 && x<.064);
        const close=detailed && abs(x)<.31+.043*cos(i*54) && i<15;
        const trained=close || (panorama && i<17 && abs(x)<.5+.061*cos(i*31));
        const seed=j*7.47+i*91.3+side;
        function strip(low,high,color,shade=1,skirt=false) {
          const polygon=[low(a),high(a),high(b),low(b)];
          face(color,side>0?polygon:polygon.reverse(),shade,skirt);
        }
        const wall=t=>p=>{
          const f=t+.04*sin(p.x*981+i*32+t*29)*sin(PI*t);
          return [p.x,lerp(p.base,p.y,f),lerp(p.edge,p.lip,f)];
        };
        if(max(a.y-a.base,b.y-b.base)>.000001){
          const count=close?(plot || road?5:3):1;
          for(let k=0;k<count;k++) {
            const key=Math.floor(3+2.93*sin(seed+k*76));
            strip(wall(k/count),wall((k+1)/count),courses[key],.78+.25*k/count+.09*cos(seed+4*k));
          }
        }else strip(wall(0),wall(1),0xc7a16e);
        const soil=(r,h=0)=>p=>[p.x,p.y+h,lerp(p.lip,p.end,r)];
        const soilTone=.96+.05*sin(seed+35);
        strip(soil(0),soil(1),plot?0xd4ba8b:road?0xc7a16e:i===0?0xb4a46b:0x95804b,soilTone,true);
        if(plot)continue;
        if(road) {
          for(const r of [.31,.64])strip(soil(r,.00008),soil(r+.09,.00008),0xaa895f,soilTone);
          continue;
        }
        if(!i)continue;
        const vine=[0x536a34,0x768d3a,0x939a39,0x627637,0x82953e][(i+(x<-.11?2:0))%5];
        for(const r of trained?[.26,.71]:[.46]) {
          const w=trained?.13:.27;
          const top=panorama && trained?.0014:.0027;
          strip(soil(r-w),soil(r,top),vine,soilTone);
          strip(soil(r,top),soil(r+w),vine,soilTone*1.21);
        }
      }
    }
  }
}

// Use the same cross sections for the cutaway and the continuous valley.
// Clip boundary polygons to the round foot only on the turntable.
export function cultivatedLand(dutch, detailed, panorama=false) {
  const positions=[], colors=[], shade=new Color();
  const radius=.1575;
  function face(color,points,light=1,skirt=false) {
    if(!panorama && points.some(([x,,z])=>hypot(x,z)>radius)) {
      for(let i=0;i<40;i++){
        const a=i*PI/20,u=cos(a),v=sin(a);
        const edge=([x,,z])=>x*u+z*v-radius*.9969;
        if(!points.some(p=>edge(p)>0)) continue;
        const clipped=[];
        let p=points.at(-1),d=edge(p);
        for(const q of points) {
          const e=edge(q);
          if((d>0)!==(e>0)) clipped.push(p.map((s,j)=>s+(q[j]-s)*d/(d-e)));
          if(e<=0) clipped.push(q);
          p=q;d=e;
        }
        if(clipped.length<3) return;
        points=clipped;
      }
    }
    if(skirt && !panorama)for(let j=0;j<points.length;j++) {
      const a=points[j],b=points[(j+1)%points.length];
      if(min(hypot(a[0],a[2]),hypot(b[0],b[2]))<.157)continue;
      face(0x79614b,[b,a,[a[0],.0119,a[2]],[b[0],.0119,b[2]]]);
    }
    shade.setHex(color).multiplyScalar(light);
    for(let i=2;i<points.length;i++) {
      positions.push(...points[0],...points[i-1],...points[i]);
      for(let k=0;k<3;k++) colors.push(min(1,shade.r),min(1,shade.g),min(1,shade.b));
    }
  }
  function flat(x0,x1,z0,z1,h,color){
    face(color,[[x0,h,z0],[x0,h,z1],[x1,h,z1],[x1,h,z0]],1,h===.017);
  }
  if(dutch) {
    const extent=panorama?.78:.16;
    for(const side of [-1,1]){
      const lip=.015+side*.019;
      flat(-extent,extent,min(lip,side*extent),max(lip,side*extent),.017,0x749842);
      const wall=[[ -extent,.011,lip],[-extent,.017,lip],[extent,.017,lip],[extent,.011,lip]];
      face(0x78613f,side>0?wall:wall.reverse());
      flat(-extent,extent,lip+side*.005-.003,lip+side*.005+.003,.0173,0xdabf8b);
    }
    const n=panorama?56:12;
    for(let i=-n;i<n;i++) {
      const x=i*.014;
      for(let j=0;j<(panorama?5:2);j++) {
        if(j===1 && abs(x+.007)<.116)continue;
        const z=[.046,-.208,.225,-.418,.445][j];
        const end=[.21,-.016,.425,-.226,.656][j];
        const color=flowers[(Math.floor((i+60)/2)+j*3)%10];
        const rows=detailed && abs(x)<.23 && j<2 ? 3:1;
        for(let row=0;row<rows;row++) {
          const a=x+row*.014/rows+.0005,b=x+(row+1)*.014/rows-.0005;
          const mid=(a+b)/2,h=.0199+.00038*sin(i*36+row);
          face(color,[[a,.017,z],[a,.017,end],[mid,h,end],[mid,h,z]],.84);
          face(color,[[mid,h,z],[mid,h,end],[b,.017,end],[b,.017,z]],1.08);
          face(color,[[a,.017,z],[mid,h,z],[b,.017,z]]);
          face(color,[[a,.017,end],[b,.017,end],[mid,h,end]]);
        }
      }
    }
    // Curved display beds on the garden side of the canal.
    for(let i=0;i<5;i++) for(let j=0;j<24;j++) {
      const p=(step,r)=>[-.048+.061*r*cos(step*PI/12),.0176+.0006*sin((r-.44)*PI/.14),-.081+.056*r*sin(step*PI/12)];
      const r=.44+i*.14;
      face(i===2?0xf1d099:flowers[(i*3+3)%10],[p(j,r),p(j+1,r),p(j+1,r+.125),p(j,r+.125)]);
    }
  } else vineyard(face,detailed,panorama);
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return geometry;
}

function keukenhof(ctx) {
  const x=.034,z=-.05;
  addCyl(ctx,.016,.021,.034,8,'brick',x,.017,z);
  addCyl(ctx,.028,.027,.003,16,'whitewash',x,.049,z);
  addCyl(ctx,.011,.018,.046,8,'agedCedar',x,.052,z);
  addCyl(ctx,.015,.014,.004,12,'forestDark',x,.096,z);
  addDome(ctx,.015,.79,12,5,'pitchTar',x,.099,z);
  addBox(ctx,.009,.016,.003,'forestDark',x,.017,z+.019);
  for(let i=0;i<16;i++) {
    const p=(j,r,y)=>[x+r*cos(j*PI/8),y,z+r*sin(j*PI/8)];
    addStrut(ctx,p(i,.027,.052),p(i,.027,.06),.001,.001,'whitewash');
    addStrut(ctx,p(i,.027,.06),p(i+1,.027,.06),.001,.001,'whitewash');
    if(i%2===0) addStrut(ctx,p(i,.018,.032),p(i,.027,.049),.0017,.0017,'woodDark');
    if(i%4===2) addStrut(ctx,p(i,.017,.065),p(i,.016,.072),.005,.005,'slateRoof');
  }
  addCyl(ctx,.003,.003,.021,8,'woodDark',x,.101,z+.012,PI/2);
  addCyl(ctx,.004,.004,.004,8,'vermilion',x,.101,z+.032,PI/2);
  for(let i=0;i<4;i++){
    const a=.59+i*PI/2;
    const p=(r,s,b=0)=>[x+r*cos(a)-s*sin(a),.101+r*sin(a)+s*cos(a),z+.031+b];
    addStrut(ctx,p(0,0),p(.056,0),.0028,.0028,'pitchTar');
    addStrut(ctx,p(.019,.005),p(.055,.005),.009,.0009,'marbleWarm');
    addStrut(ctx,p(.018,.01),p(.056,.01),.001,.001,'woodDark');
    for(let j=0;j<=6;j++){
      const r=.019+.006*j;
      addStrut(ctx,p(r,-.002,.00065),p(r,.01,.00065),.0007,.0007,'woodWarm');
    }
  }
  for(let i=-4;i<=3;i++){
    const p=(j,s,h)=>[-.042+s,.018+h+.006*cos(j*PI/8),.015+j*.006];
    addStrut(ctx,p(i,0,0),p(i+1,0,0),.016,.002,'woodWarm');
    for(const s of [-.007,.007]){
      addStrut(ctx,p(i,s,0),p(i,s,.006),.001,.001,'whitewash');
      addStrut(ctx,p(i,s,.006),p(i+1,s,.006),.001,.001,'whitewash');
    }
  }
  for(let i=0;i<11;i++) addTree(ctx,i%3?'oak':'sakura',-.087+i*.017,.017,-.088-.019*cos(i*.71),.44+.15*sin(5*i));
  for(const a of [-.093,-.016,.081,.103]) addTree(ctx,'sakura',a,.017,-.033,.39);
  if(ctx.hi) for(let i=-9;i<9;i++)for(let j=0;j<12;j++){
    const a=.014*(i+.17+(j%3)/3),b=.048+.0068*j+.001*cos(i*34);
    if(hypot(a,b)<.154)addPoly(ctx,'icosa',.00155,['gold','coralPink','whitewash','cherryBlossom'][Math.floor((i+10)/2)%4],a,.0202,b,1,1.35,1);
  }
}

function douro(ctx) {
  // All three wings are cut into the same bench, with a narrow plinth
  // of local stone below the stucco and a sheltered gravel court in front.
  const yard=douroPlots[0];
  const floor=yard.y;
  for(const [x,z,w,h] of [[.017,-.067,.036,.024],[-.008,-.069,.014,.016],[.043,-.069,.015,.016]]){
    addBox(ctx,w,h+.001,.021,'whitewash',x,floor-.001,z);
    addBox(ctx,w+.00065,.0024,.0216,'agedCedar',x,floor-.001,z);
    for(const s of [-1,1]) {
      addBox(ctx,w+.003,.0025,.014,'terracotta',x,floor+h+.002,z+s*.0058,s*.51);
      addBox(ctx,w+.002,.001,.0011,'terracottaDk',x,floor+h-.0006,z+s*.011);
      addBox(ctx,.0016,h,.001,'ochrePlaza',x+s*(w/2-.0009),floor,z+.01045);
    }
    addBox(ctx,w+.003,.002,.002,'terracottaDk',x,floor+h+.006,z);
    if(ctx.hi) {
      addBox(ctx,.003,.008,.003,'whitewash',x+w*.29,floor+h+.002,z-.003);
      addBox(ctx,.004,.001,.004,'terracottaDk',x+w*.29,floor+h+.01,z-.003);
      for(const s of [-1,1]){
        addBox(ctx,w-.003,.001,.0009,'slateBlue',x,floor+.0015,z+s*.0108);
        for(let j=-1;j<=1;j++)addBox(ctx,.001,.006,.0037,'forestDark',x+s*w/2,floor+.004,z+j*.006);
      }
    }
    for(let i=-1;i<=1;i++){
      const a=x+w*i*.29;
      const door=!i && h>.02;
      for(const s of [-1,1]) {
        const d=z+s*.0107;
        addBox(ctx,door?.005:.003,.008,.001,'forestDark',a,floor+(door?0:.003),d);
        if(h>.02){
          addBox(ctx,.006,.008,.001,'ochrePlaza',a,floor+.013,d);
          addBox(ctx,.004,.006,.001,'windowAmber',a,floor+.014,d+s*.0003);
          if(ctx.hi) {
            addBox(ctx,.0068,.0008,.0016,'limestone',a,floor+.0128,d);
            addBox(ctx,.0005,.006,.0006,'woodWarm',a,floor+.014,d+s*.0008);
          }
        }
      }
    }
  }
  for(const a of [-.019,.055])for(let i=0;i<3;i++)addTree(ctx,'cypress',a,floor-.0006,-.052-i*.013,.3+.045*i);
  if(ctx.hi){
    for(const a of [-.017,.053]){
      addBox(ctx,.003,.005,.003,'limestone',a,floor-.0005,-.047);
      addBox(ctx,.0038,.001,.0038,'terracotta',a,floor+.0045,-.047);
    }
    for(let i=0;i<8;i++) {
      const a=-.014+i*.009;
      if(abs(a-.017)<.008)continue;
      addPoly(ctx,'icosa',.0027,'olive',a,floor+.001,-.049,1.45,.85,1);
      addPoly(ctx,'icosa',.0012,'coralPink',a,floor+.003,-.049,1.2,.76,.95);
    }
  }
  // Rabelo carrying casks downriver, with its square sail and long steering oar.
  const x=-.031,z=river(x);
  const p=(u,h,v=0)=>[x+u,.012+h,z+v+.63*u];
  addPoly(ctx,'icosa',.009,'woodDark',x,.014,z,3.45,.57,1,-.56);
  for(const s of [-1,1]){
    addStrut(ctx,p(.013,.004,s*.004),p(.027,.011),.003,.003,'woodWarm');
    addStrut(ctx,p(-.012,.004,s*.004),p(-.026,.009),.003,.003,'woodDark');
  }
  addStrut(ctx,p(-.014,.008),p(-.041,.001,-.009),.0015,.0015,'woodWarm');
  addStrut(ctx,p(.005,.003),p(.005,.044),.0018,.0018,'woodDark');
  addStrut(ctx,p(-.009,.039),p(.019,.039),.0015,.0015,'woodWarm');
  addBox(ctx,.029,.021,.001,'marbleWarm',...p(.005,.017),0,-.56);
  for(let i=0;i<4;i++)addCyl(ctx,.0027,.0027,.008,8,'woodWarm',...p(-.014+i*.0058,.007,-.004),PI/2,-.56);
}

export function gardenValley(ctx) {
  const name=ctx.landmark?.name,dutch=/keukenhof/i.test(name);
  if(!dutch && !/alto douro/i.test(name))return false;
  addCyl(ctx,.158,.158,.012,48,'turquoise');
  attachMesh(ctx,'cultivatedLand_'+dutch+'_'+ctx.hi,()=>cultivatedLand(dutch,ctx.hi),'scrub').userData.gardenCap=true;
  if(dutch)keukenhof(ctx);else douro(ctx);
  return true;
}

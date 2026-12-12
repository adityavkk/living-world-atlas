import { BufferGeometry, Color, Float32BufferAttribute } from 'three';
import { addBox, addCyl, addDome, addPoly, addStrut, addTree, attachMesh } from './primitives.js';

const { sin, cos, PI, abs, hypot, min, max } = Math;
const flowers = [0xe43349,0xff8876,0xffbd21,0xffdf47,0xe94b84,0xc62a56,0xdbcaef,0x8964db,0xfdf3d5,0xf85623];
export const river = x => .033 + .047*sin(x*16) + .13*sin(x*5)*min(1,x*x*4);
export const bench = (x,side,i) => river(x) + side*(.033+i*(.016 + .0025*sin(21*x+side)));
export const benchHeight = (side,i) => .017 + (side<0 ? .0105 : .006)*i;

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
  } else {
    const n=panorama?48:detailed?20:9;
    const end=panorama?.81:.161;
    for(const side of [-1,1]) for(let i=0;i<(panorama?20:14);i++) {
      const y=benchHeight(side,i),base=i?benchHeight(side,i-1):.011;
      for(let j=-n;j<n;j++) {
        const x0=j*end/n,x1=(j+1)*end/n;
        function band(from,h0,to,h1,color,shade=1) {
          const p=(x,d,h)=>[x,h,bench(x,side,i+d)];
          const poly=[p(x0,from,h0),p(x0,to,h1),p(x1,to,h1),p(x1,from,h0)];
          face(color,side>0?poly:poly.reverse(),shade,to===1);
        }
        const tone=.9+.12*cos(j*71+i*52);
        const close=detailed && abs(x0)<.24 && i<12;
        if(close) {
          band(0,base,.052,base+(y-base)*.81,0x786353,tone);
          band(.052,base+(y-base)*.81,.092,y,0xac9171,tone);
        }else band(0,base,.092,y,0x786353,tone);
        band(.092,y,1,y,i%4===0?0xd6ab66:0xb49754);
        if(side<0 && x0>-.023 && x1<.062 && i>=4 && i<=6)continue;
        const vine=[0x627934,0x799235,0x97a539,0x637f31,0x9aab43][(i+(x0<-.11?2:0))%5];
        for(const r of close?[.23,.63]:[.34]) {
          const w=close?.135:.265;
          const top=y+.0035+.00055*sin(j*7+i);
          band(r,y,r+w,top,vine,tone);
          band(r+w,top,r+2*w,y,vine,tone*1.24);
        }
      }
    }
  }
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
  // A limewashed quinta with ochre surrounds, red ridge tiles and flanking cellars.
  addBox(ctx,.072,.052,.038,'cedarHeart',.018,.029,-.068);
  addBox(ctx,.074,.002,.04,'travertine',.018,.081,-.068);
  for(const [x,z,w,h] of [[.017,-.067,.036,.024],[-.008,-.069,.014,.016],[.043,-.069,.015,.016]]){
    addBox(ctx,w,h,.021,'whitewash',x,.083,z);
    for(const s of [-1,1])addBox(ctx,w+.003,.0025,.014,'terracotta',x,.082+h+.003,z+s*.0058,s*.51);
    addBox(ctx,w+.003,.002,.002,'terracottaDk',x,.089+h,z);
    for(let i=-1;i<=1;i++){
      const a=x+w*i*.31;
      addBox(ctx,.0035,.008,.001,'forestDark',a,.084,z+.0107);
      if(h>.02) {
        addBox(ctx,.006,.008,.001,'ochrePlaza',a,.096,z+.0108);
        addBox(ctx,.004,.006,.001,'windowAmber',a,.097,z+.011);
      }
    }
  }
  for(const x of [-.015,.053]) for(let i=0;i<3;i++)addTree(ctx,'cypress',x,.081,-.052-i*.011,.37+.05*i);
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

import { BufferGeometry, Float32BufferAttribute, MathUtils } from 'three';
import { addArchedWall, addCyl, addTorus, attachMesh } from './primitives.js';
import { waterside } from './waterside-parts.js';

const { PI, cos, sin, hypot, abs } = Math;
const { smoothstep } = MathUtils;
const sides=[-1,1], ivory='marbleWarm', charcoal='pitchTar', timber='woodDark', pale='travertineLt';
export const rules = [
  {modelId:'vigan_street',archetype:'colonial_plaza',label:'Calle Crisologo and Intramuros',match:(n,iso)=>iso==='PH'&&n.includes('vigan')},
  {modelId:'phoenix_atoll',archetype:'coral_atoll',label:'Phoenix Islands seabird sanctuary',match:(n,iso)=>iso==='KI'&&n.includes('phoenix islands')}
];
export const builders={vigan_street:vigan,phoenix_atoll:phoenix};

// Plan coordinates use east, south, height, in thousandths of a model unit.
// Collect the small panes, roof tiles, cobbles and reef bands by finish.
function panels(ctx,key) {
  const sets=new Map();
  function face(mat,...points) {
    if(!sets.has(mat))sets.set(mat,[]);
    const xyz=sets.get(mat);
    for(let j=2;j<points.length;j++) for(const [x,z,h] of [points[0],points[j-1],points[j]])
      xyz.push(x/1000,h/1000,z/1000);
  }
  function facade(x,z,a) {
    const point=(u,v,y)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),y];
    return (mat,u,v,y,w,h)=>face(mat,point(u-w/2,v,y),point(u+w/2,v,y),point(u+w/2,v,y+h),point(u-w/2,v,y+h));
  }
  function finish() {
    for(const [mat,points] of sets) attachMesh(ctx,key+'-'+mat+'-'+ctx.hi,()=>{
      const g=new BufferGeometry();
      g.setAttribute('position',new Float32BufferAttribute(points,3));
      g.computeVertexNormals();
      return g;
    },mat);
  }
  return {face,facade,finish};
}

function vigan(ctx) {
  addCyl(ctx,.147,.15,.012,ctx.hi?56:28,'limestone');
  const p=waterside(ctx), batch=panels(ctx,'crisologo');
  // Staggered grey setts along the lane. Raised stone gutters leave room
  // for the wheels of the kalesa between the verandas.
  p.slab(0,0,11,80,276,2,'granite');
  if(ctx.hi)for(let i=0;i<66;i++)for(let j=0;j<8;j++){
    const x=-34+j*8+(i%2)*4,z=-137+i*4.13;
    batch.face(['graniteLt','limestone','travertine','graniteLt','granite'][Math.floor(50+35*sin(i*12+j))%5],
      [x,z,13.14],[x,z+3.8,13.14],[x+7.6,z+3.8,13.14],[x+7.6,z,13.14]);
  }
  for(const s of sides) {
    p.slab(s*33,7,11,12,216,4,pale);
    for(let j=0;j<3;j++) {
      const i=j+(s===1?3:0);
      const x=s*67,z=-60+65*j,h=[41,47,38,44,39,46][i],top=h+28;
      const wood=[timber,'verdigris','woodWarm','brick',timber,'ironBronze'][i];
      const tile=['terracottaDk','ironDark','terracotta'][i%3];
      const plaster=[ivory,'sandstone','limestone','travertine',ivory,'roseStone'][i];
      p.slab(x,z,11,54,61,h-11,plaster);
      p.slab(x,z,h-1,61,63,3,timber);
      p.slab(x,z,h+2,60,62,26,wood);
      p.slab(x,z,top-1,65,64,2,timber);
      const front=(u,y)=>[x+u,z+32,y], rear=(u,y)=>[x+u,z-32,y];
      const ridge=[[x,z+16,top+18],[x,z-16,top+18]];
      batch.face(tile,front(-33,top),front(33,top),ridge[0]);
      batch.face(tile,rear(33,top),rear(-33,top),ridge[1]);
      batch.face(tile,front(33,top),rear(33,top),ridge[1],ridge[0]);
      batch.face(tile,rear(-33,top),front(-33,top),ridge[0],ridge[1]);
      p.truss(...ridge,2.6,2.6,'terracottaDk');
      for(const t of sides) {
        for(const [k,end] of [front,rear].entries())p.truss(end(t*33,top),ridge[k],1.7,1.7,'terracottaDk');
        if(ctx.hi)for(let b=-4;b<=4;b++)p.truss([x+t*33,z+6*b,top],[x,z+b*3,top+18],.7,.75,tile);
      }
      // Each exposed elevation has a complete stone arcade, ventanillas,
      // wooden sill, sliding capiz lights and projecting upper storey.
      const angles=[-s*PI/2,s*PI/2];
      if(j!==1)angles.push(j===0?PI:0);
      for(const a of angles) {
        const side=abs(sin(a))>.5,offset=side?27:30.5,face=side?30:31;
        const panel=batch.facade(x,z,a);
        const at=(u,v)=>[x+u*cos(a)+v*sin(a),z+v*cos(a)-u*sin(a)];
        panel(ivory,0,face+.24,h+2,59,1.7);
        panel(timber,0,face+.22,h+8,60,17);
        for(let b=-2;b<=2;b++) {
          const u=b*11.3;
          panel('archShadow',u,face+.4,h+4,8,3.6);
          const glaze=(b+i)%3===0?'windowAmber':(i-b)%4===0?'operaGlass':pale;
          panel(glaze,u,face+.45,h+9,10.2,14);
          if(ctx.hi) {
            for(let k=-1;k<=1;k++)panel(wood,u+k*2.54,face+.58,h+9,.52,14);
            for(let k=0;k<4;k++)panel(wood,u,face+.66,h+11.8+k*2.8,10.4,.52);
            for(let k=-1;k<=1;k++)panel(wood,u+k*2,face+.52,h+4,.78,3.6);
          }
        }
        for(const b of [-1,0,1]){
          const u=b*(side?19:17),[U,V]=at(u,offset+1);
          const stone=b===0?'limestone':plaster;
          panel(b?'archShadow':timber,u,offset+.22,13,side?17:16,h-14);
          addArchedWall(ctx,side?.019:.017,(h-13)*.001,.0024,.013,(h-17)*.001,stone,U/1000,.013,V/1000,a);
          if(ctx.hi){
            if(b)panel('windowAmber',u,offset+.52,18,8,7);
            for(const q of sides)panel(timber,u+q*2.8,offset+.64,14,.9,b?12:h-24);
            const [X,Z]=at(u+7,offset+2.5);
            p.slab(X,Z,h-6,1.7,6,6,wood,a);
          }
        }
      }
      if(j===2) {
        for(const k of [-1,1])p.oval(x+k*19,z+33,h+1,4,3,3,'emerald');
        p.slab(x,z+34,h-2,50,6,2,timber);
      }
      const X=s*28;
      p.round(X,z,14,1,30,charcoal);
      p.round(X,z,15,2.1,5,'ironDark');
      p.round(X,z,44,3,6,'lanternWarm',2);
      p.round(X,z,50,.5,3,charcoal,4);
    }
    // Intramuros stone portal terminating the view down the street.
    p.slab(s*40,-111,11,36,18,32,'graniteLt');
    p.slab(s*40,-111,43,37,19,3,pale);
    p.round(s*59,-110,11,11,41,'limestone',14);
    p.round(s*59,-110,52,12,3,'graniteLt');
    for(let i=0;i<5;i++)p.slab(s*(23+7*i),-104,46,4,5,5,'limestone');
    p.tree(s*113,-19,12,'palm',.58);
    p.tree(s*111,49,12,'tropical',.45);
  }
  addArchedWall(ctx,.046,.044,.02,.03,.033,'travertine',0,.012,-.111);
  p.slab(0,-111,56,48,22,3,ivory);
  p.slab(0,-111,59,19,18,7,'sandstone');
  p.roof(0,-111,66,24,20,6,'terracottaDk');
  for(const s of sides)p.slab(s*18,-111,12,4,23,43,ivory);
  // Striped Abel cloth draped over the rack at the shop entrance.
  p.slab(-31,72,34,2,33,2,timber);
  for(let k=0;k<5;k++) {
    const z=60+k*6;
    p.slab(-30,z,19,1,5.8,16,['crimson','cobalt','vermilion','olive','ochrePlaza'][k]);
    if(ctx.hi)for(const h of [20,22,30,32])p.slab(-29.35,z,h,.45,5.8,.7,ivory);
  }
  kalesa(ctx,p);
  batch.finish();
}

function kalesa(ctx,p) {
  const x=4,z=31;
  p.slab(x,z,22,19,21,7,'vermilion');
  p.slab(x,z-2,29,19,18,4,timber);
  p.oval(x,z,42,12,14,5,'crimson');
  for(const s of sides) {
    addTorus(ctx,.008,.001,5,ctx.hi?20:10,timber,(x+11*s)/1000,.022,z/1000,0,PI/2);
    for(let k=0;k<(ctx.hi?6:3);k++) {
      const a=k*PI/6;
      p.truss([x+s*11,z+8*sin(a),22+8*cos(a)],[x+s*11,z-8*sin(a),22-8*cos(a)],.8,.8,'gold');
    }
    p.truss([x+9*s,z-7,29],[x+9*s,z-10,42],1,1,timber);
    p.truss([x+9*s,z+7,29],[x+9*s,z+10,42],1,1,timber);
    p.truss([x+8*s,z+7,26],[x+6*s,z+37,27],1.2,1.2,timber);
    for(const t of sides) {
      const v=z+32+t*7;
      p.truss([x+3*s,v,29],[x+3*s,v+t*s*3,13],2.4,2.4,timber);
    }
  }
  p.oval(x,z+33,28,5.7,12,6,'woodWarm');
  p.truss([x,z+41,28],[x,z+46,40],7,6,'woodWarm');
  p.oval(x,z+48,39,3.7,5.8,3.4,timber);
  p.truss([x,z+23,31],[x,z+17,21],2,2,timber);
  for(const s of sides)p.truss([x+2*s,z+45,41],[x+3*s,z+45,45],1,1,timber);
  p.oval(x,z+52,37,3,3.6,2.3,'woodWarm');
  p.slab(x,z+9,29,6,5,9,'slateBlue');
  p.oval(x,z+9,39,2.4,2.4,2.6,'adobe');
  p.round(x,z+9,41,4,1,'sandLight');
}

// Main islet and two satellite cays around a central lagoon. The profiles
// taper to the waterline at both ends, including on the exposed reef flat.
const cays=[[-1.75,1.2,29],[1.4,2.69,15],[3.29,4.26,19]];
function shoal([lo,hi,width],t,offset,y=0) {
  const a=lo+t*(hi-lo), taper=sin(PI*t);
  const radius=93+6*sin(a*4)+4*cos(a*7)+offset*width*(.12+.86*taper**.55)*(.89+.145*sin(a*8));
  return [radius*sin(a),-radius*cos(a)*.79,y];
}
function phoenix(ctx) {
  addCyl(ctx,.148,.15,.012,ctx.hi?64:28,'oceanDeep');
  const p=waterside(ctx),batch=panels(ctx,'phoenix');
  // The archipelago has reefs and broad, low sand flats. The white birds
  // in the main colony contrast with black, fork-tailed frigatebirds.
  for(const [i,curve] of cays.entries()){
    const n=(ctx.hi?64:32)/(i?2:1);
    let previous;
    for(let j=0;j<=n;j++){
      const t=j/n, crest=sin(PI*t)**.45;
      const row=[[-1.47,11.8],[-1.26,12.6],[-1,13],[-.67,16],[-.14,18],[.37,18.6],[.8,15],[1,12.9],[1.4,12.6],[1.68,11.7]]
        .map(([off,y])=>shoal(curve,t,off,11.68+(y-11.68)*crest));
      for(let k=1;previous&&k<row.length;k++) {
        const mat=k===1||k===9?'turquoise':k===8||k===2?'saltMirror':k===3||k===7?ivory:k===5&&!i?'olive':'sandLight';
        batch.face(mat,previous[k-1],row[k-1],row[k],previous[k]);
      }
      previous=row;
    }
    for(let j=1;j<n;j++) {
      const t=j/n;
      if(t<.1||t>.9 || (i===1&&j%3)) continue;
      const [x,z]=shoal(curve,t,.08+.2*sin(j*6.54));
      const h=i?3:5+2*cos(j*3.71);
      p.rock(x,z,11+5*sin(PI*t),1.64*h,1.25*h,h,['forestDark','olive','emerald','emeraldLt'][j%4]);
    }
    const count=ctx.hi?9:4;
    for(let j=0;j<count;j++) {
      const t=.27+.5*j/count;
      const [x,z]=shoal(curve,t,-.55+.1*cos(j*4));
      const y=11.68+4.58*sin(PI*t)**.45;
      const sign=j%2?1:-1;
      p.oval(x,z,y+2,1.95,3.3,1.95,'whitewash',sign*.5);
      p.oval(x+sign,z+1.8,y+4,1.45,1.45,1.5,'whitewash');
      p.oval(x+1.4*sign,z+3.3,y+4,.55,1.46,.46,charcoal,.42*sign);
      if(ctx.hi)p.oval(x+sign,z+1.8,y+4.9,1.39,1.34,.72,charcoal);
    }
  }
  const flocks=[[-38,34,69,.46,1.08,true],[48,-11,96,-.56,.99,true],[17,55,46,-.85,.8,false],
    [-80,0,46,1.22,.54,false],[77,26,51,-.47,.69,false],[-16,-52,71,.68,.52,false],[-9,106,61,1.52,.53,false]];
  for(const [x,z,y,a,k,dark] of flocks.slice(0,ctx.hi?7:4)) {
    const point=(u,v,h)=>[x+k*(u*cos(a)+v*sin(a)),z+k*(v*cos(a)-u*sin(a)),y+k*(h+u*.23*sin(x))];
    const mat=dark?charcoal:'whitewash';
    p.oval(x,z,y,3*k,11*k,2.4*k,mat,a);
    p.oval(...point(0,9,1),2.2*k,3.9*k,2.29*k,mat,a);
    p.oval(...point(0,14,1.1),.86*k,3.6*k,.8*k,'ironBronze',a);
    if(dark)p.oval(...point(0,6,-1.58),2.23*k,4*k,2.04*k,'crimson',a);
    for(const s of sides) {
      const pair=(m,...args)=>{batch.face(m,...args);batch.face(m,...args.reverse());};
      const elbow=point(15*s,5,7),wrist=point(21*s,-1,6),tip=point(36*s,-12,3);
      pair(mat,point(0,5,1),elbow,wrist,point(0,-6,0));
      pair(dark?mat:'slateRoof',elbow,tip,wrist);
      pair(mat,point(s*2,-5,0),point(s*7,-23,2),point(0,-9,0));
    }
  }
  for(let i=0;i<(ctx.hi?62:27);i++) {
    const a=2.4*i,r=127+8*sin(a*3),x=sin(a)*r,z=-cos(a)*r*.79;
    if(sin(4*a)>.59)continue;
    p.oval(x,z,12.24,3+2*(1+cos(a*9)),.8+.35*sin(i),.54,'waterFoam',-a);
  }
  batch.finish();
}

function viganRelief(x,z,waves,y) {
  return .01208+smoothstep(hypot(x,z),.5,1.4)*(.033+.48*y+.018*waves);
}
function atollRelief(x,z,waves,y,seaLevel) {
  const a=Math.atan2(z,x),r=hypot(x,z*1.26);
  const back=abs(r-.66-.035*waves-.07*sin(3*a));
  const reef=(1-smoothstep(back,.013,.081))*smoothstep(sin(5*a)+.42*waves,-.41,.28);
  return seaLevel-.012+reef*(.018+.003*waves);
}
export function pacificSite(id) {
  if(id==='vigan_street')return {relief:viganRelief,sea:false,bearing:.102,tilt:1};
  if(id==='phoenix_atoll')return {relief:atollRelief,sea:true,bearing:-.26,tilt:11};
}
export function pacificScenery(id,street) {
  if(id==='vigan_street')ilocos(street);
  else offshore(street);
}

function offshore({height,seaLevel,put,density}) {
  for(let i=0;i<540*density;i++) {
    const a=i*2.39996,r=.66+.07*sin(3*a)+.027*cos(13*i);
    const x=r*cos(a),z=r*sin(a)/1.26,y=height(x,z);
    if(y<seaLevel+.0028)continue;
    const h=.006+.005*(1+sin(i*3));
    put('crown',[0x477534,0x54834d,0x78a442][i%3],x,y-.002,z,1.4*h,h,1.25*h,a);
  }
}
function ilocos({put,density}) {
  const lane=0xbba98b,plaster=0xf0ddba, teak=0x754339, slate=0x475666;
  const paints=[0xeab382,0xe8dcbe,0xd7b771,0xf0c4a4,0xc5ad96];
  const cladding=[0x9d643d,0x996553,0x447470,0x8b503b,0x825233];
  const roofs=[0xaf5538,0x934332,0x62493e,slate,0x97433b];
  const lay=(mat,x,z,y,w,d,h,kind='terrace',a=0)=>put(kind,mat,x/1000,(y+h/2)/1000,z/1000,w/1000,h/1000,d/1000,a);
  function lamp(x,z) {
    lay(slate,x,z,12,1.35,1.35,21);
    lay(0xffc76c,x,z,33,3.5,3.5,5,'streetlight');
    lay(slate,x,z,38,4,4,2,'roof',PI/4);
  }
  function mango(x,z,i) {
    const h=25+8*sin(i);
    lay(teak,x,z,11,3,3,h,'trunk');
    for(let j=0;j<3;j++) {
      const a=i+j*2.095;
      put('crown',[0x34703d,0x447c37,0x729734][j],(x+6*sin(a))/1000,(h+10+j*3)/1000,
        (z+6*cos(a))/1000,.010,.014,.011,a);
    }
  }
  // Flat, intersecting lanes. Maintain the long sightline from the plaza
  // and keep low gardens on either side of the viewer's approach.
  lay(lane,0,0,10.4,67,954,2.1);
  for(const s of sides) {
    lay(lane,0,s*139,10.4,912,38,2.35);
    lay(lane,s*142,0,10,32,868,2.64);
    lay(0xccb398,s*282,0,10,28,660,2.6);
    lay(plaster,s*32,302,11,10,309,2.7);
    for(let j=0;j<6;j++) {
      lamp(s*36,176+j*51);
      mango(s*(64+7*sin(j)),186+j*45,j+6*s);
      lamp(s*126,-158+j*58);
    }
    for(let j=0;j<4;j++)mango(s*(175+j*66),164,j+3*s);
  }
  function shop(x,z,i) {
    const h=29+4*sin(i*17)+9*(i%5===0),width=49+3*sin(i);
    const upper=cladding[i%5],tile=roofs[i%5];
    lay(paints[i%5],x,z,10,47,width-3,18);
    lay(upper,x,z,28,50,width,h-16,'house');
    lay(teak,x,z,26,52,width+1,2);
    lay(tile,x,z,12+h,39,(width+3)*.707,12,'roof',PI/4);
    for(const s of sides) {
      lay(teak,x+s*24,z,13,2,12,13);
      lay(plaster,x+s*26,z,28,3,width,1.6);
      if(density>.6){
        lay(0x55372c,x+s*26,z,23,8,width,2);
        for(const t of sides)lay(plaster,x+s*29,z+t*(width/2-4),12,1.7,2,12);
      }
    }
  }
  for(const s of sides) {
    let i=40+13*s;
    for(const x of [193,252,322,382])for(let j=-5;j<=5;j++) {
      const z=57*j;
      if(hypot(x,z)>456 || abs(j)===2 || j===3 || (s<0 && x===193 && j<-2))continue;
      if((i+1)%8===0)mango(s*x,z,i++);
      else shop(s*x,z,i++);
    }
    for(const z of [-193,-251,-309,-367,-425]) {
      if(s>0||z<-309)shop(s*76,z,i++);
      if(z<-276)lamp(s*31,z);
    }
    for(const z of [229,289,352])shop(s*110,z,i++);
  }
  // An ochre belfry beside the white church, detached from the nave.
  lay(plaster,-82,-241,11,73,123,45);
  lay(0x963829,-82,-241,56,55,90,22,'roof',PI/4);
  lay(teak,-82,-179,12,18,3,28);
  for(const s of sides)for(const x of [15,31])lay(0xf5e8ce,-82+s*x,-179,12,4,6,45);
  for(let i=0;i<3;i++) {
    const r=23-i*3,y=11+i*27;
    lay(0xe9bd79,-188,-214,y,r,r,27,'turret');
    lay(plaster,-188,-214,y+25,r+1,r+1,3,'turret');
    for(const s of sides) {
      lay(teak,-188+s*(r-1),-214,y+6,2,7,13);
      lay(teak,-188,-214+s*(r-1),y+6,7,2,13);
    }
  }
  lay(0x75504c,-188,-214,93,18,18,25,'pine');
  lay(teak,-188,-214,116,1.4,1.4,10);
  lay(teak,-188,-214,121,7,1.4,1.4);
}

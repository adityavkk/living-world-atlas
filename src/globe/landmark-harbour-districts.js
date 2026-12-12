import {BufferGeometry, Color, DoubleSide, Float32BufferAttribute, MathUtils, Mesh, MeshStandardMaterial} from 'three';
import {pedestrian} from './landmark-street-life.js';

const {abs,cos,sin,hypot,PI,min,max}=Math;
const {smoothstep,lerp}=MathUtils;
const sand=0xd0a271, stone=0xe5bd86, ivory=0xf4dfba, white=0xf7f2e7;
const dark=0x47382f, ochre=0xb38156, teak=0x785139, amber=0xfdd493, blue=0x255870;
const sides=[-1,1], tau=2*PI;

// A compressed sweep of the Corniche. Preserve open water between the
// museum platform and the market, then again in front of West Bay.
export function dohaRelief(x,z,waves,y,water) {
  const island=min(.103-abs(x),.069-abs(z+.009));
  const pier=min(.019-abs(x),.056-abs(z+.115));
  const market=min(-.155-z+.036*smoothstep(abs(x),.17,.49),z+.411-.046*sin(6*x),.55-abs(x));
  const bay=-z-.633+.045*cos(4*x)+.008*waves;
  const rim=max(market,bay,-x-.48+.13*sin(-4*z));
  return lerp(water-.025,.012+.21*y*smoothstep(-z,.84,1.34),smoothstep(max(island,pier,rim),-.014,.006));
}

export function whiteCityRelief(x,z,waves,y,water) {
  const hill=hypot((x+.272)/.162,(z+.268)/.177);
  const coast=z+.244+.035*sin(4*x)+.017*waves+.29*smoothstep(x,.16,.97);
  const quay=min(.064-abs(x+.085),.035-abs(z+.233));
  const point=max(coast,quay,.158*(1-hill));
  const sandbar=.01408*(1-.81*(1-smoothstep(point,.011,.059)));
  const headland=.078*(1-smoothstep(hill,.08,1.02))*smoothstep(-x,.142,.206);
  const grade=lerp(sandbar,.012,smoothstep(quay,-.009,.008));
  return lerp(water-.021,grade+headland+y*.72*smoothstep(hypot(x,z),.61,1.32),
    smoothstep(point,-.014,.01));
}

// Small facade surfaces share a vertex buffer. Local coordinates are east,
// south, elevation, measured in thousandths to match the landmark plans.
function district({put,height,group,density,seaLevel,districtLot}) {
  const hi=density>.6, water=seaLevel*1000;
  const grade=(x,z)=>height(x/1000,z/1000)*1000;
  const lot=(x,z,w,d,top)=>districtLot(x/1000,z/1000,w/2000,d/2000,top/1000);
  const P=(c,x,z,y,w,d,h,kind='terrace',yaw=0,roll=0)=>{
    if(kind==='jaffa'||(kind==='terrace'&&h>=12&&w>=10&&d>=10))
      lot(x,z,w,d,y+h/2);
    if(kind==='turret'&&h>=15)lot(x,z,w*2,d*2,y+h/2);
    put(kind,c,x/1000,y/1000,z/1000,w/1000,h/1000,d/1000,yaw,roll);
  };
  const xyz=[],colors=[],color=new Color();
  function panel(c,...pts) {
    color.setHex(c);
    for(let i=2;i<pts.length;i++)for(const [x,z,y] of [pts[0],pts[i-1],pts[i]]){
      xyz.push(x/1000,y/1000,z/1000);
      colors.push(color.r,color.g,color.b);
    }
  }
  function finish(name) {
    if(!xyz.length)return;
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new Float32BufferAttribute(colors,3));
    g.computeVertexNormals();
    const mesh=new Mesh(g,new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.72}));
    mesh.name=name;
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  function arch(x,z,y,r,h,d,c) {
    const n=hi?10:6;
    let last;
    for(let k=0;k<=n;k++) {
      const a=k*PI/n, u=x-r*cos(a), v=y+r*(sin(a)+.19*(1-abs(cos(a))));
      if(last){
        const [X,Y]=last;
        panel(c,[X,z,Y],[u,z,v],[u,z,y+h],[X,z,y+h]);
        panel(ochre,[X,z,Y],[u,z,v],[u,z-d,v],[X,z-d,Y]);
      }
      last=[u,v];
    }
    for(const s of sides)P(c,x+s*(r+1.4),z-d/2,y-4.5,2.85,d,9);
  }
  function palm(x,z,h) {
    const y=grade(x,z);
    if(y<water+1)return;
    P(teak,x,z,y+h*.5-1,2.7,2.7,h+2,'trunk');
    for(let j=0;j<8;j++) {
      const a=tau*j/8+x;
      const point=(u,v,g)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),y+h+g];
      const end=point(15,0,-6+4*sin(j*4));
      const middle=point(7,0,3+sin(j*18));
      for(const t of sides) {
        const edge=point(7,2.55*t,1.8);
        panel(j%2?0x59933e:0x527630,point(0,0,0),middle,edge);
        panel(t>0?0x547936:0x729649,middle,end,edge);
      }
    }
  }
  function lamp(x,z,h=15) {
    const y=grade(x,z);
    P(dark,x,z,y+h/2-1,1.1,1.1,h+2);
    P(amber,x,z,y+h,2.8,2.8,3.2,'streetlight');
    P(dark,x,z,y+h+2,3.6,3.6,1.1);
  }
  const person=(x,z,j)=>pedestrian(put,height,x/1000,z/1000,j);
  return {P,panel,grade,palm,person,lamp,finish,hi,water,arch,lot};
}

export function dohaBay(street) {
  const d=district(street);
  corniche(d);
  westBay(d);
  d.finish('SouqWaqif');
}

export function whiteCity(street) {
  const d=district(street);
  jaffa(d);
  boulevard(d);
  d.finish('WhiteCity');
}

function corniche(d) {
  const {P,panel,arch,palm,person,hi,lamp,water,lot}=d;
  const earth=[0xc5915e,0xdfb379,0xeccc94,0xce996d,0xecc690];
  const cloth=[0xa43339,0x2e8285,0x975832,0xeeb551,0x844635,0x654067];
  P(stone,0,-181,6,47,62,22,'quay');
  for(const s of sides) {
    P(ivory,22*s,-181,18,2,63,3);
    for(let k=0;k<4;k++)lamp(19*s,-169-20*k);
    for(let j=0;j<3;j++)palm(23*s,-219-j*34,33);
  }
  // The open colonnades terminate in a low plaster parapet. Each bay is
  // a real arch with a shaded ceiling and a recessed merchant's counter.
  function gallery(x,z,n,index) {
    const w=18*n,c=earth[index%5],top=43+4*(index%3),high=index%3!==1;
    lot(x,z-11,w,47,high?top+3:32);
    P(c,x,z-17,24,w,34,28);
    P(dark,x,z,21,w-1,1,17);
    P(c,x,z-11,30,w+1,47,3);
    if(high) {
      P(c,x,z-12,(30+top)/2,w,44,top-30);
      P(ivory,x,z-12,top,w+2,46,1.6);
      P(c,x,z-12,top+1,w-2,41,2.4);
    }
    for(let i=0;i<n;i++) {
      const u=x+(i-n/2+.5)*18, fabric=cloth[(i+index)%6];
      arch(u,z+12,21,7.55,10,4,c);
      if(high) {
        P(teak,u,z+10.3,37,10,1,9);
        for(const t of sides)P(sand,u+2.8*t,z+11.1,37,1,1,9);
        P(teak,u,z+11.8,42,13,5,1);
      }
      P(teak,u-7,z+12,high?top-2:32,1.6,7,1.5);
      P(amber,u+6,z+8,24,1.7,2,4,'streetlight');
      if(!hi&&(i%2))continue;
      P(fabric,u,z+6,16,11,4,7);
      P(index%2?teak:ochre,u,z+8,15,12,6,4);
      for(let k=-1;k<=1;k++) {
        if(i%2)P(cloth[(k+index+i+2)%6],u+k*3,z+2,21,2.9,1,11);
        else P([0xe2b127,0xd34228,0x87a14c][k+1],u+3.4*k,z+8,17.8,1.9,2,2,'crown');
      }
      if(i%3===1)person(u,z+17,i+index);
    }
    if(index%3===0) {
      const X=x+w*.22;
      P(c,X,z-17,top+11,17,17,25);
      for(const s of sides) {
        P(dark,X,z-17+s*8.7,top+15,14,1,12);
        P(dark,X+8.7*s,z-17,top+15,1,14,12);
        for(const u of [-4,0,4]){
          P(stone,X+u,z-17+s*9,top+15,1.5,2,14);
          P(stone,X+s*9,z-17+u,top+15,2,1.5,14);
        }
      }
      P(ivory,X,z-17,top+24,20,20,2);
    }
  }
  for(const s of sides) {
    for(let k=0;k<4;k++) {
      const x=s*(84+107*k),z=-204+(k>1?30:5*k);
      gallery(x,z,5,2*k+(s>0?0:1));
      gallery(x+12*s,z-69,5,8+2*k+(s>0?0:1));
      if(k>0)palm(x-s*42,z+24,28+4*k);
      lamp(x+s*32,z+22);
    }
  }
  // A ribbon of fabric shades the narrow cross-street. Warmer painted
  // textiles and cool shadows alternate between the timber battens.
  for(const s of sides)for(let k=0;k<8;k++){
    const x=s*(49+24*k),z=-247+(k>4?5:0);
    P(teak,x,z,30,2,26,2);
    if(k<7)P(k%2?0xc3976a:0xe6c68e,x+12*s,z,29,22,22,1);
  }
  // Fanar's rising spiral on the landward side of the market.
  const x=-135,z=-326;
  P(stone,x,z,28,107,43,35);
  P(ivory,x,z,46,110,46,3);
  P(stone,x-21,z,46,21,21,19,'bazaarDome');
  P(stone,x+23,z,80,15,15,73,'turret');
  for(let j=0;j<54;j++){
    const a=j*.384,r=22-j*.215;
    P(j%2?0xe6bc81:0xeabc84,x+23+r*sin(a),z+r*cos(a),47+j*1.23,10,7,9,'terrace',a);
  }
  P(ivory,x+23,z,117,12,12,5,'turret');
  P(stone,x+23,z,123,7,7,10,'turret');
  P(dark,x+23,z,132,1.3,1.3,13);
  for(const X of [-406,-324,-236,-34,55,141,219,306,388]){
    const top=38+9*sin(X);
    P(earth[abs(X)%5],X,-322,(top+9)/2,73,43,top-9,'house');
    P(stone,X,-322,top+1,75,45,3);
    P(ochre,X,-322,top+4,46,30,6);
  }
  for(const s of sides) {
    for(let k=0;k<6;k++) {
      const X=s*(56+39*k),Z=-158+(k>3?6:0);
      P(0x9f825c,X,Z,4,39.4,12,19,'quay');
      P(ivory,X,Z,14,39.4,12,2);
      if(k%2===0)lamp(X,Z-12);
    }
    // Dhow moorings stand clear of the central causeway.
    for(let j=0;j<4;j++) {
      const X=s*(148+38*j),Z=-98+sin(4*j)*6;
      P(teak,X,Z,water+2,9,29,7,'hull');
      P(stone,X,Z-2,water+7,13,36,3);
      P(dark,X,Z-7,water+22,1,1,36);
      P(ivory,X,Z+9,water+15,15,15,2);
      for(const t of sides)P(teak,X+t*6,Z+9,water+11,1,1,8);
      panel(j%2?ivory:0xddbf8c,[X,Z-24,water+14],[X,Z-6,water+39],[X+4,Z+14,water+25]);
    }
  }
}

function westBay({P,panel,hi,grade,lot}) {
  // West Bay includes the lattice-clad cylindrical tower, the flared
  // silhouette of the Sheraton's neighbours, and staggered glass fins.
  const glass=[0x4386a0,0x2e6477,0x7fa8b1,0x657da3,0x386578];
  const metal=[0xc2ccb8,0xc8afa1,0x97b4bb];
  for(let k=0;k<28;k++) {
    const row=k>=15,x=row?-385+109*(k-15):-398+k*96,z=row?-897+28*cos(k*4):-746+42*cos(4*x*.001);
    const height=(row?115:81)+75*(1+sin(k*21.1)),type=k%5;
    const round=type===2,n=round?(hi?18:10):4,levels=hi?21:12;
    const radius=(round?31:37)+6*sin(k*3.84),glassTint=glass[(k*7+Math.floor(k/5))%5];
    const cladding=metal[k%3],base=grade(x,z);
    lot(x,z,2*radius,2*radius,base+height+12);
    P(cladding,x,z,base+6,76,72,20);
    P(glassTint,x,z,base+10,77,73,6);
    if(!row) {
      for(const t of sides) {
        P(0x8b765d,x+t*24,z+42,base+10,2,2,21,'trunk');
        P(t<0?0x608648:0x498261,x+t*24,z+42,base+21,11,10,13,'crown');
      }
    }
    const point=(j,t)=>{
      const a=tau*j/n+PI/4+(type===0?t*1.05:0);
      const swell=[.95,.69+.42*t,.93+.08*sin(PI*t)-.79*smoothstep(t,.83,1),1-.43*t,.95-.27*sin(PI*t)][type];
      const r=radius*swell;
      const apex=type===3?17*sin(a)*t:0;
      return [x+r*sin(a),z+r*cos(a),base+12+t*height+apex];
    };
    for(let j=0;j<n;j++){
      for(let i=0;i<levels;i++){
        const t=i/levels,q=(i+.88)/levels,b=(i+1)/levels;
        panel(glassTint,point(j,t),point(j+1,t),point(j+1,q),point(j,q));
        panel(i===levels-1?ivory:cladding,point(j,q),point(j+1,q),point(j+1,b),point(j,b));
        if(!round&&hi&&!row) {
          const stripe=(u,v)=>{
            const [a,c,e]=point(j,v),[f,g,h]=point(j+1,v);
            return [x+1.008*(lerp(a,f,u)-x),z+1.008*(lerp(c,g,u)-z),lerp(e,h,u)];
          };
          for(let r=0;r<4;r++)panel(type===1?ivory:metal[k%3],stripe(r*.25,t),stripe(r*.25+.018,t),
            stripe(r*.25+.018,b),stripe(r*.25,b));
        }
        if(hi&&round&&(i+j)%2===0)panel(cladding,point(j,t),point(j+.14,t),point(j+1,b),point(j+.86,b));
        if(j<2&&i%5===0) {
          const [X,Z,Y]=point(j,t);
          P(0xffca74,X,Z,Y,3,3,2,'signLight');
        }
      }
      panel(cladding,point(j,1),point(j+1,1),[x,z,base+height+12]);
    }
    if(type===2 || type===4)P(0x8296a3,x,z,base+height+19,2.8,2.8,68);
  }
}

function jaffa({P,panel,arch,grade,hi,lamp,person,palm,water}) {
  // Climb from stone warehouses to the church, leaving two stepped alleys
  // through the terraces. Keep the old port well below the hilltop town.
  const sandstone=[0xd69f69,0xeec284,0xf4d99f,0xc18e64,0xcc9963];
  for(let j=0;j<5;j++)for(let i=-3;i<=3;i++) {
    const x=-272+i*37+(j%2?7:0),z=-379+j*41;
    if(hypot((x+272)/160,(z+268)/177)>.86 || (i===0||i===-1)&&j>=2&&j<=3)continue;
    const n=i+3+7*j,c=sandstone[n%5],w=31+3*sin(n*5);
    const y=grade(x,z),top=y+19+6*sin(i*2+j);
    const low=min(y,grade(x-16,z-16),grade(x+16,z-16),grade(x-16,z+16),grade(x+16,z+16))-4;
    P(c,x,z,(top+low)/2,w,32,top-low,'house');
    P(ivory,x,z,top,w+2,34,2);
    if(n%3===0)P(ivory,x,z,top+1,10,10,8,'bazaarDome');
    if(n%4===1)P(c,x-3,z-4,top+4,20,18,8);
    if(hi)for(const s of sides) {
      P(teak,x+s*7,z+16.5,top-8,6,1,9);
      P(ivory,x+s*7,z+17,top-12,8,2,1);
      P(0x366379,x+s*8,z-16.5,top-8,5,1,7);
    }
  }
  const x=-288,z=-274,y=grade(x,z);
  P(0xd68e60,x,z,y,57,73,63);
  P(ivory,x,z,y+29,59,74,5);
  P(0xb05d40,x,z,y+36,43,54,14,'roof',PI/4);
  P(0xedbd80,x+20,z+18,y+31,21,23,80,'jaffa');
  for(const h of [41,58,70])P(ivory,x+20,z+18,y+h,24,26,3);
  for(const s of sides) {
    P(dark,x+20,z+18+s*11.6,y+64,6,1,10);
    P(dark,x+20+s*10.6,z+18,y+64,1,6,10);
    P(ivory,x+20+s*9,z+30,y+61,2,2,19);
  }
  P(0xb14b36,x+20,z+18,y+80,16,17,18,'roof',PI/4);
  P(teak,x+20,z+18,y+94,1,1,14);
  P(teak,x+20,z+18,y+96,6,1,1);
  for(let j=0;j<10;j++) {
    const X=-161+j*13,Z=-259;
    P(0xb0946b,X,Z,2,14,23,15,'quay');
    if(j%3===0)P(teak,X,Z-10,11,2,2,5);
  }
  // A sheltered basin with old vaulted boathouses on one side.
  P(0xa98a6a,-160,-322,3,34,141,13,'quay');
  P(0xb8a27c,-90,-384,2,153,17,14,'quay');
  for(let i=0;i<6;i++){
    const u=-103+i*13,v=-283-i*14;
    P(i%2?0x3d7788:white,u,v,water+1,6.6,15,5,'hull',-.22);
    P(i%2?white:blue,u,v+3,water+6,8,10,5,'terrace',-.22);
    P(teak,u,v,water+16,1,1,31);
    if(i%2)panel(white,[u+1,v,water+10],[u+1,v,water+31],[u+10,v-2,water+10]);
  }
  for(let i=0;i<6;i++){
    const v=-355+i*15;
    P(ochre,-158,v,14,16,15,16);
    P(dark,-150,v,16,2,11,12);
    P(ivory,-158,v,23,18,15,2);
  }
  for(let i=0;i<5;i++){
    const X=-109+15*i,Z=-241;
    P(stone,X,Z,10,15,23,32);
    P(ivory,X,Z,27,15.1,24,3);
    P(0x4a372c,X,Z+11.7,17,13,1,18);
    arch(X,Z+17,21,6.1,7,4,stone);
  }
  // White and red maritime stripes distinguish the harbour light.
  P(white,-25,-384,17,6,6,22,'turret');
  for(const h of [15,24])P(0xba4235,-25,-384,h,6.4,6.4,4,'turret');
  P(0xffeab6,-25,-384,30,4,4,5,'streetlight');
  P(blue,-25,-384,34,6,6,4,'pine');
  for(let j=0;j<6;j++){
    palm(-408+j*42,-182,31+3*sin(j));
    if(j%2)lamp(-412+j*42,-160);
    person(-406+j*41,-161,5+j);
  }
  // Steps between the port and the gardens follow the actual grade. Low
  // arches on the landing hold up the garden where the hill drops away.
  for(let i=0;i<=20;i++) {
    const z=-197+5.6*i,x=-265+11*sin(i*.16),h=grade(x,z);
    P(i%2?stone:ivory,x,z,h-5,25,6.2,13);
    if(i%4===1)lamp(x+15,z);
  }
  for(const x of [-365,-329,-215,-179]) {
    const z=-124+11*sin(x),y=grade(x,z);
    P(stone,x,z,y,33,37,37,'house');
    P(ivory,x,z,y+19,35,39,2);
    P(teak,x,z+19,y+6,12,1,16);
    P(ochre,x,z+20,y+15,15,3,2);
    if(x<-220)P(ivory,x,z,y+20,9,9,8,'bazaarDome');
  }
  for(let i=0;i<16;i++) {
    const x=-403+18*i,z=-75-6*cos(i);
    if(abs(x+260)<19)continue;
    P(0x597c3a,x,z,grade(x,z),12,7,6,'crown');
  }
}

function boulevard({P,panel,grade,palm,person,lamp,hi,water}) {
  // White render wraps the curved balconies. A dark band of glazing is
  // set back behind the sunshade. Cross-ventilation slots return around
  // the corner and the stairwell projects through the roof terrace.
  function apartment(x,z,index,remote) {
    const y=grade(x,z),s=x>0?-1:1;
    const wall=[0xf7ead7,0xd9cfb8,0xf9f7f2,0xebe4ce,0xddd4bd][index%5];
    const glass=[0x4c6975,0x365476,0x44534f][index%3];
    const w=remote?52:47,d=remote?47:43,levels=2+index%3,top=y+8+levels*11;
    P(wall,x,z,(y+top-3)/2,w,d,top-y+3,'block');
    P(glass,x+s*5,z+d/2,y+4,21,2,8);
    for(const t of sides)P(wall,x+t*w*.4,z+d/2+2,y+4,2,3,10);
    const u=x+s*12,v=z+d*.39;
    for(let j=0;j<levels;j++){
      const h=y+9+11*j;
      P(glass,x,z+d/2+.7,h+5,w-5,2,7);
      P(white,x,z+d/2+3,h,w,8,3.6);
      if(index%3!==0) {
        P(glass,u,v,h+5,13,12,8,'turret');
        P(wall,u,v,h+1,15,14,4.5,'turret');
      }
      if(!remote&&hi) {
        for(const dx of [-15,-7,2,10,17])P(ivory,x+dx,z+d/2+2,h+4,.95,1,7);
        P(0x88a2a7,x,z+d/2+7,h+3,w,1,1);
        if((j+index)%3===0)P(0xf7cc7c,x-s*11,z+d/2+2,h+5,5,1,5,'signLight');
      }
    }
    P(white,x,z,top,w+2,d+3,3);
    P(wall,x-s*10,z-5,top+4,index%2?13:24,16,8);
    if(!remote){
      P(wall,x-s*15,z+19,y+(top-y)/2,10,12,top-y+1);
      P(glass,x-s*15,z+25.4,y+(top-y)/2,4,1,top-y-7);
      if(index%4===0)for(let k=0;k<4;k++)P(white,x+s*9,z-14+6*k,top+4,18,1.6,5);
      if(index%4===1)P(glass,x-s*10,z-5,top+9,17,11,1.8);
      if(index%4===2)P(white,x+s*15,z-5,top+5,4,4,8,'turret');
    }
  }
  let index=0;
  for(const s of sides) {
    for(let j=-1;j<6;j++) {
      const x=137*s,z=j*64;
      P(0xbba995,x,z,13,26,64,3);
      for(const t of sides)P(0xe8ddc8,x+13*t,z,14.6,3,64,1.5);
      if(j<3)palm(x+9*s,z+24,32);
      if(j<2){
        person(x+s*5,z+5,j+4);
        P(j%2?0x548b3d:0x407036,x+15*s,z,18,5,15,5,'crown');
      }
    }
    for(let i=0;i<9;i++)for(let j=-1;j<10;j++) {
      const x=s*(187+i*69),z=j*70+5*sin(i);
      if(hypot(x,z)>857|| (i===0&&j===2) || (i<2&&s<0&&j<0))continue;
      const remote=hypot(x,z)>450;
      if(remote&&!hi&&j%2)continue;
      if((i+11*j+2*s)%8===0)palm(x,z,34);
      else apartment(x,z,index++,remote);
    }
    for(let j=0;j<6;j++)apartment(s*62,350+j*71,index++,j>1);
    for(let j=0;j<11;j++) {
      const z=128+j*27;
      if(j%2===0)palm(s*115,z,31);
      lamp(s*106,z);
      if(hi)person(s*100,z+6,j);
    }
  }
  P(0xcab79e,0,121,13.7,245,16,2);
  P(0xeee6d1,0,129,14,245,2,2);
  // Greener fronts to the boulevard, and shade over the broad footpaths.
  for(const s of sides) {
    for(let j=0;j<8;j++){
      const X=185+55*j,Z=-120+sin(6*j)*6;
      if(s>0)apartment(X,Z,27+j,false);
      if(j%2===0)palm(s*X,Z+27,27);
    }
    for(let i=0;i<4;i++){
      const X=s*119,Z=-116+48*i;
      P(0xd5bd96,X,Z,15,13,26,3);
      P(0x497336,X,Z,18,6,13,6,'crown');
      if(i%2)lamp(X,Z+19);
    }
  }
  // Shaded kiosks mark the central pedestrian boulevard. Leave its
  // middle open in the foreground and bring the cafes to the edges.
  for(const s of sides) {
    for(let j=0;j<3;j++){
      const x=s*(65+13*j),z=184+j*41,y=grade(x,z);
      P(0x845239,x,z,y+8,1.2,1.2,16);
      P(j%2?0xde744b:white,x,z,y+17,13,13,4,'roof',PI/4);
      P(teak,x,z,y+4,5,5,2,'turret');
      for(const t of sides)P(teak,x+t*6,z,y+2,3,3,4);
      person(x-8*s,z+9,j+3);
    }
  }
  // Curve the sea wall with the beach and put parasols on dry sand.
  let last;
  for(let i=0;i<=48;i++) {
    const x=-8+17*i;
    let z=-151;
    while(z>-690&&grade(x,z)>water+7)z-=3;
    if(last) {
      const [a,b]=last;
      panel(0xe5c286,[a,b,9],[x,z,9],[x,z+39,14],[a,b+39,14]);
      panel(0xd1c1a0,[a,b+40,14.5],[x,z+40,14.5],[x,z+55,14.5],[a,b+55,14.5]);
    }
    last=[x,z];
    if(i%2===0)palm(x,z+56,32+4*cos(i));
    if(i%2===1) {
      const h=grade(x,z+14);
      P(teak,x,z+14,h+6,1.1,1.1,13);
      P(i%4===1?0xe39256:0x3b8bae,x,z+14,h+13,9,9,5,'pine');
      P(white,x+7,z+18,h+1,4,11,2);
    }
    if(i%4===0)lamp(x+5,z+47);
  }
}

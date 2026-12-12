import { MathUtils } from 'three';
import { pedestrian } from './landmark-pedestrians.js';

const { abs, hypot, sin, cos, min, max, PI } = Math;
const { smoothstep, lerp } = MathUtils;
const sides = [-1,1];
const ivory = 0xf5ead3, teak = 0x714227, clay = 0xb35d39;

function shore(x,z) {
  const lake = hypot((x-.125)*.69, z-.414) - .276 + .014*sin(x*15);
  const moat = max(abs(x)-.142, abs(z-.063)-.023);
  return min(lake,moat);
}
function streets(x,z) {
  return min(abs(abs(x)-.182),abs(z+.147),abs(z+.287),abs(x+.346),abs(z-.12));
}

export function sacredGrounds(name,level) {
  const kandy = /Sacred City of Kandy/i.test(name);
  const leon = /^León Cathedral/.test(name);
  if (!kandy && !leon && !/Jesuit Missions.*Trinidad/i.test(name)) return null;
  const datum = kandy ? level+.00015 : 0;
  function terrain(x,z,r,waves,y) {
    if(leon) {
      const u=x+.41,v=z+.87,d=hypot(u,v),a=Math.atan2(v,u);
      const flank=max(0,1-max(0,d-.029)/.384);
      const cone=flank**1.59*(.209+.023*sin(7*a+9*d)+.008*sin(18*a)+.012*waves);
      return level+cone+smoothstep(r,.42,.87)*(.051+.026*waves);
    }
    if(!kandy) return level + smoothstep(r,.255,.78)*(.009*waves+.72*y+.032);
    const hills = smoothstep(r,.338,1.14)*smoothstep(shore(x,z),.022,.36);
    const rise = .207+.071*sin(x*9+z*6)+.062*waves+.105*cos(z*7+x*3)**2;
    return lerp(datum-.012,level+.008+hills*rise,smoothstep(shore(x,z),-.007,.009));
  }
  function tint(color,x,z,y) {
    const r=hypot(x,z);
    if(leon) {
      const street=min(abs(x-.112*(Math.floor(x/.112)+.5)),abs(z-.107*(Math.floor(z/.107)+.5)));
      color.setHex(r<.17 ? 0xd0b281 : street<.01 && r<.6 ? 0xa69787 : 0x81955a);
      if(y>.084)color.setHex(y<.16 ? 0x44663f : y<.249 ? 0x5d5647 : 0x93705c);
    } else if(kandy) {
      if(y<=datum) return;
      color.setHex(y>.055 ? 0x436d36 : 0x71974c);
      if(r<.4 && streets(x,z)<.011) color.setHex(0x827772);
      if(shore(x,z)<.026 || abs(x)<.124 && z>-.109 && z<.124) color.setHex(0xd6c4a3);
    } else {
      color.setHex(r<.43 ? 0x88a94a : 0x738f3c);
      if(r<.4 && (abs(abs(x)-.154)<.008 || abs(z-.236)<.007 || abs(z+.149)<.006))
        color.setHex(0xc38355);
    }
    color.multiplyScalar(.97+.063*sin(x*93+sin(z*63))+.049*cos(z*71+x*41));
  }
  function populate({put,height,density}) {
    let seed=3127;
    const random=()=> (seed=seed*16807%2147483647)/2147483647;
    const box=(x,z,y,w,d,h,c,kind='terrace',yaw=0,roll=0)=>
      put(kind,c,x,y+h/2,z,w,h,d,yaw,roll);
    const shaft=(x,z,y,r,h,c)=>put('turret',c,x,y+h/2,z,r,h,r);
    function tree(x,z,h,palm=false) {
      const y=height(x,z);
      shaft(x,z,y-.004,h*.04,h*.83,teak);
      if(palm) {
        for(let i=0;i<8;i++) {
          const a=i*PI/4+x*82;
          put('frond',i%2?0x558433:0x336b32,x+h*.191*cos(a),y+h*.78,z-h*.191*sin(a),
            h*.28,h*.049,h*.087,a,i%2?-.34:.092);
        }
      } else {
        const shade=[0x3a6c36,0x295d37,0x5f8737,0x75953f][Math.floor(random()*4)];
        put('deciduous',shade,x,y+h*.69,z,h*.4,h*.38,h*.43);
        if(hypot(x,z)<.71 && density>.6)put('leafSprays',shade,x,y+h*.71,z,h*.56,h*.48,h*.56,18*z);
        if(hypot(x,z)<.45) for(const s of sides)
          put('rainCrown',shade,x+s*h*.26,y+h*(.5+.18*random()),z+s*h*.093,h*.262,h*.27,h*.26);
      }
    }
    function house(x,z,w,d,h) {
      const y=height(x,z),c=[ivory,0xe3ac75,0xefcd97,0xeacabb][Math.floor(random()*4)];
      box(x,z,y-.009,w,d,h+.009,c,'house');
      const roof=random()<.6?clay:0x904531;
      for(const s of sides){
        box(x+s*w*.26,z,y+h+.002,w*.63,d+.005,.0021,roof,'tiles',0,-s*.39);
      }
      box(x,z,y+h+.002+w*.108,.0026,d+.006,.0026,roof);
      if(hypot(x,z)>.45)return;
      box(x,z+d/2+.002,y+.01,w+.002,.009,.0018,roof);
      for(const s of sides) shaft(x+s*w*.41,z+d/2+.005,y,.0008,.011,teak);
    }
    if(leon) {
      // Low courtyard blocks and shaded portals around Parque Central.
      for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
        const x=i*.112,z=j*.107;
        if(abs(x)<.125 && abs(z)<.123 || hypot(x,z)>.55 || abs(x)<.125 && z>.17 && z<.31)continue;
        for(const side of sides)for(let bay=-1;bay<=1;bay++){
          const u=x+bay*.03,v=z+side*.031;
          if(hypot(u,v)>.39 && random()<.38)tree(u,v,.023+.028*random(),true);
          else house(u,v,.030,.026,.012+random()*.013);
          if(side>0 && bay===0 && random()<.58)tree(u+.015,v+.015,.026,true);
        }
        tree(x,z,.023+.016*random(),i%3===0);
      }
      for(const side of sides){
        for(let i=0;i<11;i++){
          const z=-.155+i*.029;
          box(side*.099,z,level,.018,.028,.0007,0x957664);
          if(i%2===0)tree(side*.111,z,.042,true);
        }
        for(let i=0;i<6;i++)house(side*.131,.096-i*.037,.041,.032,.012+.011*random());
        for(let i=0;i<4;i++)tree(side*.092,-.08+.04*i,.033,true);
        for(let i=0;i<11;i++)pedestrian(put,height,(random()-.5)*.12,.055+side*.008*random(),i);
      }
      for(let i=0;i<780*density;i++){
        const x=.95*sin(i*4.13),z=.89*cos(i*3.29),r=hypot(x,z);
        if(r<.52 || height(x,z)>.135)continue;
        tree(x,z,.022+.022*random(),i%4===1);
        put('rainCrown',i%3===0?0x47783f:0x50713a,x,height(x,z)-.004,z,.045,.025,.044,i);
      }
      // Fragments of the former settlement share a view of Momotombo.
      for(let j=0;j<4;j++)for(let i=0;i<3;i++){
        box(-.124+i*.032,-.164+j*.006,level,.021,.004,.002+random()*.012,clay);
      }
      return;
    }
    if(kandy) {
      // Palace promenade behind the white wall, facing the island in the lake.
      for(const s of sides) {
        box(s*.129,.095,level-.005,.063,.02,.015,0xd6c4a3);
        box(s*.112,.133,level-.006,.222,.004,.021,ivory);
        for(let i=0;i<20;i++) {
          const x=s*(.006+i*.011);
          put('bazaarDome',ivory,x,level+.015,.133,.0055,.004,.002);
          if(i%4!==1)continue;
          shaft(x,.112,level+.008,.00085,.022,teak);
          box(x,.112,level+.03,.003,.003,.004,0xffe7ae,'streetlight');
        }
        for(let j=0;j<6;j++)tree(s*.136,-.112+.026*j,.036+.028*random(),j%2===0);
      }
      for(let j=0;j<19;j++)pedestrian(put,()=>level+.01,-.111+.012*j,.097+.006*random(),j);
      for(let i=0;i<4;i++)pedestrian(put,()=>level+.01,-.011+.01*random(),.053+i*.009,i);
      shaft(.087,.337,datum-.015,.042,.023,0x826d55);
      shaft(.087,.337,datum+.008,.043,.003,0x719344);
      for(let j=0;j<8;j++) {
        const a=j*PI/4;
        const x=.087+.022*cos(a),z=.337+.022*sin(a);
        shaft(x,z,datum+.011,.0015,.036,teak);
        put('rainCrown',0x386f34,x,datum+.049,z,.019,.022,.021);
      }
      // Narrow shopfronts lining the east-west lanes.
      for(const z of [-.244,-.189,-.105,-.045,.021,.077,.164,.217]){
        for(let j=-10;j<=10;j++){
          const x=j*.038;
          if(abs(x)<.19 && z>-.15 || streets(x,z)<.027 || shore(x,z)<.041 || hypot(x,z)>.4) continue;
          if(random()<.16)tree(x,z,.044+.024*random(),true);
          else house(x,z,.027+.006*random(),.036,.018+.011*Math.floor(random()*3));
        }
      }
    } else {
      // Residential compounds and garden walls continue around the plaza.
      for(const s of sides) {
        for(let j=-4;j<=7;j++) {
          const z=j*.029;
          if(j===0 || j===4)continue;
          for(const u of [.194,.238]) {
            box(s*u,z,level,.007,.029,.004+.012*random(),clay);
            box(s*u,z-.014,level,.011,.009,.009+.017*random(),0x954329);
          }
          box(s*.216,z-.014,level,.044,.006,.008,0xb57254);
          if(j%3===0)tree(s*.265,z,.049+.036*random());
        }
        for(let j=0;j<7;j++) {
          const x=s*(.021+j*.027);
          box(x,-.18,level,.027,.006,.007+random()*.016,clay);
          box(x,-.199,level,.006,.037,.005,0x954329);
        }
      }
      for(let j=0;j<8;j++)pedestrian(put,()=>level+.0081,.003*sin(j*7),.062+j*.007,j);
      for(let j=0;j<8;j++)pedestrian(put,height,-.15+.007*sin(j),-.034+j*.021,j);
    }
    for(let i=0;i<2400*density;i++) {
      const a=i*2.39996,r=.245+1.68*random()**1.34;
      const x=r*cos(a),z=r*sin(a);
      if(kandy ? r<.413 || shore(x,z)<.03 : r<.316 || z>.17 && abs(x)<.23 && z<.38)continue;
      if(r<.86 && random()<(kandy?.18:.065))house(x,z,.033,.041,.022+.015*random());
      else tree(x,z,(.025+.044*random())*min(1.45,.64+r),r<.53 && i%4===0);
    }
  }
  if(leon) return {sea:false,datum,terrain,tint,populate,yaw:.22,tilt:-6,focusY:.057,home:.43,
    description:'The white roof vaults and twin bell towers face Parque Central. Beyond the streets are the León Viejo ruins and Momotombo volcano.'};
  return {sea:kandy,datum,terrain,tint,populate,
    yaw:kandy?.42:-.39,tilt:kandy?4:9,focusX:0,focusY:kandy?.059:.037,focusZ:0,home:kandy?.452:.434,
    description:kandy?'A white octagonal pavilion rises above the moat. The gold canopy of the relic shrine gleams against the wooded hills beyond Kandy Lake.':
      'A wooden walkway leads into the roofless church. Carved angels line the chancel above the red sandstone arches.'};
}

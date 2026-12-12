import { MathUtils } from 'three';

const {sin,cos,hypot,abs,PI,atan2}=Math;
const {smoothstep,lerp}=MathUtils;
const bank=x=>.276+.058*sin(5*x+.5);
const plaster=[0xe8c991,0xe5ab75,0xc17d5a,0xe9dcc6,0xd5b787];
const tile=[0x973829,0xa3472a,0x6a4940,0xbd6142];

// Axial streets continue from the bridge landing into the opposite town.
function noviSad({height,put,box,beam,lime,house,crowd,shaft,lamp},level,datum,density){
  const crossing=-.225;
  for(let j=0;j<7;j++) {
    const z=.154+j*.036;
    const y=level+.005;
    box(crossing,z,y,.029,.037,.004,0x777365);
    if(j===2 || j===4)box(crossing,z,datum-.024,.02,.008,.026+y,0x978777);
    for(const s of [-1,1]){
      const x=crossing+.014*s;
      box(x,z,y+.003,.002,.037,.003,0x6e99a2);
      if(j%2===1)lamp(x,z,y+.004);
    }
  }
  for(const s of [-1,1]) {
    const z=.262+s*.124;
    beam(crossing,z,level+.004,crossing,z+.05*s,level-.014,.029,0x777365);
  }
  // Connect the crossing to the lower gate through the riverside town.
  for (let i=0;i<32;i++){
    const x=crossing+.01*i,z=.131+.011*cos(i*.15);
    box(x,z,level,.0105,.012,.0008,0xc4b087);
    if(i%3===0)lamp(x,z+.007);
    if(i<12 && i%3===0){
      house(x,z-.027,.04,.027,.022,.015,plaster[i%5],tile[i%4],2,i,true);
      lime(x+.016,z-.018,i,.51);
    }
  }
  for(let i=-24;i<25;i++){
    const x=i*.025,z=bank(x)+.088;
    const a=-atan2(bank(x+.025)-bank(x-.025),.05);
    box(x,z,datum-.009,.026,.022,.022,0xbdac91,a);
    if(abs(x-crossing)>.025){
      if(i%2)lime(x,z+.011,i,1.22);else lamp(x,z);
    }
  }
  // Follow the bend of the river in front, breaking the inland blocks
  // around the church square and the boulevard from the bridge.
  for(let j=0;j<(density>.5?6:3);j++){
    const lane=x=>bank(x)+.119+j*.068-.007*j*sin(5*x+.5)+.009*sin(x*12+j);
    let x=-.65;
    for(let i=0;x<.65;i++){
      const seed=29*i+13*j;
      const w=.031+.027*sin(seed)**2,d=.027+.016*cos(seed*3)**2;
      x+=w/2;
      const z=lane(x),a=-atan2(lane(x+.01)-lane(x-.01),.02);
      const turn=i%5===2;
      box(x,z,height(x,z)-.002,w+.017,.012,.003,0xb5a58e,a);
      const u=x+.036*sin(a),v=z+.036*cos(a);
      if(abs(u-crossing)>.031+w/2 && !(abs(u-.074)<.077&&j<2)
        && !(abs(u+.405)<.068&&j===1)){
        const floors=2+(seed%3)+(j>2&&seed%4===0?2:0);
        house(u,v,PI+a+(turn?PI/2:0),turn?d:w,turn?w:d,.011*floors,
          plaster[seed%5],tile[seed%4],floors,seed,j===0);
      }else if(abs(u-crossing)>.044 && abs(u-.074)>.041)lime(u,v,i,1.13);
      x+=w/2+(i%4===0?.021:.005);
    }
  }
  box(crossing,.551,level-.001,.031,.38,.002,0x938b80);
  for(let i=0;i<14;i++)for(const sign of [-1,1])lime(crossing+sign*.021,.386+i*.026,i,.87);
  // Town hall with a projecting centre and a copper lantern.
  const hall=-.405,street=bank(hall)+.223,base=height(hall,street);
  house(hall,street,PI,.094,.032,.044,0xe8c88c,0x697873,3,4,true);
  box(hall,street-.015,base,.026,.018,.066,0xf1dcaf);
  for(const s of [-1,0,1])box(hall+.007*s,street-.025,base+.045,.004,.002,.014,0x4b453e);
  for(const [y,r,h] of [[.066,.021,.029],[.094,.012,.024]])put('roof',0x41756d,hall,base+y+h/2,street-.015,r,h,r,PI/4);
  shaft(hall,street-.015,base+.082,.006,.018,0xdcbb81);
  // A high pitched church roof and clock spire above the quay.
  const x=.074,z=.504,y=height(x,z);
  house(x,z,0,.046,.096,.045,0xdfbf89,0x5a7169,2,1,true);
  for(const s of [-1,1])put('tiles',0x56766f,x+s*.012,y+.058,z,.038,.002,.099,0,-s*.77);
  box(x,z-.046,y,.024,.023,.08,0xd7b67c);
  box(x,z-.046,y+.078,.028,.027,.004,0xe8dbbb);
  put('roof',0x40645f,x,y+.11,z-.046,.02,.058,.02,PI/4);
  for(const s of [-1,1]){
    for(let i=-1;i<=2;i++)box(x+s*.024,z+i*.018,y,.004,.004,.046,0xf6deb1);
    for(const t of [-1,1])put('roof',0x557064,x+s*.012,y+.088,z-.046+t*.012,.004,.021,.004,PI/4);
  }
  shaft(x,z-.046,y+.138,.0008,.011,0xe0b156);
  for(let i=-1;i<=1;i++)box(x+i*.006,z-.058,y+.05,.003,.001,.017,0x504134);
  crowd(-.024,.17,17,.073,.009);
  for(const [x,d] of [[.143,1],[-.377,-1]]){
    const z=bank(x);
    put('hull',0x294659,x,datum+.001,z,.012,.01,.054,PI/2);
    box(x,z,datum+.004,.087,.021,.006,0xe2d3b5);
    box(x+d*.023,z,datum+.01,.028,.018,.006,0xfaebc9,0,'block');
  }
}

const sites=[
  [/guaita fortress/i,'guaita',.36,11,'The keep and its bell tower stand on the lip of a limestone cliff. A wooded path descends from the gate.'],
  [/cesta tower/i,'cesta',-.28,9,'The stone stair follows Monte Titano’s crest toward a watchtower above the Witches’ Path.'],
  [/spiš castle/i,'spis',.3,14,'A round keep rises from crumbling pale walls. The lower court follows the hill down to the meadows.'],
  [/petrovaradin/i,'novi',-.62,13,'From the clock tower, the bridge crosses the Danube to the riverfront of Novi Sad.']
];
export function highFort(name,level){
  const site=sites.find(([match])=>match.test(name));
  if(!site)return null;
  const [,id,yaw,tilt,description]=site,sea=id==='novi',datum=level-.01,fields=id==='spis';
  function terrain(x,z,waves,y){
    const r=hypot(x,z);
    if(sea){
      const d=abs(z-bank(x))-.066;
      const high=level+.0001+.14*y*smoothstep(r,.52,1);
      return lerp(datum-.023,high,smoothstep(d,-.013,.014));
    }
    if(!fields){
      const ridge=z+(id==='guaita'?.12:-.29)*x+.022*sin(17*x);
      const drop=smoothstep(r,.143,.245)*smoothstep(hypot(.64*x,ridge),.08,.29);
      const hills=.042*sin(7*x+4*z)+.021*cos(14*z-3*x)+.008*waves;
      return level+.00012+drop*(hills-.136-.137*smoothstep(ridge,-.08,.16))
        +smoothstep(r,.44,1.34)*(.071+.092*y);
    }
    const valley=.041*waves+.012*sin(19*x+7*z)+.006*cos(33*z-6*x);
    return level+.00012+smoothstep(r,.112,.335)*(valley-.092)+smoothstep(r,.38,1.35)*(.32*y+.085+.032*waves);
  }
  function draw(kit,density){
    const {height,lime,house,put,beam,shaft,box}=kit;
    if(sea)noviSad(kit,level,datum,density);
    const path=t=>fields?[.1+t*.47,.046+.055*sin(t*7)]:
      [-.126-.37*t,-.008+.045*sin(9*t)-t*.138];
    for(let i=0;i<65&&!sea;i++){
      const [x,z]=path(i/65),[u,v]=path((i+1)/65);
      beam(x,z,height(x,z)-.004,u,v,height(u,v)-.004,.01,0xb99b72);
    }
    const noise=i=>{const q=sin(23.31*i+44.6)*4764.415;return q-Math.floor(q);};
    if(fields)for(let i=0;i<116;i++){
      const r=.128+noise(i)*.054,x=r*sin(i*2.4),z=r*cos(i*2.4);
      if(z<.025||x<-.041)lime(x,z,i,.23+noise(i+310)*.45);
    }
    const count=sea?730:fields?870:1210;
    for(let i=0;i<count*density;i++){
      const r=.163+noise(i)**1.32*1.1,x=r*sin(i*2.4),z=r*cos(i*2.4);
      if(sea&&(z>.09 || abs(x+.225)<.038) || !sea&&r<.29&&z>.04)continue;
      if(fields && r<.5 && cos(x*34-z*8)>.08)continue;
      if(!fields&&!sea && (sin(18*x+8*z)+cos(15*z-7*x)<-.2 || r<.21))continue;
      const y=height(x,z),scale=(.87+noise(i+390)*1.43)*(fields||sea?1:.69);
      if(fields||sea||i%3)lime(x,z,i,scale);
      else{
        shaft(x,z,y-.002,.0014,.022,0x65492c);
        put('pine',i%2?0x295838:0x466e35,x,y+.02*scale,z,.009*scale,.039*scale,.009*scale);
      }
    }
    if(!fields&&!sea){
      // Small clusters of tile roofs on the far slope, with cypress lanes.
      for(const [cx,cz] of (id==='guaita'?[[-.26,-.36],[.13,-.46],[.54,-.55]]:
        [[-.48,-.56],[.36,-.39]])){
        for(let i=0;i<15;i++){
          const x=cx+.038*(i%5-2),z=cz-.046*Math.floor(i/5)+.017*sin(x*17);
          const y=height(x,z);
          box(x,z,y-.023,.03,.024,.023,0xbba27e);
          house(x,z,-.26*cos(17*x),.03,.023,.014+.012*noise(i),plaster[i%5],tile[i%4],2,i);
          if(i<5)put('pine',0x304c32,x,height(x,z+.025)+.014,z+.025,.004,.037,.004);
        }
      }
    }
    if(fields)for(let i=0;i<29;i++){
      const x=.041*(i%10-4.5),z=-.422-.068*Math.floor(i/10)+.035*sin(x*6);
      if(abs(height(x,z)-height(x+.018,z))>.006)continue;
      house(x,z,.08,.032,.029,.018,plaster[i%5],tile[i%4],1,i);
    }
  }
  return {id,yaw,tilt,description,terrain,draw,sea,datum};
}

import { MathUtils } from 'three';

const {sin,cos,hypot,abs,PI,atan2}=Math;
const {smoothstep,lerp}=MathUtils;
const bank=x=>.276+.058*sin(5*x+.5);
const plaster=[0xe8c991,0xe5ab75,0xc17d5a,0xe9dcc6,0xd5b787];
const bluffRise=.038;
const tile=[0x973829,0xa3472a,0x6a4940,0xbd6142];

// Axial streets continue from the bridge landing into the opposite town.
function noviSad({height,put,box,beam,lime,house,crowd,shaft,lamp},level,datum,density){
  const crossing=-.225;
  for(let j=0;j<7;j++) {
    const z=.154+j*.036;
    const y=level+.005;
    box(crossing,z,y,.029,.037,.004,0x777365);
    if(j===2 || j===4)box(crossing,z,datum-.024,.02,.008,.024+y-datum,0x978777);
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
  const towpath=x=>.147+.038*smoothstep(x,-.21,-.084)+.012*sin(9*x);
  for(let i=0;i<51;i++){
    const x=crossing+.01*i,z=towpath(x);
    box(x,z,height(x,z)-.001,.011,.011,.002,0xc4b087,-atan2(towpath(x+.01)-z,.01));
    if(i%4===0)lamp(x,z+.006);
    if((i<6 || i>40) && i%3===0){
      house(x,z-.023,.04,.025,.019,.015,plaster[i%5],tile[i%4],2,i,true);
      lime(x+.016,z-.018,i,.51);
    }
  }
  // The path turns down the face of the bluff to the lower town.
  for(let i=0;i<31;i++){
    const t=i/30,z=.118+.067*t,x=.024*sin(t*PI*2);
    box(x,z,height(x,z)-.008,.013,.004,.009,0xcdb892);
  }
  for(let i=0;i<94;i++){
    const x=.15*sin(i*2.39),z=.141-.046*(x/.15)**2+.016*cos(i*21);
    if(abs(x)<.035 || z>towpath(x)-.014)continue;
    const y=height(x,z),r=.007+.012*cos(i*.73)**2;
    if(i%4===0)lime(x,z,i,.67);
    else put('rock',i%5?0xac9d82:0x8a876d,x,y-r*.42,z,r*1.28,r*1.5,r,i*.45);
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
    const lane=x=>bank(x)+.119+j*.052-.005*j*sin(5*x+.5)+.009*sin(x*12+j);
    let x=-.65;
    for(let i=0;x<.65;i++){
      const seed=29*i+13*j;
      const w=.024+.016*sin(seed)**2,d=.019+.011*cos(seed*3)**2;
      x+=w/2;
      const z=lane(x),a=-atan2(lane(x+.01)-lane(x-.01),.02);
      const turn=i%5===2;
      box(x,z,height(x,z)-.002,w+.017,.012,.003,0xb5a58e,a);
      const u=x+.029*sin(a),v=z+.029*cos(a);
      if(abs(u-crossing)>.031+w/2 && !(abs(u-.074)<.057&&j<3)
        && !(abs(u+.405)<.068&&j===1)){
        const floors=2+(seed%2)+(j>2&&seed%4===0?1:0);
        house(u,v,PI+a+(turn?PI/2:0),turn?d:w,turn?w:d,.008*floors,
          plaster[seed%5],tile[seed%4],floors,seed,j===0);
      }else if(abs(u-crossing)>.044 && abs(u-.074)>.041)lime(u,v,i,1.13);
      x+=w/2+(i%4===0?.021:.005);
    }
  }
  box(crossing,.551,level-.001,.031,.38,.002,0x938b80);
  for(let i=0;i<14;i++)for(const sign of [-1,1])lime(crossing+sign*.021,.386+i*.026,i,.87);
  // Town hall with a projecting centre and a copper lantern.
  const hall=-.405,street=bank(hall)+.201,base=height(hall,street);
  house(hall,street,PI,.094,.032,.044,0xe8c88c,0x697873,3,4,true);
  box(hall,street-.015,base,.026,.018,.066,0xf1dcaf);
  for(const s of [-1,0,1])box(hall+.007*s,street-.025,base+.045,.004,.002,.014,0x4b453e);
  for(const [y,r,h] of [[.066,.021,.029],[.094,.012,.024]])put('roof',0x41756d,hall,base+y+h/2,street-.015,r,h,r,PI/4);
  shaft(hall,street-.015,base+.082,.006,.018,0xdcbb81);
  // A high pitched church roof and clock spire above the quay.
  const x=.074,z=.504,y=height(x,z);
  house(x,z,0,.035,.068,.033,0xdfbf89,0x5a7169,2,1,true);
  for(const s of [-1,1])put('tiles',0x56766f,x+s*.009,y+.044,z,.029,.002,.071,0,-s*.77);
  box(x,z-.034,y,.019,.018,.061,0xd7b67c);
  box(x,z-.034,y+.059,.022,.021,.003,0xe8dbbb);
  put('roof',0x40645f,x,y+.083,z-.034,.016,.044,.016,PI/4);
  for(const s of [-1,1]){
    for(let i=-1;i<=2;i++)box(x+s*.018,z+i*.013,y,.003,.003,.034,0xf6deb1);
    for(const t of [-1,1])put('roof',0x557064,x+s*.009,y+.066,z-.034+t*.009,.003,.016,.003,PI/4);
  }
  shaft(x,z-.034,y+.104,.0008,.008,0xe0b156);
  for(let i=-1;i<=1;i++)box(x+i*.005,z-.043,y+.038,.002,.001,.013,0x504134);
  crowd(-.021,.189,15,.065,.005);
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
  const [,id,yaw,tilt,description]=site,sea=id==='novi',datum=level-.01-(sea?bluffRise:0),fields=id==='spis';
  function terrain(x,z,waves,y){
    const r=hypot(x,z);
    if(sea){
      const d=abs(z-bank(x))-.066;
      const ridge=hypot(x,.55*z+Math.max(0,z)*.69);
      const shoulder=1-smoothstep(ridge,.152,.213+.006*cos(54*x)+.005*waves);
      const high=level+.0001-bluffRise*(1-shoulder)+.14*y*smoothstep(r,.55,1);
      return lerp(datum-.023,high,smoothstep(d,-.013,.014));
    }
    if(!fields){
      const ridge=z+(id==='guaita'?.12:-.29)*x+.022*sin(17*x);
      const edge=hypot(x,z*(id==='guaita'?1.18:1.39));
      const drop=smoothstep(edge,.146,.239+.025*sin(39*x))*smoothstep(hypot(.64*x,ridge),.075,.282);
      const hills=.042*sin(7*x+4*z)+.021*cos(14*z-3*x)+.012*waves
        +.011*sin(22*x+14*z)*cos(8*z-10*x);
      return level+.00012+drop*(hills-.136-.137*smoothstep(ridge,-.08,.16))
        +smoothstep(r,.44,1.34)*(.071+.092*y);
    }
    const valley=.041*waves+.012*sin(19*x+7*z)+.006*cos(33*z-6*x);
    return level+.00012+smoothstep(r,.112,.335)*(valley-.092)+smoothstep(r,.38,1.35)*(.32*y+.085+.032*waves);
  }
  function draw(kit,density){
    const {height,lime,house,put,beam,shaft,box}=kit;
    if(sea)noviSad(kit,level-bluffRise,datum,density);
    const villages=id==='guaita'?[[-.413,-.323],[.181,-.397]]:[[-.206,-.365],[.429,-.398]];
    const path=t=>fields?[.1+t*.47,.046+.055*sin(t*7)]:
      [lerp(-.138,villages[0][0],t)+.044*sin(t*4*PI),lerp(0,villages[0][1],t)+.034*sin(t*2*PI)];
    for(let i=0;i<65&&!sea;i++){
      const [x,z]=path(i/65),[u,v]=path((i+1)/65);
      beam(x,z,height(x,z)-.004,u,v,height(u,v)-.004,.01,0xb99b72);
    }
    const noise=i=>{const q=sin(23.31*i+44.6)*4764.415;return q-Math.floor(q);};
    if(fields)for(let i=0;i<116;i++){
      const r=.128+noise(i)*.054,x=r*sin(i*2.4),z=r*cos(i*2.4);
      if(z<.025||x<-.041)lime(x,z,i,.23+noise(i+310)*.45);
    }
    const count=sea?980:fields?870:1700;
    for(let i=0;i<count*density;i++){
      const r=.163+noise(i)**1.32*1.1,x=r*sin(i*2.4),z=r*cos(i*2.4);
      if(sea&&(z>.09 || abs(x+.225)<.038) || !sea&&r<.29&&z>.04)continue;
      if(fields && r<.5 && cos(x*34-z*8)>.08)continue;
      if(!fields&&!sea && (sin(18*x+8*z)+cos(15*z-7*x)<-.2 || r<.21))continue;
      const y=height(x,z),scale=(.87+noise(i+390)*1.43)*(fields?1:sea?.69:.73);
      if(fields||sea||i%3)lime(x,z,i,scale);
      else{
        shaft(x,z,y-.002,.0014,.022,0x65492c);
        put('pine',i%2?0x295838:0x466e35,x,y+.02*scale,z,.009*scale,.039*scale,.009*scale);
      }
    }
    if(!fields&&!sea){
      // Continue the fractured rock and scrub down into the ravine.
      for(let i=0;i<154;i++){
        const x=.173*sin(i*2.4),z=(id==='guaita'?.108:.087)+.058*noise(i)-.058*(x/.173)**2;
        const h=height(x,z),r=.009+.018*noise(53+i);
        if(cos(45*x+16*z)<-.17)lime(x,z,i,.41+noise(i+81)*.69);
        else put('rock',i%5?0xbdb09a:0x938d77,x,h-r*.37,z,r,r*1.33,r*.81,i,-.28);
      }
      // A pair of hamlets follows the olive terraces. The trail ends by
      // the little campanile, in the first village across the saddle.
      for(const [cx,cz] of villages){
        for(let i=0;i<19;i++){
          const row=Math.floor(i/6),x=cx+.032*(i%6-2.5)+.011*sin(row*8),
            z=cz-.033*row+.015*sin(x*24)+.008*noise(i);
          const y=height(x,z);
          box(x,z,y-.021,.023,.019,.021,0xbba27e);
          house(x,z,-.3*cos(24*x),.023,.018,.011+.008*noise(i),plaster[i%5],tile[i%4],2,i);
          if(i<6)put('pine',0x304c32,x,height(x,z+.022)+.012,z+.022,.004,.031,.004);
        }
        const y=height(cx,cz);
        box(cx,cz,y-.012,.014,.014,.056,0xd6bb8b);
        box(cx,cz,y+.033,.006,.015,.008,0x55473b);
        put('roof',0x984a36,cx,y+.05,cz,.013,.013,.013,PI/4);
        for(let i=0;i<36;i++){
          const x=cx+(i%9-4)*.026,z=cz+.043+.02*Math.floor(i/9)+.021*sin(x*15);
          lime(x,z,i,.51);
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

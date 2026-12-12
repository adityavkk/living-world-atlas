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
  for(let i=-13;i<12;i++)for(let j=0;j<(density>.5?6:3);j++){
    const x=.051*i,z=.415+j*.066+.03*sin(5*x+.5)+.004*cos(i*4);
    if(abs(x-crossing)<.036 || abs(x-.075)<.046 && j<2)continue;
    const h=.028+.012*sin(i*28+j*9)**2;
    const seed=abs(i*29+j*7);
    house(x,z,PI,.048,.044,h,plaster[seed%5],tile[(seed+j)%4],3,seed,j<2);
    if(j%2 && i%2)lime(x,z-.03,seed,1.16);
  }
  // A high pitched church roof and clock spire above the quay.
  const x=.074,z=.456,y=height(x,z);
  house(x,z,0,.046,.096,.045,0xdfbf89,0x5a7169,2,1,true);
  for(const s of [-1,1])put('tiles',0x56766f,x+s*.012,y+.058,z,.038,.002,.099,0,-s*.77);
  box(x,z-.046,y,.024,.023,.08,0xd7b67c);
  box(x,z-.046,y+.078,.028,.027,.004,0xe8dbbb);
  put('roof',0x40645f,x,y+.11,z-.046,.02,.058,.02,PI/4);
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
    const crest=z-.048*sin(5*x)-.15*x;
    const slope=smoothstep(r,.112,.335);
    const fall=fields?.092:.14+.088*smoothstep(crest,-.035,.162);
    const valley=.041*waves+.012*sin(19*x+7*z)+.006*cos(33*z-6*x);
    return level+.00012+slope*(valley-fall)+smoothstep(r,.38,1.35)*(.32*y+.085+.032*waves);
  }
  function draw(kit,density){
    const {height,lime,house,put,beam,shaft}=kit;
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
    const count=sea?730:fields?870:2040;
    for(let i=0;i<count*density;i++){
      const r=.163+noise(i)**1.32*1.1,x=r*sin(i*2.4),z=r*cos(i*2.4);
      if(sea&&(z>.09 || abs(x+.225)<.038) || !sea&&r<.29&&z>.04)continue;
      if(fields && r<.5 && cos(x*34-z*8)>.08)continue;
      const y=height(x,z),scale=.87+noise(i+390)*1.43;
      if(fields||sea||i%3)lime(x,z,i,scale);
      else{
        shaft(x,z,y-.002,.0014,.022,0x65492c);
        put('pine',i%2?0x295838:0x466e35,x,y+.02*scale,z,.009*scale,.039*scale,.009*scale);
      }
    }
    if(!sea)for(let i=0;i<29;i++){
      const x=.041*(i%10-4.5),z=-.422-.068*Math.floor(i/10)+.035*sin(x*6);
      if(abs(height(x,z)-height(x+.018,z))>.006)continue;
      house(x,z,.08,.032,.029,.018,plaster[i%5],tile[i%4],1,i);
    }
  }
  return {id,yaw,tilt,description,terrain,draw,sea,datum};
}

// The foreground quay and medieval skyline use individual elevations. Work
// in millimetres, with +v facing out from each building towards the water.
const {PI,sin,cos,abs,hypot}=Math;
const stone=0xb9a282,cream=0xeedab6,oak=0x62442f,shade=0x292930,slate=0x3a4a58;
const gold=0xe8b852,amber=0xffd290,bronze=0x426b63;
const walls=[0x99533d,0xe3cc9c,0x987e66,0xbb6945,0xeadaba,0xab4530,0xd19b6c];
const signs=[-1,1];
function frame(kit,x,z,yaw,datum) {
  const {put,box,beam}=kit,c=cos(yaw),s=sin(yaw);
  const at=(u,v)=>[x+(u*c+v*s)/1000,z+(v*c-u*s)/1000];
  const block=(u,v,y,w,d,h,color,kind='terrace')=>
    box(...at(u,v),datum+y/1000,w/1000,d/1000,h/1000,color,yaw,kind);
  function line(u,v,y,U,V,Y,w,color){
    beam(...at(u,v),datum+y/1000,...at(U,V),datum+Y/1000,w/1000,color);
  }
  function dot(u,v,y,r,color){
    const [xx,zz]=at(u,v);
    put('turret',color,xx,datum+y/1000,zz,r/1000,.001,r/1000,yaw+PI/2,PI/2);
  }
  function lancet(u,v,y,w,h,light,trim=cream){
    const color=light?amber:shade,k=light?'streetlight':'terrace';
    block(u,v,y,w,1.2,h-.32*w,color,k);
    block(u,v,y+h-.36*w,w*.55,1.2,w*.28,color,k);
    for(const t of signs)line(u+t*w*.53,v+.38,y+h-.35*w,u,v+.38,y+h+.05*w,.85,trim);
  }
  return {at,block,line,dot,lancet};
}

function guild(kit,x,z,a,width,h,index,detail){
  const y=kit.height(x,z),w=width-1,d=43+(index%4)*3,v=d/2;
  const {at,block,line,lancet,dot}=frame(kit,x,z,a,y);
  const tint=walls[index%7], tile=[slate,0xa1513d,0x5a5963,0x7b4139][index%4];
  const trim=index%3?cream:stone, bays=w>=39?4:w<30?2:3, floors=h>=44?4:3;
  const rise=w*(index%3===0?.6:.72);
  const stepped=index%5!==1;
  kit.districtLot?.(x,z,(abs(cos(a))*w+abs(sin(a))*d)/2000,
    (abs(sin(a))*w+abs(cos(a))*d)/2000,y+(h+rise)/1000);
  block(0,0,-4,w,d,h+4,tint);
  block(0,0,-2,w+.5,d+1,5,stone);
  const slope=Math.atan2(rise,w*.5);
  for(const s of signs){
    const [u,t]=at(s*w*.25,0);
    kit.put('tiles',tile,u,y+(h+rise*.5)/1000,t,hypot(w*.5,rise)/1000+.001,.0018,(d+1)/1000,a,-s*slope);
  }
  block(0,0,h+rise-1,2,d+1,2,tile);
  // Brick shoulder steps with a cut-stone ledge on each. Some narrower
  // houses have a straight bargeboard, others a hoist over a grain hatch.
  const count=stepped?4+index%3:7;
  for(let k=0;k<count;k++){
    const g=w*(1-(k+.45)/count),dy=rise/count,b=h+dy*k;
    block(0,0,b,g,d,dy+.2,tint);
    if(stepped){
      block(0,v+1,b,g+.8,2.5,dy+.1,tint);
      block(0,v+1,b+dy,g+1.7,3.1,1,trim);
    }
  }
  if(!stepped)for(const t of signs)line(t*w*.5,v+1,h,0,v+1,h+rise,1.9,trim);
  block(0,v+2.3,h+1,5.5,1.1,6,oak);
  block(0,v+2.5,h+8,2.1,1.1,3,shade);
  if(index%3===0)block(0,v+4,h+7,1.6,9,1.3,oak);
  if(index%2===0)block(w*.29,-d*.2,h+rise*.37,4,5,rise*.57,tint);
  if(index%3===2)dot(0,v+3,h+rise*.67,1.9,gold);
  const pitch=(w-3)/bays;
  for(let j=0;j<floors;j++){
    const floor=h/floors,b=j*floor;
    block(0,0,b+floor-1.1,w+.7,d+2,1.3,trim);
    for(let i=0;i<bays;i++){
      const u=(i+.5-bays/2)*pitch;
      const lit=(index+3*i+j)%5===0;
      if(j===0||detail&&j===floors-1)lancet(u,v+.45,b+1,pitch*.55,floor-3,lit,trim);
      else block(u,v+.45,b+1.4,pitch*.53,1,floor-4,lit?amber:shade,lit?'streetlight':'terrace');
      if(detail&&j>0){
        block(u,v+1,b+1.4,.78,1,floor-4,trim);
        block(u,v+1,b+floor*.54,pitch*.59,1,.8,trim);
      }
      block(u,-v,b+2,pitch*.42,1,floor-4,lit?amber:shade,lit?'streetlight':'terrace');
    }
    if(detail&&index%3!==1){
      for(let k=0;k<=bays;k++)block((k-bays*.5)*pitch,v+.5,b,1.3,2,floor,trim);
    }
  }
  if(detail){
    for(const s of signs)for(let k=-1;k<=1;k++)
      block(s*w*.5,k*d*.26,h*.45,1,5,7,shade);
    if(index%4===2){
      block(0,v+2,11,w-3,5,1.6,oak);
      for(let i=-3;i<=3;i++)block(i*w*.12,v+4,12,1,1,4,bronze);
      block(0,v+4,16,w-3,1,1,bronze);
    } else {
      block(-w*.31,v+3,11,1,7,1.3,oak);
      block(-w*.31,v+6,6,1,4,5,index%3?0x8f2e20:bronze);
      dot(-w*.31,v+6.6,9,.98,gold);
    }
  }
}

function belfry(kit){
  const {shaft,put,box,height}=kit;
  const x=-.031,z=-.369,y=height(x,z);
  kit.districtLot?.(x,z,.032,.032,y+.2);
  box(x,z,y-.004,.048,.048,.117,stone);
  // Stepped buttresses, narrow louvred lights under Gothic heads, and a
  // black clock with a bright chapter ring on each of the four sides.
  for(let i=0;i<4;i++){
    const {block,dot,lancet,line}=frame(kit,x,z,i*PI/2,y);
    for(const t of signs){
      block(t*21,24,0,6,9,57,cream);
      block(t*21,24,57,5,6,56,cream);
      lancet(t*6,24.8,19,8,26,false,cream);
      for(let j=0;j<5;j++)block(t*6,25.4,23+j*4,7,.9,.9,stone);
    }
    for(const h of [14,48,54,79,108])block(0,24,h,50,4,2.3,cream);
    for(let k=-1;k<=1;k++){
      lancet(k*11,25,84,8,23,false);
      for(let j=0;j<4;j++)block(k*11,25.6,87+j*4,7,.9,1,stone);
    }
    dot(0,25,66.5,11.8,gold);dot(0,26,66.5,10.3,shade);
    for(let j=0;j<12;j++){
      const a=j*PI/6;
      dot(8.5*sin(a),26.8,66.5+8.5*cos(a),.76,gold);
    }
    line(0,27,66.5,5,27,71,1.15,gold);
    line(0,27,66.5,-4,27,69,1.15,gold);
    for(let j=-3;j<=3;j++)block(j*7,25,112,3,6,5,cream);
  }
  box(x,z,y+.11,.055,.055,.003,cream);
  for(const u of signs)for(const v of signs){
    const xx=x+u*.022,zz=z+v*.022;
    shaft(xx,zz,y+.11,.0051,.025,cream);
    shaft(xx,zz,y+.131,.0059,.003,stone);
    put('pine',slate,xx,y+.145,zz,.006,.024,.006);
    shaft(xx,zz,y+.156,.0007,.005,gold);
  }
  shaft(x,z,y+.113,.018,.033,slate);
  for(let i=0;i<12;i++){
    const a=i*PI/6,u=x+.0175*sin(a),v=z+.0175*cos(a);
    shaft(u,v,y+.116,.0011,.027,stone);
    box(u,v,y+.127,.0025,.0025,.009,amber,a,'streetlight');
  }
  for(const h of [.118,.14,.146])shaft(x,z,y+h,.02,.0027,bronze);
  put('pine',slate,x,y+.172,z,.021,.054,.021);
  // Gilded dragon weather vane.
  shaft(x,z,y+.197,.00062,.009,gold);
  box(x,z,y+.205,.012,.002,.002,gold);
  kit.beam(x-.005,z,y+.206,x-.008,z,y+.21,.0019,gold);
  put('sail',gold,x+.001,y+.208,z,.004,.006,.002);
}

// Follow the same shoreline function as the moat. A narrow masonry toe
// under the coping avoids an exposed bank between the road and canal.
export function graslei(kit,level,datum,density,bridge,outerCanal){
  const {put,height,box,shaft,lamp,lime,crowd}=kit;
  bridge(.235,0,.044,.142,true);
  bridge(0,.209,.037,.152);
  const busy=density>.68;
  function quay(x,z,a,i){
    box(x,z,datum-.009,.022,.013,level-datum+.0095,0x887b70,a);
    box(x,z,level+.0005,.022,.015,.0016,stone,a);
    if(i%2===0)shaft(x+.005*sin(a),z+.005*cos(a),datum-.004,.0014,.02,oak);
    if(i%5===1)lamp(x-.004*sin(a),z-.004*cos(a),level+.002);
  }
  for(let j=-8;j<=7;j++){
    const x=.021*j, offset=.014*cos(6*x),a=-Math.atan(.084*sin(6*x));
    if(j!==0)quay(x,.16-offset,a,j);
    if(abs(j)>1)quay(x,.264-offset,a+PI,j+9);
    if(j===-5||j===5)lime(x,.135-offset,j+8,.85);
  }
  for(let j=-19;j<=7;j++){
    if(abs(j)<2)continue;
    const z=.021*j,offset=.015*sin(9*z),a=PI/2-Math.atan(.135*cos(9*z));
    if(j>=-6)quay(.177+offset,z,a,20+j);
    quay(.294+offset,z,a+PI,21+j);
  }
  for(const x of [-.107,.085]){
    const z=.192-.014*cos(6*x);
    put('hull',x<0?0x843428:0x1d4453,x,datum+.001,z,.011,.006,.041,PI/2);
    box(x,z,datum+.004,.061,.014,.002,cream);
    for(let i=-3;i<=3;i++)box(x+i*.008,z,datum+.006,.002,.014,.0016,oak);
    box(x+.022,z,datum+.007,.009,.01,.004,slate);
    for(const s of signs)shaft(x+s*.026,z,datum+.005,.0006,.007,bronze);
  }
  // Small waterside terraces follow the bend, leaving the bridges and
  // the central view of the gate clear. Alternating fabric and timber bays.
  function cafe(x,z,i) {
    const y=height(x,z),canvas=[0xb24f3b,0x2c706b,0xe8b354,0x44546a][i%4];
    box(x,z,y,.022,.013,.0011,oak);
    for (const t of signs) {
      shaft(x+t*.006,z,y+.001,.0035,.0035,cream);
      for(const s of signs)box(x+t*.006,z+s*.0044,y+.001,.003,.002,.0024,slate);
    }
    if(i%3===0)return;
    shaft(x,z,y,.0006,.014,oak);
    for(let n=-3;n<=3;n++) {
      const cloth=n%2?canvas:cream;
      for(const t of signs)put('terrace',cloth,x+n*.0033,y+.012,z+t*.0037,
        .0085,.0009,.0034,PI/2,t*.36);
    }
  }
  for(let i=0;i<11;i++){
    const x=(i-5)*.029;
    if(i!==5)cafe(x,.288-.014*cos(x*6),i);
    if(i%2===0)lamp(x-.009,.267-.014*cos(x*6));
  }
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.029-.062;
    cafe(x,-.214,i+2);
    if(i%2===0)lime(x,-.198,i+5,1.2);
  }
  for(const side of signs){
    crowd(side*.083,.269,18,.046,.006);
    crowd(side*.093,-.206,13,.053,.006);
    for(let i=0;i<4;i++){
      const x=side*(.051+.027*i);
      box(x,.113,level,.019,.005,.0028,stone);
      if(i%2===0)lime(x,.113,i+7,1.22);
      else lamp(x,.113);
    }
  }
  crowd(.013,.137,14,.078,.005);
  crowd(.154,-.006,9,.009,.023);
  // Medieval warehouses, toll house and guild houses on the Graslei.
  // Shorter cornices sit beside taller, ornamented frontages.
  function row(x,z,a,start,plan,seed,rich){
    let cursor=start;
    for(const [j,[w,h]] of plan.entries()){
      const u=(cursor+w*.5)/1000;
      const xx=x+u*cos(a),zz=z-u*sin(a);
      cursor+=w;
      if(outerCanal(xx,zz)<.033)continue;
      guild(kit,xx,zz,a,w,h,j+seed,rich||density>.91);
    }
  }
  const grain=[[41,39],[29,33],[32,49],[44,54],[28,41],[36,42],[39,53],[31,32],[36,44],[34,48],[37,40]];
  row(.34,0,-PI/2,-425,grain,3,true);
  row(.34,0,-PI/2,31,[[43,45],[35,34],[29,46],[40,55]],15,true);
  row(-.265,0,PI/2,-138,grain.slice(0,8),6,false);
  row(0,-.26,0,-186,grain.slice(0,10),0,true);
  row(0,.318,PI,26,grain.slice(0,7),4,false);
  row(0,.318,PI,-190,grain.slice(0,4),0,false);
  belfry(kit);
  // The Lakenhalle adjoining the belfry, with dormers and buttresses.
  const z=-.369, y=height(.059,z);
  box(.059,z,y-.002,.123,.045,.043,stone);
  for(const s of signs)put('tiles',slate,.059,y+.054,z+s*.0115,.036,.002,.128,PI/2,s*.82);
  const hall=frame(kit,.059,z,0,y);
  for(let j=-5;j<=5;j++){
    hall.lancet(j*10,23,10,7,24,j%4===0);
    hall.block(j*10+4,23,0,2.5,5,39,cream);
    if(j%2===0){
      hall.block(j*10,14,45,6,7,11,stone);
      hall.block(j*10,18,49,3,1,5,shade);
      put('roof',slate,.059+j*.01,y+.059,z+.014,.006,.008,.006,PI/4);
    }
  }
  // Group distant houses along gently changing block lines. Every ridge
  // closes at the gable and rear elevations remain visible while orbiting.
  for(let j=0;j<16;j++)for(let i=-16;i<=16;i++){
    const seed=abs(i*97+j*53),x=.049*i+.008*sin(4*j),z=.478-j*.077+.005*sin(i*.61);
    if(abs(x)<.38&&z>-.315&&z<.354 || abs(x)<.149&&abs(z+.369)<.071)continue;
    if(abs(x-.34)<.051&&z>-.466&&z<.203||outerCanal(x,z)<.048)continue;
    if(abs(x)<.045&&z>0||abs(z)<.033&&x>0)continue;
    if(hypot(x,z)>(busy?.88:.67))continue;
    const h=.022+.018*abs(sin(seed*.27)),y=height(x,z);
    const tile=[slate,0x924732,0x694838,0x78412e,0x575660][seed%5],tint=walls[seed%7];
    box(x,z,y-.002,.043,.049,h+.002,tint);
    for(const t of signs)put('tiles',tile,x+t*.011,y+h+.009,z,.03,.0016,.051,0,-t*.71);
    // Recess the stair courses below the tiles along the entire pitch.
    for(let k=0;k<4;k++)box(x,z,y+h+.004*k,.031-.009*k,.049,.0042,tint);
    box(x,z,y+h+.0178,.003,.052,.0018,tile);
    for(const u of [-.012,0,.012])box(x+u,z,y+.008,.005,.05,h*.51,shade);
    box(x,z,y+.008+h*.26,.041,.051,.002,stone);
    if(seed%3===1)box(x+.009,z-.012,y+h+.007,.005,.005,.016,tint);
    if(i%4===0&&j%2===1)lime(x,z+.032,i+17,.96);
  }
}

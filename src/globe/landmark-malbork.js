// Town side at -z, river side at -x. The court and outer gate are on the
// same axis as the timber drawbridge on the High Castle model.
const {PI,cos,sin,abs,hypot,atan2,max,min,round}=Math;
const sides=[-1,1],half=PI/2;
const brick=0xb75238, fired=0x893725, dark=0x592e25, red=0xc45332;
const cream=0xe6c999, granite=0x89776a, slit=0x382421, tile=0xb44628;

export function malborkWard(kit,level,datum,density,bridge) {
  const {put,height,box,beam,shaft,lamp,lime,crowd,districtLot}=kit;
  const high=density>.7;
  bridge(-.27,.012,.031,.26,true);
  // A frame's u axis runs along the ridge, with v across it. Cladding,
  // corbels and buttresses are placed flush even on the skewed west wing.
  function frame(x,z,a) {
    const c=cos(a),s=sin(a);
    const point=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
    function block(u,v,y,w,d,h,paint,kind='terrace',roll=0){
      const [px,pz]=point(u,v);
      put(kind,paint,px,y+h/2,pz,w,h,d,a,roll);
    }
    function roof(length,width,top,rise,color){
      const span=width*.5+.002;
      for(const side of sides){
        const [px,pz]=point(0,side*span*.5);
        put('tiles',color,px,top+rise*.5,pz,hypot(span,rise)+.001,.0026,length+.004,
          a+half,side*atan2(rise,span));
      }
      block(0,0,top+rise-.001,length+.006,.003,.0028,fired);
      block(0,0,top-.002,length+.003,width+.004,.0024,dark);
      // Close the verge with a true stair gable. Pale blind tracery
      // runs almost to the top of the staggered pinnacles.
      const n=width>.035?4:3,pitch=width/(2*n+1);
      for(const end of sides)for(let i=-n;i<=n;i++){
        const u=end*length*.5,h=rise*(1-abs(i)/(n+1))+.002;
        block(u,i*pitch,top,.003,pitch+.00008,h,brick);
        block(u,i*pitch,top+h,.004,pitch+.0008,.0014,fired);
        if(h>.008)block(u+end*.0016,i*pitch,top+.002,.001,.45*pitch,h-.004,cream);
      }
    }
    return {block,point,roof};
  }
  function register(x,z,a,l,w,y){
    districtLot?.(x,z,(l*abs(cos(a))+w*abs(sin(a)))*.5,(l*abs(sin(a))+w*abs(cos(a)))*.5,y);
  }
  function hall(x,z,a,len,w,eave,rise,bays,paint,great=false){
    const {point,block,roof}=frame(x,z,a);
    const foot=min(...sides.flatMap(i=>sides.map(j=>height(...point(i*len/2,j*w/2)))))-.005;
    const top=height(x,z)+eave;
    register(x,z,a,len,w,top+rise);
    block(0,0,foot,len,w,top-foot,paint);
    block(0,0,foot,len+.002,w+.002,level+.008-foot,granite);
    block(0,0,top-.004,len+.001,w+.003,.003,fired);
    block(0,0,top-.012,len+.001,w+.0015,.0017,cream);
    roof(len,w,top,rise,paint===brick?tile:red);
    const step=(len-.004)/bays;
    for(let j=0;j<bays;j++) {
      const u=step*(j+.5-bays*.5),h=great?.022:.012,base=top-.016-h;
      const gap=great?.008:.005;
      // Paired lights and a pointed arch above each one.
      block(u,0,base,gap,w+.0016,h,slit);
      block(u,0,base+h-gap*.354,gap*.707,w+.0016,gap*.707,slit,'terrace',PI/4);
      block(u,0,base-.001,gap+.002,w+.003,.0015,fired);
      block(u,0,top-.009,.0024,w+.0016,.004,slit);
      if(great||high){
        block(u,0,base,.0009,w+.002,h+.0005,cream);
        block(u,0,base+h*.59,gap,w+.0023,.0011,fired);
        if(j%3===0)block(u-.0016,0,base+.002,.002,w+.0024,h*.43,0xf4b25f,'signLight');
      }
      if(base>level+.021)block(u,0,base-.012,.003,w+.0014,.007,slit);
      if(j===0)continue;
      const k=u-step*.5;
      if(great||j%2){
        block(k,0,foot,.0038,w+.008,base-foot+.007,brick);
        block(k,0,base+.006,.0034,w+.005,h-.004,fired);
        block(k,0,base+.005,.0046,w+.009,.0016,red);
      }
      if(j%3===1){
        block(k,0,top+rise-.006,.005,.008,.012,brick);
        block(k,0,top+rise+.005,.006,.009,.002,fired);
      }
    }
  }
  function gate(x,z,w,opening,h,angle=0) {
    const f=frame(x,z,angle),top=level+h;
    const spring=level+.017, pier=(w-opening)*.5;
    for(const s of sides) {
      f.block(s*(w+opening)/4,0,level-.006,pier,.028,h+.006,brick);
      f.block(s*(w*.5-.001),0,level-.006,.004,.034,h+.009,fired);
      f.block(s*opening*.25,0,spring+.003,opening*.68,.028,.008,brick,'terrace',-s*.79);
      f.block(s*opening*.25,.014,spring+.003,opening*.71,.003,.002,cream,'terrace',-s*.79);
      lamp(...f.point(s*(opening*.5+.003),.017));
    }
    f.block(0,0,spring+.009,opening+.002,.028,h-.026,brick);
    for(let j=-1;j<=1;j++)f.block(j*.008,0,top-.015,.004,.03,.009,slit);
    f.block(0,0,top-.005,w+.002,.03,.0016,cream);
    frame(x,z,angle+half).roof(.029,w,top,.023,red);
  }
  function wall(x,z,u,v,h) {
    const length=hypot(u-x,v-z),a=atan2(z-v,u-x);
    const f=frame((x+u)/2,(z+v)/2,a),foot=min(height(x,z),height(u,v))-.007;
    const top=height((x+u)/2,(z+v)/2)+h;
    f.block(0,0,foot,length+.002,.007,top-foot,brick);
    f.block(0,0,top-.003,length+.002,.009,.002,fired);
    const n=max(2,round(length/.009));
    for(let j=0;j<n;j++) {
      const t=(j+.5)*length/n-length/2;
      f.block(t,0,top,.0046,.007,.004,brick);
      if(j%3===1)f.block(t,0,top-.009,.0018,.008,.004,slit);
    }
  }
  function tower(x,z,w,h) {
    const y=height(x,z);
    box(x,z,y-.007,w,w,h+.007,brick);
    box(x,z,y+h-.019,w+.003,w+.003,.0024,cream);
    box(x,z,y+h-.005,w+.004,w+.004,.0045,fired);
    for(const i of [-1,0,1]){
      box(x+i*w*.25,z,y+h-.015,.0028,w+.0014,.008,slit);
      box(x,z+i*w*.25,y+h-.015,w+.0014,.0028,.008,slit);
    }
    put('roof',red,x,y+h+w*.33,z,w*.80,w*.67,w*.80,PI/4);
    put('roof',tile,x,y+h+w*.78,z,w*.263,w*.24,w*.263,PI/4);
    shaft(x,z,y+h+w*.89,.0009,.01,dark);
  }

  // Middle Castle. Facing the Nogat, the projecting Palace of the Grand
  // Masters joins the Great Refectory, whose long bays overlook the river.
  box(-.133,.089,level-.004,.035,.076,.074,fired);
  hall(-.133,.205,-half,.151,.044,.056,.033,10,0xb35c43,true);
  for(const dx of [-.151,-.115]){
    hall(dx,.089,-half,.077,.034,.071,.018,5,brick,true);
  }
  for(const s of sides){
    const x=-.16,z=.088+s*.028;
    box(x,z,level+.017,.019,.015,.049,brick);
    for(let j=0;j<4;j++)box(x-.01,z-.005+j*.0033,level+.019,.002,.0018,.042,cream);
    box(x,z,level+.063,.024,.021,.004,fired);
    put('roof',red,x,level+.079,z,.017,.025,.017,PI/4);
  }
  hall(.144,.139,-half,.222,.036,.044,.026,15,brick);
  hall(.139,-.053,-half,.148,.029,.034,.021,10,0xb25a40);
  hall(.083,.265,0,.115,.035,.039,.027,8,brick);
  hall(-.074,.272,0,.099,.028,.037,.022,7,0xa34b36);
  gate(0,.269,.051,.024,.052);
  tower(-.136,.278,.035,.057);
  tower(.148,.266,.034,.049);
  wall(-.125,.047,-.125,.027,.021);
  wall(-.125,.027,-.151,.027,.021);
  gate(-.136,.012,.032,.018,.039,-half);
  wall(-.155,.035,-.164,.215,.018);
  // Outer curtain follows the changing riverbank, returning behind the
  // High Castle to the infirmary. Leave a clear vista to the Old Town.
  wall(-.148,-.029,-.128,-.133,.023);
  wall(-.128,-.133,.14,-.133,.022);
  tower(-.127,-.133,.026,.034);
  tower(.14,-.133,.029,.041);
  hall(-.045,-.128,0,.112,.024,.031,.018,8,brick);
  wall(.172,-.131,.19,.297,.021);
  wall(.14,-.13,.172,-.131,.022);
  tower(.182,.027,.025,.044);
  tower(.184,.177,.025,.038);
  // Lower ward and service court, with warehouses and a working quay.
  wall(.19,.297,.118,.423,.019);
  wall(.118,.423,.024,.423,.019);
  wall(-.024,.423,-.132,.423,.019);
  gate(0,.423,.048,.025,.036);
  wall(-.132,.423,-.177,.3,.021);
  wall(-.177,.3,-.164,.215,.018);
  tower(-.178,.297,.026,.036);
  hall(.11,.347,-half,.105,.028,.031,.017,8,0xb25a40);
  hall(-.113,.365,-half,.083,.029,.029,.016,6,brick);
  for(let i=-2;i<=2;i++) {
    const z=.32+i*.022,x=-.21-.051*sin(z*4);
    box(x,z,datum-.001,.026,.022,.006,woodColor);
    shaft(x-.009,z,datum-.005,.0018,.019,woodColor);
    if(i%2===0)lamp(x+.009,z,datum+.004);
  }
  for(const [x,z] of [[-.263,.32],[-.29,-.095],[-.25,.27]]){
    put('hull',woodColor,x,datum+.002,z,.008,.006,.02);
    put('hull',0x63513e,x,datum+.005,z,.0065,.004,.016);
    shaft(x,z,datum+.003,.001,.029,dark);
  }
  for(const s of sides) {
    for(let i=0;i<7;i++){
      const z=.136+i*.017;
      if(i%2)lime(s*.082,z,i,.71);
      if(i%3===0)lamp(s*.034,z);
    }
    for(let i=0;i<9;i++)lime(s*(.07+.005*cos(i)),.316+.022*i,i,.88);
  }
  // A brick-edged stone apron links the cloisters and the refectory.
  // Break the paving into short runs so that it follows the court grade.
  for(const z of [.155,.229])for(let j=-5;j<6;j++) {
    const x=.019*j;
    if(!j)continue;
    const y=height(x,z);
    box(x,z,y-.001,.0191,.014,.002,j%2?0xbfa78b:0xc8b295);
    for(const s of sides)box(x,z+s*.0062,y+.001,.019,.0013,.0006,fired);
  }
  for(const x of [-.056,.056])for(let j=-3;j<=3;j++) {
    const z=.192+j*.01;
    box(x,z,height(x,z)-.001,.012,.0101,.0018,0xb9a98e);
  }
  const wx=.056,wz=.193,wy=height(wx,wz);
  shaft(wx,wz,wy-.001,.018,.003,granite);
  shaft(wx,wz,wy+.002,.015,.002,cream);
  shaft(wx,wz,wy+.004,.011,.007,brick);
  shaft(wx,wz,wy+.011,.012,.002,cream);
  shaft(wx,wz,wy+.013,.009,.0005,slit);
  for(const s of sides)box(wx+.009*s,wz,wy+.013,.0016,.002,.014,woodColor);
  frame(wx,wz,0).roof(.024,.019,wy+.028,.009,red);
  lamp(wx-.019,wz);
  lime(-.049,.177,1,1.64);
  crowd(.014,.193,18,.022,.04);
  crowd(-.073,.213,9,.016,.009);
  for(let i=0;i<32;i++){
    const z=.137+.014*i,u=.054*max(0,z-.431),v=.054*max(0,z+.014-.431);
    beam(u,z,height(u,z)-.007,v,z+.014,height(v,z+.014)-.007,.018,0xc4ae90);
    if(i%5===0)lamp(u+.013,z);
  }
  for(const s of sides){
    beam(s*.012,.105,level+.013,s*.012,.15,level+.013,.0016,woodColor);
    for(let j=0;j<=3;j++)shaft(s*.012,.107+j*.014,level,.0009,.014,woodColor);
  }
}
const woodColor=0x734325;

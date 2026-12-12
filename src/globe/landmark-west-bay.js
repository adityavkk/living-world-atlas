// The skyline is composed for the view from the museum, with a strip of
// planted shoreline in front of the towers. Units match the souq plan.
const {sin,cos,PI,abs,max,min,hypot,atan2}=Math;
const tau=2*PI, ivory=0xf1dfbd, alabaster=0xe9e5d5, bronze=0xa66f3f, brass=0xe3b16a;
const blue=0x1c5d79, cyan=0x388a94, steel=0x99b7bd, teak=0x8c4e27, ink=0x223e52;
const sides=[-1,1];
const shore=x=>-633+45*cos(.004*x);

export function westBay(d) {
  const {P,panel,hi,grade,palm,lamp,lot}=d;
  // Cylindrical Burj Doha, hourglass Tornado Tower, and twisting Al Bidda.
  // Interpolate on each straight-sided panel so the screen stays clear
  // of the glass even at the narrow waist and through the changing twist.
  function tower(x,z,h,R,type) {
    const y=grade(x,z),twist=type==='bidda', dome=type==='doha';
    const n=twist?3:hi?18:12,levels=hi?20:12;
    const skin=dome?0x937148:twist?0x346a86:0x175f73;
    const frame=dome?brass:twist?steel:0xc2d4d4;
    const profile=t=>{
      if(dome) {
        const a=max(0,(t-.83)/.17);
        return .982-.04*t+.04*sin(PI*t)-.884*(1-Math.sqrt(max(0,1-a*a)));
      }
      return twist?1:.645+.37*(2*t-1)**2;
    };
    lot(x,z,2*R,2*R,y+h);
    const pt=(i,t)=>{
      const a=tau*i/n+(twist?t*1.13+.22:0), r=profile(t)*R;
      return [x+r*sin(a),z+r*cos(a),y+6+t*(h+(twist?16*cos(a):0))];
    };
    P(ink,x,z,y+3,R*.81,R*.81,11,'turret');
    for(let j=0;j<n;j++){
      for(let i=0;i<levels;i++){
        const t=i/levels,v=(i+1)/levels;
        const corners=[pt(j,t),pt(j+1,t),pt(j+1,v),pt(j,v)];
        panel(skin,...corners);
        function face(a,b){
          const coords=[];
          for(let k=0;k<3;k++){
            const u=corners[0][k]*(1-a)+corners[1][k]*a;
            const w=corners[3][k]*(1-a)+corners[2][k]*a;
            const p=u*(1-b)+w*b;
            coords.push(k===2?p:p+((k===0?x:z)-p)*-.012);
          }
          return coords;
        }
        panel(frame,face(0,0),face(1,0),face(1,.09),face(0,.09));
        if(twist){
          for(let r=0;r<6;r++)panel(r===0?alabaster:steel,face(r/6,0),face(r/6+.018,0),face(r/6+.018,1),face(r/6,1));
        } else {
          if((i+j)%2===0||dome){
            panel(frame,face(0,0),face(.11,0),face(1,1),face(.89,1));
            panel(frame,face(1,0),face(.89,0),face(0,1),face(.11,1));
          }
          if(dome&&hi)panel(ivory,face(.46,0),face(.53,0),face(.53,1),face(.46,1));
        }
        if((i*7+j*11)%6===0&&i<levels-2){
          const [u,w,b]=face(.53,.45);
          P(dome?0xf1a33e:0x7de8ff,u,w,b,twist?6:3,1.3,1.3,'neon',tau*(j+.5)/n+(twist?t*1.13+.22:0));
        }
      }
      panel(frame,pt(j,1),pt(j+1,1),[x,z,y+h+6]);
    }
    if(dome){
      P(brass,x,z,y+h+18,1.65,1.65,26);
      P(0xff7c44,x,z,y+h+31,2.5,2.5,2.5,'neon');
    }
  }
  tower(-42,-714,146,42,'bidda');
  tower(104,-697,174,24,'doha');
  tower(375,-753,176,33,'tornado');

  // Paired faceted Palm Towers. Tall silver fins fork above the glass.
  for(const s of sides){
    const x=229+s*30,z=-766+18*s,y=grade(x,z);
    lot(x,z,51,49,y+182);
    P(blue,x,z,y+78,41,40,163);
    for(let i=-2;i<=2;i++){
      const u=x+i*8.3,H=161+7*abs(i),v=z+20-abs(i)*2;
      P(i%2?cyan:0x38637b,u,v,y+H*.5,8.25,11,H);
      P(steel,u+3.8,v+6,y+H*.5,1,2,H);
      if(i%2===0)P(0x68bdd9,u-3.5,v+6,y+H*.5,1,1,H,'neon');
    }
    for(const t of sides){
      P(alabaster,x+21*t,z,y+86,4.5,45,176);
      panel(steel,[x+t*24,z+23,y+175],[x+t*1,z+23,y+159],[x+t*24,z-23,y+182]);
    }
    for(let k=0;k<11;k++)P(steel,x,z+26,y+11+13*k,42,1,1);
  }
  // Sheraton's broad white stepped terraces stand on a projecting point,
  // leaving the lagoon visible between the souq and the business district.
  const X=508,Z=-717,Y=grade(X,Z);
  lot(X,Z,172,96,Y+76);
  for(let j=0;j<10;j++){
    const w=167-11*j,b=Y+7*j;
    P(ink,X,Z,b+3,w,88-5*j,7);
    P(ivory,X,Z,b+6,w+3,91-5*j,2.6);
    for(let k=-1;k<=1;k++)P(alabaster,X+k*w*.39,Z,b+4,3,89-5*j,6);
    if(hi)for(let k=-3;k<=3;k++)P(0xffd281,X+k*w*.117,Z+44.6-2.5*j,b+3,3.2,1.5,2,'signLight');
  }
  P(brass,X,Z,Y+71,83,45,4);
  P(ivory,X,Z,Y+74,68,38,4);
  // Secondary towers in broken groups, with stepped crowns, diagonal
  // cuts and projecting glazed observation rooms.
  function block(x,z,h,w,i) {
    const y=grade(x,z),c=[0x357c89,0x295273,0x788993,0x4c7081,0x517b99][i%5];
    lot(x,z,w,w,y+h+9);
    P(c,x,z,y+h*.5-5,w,w*.85,h+10,'block');
    P(i%3?steel:ivory,x,z,y+h+1,w+2,w*.85+2,3);
    if(i%2===1) {
      P(blue,x,z,y+h+6,w*.65,w*.62,9);
      P(ivory,x+w*.4,z,y+h*.5,w*.13,w*.92,h+14);
      P(0x83e4ea,x-w*.4,z+w*.43,y+h*.53,1,1.2,h*.93,'neon');
    } else {
      const u=x-w*.24;
      P(ink,u,z+w*.365,y+h*.46,w*.33,w*.25,h*.97);
      P(steel,u,z+w*.365,y+h*.92,w*.4,w*.33,4);
      P(brass,u,z+w*.365,y+h*.98,w*.37,w*.29,2);
      if(i%4===0)P(steel,u,z+w*.365,y+h+6,1,1,22);
    }
  }
  const groups=[[-360,103,45],[-290,145,61],[-197,116,72],[-125,79,49],[36,121,46],
    [163,92,37],[287,134,48],[651,143,48],[745,81,51],[844,102,58]];
  for(const [i,[x,h,w]] of groups.entries())block(x,shore(x)-107-37*sin(i),h,w,i);
  for(let k=0;k<19;k++){
    const x=-435+72*k;
    block(x,-882-33*cos(k*3),96+68*sin(k*15)+20*cos(k),43+11*sin(k*4),k);
  }
  for(let i=-12;i<30;i++){
    const x=i*32,z=shore(x);
    P(0xbfae8b,x,z-6,3,33,19,18,'quay',.18*sin(x*.004));
    P(ivory,x,z-6,12,33,20,2,'quay',.18*sin(x*.004));
    if(i%2===0)lamp(x,z-11,20);
    if(i%3===1||i%3===-1)palm(x,z-24,27);
    else P(i%3?0x487045:0x507836,x,z-24,16,14,8,7,'crown');
  }
}

// Model each scaled dhow in its own bow-to-stern frame. The keel narrows
// into a pointed prow while the transom remains wide under the aft canopy.
export function dhow({P,panel,water,hi},x,z,a,k,paint,sailing=false){
  const pt=(u,v,y)=>[x+k*(cos(a)*u+sin(a)*v),z+k*(cos(a)*v-sin(a)*u),water+y*k];
  const part=(c,u,v,y,w,d,h,kind)=>P(c,...pt(u,v,y),w*k,d*k,h*k,kind,a);
  function spar(c,A,B,w) {
    const [u,v,y]=pt(...A),[U,V,Y]=pt(...B);
    P(c,(u+U)*.5,(v+V)*.5,(Y+y)*.5,hypot(U-u,V-v,Y-y),w*k,w*k,'terrace',atan2(v-V,U-u),atan2(Y-y,hypot(u-U,v-V)));
  }
  const sections=[[-28,0,11],[-20,5.3,7],[-8,7.6,5],[8,7.9,5],[19,6.7,7],[26,5,10]];
  for(let i=1;i<sections.length;i++){
    const [u,b,y]=sections[i-1],[v,c,h]=sections[i];
    for(const s of sides){
      const lo=pt(u*.78,s*b*.63,-2.8),end=pt(v*.78,s*c*.63,-2.8);
      const top=pt(u,s*b,y),tip=pt(v,s*c,h);
      panel(i%2?0x81401e:0x90481f,lo,end,tip,top);
      panel(paint,top,tip,pt(v,s*c,h+1.4),pt(u,s*b,y+1.4));
      if(hi)spar(ivory,[u,s*b,y+1.4],[v,s*c,h+1.4],.58);
    }
    const deck=[pt(u,b,y),pt(v,c,h),pt(v,-c,h)];
    if(i!==1)deck.push(pt(u,-b,y));
    panel(teak,...deck);
  }
  panel(teak,pt(26,-5,10),pt(26,5,10),pt(20.28,3.15,-2.8),pt(20.28,-3.15,-2.8));
  part(0x392a1c,-3,0,24,1.15,1.15,40);
  part(paint,14,0,16,22,14,1.5);
  for(const s of sides)for(const u of [6,22])part(teak,u,s*6,11,1.1,1,10);
  part(0xfed083,6,5,14,1.8,1.7,2.6,'streetlight');
  spar(teak,[-23,0,17],[10,0,42],1.1);
  spar(ink,[-26,0,10],[-3,0,43],.45);
  spar(ink,[22,0,13],[-3,0,43],.45);
  if(sailing){
    panel(ivory,pt(-22,1,17),pt(9,1,41),pt(16,1,21));
  } else {
    spar(ivory,[-22,0,17],[6,0,38],1.75);
    part(bronze,19,0,20,1,1,13);
    part(0x881d40,23,0,24,8,.6,4.5);
    part(ivory,20,0,24,2,.8,4.5);
  }
}

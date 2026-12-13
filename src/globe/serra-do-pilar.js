// Elevated terrace, church, cloister and gardens on the Gaia side of the bridge.
const { PI, sin, cos } = Math;

export function serraDoPilar({ put, lamp, tree, cream, iron, timber }) {
  const x=.253,z=-.217,deck=.154, granite=0xad9276, sand=0xd7bb95;
  for(let i=0;i<3;i++) {
    const u=.192+i*.017,y=deck-.015*(2-i);
    put('terrace',granite,(u+.388)/2,y-.054,z,.388-u,.108,.175-i*.016);
    put('terrace',i===2?sand:0x68854a,(u+.388)/2,y,z,.39-u,.002,.177-i*.016);
    for(let j=-4;j<=4;j++) {
      put('terrace',cream,u,y+.002,z+.016*j,.004,.005,.014);
      if((i+j)%3===0)lamp(u+.002,z+.016*j,y);
    }
  }
  const rotunda=(kind,c,u,y,v,w,h,d,a=0)=>
    put(kind,c,x+.8*(u-x),deck+.75*y,z+.8*(v-z),.8*w,.75*h,.8*d,a);
  const drum=(r,y,h,c)=>rotunda('turret',c,x,y+h*.5,z,r,h,r);
  drum(.04,0,.062,sand);
  drum(.043,.058,.005,cream);
  drum(.038,.063,.01,granite);
  rotunda('bazaarDome',0xa8684b,x,.073,z,.038,.027,.038);
  drum(.006,.098,.011,cream);
  drum(.003,.109,.008,iron);
  rotunda('terrace',iron,x,.115,z,.009,.001,.001);
  for(let i=0;i<24;i++){
    const a=2*PI*i/24;
    const u=x+.04*sin(a),v=z+.04*cos(a);
    rotunda('terrace',i%2?cream:0x524636,u,.036,v,.004,i%2?.048:.019,.003,a);
    rotunda('terrace',sand,u,.067,v,.002,.01,.002,a);
    if(i%4===0)rotunda('streetlight',0xffdc88,u,.036,v,.002,.009,.004,a);
  }
  put('terrace',cream,.297,deck+.014,z,.038,.028,.036);
  put('terrace',0x95452b,.297,deck+.029,z,.04,.003,.038);
  // The open arcade faces an enclosed court. Recess the terracotta
  // roof behind two stone cornices, with a solid drum on the outside.
  const cx=.343;
  put('turret',sand,cx,deck+.002,z,.044,.004,.044);
  put('turret',0x7b964c,cx,deck+.004,z,.021,.001,.021);
  put('turret',cream,cx,deck+.006,z,.008,.004,.008);
  put('turret',0x5f9f9a,cx,deck+.008,z,.006,.001,.006);
  for(let i=0;i<32;i++){
    const a=PI*i/16;
    const band=(r,y,w,h,d,c)=>put('terrace',c,cx+r*sin(a),deck+y,z+r*cos(a),w,h,d,a);
    band(.039,.016,.0083,.028,.004,sand);
    band(.04,.005,.0085,.006,.005,granite);
    band(.04,.029,.0085,.003,.005,cream);
    if(i%2===0){
      band(.041,.017,.003,.011,.0009,iron);
      band(.041,.011,.004,.001,.0015,cream);
    }
    band(.026,.014,.0019,.023,.003,cream);
    band(.026,.022,.0035,.005,.003,cream);
    band(.026,.026,.0056,.005,.004,cream);
    band(.033,.029,.008,.002,.017,granite);
    for(let k=0;k<3;k++)band(.033,.031+k*.0018,.008-k*.0004,.002,.015-.005*k,i%4?0xa95635:0xbc6a43);
  }
  // The rear court has a paved walk and a shaded garden on the ridge.
  for(let i=-6;i<=6;i++){
    const u=.409;
    const v=z+i*.014;
    if(i%3===0)tree(u+.014,v,.019);
    put('terrace',granite,u,deck-.052,v,.042,.088,.015);
    put('terrace',i%4===0?sand:0x667d43,u,deck-.008,v,.043,.003,.014);
    put('terrace',cream,u+.016,deck-.003,v,.0025,.01,.014);
    if(i%3!==0) {
      put('trunk',timber,u,deck+.001,v,.0018,.017,.0018);
      put('crown',0x426236,u,deck+.012,v,.007,.017,.007);
    }
  }
  // Balustrade and approach steps on the overlook.
  for(let i=-7;i<=7;i++){
    put('terrace',cream,.227,deck+.005,z+.009*i,.002,.01,.002);
    if(i%3===0)put('streetlight',0xffdb8b,.227,deck+.011,z+.009*i,.002,.002,.002);
  }
  put('terrace',cream,.227,deck+.009,z,.003,.002,.13);
  for(let i=0;i<10;i++)put('terrace',sand,.194+.0034*i,deck-.030+i*.003,z+.052,.004,.005,.023);

}

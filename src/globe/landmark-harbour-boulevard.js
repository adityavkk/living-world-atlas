// Primorskyi Boulevard descends onto a working harbour. Keep the
// pedestrian axis east of the theatre and align it to the lower landing.
const {sin,cos,PI,abs,hypot}=Math;
const cream=0xffedc9,iron=0x344554, ochre=0xe5ad50,green=0x396456;
export function portBoulevard({height,box,put,shaft,beam,crowd,lime,lamp}) {
  const axis=.086;
  for(let i=0;i<12;i++){
    const z=.109+i*.006,y=height(axis,z);
    box(axis,z,y-.002,.056,.0062,.0026,i%2?0xdec999:0xd7c9ad);
    for(const s of [-1,1]){
      box(axis+.026*s,z,y+.0006,.001,.0061,.0006,0xa6784a);
      if(i%3===1)lamp(axis+.023*s,z);
      if(i%4===0)lime(axis+.032*s,z,i,1);
    }
  }
  crowd(axis,.145,20,.019,.029);
  // Mooring platforms with fenders and passenger launches.
  for(const [j,u] of [-.212,.111,.275].entries()){
    const z=.233+.025*j;
    box(u,z-.042,-.001,.022,.124,.008,0xa39681);
    for(let i=-2;i<=2;i++){
      const v=z-.04+i*.022;
      shaft(u+.009,v,-.003,.0023,.012,iron);
      box(u,v,.007,.022,.001,.0005,0x7b715e);
    }
    const x=u-.028;
    put('crown',j?0x304f60:0x832e22,x,.003,z,.016,.006,.05);
    box(x,z,.005,.025,.078,.004,cream);
    box(x,z,.009,.021,.055,.01,0xf9f2db);
    box(x,z,.013,.022,.048,.004,iron);
    box(x,z-.01,.019,.019,.019,.008,cream);
    box(x,z-.01,.022,.02,.017,.003,0x395570);
    box(x,z+.014,.019,.007,.008,.009,0xae5036);
    shaft(x,z-.009,.027,.0006,.017,iron);
    for(let n=-3;n<=3;n++)box(x,z+n*.006,.013,.0225,.003,.0035,n%3?0x467287:0xffcb70,0,n%3?'terrace':'streetlight');
  }
  // Freight cranes on a long breakwater, with the lighthouse at its tip.
  for(const s of [-1,1]){
    const x=s*.44;
    box(x,.314,-.011,.048,.382,.019,0x70787a);
    box(x,.311,.008,.051,.383,.003,0xb3aba0);
    for(let i=0;i<4;i++){
      const v=.298+i*.052;
      for(const end of [-1,1]){
        beam(x+.018*end,v,.009,x,v,.058,.004,iron);
        beam(x,v+.016*end,.009,x,v,.058,.004,iron);
      }
      shaft(x,v,.052,.007,.042,ochre);
      box(x,v,.083,.022,.017,.012,ochre);
      beam(x+s*.028,v,.083,x-s*.065,v,.118,.005,ochre);
      beam(x+s*.028,v,.083,x,v,.122,.002,iron);
      beam(x,v,.122,x-s*.065,v,.118,.001,iron);
      shaft(x-s*.064,v,.066,.0005,.053,iron);
    }
  }
  const x=.425,z=.493;
  shaft(x,z,.009,.011,.074,cream);
  shaft(x,z,.083,.014,.004,iron);
  box(x,z,.087,.014,.014,.012,0xffc057,0,'streetlight');
  put('pine',0xa9382c,x,.104,z,.012,.013,.012);
}

// Successive parallel streets step back from the Black Sea. Recessed
// courtyards and tree belts alternate with belvederes and zinc roofs.
export function operaDistrict({put,height,density}) {
  const paint=[0xf0cb96,0xd8b486,0x92b7af,0xf9dbb0,0xdda281,0xe8d5ae];
  const zinc=[0x385e65,0x526577,0x9a5540,0x499184,0x857666];
  const seed=i=>abs(sin(4.224*i+.138));
  for(let j=-1;j<9;j++)for(let i=-8;i<=8;i++){
    const cx=.132*i+.034*j,cz=.018-.112*j;
    if(hypot(cx,cz)<.513 || hypot(cx,cz)>1.13)continue;
    const key=31*j+i;
    const park=seed(key)<.22;
    for(let k=0;k<3;k++){
      const x=cx+.038*(k-1),z=cz-.003*k;
      const y=height(x,z);
      if(y<.006)continue;
      const h=.025+.032*seed(8*key+k)+.006*(j%3);
      if(!park){
        const wall=paint[abs(key+k)%paint.length],roof=zinc[abs(key-k)%5];
        put('block',wall,x,y+.5*h-.004,z,.038,h+.008,.055,.078);
        put('terrace',cream,x,y+h,z,.039,.003,.058,.078);
        put('mansard',roof,x,y+h+.006,z,.028,.013,.04,.078+PI/4);
        if(k===2 && j%3===1){
          put('turret',wall,x+.008,y+h+.009,z+.017,.011,.023,.011);
          put('bazaarDome',green,x+.008,y+h+.021,z+.017,.013,.016,.013);
          put('turret',ochre,x+.008,y+h+.038,z+.017,.0007,.007,.0007);
        }
      }
      if(park || density>.7){
        const v=z+(park?-.013:.039), g=height(x,v);
        put('trunk',0x60503e,x,g+.009,v,.002,.022,.002);
        put('crown',k%2?0x4f7839:0x697e39,x,g+.022,v,.014,.019,.014);
      }
    }
  }
}

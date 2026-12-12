// Placed on the same sampled relief as the street blocks. The foreground
// stays open so the museum or library is visible from the arrival angle.
export function promenade(iso, put, height, random) {
  function palm(x,z,h) {
    const y = height(x,z);
    if (y < 0.003) return;
    put('trunk',0x7c5130,x,y+h/2-0.003,z,0.003,h+0.007,0.003);
    for (let i=0;i<7;i++) {
      const a=i*2*Math.PI/7+z*23;
      put('crown',i%2 ? 0x367147 : 0x6c903f,x+0.009*Math.cos(a),y+h,z-0.009*Math.sin(a),
        0.015,0.003,0.005,a,-0.4+0.25*(i%3));
    }
  }
  if (['EG','IL','QA','ER'].includes(iso)) {
    for (let i=-5;i<=5;i++) {
      const x=0.062*i;
      if (iso==='ER') {
        for (const side of [-1,1]) palm(side*0.19,x,0.045+random()*0.017);
      } else {
        palm(x,-0.147+0.023*Math.sin(x*9),0.041+random()*0.015);
      }
    }
  }
  if (iso==='QA') {
    // Limestone tiers and the two colonnades of Katara's amphitheatre.
    const x=0.229,z=-0.087;
    for (let j=0;j<6;j++) {
      const r=0.041+j*0.008;
      for(let i=-10;i<=10;i++) {
        const a=i*Math.PI/20;
        const u=x+r*Math.sin(a), v=z-r*Math.cos(a), top=0.02+0.006*j;
        put('terrace',j%2?0xe1bd89:0xf9dbac,u,top/2,v,r*0.167,top,0.009,-a);
        if (j===5 && i%2===0) {
          put('turret',0xf9dfbc,u,top+0.014,v,0.0028,0.029,0.0028);
        }
        if(j===5) put('terrace',0xc79362,u,top+0.029,v,r*0.167,0.005,0.009,-a);
      }
    }
  }
  if (iso==='IL' || iso==='EG') {
    // Limestone breakwater and lateen sails offshore.
    for (let i=0;i<19;i++) {
      const t=i/18, x=0.36-0.24*t*t, z=-0.14-0.31*t;
      put('rock',0xaa967d,x,0.004,z,0.028,0.016,0.022,t);
    }
    for(let i=0;i<4;i++) {
      const x=-0.38+i*0.214,z=-0.59-0.05*Math.sin(i*3.4);
      put('hull',0x7b4228,x,0.002,z,0.033,0.008,0.011);
      put('trunk',0x5a4338,x,0.028,z,0.002,0.051,0.002);
      put('sail',0xfff1d0,x+0.008,0.032,z,0.017,0.041,0.002,0,0.44);
    }
  }
}

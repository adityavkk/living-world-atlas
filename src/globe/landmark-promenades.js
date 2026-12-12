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
  if (iso==='EG') easternHarbour(put);
  if (iso==='IL') jaffa(put);
}

// Fort Qaitbay closes the western arm of Alexandria's Eastern Harbour.
function easternHarbour(put) {
  for (let i=0;i<24;i++) {
    const t=i/23, x=0.32-0.24*t*t, z=-0.164-0.32*t;
    put('rock',i%2 ? 0xb2a08e : 0xc4ae91,x,0,z,0.035,0.013,0.025,t);
    put('terrace',0xe1c396,x,0.01,z,0.036,0.009,0.034,0.94*t);
  }
  put('terrace',0xb79468,0.08,0.008,-0.484,0.143,0.026,0.099);
  put('qaitbay',0xe4c28d,0.08,0.046,-0.484,0.079,0.056,0.063);
  for (const i of [-1,1]) {
    for (const j of [-1,1]) {
      const x=0.08+i*0.037,z=-0.484+j*0.031;
      put('turret',0xeccf9d,x,0.05,z,0.011,0.062,0.011);
      put('turret',0xffe1a7,x,0.079,z,0.013,0.007,0.013);
    }
    for(let k=-2;k<=2;k++) {
      put('terrace',0xe6c183,0.08+0.012*k,0.076,-0.484+i*0.029,0.007,0.008,0.005);
      put('door',0x79513c,0.08+0.012*k,0.058,-0.484+i*0.0315,0.003,0.011,0.002);
    }
  }
  for (const [x,z] of [[-0.246,-0.37],[-0.07,-0.61]]) {
    put('hull',0x7b4228,x,0.002,z,0.033,0.008,0.011);
    put('trunk',0x5a4338,x,0.028,z,0.002,0.051,0.002);
    put('sail',0xfff1d0,x+0.008,0.032,z,0.017,0.041,0.002,0,0.44);
  }
}

// Rising limestone town, the campanile of St Peter's and the old fishing quay.
function jaffa(put) {
  for (let row=0;row<4;row++) {
    const z=-0.399+row*0.047;
    for (let i=-2;i<=2;i++) {
      const x=-0.266+i*0.047+0.009*(row%2);
      const h=0.035+row*0.011+0.021*Math.cos(i*1.24+row*0.6);
      put('house', [0xe6b080,0xf1cd9a,0xd59865][(row+i+3)%3],x,h/2,z,0.046,h,0.052);
      put('terrace',0xf7e3bb,x,h,z,0.048,0.004,0.054);
    }
  }
  put('jaffa',0xf4c488,-0.277,0.065,-0.314,0.028,0.13,0.03);
  put('terrace',0xffe4bf,-0.277,0.109,-0.314,0.032,0.004,0.034);
  put('door',0x593c2a,-0.277,0.119,-0.314,0.01,0.014,0.031);
  put('roof',0xa45839,-0.277,0.141,-0.314,0.023,0.026,0.023,Math.PI/4);
  put('quay',0xb89a7c,-0.238,0.004,-0.43,0.316,0.018,0.017);
  put('quay',0x917663,-0.085,0.004,-0.372,0.015,0.018,0.126);
  for(let i=0;i<6;i++) {
    const x=-0.315+0.031*i;
    put('hull',i%2 ? 0x518997 : 0xe5d7bd,x,0.003,-0.468,0.026,0.008,0.011,1.32);
    put('terrace',0xf6e8cc,x,0.012,-0.469,0.011,0.009,0.014);
  }
}

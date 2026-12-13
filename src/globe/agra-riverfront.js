import { yamuna, yamunaWidth } from './river-courses.js';

// Continue the bazaar and the riverbank planting upstream to the fort.
// The gate faces a broad approach between two smaller shopping streets.
export function fortQuarter({height, box, post, shadeTree, townhouse, rand}) {
  const gate = -1.273;
  const walk = (x,z,w,d,c) => box(c,x,z,height(x,z)-.003,w,d,.005);
  walk(gate,-1.143,.057,.31,0xcf946d);
  walk(gate,-1.193,.352,.043,0xe5bb8c);
  for (const side of [-1,1]) {
    const edge = gate+side*.029;
    walk(edge,-1.143,.003,.31,0xffdab2);
    for (let i=0;i<7;i++) {
      const z = -1.156+.028*i;
      shadeTree(edge+side*.014,z,.021+rand()*.01,i%3===0);
      const x = edge+side*.024;
      box(0xb4603c,x,z,height(x,z),.003,.028,.008);
    }
    for (let i=0;i<15;i++) {
      const x=gate+side*(.01+.011*rand()), z=-1.257+.23*rand();
      const y=height(x,z)+.002;
      post([0x2a6174,0xade0d3,0xffc144,0xe44e39][i%4],x,z,y,.0016,.006);
      post(0x8a542c,x,z,y+.006,.00125,.002);
    }
    for (let row=0;row<6;row++) {
      const x=gate+side*(.09+row*.062);
      const start = x < -1.49 || x > -.994 ? -1.46 : -1.135;
      for (let z=start;z<-.87;z+=.057+rand()*.014) {
        if (z<yamuna(x)+.165) continue;
        if (rand()<.17) shadeTree(x,z,.03,true);
        else townhouse(x,z,.042+.013*rand(),.038+.016*rand(),.02+.027*rand(),side,row===0);
      }
    }
  }
  // Stagger the roofs of the old quarter to the west. Across the river
  // small compounds break the line of orchards behind the towpath.
  for (let i=0;i<30;i++) {
    const x=-2.71+.058*i;
    const z=yamuna(x), bank=yamunaWidth(x);
    for (const side of [-1,1]) {
      shadeTree(x,z+side*(bank+.05+rand()*.026),.03+.014*rand());
      if (side===1 && x>-1.68) continue;
      for(let j=0;j<4;j++) {
        const v=z+side*(bank+.118+j*.073+.013*rand());
        if(rand() < (side===1 ? .82 : .40)) {
          townhouse(x,v,.038+.01*rand(),.043+.013*rand(),.025+rand()*.038,side,false);
        } else shadeTree(x,v,.023+.023*rand());
      }
    }
  }
}

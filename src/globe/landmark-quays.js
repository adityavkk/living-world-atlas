import { seine } from './landmark-districts.js';

const ivory = 0xffeed2, iron = 0x37434b, timber = 0x956345, brass = 0xf2ac46;
const seaPaint = [0x317c93, 0xe47449, 0x367568, 0x345576];

// Work in a local frame on each stretch of waterfront. +v points towards
// the water, and u follows the shoreline. Heights are relative to sea level.
function frame(put, x, z, yaw, side, level) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return (color,u,y,v,w,h,d,kind='quay',angle=0) => {
    put(kind,color,x+c*u+s*v*side,level+y,z-s*u+c*v*side,w,h,d,yaw+angle);
  };
}

function lamp(part,u,v,base) {
  part(iron,u,base+0.011,v,0.0016,0.022,0.0016);
  part(0xffd58b,u,base+0.023,v,0.004,0.005,0.004,'streetlight');
  part(iron,u,base+0.026,v,0.005,0.0012,0.005);
}

function cafe(part, u, top, color, full) {
  part(timber,u,top+0.009,0,0.0015,0.018,0.0015);
  part(color,u,top+0.018,0,0.012,0.007,0.012,'pine');
  part(ivory,u,top+0.021,0,0.005,0.003,0.005,'pine');
  part(ivory,u,top+0.006,0,0.01,0.0018,0.007);
  if (full) for (const i of [-1,1]) {
    part(timber,u+i*0.0075,top+0.002,0,0.0036,0.004,0.004);
    part(color,u+i*0.009,top+0.005,0,0.001,0.005,0.004);
  }
}

function stall(part, u, top, color, full) {
  part(timber,u,top+0.0035,0,0.022,0.007,0.009);
  for (const s of [-1,1]) {
    part(iron,u+s*0.01,top+0.012,0,0.001,0.014,0.001);
    if (full) part(s>0?brass:0x82ab57,u+s*0.005,top+0.008,0,0.009,0.002,0.007);
  }
  for (let i=-2;i<=2;i++) {
    part(i%2?ivory:color,u+i*0.005,top+0.019,0,0.005,0.002,0.016);
    if(full) part(i%2?ivory:color,u+i*0.005,top+0.017,0.0075,0.005,0.003,0.001);
  }
}

function mooring(part, u, v, top) {
  part(iron,u,top+0.002,v,0.0033,0.004,0.0033);
  part(brass,u,top+0.0045,v,0.005,0.0012,0.004);
}

function skiff(part, paint, full) {
  part(paint,0,0.002,0,0.023,0.005,0.008,'hull');
  part(ivory,0,0.006,0,0.018,0.0015,0.006,'hull');
  part(timber,0,0.007,0,0.014,0.001,0.0045,'hull');
  part(iron,-0.018,0.006,0,0.005,0.006,0.004);
  if (full) {
    for(const i of [-1,1]) part(ivory,i*0.006,0.008,0,0.002,0.0015,0.009);
    part(brass,0.003,0.008,0,0.005,0.002,0.005);
  }
}

// Use the existing low silhouette of the Seine boats as a pontoon, then
// articulate a glass cabin with mullions, an open bow and a wheelhouse.
function excursion(part, paris, full) {
  if (!paris) {
    part(0x243d54,0,0.002,0,0.037,0.007,0.011,'hull');
    part(ivory,0,0.007,0,0.058,0.004,0.017);
  }
  part(ivory,0,0.006,0,0.064,0.002,0.018);
  part(0x47778a,0,0.01,0,0.043,0.006,0.015);
  part(ivory,0,0.014,0,0.046,0.002,0.017);
  part(0x89b5bd,-0.003,0.0153,0,0.034,0.0013,0.013);
  part(ivory,0.019,0.017,0,0.009,0.005,0.011);
  part(0x2d5670,0.019,0.018,0,0.0095,0.002,0.0113);
  part(brass,0.019,0.02,0,0.012,0.001,0.013);
  if (!full) return;
  for(let i=-3;i<=3;i++) part(ivory,i*0.007,0.01,0,0.001,0.006,0.0156);
  for (const i of [-1,1]) {
    part(0xffda92,0,0.008,i*0.0077,0.041,0.001,0.0005,'streetlight');
    part(0xd95433,-0.025,0.008,i*0.006,0.005,0.002,0.003);
    part(0xc9e4db,-0.044,0.0004,i*0.012,0.034,0.0005,0.0015,'quay',i*0.21);
  }
}

function parisBanks(put, level, density) {
  const full = density > 0.85;
  const count = full ? 12 : 8;
  const step = 0.37/count;
  for (const direction of [-1,1]) {
    const slope = x => -Math.atan((seine(x+0.001)-seine(x-0.001))/0.002);
    const xBoat = direction < 0 ? -0.18 : 0.246;
    excursion(frame(put,xBoat,seine(xBoat),slope(xBoat),1,level),true,full);
    // Follow the river around both bends beyond the central bridges.
    // Thin the paving and trees with distance instead of ending at the bridge.
    for (const side of [-1,1]) for (let i=0;i<21;i++) {
      const x=direction*(.467+i*.045), yaw=slope(x);
      const part=frame(put,x,seine(x)+.078*side,yaw,-side,level);
      const width=.047/Math.cos(yaw);
      part(0xb69d81,0,.004,0,width,.025,.022);
      part(0xdbcdb4,0,.017,-.009,width,.0025,.04);
      if (i%2===0) {
        part(0x57473a,0,.028,-.019,.004,.024,.004);
        part(0x57703a,0,.044,-.019,.014,.015,.014,'crown');
      }
    }
    for (const side of [-1,1]) for (let i=0;i<count;i++) {
      const x=direction*(0.028+(i+0.5)*step), yaw=slope(x);
      const part=frame(put,x,seine(x)+0.076*side,yaw,-side,level);
      const w=step/Math.cos(yaw)+0.001;
      // A cut-stone wall and a lower towpath follow the bend exactly.
      part(0xb69d81,0,0.005,0,w,0.024,0.019);
      part(0xe5d1ae,0,0.017,0,w,0.0025,0.021);
      part(0xc4b49d,0,0.0015,0.013,w,0.009,0.009);
      if (i%3===0) {
        lamp(part,0,-0.004,0.018);
        if(density>0.6) mooring(part,0,0.014,0.006);
      } else if (side<0 && i%3===1 && density>0.6) {
        // Dark green hinged boxes of the Seine's book sellers.
        part(0x285746,0,0.021,0.001,0.022,0.006,0.009);
        part(0x386852,0,0.027,-0.003,0.022,0.008,0.001);
        for(let j=-1;j<=1;j++) part(j===0?brass:ivory,j*0.006,0.0245,0.002,0.005,0.001,0.005);
      } else if (side>0 && i===Math.floor(count/2)+1) {
        cafe(part,0,0.018,direction>0?0xb74c36:0x4d8085,full);
      }
    }
  }
}

// Find the first land-to-water crossing along each transect. Sampling the
// actual local relief also handles sloping peninsulas and irregular bays.
function shore(height,level,x,side) {
  let near=0;
  // On the harbour models the origin itself can be on the wet side.
  // Trace inland first to recover the actual quay under the old town.
  let start=0;
  while (height(x,near)<level && start>-8) near=side*(--start)*0.029;
  if (height(x,near)<level) return null;
  for (let j=start+1;j<=16;j++) {
    let far=side*j*0.029;
    if (height(x,far)>level) { near=far; continue; }
    for(let k=0;k<6;k++) {
      const mid=(near+far)/2;
      if (height(x,mid)>level) near=mid;
      else far=mid;
    }
    return (near+far)/2;
  }
  return null;
}

function occupied(kinds,x,z,r) {
  for (const key of ['house','block','quay','hull','qaitbay','girder','walkway','jaffa']) {
    for(const [matrix] of kinds.get(key)||[]) {
      const e=matrix.elements;
      if (Math.abs(x-e[12])>0.18 || Math.abs(z-e[14])>0.18) continue;
      const dx=Math.abs(x-e[12])-0.5*(Math.abs(e[0])+Math.abs(e[8]));
      const dz=Math.abs(z-e[14])-0.5*(Math.abs(e[2])+Math.abs(e[10]));
      if (dx<r && dz<r) return true;
    }
  }
  return false;
}

export function waterfrontLife({ put, height, seaLevel, paris, country, landmark, style, random, density, kinds }) {
  if (paris) return parisBanks(put,seaLevel,density);
  const name=landmark.name;
  const jaffa=/white city of tel aviv/i.test(name), alex=/bibliotheca alexandrina/i.test(name);
  const port=/port|harbou?r|bay|quay|marina|wharf|seafront|waterfront|riverfront|fishing|mindelo|havana|zanzibar|galle|dubrovnik|lamu/i.test(name);
  // Preserve ceremonial gardens, memorial sites and wild coasts.
  if (/mahal|memorial|slave|goree|gorée|elmina|cape coast|kampong|brunei|kinteh/i.test(name)) return;
  if (!port && !jaffa && !alex && landmark.kind!=='city' && style!=='danube') return;
  const full=density>0.85, simple=density<0.6;
  const fishMarket=style==='coral'||style==='veranda'||country.iso2==='CV';
  const paint=fishMarket ? 0xe47a3c : alex ? 0x338c9e : 0x317766;
  if (jaffa) {
    // Match the two arms and six occupied berths of the old Jaffa quay
    // in landmark-promenades. Keep the narrow return pier clear.
    const berth=frame(put,-0.238,-0.43,0,-1,0);
    for(let j=0;j<6;j++) {
      const u=-0.077+j*0.031;
      mooring(berth,u,0.006,0.013);
      if (full) {
        berth(timber,u,0.015,-0.003,0.007,0.004,0.005);
        berth(0xcca165,u+0.005,0.015,-0.003,0.003,0.004,0.004);
      }
    }
    lamp(berth,-0.144,0,0.013);
    lamp(berth,0.15,0,0.013);
    if (!simple) stall(berth,0.111,0.013,paint,full);
  }
  const width=0.092;
  const target=simple?2:full?5:3;
  let built=0, tour=false;
  const offset=(random()-0.5)*0.019;
  // Work from the near site outwards, reserving unbroken water around
  // the central landmark and the historic quarter on Jaffa's headland.
  for(const side of [-1,1]) for(const x0 of [0.19,-0.191,0.292,-0.296,0.421,-0.433,0.55]) {
    if (built>=target) return;
    const x=x0+offset;
    if (jaffa && x<0 || alex && x>0.24 || (jaffa||alex) && side>0) continue;
    const z=shore(height,seaLevel,x,side);
    if(z===null || Math.hypot(x,z)<0.18 || occupied(kinds,x,z,0.044)) continue;
    const left=shore(height,seaLevel,x-0.04,side), right=shore(height,seaLevel,x+0.04,side);
    if(left===null || right===null || Math.abs(left-right)>0.069 || Math.abs(left+right-2*z)>0.013) continue;
    const yaw=-Math.atan((right-left)/0.08);
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const point=(u,v)=>[x+c*u+s*v*side,z-s*u+c*v*side];
    const at=(u,v)=>height(...point(u,v))-seaLevel;
    const edge=Math.max(at(-0.041,-0.01),at(0,-0.01),at(0.041,-0.01));
    if (edge<0.001 || edge>0.026 || at(0,0.016)>0) continue;
    const [bx,bz]=point(0,0.031);
    const freeBoat = at(0,0.031)<-0.002 && at(-0.024,0.031)<-0.002 && at(0.024,0.031)<-0.002 &&
      !occupied(kinds,bx,bz,0.018);
    const top=Math.max(0.008,edge+0.001);
    const part=frame(put,x,z,yaw,side,seaLevel);
    part(fishMarket?0xa78564:0xc6ab8e,0,top/2-0.004,0,width,top+0.008,0.024);
    part(0xefd7ae,0,top+0.0008,0,width+0.001,0.0016,0.025);
    const deck=top+0.0016;
    lamp(part,-0.04,-0.006,deck);
    for (const end of [-1,1]) mooring(part,0.031*end,0.009,deck);
    if((built+(fishMarket?1:0))%2) {
      stall(part,-0.017,deck,paint,full);
      if (!simple) stall(part,0.016,deck,0xc74b34,full);
    } else {
      cafe(part,-0.015,deck,paint,full);
      cafe(part,0.016,deck,0xe6864d,full);
    }
    if (freeBoat) {
      skiff(frame(put,bx,bz,yaw,side,seaLevel),seaPaint[built%4],full);
    }
    if(!tour && !simple && (alex||jaffa||style==='danube'||style==='skyline')) {
      const [tx,tz]=point(0,0.091);
      if (at(-0.04,0.091)<-0.006 && at(0.04,0.091)<-0.006 && at(0,0.091)<-0.006 &&
          !occupied(kinds,tx,tz,0.047)) {
        excursion(frame(put,tx,tz,yaw,side,seaLevel),false,full);
        tour=true;
      }
    }
    built++;
  }
}

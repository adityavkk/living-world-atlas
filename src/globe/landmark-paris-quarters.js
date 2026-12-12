// Diagonal avenues through the left-bank neighbourhoods. Integer endpoints
// are shared by the paving shader and building plots, so traffic on the
// original cross streets still runs clear of the new pointed corner lots.
const cuts = [
  [-1, 0, -5, 4], [-1, 4, -5, 0],
  [1, 2, 3, 0], [1, 2, 5, 6]
];

export function parisBoulevards(pitchX, pitchZ) {
  return cuts.map(([i,j,k,l]) => {
    const start = 'vec2(' + (i*pitchX).toFixed(5) + ',' + (j*pitchZ).toFixed(5) + ')';
    const delta = 'vec2(' + ((k-i)*pitchX).toFixed(5) + ',' + ((l-j)*pitchZ).toFixed(5) + ')';
    return `{
      vec2 fromCorner = p-${start}, run = ${delta};
      float along = clamp(dot(fromCorner,run)/dot(run,run),0.,1.);
      road = min(road, length(fromCorner - along*run) - .012);
    }`;
  }).join('\n');
}

export function parisParcel({ put, height, density, frontage, avenue, crossStreet }, i, j, plan, width) {
  const x = (i+.5)*avenue, z = (j+.5)*crossStreet;
  const offset = (i,j) => height(x+i,z+j);
  const slate = 0x445161, cream = 0xefd8ae;
  // Formal axial end to the Champ de Mars. The slate-roofed central
  // pavilion rises above galleries and the flanking courts.
  if ((i===0 || i===-1) && j===4) {
    if (i===-1) return true;
    const wing = (u,v,w,d,h) => {
      const y = height(u,v);
      put('block',cream,u,y+h/2-.004,v,w,h+.008,d);
      put('terrace',0xf5e5c8,u,y+h,v,w+.002,.003,d+.004);
      put('terrace',slate,u,y+h+.006,v,w,.012,d);
      for (const side of [-1,1])
        put('terrace',0x637380,u,y+h+.006,v+side*d/2,.002,.014,w,Math.PI/2,-side*.46);
    };
    wing(0,z-.035,.364,.037,.033);
    for (const side of [-1,1]) {
      for (const u of [.073,.164]) wing(u*side,z+.018,.036,.069,.032);
      wing(.126*side,z+.051,.113,.021,.029);
      wing(.16*side,z-.035,.052,.046,.043);
    }
    const y = height(0,z-.035);
    put('terrace',cream,0,y+.03,z-.035,.064,.054,.054);
    put('mansard',slate,0,y+.07,z-.035,.047,.027,.04,Math.PI/4);
    put('terrace',0xd2b788,0,y+.084,z-.035,.041,.003,.032);
    put('terrace',0x574944,0,y+.02,z-.062,.05,.04,.002);
    for (let k=-2;k<=2;k++) put('turret',0xffedce,.011*k,y+.021,z-.065,.0025,.044,.0025);
    return true;
  }
  if (j<0 || j>5) return false;

  // Shallow iron-and-glass market halls and awnings around an open forecourt.
  if (i===2 && j===1) {
    frontage(x,z-.05,width,.032,0,.42,-1);
    for (const side of [-1,1]) {
      const u=side*.026,y=offset(u,.008);
      put('house',0x698883,x+u,y+.009,z+.008,.048,.024,.064);
      for (const sign of [-1,1]) {
        put('terrace',0xa8ced1,x+u+sign*.012,y+.026,z+.008,.027,.002,.069,0,-sign*.41);
        for(let k=-2;k<=2;k++) {
          put('terrace',0x2c625d,x+u+sign*.012,y+.027,z+.008+k*.015,.028,.0016,.002,0,-sign*.41);
          put('terrace',0x325c56,x+u+sign*.025,y+.01,z+.008+k*.015,.002,.024,.002);
        }
      }
      for (let k=-3;k<=3;k++) {
        const a=side*.066,b=.015+k*.014,h=offset(a,b);
        put('terrace',0x885a34,x+a,h+.002,z+b,.01,.005,.013);
        put('terrace',k%2?0xa43934:0xffebc4,x+a,h+.007,z+b,.013,.002,.014);
      }
    }
    return true;
  }

  const avenueCut = cuts.find(([a,b,c,d]) => i>=Math.min(a,c) && i<Math.max(a,c)
    && Math.abs((j+.5)-b-(i+.5-a)*(d-b)/(c-a))<.01);
  if (!avenueCut) return false;
  const [a,b,c,d] = avenueCut;
  const slope = (d-b)/(c-a), norm = Math.hypot(avenue,crossStreet);
  const dx=avenue/norm, dz=slope*crossStreet/norm;
  const yaw=-Math.atan2(dz,dx);
  for(const side of [-1,1]) {
    // Clip a strip parallel to the cut against the existing pavements.
    // Each lot gets a pair of faces and a choice of garden or corner wing.
    const nx=-dz*side, nz=dx*side;
    const tangentLimit = (h,n,t) => (Math.sign(t)*h-.046*n)/t;
    const end = dir => Math.min(tangentLimit(width/2,nx,dir*dx),
      tangentLimit(crossStreet/2-.018,nz,dir*dz));
    const lo=-end(-1), hi=end(1);
    const mid=(lo+hi)*.5;
    frontage(x+nx*.033+mid*dx,z+nz*.033+mid*dz,hi-lo,.026,yaw,.17+plan*.72,-side);
    const u=Math.sign(nx)*(width/2-.019), v=side*.05;
    if ((side>0 && plan<.39) || (side<0 && plan>.82)) {
      const y=offset(u,v);
      put('turret',0x709048,x+u,y-.001,z+v,.015,.003,.015);
      for(const sign of [-1,1]){
        put('trunk',0x63492a,x+u+sign*.008,y+.009,z+v,.002,.021,.002);
        put('crown',0x587935,x+u+sign*.008,y+.021,z+v,.009,.011,.009);
      }
    } else {
      frontage(x+u,z+v,.037,.031,0,.15+plan*.5,side);
    }
    // Align plane trees and parked cars with the new street edge.
    for (const k of [-1,0,1]) {
      const pos = k*.036;
      const tx=x+nx*.016+pos*dx,tz=z+nz*.016+pos*dz,y=height(tx,tz);
      put('trunk',0x513c2d,tx,y+.009,tz,.002,.019,.002);
      put('crown',k?0x577430:0x698438,tx,y+.018,tz,.007,.009,.007);
      if(k===0 && density>.7) {
        const mx=x+nx*.008+dx*(plan-.5)*.06,mz=z+nz*.008+dz*(plan-.5)*.06;
        const road=height(mx,mz);
        put('terrace',side>0?0x334d60:0xd2bb99,mx,road+.0014,mz,.009,.003,.004,yaw);
        put('terrace',0x718996,mx,road+.003,mz,.005,.0016,.0037,yaw);
      }
    }
  }
  return true;
}

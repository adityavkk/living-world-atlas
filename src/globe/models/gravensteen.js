import { addArchedWall } from './primitives.js';

// The Counts' castle has an exposed crenellated donjon inside an irregular
// oval enceinte. Keep the turrets low so the walk and inner ward stay visible.
export function gravensteen(ctx,p) {
  const {PI,sin,cos,hypot,atan2}=Math;
  const rock='graniteLt', quoins='limestone', slot='archShadow', slate='slateRoof';
  const row=(x,z,angle,y,w,d,h,stone=rock)=>p.slab(x,z,y,w,d,h,stone,angle);
  const point=a=>[115*sin(a),105*cos(a)-4];
  const n=24,step=2*PI/n;
  for(let i=0;i<n;i++){
    const a=step*i,b=a+step;
    const [x,z]=point(a), [u,v]=point(b);
    const yaw=atan2(z-v,u-x),length=hypot(u-x,v-z);
    if(i!==0 && i!==n-1){
      const wall=(y,h,d,m)=>row((x+u)/2,(z+v)/2,yaw,y,length+1,d,h,m);
      wall(12,33,9,rock);
      wall(12,7,13,quoins);
      wall(43,3,11,quoins);
      for(const t of [.27,.73])row(x+t*(u-x),z+t*(v-z),yaw,46,8,8,5);
    }
    if(!i)continue;
    const gate=i===1||i===n-1,h=gate?68:49;
    p.round(x,z,12,gate?14:9,h-12,rock,gate?16:11);
    p.round(x,z,h-4,gate?16:11,5,quoins);
    for(let j=0;j<6;j++){
      const t=j*PI/3,r=gate?12:8;
      row(x+r*sin(t),z+r*cos(t),t,h,gate?7:5,5,6);
      if((ctx.hi || gate) && cos(t-a)>0)
        row(x+(r+1.7)*sin(t),z+(r+1.7)*cos(t),t,h-19,2.6,3,10,slot);
    }
  }
  addArchedWall(ctx,.055,.052,.023,.023,.03,rock,0,.012,.096);
  p.slab(0,97,63,58,25,3,quoins);
  for(let i=-2;i<=2;i++)p.slab(i*11,107,66,6,6,7,rock);
  p.slab(0,124,12,29,46,2,'woodWarm');
  for(const s of [-1,1]){
    p.slab(s*14,124,13,2,46,5,'woodDark');
    p.slab(s*17,111,21,3,2,13,slot);
    p.slab(0,s*37-8,12,105,18,31,rock);
    p.roof(0,s*37-8,43,108,23,18,slate);
    p.slab(64*s,-8,12,18,91,34,rock);
    p.roof(64*s,-8,46,96,23,17,slate,PI/2);
  }
  p.slab(0,-10,12,102,68,96,rock);
  p.slab(0,-10,107,105,71,5,quoins);
  p.slab(0,-10,112,93,59,1,slate);
  // The great hall's paired round-headed lights share a deep splayed
  // recess. The lower chambers have a much sparser pattern of loops.
  for(let side=0;side<4;side++){
    const yaw=side*PI/2, length=side%2?68:102, d=side%2?51:34;
    const at=(x,z)=>[x*cos(yaw)+z*sin(yaw),z*cos(yaw)-x*sin(yaw)-10];
    const bay=(x,z,y,w,b,h,m)=>row(...at(x,z),yaw,y,w,b,h,m);
    const count=side%2?3:4;
    const opening=(x,y,w,h,mat)=>{
      const [u,v]=at(x,d+1.95);
      bay(x,d+.62,y,w-1.6,1.65,h-.8,mat);
      addArchedWall(ctx,w/1000,h/1000,.0022,(w-2.6)/1000,(h-1.8)/1000,
        'limestone',u/1000,y/1000,v/1000,yaw);
    };
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*(side%2?19:22);
      const light=(i+side)%4===2?'windowAmber':slot;
      for(const s of [-1,1])opening(x+s*3.3,84,6.6,14,light);
      bay(x,d+2,82.6,15,4,1.7,quoins);
      bay(x,d+3,85,1.4,1.6,9,'travertine');
      if(ctx.hi){
        bay(x,d+3,93,2.6,2.1,1,quoins);
        for(const s of [-1,1])bay(x+s*4.7,d+1,80,2,3,3,'granite');
        for(let k=-3;k<=3;k++){
          const a=k*PI/8;
          const stone=bay(7.6*sin(a)+x,d+1.25,93+7.4*cos(a),2.7,2.2,1.55,'granite');
          stone.rotation.order='YXZ';
          stone.rotation.z=-a;
        }
      }
      if(i+1<count){
        const u=x+(side%2?9.5:11);
        opening(u,65,5.4,11,slot);
        if(ctx.hi)bay(u,d+1.35,64,7,2.8,1.1,quoins);
      }
    }
    for(let i=0;i<=2*count;i++){
      const x=(i-count)*(length-10)/(2*count);
      bay(x,d+1,104,3.3,4.1,4.5,quoins);
      if(ctx.hi)bay(x,d+1,102,2.4,2.7,2.2,'granite');
    }
    if(ctx.hi){
      for(let k=0;k<12;k++){
        const x=(length-23)*sin(47*k+side)*.49;
        bay(x,d+.15,62+k*3.42,3.3+(k%4),.7,1.68,k%4?'graniteLt':'granite');
      }
      for(const s of [-1,1])for(let k=0;k<5;k++)
        bay(length*s*.43,d+.5,62+9*k,4,1.5,4,'limestone');
    }
    for(let i=0;i<=Math.round(length/8);i++)bay(i*length/Math.round(length/8)-length/2,d,112,5.3,5,7,rock);
    const [x,z]=at(length/2,d);
    p.round(x,z,64,4.9,52,rock,6.3);
    p.round(x,z,107,6.3,3,quoins,5.2);
    p.round(x,z,116,6.6,2,quoins);
    for(let i=0;i<5;i++){
      const a=i*PI*.4;
      row(x+4.6*sin(a),z+4.6*cos(a),a,118,3.4,3,4.5,rock);
      if(i%2)row(x+5*sin(a),z+5*cos(a),a,91,1.3,1.8,6.8,slot);
    }
  }
  // Vaulted gate surround, keystone, recessed emblem and iron lamps.
  addArchedWall(ctx,.031,.035,.004,.023,.030,quoins,0,.012,.109);
  for(const s of [-1,1]){
    p.slab(s*14,111,12,3.5,3.5,24,'granite');
    for(const y of [12,33])p.slab(s*14,111,y,4.5,5,3,quoins);
    p.slab(s*14,114,29,2.5,2,4,'lanternWarm');
    p.slab(s*14,114,33,3.4,3,1,'ironDark');
    for(let i=0;i<3;i++)p.slab(s*10,108,49+i*4,2.2,2,3,slot);
  }
  p.slab(0,109,48,12,3,13,'travertine');
  p.slab(0,111,49.5,8,1.5,10,'granite');
  p.oval(0,112,55,3.4,1.15,4.1,'museumBrass');
  p.slab(0,110,61,15,5,2,quoins);
  p.slab(0,110,41,4,5,5,'travertine');
  // Wall walk and small slate-covered stair access on the donjon roof.
  for(const s of [-1,1])p.slab(34*s,-10,113,1.1,56,.53,'ironDark');
  p.slab(-28,-24,113,19,14,7,rock);
  p.roof(-28,-24,120,22,17,6,slate);
  p.slab(-28,-16.8,113,5,1,6,'woodDark');
  p.round(36,-29,112,.9,41,'ironDark');
  p.slab(47,-29,141,22,1,12,'gold');
}

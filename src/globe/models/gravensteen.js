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
  for(let side=0;side<4;side++){
    const yaw=side*PI/2, length=side%2?68:102, d=side%2?51:34;
    const bay=(x,z,y,w,b,h,m)=>row(x*cos(yaw)+z*sin(yaw),z*cos(yaw)-x*sin(yaw)-10,yaw,y,w,b,h,m);
    const count=side%2?4:6;
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*17;
      for(const y of [65,87]){
        for(const s of [-1,1])bay(x+s*2.4,d,y,3.4,1.6,10,(i+side)%5===2?'windowAmber':slot);
        if(ctx.hi)bay(x,d,y-1.5,11,3,1.5,quoins);
      }
      if(ctx.hi)bay(x,d,102,5,4,6,quoins);
    }
    for(let i=0;i<=count*2;i++)bay(i*8.5-length/2,d,112,5.3,5,7,rock);
    p.round(51*(side<2?1:-1),34*(side%3?1:-1)-10,65,7,56,quoins);
  }
  p.round(36,-29,112,.9,41,'ironDark');
  p.slab(47,-29,141,22,1,12,'gold');
}

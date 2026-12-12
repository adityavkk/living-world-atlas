import * as THREE from 'three';
import { attachMesh, addSphere, addBox } from './primitives.js';

const { sin,cos,PI,exp,abs }=Math;
const copper='verdigris';

// The rings follow the bend of each limb. Positions are in thousandths of
// a scene unit. Shared vertices soften the copper between sculpted ridges.
function bronze(ctx,key,rings,count,shape) {
  attachMesh(ctx,'liberty_'+key,()=>{
    const points=[],indices=[],colors=[];
    for(const [row,[cx,y,cz,w,d,phase=0]] of rings.entries()){
      for(let i=0;i<count;i++){
        const a=i*PI*2/count;
        const [r,depth,tint=1]=shape?.(a,y,phase) ?? [1,0];
        points.push((cx+w*sin(a)*r)*.001,y*.001,(cz+d*cos(a)*r+depth)*.001);
        const patina=Math.min(1,tint*.88);
        colors.push(patina*.95,patina,patina*.94);
        if(row){
          const u=(row-1)*count+i,v=(row-1)*count+(i+1)%count;
          indices.push(u,v,u+count,u+count,v,v+count);
        }
      }
    }
    for(const top of [false,true]){
      const j=top?rings.length-1:0,center=points.length/3;
      points.push(...rings[j].slice(0,3).map(v=>v*.001));
      // Shade the underside of the limb where it meets the next casting.
      const light=top?1:.42;
      colors.push(light,light,light);
      for(let i=0;i<count;i++){
        const a=j*count+i,b=j*count+(i+1)%count;
        if(top)indices.push(center,a,b);
        else indices.push(center,b,a);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  },copper);
}

export function libertyFigure(ctx) {
  const hi=ctx.hi;
  let serial=0;
  function relief(radius,points) {
    attachMesh(ctx,'liberty_relief_'+serial++,()=>{
      const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p).multiplyScalar(.001)));
      return new THREE.TubeGeometry(path,points.length*3,radius*.001,hi?7:4);
    },copper);
  }
  bronze(ctx,'toga',[
    [-3,132,0,36,32,0],[-3,139,0,35,31,.08],[-2,152,0,32,28,.29],
    [1,169,0,29,25,.54],[2,178,0,27,24,.71],[2,194,0,27,22,1.02],
    [1,203,0,25,21,1.46],[-1,211,0,23,19,2.2],[-2,222,0,23,19,2.9],
    [-3,232,0,26,21,3.2],[-3,242,0,29,18,4],[-4,249,0,23,14,4.3],
    [-3,254,0,11,10,4.5]
  ],hi?84:28,(a,y,t)=>{
    const ripple=.071*sin(10*a+t)+.061*cos(7*a-1.6*t)+.023*sin(16*a-1.4*t);
    const knee=8*exp(-((cos(a-.48)-1)**2*37+((y-174)/26)**2));
    return [1+ripple,knee,1+1.5*ripple];
  });
  // The mantle sweeps from her left shoulder towards the raised arm.
  for(let i=0;i<(hi?5:2);i++){
    const lift=i*4.4;
    relief(2.7,[
      [-23,211+lift,4],[-16,206+lift,16],[-4,208+lift,22],
      [10,216+lift,20],[20,235+i*3,14],[23,248+i,5],[24,241,-9]
    ]);
  }
  if(hi)for(let i=0;i<3;i++){
    relief(2.4,[[23,210-i*3,7],[14,194-i*5,20],[0,181-i*7,28],
      [-16,156-i*4,25],[-20-i*3,133,23-i*3]]);
  }
  bronze(ctx,'left_sleeve',[
    [25,171,-4,7,4],[26,180,-5,11,9],[28,198,-4,11,13],[30,210,1,12,16],
    [28,225,3,10,14],[23,242,2,9,13],[21,248,1,6,8]
  ],hi?36:14,(a,y)=>[1+.13*sin(6*a+y*.046),0]);
  relief(6.6,[[30,226,9],[38,208,18],[35,207,26],[23,214,33]]);
  const tablet=addBox(ctx,.024,.04,.007,copper,.025,.208,.024,-.18,.24,-.24);
  if(hi){
    for(const v of [-1,1]){
      const rim=addBox(ctx,.0016,.0404,.0081,copper);
      rim.quaternion.copy(tablet.quaternion);
      rim.position.copy(tablet.position);
      rim.translateX(v*.0116);
    }
    for(let j=0;j<4;j++)relief(.97,[[22,211+j*2,32],[25,211+j*2,33],[28,212+j*2,32]]);
  }
  addSphere(ctx,.005,9,7,copper,.022,.215,.032,.9,1.36,.77);
  // The arm and hand are a single tapered surface from shoulder to fist.
  bronze(ctx,'raised_arm',[
    [-23,237,0,7,7],[-29,249,1,10,9],[-34,260,2,8.6,8.6],
    [-39,274,3,7.1,7.5],[-41,281,4,6.7,6.6],[-43,288,5,6.9,6.5],
    [-48,305,6,4.6,4.7],[-49,309,6,5,5],[-51,312,6,6.3,6.5],
    [-52,318,6,6.2,6],[-52,320,6,4.6,4.5]
  ],hi?24:10);
  bronze(ctx,'gathered_sleeve',[
    [-21,224,0,7,8],[-26,233,0,11,12],[-29,243,1,11.8,13.2],
    [-30,248,1,12.3,13.6],[-31,252,1,10.1,10.4],[-33,258,2,10,10],
    [-33,260,2,8.9,8.7]
  ],hi?32:14,(a,y)=>[1+.085*sin(a*7-y*.15),0]);
  if(hi)for(let i=0;i<4;i++) relief(1.16,[[-56,312+i*2,10],[-52,312+i*2,12],[-48,312+i*2,10]]);

  // Jaw, chin, cheekbones and recesses beneath the projecting brow.
  bronze(ctx,'head',[
    [-3,247,0,10,9],[-3,255,1,8,8],[-3,257,5,6,8],[-3,260,4,9,11],
    [-3,265,3,11.5,12.4],[-3,269,3,12.6,13.2],[-3,271,3,12.9,12.6],
    [-3,273,3,13,13],[-3,277,3,13,12.6],[-3,282,1,12,11]
  ],hi?36:14,(a,y)=>{
    const hollow=exp(-(((abs(sin(a))-.408)/.23)**2+((y-271)/1.53)**2))*Math.max(0,cos(a));
    return [1,-1.7*hollow,1.12-.6*hollow];
  });
  addSphere(ctx,.015,14,10,copper,-.003,.272,-.006,1.1,1.16,.98);
  if(hi){
    bronze(ctx,'nose',[[-3,265.8,15.5,2.3,1.5],[-3,267,16.5,2,2.8],
      [-3,270,15.4,1.35,2.2],[-3,274,15,1.45,1.3]],12);
    relief(.72,[[-6,263,14.8],[-4,263.5,15.5],[-3,263.2,15.8],[-2,263.5,15.5],[0,263,14.8]]);
    relief(.77,[[-5,262,14.8],[-3,261.8,15.6],[-1,262,14.8]]);
    for(const s of [-1,1]){
      const point=(x,y,z)=>[-3+s*x,y,z];
      relief(1.02,[point(1.3,272.8,15.8),point(6,274,14.9),point(10,273,11.8)]);
      relief(.64,[point(2.8,270.4,15.1),point(5.4,271,14.3),point(8.5,270.8,12.6)]);
      for(let j=0;j<4;j++)relief(1.73,[
        point(1+j*3,280,13.5-j*1.3),point(10+j*1.4,276,12-j*2.2),
        point(14+j,267,7-j*3),point(13+j,261,4-j*3),point(12,255,-4-j*2)
      ]);
    }
  }
}

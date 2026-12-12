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
        const [r,depth,tint=1,lift=0]=shape?.(a,y,phase) ?? [1,0];
        points.push((cx+w*sin(a)*r)*.001,(y+lift)*.001,(cz+d*cos(a)*r+depth)*.001);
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
  const skirt=hi?[
    [-3,132,0,36,32,0],[-3,134,0,36,32,.02],[-3,136,0,35,31,.05],
    [-3,143,0,34,30,.13],[-2,151,0,32,28,.25],[-1,158,0,31,27,.39],
    [0,164,0,30,26,.49],[1,169,0,29,25,.54],[2,174,0,28,24,.63],
    [2,178,0,27,24,.71],[2,183,0,27,23,.79],[2,189,0,27,23,.9],
    [2,194,0,27,22,1.02],[2,199,0,26,22,1.2]
  ]:[
    [-3,132,0,36,32,0],[-3,139,0,35,31,.08],[-2,152,0,32,28,.29],
    [1,169,0,29,25,.54],[2,178,0,27,24,.71],[2,194,0,27,22,1.02]
  ];
  bronze(ctx,'toga',[
    ...skirt,
    [1,203,0,25,21,1.46],[-1,211,0,23,19,2.2],[-2,222,0,23,19,2.9],
    [-3,232,0,26,21,3.2],[-3,242,0,29,18,4],[-4,249,0,23,14,4.3],
    [-3,254,0,11,10,4.5]
  ],hi?100:28,(a,y,t)=>{
    const ripple=.071*sin(10*a+t)+.061*cos(7*a-1.6*t)+.023*sin(16*a-1.4*t);
    const knee=8*exp(-((cos(a-.48)-1)**2*37+((y-174)/26)**2));
    if(hi){
      // Draw the pleats across the lifted knee and let them fall vertically
      // again at the hem. Keep the moving folds continuous with the skirt.
      const front=exp(-((1-cos(a+.12))*2.8+((y-173)/38)**2));
      const arc=a+.7-.007*(y-132)-.0001*(y-132)**2;
      const fold=sin(14*arc)+.4*sin(28*arc+.6);
      const fluting=.042*cos(18*a+2*t+.9*sin(5*a));
      const drape=(ripple+fluting)*(1-front)+front*.12*fold;
      return [1+drape,knee,1.02+2.5*drape];
    }
    return [1+ripple,knee,1+1.5*ripple];
  });
  // Vary the depth and spacing of the fabric as it bunches at the shoulder.
  if(hi){
    bronze(ctx,'mantle',[
      [0,201,0,24,19,.7],[0,202,0,28,25,.87],[0,203,0,29,27,1.1],
      [0,206,0,29,26,1],[0,209,0,27,22,.63],[0,210,0,28,25,.9],
      [0,212,0,29,26,1.12],[0,217,0,28,23,.75],[0,218,0,27,22,.64],
      [0,220,0,28,24,1.07],[0,223,0,28,24,1.14],[0,227,0,27,21,.72],
      [0,228,0,28,23,.97],[0,230,0,28,24,1.1],[0,231,0,25,19,.8]
    ],64,(a,y,light)=>{
      const gather=(y-201)/30;
      const lift=(16-4*gather)*sin(a)+5*(1-cos(a))+6*sin(a)**2+2*cos(3*a+gather*2);
      return [1+.032*sin(6*a+gather*3),0,light,lift];
    });
  }else for(let i=0;i<2;i++){
    const lift=i*4.4;
    relief(2.7,[
      [-23,211+lift,4],[-16,206+lift,16],[-4,208+lift,22],
      [10,216+lift,20],[20,235+i*3,14],[23,248+i,5],[24,241,-9]
    ]);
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
  if(hi)bronze(ctx,'head',[
    [-3,247,0,10,9],[-3,254,1,8,8],[-3,256,3,7,8],[-3,257,4,7,10],
    [-3,258.5,4,8.5,11],[-3,260.5,3,10,11.8],[-3,262,3,10.6,12.4],
    [-3,262.7,3,10.8,12.2],[-3,263.4,3,11,12.5],[-3,265,3,11.6,12.2],
    [-3,266.4,3,12,12.2],[-3,268,3,12.5,12.5],[-3,269.3,3,12.8,12.7],
    [-3,270,3,12.9,12.7],[-3,270.8,3,13,12.8],[-3,271.6,3,13,12.9],
    [-3,272.3,3,13,13],[-3,273.6,3,13,13.2],[-3,275,3,13,12.9],
    [-3,277,3,13,12.6],[-3,282,1,12,11]
  ],80,(a,y)=>{
    const x=abs(sin(a))*13,front=Math.max(0,cos(a));
    const plane=(cx,cy,w,h)=>front*exp(-(((x-cx)/w)**2+((y-cy)/h)**2));
    const cheek=plane(7.6,267.6,3.8,2.2),socket=plane(5.5,271.5,3.5,1.55);
    const brow=plane(5.3,273.65,4.7,1.15),lid=plane(5.5,270.8,2.5,.77);
    const lip=plane(1.7,262.7,2.55,.36),chin=plane(0,258.7,4.5,1.15);
    const temple=plane(10.4,271.5,2.,3.6);
    const depth=1.14*cheek-1.6*socket+1.28*brow+1.1*lid+.94*chin-.38*lip-.55*temple;
    return [1,depth,1.14+.14*cheek-.63*socket+.24*lid-.53*lip-.24*plane(2,265.2,2,.86)];
  });
  else bronze(ctx,'head',[
    [-3,247,0,10,9],[-3,255,1,8,8],[-3,257,5,6,8],[-3,260,4,9,11],
    [-3,265,3,11.5,12.4],[-3,269,3,12.6,13.2],[-3,271,3,12.9,12.6],
    [-3,273,3,13,13],[-3,277,3,13,12.6],[-3,282,1,12,11]
  ],14,(a,y)=>{
    const hollow=exp(-(((abs(sin(a))-.408)/.23)**2+((y-271)/1.53)**2))*Math.max(0,cos(a));
    return [1,-1.7*hollow,1.12-.6*hollow];
  });
  addSphere(ctx,.015,14,10,copper,-.003,.272,-.006,1.1,1.16,.98);
  if(hi){
    bronze(ctx,'nose',[[-3,265.3,15.7,1.2,1.6],[-3,266,16,2.8,2.5],
      [-3,266.8,16.6,2.6,3.2],[-3,268,16,1.7,3.1],
      [-3,271,15.5,1.42,2.8],[-3,274.4,15,2.3,1.4]],16);
    relief(.57,[[-7,262.8,14.1],[-4.4,263.4,15.8],[-3,263.2,16],[-1.6,263.4,15.8],[1,262.8,14.1]]);
    relief(.64,[[-6.6,262.5,14.2],[-3,261.9,15.9],[.6,262.5,14.2]]);
    for(const s of [-1,1]){
      const point=(x,y,z)=>[-3+s*x,y,z];
      relief(.78,[point(1.7,272.8,16.1),point(4.5,273.6,16.5),point(7.4,273.7,14.8),point(9.5,272.6,12)]);
      relief(.53,[point(2.2,270.3,15.1),point(5.4,271.35,14.75),point(8.6,270.5,12.1)]);
      relief(.37,[point(2.2,270.3,15.1),point(5.4,269.65,14.55),point(8.6,270.5,12.1)]);
      for(let j=0;j<4;j++)relief(1.73,[
        point(1+j*3,280,13.5-j*1.3),point(10+j*1.4,276,12-j*2.2),
        point(14+j,267,7-j*3),point(13+j,261,4-j*3),point(12,255,-4-j*2)
      ]);
    }
  }
}

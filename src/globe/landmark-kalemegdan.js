import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three';

// Sample the actual landscape at both shoulders of each exposure. Interior
// ledges project from the slope, the ends disappear back into the hillside.
export function limestoneBluff({height,group,put,random,density}) {
  const positions=[],colors=[],shade=new Color();
  const {sin,cos,min,max}=Math;
  function triangle(a,b,c,paint,light) {
    shade.setHex(paint).multiplyScalar(light);
    for(const point of [a,b,c]) {
      positions.push(...point);
      colors.push(shade.r,shade.g,shade.b);
    }
  }
  function outcrop(west,start,end) {
    const n=Math.ceil((end-start)/(density>.75?.0045:.0068));
    const along=(t,d)=>west ? [-d,t]:[t,-d];
    let last;
    for(let i=0;i<=n;i++){
      const t=start+(end-start)*i/n;
      const lip=west ? .132+.006*sin(63*t)+.003*cos(192*t)+max(0,t)*.24 :
        .111+.007*cos(56*t)+.004*sin(137*t)+.003*cos(199*t);
      const profile=[];
      const fin=.78+.17*sin(292*t)+.12*cos(688*t)+.13*random();
      const ends=min(1,i*.55,(n-i)*.55);
      const offset=.0024*sin(182*t)+.0015*random();
      const paint=[0xc8bda2,0xa3947a,0xd7c7a6,0xb4a287,0xb3a287,0x8d806a,0xa59681,0xc1ae8b,0x837962];
      // Six successive beds with short ledges, chipped nosings and
      // weathered grooves. Joint spacing is unrelated to the terrain grid.
      const depths=[-.007,.002,.004,.007,.012,.016,.018,.026,.031,.046];
      const relief=[-.004,.004,.007,.003,.004,.009,.004,.006,.004,-.004];
      for(let j=0;j<depths.length;j++){
        const d=lip+depths[j]+offset;
        const [x,z]=along(t,d);
        const y=height(x,z)+relief[j]*fin*ends-.004*(1-ends);
        profile.push([x,y,z]);
      }
      if(last) for(let j=0;j<profile.length-1;j++) {
        const a=last[j],b=profile[j],c=profile[j+1],d=last[j+1];
        const fade=.92+.10*sin(412*t)+.1*random();
        if(west) {
          triangle(a,d,b,paint[j],fade);
          triangle(b,d,c,paint[j],fade*.97);
        } else {
          triangle(a,b,d,paint[j],fade);
          triangle(b,c,d,paint[j],fade*.97);
        }
      }
      if(i%4===1) {
        const [x,z]=along(t,lip+.039+.011*random());
        const y=height(x,z),r=.004+.008*random();
        if(y>.009) {
          put('rock',0x837764,x,y-.002,z,r,.73*r,.8*r,12*t);
          put('crown',i%3?0x4c7038:0x627739,x,y+.001,z,.67*r,.64*r,r,15*t);
        }
      }
      last=profile;
    }
  }
  outcrop(false,-.104,-.033);
  outcrop(false,-.027,.064);
  outcrop(false,.075,.12);
  outcrop(true,-.071,.023);
  outcrop(true,.033,.142);
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const face=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.98,flatShading:true}));
  face.name='kalemegdanLimestone';
  face.receiveShadow=true;
  group.add(face);
}

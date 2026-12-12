import {BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial, MathUtils} from 'three';

const {abs,cos,sin,hypot,max,min,PI}=Math;
const {smoothstep}=MathUtils;
const centre=x=>-.35-.106*sin(5.6*x+.5);
const cut=x=>centre(x)-.064-.008*cos(39*x)-.002*sin(137*x);
const lip=x=>.092+.024*cos(11*x)+.004*sin(49*x)+.002*sin(153*x);
const exposure=x=>smoothstep(x,-.65,-.51)*(1-smoothstep(x,.29,.41));

export function gaujaBed(x,z,bank,y,waves){
  const distance=z-centre(x);
  const edge=abs(distance)-.077;
  const approach=smoothstep(hypot(x*.61,z),.146,.256);
  const crest=lip(x)*smoothstep(cut(x)-z,.003,.035)*exposure(x);
  const valley=max(0,.5*y+.03*waves)*smoothstep(hypot(x,z),.50,1.04);
  const grade=bank-.089*approach+crest+valley;
  return {edge,grade};
}

// Devonian beds on the outside of the bend. The first row goes below
// water and the upper two rows return into the forest floor.
export function gaujaBluffs(group,height,datum,put,density) {
  const positions=[],colors=[],shade=new Color();
  const beds=[0x934b36,0x803c28,0xa34e36,0xac5638,0xc3764e,0xae5132,
    0xae5132,0xce8755,0xbb603b,0x96442f,0xad5437,0xb96e47,0x94482e,0x758348];
  const n=density>.7?221:135;
  let last;
  function tri(a,b,c){
    for(const v of [a,b,c]){
      positions.push(...v);colors.push(shade.r,shade.g,shade.b);
    }
  }
  for(let i=0;i<=n;i++){
    const x=-.65+1.06*i/n,z=cut(x),rise=lip(x)*exposure(x);
    const face=[],joint=.004*abs(sin(102*x))+.002*sin(291*x);
    const grooves=.003*cos(x*19)+.00098*cos(x*76);
    for(let k=0;k<=beds.length;k++){
      const fraction=k/beds.length;
      // Worn channels expose thinner, differently tilted beds.
      const f=fraction+.127*sin(14*x+4*fraction)*sin(PI*fraction)+
        .032*sin(k*1.85+7*x)*sin(PI*fraction);
      const seam=abs(sin(82*x+cos(13*x)+1.12*f));
      const recess=(k===3||k===6||k===10?.002:0)+.006*seam**6;
      const d=z+.017-.022*f+joint-recess+.003*cos(25*f+x*44);
      const a=datum-.009+rise*(f*1.19)+grooves;
      face.push([x,a,d]);
    }
    face.push([x,height(x,z-.045)-.004,z-.045]);
    if(last)for(let j=0;j<face.length-1;j++){
      const ledge=j===4||j===7||j===11;
      const tone=ledge&&cos(28*x+2*j)<.3?beds[j-1]:beds[min(j,13)];
      shade.setHex(tone).multiplyScalar(.94+.074*sin(i*17)+.085*cos(x*279)+.054*sin(j*7+i*1.91));
      tri(last[j],face[j],last[j+1]);tri(last[j+1],face[j],face[j+1]);
    }
    last=face;
    if(i%4===0){
      const r=.003+.005*abs(cos(i*29));
      if(i%12===0){
        const a=z-.052,y=height(x,a);
        if(y>datum+.017) put('crown',0x465c2b,x,y,a+.009,.017,.011,.022,i);
      }
      put('rock',i%3?0x984930:0xd58a5c,x,datum+.0006,z+.017,r,r*.58,r*.76,i);
    }
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(positions,3));
  g.setAttribute('color',new Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  const m=new Mesh(g,new MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));
  m.name='GaujaSandstone';m.receiveShadow=true;group.add(m);
  for(let i=0;i<3;i++){
    const x=-.266+i*.064,z=centre(x)+.019*sin(9*i),yaw=PI*.5+Math.atan(.594*cos(5.6*x+.5));
    put('hull',i===1?0x206078:0xeaa230,x,datum+.0008,z,.005,.0026,.019,yaw);
    put('crown',0xcf3028,x,datum+.004,z,.003,.005,.003);
  }
}

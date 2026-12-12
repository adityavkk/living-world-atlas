import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three';

const {sin,cos,min,abs,PI}=Math;

// Sweep a continuous section round the headland. Each section reaches the
// actual shore slope, so the beds follow the promontory across the corner.
export function limestoneBluff({height,group,put,density}) {
  const positions=[],colors=[],indices=[],shade=new Color();
  const beds=[
    [.074,-.012,0x789147],[.071,.002,0xb3aa83],[.068,.006,0xd0c6a8],
    [.061,.005,0xbeb69e],[.060,.003,0x8b8271],[.059,.006,0xd3c9af],
    [.052,.006,0xbfb294],[.051,.004,0x726957],[.049,.008,0xc9bfa7],
    [.041,.008,0xb2a88f],[.040,.006,0x817962],[.039,.009,0xa79e81],
    [.031,.011,0x918b70],[.026,.009,0x807f5a],[.016,-.012,0x637046]
  ];
  const n=density>.75?252:156;
  for(let i=0;i<=n;i++) {
    const t=i/n,angle=PI*(.259-1.02*t),x=sin(angle),z=-cos(angle);
    const end=min(1,i/12,(n-i)/12);
    const fault=abs(sin(59*t+2.4*cos(21*t)));
    const fissure=.0028*(1-fault)**6;
    const dip=.0026*sin(17*t)+.002*sin(t*8.7);
    const cleft=.0007*sin(209*t)+.00035*cos(433*t)-fissure;
    for(let j=0;j<beds.length;j++){
      const [elevation,projection,paint]=beds[j];
      const y=elevation+(dip+.00035*sin(137*t+j*.27))*sin(j*PI/(beds.length-1));
      let lo=.084,hi=.293;
      for(let k=0;k<11;k++){
        const r=(lo+hi)/2;
        if(height(r*x,r*z)>y)lo=r;else hi=r;
      }
      const r=lo+end*(projection+cleft)-(1-end)*.018;
      positions.push(r*x,y,r*z);
      shade.setHex(paint).multiplyScalar(.96+.037*sin(257*t+.23*j)-78*fissure);
      colors.push(shade.r,shade.g,shade.b);
      if(i && j){
        const d=i*beds.length+j,c=d-1,b=d-beds.length,a=b-1;
        indices.push(a,b,c,c,b,d);
      }
      if(j===12 && i%3===1 && sin(38*t)+.45*cos(89*t)>.08){
        const u=(r+.01)*x,v=(r+.01)*z,s=.004+.002*cos(i*28);
        put('crown',i%2?0x496634:0x6b7c3d,u,height(u,v)+.001,v,s*1.6,s,s,-angle);
      }
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const face=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.98,flatShading:true}));
  face.name='kalemegdanLimestone';
  face.receiveShadow=true;
  group.add(face);
}

import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three';

const {sin,cos,min,max}=Math;

// These limestone beds run parallel to the curtain walls. Trace each
// contour in the actual height field so individual joints can't turn the
// strata into a series of isolated peaks.
export function limestoneBluff({height,group,put,density}) {
  const positions=[],colors=[],indices=[],shade=new Color();
  const courses=[
    // Elevation, projection from the slope and stone colour.
    [.073,-.009,0x829059],[.070,.002,0xbfaf89],[.067,.006,0xcdbd9e],
    [.061,.005,0xbfae8f],[.060,.001,0x837963],[.057,.004,0xbaad92],
    [.053,.008,0xe3ceaa],[.047,.007,0xc8b897],[.046,.003,0x817664],
    [.042,.006,0xac997c],[.037,.008,0xc9bc9c],[.032,.007,0xa29980],
    [.030,.003,0x7a715f],[.024,.007,0xb3a689],[.018,.005,0x9e9674],
    [.014,-.007,0x8e8a63]
  ];
  function outcrop(west,start,end) {
    const n=Math.ceil((end-start)/(density>.75?.002:.0036));
    const along=(t,d)=>west ? [-d,t]:[t,-d];
    const base=positions.length/3;
    for(let i=0;i<=n;i++){
      const t=start+(end-start)*i/n;
      const taper=min(1,i/5,(n-i)/5);
      const joint=(1-Math.abs(sin(138*t+sin(45*t))))**4;
      const chips=.0012*sin(231*t)+.00071*cos(415*t);
      const shelf=.83+.14*sin(94*t)+.08*cos(225*t);
      const fold=.0018*sin(57*t)+.0012*cos(83*t);
      for(let j=0;j<courses.length;j++){
        const [elevation,projection,paint]=courses[j];
        const y=elevation+fold*sin(j*Math.PI/(courses.length-1));
        let a=.076,b=.224;
        for(let k=0;k<8;k++) {
          const d=(a+b)/2;
          if(height(...along(t,d))>y)a=d;else b=d;
        }
        const [x,z]=along(t,a+(projection*shelf+chips)*taper-.009*(1-taper)-.002*joint);
        positions.push(x,y,z);
        shade.setHex(paint).multiplyScalar(.97+.09*sin(207*t+j*.31)-.28*joint);
        colors.push(shade.r,shade.g,shade.b);
        if(i && j) {
          const d=base+i*courses.length+j,c=d-1,b=d-courses.length,a=b-1;
          if(west)indices.push(a,b,c,c,b,d);
          else indices.push(a,c,b,b,c,d);
        }
      }
      if(i%4===2) {
        const [x,z]=along(t,(west?.172+max(t,0)*.24:.152)+.006*cos(101*t));
        const y=height(x,z),r=.005+.002*sin(i*41);
        if(y>.009)put('crown',i%3?0x4c7038:0x627739,x,y+.001,z,1.5*r,.8*r,r,15*t);
      }
    }
  }
  outcrop(false,-.105,.119);
  outcrop(true,-.082,.132);
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const face=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.98}));
  face.name='kalemegdanLimestone';
  face.receiveShadow=true;
  group.add(face);
}

import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three';

// The channels between the limestone stacks stay open at every bearing.
// Build all outlying cliff faces in one batch, with their bases below water.
export function halongSeascape({group, put, seaLevel, quality}) {
  const {sin, cos, PI} = Math;
  const positions=[], colors=[], indices=[], color=new Color();
  const profile=[[-.14,.83],[.035,.78],[.086,1],[.34,.93],[.59,.85],[.71,.78],[.80,.69],[.97,.37],[1,0]];
  function tower(x,z,r,h,seed) {
    const steps=18+quality*7;
    const lean=.45*sin(seed*21), aspect=.71+.28*cos(seed*4);
    for(let i=0;i<steps;i++){
      const angle=i*2*PI/steps;
      const crag=1+.16*sin(3*angle+seed)+.12*cos(5*angle-seed)+.061*sin(11*angle+seed);
      const ridge=.61+.25*sin(2*angle+seed)+.127*cos(7*angle);
      const stratum=sin(13*angle+seed)*.075;
      const start=positions.length/3;
      for(let j=0;j<profile.length;j++) {
        const [v,w]=profile[j], k=start+j;
        const cleft=.14*Math.pow(.5+.5*cos(11*angle+seed),3);
        const radius=r*w*crag*(1+.116*sin(seed+5*j+7*angle)-cleft);
        const u=x+r*v*lean+cos(angle)*radius;
        const t=z+sin(angle)*radius*aspect;
        const y=seaLevel+h*(v+v*w*(.12*cos(3*angle+seed)+stratum));
        positions.push(u,y,t);
        const green=v>ridge;
        color.setHex(green ? (v>.9 ? 0x407445 : 0x27533e) : v<.09 ? 0x374750 : 0x879395);
        color.multiplyScalar(.97+.33*cos(5*angle+seed)+stratum+.12*sin(3*j+angle)-cleft*3);
        colors.push(color.r,color.g,color.b);
        if(j){
          const b=k+(i===steps-1?1-steps:1)*profile.length;
          indices.push(k-1,k,b-1);
          if(w)indices.push(b-1,k,b);
        }
        if(green && w && (i+j)%2===0) {
          const b=.157*r*(1+.43*sin(i+seed));
          put('leaves',j===7?0x517e39:0x255c3c,u,y,t,b,b*.82,b,angle);
        }
      }
    }
  }
  for(let i=0;i<28;i++) {
    const a=i*2*PI/28+.027*sin(i*23);
    const d=.92+.31*sin(i*5)+.13*cos(i*17);
    const x=d*sin(a),z=d*cos(a);
    // Leave the foreground channel open towards the junk.
    if(z>.08 && d<.89)continue;
    const r=.087+.038*cos(8*i), h=.134+.078*sin(4*i);
    tower(x,z,r,h,i+1);
    if(i%3!==0)tower(x+.93*r,z-.23*r,r*.68,h*.64,i+3.6);
  }
  tower(-.341,-.242,.086,.165,9);
  tower(-.287,-.203,.051,.084,11);
  tower(.354,-.308,.097,.145,8);
  const rock=new BufferGeometry();
  rock.setAttribute('position',new Float32BufferAttribute(positions,3));
  rock.setAttribute('color',new Float32BufferAttribute(colors,3));
  rock.setIndex(indices);
  rock.computeVertexNormals();
  const stone=new MeshStandardMaterial({vertexColors:true,roughness:.96});
  stone.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 crag;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ncrag=position;');
    shader.fragmentShader='varying vec3 crag;\n'+shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float seam=dot(crag,vec3(392.,28.,803.));
      float folds=sin(seam+2.2*cos(crag.y*112.+.32*seam))*.17;
      float beds=sin(crag.y*850.+seam*.18)*.093;
      diffuseColor.rgb*=1.+(folds+beds)*(1.-smoothstep(1.,3.,fwidth(seam)));
    `);
  };
  const stacks=new Mesh(rock,stone);
  stacks.receiveShadow=true;
  group.add(stacks);

  // Linked pontoons with timber pens, painted cabins and narrow roof eaves.
  for(let i=0;i<7;i++) {
    const x=i<4?-.232:.218, z=(i%4)*.038-.095+(i<4?0:.08);
    put('terrace',0x846341,x,seaLevel+.001,z,.029,.002,.035);
    put('terrace',0x997950,x+.015,seaLevel+.001,z,.004,.002,.04);
    put('terrace',i%2?0x458797:0xe3c691,x,seaLevel+.006,z,.018,.009,.014);
    for(const side of [-1,1])put('terrace',i%3?0x397189:0xb85034,x+side*.005,
      seaLevel+.012,z,.011,.001,.019,0,-side*.36);
    put('terrace',0x2a3944,x,seaLevel+.006,z+.0071,.005,.008,.001);
    for(const k of [-1,0,1])put('terrace',0xb7935e,x+k*.012,seaLevel+.0015,z-.024,.002,.001,.013);
  }
}

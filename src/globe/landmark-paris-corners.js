import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three';

// The diagonal avenues leave triangular parcels. Cut back the acute corners
// to give each intersection a short third façade, then loft the stonework,
// cornices and two roof pitches around the same footprint in one batch.
export function parisCorners({ put, group, density, height }, cuts, pitchX, pitchZ) {
  const vertices=[], colors=[], tint=new Color();
  function triangle(a,b,c,color) {
    tint.setHex(color);
    vertices.push(...a,...b,...c);
    for (let i=0;i<3;i++) colors.push(tint.r,tint.g,tint.b);
  }
  const slates=[0x2e4057,0x758b96,0x5c7a7b,0x414960,0x697380,0x37455e,0x929e9f];
  const walls=[0xe6d3b9,0xe0bd9c,0xd2b695,0xeddabc];
  const iron=0x37424c, ivory=0xffedce;
  const extent=density<.7?4:5;

  function build(x,z,nx,nz,seed) {
    const a=Math.sign(nx)*(pitchX/2-(Math.abs(x)<.5?.028:.018));
    const b=Math.sign(nz)*(pitchZ/2-.018);
    const p=[x+a,z+b], q=[x+a,z+(.021-nx*a)/nz], r=[x+(.021-nz*b)/nx,z+b];
    const mid=[(p[0]+q[0]+r[0])/3,(p[1]+q[1]+r[1])/3];
    const mix=(a,b,f)=>[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
    const corners=[p,mix(q,p,.115),mix(q,r,.1),mix(r,q,.135),mix(r,p,.15)];
    if (nx*nz<0) corners.reverse();
    const grades=corners.map(([x,z])=>height(x,z));
    const base=Math.min(...grades)-.004, top=Math.max(...grades)+.033+.005*(seed%6);
    const wall=walls[seed%walls.length], zinc=slates[seed%slates.length];
    const ring=(y,scale)=>corners.map(pt=>{
      const [x,z]=mix(mid,pt,scale);
      return [x,y,z];
    });
    let below=ring(base,1);
    function level(y,scale,color) {
      const above=ring(y,scale);
      for(let i=0;i<above.length;i++) {
        const j=(i+1)%above.length;
        triangle(below[i],below[j],above[i],color);
        triangle(above[i],below[j],above[j],color);
      }
      below=above;
    }
    level(top,1,wall);
    level(top+.0008,1.03,ivory);
    level(top+.0026,1.03,ivory);
    level(top+.012,.75,zinc);
    level(top+.015,.43,slates[(seed+1)%slates.length]);
    for(let i=1;i<below.length-1;i++) triangle(below[0],below[i],below[i+1],zinc);

    for(let k=0;k<corners.length;k++) {
      const [u,v]=corners[k], [s,t]=corners[(k+1)%corners.length];
      const len=Math.hypot(s-u,t-v), yaw=-Math.atan2(t-v,s-u);
      const cx=(u+s)/2, cz=(v+t)/2;
      // Existing façade shader handles projections, window trim and night lights.
      const level=height(cx,cz);
      put('block',wall,cx,(level+top)/2,cz,len*.98,top-level,.0015,yaw);
      if(len<.035)continue;
      put('terrace',ivory,cx,top-.009,cz,len,.0015,.005,yaw);
      put('terrace',iron,cx,top-.0065,cz,len,.0008,.0048,yaw);
      const bays=Math.ceil(len/.025);
      for(let j=0;j<bays;j++) {
        const [ox,oz]=mix([u,v],[s,t],(j+.5)/bays);
        const [ax,az]=mix([ox,oz],mid,.035);
        put('terrace',ivory,ax,top+.005,az,.008,.009,.006,yaw);
        put('terrace',0x233445,ax,top+.005,az,.0045,.005,.0066,yaw);
        if (density>.7 && len>.11) {
          const [fx,fz]=mix([ox,oz],mid,-.04);
          put('terrace',seed%2?0x923b32:0x28574d,fx,level+.009,fz,.017,.003,.007,yaw);
        }
      }
    }
    if (seed%3===0) {
      // A rounded oriel and oxidised copper lantern at the blunt corner.
      const [u,v]=mix(p,mid,.18);
      put('turret',wall,u,(base+top)/2+.002,v,.013,top-base+.006,.013);
      put('turret',ivory,u,top+.005,v,.014,.003,.014);
      put('bazaarDome',seed%2?0x4d867a:0x424a5b,u,top+.006,v,.013,.017,.013);
      put('turret',0xc89543,u,top+.025,v,.001,.009,.001);
    }
    const [u,v]=mix(mid,p,.16);
    const yaw=Math.atan2(nx,nz);
    put('terrace',seed%4===2?0x324b56:0xb4d5dc,u,top+.015,v,.026,.002,.009,yaw);
    for (let k=-1;k<=1;k++)
      put('terrace',iron,u+nz*k*.008,top+.016,v-nx*k*.008,.001,.0015,.01,yaw);
  }

  cuts.forEach(([i,j,k,l],index)=>{
    const span=Math.abs(k-i), dx=(k-i)*pitchX/span, dz=(l-j)*pitchZ/span;
    const norm=Math.hypot(dx,dz);
    for(let n=0;n<span;n++) {
      const x=i*pitchX+(n+.5)*dx,z=j*pitchZ+(n+.5)*dz;
      if (Math.abs(x)>extent*pitchX || Math.hypot(x,z)>extent*.245) continue;
      for (const sign of [-1,1]) build(x,z,-sign*dz/norm,sign*dx/norm,17*index+13*n+(sign+1)/2);
    }
  });
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const shell=new Mesh(geometry,new MeshStandardMaterial({vertexColors:true,roughness:.76}));
  shell.name='Paris corner pavilions';
  shell.castShadow=shell.receiveShadow=true;
  group.add(shell);
}

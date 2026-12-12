import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';
import { addBox, addCyl, addSphere, attachMesh } from './primitives.js';

// Metres in the ironwork drawings. The four box trusses change both
// inclination and thickness at every panel joint. Keep the open centre
// below the second gallery and the lift shaft above it.
const scale = 0.001055;
const pavement = 0.012;
const sections = [
  // elevation, outer half-width, square pier width
  [0,62.5,14.8],[7,59.1,14.2],[17,54.3,13.2],[27,49.8,12.4],
  [37,45.5,11.6],[47,41.6,10.9],[57.6,37.9,10.2],
  [69,34.2,9.8],[81,30.6,9.1],[93,27.5,8.6],[104,24.9,8.2],[115.7,22.5,7.9],
  [128,20.3,7.25],[141,18.4,6.6],[154,16.8,5.9],[167,15.35,5.45],
  [180,14.16,5],[193,13.05,4.65],[206,12.04,4.3],[219,11.1,4],
  [232,10.27,3.7],[245,9.56,3.5],[258,8.91,3.3],[269,8.46,3.25],[276,8.2,3]
];

const point = (face,u,y,d) => [[u,y,d],[d,y,-u],[-u,y,-d],[-d,y,u]][face];
const mix = (p,q,t) => p.map((a,i) => a+(q[i]-a)*t);

// Rectangular rolled steel. Batch entire runs into one geometry per finish,
// omitting the internal end plates where members meet at a joint.
function ironwork(ctx) {
  const batches = new Map();
  const axis = new Vector3(), a = new Vector3(), b = new Vector3();
  function girder(p,q,w,metal='ironBronze',depth=w) {
    if (!batches.has(metal)) batches.set(metal,[]);
    const out = batches.get(metal);
    axis.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
    if (axis.lengthSq()<1e-7) return;
    axis.normalize();
    if (Math.abs(axis.y)>.95) a.set(1,0,0);
    else a.set(0,1,0);
    b.crossVectors(axis,a).normalize();
    a.crossVectors(b,axis).multiplyScalar(w/2);
    b.multiplyScalar(depth/2);
    const ring = [];
    for (const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      const x=u*a.x+v*b.x, y=u*a.y+v*b.y, z=u*a.z+v*b.z;
      ring.push([[p[0]+x,p[1]+y,p[2]+z],[q[0]+x,q[1]+y,q[2]+z]]);
    }
    for (let i=0;i<4;i++) {
      const [lo,hi]=ring[i], [next,above]=ring[(i+1)%4];
      out.push(...lo,...next,...hi,...hi,...next,...above);
    }
  }
  function flush() {
    for (const [metal,vertices] of batches) {
      const mesh = attachMesh(ctx,'eiffel_truss_'+metal,()=>{
        const geo = new BufferGeometry();
        geo.setAttribute('position',new Float32BufferAttribute(vertices,3));
        geo.computeVertexNormals();
        return geo;
      },metal,0,pavement,0,0,0,0,scale,scale,scale);
      mesh.userData.feature='puddledIron';
    }
  }
  return {girder,flush};
}

export function eiffelTower(ctx) {
  const {hi} = ctx;
  const {girder,flush} = ironwork(ctx);
  const box=(x,y,z,w,h,d,mat)=>addBox(ctx,w*scale,h*scale,d*scale,mat,x*scale,pavement+y*scale,z*scale);
  const drum=(y,b,t,h,mat)=>addCyl(ctx,t*scale,b*scale,h*scale,hi?16:8,mat,0,pavement+y*scale,0);
  addCyl(ctx,.14,.145,pavement,hi?40:20,'travertineLt');
  for (const sx of [-1,1]) for(const sz of [-1,1]) {
    const x=sx*54, z=sz*54;
    box(x,0,z,22,2.2,22,'graniteLt');
    box(x,2.2,z,20,4.4,20,'limestone');
    box(x,6.6,z,20.8,0.9,20.8,'marbleWarm');
    if (hi) {
      box(x,0.4,z,6.8,5,20.3,'operaGlass');
      box(x,0.4,z,20.3,5,6.8,'operaGlass');
    }
  }

  for (let face=0;face<4;face++) {
    const at=(u,y,z)=>point(face,u,y,z);
    for(let i=1;i<sections.length;i++) {
      const [y0,r0,w0]=sections[i-1], [y1,r1,w1]=sections[i];
      const shaft=y0>=115;
      const steel=hi ? (shaft?0.76:1.34) : (shaft?1.68:2.75);
      const outer=(s,t,u=0,v=0)=>mix(at(s*(r0-u*w0),y0,r0-v*w0),at(s*(r1-u*w1),y1,r1-v*w1),t);
      for (const sign of [-1,1]) {
        for (const u of [0,1]) {
          if(sign===1 || u===1) girder(outer(sign,0,u),outer(sign,1,u),steel);
        }
        if (hi && sign===1) girder(outer(sign,0,1,1),outer(sign,1,1,1),steel*.85,'ironDark');
        // Lacing on the inside and outside faces of each pier.
        for(const depth of (hi && !shaft?[0,1]:[0])) {
          const atPier=(u,t)=>outer(sign,t,u,depth);
          const count=hi && shaft?2:1;
          for(let k=0;k<count;k++) {
            const a=k/count,b=(k+1)/count;
            const rib=hi?(shaft?.33:.6):1.5;
            girder(atPier(0,a),atPier(1,b),rib);
            girder(atPier(1,a),atPier(0,b),rib);
            girder(atPier(0,b),atPier(1,b),rib*1.12,'ironDark');
            if (hi && !shaft) {
              for(const u of [0,1]) {
                girder(atPier(u,.5),atPier(.5,0),.32);
                girder(atPier(u,.5),atPier(.5,1),.32);
              }
              girder(atPier(0,.5),atPier(1,.5),.43);
            }
          }
        }
      }
      if (shaft) {
        const a=outer(-1,0,1),b=outer(1,0,1),c=outer(1,1,1),d=outer(-1,1,1);
        girder(a,c,hi?.64:1.52);
        girder(b,d,hi?.64:1.52);
        girder(d,c,hi?.88:1.42);
        if (hi) {
          girder(mix(a,b,.5),mix(c,d,.5),.38,'ironDark');
          for(const [p,q] of [[a,b],[d,c]]) {
            girder(mix(p,q,.5),mix(a,d,.5),.31);
            girder(mix(p,q,.5),mix(b,c,.5),.31);
          }
        }
      } else if (hi) {
        girder(outer(1,0,.5,.62),outer(1,1,.5,.62),1.42,'ironDark');
        girder(outer(1,0,.45,.25),outer(1,1,.45,.25),.62,'museumBrass');
      }
    }

    // Curved lower arch, inner fillet, lace spandrels and suspended ribs.
    const arch=(angle,offset=0)=>{
      const y=7+(38.4+offset)*Math.cos(angle);
      return at((46+offset)*Math.sin(angle),y,62.5-.49*y+.00104*y*y);
    };
    const panels=hi?42:16;
    for(let j=0;j<panels;j++) {
      const a=(j/panels-.5)*Math.PI,b=((j+1)/panels-.5)*Math.PI;
      girder(arch(a),arch(b),hi?1.26:2.5);
      if(hi) {
        girder(arch(a,2.1),arch(b,2.1),.64);
        girder(arch(a,2.1),arch(b),.35);
        if (Math.abs(a)<1.04) {
          const suspend=t=>at(35*Math.sin(t),53.8,39.7);
          girder(arch(a,2),suspend(a),.53);
          girder(arch(a,2),suspend(b),.36);
        }
      }
    }
    for(const [y,r,n] of [[57.6,40.8,24],[115.7,24.7,16],[276,11.8,10]]) {
      const rail=(t,h)=>at((2*t-1)*r,y+h,r);
      girder(rail(0,1),rail(1,1),1.02);
      girder(rail(0,4),rail(1,4),.74,'museumBrass');
      for(let j=0;j<n;j++) {
        const a=j/n,b=(j+1)/n;
        girder(rail(a,.8),rail(a,4),hi?.49:.94);
        if (hi) {
          girder(rail(a,-3.8),rail(b,-.3),.49);
          girder(rail(a,-.3),rail(b,-3.8),.49);
          girder(rail(a,5.2),rail(b,5.2),.19);
          girder(rail(a,4),rail(a,5.2),.21);
          const stud=rail(a,-.28);
          box(stud[0],stud[1],stud[2],.53,.58,.53,'lanternWarm');
        }
      }
      if(hi) for(let j=0;j<4;j++) {
        const from=at((j-1.5)*r*.53,y-3.7,r);
        girder(from,at((j-1.5)*r*.54,y-10,r-2.2),.84);
      }
    }
  }

  for (const [y,r] of [[57.6,40.8],[115.7,24.7],[276,11.8]]) {
    if (hi && y < 60) {
      // The first gallery wraps an open atrium. Recess the glass pavilions
      // to let the sun shine through the lattice and across the deck.
      for (const sign of [-1,1]) {
        for (const [h,t,w,mat] of [[-4.2,.6,2,'ironBronze'],[-.6,1.36,15,'ironBronze']]) {
          box(0,y+h,sign*(r-w/2),2*r,t,w,mat);
          box(sign*(r-w/2),y+h,0,w,t,2*(r-w),mat);
        }
        for (const [h,t,length,depth,mat] of [[.76,3.1,32,9,'operaGlass'],[3.86,.46,34,10,'museumBrass']]) {
          box(0,y+h,sign*32,length,t,depth,mat);
          box(sign*32,y+h,0,depth,t,length,mat);
        }
      }
      continue;
    }
    box(0,y-4.2,0,r*2,.86,r*2,'ironDark');
    box(0,y-.6,0,r*2+.64,1.36,r*2+.64,'ironBronze');
    box(0,y+.76,0,r*2-.64,3,r*2-.64,'operaGlass');
    box(0,y+3.76,0,r*2+.38,.65,r*2+.38,'ironBronze');
    if (hi) {
      box(0,y+4.4,0,r*1.58,1.1,r*1.58,'ironDark');
      box(0,y-2.6,0,r*2-.8,.46,r*2-.8,'museumBrass');
    }
  }
  for(const s of [-1,1]) box(s*1.8,118,0,1.65,154,2.6,'ironDark');
  drum(281,10.3,8.4,4.2,'ironBronze');
  drum(285.2,7.7,7.6,3.1,'windowAmber');
  drum(288.3,8.7,4.4,3.2,'ironDark');
  drum(291.5,4.3,3.1,6,'ironBronze');
  for(let i=0;i<7;i++) {
    const y=297.5+i*4.5;
    drum(y,1.43-.142*i,1.29-.142*i,4.5,i%2?'vermilion':'titanium');
    if(hi) drum(y,2.6-i*.27,2.6-i*.27,.56,'ironDark');
  }
  addSphere(ctx,.00115,6,4,'torchGold',0,pavement+329*scale,0);
  flush();
}

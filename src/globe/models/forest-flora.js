import { BufferGeometry, Float32BufferAttribute } from 'three';
import { addCyl, addTree, attachMesh, TWO_PI } from './primitives.js';
import { waterside } from './waterside-parts.js';

// A branch bears a fan of leaf sprays. Scallop both the plan outline and
// the rim elevation so a crown reads as several growth planes in silhouette.
function spray(ctx, x, z, y, radius, rise, yaw, mat) {
  const n = ctx.hi ? 18 : 10;
  attachMesh(ctx, 'leaf-spray-' + n, () => {
    const vertices = [];
    function edge(i, inner) {
      const a = i % n * TWO_PI / n;
      const r = (i % 2 ? 0.71 : 1) * (1 + 0.11*Math.sin(a*3)) * (inner?0.66:1);
      return [Math.cos(a)*r, (inner?0.46:0.04) + 0.18*Math.cos(a*4) + 0.15*Math.sin(a), Math.sin(a)*r*0.79];
    }
    for (let i=0; i<n; i++) {
      const a=edge(i,false), b=edge(i+1,false), c=edge(i,true), d=edge(i+1,true);
      vertices.push(...a,...c,...b,...b,...c,...d,...c,0,1,0,...d,...a,...b,0,-0.41,0);
    }
    const geo=new BufferGeometry();
    geo.setAttribute('position',new Float32BufferAttribute(vertices,3));
    geo.computeVertexNormals();
    return geo;
  },mat,x/1000,y/1000,z/1000,0,yaw,0,radius/1000,rise/1000,radius/1000);
}

export function woodland(ctx) {
  const parts=waterside(ctx);
  const {truss,round,oval}=parts;
  function stem(x,z,y,h,kind) {
    const phase=x*0.16+z*0.12;
    if (kind==='fir') {
      addTree(ctx,'pine',x/1000,y/1000,z/1000,h/73);
      return;
    }
    if (kind==='wax' || kind==='fan') {
      const scale=kind==='wax'?0.76:1.29;
      const length=Math.max(0,h-54*scale);
      if (length) round(x,z,y,3,length+2,'woodWarm',4);
      addTree(ctx,'palm',x/1000,(y+length)/1000,z/1000,scale);
      if (kind==='fan') {
        for (const sign of [-1,1]) oval(x+sign*4,z+7,y+length+57,5,5,8,'woodDark');
      }
      return;
    }
    if (kind==='bamboo') {
      for (const side of [-1,0,1]) {
        const u=x+side*5;
        round(u,z,y,1.7,h,'olive');
        for (let j=1;j<=4;j++) {
          const a=phase+j*2.4+side, dy=y+h*(0.3+0.15*j);
          const dx=11*Math.cos(a), dz=11*Math.sin(a);
          truss([u,z,dy],[u+dx,z+dz,dy+8],1.4,1.4,'emerald');
          spray(ctx,u+dx,z+dz,dy+8,13,4,a,j%2?'emeraldLt':'emerald');
        }
      }
      return;
    }
    const cedar=kind==='cedar', oak=kind==='oak', juniper=kind==='juniper';
    const giant=kind==='kapok', canopy=kind==='rain';
    const width=Math.min(giant?43:34,h*(cedar?0.47:juniper?0.25:0.35));
    const bark=oak || cedar ? 'woodDark':'woodWarm';
    const thickness=h*(giant?0.078:oak?0.081:0.049);
    addCyl(ctx,thickness*0.00045,thickness/1000,h*0.00094,7,bark,x/1000,y/1000,z/1000);
    const branches=cedar?6:giant?5:ctx.hi?4:3;
    for (let i=0;i<branches;i++) {
      const a=phase+i*2.4, t=i/branches;
      const r=width*(cedar?0.6-0.37*t:0.56);
      const by=y+h*((juniper?0.33:cedar?0.44:giant?0.74:0.63) + t*(juniper?0.55:cedar?0.51:0.27));
      const dx=Math.cos(a)*r, dz=Math.sin(a)*r;
      const shade=(cedar||juniper) ? (i%2?'forestDark':'emerald') :
        i===0?'forestDark':(i%2?oak?'olive':'emerald':canopy?'emeraldLt':'emerald');
      truss([x,z,by-h*(oak?0.22:0.14)],[x+dx,z+dz,by],thickness*0.75,thickness*0.68,bark);
      spray(ctx,x+dx,z+dz,by,width*(cedar?0.77-t*0.24:0.7),width*(cedar?0.24:juniper?0.98:0.55),a,shade);
      if (giant || (canopy && ctx.hi && i<2)) {
        truss([x,z,y+h*0.27],[x+dx*0.79,z+dz*0.79,y+1],thickness*0.72,thickness,bark);
      }
    }
    spray(ctx,x,z,y+h*0.92,width*0.76,width*(juniper?1:cedar?0.24:0.6),phase+1,oak?'olive':cedar?'emerald':'emeraldLt');
  }
  function flowers(x,z,y,mat,count=5) {
    for(let i=0;i<count;i++) {
      const u=x+Math.sin(i*2.4)*i*2.3, v=z+Math.cos(i*2.4)*i*2.3;
      spray(ctx,u,v,y+2,8,6,i,'emerald');
      for(const s of [-1,1]) oval(u+s*2,v,y+7,3,3,2.5,mat);
    }
  }
  return {...parts,stem,flowers};
}

import { Raycaster, Vector3 } from 'three';
import { addRelief, terrainStrips } from './nature-relief.js';
import { woodland } from './forest-flora.js';
import { mammal, flock } from './forest-fauna.js';

const {sin,cos,hypot}=Math;

export function forestTerrain(ctx, id) {
  const parts=woodland(ctx);
  const {stem,rock,oval,truss,round}=parts;
  const phase=[...id].reduce((a,c)=>a*0.86+c.charCodeAt(0),0);
  let section=0;
  function grove(kind,count,x,z,u,v,height,jitter=11) {
    for (let i=0;i<count;i++) {
      const t=count===1?0:i/(count-1), a=phase+i*2.4+x;
      const px=x+(u-x)*t+jitter*sin(a), pz=z+(v-z)*t+jitter*cos(a*1.3);
      const radius=kind==='fan'?85:kind==='kapok'?94:height<76?113:101;
      const k=Math.min(1,radius/Math.max(1,hypot(px,pz)));
      stem(px*k,pz*k,11,height*(0.86+0.19*cos(3.9*i+phase)),kind);
    }
  }
  function ridge(profile,x,z,r,h,stone='olive',cap='forestDark') {
    addRelief(ctx,profile,x/1000,z/1000,r/1000,h/1000,(x+z)*0.028,stone,cap);
  }
  function river(bends,width,beach=false) {
    const start=ctx.group.children.length;
    const n=ctx.hi?32:16;
    const surface=terrainStrips(ctx,'forest-river-'+id+'-'+section+++'-'+n);
    let prev;
    for (let i=0;i<=n;i++) {
      const t=4*i/n, index=Math.min(3,Math.floor(t));
      const x=(2*i/n-1)*137, limit=Math.sqrt(144**2-x*x);
      const mid=bends[index]+(bends[index+1]-bends[index])*(0.5-0.5*cos(Math.PI*(t-index)));
      const w=width*(1+0.13*sin(7*t)), k=Math.min(1,limit/(Math.abs(mid)+w+9));
      const at=(z,h)=>[x/1000,h/1000,(mid+z)*k/1000];
      const row=[at(-w-8,12),at(-w,17),at(-w+3,16),at(-w*0.25,15),at(w,14),at(w+5,12)];
      if(beach) {
        row[4]=[x/1000,0.014,(limit-1)/1000];
        row[5]=[x/1000,0.012,limit/1000];
      }
      surface.join(prev,row,[beach?'sandLight':'olive',beach?'waterFoam':'sandLight','turquoise','oceanDeep',beach?'oceanDeep':'olive']);
      prev=row;
    }
    surface.finish();
    const rivers=ctx.group.userData.rivers??=[];
    rivers.push({bends,width,beach});
    for (const part of ctx.group.children.slice(start)) part.userData.riverbed=true;
  }
  function pool(x,z,w,d,water='turquoise') {
    oval(x,z,12,w+6,d+6,4,'sandLight');
    oval(x,z,14,w,d,4,water);
  }
  function cascade(x,z,h) {
    pool(x,z+50,40,20);
    for(let i=0;i<5;i++) {
      const y=12+(4-i)*h/5, u=x+sin(i*1.8)*9, v=z+i*11;
      for(const s of [-1,1]) rock(u+s*18,v,y,16,14,21,'granite');
      oval(u,v+4,y+h/10,11,10,h/10+6,'saltMirror');
      oval(u,v+8,y+1,14,9,4,'waterFoam');
    }
  }
  // Trace each stroke onto the actual face at this detail level. The eroded
  // profile and the bearing vary between outcrops and between resolutions.
  function painting(x,y,count,mat='terracottaDk') {
    const face=ctx.group.children.filter(m=>m.geometry.type==='BufferGeometry');
    for (const mesh of face) mesh.updateMatrixWorld();
    const ray=new Raycaster(new Vector3(),new Vector3(0,0,-1));
    function onRock(u,v) {
      ray.ray.origin.set(u/1000,v/1000,0.15);
      const hit=ray.intersectObjects(face,false)[0];
      return hit && [u,hit.point.z*1000+0.45,v];
    }
    for(let i=0;i<count;i++) {
      const u=x+i*12, v=y+3*Math.sin(i*2);
      const waist=onRock(u,v), neck=onRock(u,v+7);
      if(!waist || !neck) continue;
      truss(waist,neck,1.9,1.9,mat);
      const head=onRock(u,v+9);
      if(head) oval(...head,1.8,1.5,1.8,mat);
      for(const s of [-1,1]) {
        const hand=onRock(u+s*4,v+5+s*3), foot=onRock(u+s*3,v-5);
        if(hand) truss(neck,hand,1.5,1.5,mat);
        if(foot) truss(waist,foot,1.5,1.5,mat);
      }
    }
  }
  function path(points,mat='sandLight',w=8) {
    for(let i=1;i<points.length;i++) {
      const [x,z]=points[i-1],[u,v]=points[i];
      parts.slab((u+x)/2,(z+v)/2,12,w,hypot(u-x,v-z)+w*0.42,2,mat,Math.atan2(u-x,v-z));
    }
  }
  function bridge(stations,sag,width=17,steel=false) {
    const cable=steel?'ironDark':'woodDark';
    for (const [j,[x,z,h]] of stations.entries()) {
      round(x,z,11,4,h+14,cable,7);
      round(x,z,h-4,width,width*0.29,'woodWarm');
      if (steel) {
        for(const side of [-1,1]) {
          truss([x+side*13,z,12],[x+side*7,z,h+20],3,3,'ironDark');
          truss([x+side*13,z,12],[x-side*8,z,h],2,2,'ironDark');
        }
      } else stem(x,z,11,h+40,'rain');
      if(!j) continue;
      const [a,b,c]=stations[j-1], len=hypot(x-a,z-b);
      const step=Math.ceil(len/(ctx.hi?8:15));
      function point(t,side,dy) {
        const offset=side*width*0.5/len;
        return [a+t*(x-a)+(b-z)*offset,b+t*(z-b)+(x-a)*offset,
          c+t*(h-c)-sag*4*t*(1-t)+dy];
      }
      for (let k=0;k<step;k++) {
        const t=k/step, u=(k+1)/step;
        const from=point(t,0,0), to=point(u,0,0);
        const plank=parts.slab((from[0]+to[0])/2,(from[1]+to[1])/2,(from[2]+to[2])/2-2,
          width,Math.hypot(len/step,to[2]-from[2])+0.6,3,k%2?'woodDark':'woodWarm');
        plank.rotation.order='YXZ';
        plank.rotation.y=Math.atan2(x-a,z-b);
        plank.rotation.x=-Math.atan2(to[2]-from[2],len/step);
        for (const s of [-1,1]) {
          truss(point(t,s,16),point(u,s,16),1.7,1.7,cable);
          if(!ctx.hi || !(k%2)) truss(point(t,s,0),point(t,s,16),1.4,1.4,'sandLight');
          if(k===step-1) truss(point(1,s,0),point(1,s,16),1.5,1.5,cable);
        }
      }
    }
  }
  const animal=(type,x,z,size=1,y=12)=>mammal(parts,type,x,z,y,size);
  const birds=(type,x,z,y,n)=>flock(parts,type,x,z,y,n);
  return {...parts,grove,ridge,river,pool,cascade,painting,path,bridge,animal,birds};
}

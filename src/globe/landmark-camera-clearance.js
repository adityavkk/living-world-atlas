// A local digital surface model for navigation. Streets stay low between
// blocks. Dilate rooflines by a short ramp to ease the camera up *before*
// it crosses a wall. Sampling the grid makes this independent of draw calls.
const size=192, scale=128;
const {floor,abs,min,max}=Math;
export function streetClearance(){
  const roof=new Float32Array(size*size);
  const at=x=>max(0,min(size-1,floor(x*scale+size*.5)));
  function add(x,z,w,d,y){
    if(y<=.018 || abs(x)>.82 || abs(z)>.82)return;
    const a=at(x-w),b=at(x+w),c=at(z-d),e=at(z+d);
    for(let j=c;j<=e;j++)for(let i=a;i<=b;i++){
      const k=j*size+i;
      roof[k]=max(roof[k],y);
    }
  }
  function spread(slope) {
    // A separable max filter with a linear falloff. Preserve the ceiling
    // over the roof and return to free movement in the larger squares.
    for(const stride of [1,size]){
      const row=stride===1?size:1;
      for(let a=0;a<size;a++)for(const direction of [-1,1]){
        let k=a*row+(direction<0?size-1:0)*stride;
        for(let i=1;i<size;i++){
          const edge=roof[k]-slope/scale;
          k+=direction*stride;
          if(edge>roof[k])roof[k]=edge;
        }
      }
    }
  }
  function finish(kinds) {
    for(const name of ['house','block','roof','tiles','mansard']){
      for(const [pose] of kinds.get(name)||[]){
        const e=pose.elements;
        add(e[12],e[14],.52*(abs(e[0])+abs(e[8])),.52*(abs(e[2])+abs(e[10])),
          e[13]+.55*(abs(e[1])+abs(e[5])+abs(e[9])));
      }
    }
    spread(1.47);
    function sample(x,z) {
      const u=x*scale+size*.5-.5, v=z*scale+size*.5-.5;
      const a=floor(u),b=floor(v);
      if(a<0||b<0||a>=size-1||b>=size-1)return 0;
      const k=a+b*size,s=u-a,h=v-b;
      return (1-h)*((1-s)*roof[k]+s*roof[k+1])+h*((1-s)*roof[k+size]+s*roof[k+size+1]);
    }

    // Sweep across the perspective frustum. Keep the near foreground
    // open, then let buildings frame the edges farther down the street.
    return function clearance(x,z,fx,fz,fy,lookAhead=11,aspect=1) {
      const dx=fx-x,dz=fz-z, span=Math.hypot(dx,dz);
      const aperture=.42*min(2,aspect);
      let result=0;
      for(let i=0;i<=lookAhead;i++){
        const t=i/32;
        const width=min(.105,aperture*t*span+.006);
        const step=width/max(.0001,span)/3;
        for(let k=-3;k<=3;k++){
          const y=sample(x+t*dx+k*step*dz,z+t*dz-k*step*dx);
          if(y<=0)continue;
          const inset=abs(k)/3;
          // At a quay, the first row of pitched roofs is often halfway
          // to the bridge. Reserve more of the lower frame for the water.
          const margin=lookAhead>11 ? .275-.116*inset : .088-.14*inset;
          const headroom=.009+span*t*margin;
          result=max(result,(y+headroom-fy*t)/(1-t));
        }
      }
      return result;
    };
  }
  // The merged monument has non-indexed triangles in site coordinates.
  // Rasterize conservative triangle bounds once so a pinch or drag into
  // the landmark itself also meets a solid surface. Use a much steeper
  // falloff here than on streets, retaining room for low facade views.
  function enclose(monument) {
    const {scale:s,position:o}=monument;
    for (const mesh of monument.children) {
      const p=mesh.geometry.attributes.position.array;
      for(let i=0;i<p.length;i+=9) {
        const top=o.y+s.y*max(p[i+1],p[i+4],p[i+7]);
        if(top<.014)continue;
        const left=at(o.x+s.x*min(p[i],p[i+3],p[i+6])-.006);
        const right=at(o.x+s.x*max(p[i],p[i+3],p[i+6])+.006);
        const near=at(o.z+s.z*min(p[i+2],p[i+5],p[i+8])-.006);
        const far=at(o.z+s.z*max(p[i+2],p[i+5],p[i+8])+.006);
        for(let row=near;row<=far;row++)for(let col=left;col<=right;col++){
          const k=row*size+col;
          roof[k]=max(roof[k],top);
        }
      }
    }
    spread(4.4);
  }
  return {add,finish,enclose};
}

// Use the same constraint for interactive motion, scripted approaches and
// verification. The deep quays require looking farther along the sight line.
export function positionEye(eye, target, distance, pitch, yaw, land, id, aspect=1) {
  // In the render loop the position vector doubles as input and output.
  const {x,y,z}=target;
  const reach=distance*Math.cos(pitch);
  eye.set(x+reach*Math.sin(yaw), y+distance*Math.sin(pitch),
    z+reach*Math.cos(yaw));
  if(!land)return;
  const floor=land.heightAt(eye.x,eye.z);
  const bridge=id==='porto_bridge'||id==='ljubljana_bridge'||id==='prizren_bridge';
  const terrace = id==='sighisoara' || id==='hagia_sophia' ||
    land.mapped==='riga_centre' || land.mapped==='tartu_university';
  const minimum=land.clearance?.(eye.x,eye.z,x,z,y,bridge?19:terrace?15:11,aspect) ?? 0;
  const ramp=min(1,max(0,(abs(eye.x)-.104)/.076));
  const roofs=id==='porto_bridge' ? .1*ramp*ramp*(3-2*ramp) : 0;
  eye.y=max(eye.y,floor+.009+roofs,minimum);
}

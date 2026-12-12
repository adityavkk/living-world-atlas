// A local digital surface model for navigation. Streets stay low between
// blocks. Dilate rooflines by a short ramp to ease the camera up *before*
// it crosses a wall. Sampling the grid makes this independent of draw calls.
const size=192, scale=128;
const {floor,ceil,abs,min,max}=Math;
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
  function finish(kinds) {
    for(const name of ['house','block','roof','tiles','mansard']){
      for(const [pose] of kinds.get(name)||[]){
        const e=pose.elements;
        add(e[12],e[14],.52*(abs(e[0])+abs(e[8])),.52*(abs(e[2])+abs(e[10])),
          e[13]+.55*(abs(e[1])+abs(e[5])+abs(e[9])));
      }
    }
    // A separable max filter with a linear falloff. Preserve the ceiling
    // over the roof and return to free movement in the larger squares.
    for(const stride of [1,size]){
      const row=stride===1?size:1;
      for(let a=0;a<size;a++)for(const direction of [-1,1]){
        let k=a*row+(direction<0?size-1:0)*stride;
        for(let i=1;i<size;i++){
          const edge=roof[k]-1.47/scale;
          k+=direction*stride;
          if(edge>roof[k])roof[k]=edge;
        }
      }
    }
    return function clearance(x,z,fx,fz,fy){
      let result=0;
      for(let i=0;i<=11;i++){
        const t=i*.03125;
        const u=(x+t*(fx-x))*scale+size*.5-.5;
        const v=(z+t*(fz-z))*scale+size*.5-.5;
        const a=floor(u),b=floor(v);
        if(a<0||b<0||a>=size-1||b>=size-1)continue;
        const k=a+b*size,s=u-a,h=v-b;
        const y=(1-h)*((1-s)*roof[k]+s*roof[k+1])+h*((1-s)*roof[k+size]+s*roof[k+size+1]);
        if(y>0)result=max(result,(y+.009-fy*t)/(1-t));
      }
      return result;
    };
  }
  return {add,finish};
}

// Profiles for instanced crowns. The lobes belong to one continuous
// skin, with a shaded underside and staggered shoots on its sunlit rim.
import { DoubleSide, BufferGeometry, Float32BufferAttribute, MeshLambertMaterial } from 'three';

const { sin, cos, PI } = Math;

export function woodlandLayer(kind, density) {
  const conifer = kind === 'firBoughs', palm = kind === 'frond';
  const broad = kind === 'rainCrown', dry = kind === 'umbrella';
  if (!(conifer || palm || broad || dry || kind === 'deciduous')) return null;
  const pos=[], colors=[], indices=[];
  const n = density<.6 ? 8 : conifer ? 13 : 16;
  function point(x,y,z,light) {
    pos.push(x,y,z);
    colors.push(light*(.92+.09*light),light,light*(1.07-.13*light));
  }
  if (palm) {
    // A frond grows from -x to +x. Fold the blade along the rachis
    // and cut alternating notches into its two margins.
    for(let i=0;i<=n;i++) {
      const t=i/n, x=2*t-1, fall=1.4-4*(t-.38)**2;
      const span=.035+sin(t*PI)**.68;
      for(const side of [-1,0,1]) {
        const exposed=side===0 ? 0 : (i%2 ? .48 : 1);
        point(x+.18*span*exposed,fall-exposed,side*span*exposed,.74+t*.39+(side===0?.21:0));
      }
      if(i)for(let j=0;j<2;j++){
        const k=i*3+j;
        indices.push(k-3,k-2,k,k,k-2,k+1);
      }
    }
  } else {
    const rings=conifer ? [[.02,-.5],[1,-.37],[.52,-.17],[.87,-.135],[.39,.052],[.68,.09],[.31,.24],[.45,.25],[.01,.5]]
      : dry ? [[.025,-.77],[.69,-.58],[1,-.05],[.89,.44],[.52,.69],[.01,.68]]
      : broad ? [[.01,-.94],[.52,-.62],[.97,-.11],[.8,.035],[1,.22],[.69,.64],[.32,.91],[.01,.98]]
      : [[.01,-.94],[.6,-.69],[.93,-.23],[1,.22],[.76,.59],[.39,.88],[.01,.98]];
    for(let j=0;j<rings.length;j++) {
      const [r,y]=rings[j];
      for(let i=0;i<n;i++) {
        const a=i*PI*2/n+j*.091;
        const leaf=sin(5*a+j*.6)*.1+cos(3*a-j*.8)*.12+sin(i*121+j*37)*.08;
        const reach=r*(1+leaf);
        const h=y+r*(conifer ? .042 : .12)*cos(a*4+j*.97);
        const light=.82+h*(conifer?.68:.4)+leaf*.45+.08*sin(3*a);
        point(cos(a)*reach,h,sin(a)*reach,light);
        if(!j) continue;
        const k=n*j+i, next=n*j+((i+1)%n);
        indices.push(k-n,k,next-n,k,next,next-n);
      }
    }
    const last=(rings.length-1)*n;
    for(let i=1;i<n-1;i++)indices.push(0,i,i+1,last,last+i+1,last+i);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material=new MeshLambertMaterial({vertexColors:true});
  if(palm) material.side=DoubleSide;
  return {geometry,material,castShadow:density>.6};
}

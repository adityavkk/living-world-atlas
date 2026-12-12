import { BufferGeometry, Float32BufferAttribute } from 'three';
import { attachMesh } from './primitives.js';

const {PI,sin,cos}=Math;
const ink='archShadow',ivory='marbleWarm',sides=[-1,1];

// The body plan uses thousandths of a model unit. Each row describes a
// cross section [x,y,z,radius in profile,half width]. Lofting the whole
// flank gives the animal an uninterrupted contour from rump to shoulder.
function sculpt(ctx) {
  const parts=new Map();
  function pose(x,z,y,scale,yaw) {
    const dx=scale*cos(yaw),dz=scale*sin(yaw);
    function loft(mat,rows,vertical=false,detail=1,fold=0) {
      if(!parts.has(mat))parts.set(mat,{p:[],faces:[]});
      const {p,faces}=parts.get(mat);
      const n=Math.max(5,Math.round((ctx.hi?12:7)*detail));
      const point=(u,v,w)=>p.push((x+u*dx-w*dz)/1000,(y+v*scale)/1000,(z+u*dz+w*dx)/1000);
      const first=p.length/3;
      for(let j=0;j<rows.length;j++){
        const [u,v,w,a,b=a]=rows[j];
        for(let i=0;i<n;i++){
          const angle=i*2*PI/n;
          const side=a*cos(angle),depth=b*sin(angle);
          if(vertical)point(u+side,v,w-depth+fold*side);
          else point(u,v+side,w+depth);
          if(j===0)continue;
          const base=first+(j-1)*n;
          const l=base+i,r=base+(i+1)%n;
          faces.push(l,r,l+n,r,r+n,l+n);
        }
      }
      // Each end uses one centre vertex; no coincident pole rings.
      for(const end of [0,1]){
        const j=end*(rows.length-1),centre=p.length/3;
        point(...rows[j]);
        for(let i=0;i<n;i++){
          const l=first+j*n+i,r=first+j*n+(i+1)%n;
          if(end)faces.push(centre,l,r);
          else faces.push(centre,r,l);
        }
      }
    }
    function bead(mat,x,y,z,w,h=w,d=w) {
      loft(mat,[[-.98,.16],[-.62,.78],[0,1],[.62,.78],[.98,.16]].map(
        ([k,r])=>[x+k*w,y,z,h*r,d*r]),false,.59);
    }
    return {loft,bead,hi:ctx.hi};
  }
  function finish(){
    for(const [mat,{p,faces}] of parts){
      attachMesh(ctx,'etosha_herd_'+ctx.hi+'_'+mat,()=>{
        const geo=new BufferGeometry();
        geo.setAttribute('position',new Float32BufferAttribute(p,3));
        geo.setIndex(faces);
        geo.computeVertexNormals();
        return geo;
      },mat);
    }
  }
  return {pose,finish};
}

function elephant({loft,bead,hi},calf) {
  const skin=calf?'volcanicAsh':'granite';
  loft(skin,[
    [-25.3,26,0,2,2.6],[-24.1,26,0,7.2,6],[-20,26.3,0,11.2,9],
    [-14,26.7,0,14.3,11.9],[-8,25.9,0,14.5,13.7],[-1,25.1,0,14.2,14.2],
    [7,25.8,0,14.7,13.3],[13,26.5,0,15.4,12.3],[19,27,0,12.4,10.3],
    [23,28,0,8,8.1],[24,29,0,4,5]
  ],false,1.5);
  loft(skin,[
    [13,32,0,6,7],[18,32.4,0,10.4,10.1],[23,33,0,12,10.6],
    [27,32.3,0,12.4,9.9],[31,31.3,0,10.2,8.4],[34.3,30,0,7.2,6.1],
    [36.2,28,0,4.8,4.3],[37.1,26,0,2.1,2.7]
  ],false,1.25);

  // A supple, tapering trunk. The calf curls its tip while the adult
  // reaches past the low rim into the water.
  const trunk=calf?[
    [42,5.1,0,1.55],[42.3,6.2,0,1.9],[41.6,7.8,0,2.1],
    [40,9.8,0,2.2],[38.8,12,0,2.42],[38.6,15,0,2.65]
  ]:[
    [48,1.1,0,1.58],[47.4,2.9,0,1.95],[46,4.9,0,2.12],
    [43.3,7.9,0,2.45],[41.5,10,0,2.62],[40.2,12,0,2.64],[39,15,0,2.72]
  ];
  trunk.push([38,18,0,3.1],[36.9,21,0,3.7],[35,25,0,4.6],[33,29,0,5.2],[32,32,0,4]);
  loft(skin,trunk,true);
  if(hi)for(let j=4;j<trunk.length-2;j+=2){
    const [x,y,z,r]=trunk[j];
    loft(skin,[[x,y-.23,z,r],[x,y,z,r+.24],[x,y+.26,z,r]],true,.83);
  }
  for(const s of sides) {
    for(const front of [false,true]){
      const x=front?14:-16,z=s*(front?7.1:7.9),foot=x+s*(front?2.6:-2.3);
      const knee=front?x-1:x+2;
      loft(skin,[
        [foot+.35,-.52,z,4.9,4.35],[foot+.4,1,z,5.1,4.5],[foot,3.45,z,4.35,4],
        [foot-.52,6,z,3.75,3.63],[knee,11.2,z,4.25,4],[x+1,14,z,4.52,4.07],
        [x,19,z,5.37,4.6],[x,24,z,6.1,4.8],[x,30,z*.91,5.7,4.3],[x,34,z*.83,3.7,3.46]
      ],true);
      if(hi)for(const a of [-.65,0,.65])bead('graniteLt',foot+.34+4.77*cos(a),1.04,z+4.12*sin(a),.54,1.11,1.08);
    }
    // The ear fans back above the shoulder and narrows to a folded lobe.
    loft(skin,[
      [17.8,17.2,s*13.5,.9,.55],[16.6,18.8,s*14.2,3.6,1.21],
      [14.8,21,s*15,4.6,1.2],[14.1,26.3,s*15.7,7.7,1.8],
      [13.5,29.5,s*15.4,9,1.7],[14.1,33,s*15,9.9,2.2],
      [14,36.2,s*14.5,10.9,1.85],[14.8,40.5,s*13.9,10.4,1.56],
      [16.5,43.3,s*12.4,7.7,1.6],[19.1,44.3,s*11.4,3.5,.93]
    ],true,1.25,-.42*s);
    bead(skin,29,32.9,s*9.07,2.55,1.47,1.26);
    bead(ink,29.78,31.73,s*9.51,1.01,.89,.8);
    if(hi)bead(ivory,30.08,32,s*10.18,.22);
    if(!calf)loft(ivory,[
      [30.5,24,s*5,1.71],[34,21.8,s*5.67,1.61],[37.4,19.3,s*6.52,1.4],
      [41.3,17.8,s*7.3,1.12],[45.6,17.4,s*7.54,.81],[49,18.1,s*7.39,.49],
      [51.5,19.8,s*6.88,.116]
    ],false,.83);
  }
  loft(skin,[[-27.8,9,2,.59],[-27.4,14,1.7,.69],[-26,24,1,.79],[-24,31,0,1.26]],true,.58);
  bead(ink,-27.8,8.9,2,1,2.82,.91);
}

function blackRhino({loft,bead,hi}) {
  const hide='volcanicAsh';
  // Saddle-backed profile, heavy forequarters, low hooked upper lip.
  loft(hide,[
    [-26,19,0,3,3],[-24,19,0,8.9,7],[-20,20,0,11.9,10.6],
    [-14,19.8,0,12.3,12.3],[-8,19,0,11.1,12.9],[-2,18.7,0,11.7,13.5],
    [4,19.6,0,12.7,13.35],[10,20.7,0,14.3,12.8],[13,20.9,0,14.6,12.3],
    [18,20.5,0,12.6,11.3],[20,20.5,0,10.9,10.4],[23,19.5,0,10.2,9.4],
    [25,18,0,8.2,7.3],[27,17,0,7,6.8]
  ],false,1.5);
  loft(hide,[
    [18.5,18,0,6.7,7.2],[22.8,17.9,0,8.4,9.1],[26,16.9,0,8.5,8.7],
    [30,15,0,8.2,7.36],[34,12.5,0,7,6.3],[37,11.3,0,6.1,6.2],
    [40,10.5,0,4.95,5.64],[43,10,0,3.6,4.23],[44.77,10.27,0,1.24,2.5]
  ],false,1.18);
  // Dark keratin bases continuing into two tapered, swept horns.
  loft('cocoaHillLt',[[37,14,0,4.2,3.5],[37.8,16,0,3.7,3],[38.7,18,0,2.68,2.4]],true);
  loft('travertine',[[38.3,17.1,0,3,2.53],[39.6,19.8,0,2.26,1.85],[40.6,23.4,0,1.61,1.47],
    [40.8,26.1,0,1.13,1],[40.6,29.8,0,.71,.55],[39.5,34.4,0,.117,.1]],true);
  loft('travertine',[[31.6,20,0,2.74,2.2],[32,22.5,0,1.6,1.56],[32,25,0,1,.93],[31.4,28,0,.08]],true);
  for(const s of sides){
    const ear=[[21.5,22.7,s*5.3,1.6],[21.7,26.5,s*6.3,1.35],[21,29.1,s*7.4,2.3,1.29],[20.6,31.4,s*8.1,1.1,.63]];
    loft(hide,ear,true,.8);
    bead(ink,21.37,29.4,s*8.43,1.07,1.72,.38);
    bead(ink,27,17.4,s*8.3,.91,.83,.79);
    bead(ink,41.4,11.8,s*4.95,1.13,.61,.36);
    loft('archShadow',[[38,7.86,s*5.14,.18],[41,8.22,s*5.1,.17],[44,8.78,s*3.5,.12]],false,.51);
    for(const front of [false,true]){
      const x=front?13:-16,z=s*7.1,foot=x+2.33*s;
      const hock=front?x+.23:x-2.71;
      loft(hide,[
        [foot+.62,-.55,z,4.77,4.12],[foot+.72,1.94,z,4.6,4.2],[foot-.15,3.9,z,3.87,3.62],
        [hock,6.6,z,3.3,3.41],[x+.28,10,z,4.51,4.31],[x+.41,14,z,5.7,4.7],
        [x,18,z,7.3,5.63],[x,26,z*.91,6.8,4.56],[x,29,z*.83,4.3,3.8]
      ],true);
      if(hi)for(const d of [-1,0,1])bead('craterScorch',foot+4.31-1.28*d*d,1.24,z+2.6*d,1.46,1.39,1.39);
    }
  }
  loft(hide,[[-29.1,9,-.8,.65],[-28,15,-.31,.71],[-25,23,0,1],[-21,27,0,1.67]],true,.62);
  bead(ink,-29,8,0,.93,2.1,.85);
}

export function etoshaFauna(ctx) {
  const {pose,finish}=sculpt(ctx);
  elephant(pose(-70,4,12,1.07,.47),false);
  elephant(pose(-86,48,12,.61,.13),true);
  blackRhino(pose(82,48,12,.97,PI-.12));
  finish();
}

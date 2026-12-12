import { Mesh, MeshStandardMaterial, MathUtils } from 'three';
import { bench, benchHeight, cultivatedLand, river } from './models/garden-valleys.js';

const {abs,sin,cos,max}=Math;
const {smoothstep,lerp}=MathUtils;

export function gardenGrounds(name,level){
  const dutch=/keukenhof/i.test(name);
  if(!dutch && !/alto douro/i.test(name))return null;
  function terrain(x,z,r,waves){
    if(dutch){
      const strand=-z+.035*waves;
      const dune=smoothstep(strand,.65,.88)*(.054+.019*waves+.012*cos(z*42+x*8));
      const d=abs(z-.015);
      const flat=lerp(.004,.0167,smoothstep(d,.016,.025));
      return lerp(flat+dune+.003*waves*smoothstep(r,.79,1.35),-.025,smoothstep(strand,1.17,1.36));
    }
    const side=z<river(x)?-1:1;
    const d=abs(z-river(x))-.033;
    const step=abs(bench(x,side,1)-river(x))-.033;
    const i=max(0,d/step);
    const apron=benchHeight(side,i-1.55)-.001;
    // Bury the last courses in the hills before their cross sections end.
    const hill=max(benchHeight(side,20)*smoothstep(i,13,19)+.018,
      level+smoothstep(d,-.01,.55)*(.26+.095*waves+.035*sin(17*x+6*z)));
    const blend=max(smoothstep(i,14,19),smoothstep(abs(x),.6,.79));
    return lerp(.001,lerp(apron,hill,blend),smoothstep(d,-.003,.012))
      +smoothstep(r,.84,1.8)*(.18+.07*waves);
  }
  function populate({group,put,height,quality,density}){
    const land=new Mesh(cultivatedLand(dutch,quality>0,true),new MeshStandardMaterial({vertexColors:true,roughness:.94}));
    land.receiveShadow=true;
    land.name=dutch?'Bollenstreek':'Douro';
    group.add(land);
    function tree(x,y,z,size,tall){
      put('trunk',0x694934,x,y+size*.5,z,size*.23,size*1.4,size*.23);
      put('deciduous',tall?0x305731:sin(x*630)>0?0x608143:0x456837,x,y+size*1.55,z,size*(tall?.42:1),size*(tall?1.52:1.1),size*(tall?.44:1));
    }
    const barn=(x,y,z)=>{
      put('wall',dutch?0xa96242:0xffeaca,x,y+.005,z,.03,.018,.017);
      put('mansard',dutch?0x485460:0xbf5632,x,y+.017,z,.023,.008,.014,Math.PI/4);
      for(let k=-1;k<=1;k++)put('window',0x334739,x+k*.009,y+.009,z+.0087,.004,.006,.001);
    };
    if(dutch){
      for(let i=-38;i<=38;i++){
        const x=i*.017;
        for(const z of [-.217,.218,-.427,.435,-.669]){
          if(sin(i*54+z*81)<.18-density || cos(x*17+z*12)<-.55)continue;
          tree(x,.017,z,.009+.004*sin(78*i+z),z>.1);
        }
        if(abs(i)>9 && i%5===0)barn(x,.017,-.015);
      }
      for(let i=0;i<150*density;i++){
        const x=.86*sin(i*43),z=-.84+.107*cos(i*96);
        tree(x,height(x,z)-.002,z,.016+.005*sin(i),false);
      }
    }else{
      for(const side of [-1,1]) for(let i=-57;i<=57;i++){
        const x=i*.012;
        if(abs(x)<.115)continue;
        const row=i%7===0?3:0;
        if(i%14===0)barn(x,benchHeight(side,row),bench(x,side,row+.55));
        else if(sin(i*98+side)>1-1.35*density)tree(x,benchHeight(side,row),bench(x,side,row+.23),.006+.003*cos(i*67),i%3===0);
      }
      // Train the vines along the contour of each dry stone terrace.
      // Keep the quinta's courtyard and the river path free.
      const vines=[0x54752b,0x779337,0x89a739,0x6e8338];
      for(const side of [-1,1])for(let row=1;row<(quality?14:7);row++) {
        const y=benchHeight(side,row);
        for(let j=-43;j<=43;j++){
          const x=j*.005;
          if(side<0 && row>=4 && row<=7 && x>-.025 && x<.064)continue;
          const z=bench(x,side,row+.38);
          const a=-Math.atan2(bench(x+.002,side,row+.38)-z,.002);
          if(j%4===0)put('trunk',0x624633,x,y+.0024,z,.00073,.0055,.00073);
          if(quality===0 || cos(j*4+row*7)<-.86)continue;
          put('crown',vines[(j+row*7+44)%4],x,y+.0029,z,.00298,.0019+.0008*cos(57*j),.00235,a);
        }
      }
      for(let i=0;i<440*density;i++){
        const x=.84*sin(i*99),z=river(x)+(i%2?1:-1)*(.415+.127*cos(i*22.41));
        const y=height(x,z);
        if(y>.09)tree(x,y-.004,z,.012+.005*cos(i),i%9===0);
      }
    }
  }
  function tint(color,x,z,y){
    if(dutch)color.setHex(z<-.82?0xd3c589:0x759446);
    else color.setHex(y>.22?0x5e7648:y>.085?0x879446:0x9d834c);
    color.multiplyScalar(.96+.09*cos(21*x+14*z));
  }
  const description=dutch
    ? 'A footbridge crosses the canal from the tulip and hyacinth fields to the windmill and winding flower beds of Keukenhof.'
    : 'A rabelo boat carries wine casks around the river bend. Schist walls support rows of vines below a whitewashed quinta.';
  return {sea:true,datum:level,terrain,populate,tint,description,water:dutch?0x438894:0x277b82,
    yaw:dutch?.35:-.74,tilt:dutch?-6:0,home:.39,focusY:.055,focusZ:.016};
}

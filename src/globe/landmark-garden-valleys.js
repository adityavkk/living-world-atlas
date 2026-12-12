import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial, MathUtils } from 'three';
import { bench, benchHeight, cultivatedLand, douroPlots, douroSection, driveway, river, terraceY } from './models/garden-valleys.js';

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
    const {step,row,front,back}=douroSection(x,side);
    const i=max(0,d/step);
    // The underlying ground follows the cut below each building, including
    // the wide courtyards where the normal grade would pierce the cellars.
    const local=d<front && front>0?row*d/front:
      d<back?row+(d-front)/(back-front):row+1+(d-back)/step;
    const apron=benchHeight(side,Math.min(local,i)-2.9)-.002;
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
      const roofs=[],tiles=[];
      for(const plot of douroPlots){
        if(plot.estate)continue;
        const {x,z,y,side,w,d}=plot;
        const h=.013+.002*sin(734*x);
        const tile=sin(431*x)>0?0xb45738:0xbb6236;
        // Sink the masonry just below the gravel on all four sides.
        put('wall',0xf6e8ce,x,y+(h-.001)/2,z,w,h+.001,d);
        put('wall',0xa79278,x,y+.0003,z,w+.0003,.0024,d+.0003);
        put('wall',tile,x,y+h,z,w+.002,.0014,d+.002);
        // Hipped red tile roofs follow the rectangular plan of each home.
        const corner=(u,v)=>[x+u*(w/2+.001),y+h+.0006,z+v*(d/2+.001)];
        const a=corner(-1,-1),b=corner(-1,1),c=corner(1,1),e=corner(1,-1);
        const l=[x-.009,y+h+.007,z],r=[x+.009,y+h+.007,z];
        const shade=new Color(tile);
        for(const v of [a,b,l, b,c,r, b,r,l, c,e,r, e,a,l, e,l,r]){
          roofs.push(...v);
          tiles.push(shade.r,shade.g,shade.b);
        }
        put('wall',0xa44930,x,y+h+.007,z,.019,.0008,.001);
        for(const end of [-1,1])for(const s of [-1,1]){
          put('window',0x38513c,x+end*w/2,y+.0065,z+s*.004,.001,.005,.003);
        }
        put('wall',0xfff0d8,x+.009,y+h+.006,z+.004,.003,.009,.003);
        for(let k=-1;k<=1;k++){
          put('window',k?0x2c4a3b:0x65422e,x+k*.01,y+(k?.0066:.004),z-side*(d/2+.0003),.004,k?.0055:.008,.001);
          put('window',0x465350,x+k*.01,y+.007,z+side*d/2,.003,.005,.001);
        }
      }
      const roof=new BufferGeometry();
      roof.setAttribute('position',new Float32BufferAttribute(roofs,3));
      roof.setAttribute('color',new Float32BufferAttribute(tiles,3));
      roof.computeVertexNormals();
      const roofMesh=new Mesh(roof,land.material);
      roofMesh.receiveShadow=roofMesh.castShadow=true;
      group.add(roofMesh);
      for(const side of [-1,1])for(let i=-52;i<=52;i++){
        const x=i*.011;
        if(abs(x)<.08 || cos(i*54+side)>.38)continue;
        const row=i%7===0?3:0;
        if(driveway(side,row,x) || douroPlots.some(p=>p.side===side && p.row===row && abs(x-p.x)<p.w*.5+.01))continue;
        tree(x,terraceY(x,side,row)-.001,bench(x,side,row+.46),.005+.002*cos(i*67),i%3===0);
      }
      // Twin rows of vines trained on short chestnut stakes. Give the
      // individual plants different ages and small gaps along the trellis.
      const vines=[0x54752b,0x779337,0x86a33b,0x697f37,0xa39b36];
      for(const side of [-1,1])for(let row=1;row<(quality?17:9);row++) {
        for(let j=-89;j<=89;j++){
          const x=j*.005;
          const falloff=max(smoothstep(abs(x),.195,.45),smoothstep(row,11,17));
          if(cos(j*35.44+row*67.12)<2*falloff-1)continue;
          if(driveway(side,row,x) || douroPlots.some(p=>p.side===side && p.row===row && abs(x-p.x)<p.w*.5+.008))continue;
          const y=terraceY(x,side,row);
          const start=bench(x,side,row),span=bench(x,side,row+1)-start;
          const a=-Math.atan2(bench(x+.002,side,row)-start,.002);
          const front=abs(span)<.009;
          for(const r of front?[.51]:quality===0 || falloff>.32?[.32]:[.32,.73]){
            const z=start+span*r;
            const seed=57*j+row*36+side+r*81;
            if(j%3===0)put('trunk',0x624633,x,y+.0021,z,.00065,.0054,.00065);
            if(cos(seed)<-.88 || (quality===0 && j%2))continue;
            const s=.00165+.00045*sin(seed);
            put('crown',vines[(j+row*7+50)%5],x,y+.001+s*.73,z,.00286,s,front?.00123:.00194,a);
          }
        }
      }
      // Rubble and sun-bleached grasses fringe the river track.
      for(const side of [-1,1])for(let j=-72;j<=72;j++){
        const x=.0036*j, z=bench(x,side,.15+.065*cos(j*253));
        const size=.0012+.0007*sin(45*j);
        if(cos(27*j+side)<-.13)put('rock',j%3?0x988667:0x6a7038,x,.017,z,size*1.5,size,size);
        if(j%7===0)put('crown',0x697637,x,.018,z+.001,.0034,.002,.0026);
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

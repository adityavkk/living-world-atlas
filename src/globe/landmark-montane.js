// A forest edge is a sequence of sheltered groves, exposed shoulders and
// clearings. Keep these rules in landscape coordinates so orbiting and LOD
// changes preserve the clearings beside the trail.
import { Mesh, PlaneGeometry, ShaderMaterial, DoubleSide, MathUtils } from 'three';

const { sin, cos, abs } = Math;
const { smoothstep } = MathUtils;

export function forestEdge({put,height,random,quality,sea,seaLevel,island,volcanicId,plant,stand}) {
  const montane = volcanicId==='virunga';
  const orchard = island?.garden;
  const pitons = volcanicId==='pitons';
  const leaf = montane ? [0x294e36,0x457548,0x48734e,0x668644] :
    orchard ? [0x2e6241,0x4c8241,0x78a741,0x33673c] : [0x285e34,0x467937,0x6b9139,0x317052];
  return (x,y,z,a,r,i) => {
    const grove = sin(24*x+sin(20*z))+cos(37*z-21*x)+.83*cos(57*x+32*z);
    if(orchard && (x>.08 || y<seaLevel+.033 || z>.104 && abs(x)<.094))return;
    if(montane && (y>.2+.021*grove || z>.08 && abs(x)<.075+.29*z))return;
    if(pitons && (r>.65 || y>.107))return;
    if(grove < -.79 || abs(height(x+.004,z)-y)>.006)return;
    if(orchard && r<.48 && i%6===0 || sea && y<seaLevel+.016 && i%5===0) {
      plant(stand,x,y,z,.0035,a,r);
      return;
    }
    const h=(orchard?.8:montane?.72:pitons?.68:1)*(.008+.017*random()**2)*(.99+.18*grove);
    const wide=i%5===1, tall=!wide && i%4===0;
    const w=h*(wide?.82:tall?.41:.64);
    const shade=leaf[(random()*4)|0];
    if(pitons) {
      // Root buttresses reach into the hillside, with shorter trees
      // grouped on the windward shoulders above the bay.
      put('rainCrown',shade,x,y+h*.17,z,w*1.67,h*.73,w*1.32,a);
      if(r<.43 && quality)put('leafSprays',shade,x,y+h*.22,z,w*2,h*.89,w*1.69,a);
      return;
    }
    put('trunk',0x493826,x,y+h*.22,z,.001,h*.74,.001);
    put(wide?'umbrella':tall?'deciduous':'rainCrown',shade,x,y+h*.62,z,w,h*(wide?.55:tall?.72:.57),w*.9,a);
    if(r<.56 && quality>0) {
      put('leafSprays',shade,x,y+h*.63,z,w*1.34,h*(wide?.69:.72),w*1.21,a);
      if(i%2)put('bracken',leaf[(i+1)%4],x+.36*w,y-.001,z+.21*w,.006,.008,.006,a);
    }
  };
}

// Sheared cloud veils lie between the ridgelines. The depth test lets
// the closer slopes and bamboo break up the mist as the camera moves.
export function cloudForest(group,time,windows) {
  const material = new ShaderMaterial({
    uniforms:{time,night:windows},transparent:true,depthWrite:false,side:DoubleSide,
    vertexShader:`
      varying float facing;
      varying vec2 st;
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        st=uv;
        facing=abs(dot(normalize(modelMatrix[2].xyz),normalize(cameraPosition-world)));
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`
      uniform float time,night;
      varying float facing;
      varying vec2 st;
      varying vec3 world;
      void main(){
        float x=world.x*28.+world.z*47.-.19*time;
        float u=st.y-.49+.088*sin(x)+.071*cos(2.1*x)+.026*cos(5.3*x);
        float w=.22+.09*sin(x*1.37+.2*time);
        float v=exp(-u*u/(w*w))*smoothstep(.0,.18,min(st.x,1.-st.x));
        v*=smoothstep(.0,.13,min(st.y,1.-st.y))*smoothstep(.06,.19,distance(cameraPosition,world));
        gl_FragColor=vec4(mix(vec3(.77,.86,.88),vec3(.066,.11,.18),night),.41*v*smoothstep(.16,.54,facing));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sheet = new PlaneGeometry(1,1);
  for (const [x,y,z,w,h,a] of [[0,.078,-.136,.62,.112,.19],[-.21,.136,-.295,.63,.155,-.33],
    [.207,.058,-.024,.31,.079,.86],[-.193,.052,-.008,.28,.067,-.71],[.078,.176,-.61,1.55,.16,.15]]) {
    const veil=new Mesh(sheet,material);
    veil.name='Orographic mist';
    veil.position.set(x,y,z);
    veil.scale.set(w,h,1);
    veil.rotation.y=a;
    group.add(veil);
  }
}

export function basaltCoast(terrain,colors,basalt,tint,seaLevel){
  const {position,normal}=terrain.attributes;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i), z=position.getZ(i), y=position.getY(i)-seaLevel;
    if(x<.025 || y<-.002)continue;
    const stone=1-smoothstep(normal.getY(i),.27,.87);
    const blend=stone*smoothstep(x,.025,.061);
    const stratum=1+.22*sin(490*y+37*z+19*x)+.27*cos(204*z-38*x);
    tint.fromArray(colors,i*3).lerp(basalt,blend).multiplyScalar(1+blend*(stratum-1)).toArray(colors,i*3);
  }
}

// Continue the wave-cut bench beyond the model. Trace the actual water
// contour rather than assuming the coastline runs parallel to the axis.
export function basaltBench(put,height,datum,density) {
  for(const side of [-1,1])for(let i=0;i<145*density;i++){
    const z=side*(.097+.0045*i/density);
    let a=.014,b=.211;
    for(let j=0;j<9;j++) {
      const x=(a+b)/2;
      if(height(x,z)>datum+.007)a=x;
      else b=x;
    }
    const span=.009+.005*sin(81*z)+.005*cos(226*z);
    const upper=height(a-.012,z);
    if(upper<datum+.008)continue;
    const h=(upper-datum)*(.72+.17*sin(479*z));
    put('rock',i%3?0x393943:0x50494d,a-.006,datum+h*.35,z,.012,h*.74,.009,i);
    put('rock',i%4?0x38333b:0x574a46,a+.004,datum+.001,z,span,.006+.003*sin(857*z),.009,i);
    put('rock',0xcceaf0,a+span+.004,datum-.00042,z,.003,.0015,.005,i);
  }
}

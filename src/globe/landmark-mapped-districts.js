import * as THREE from 'three';
import data from '../data/districts.json' with { type: 'json' };

// Street and footprint extracts are in metres relative to the centre of
// each district. The illustrated foreground has its own, larger scale.
// Leave its quays, approach roads and market squares clear on all sides.
const plans = {
  prizren_bridge: ['Balkan',.53], skopje_bridge:['Macedonian',.54], chisinau_park:['Moldovan',.20],
  nicosia_walls:['Cypriot',.205], bangui_quay:['Equatorial',.38], bissau:['Guinean',.20],
  brandenburg_gate:['Berlin',.22], petronas_towers:['KL',.2], burj_khalifa:['Dubai',.215],
  bayterek:['Astana',.205], tirana:['Macedonian',.35], madrid:['Castilian',.345],
  plovdiv_theatre:['Balkan',.34], sarajevo:['Balkan',.35], narikala:['Georgian',.34],
  tunis:['Tunisian',.182], riga_centre:['Baltic',.20], zadar_forum:['Dalmatian',.38]
};

// Wall finishes, roof finishes, typical number of storeys when OSM has
// no height, and rise of the hipped roof. Flat roofs get parapets instead.
const styles = {
  Balkan: [[0xf4ecd9,0xdab797,0xe6daca],[0x824031,0x975841,0x635143],2,.008],
  Macedonian:[[0xffedd3,0xd79366,0xdfbc89],[0x846d53,0xad5033,0xa2784a],4,.005],
  Moldovan:[[0xe4d2ae,0xead6c7,0xfaf3e3],[0x627a86,0x557767,0x7f6257],4,.007],
  Cypriot:[[0xf1d483,0xdfbd83,0xf2e9d1],[0xc4b799,0xddd0b7,0xa45132],2,0],
  Equatorial:[[0xe5bc82,0xcf895f,0xe3dcca],[0x779a90,0x6b807d,0x90523d],1,.005],
  Guinean:[[0xeeaf59,0xe1a69a,0x95cbc6],[0x507980,0xc76b4c,0x7c827f],2,.008],
  Berlin:[[0xe4ded3,0xbeb7ad,0xeac29c],[0x515659,0x778994,0x8d7053],5,.003],
  KL:[[0x6599a8,0xc7cbca,0x638396],[0x459488,0x9ba9a9,0x636b74],6,0],
  Dubai:[[0xb4ad90,0x7eafb6,0x537285],[0x708995,0xbeb5a1,0xdbcead],8,0],
  Astana:[[0xb6c5d3,0xe5d6a8,0x759caf],[0x7184a1,0x476681,0x87b1c3],6,0],
  Castilian:[[0xcf8b68,0xdcac82,0xd7c7aa],[0xa86044,0x924538,0x68483c],5,.006],
  Georgian:[[0xd99f7d,0xe6cab0,0xd7b07d],[0x437272,0x925345,0x7a7060],3,.007],
  Tunisian:[[0xf4f4ee,0xfffcf4,0xf4f1e8],[0xdfdfda,0x8fb6d0,0xdde6e3],2,0],
  Baltic:[[0xb87643,0xdab795,0xf2ddb8],[0x486459,0x615855,0x874833],4,.012],
  Dalmatian:[[0xdfbd8f,0xe2d6b3,0xf8e0bd],[0x8b462e,0xab603a,0xb86540],3,.007]
};

export function districtKey(id, name) {
  if (plans[id]) return id;
  if (/bissau velho/i.test(name)) return 'bissau';
  if (/skanderbeg square/i.test(name)) return 'tirana';
  if (/prado museum/i.test(name)) return 'madrid';
  if (/baščaršija/i.test(name)) return 'sarajevo';
  if (/sidi bou said/i.test(name)) return 'tunis';
  return null;
}

const {abs,hypot,sin,cos,min,max,round}=Math;
const unit=.00155;
function fabricMaterial(windows,glass,shutters) {
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:glass?.42:.85,flatShading:true,side:THREE.DoubleSide});
  m.customProgramCacheKey=()=> 'district-'+glass+'-'+shutters;
  m.onBeforeCompile=shader=>{
    shader.uniforms.occupied=windows;
    shader.vertexShader='varying vec2 panes;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n panes=uv;');
    shader.fragmentShader='varying vec2 panes; uniform float occupied;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 uvWall=abs(fract(panes)-.5);
      vec2 pixel=max(vec2(.003),fwidth(panes));
      float resolved=step(.0,panes.y)*(1.-smoothstep(.6,1.42,max(pixel.x,pixel.y)));
      vec2 edge=min(.56*pixel,vec2(.2));
      vec2 wide=${glass?'vec2(.448,.39)':'vec2(.205,.257)'};
      vec2 pane=1.-smoothstep(wide-edge,wide+edge,uvWall);
      float mask=pane.x*pane.y*resolved;
      float rand=fract(sin(dot(floor(panes),vec2(28.14,4.31)))*4138.);
      float sill=1.-smoothstep(.32,.38,uvWall.y);
      vec3 wall=diffuseColor.rgb*(1.-resolved*.22*(1.-smoothstep(.0,2.,panes.y)));
      ${shutters?'wall=mix(wall,vec3(.02,.16,.48),resolved*sill*(1.-smoothstep(.23,.32,uvWall.x)));':''}
      vec3 mirror=mix(vec3(.024,.052,.079),vec3(.25,.44,.57),smoothstep(.0,18.,panes.y));
      diffuseColor.rgb=mix(wall, mirror*(.75+.38*rand),mask);
      totalEmissiveRadiance+=occupied*mask*step(.65,rand)*(.22+.49*rand)*mix(vec3(1.,.39,.12),vec3(.89,.88,.64),rand);
    `);
  };
  return m;
}

export function mappedDistrict(key,{height,sea,seaLevel,quality,put,group,windows}) {
  const [style,inner]=plans[key];
  const [walls,roofs,storeys,roofRise]=styles[style];
  const glass=['KL','Astana','Dubai'].includes(style);
  const {blocks,paths}=data.cities[key];
  const xyz=[], colors=[], uv=[], indices=[];
  const tint=new THREE.Color();
  function vertex(x,y,z,u=0,v=-1) {
    xyz.push(x,y,z); colors.push(tint.r,tint.g,tint.b); uv.push(u,v);
  }
  const outer=quality===0?.83:1.13;
  const open=(x,z)=> {
    const r=hypot(x,z);
    if(r<inner || r>outer || (sea && height(x,z)<seaLevel+.002)) return false;
    if (key==='brandenburg_gate' && abs(x)<.06) return false;
    return true;
  };
  // Draw only complete buildings. Anchor the lowest vertex to the slope,
  // and keep all roof vertices level. Each exposed elevation gets its own
  // whole number of window bays using the district's floor spacing.
  for(const row of blocks) {
    const n=(row.length-1)/2;
    let x=0,z=0,low=Infinity,high=-Infinity;
    const polygon=[];
    for(let j=1;j<row.length;j+=2) {
      const a=row[j]*unit,b=row[j+1]*unit;
      if(!open(a,b)) break;
      const h=height(a,b);
      low=min(low,h); high=max(high,h); x+=a;z+=b;
      polygon.push(new THREE.Vector2(a,b));
    }
    if (polygon.length!==n || high-low>.041)continue;
    x/=n;z/=n;
    const seed=abs(sin(x*112+z*756));
    const r=hypot(x,z);
    const azimuth=Math.atan2(x,z);
    const hint=row[0]>5 ? row[0]*unit : (.45+seed*.98)*storeys*.007;
    const skyline=glass ? min(.265,.02+hint*.72) : min(.092,hint);
    const cap=glass && abs(azimuth)<.81 ? .036+.04*r : .3;
    const bottom=low-.003,top=high+max(.009,min(cap,skyline));
    const floors=max(1,round((top-bottom)/.0067));
    const k=round(seed*2);
    tint.setHex(walls[k]).multiplyScalar(.82+.26*seed);
    const phase=Math.floor(x*900+z*524);
    for(let j=0;j<n;j++) {
      const a=polygon[j], b=polygon[(j+1)%n], span=a.distanceTo(b);
      if(span<.0002)continue;
      const bays=max(1,round(span/.006)),i=xyz.length/3;
      vertex(a.x,bottom,a.y,phase,0);vertex(a.x,top,a.y,phase,floors);
      vertex(b.x,top,b.y,phase+bays,floors);vertex(b.x,bottom,b.y,phase+bays,0);
      indices.push(i,i+1,i+2,i,i+2,i+3);
    }
    tint.setHex(roofs[round(2*abs(cos(104*x+55*z)))]);
    const base=xyz.length/3;
    if(roofRise && n===4 && abs(THREE.ShapeUtils.area(polygon))<.0023) {
      for(const a of polygon)vertex(a.x,top,a.y);
      vertex(x,top+roofRise,z);
      for(let j=0;j<4;j++)indices.push(base+j,base+4,base+(j+1)%4);
    } else {
      const faces=THREE.ShapeUtils.triangulateShape(polygon,[]);
      for(const a of polygon)vertex(a.x,top,a.y);
      for(const [a,b,c] of faces)indices.push(base+a,base+c,base+b);
    }
    if(glass && top-high>.077 && n<12 && r<.79) {
      const w=min(.026,Math.sqrt(abs(THREE.ShapeUtils.area(polygon)))*.42);
      if(w>.005)put('terrace',0x627580,x,top+.002,z,w,.005,w);
    }
  }
  // Stagger street trees and lamps along actual pavement edges. The
  // sparser tier uses the same planting pattern at half density.
  const planted = new Set();
  function avenue(x,z,seed,park=false) {
    const cell=round(x*54)*300+round(z*54);
    if(planted.has(cell) || (sea && height(x,z)<seaLevel+.001))return;
    planted.add(cell);
    const v=abs(sin(seed*383.21));
    const h=height(x,z);
    if(!park && v<.28) {
      put('terrace',0x373837,x,h+.007,z,.00095,.014,.00095);
      put('streetlight',0xffdb9d,x,h+.015,z,.0022,.003,.0022);
    } else {
      const shade=style==='Tunisian' || style==='Cypriot' || style==='Dubai';
      const radius=(park?.009:.004)+v*(park?.009:.004);
      const y=radius*(shade?1.3:1.6);
      put('trunk',0x66472d,x,h+y*.5,z,.0017,y,.0017);
      put('crown',shade ? 0x74854b : v<.6 ? 0x406831 : v<.86 ? 0x739744 : 0x2b562d,
        x,h+y,z,radius,radius*(shade?.66:1.05),radius);
    }
  }
  if (style==='Berlin' || style==='KL' || style==='Moldovan') {
    const berlin=style==='Berlin';
    for(let i=0;i<(quality===0?140:385);i++) {
      const x=sin(i*51.24)*(berlin?.58:.245), z=cos(i*24.78)*(berlin?.365:.242)-(berlin?.51:0);
      if (berlin ? abs(x)<.054 : hypot(x,z)<.163 || hypot(x,z)>.22 || abs(x)<.047 || abs(z)<.035) continue;
      avenue(x,z,i+4,true);
    }
    if(berlin) for(const side of [-1,1]) for(let i=0;i<29;i++) {
      avenue(side*.044,-.122-i*.026,i+2,true);
    }
  }
  if(style==='Guinean' || style==='Tunisian') {
    for(let i=0;i<66;i++) {
      const angle = i*.38, r=.158+.033*abs(sin(72*i));
      const x=r*sin(angle), z=r*cos(angle);
      if(abs(x)<.043 || (z>.04 && x>.02) || abs(z)<.028)continue;
      avenue(x,z,i*53,true);
    }
  }
  if (style==='Dubai') {
    // Palm walk and alternating illuminated bollards around the lake.
    for(let i=0;i<68;i++) {
      const a=i*.0924,x=.034+.254*cos(a),z=.118+.133*sin(a);
      const h=height(x,z);
      if (h<seaLevel+.001 || hypot(x,z)<.153) continue;
      if (i%3) {
        put('terrace',0x76634b,x,h+.004,z,.0022,.008,.0022);
        put('streetlight',0xffc079,x,h+.008,z,.0024,.002,.0024);
      } else {
        put('trunk',0x987355,x,h+.013,z,.0026,.026,.0026);
        for(let j=0;j<7;j++) {
          const u=j*.897+i;
          put('crown',j%2?0x408248:0x6a9345,x+.007*cos(u),h+.025,z-.007*sin(u),.010,.002,.003,u,-.29);
        }
      }
    }
  }
  if (style==='Astana') {
    // Paired bosquets on the central pedestrian boulevard.
    for (let i=0;i<14;i++) for(const s of [-1,1]) {
      const x=s*.087,z=.12+i*.024,h=height(x,z);
      put('terrace',0x689457,x,h+.0004,z,.044,.002,.024);
      avenue(x,z,i+1,true);
      if(!(i%3)) avenue(x-s*.024,z,0);
    }
  }
  // Lay short road ribbons over the same height function used by roofs.
  const streetStart=indices.length;
  for(const row of paths) {
    const halfWidth=.00076*row[0];
    tint.setHex(row[0]<6 ? 0xa59079 : 0x6d6c69);
    for(let i=3;i<row.length;i+=2) {
      const x=row[i-2]*unit,z=row[i-1]*unit,dx=row[i]*unit-x,dz=row[i+1]*unit-z;
      const len=hypot(dx,dz);
      if(len<.001 || len>2)continue;
      const a=-dz*halfWidth/len,b=dx*halfWidth/len,count=Math.ceil(len/.014);
      let previous=-1;
      for(let j=0;j<=count;j++) {
        const u=x+dx*j/count,v=z+dz*j/count;
        if(!open(u,v)){previous=-1;continue}
        const k=xyz.length/3;
        for(const side of [-1,1]) {
          const xx=u+side*a,zz=v+side*b;
          vertex(xx,height(xx,zz)+.00045,zz);
        }
        if(previous>=0)indices.push(previous,k,previous+1,previous+1,k,k+1);
        if (j && j%(quality===0?6:3)===0 && hypot(u,v)<.76 && row[0]>=5) {
          const offset=(j%2?1:-1)*(1+.004/halfWidth);
          avenue(u+a*offset,v+b*offset,u*13+v*51);
        }
        previous=k;
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();
  const district=new THREE.Mesh(g,fabricMaterial(windows,glass,key==='tunis'));
  district.name='mappedDistrict';
  district.userData.facadeTriangles=streetStart/3;
  district.userData.roadTriangles=(indices.length-streetStart)/3;
  district.receiveShadow=true;
  district.castShadow=quality>0;
  group.add(district);
}

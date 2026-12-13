import { douro, douroHalfWidth, yamuna } from './river-courses.js';
import { northernLot } from './landmark-northern-streets.js';
import { reservedQuarter } from './landmark-market-streets.js';
import { townPlans, townStyles, townRoof } from './landmark-town-roofs.js';
import { batuClearing } from './landmark-alpine-towns.js';
import { streetLots } from './landmark-infill.js';
import { frontage, shibuyaCrossing, taipeiQuarter, gulfCorniche } from './landmark-frontages.js';
import { towerProfile } from './landmark-tower-profiles.js';
import * as THREE from 'three';
import data from '../data/districts.json' with { type: 'json' };

// Street and footprint extracts are in metres relative to the centre of
// each district. The illustrated foreground has its own, larger scale.
// Leave its quays, approach roads and market squares clear on all sides.
const plans = {
  ...townPlans,
  taj_mahal:['Taj Ganj',.16],
  shibuya:['Tokyo',.198],taipei_101:['Taipei',.215],kuwait_towers:['Gulf',.215],
  pristina:['Pristina',.214],lviv_rynok:['Ruthenian',.183],
  prizren_bridge: ['Balkan',.53], skopje_bridge:['Macedonian',.54], chisinau_park:['Moldovan',.20],
  nicosia_walls:['Cypriot',.31], bangui_quay:['Equatorial',.38], bissau:['Guinean',.20],
  brandenburg_gate:['Berlin',.22], petronas_towers:['KL',.2], burj_khalifa:['Dubai',.215],
  bayterek:['Astana',.205], tirana:['Macedonian',.35], madrid:['Castilian',.345],
  plovdiv_theatre:['Balkan',.34], sarajevo:['Balkan',.35], narikala:['Georgian',.34],
  tunis:['Tunisian',.182], riga_centre:['Baltic',.20], zadar_forum:['Dalmatian',.37]
};

// Wall finishes, roof finishes, typical number of storeys when OSM has
// no height, and rise of the hipped roof. Flat roofs get parapets instead.
const styles = {
  ...townStyles,
  'Taj Ganj':[[0xe9b16b,0xc28d62,0xe3c49b],[0xe8b889,0x9e5134,0xd3915c],2,0],
  Tokyo:[[0x547289,0x95a8aa,0x474969],[0x405c6e,0x9da1a8,0x606068],10,0],
  Taipei:[[0x408586,0x839786,0xc58970],[0x606a7d,0xc8b589,0x71898a],8,0],
  Gulf:[[0xd8b878,0x7aabad,0x818caa],[0xe5d4bc,0xc1905f,0x9e9874],12,0],
  Pristina:[[0xb9784c,0xc9b79f,0xadaca8],[0x675853,0x957d72,0xad5237],5,.002],
  Ruthenian:[[0xd9b379,0xc98f80,0xdad8b2],[0x784232,0x536958,0x383f4d],4,.008],
  Balkan: [[0xf4ecd9,0xdab797,0xe6daca],[0x824031,0x975841,0x635143],2,.008],
  Macedonian:[[0xffedd3,0xd79366,0xdfbc89],[0x846d53,0xad5033,0xa2784a],4,.005],
  Moldovan:[[0xe4d2ae,0xead6c7,0xfaf3e3],[0x627a86,0x557767,0x7f6257],4,.007],
  Cypriot:[[0xf1d483,0xdfbd83,0xf2e9d1],[0xc4b799,0xddd0b7,0xa45132],2,0],
  Equatorial:[[0xe5bc82,0xcf895f,0xe3dcca],[0x779a90,0x6b807d,0x90523d],1,.005],
  Guinean:[[0xe2b965,0xcb7351,0x8dbbb3],[0x527b7f,0x9a8471,0x748681],1,.003],
  Berlin:[[0xe4ded3,0xbeb7ad,0xeac29c],[0x515659,0x778994,0x8d7053],5,.003],
  KL:[[0x6599a8,0xc7cbca,0x638396],[0x459488,0x9ba9a9,0x636b74],6,0],
  Dubai:[[0xb4ad90,0x7eafb6,0x537285],[0x708995,0xbeb5a1,0xdbcead],8,0],
  Astana:[[0xb6c5d3,0xe5d6a8,0x759caf],[0x7184a1,0x476681,0x87b1c3],6,0],
  Castilian:[[0xcf8b68,0xdcac82,0xd7c7aa],[0xa86044,0x924538,0x68483c],5,.006],
  Georgian:[[0xd99f7d,0xe6cab0,0xd7b07d],[0x437272,0x925345,0x7a7060],3,.007],
  Tunisian:[[0xf4f4ee,0xfffcf4,0xf4f1e8],[0xfff9f0,0xf5ebd8,0xfefae9],2,0],
  Baltic:[[0xb87643,0xdab795,0xf2ddb8],[0x486459,0x615855,0x874833],4,.012],
  Dalmatian:[[0xdfbd8f,0xe2d6b3,0xf8e0bd],[0x8b462e,0xab603a,0xb86540],3,.007]
};

export function districtKey(id, name) {
  if (/Tokyo Imperial Palace/i.test(name)) return 'shibuya';
  if (/Pristina National Library/i.test(name)) return 'pristina';
  if (/historic canals & belfry of bruges/i.test(name)) return 'bruges';
  if (/antwerp cathedral/i.test(name)) return 'antwerp';
  if (/minsk upper town/i.test(name)) return 'minsk';
  if (/trinity college.*dublin/i.test(name)) return 'dublin';
  if (/vilnius baroque/i.test(name)) return 'vilnius';
  if (/state hermitage/i.test(name)) return 'petersburg';
  if (/monte-carlo/i.test(name)) return 'monte_carlo';
  if (/sainte-anne.*brazzaville/i.test(name)) return 'brazzaville';
  if (/thimphu tashichho/i.test(name)) return 'thimphu';
  if (/piazza della libertà/i.test(name)) return 'san_marino';
  if (plans[id]) return id;
  if (/bissau velho/i.test(name)) return 'bissau';
  if (/skanderbeg square/i.test(name)) return 'tirana';
  if (/prado museum/i.test(name)) return 'madrid';
  if (/baščaršija/i.test(name)) return 'sarajevo';
  if (/sidi bou said/i.test(name)) return 'tunis';
  return null;
}

const {abs,hypot,sin,cos,min,max,round}=Math;

const museumIsland=(x,z)=>x<-.12 && x>-.86 && z>-.69 && z<-.135;
function fabricMaterial(windows,glass,shutters,porto) {
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:glass?.42:.85,flatShading:true,side:THREE.DoubleSide});
  m.customProgramCacheKey=()=> 'district-'+glass+'-'+shutters+'-'+porto;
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
      float suite=floor(panes.x*.18);
      float floorId=floor(panes.y);
      float rand=fract(sin(dot(vec2(suite,floorId),vec2(8.14,4.31)))*4138.);
      // Keep contiguous floors at rest as the camera moves. Suites switch
      // together, with dark spandrels around the smaller pools of light.
      float tenancy=fract(sin(floorId*37.8+floor(suite*.055)*.71)*1257.);
      float interior=smoothstep(.59,.72,tenancy)*smoothstep(.25,.43,rand);
      float reveal=(1.-smoothstep(.16-edge.y,.29+edge.y,uvWall.y))*
        (1.-smoothstep(.32-edge.x,.44+edge.x,uvWall.x));
      float strip=smoothstep(.26,.43,uvWall.y)*(1.-smoothstep(.39,.50,uvWall.y));
      float sill=1.-smoothstep(.32,.38,uvWall.y);
      vec3 wall=diffuseColor.rgb*(1.-resolved*.22*(1.-smoothstep(.0,2.,panes.y)));
      ${shutters?'wall=mix(wall,vec3(.02,.16,.48),resolved*sill*(1.-smoothstep(.23,.32,uvWall.x)));':''}
      ${glass ? '' : `
      // Recess the glass inside the masonry. The sill lights from above
      // while an inset shadow along the lintel reads at street level.
      float revealX=1.-smoothstep(.253-edge.x,.253+edge.x,uvWall.x);
      float revealY=1.-smoothstep(.303-edge.y,.303+edge.y,uvWall.y);
      float top=fract(panes.y);
      float depth=resolved*(1.-smoothstep(.08,.36,max(pixel.x,pixel.y)));
      float casing=revealX*revealY*depth;
      wall=mix(wall,vec3(.75,.63,.48),casing*.52);
      float ledge=(1.-smoothstep(.02,.052+edge.y,abs(top-.179)))*revealX;
      wall+=vec3(.37,.32,.25)*ledge*depth;
      wall*=1.-.21*depth*smoothstep(.87,.98,top);
      float shop=1.-step(1.,floorId);
      float lintel=1.-smoothstep(.04,.1+edge.y,abs(top-.85));
      wall*=1.-.37*shop*lintel*resolved;
      float astragal=1.-smoothstep(.015,.036+edge.x,uvWall.x);
      mask*=1.-depth*max(.58*astragal,.85*smoothstep(.58,.83,top));
      `}
      vec3 mirror=mix(vec3(.024,.052,.079),vec3(.25,.44,.57),smoothstep(.0,18.,panes.y));
      ${glass?`
      mirror=mix(mirror,wall,.39);
      vec3 wallNormal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
      float glint=.5+.5*cos(dot(wallNormal.xz,vec2(3.2,2.9))+.9);
      mirror*=.82+.57*glint;
      mirror*=1.-.49*occupied;
      float fin=smoothstep(.425-edge.x,.492+edge.x,uvWall.x);
      wall*=1.-.48*occupied;
      wall+=vec3(.08,.11,.14)*fin*resolved;
      float rim=smoothstep(.34,.5,uvWall.y);
      mirror*=1.-.32*rim;
      wall*=1.+resolved*.31*strip;
      `:''}
      diffuseColor.rgb=mix(wall, mirror*(.88+.16*rand),mask);
      // The same mesh carries the road strips. Negative coordinates mark
      // pavements and centre lines and keep them out of the glass shader.
      float road=1.-step(-1.5,panes.y);
      float verge=abs(panes.y+3.);
      float aa=min(.25,fwidth(panes.y));
      float kerb=smoothstep(.76-aa,.79+aa,verge);
      float line=(1.-smoothstep(.02,.05+aa,verge))*(1.-smoothstep(.29,.36,fract(panes.x)));
      vec3 edging=mix(vec3(.36,.31,.26),vec3(.65,.54,.40),1.-smoothstep(.018,.055+aa,abs(verge-.78)));
      diffuseColor.rgb=mix(diffuseColor.rgb,edging,road*kerb*.74);
      diffuseColor.rgb+=vec3(.42,.36,.22)*line*road*(1.-smoothstep(.04,.21,aa));
      float lowShop=(1.-step(1.,floorId))*smoothstep(.42,.57,rand);
      float lights=max(interior,lowShop*.7);
      vec3 lamp=mix(vec3(1.,.40,.11),vec3(1.,.79,.48),tenancy);
      totalEmissiveRadiance+=occupied*lamp*lights*resolved*
        (.69*reveal*mask+.032*(1.-uvWall.y));
      ${porto?`
      // At altitude, light caught by façades, tiled roofs and the stone
      // verges keeps the street pattern legible between individual lamps.
      float roof=1.-step(.1,abs(panes.y+1.));
      float lantern=.55+.45*cos(panes.x*4.);
      totalEmissiveRadiance+=occupied*(
        roof*diffuseColor.rgb*vec3(.113,.091,.075)
        +smoothstep(.84,1.87,cameraPosition.y)*vec3(.169,.078,.015)*(roof*(.25+.43*lantern)+road)
        +road*vec3(.22,.133,.051)*(.54+kerb*lantern)
        +lamp*(.077*lights+.043)*step(0.,panes.y));
      `:''}
    `);
  };
  return m;
}

export function campusOrPalace(key,x,z) {
  return key==='pristina' && x>-.356 && x<.218 && z>-.367 && z<.083 ||
    key==='bissau' && x>-.372 && x<.192 && z>-.381 && z<.118;
}

export function mappedDistrict(key,{districtLot,height,sea,seaLevel,quality,put,group,windows}) {
  const [style,inner]=plans[key];
  // Keep the lower houses beyond the Nicosia ramparts in the same
  // scale as the lanes inside. Roads and footprints share this scale.
  const unit=key==='nicosia_walls'?.00103:.00155;
  const [walls,roofs,storeys,roofRise]=styles[style];
  const glass=['KL','Astana','Dubai','Tokyo','Taipei','Gulf'].includes(style);
  // The bridge spans the river from north to south along the model X
  // axis. Rotate streets and footprints together, preserving winding.
  const porto=key==='porto_bridge', agra=key==='taj_mahal';
  function orient(row) {
    const out=[row[0]];
    for(let i=1;i<row.length;i+=2)out.push(row[i+1],-row[i]);
    return out;
  }
  const source=data.cities[key];
  const blocks=porto?source.blocks.map(orient):source.blocks;
  const paths=porto?source.paths.map(orient):source.paths;
  const offset=agra ? .54 : 0;
  const xyz=[], colors=[], uv=[], indices=[];
  const tint=new THREE.Color();
  function vertex(x,y,z,u=0,v=-1) {
    xyz.push(x,y,z); colors.push(tint.r,tint.g,tint.b); uv.push(u,v);
  }
  if (style==='Gulf') gulfCorniche(put,height);
  if (style==='Taipei') taipeiQuarter(put,height);
  if (style==='Tokyo') shibuyaCrossing(put,height);
  const outer=quality===0?.83:agra?1.43:porto?1.35:1.13;
  const open=(x,z)=> {
    const r=hypot(x,z);
    if(r<inner || r>outer || reservedQuarter(key,x,z) || (sea && height(x,z)<seaLevel+.002)) return false;
    if (porto) {
      const bank=abs(x-douro(z))-douroHalfWidth(z);
      if(bank<(abs(z)<.54?.105:.042) || abs(z)<.025 && abs(x)<.59) return false;
      if(x>douro(z) && bank<.245 && z>.48 && z<.891) return false;
      if(x>.156 && x<.43 && abs(z+.217)<.13) return false;
    }
    if (agra) {
      // Keep the paired gardens, western orchards, procession route and stalls.
      if(z<yamuna(x)+.132 || x<-.16 && x>-.7 && z<-.105) return false;
      if(abs(x)<.70 && z<.79 && z> (x<0?-.105:-.255) || abs(x)<.085 && z<.884) return false;
      if(abs(abs(x)-.6)<.103 && abs(z-(x<0?.237:.386))<.09) return false;
      if(abs(x)<.795 && abs(z-(x<0?.36:.254))<.023) return false;
    }
    if ((key==='prizren_bridge'||key==='skopje_bridge') && z>0 && abs(x)<.105) return false;
    if (key==='petersburg' && (abs(x)<.45 && z<.35 && z>-.59 || abs(x)<.77 && z<-.35 && z>-.92)) return false;
    if (key==='belgrade_fort' && (x<-.18 || z<-.25)) return false;
    if (key==='belgrade_fort' && z>0 && abs(x+.43*z)<.10) return false;
    if (key==='petronas_towers' && batuClearing(x,z)) return false;
    if(key==='riga_centre' && (x<-.224 || z>-.183&&abs(x)<.186&&z<.12))return false;
    if(key==='brandenburg_gate' && (abs(x)<.217 && z<.227 || x<-.214 && z>-.12))return false;
    if(campusOrPalace(key,x,z) || northernLot(key,x,z))return false;
    if(key==='bissau' && abs(x)<.206 && z<.18 && z>-.196)return false;
    if(key==='tartu_university' && abs(x)<.023 && z>-.342 && z<-.12)return false;
    if (key==='amsterdam_canals' && Math.abs(z-.066)<.069) return false;
    if (key==='bruges' && Math.abs(z-.077)<.052 && abs(x)<.27)return false;
    if (key==='taipei_101' && abs(x)<.25 && abs(z)<.166) return false;
    if (key==='shibuya' && abs(x)<.132 && z<-.18 && z>-.504) return false;
    if (key==='brandenburg_gate' && (abs(x)<.06 || museumIsland(x,z))) return false;
    return true;
  };
  // Draw only complete buildings. Anchor the lowest vertex to the slope,
  // and keep all roof vertices level. Each exposed elevation gets its own
  // whole number of window bays using the district's floor spacing.
  for(const row of streetLots(style,blocks,paths)) {
    const n=(row.length-1)/2;
    let x=0,z=0,low=Infinity,high=-Infinity;
    const polygon=[];
    for(let j=1;j<row.length;j+=2) {
      const a=row[j]*unit,b=row[j+1]*unit+offset;
      if(!open(a,b)) break;
      const h=height(a,b);
      low=min(low,h); high=max(high,h); x+=a;z+=b;
      polygon.push(new THREE.Vector2(a,b));
    }
    if (polygon.length!==n || high-low>.041)continue;
    if(key==='thimphu' && high>.074 || key==='hallgrimskirkja' && high>.09)continue;
    x/=n;z/=n;
    const seed=abs(sin(x*112+z*756));
    const r=hypot(x,z);
    const azimuth=Math.atan2(x,z);
    if(porto && r>.92 && r+.085*seed>1.135+.072*sin(azimuth*9)+.035*sin(azimuth*19))continue;
    if(style==='Cypriot'){
      // Leave courtyards and citrus gardens beyond the moat and break
      // up the scale of block footprints next to the old neighbourhoods.
      if(seed<.34)continue;
      for(const v of polygon){
        v.x=x+(v.x-x)*.51;
        v.y=z+(v.y-z)*.51;
      }
    }
    const mixed=style==='Tokyo'||style==='Taipei'||style==='Gulf';
    const hint=row[0]>5 ? row[0]*unit : (mixed?.29+seed**5*1.89:.45+seed*.98)*storeys*.007;
    const skyline=glass ? min(.265,.02+hint*.72) : min(.092,hint);
    const cap=agra?.041:porto?(x>0?.038:.056):key==='nicosia_walls'?.003+.005*seed:key==='minsk' && z>.082 && r<.33?.021:style==='rauma_town'?.024:style==='thimphu'?.042:glass && style!=='Gulf' && abs(azimuth)<.81 ? .026+.034*r : style==='Tokyo' ? .128 : .3;
    // Mostly 3–6 storeys around the campus. Reserve the tallest accents
    // for a few detached sites so the cathedral remains the skyline anchor.
    const limit=style==='Pristina' ? .025+.019*seed+.031*seed**24 : cap;
    const bottom=min(low,height(x,z))-.004, roof=high+max(style==='Cypriot'?.003:.009,min(limit,skyline));
    let w=0,d=0;
    for(const a of polygon){w=max(w,abs(x-a.x));d=max(d,abs(z-a.y))}
    districtLot(x,z,min(.055,w),min(.055,d),roof+roofRise);
    const tower=glass && towerProfile(style,polygon,x,z,seed,roof,high);
    const top=tower?.podium ?? roof;
    const floors=max(1,round((top-bottom)/(porto?.0095:.0067)));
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
    if(townPlans[key]){
      townRoof(key,polygon,top,high,seed,r,THREE.ShapeUtils.triangulateShape(polygon,[]),
        {vertex,xyz,tint,indices,quality,put});
    } else if(roofRise && n===4 && abs(THREE.ShapeUtils.area(polygon))<.0023) {
      for(const a of polygon)vertex(a.x,top,a.y);
      vertex(x,top+roofRise,z);
      for(let j=0;j<4;j++)indices.push(base+j,base+4,base+(j+1)%4);
    } else {
      const faces=THREE.ShapeUtils.triangulateShape(polygon,[]);
      for(const a of polygon)vertex(a.x,top,a.y);
      for(const [a,b,c] of faces)indices.push(base+a,base+c,base+b);
    }
    if (!townPlans[key] || style==='Equatorial') frontage(style,polygon,top,high,seed,{put,quality,r});
    if(agra && r<1.17 && w>.008 && d>.008) {
      const trim=seed>.7?0xefcb89:0xf7dfad;
      for(let j=0;j<n;j++) {
        const a=polygon[j],b=polygon[(j+1)%n],len=a.distanceTo(b);
        if(len>.004) put('terrace',trim,(a.x+b.x)/2,top+.001,(a.y+b.y)/2,len,.002,.0013,
          Math.atan2(a.y-b.y,b.x-a.x));
      }
      if(n===4 && seed>.88 && w>.014 && d>.014){
        // An open rooftop pavilion supported at the four corners.
        for(const a of [-1,1])for(const b of [-1,1])
          put('terrace',trim,x+.005*a,top+.005,z+.005*b,.0015,.009,.0015);
        put('terrace',0x91422c,x,top+.009,z,.016,.002,.016);
        put('bazaarDome',trim,x,top+.01,z,.006,.007,.006);
      } else if(n===4 && seed>.62) put('house',trim,x,top+.003,z,.8*w,.006,.72*d);
      else if(n===4 && seed<.28) put('terrace',0x397881,x,top+.001,z,w*.73,.002,.64*d);
      else if(n===8 && seed>.38) {
        put('trunk',0x694c30,x,high+.012,z,.0016,.028,.0016);
        put('crown',0x54854c,x,high+.028,z,.009,.011,.01);
      }
    }
    if(tower) tower.draw({vertex,indices,xyz,tint,put,phase});
    if(style==='Tunisian' && r<.70){
      // Whitewashed roof terraces and cobalt shutters along the cliff.
      for(let j=0;j<n;j++){
        const a=polygon[j],b=polygon[(j+1)%n];
        const w=hypot(b.x-a.x,b.y-a.y);
        if(w<.002)continue;
        put('terrace',0xfff9e9,(a.x+b.x)*.5,top+.0013,(a.y+b.y)*.5,
          w+.0004,.0031,.0014,Math.atan2(a.y-b.y,b.x-a.x));
      }
      if(seed>.57 && n<10) {
        put('terrace',0xfaf9ef,x,top+.003,z,.008,.006,.009);
        put('terrace',0x165298,x,top+.003,z+.0046,.003,.005,.0006);
      }
    }
  }
  // Stagger street trees and lamps along actual pavement edges. The
  // sparser tier uses the same planting pattern at half density.
  const planted = new Set();
  function avenue(x,z,seed,park=false) {
    const cell=round(x*54)*300+round(z*54);
    if(style==='Berlin' && museumIsland(x,z))return;
    if(key==='petronas_towers' && batuClearing(x,z))return;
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
  const corridors=[];
  for(const row of paths) {
    const halfWidth=.49*unit*row[0];
    tint.setHex(row[0]<6 ? 0xa59079 : 0x6d6c69);
    for(let i=3;i<row.length;i+=2) {
      const x=row[i-2]*unit,z=row[i-1]*unit+offset,dx=row[i]*unit-x,dz=row[i+1]*unit+offset-z;
      const len=hypot(dx,dz);
      if(len<.001 || len>2)continue;
      const a=-dz*halfWidth/len,b=dx*halfWidth/len,count=Math.ceil(len/.014);
      // Record open, contiguous stretches for traffic. Cut the route on
      // both sides of a shore, a steep grade or a reserved foreground.
      let run=-1;
      function finish(end){
        const span=len*(end-run)/count;
        if(run>=0 && span>.046) {
          const cx=x+dx*(end+run)/(count*2),cz=z+dz*(end+run)/(count*2);
          corridors.push({x:cx,z:cz,tx:dx/len,tz:dz/len,width:2*halfWidth,span});
        }
        run=-1;
      }
      let previous=-1;
      for(let j=0;j<=count;j++) {
        const u=x+dx*j/count,v=z+dz*j/count;
        if(!open(u,v)){finish(j-1);previous=-1;continue}
        if (hypot(u,v)<.68 && (previous<0 || abs(height(u,v)-height(u-dx/count,v-dz/count))<.00095)) {
          if(run<0)run=j;
        } else finish(j-1);
        const k=xyz.length/3;
        for(const side of [-1,1]) {
          const xx=u+side*a,zz=v+side*b;
          vertex(xx,height(xx,zz)+.00045,zz,len*j/(count*.015),-3+side);
        }
        if(previous>=0)indices.push(previous,k,previous+1,previous+1,k,k+1);
        if (j && j%(quality===0?5:2)===0 && hypot(u,v)<(agra || porto ? 1.19 : .84) && row[0]>=4) {
          const offset=(j%4<2?1:-1)*(1+.005/halfWidth);
          avenue(u+a*offset,v+b*offset,u*13+v*51,(agra || porto) && j%4===0);
        }
        previous=k;
      }
      finish(count);
    }
  }
  // Tile clipping can leave single road sections with no next section
  // and rounded footprint points on a ridge can collapse to one vertex.
  // Remove zero-area faces and unreferenced vertices from the batch.
  let used=0, roadStart=0;
  const live=new Uint8Array(xyz.length/3);
  for(let i=0;i<indices.length;i+=3) {
    if(i===streetStart)roadStart=used;
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3;
    const ux=xyz[b]-xyz[a],uy=xyz[b+1]-xyz[a+1],uz=xyz[b+2]-xyz[a+2];
    const vx=xyz[c]-xyz[a],vy=xyz[c+1]-xyz[a+1],vz=xyz[c+2]-xyz[a+2];
    if((uy*vz-uz*vy)**2+(uz*vx-ux*vz)**2+(ux*vy-uy*vx)**2<1e-21)continue;
    for(let j=0;j<3;j++){
      const k=indices[i+j];
      indices[used++]=k;
      live[k]=1;
    }
  }
  indices.length=used;
  const remap=new Uint32Array(live.length);
  used=0;
  for(let i=0;i<live.length;i++) {
    if(!live[i])continue;
    remap[i]=used;
    for(let j=0;j<3;j++){
      xyz[3*used+j]=xyz[3*i+j];
      colors[3*used+j]=colors[3*i+j];
    }
    uv[2*used]=uv[2*i];uv[2*used+1]=uv[2*i+1];
    used++;
  }
  xyz.length=colors.length=3*used;
  uv.length=2*used;
  for(let i=0;i<indices.length;i++)indices[i]=remap[indices[i]];
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();
  const district=new THREE.Mesh(g,fabricMaterial(windows,glass,key==='tunis',porto));
  district.name='mappedDistrict';
  district.userData.facadeTriangles=roadStart/3;
  district.userData.roadTriangles=(indices.length-roadStart)/3;
  district.receiveShadow=true;
  district.castShadow=quality>0;
  group.add(district);
  return corridors.sort((a,b)=>hypot(a.x,a.z)-hypot(b.x,b.z));
}

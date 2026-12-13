import { douro, douroHalfWidth } from './river-courses.js';
import { kalemegdanGround } from './landmark-balkan-streets.js';
import { oldQuayGround } from './landmark-old-quays.js';
import { shoreRelief } from './landmark-shore-streets.js';
// District heights and the foreground architecture share a water datum.
// Each section continues all the way to the edge of the landscape.
import { MathUtils } from 'three';
import { bridgeGround } from './models/city-bridges.js';
const { smoothstep,lerp }=MathUtils;
const { sin,cos,abs,min,max,hypot }=Math;
const views = {
  providence_island:[.27,10], baucau_town:[-.34,9],
  venice_campanile:[.12,10], varanasi_ghats:[-.23,4], narikala:[.29,7],
  doha_museum:[-.37,9], dili_statue:[-.32,8], segou_town:[.24,8], victoria_clock:[-.27,9],
  porto_bridge:[.075,3], ljubljana_bridge:[-.13,7], prizren_bridge:[-.18,9], skopje_bridge:[.16,12],
  bern_old_town:[-.29,16], krumlov_castle:[.29,13], warsaw_castle:[-.24,10],
  belgrade_fort:[2.69,16], stockholm_palace:[.28,12], lalbagh_fort:[-.19,13],
  nyhavn:[-.51,7], bryggen_wharf:[-.39,6], bangui_quay:[-.29,7], juba_nile:[.16,8],
  zadar_forum:[.34,15], hanoi_lake:[-.25,8], odesa_opera:[.19,18],
  valletta:[.41,7], tartu_university:[.074,11], taipei_101:[.28,2]
};

export function citySite(id,iso,variant) {
  if(variant==='bastion' && iso==='MT') id='valletta';
  if(!views[id])return null;
  const [bearing,tilt]=views[id];
  const bridge=id.endsWith('_bridge') && id!=='tower_bridge';
  const sea=id!=='taipei_101';
  const oldQuay=['narikala','venice_campanile','varanasi_ghats'].includes(id);
  const shore=['providence_island','baucau_town','doha_museum','segou_town','victoria_clock','dili_statue'].includes(id);
  function relief(x,z,waves,y,datum) {
    if(shore) return shoreRelief(id,x,z,waves,y,datum);
    if(oldQuay) return oldQuayGround(id,x,z,waves,y,datum);
    const r=hypot(x,z), rise=smoothstep(r,.157,.42);
    if(bridge) {
      const bank=bridgeGround(id,x,z);
      if (id==='porto_bridge') {
        const lateral=abs(x-douro(z));
        const slope=smoothstep(lateral-douroHalfWidth(z),.088,.58);
        const spur=.165+.055*sin(z*8+x*4)+.032*cos(16*z-x*6);
        // The wine lodges sit on short hillside terraces. Keep their
        // quay level while raising each successive row behind it.
        const inland=lateral-douroHalfWidth(z);
        const gaia=x>douro(z) ? smoothstep(z,.37,.55)*(1-smoothstep(z,.84,1.02)) : 0;
        const terraces=.037*smoothstep(inland,.062,.085)+.041*smoothstep(inland,.134,.159)
          +.04*smoothstep(inland,.207,.235);
        const valley=(bank??.095)+slope*spur+gaia*terraces*(1-smoothstep(inland,.27,.55));
        return lerp(valley,.127+.55*y+.36*spur,smoothstep(lateral,.53,1.26));
      }
      if (bank==null) return .025+.57*y;
      const ridge =
        id==='ljubljana_bridge' || id==='prizren_bridge' ? .054*smoothstep(-z,.33,.95):0;
      return lerp(bank,.024+.44*y,smoothstep(abs(x),.45,.85))+ridge*smoothstep(bank,.005,.032);
    }
    if(id==='taipei_101')return .012+.18*y*rise+.24*smoothstep(r,.82,1.9)*(.78+.35*waves);
    const bed=datum-.027;
    const plain = .012 + rise*(.009+.29*y);
    if(id==='belgrade_fort')return kalemegdanGround(x,z,plain,bed);
    if(id==='odesa_opera' && z<-.042){
      const bluff=(1-smoothstep(abs(x-.086),.024,.043))*smoothstep(-z,.043,.075)*(1-smoothstep(-z,.08,.15));
      return lerp(plain,.073,bluff);
    }
    if(id==='nyhavn'){
      // Canal head and turning basin meet the masonry quays. Do not
      // let the channel widen into open sea beyond the front row.
      const channel=min(z+.009,.121-z,.372-abs(x));
      return lerp(.027+.15*y*smoothstep(r,.42,.85),bed,smoothstep(channel,-.005,.008));
    }
    if(id==='valletta'){
      // Fortified limestone spur, with the two harbours on opposite sides.
      const ledge=min(.11-.36*z-abs(x)+.013*waves,.048-z-.28*abs(x));
      const town=lerp(.061,.035+.4*y,smoothstep(r,.173,.47));
      const opposite=abs(x+.07)-.51+.072*sin(z*14)+.03*waves;
      return lerp(bed,town,max(smoothstep(ledge,-.037,.024),smoothstep(opposite,-.021,.09)));
    }
    if(['bryggen_wharf','zadar_forum','hanoi_lake','bangui_quay','juba_nile','odesa_opera'].includes(id)){
      const lake=id==='hanoi_lake', bergen=id==='bryggen_wharf', juba=id==='juba_nile';
      const river=juba||id==='bangui_quay';
      const bank=id==='odesa_opera'?.185:juba?.035:.07;
      let edge=bank-z+rise*(.023*waves+.037*sin(7*x));
      if(lake)edge=max(edge,hypot(x*.82,z-.294)-.239);
      if(bergen)edge=max(edge,z-.38+.124*sin(x*4));
      if(river)edge=max(edge,z-(juba?.27:.39)-.052*sin(x*7));
      const mountain=bergen ? .34*smoothstep(-z,.21,1.23)*(.74+.22*waves):
        juba ? .215*smoothstep(-z,.42,.89)*max(0,1-abs(x+.21)*1.6)*(.9+.13*waves):0;
      return lerp(bed,plain+mountain,smoothstep(edge,-.013,.006));
    }
    let d;
    switch(id) {
      case 'bern_old_town':
        d=abs(hypot(x-.032,min(0,z-.018))-.253)-.048; break;
      case 'krumlov_castle':
        d=abs(z-vltava(x))-.041;break;
      case 'stockholm_palace':
        d=min(abs(z+.23+.03*sin(9*x))-.066,abs(x-.239+.037*sin(z*6))-.064);break;
      case 'tartu_university': {
        const toome=.042*(1-smoothstep(hypot(x+.314,z+.061),.081,.151));
        d=abs(z+.31-.074*cos(x*5))-.041;
        return lerp(bed,plain+toome,smoothstep(d,-.017,.019));
      }
      default:
        d=abs(z+.35+.088*sin(x*5))-.063;
    }
    return lerp(bed,plain,smoothstep(d,-.017,.019));
  }
  return {sea,bearing,tilt,bridge,shore,oldQuay,relief};
}

const vltava=x=>.281-.105*sin(5*x+.25);

// Retaining walls follow the same curve as the channel. A shallow
// three-span bridge links the castle approach with the opposite quarter.
export function vltavaBanks({put,height,seaLevel}) {
  for(let i=-40;i<=40;i++){
    const x=i*.012, slope=-.525*cos(5*x+.25), angle=-Math.atan(slope);
    const length=.0124*hypot(1,slope);
    for(const side of [-1,1]){
      const z=vltava(x)+side*.041,y=height(x,z+side*.026);
      put('terrace',0x937c61,x,y-.021,z,length,.041,.007,angle);
      put('terrace',0xdec99f,x,y,z,length,.002,.009,angle);
      if(abs(x+.052)>.02 && i%5===0){
        put('trunk',0x584c37,x,y+.007,z+side*.006,.0018,.018,.0018);
        put('crown',i%2?0x72934b:0x4b733b,x,y+.018,z+side*.006,.008,.013,.008);
      }
    }
    if(i%7===0&&abs(i)>6){
      const v=vltava(x)+.015*cos(i);
      put('hull',i%2?0xb24b26:0xffb343,x,seaLevel+.001,v,.013,.002,.003,angle);
      for(const s of [-1,1])put('terrace',0x373837,x+s*.004,seaLevel+.003,v+s*.004*slope,.003,.0008,.004,angle);
    }
  }
  const x=-.052,z=vltava(x);
  for(let j=-1;j<=1;j++){
    const v=z+j*.037;
    for(let k=-5;k<=5;k++){
      const t=k/5, top=.024-.003*abs(j),h=.004+.011*(1-Math.sqrt(1-t*t));
      put('terrace',0xb3906c,x,top-h/2,v+.0034*k,.026,h,.0036);
      put('terrace',0xcdb595,x,top,v+.0034*k,.027,.002,.0036);
      for(const s of [-1,1])put('terrace',0x64554b,x+s*.012,top+.003,v+.0034*k,.001,.005,.0035);
    }
    for(const s of [-1,1]){
      put('turret',0x937e6c,x,.006,v+s*.0185,.005,.017,.003);
      put('streetlight',0xffd287,x+s*.012,.029,v,.001,.002,.001);
    }
  }
}

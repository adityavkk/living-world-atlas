// Each profile gives the district's eave, wall finishes, roof metals or
// tiles, typical floor count and pitch. Widths follow the mapped footprints.
const towns = {
  porto_bridge:['ribeira',[0xe0a65c,0xf1dbb4,0x91aaae],[0xb04d32,0xe17f52,0x8e4231],4,.008],
  bruges: ['stair',[0x944f34,0xd39b6d,0xebe1ca],[0x80402a,0xad5834,0x4b5056],3,.011],
  antwerp: ['guild',[0xcca277,0xede4cf,0x93432d],[0x45474d,0x745349,0x9d5033],4,.009],
  amsterdam_canals:['bell',[0x7c4236,0x3e4141,0xaa5941],[0x453c3c,0x994b31,0x534942],4,.008],
  lviv_rynok:['galician',[0xe4b67b,0xb67859,0xdabda7],[0x723f2a,0x527370,0x393b49],4,.011],
  chisinau_park:['villa',[0xf0cc8c,0xeddbbc,0xc8d4bf],[0x456d78,0x508581,0x755c41],3,.008],
  bangui_quay:['veranda',[0xe5bc82,0xcf895f,0xe3dcca],[0x779a90,0x6b807d,0x90523d],1,.005],
  minsk:['boulevard',[0xeab973,0xf8e5c7,0xdeb7a2],[0x5f8b84,0x546375,0x6d645d],5,.004],
  tartu_university:['baltic',[0xefba86,0xc2cbb3,0xe99577],[0x7d4f44,0x4e757c,0x8c493b],3,.008],
  krumlov_castle:['bohemian',[0xf5cf87,0xe8dabb,0xde8b64],[0xae4731,0xb15b31,0x863d28],2,.013],
  rauma_town:['timber',[0xac5142,0xf0b352,0x8cb9b8],[0x66484a,0x6c7975,0x78584e],1,.007],
  sighisoara:['saxon',[0xd58f76,0xadbe84,0xf2cb73],[0xad5434,0x774435,0x90402a],2,.013],
  hallgrimskirkja:['iron',[0xecf0ec,0xceb998,0xc7dde1],[0xa73e3a,0x377a92,0x4f635c],2,.007],
  dublin:['georgian',[0x8c4f3e,0xad7450,0x9a604a],[0x49515e,0x565058,0x676872],4,.005],
  vilnius:['baroque',[0xf9d9a6,0xe8aa82,0xe9cea5],[0x994733,0x4b8275,0x714438],3,.009],
  warsaw_castle:['market',[0xc88b5a,0xe6a79d,0xc7bc84],[0x974337,0x356355,0xa65439],4,.011],
  stockholm_palace:['gustavian',[0xe1ad61,0xc3805b,0xe7c886],[0x424849,0x4a7d77,0x504846],4,.009],
  petersburg:['imperial',[0x8bcaca,0xf0c479,0xb1cdb1],[0x568786,0x557476,0x856a66],5,.004],
  monte_carlo:['riviera',[0xf6dec1,0xf2b796,0xfaf1d6],[0xb96e50,0xbb946a,0x757c7c],6,.005],
  brazzaville:['veranda',[0xe7c497,0xc8956d,0xd39066],[0x497579,0x748a95,0xab5839],1,.004],
  thimphu:['dzong',[0xe5cfb7,0xf0e9cd,0xc78f59],[0x8a3025,0x497770,0x5f4338],3,.005],
  san_marino:['stone',[0xcaa680,0xddc19a,0xc5aa89],[0x875336,0xb86d46,0x94553d],3,.006],
  belgrade_fort:['danube',[0xdfbe86,0xe3cfb1,0xd09976],[0x7e5147,0x525c67,0x985331],4,.006],
  bern_old_town:['arcade',[0xb8b6a1,0xada88d,0xd6c7ac],[0x965035,0x6a483d,0x845141],3,.011]
};
export const townPlans = Object.fromEntries(Object.keys(towns).map(key=>[key,[key,
  key==='belgrade_fort' ? .43 : key==='rauma_town' ? .44 : key==='tartu_university' ? .237 : key==='thimphu' ? .211 : .163]]));
export const townStyles = Object.fromEntries(Object.entries(towns).map(([key,row])=>[key,row.slice(1)]));

const {min,max,hypot,abs,cos,sin,round}=Math;
// Split each roof triangle along a common ridge. Clipping the footprint
// instead of covering it with an oriented box preserves small alleys and
// keeps the interior courts of joined buildings open.
export function townRoof(key,polygon,top,grade,seed,r,faces,batch) {
  const [style,walls,roofs,,rise]=towns[key];
  const {vertex,xyz,tint,indices,quality,put}=batch;
  let len=0,dx,dz;
  const n=polygon.length;
  for(let i=0;i<n;i++) {
    const a=polygon[i],b=polygon[(i+1)%n],l=a.distanceTo(b);
    if(l>len){len=l; dx=(b.x-a.x)/l; dz=(b.y-a.y)/l}
  }
  if(len<.0001)return;
  let lo=Infinity,hi=-Infinity;
  const points=polygon.map(p=>{
    const v=p.y*dx-p.x*dz;
    lo=min(lo,v);hi=max(hi,v);
    return [p.x,p.y,v];
  });
  const mid=(lo+hi)/2,half=max(.0001,(hi-lo)*.5);
  const lift=min(rise*(.72+.56*seed),half*1.12);
  const simple=r>[.43,.62,.82][quality] || n>18 || half>.035;
  const wall=walls[round(seed*2)],roof=roofs[round(2*abs(sin(371*seed)))];
  const eave=p=>top+(simple?0:lift*max(0,1-abs(p[2]-mid)/half));
  const cross=(a,b)=>{
    const t=(mid-a[2])/(b[2]-a[2]);
    return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),mid];
  };
  function fan(points){
    const base=xyz.length/3;
    for(const p of points) vertex(p[0],eave(p),p[1]);
    for(let j=2;j<points.length;j++)indices.push(base,base+j,base+j-1);
  }
  tint.setHex(roof);
  if(simple) {
    const base=xyz.length/3;
    for(const p of points)vertex(p[0],top,p[1]);
    for(const [a,b,c] of faces)indices.push(base+a,base+c,base+b);
    if(r>.65||quality===0)return;
  } else {
    for(const face of faces)for(const side of [-1,1]) {
      const part=[];
      for(let j=0;j<3;j++) {
        const a=points[face[j]],b=points[face[(j+1)%3]];
        if((a[2]-mid)*side>=0)part.push(a);
        if((a[2]-mid)*(b[2]-mid)<0)part.push(cross(a,b));
      }
      if(part.length>2)fan(part);
    }
  }
  const close=r<[.28,.42,.54][quality];
  const dutch=['stair','guild','bell'].includes(style);
  const timber=['dzong','timber','saxon'].includes(style);
  const trim=style==='dzong'?0x842921:style==='stone'?0xcdb997:0xf5e7cd;
  for(let i=0;i<n;i++){
    const a=points[i],b=points[(i+1)%n],w=hypot(a[0]-b[0],a[1]-b[1]);
    if(w<.0003)continue;
    const gable=!simple && (a[2]-mid)*(b[2]-mid)<0;
    if(!simple){
      tint.setHex(wall);
      const edge=gable?[a,cross(a,b),b]:[a,b];
      let j=xyz.length/3;
      for(const p of edge){
        vertex(p[0],top,p[1]);vertex(p[0],eave(p),p[1]);
        if(p!==a)indices.push(j-2,j-1,j,j,j-1,j+1);
        j+=2;
      }
    }
    if(!close || w<.005)continue;
    const yaw=Math.atan2(b[1]-a[1],a[0]-b[0]),c=cos(yaw),s=sin(yaw);
    const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
    function strip(color,u,y,v,width,h,d,kind='terrace'){
      put(kind,color,x+c*u+s*v,y,z-s*u+c*v,width,h,d,yaw);
    }
    const fascia=style==='dzong'?.0031:timber?.0016:.00082;
    strip(trim,0,top-.0004,0,w+.00065,.0011,fascia);
    if(style==='ribeira' && w>.01) {
      const paint=seed>.64?0x326883:0x477762;
      strip(paint,0,top-.003,.00035,w,.001,.001);
      if(seed>.28 && top-grade>.014) {
        strip(trim,0,top-.009,.001,w*.86,.0009,.003);
        strip(0x36434b,0,top-.007,.002,w*.86,.0007,.0006);
      }
    } else if(dutch && gable && w>.006 && w<.042) {
      const steps=style==='bell'?3:5;
      for(let j=0;j<steps;j++){
        const span=w*(style==='bell'?[.84,.52,.36][j]:1-j*.182);
        strip(wall,0,top+lift*(j+.5)/steps,0,span,lift/steps,.0012);
        strip(trim,0,top+lift*(j+1)/steps,.00012,span+.00044,.00043,.00142);
      }
      strip(0x29353b,0,top+lift*.39,.00075,w*.17,lift*.35,.0004);
    }
    if(w<len*.9)continue;
    if(seed>.31 && !['dzong','veranda','riviera'].includes(style))
      strip(style==='georgian'?0x70362b:wall,w*.24,top+lift*.5,-.003,.0025,lift+.004,.0025);
    if(timber || style==='veranda') {
      strip(roof,0,top-.0001,.001,w+.002,.0009,.003);
      for(const sign of [-1,1])strip(trim,sign*(w*.5-.0006),(top+grade)/2,.0003,.001,top-grade,.001);
      if(style==='dzong')strip(0x67291e,0,top-.004,.0005,w,.002,.001);
    } else if(['riviera','imperial','boulevard','gustavian','arcade'].includes(style)) {
      for(let j=1;j<min(5,(top-grade)/.007);j++)
        strip(trim,0,top-j*.007,.0006,w,.00068,style==='riviera'?.0029:.0013);
    } else if(!gable && !simple && w>.015 && lift>.004) {
      const count=min(4,round(w/.012));
      for(let j=0;j<count;j++){
        const u=w*((j+.5)/count-.5);
        strip(trim,u,top+.0018,-.002,.0038,.004,.005);
        strip(0x293c47,u,top+.0018,.0006,.0024,.0027,.0004);
        strip(roof,u,top+.004,-.002,.0044,.0008,.0057);
      }
    }
    if(w>.012 && r<.37) {
      const door=style==='georgian'?[0x9b201d,0x184e44,0x244263][round(seed*2)]:0x493a32;
      strip(door,-w*.23,grade+.0024,.0005,.0034,.0054,.0011);
      if(seed>.56)strip(seed>.87?0x9f4226:0x426355,w*.19,grade+.005,.0016,w*.43,.0008,.0036);
    }
  }
}

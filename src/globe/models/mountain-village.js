import { addBox, addCyl, addGableRoof, addStrut, addTree, addCone } from './primitives.js';

// Lay out the valley streets in millimetres. Two staggered terraces face
// the Arve. A footbridge connects the parish church to the cable station.
export function chamonix(ctx, level) {
  const {sin,cos,max}=Math;
  const ground=(x,z)=>max(12,1000*level(x/1000,z/1000));
  const box=(x,y,z,w,h,d,m)=>addBox(ctx,w/1000,h/1000,d/1000,m,x/1000,y/1000,z/1000);
  const line=(a,b,w,m,d=w)=>addStrut(ctx,a.map(v=>v/1000),b.map(v=>v/1000),w/1000,d/1000,m);
  const river=x=>94+6*sin(x*0.039);
  for(let x=-112;x<112;x+=8) {
    line([x,12.56,river(x)],[x+8,12.56,river(x+8)],1,'glacierDeep',9);
    if(ctx.hi) line([x,13.18,river(x)+2],[x+8,13.18,river(x+8)+2],0.53,'waterFoam');
  }
  for(const x of [-38,41]) {
    box(x,13.1,river(x),5,1.4,17,'woodWarm');
    for(const s of [-1,1]) box(x+s*2.4,14.4,river(x),0.55,1.1,17,'woodDark');
  }
  for(let j=0;j<2;j++) for(let i=-5;i<=5;i++) {
    if(i===0||(!ctx.hi && j===1 && i%2===0)) continue;
    const n=5+i+11*j,x=i*17-5*j,z=river(x)-14-j*16+1.9*cos(n*3);
    const y=ground(x,z), w=11+2*cos(n),h=9+3*sin(n*5)+3*j;
    box(x,10,z,w,y-10+h,10,['marbleWarm','woodWarm','whitewash','travertine'][n%4]);
    const roof=['slateRoof','terracottaDk','woodDark'][n%3];
    addGableRoof(ctx,(w+3)/1000,0.013,0.005,roof,x/1000,(y+h)/1000,z/1000);
    if(ctx.hi){
      box(x-3,y+h+1,z-1,1.7,5,1.8,'brick');
      box(x,y+h*0.39,z+5.4,w+1,1.6,2.2,'woodDark');
      for(const k of [-1,0,1]) {
        box(x+k*w*0.31,y+h*.53,z+5,1.65,2.7,0.38,'windowAmber');
        box(x+k*w*0.31,y,z+5,2,3.3,0.5,k?'slateRoof':'woodDark');
      }
    }
  }
  box(0,11,77,12,13,20,'whitewash');
  addGableRoof(ctx,.023,.014,.005,'slateRoof',0,.024,.077,Math.PI/2);
  box(2,12,84,6.9,22,7,'marbleWarm');
  addCone(ctx,.006,.013,8,'slateRoof',.002,.034,.084);
  addCyl(ctx,.0013,.0013,.0007,9,'windowAmber',.002,.031,.087,Math.PI/2);
  for(let i=0;i<(ctx.hi?72:31);i++){
    const x=(i%2?1:-1)*(39+80*(.5+.5*sin(i*79))),z=13+44*cos(i*4.66);
    const y=ground(x,z);
    if(y>52||Math.hypot(x,z)>134||z>54) continue;
    addTree(ctx,'pine',x/1000,(y-3)/1000,z/1000,.22+.10*cos(i*7.52));
  }
  // The two cars pass on separate track ropes. Raise both carriers until
  // even the tallest intervening shoulder clears the suspended cabins.
  const p=(t,o=0)=>[-29+99*t,0,58-74*t+o];
  let lift=ground(70,-16)+16;
  for(let i=1;i<=38;i++){
    const t=i/38,[x,,z]=p(t);
    lift=max(lift,(ground(x,z)+17-39*(1-t)+14*t*(1-t))/t);
  }
  for(const t of [0,1]) {
    const [x,,z]=p(t),y=t?lift:39;
    for(const s of [-1,1]) line([x+4*s,ground(x,z)-4,z],[x+2*s,y,z],1.9,'ironDark');
    box(x,y-8,z,12,8,12,'graniteLt');
    box(x,y-5,z,12.2,3,12.2,'slateRoof');
    box(x,y,z,14,1.6,14,'vermilion');
  }
  for(const s of [-1,1]) {
    const rope=t=>[p(t)[0],39+(lift-39)*t-14*t*(1-t),p(t,4*s)[2]];
    for(let i=0;i<12;i++) line(rope(i/12),rope((i+1)/12),.71,'ironDark');
    const [x,y,z]=rope(s>0?.42:.67);
    box(x,y-6,z,.88,6,.88,'ironDark');
    box(x,y-13,z,11,4,7,'vermilion');
    box(x,y-9,z,10.6,4.5,6.7,'slateBlue');
    box(x,y-5,z,11.8,1.4,7.6,'vermilion');
    for(const k of [-1,1]) box(x+k*2,y-9,z,.54,4.5,7,'steel');
  }
}

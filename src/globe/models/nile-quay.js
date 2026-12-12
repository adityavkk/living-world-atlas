import { addCyl } from './primitives.js';
import { waterside } from './waterside-parts.js';

export const rules = [{modelId:'juba_nile',archetype:'lake_wetland',label:'Juba river landing and Mount Kujur',
  match:(n,iso)=>iso==='SS'&&n.includes('juba white nile')}];

export const builders={
  juba_nile(ctx) {
    const {slab,roof,tree,truss,rock,canoe}=waterside(ctx);
    addCyl(ctx,.147,.15,.012,ctx.hi?36:18,'savannaGrass');
    // A chord across the riverfront. The wider river replaces this
    // isolated patch of water in the panoramic landscape.
    for(let k=0;k<16;k++) {
      const z=38+k*6.6;
      slab(0,z,12,Math.sqrt(143**2-z*z)*2,6.8,1,'turquoise').userData.quayWater=true;
    }
    for(let i=-6;i<=6;i++){
      const x=i*13;
      rock(x,-74+4*Math.sin(i),13,21,21,22+58*Math.exp(-.14*(i+1)**2)+8*Math.sin(i*3),'granite');
    }
    for(const x of [-92,-58,16,53,87]) {
      const z=-12-15*Math.cos(x);
      slab(x,z,12,28,29,21,'sandLight');
      roof(x,z,33,32,32,11,x<0?'terracotta':'slateBlue');
      slab(x,z+15,12,8,2,15,'woodDark');
      for(const side of [-1,1])slab(x+9*side,z+15,21,6,1,6,'windowAmber');
    }
    for(const x of [-116,-40,3,112])tree(x,11,12,'palm',.66);
    slab(-45,53,13,21,69,4,'woodWarm');
    for(const x of [-55,-35])for(const z of [41,61,83])slab(x,z,0,3,3,21,'woodDark');
    if(ctx.hi)for(let i=0;i<20;i++)slab(-45,27+i*3,17,22,2.4,1,'travertine');
    for(let i=0;i<5;i++)slab(-82+i*14,24,12,12,9,7,i%2?'woodWarm':'ochrePlaza');
    for (const [x,z] of [[-49,106],[74,76]]){
      const start=ctx.group.children.length;
      canoe(x,z,30,'vermilion');
      for(const m of ctx.group.children.slice(start))m.userData.quayBoat=true;
    }
    const start=ctx.group.children.length;
    slab(9,73,10,68,24,10,'ironDark');
    slab(9,73,20,65,23,4,'whitewash');
    slab(0,73,24,38,21,13,'whitewash');
    for(let j=-3;j<=3;j++)slab(5*j,73,28,3,22,6,'operaGlass');
    slab(0,73,37,41,25,2,'pastelBlue');
    truss([6,73,39],[6,73,56],1,1,'woodDark');
    for(const m of ctx.group.children.slice(start))m.userData.quayBoat=true;
  }
};

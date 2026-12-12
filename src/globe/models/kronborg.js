import { ExtrudeGeometry, LatheGeometry, Shape, Vector2 } from 'three';
import { addArchedWall, addCyl, attachMesh } from './primitives.js';

const sides=[-1,1], half=Math.PI/2;
const stone='limestone', chalk='marbleWarm', warm='travertine', roof='verdigris';

// Carved sandstone scrolls flank each of the cross-gables. This is a
// through-profile, so it also reads from the court and along the sea wall.
function scrollGable(ctx,p,x,z,y,face,scale=1) {
  attachMesh(ctx,'kronborgScroll',()=>{
    const shape=new Shape();
    shape.moveTo(-22,0);
    shape.lineTo(22,0);
    shape.lineTo(22,4);
    shape.bezierCurveTo(13,3,20,11,14,11);
    shape.bezierCurveTo(8,11,17,18,9,18);
    shape.bezierCurveTo(5,18,12,23,5,24);
    shape.quadraticCurveTo(0,34,-5,24);
    shape.bezierCurveTo(-12,23,-5,18,-9,18);
    shape.bezierCurveTo(-17,18,-8,11,-14,11);
    shape.bezierCurveTo(-20,11,-13,3,-22,4);
    shape.closePath();
    const geom=new ExtrudeGeometry(shape,{depth:4,bevelEnabled:false,curveSegments:ctx.hi?6:3});
    geom.translate(0,0,-2);
    geom.scale(.001,.001,.001);
    return geom;
  },stone,x/1000,y/1000,z/1000,0,0,0,scale,scale,scale);
  for(const [h,w] of [[1,46],[10.5,31],[18,21],[24,12]]) {
    p.slab(x,z,y+h*scale,w*scale,5*scale,1.3*scale,chalk);
  }
  for(const s of sides) {
    p.slab(x+6*s*scale,z,y+3*scale,4*scale,4.5*scale,6*scale,'operaGlass');
    if(ctx.hi)for(const [u,v] of [[18,5],[13,12],[9,19]]) {
      p.oval(x+s*u*scale,z+face*2*scale,y+v*scale,1.5*scale,1.1*scale,1.5*scale,warm);
    }
  }
  p.slab(x,z,y+12.5*scale,4*scale,4.6*scale,5*scale,'archShadow');
  p.round(x,z,y+28*scale,.9*scale,4*scale,chalk);
  p.oval(x,z,y+32*scale,1.5*scale,1.5*scale,1.5*scale,'gold');
}

// Octagonal staircase towers carry an open belfry between two ogee caps.
function spire(ctx,p,x,z,top,r) {
  function drum(y,h,radius,mat) {
    addCyl(ctx,radius/1000,radius/1000,h/1000,8,mat,x/1000,y/1000,z/1000,0,Math.PI/8);
  }
  drum(12,top-12,r,stone);
  for(const y of [top-17,top-4,top-1])drum(y,2,r+1.2,warm);
  const bell=[[1.14,0],[1.16,.13],[.84,.25],[.64,.56],[.56,.9],[.53,1.1],[.64,1.17]];
  const helm=[[.7,0],[.7,.13],[.54,.29],[.43,.62],[.3,.83],[.21,.91],[.14,1.09],[.04,2.19]];
  for(const [key,profile,start] of [['Bell',bell,0],['Helm',helm,2.16]]) {
    attachMesh(ctx,'kronborg'+key,()=>{
      const geom=new LatheGeometry(profile.map(([u,v])=>new Vector2(u,v)),8);
      geom.normalizeNormals();
      return geom;
    },roof,x/1000,(top+start*r)/1000,z/1000,0,Math.PI/8,0,r/1000,r/1000,r/1000);
  }
  drum(top+1.1*r,.12*r,.61*r,roof);
  drum(top+2.12*r,.12*r,.68*r,roof);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4,u=Math.sin(a),v=Math.cos(a);
    p.slab(x+u*.5*r,z+v*.5*r,top+1.2*r,.12*r,.12*r,.98*r,roof,a);
    p.slab(x+u*.91*r,z+v*.91*r,top-14,3.1,1.6,8,i===1?'windowAmber':'operaGlass',a);
  }
  p.round(x,z,top+1.51*r,r*.2,r*.43,'museumBrass',r*.3);
  p.round(x,z,top+4.3*r,.72,8,'ironBronze');
  p.oval(x,z,top+4.4*r,1.6,1.6,1.7,'gold');
  p.slab(x+3,z,top+4.3*r+6,6,.8,2,'gold');
}

export function kronborg(ctx,p) {
  // A full-height passage through the front range leads to a paved court.
  p.slab(0,0,12,194,167,1.3,'graniteLt');
  p.slab(0,0,13.3,116,95,.6,'ochrePlaza');
  p.slab(0,87,12,27,78,2.4,'travertineLt');
  for(const s of sides) {
    p.slab(s*37,66,12,42,35,46,stone);
    p.slab(s*78,0,12,40,168,53,stone);
    p.slab(s*78,0,12,42,170,5.5,'graniteLt');
    p.slab(s*37,66,12,42,37,5.5,'graniteLt');
    p.slab(s*78,0,62,42,170,3.2,chalk);
    p.roof(s*78,0,65,168,42,23,roof,half);
    p.slab(s*78,0,87,2,168,1.8,roof);
    scrollGable(ctx,p,s*78,84,64,1);
    scrollGable(ctx,p,s*78,-84,64,-1);
    for(let j=-6;j<=6;j++) {
      const z=j*12;
      for(const y of [23,43]) {
        p.slab(s*78,z,y,41,5,10.8,(j+s+y)%5===0?'windowAmber':'operaGlass');
        if(ctx.hi){
          p.slab(s*98.6,z,y-1,2,7,1.4,chalk);
          p.slab(s*98.6,z,y,1,.65,11,'travertineLt');
          p.slab(s*98.6,z,y+7,1,5,.7,'travertineLt');
        }
      }
      if(ctx.hi)p.truss([s*98.9,z,65],[s*78,z,88],.46,.46,'ironBronze');
    }
    p.slab(s*78,0,37,41.5,169,1.5,'travertineLt');
    for(let j=-1;j<=1;j++) {
      const z=j*53;
      p.slab(s*78,z,84,6,8,11,stone);
      p.slab(s*78,z,94,8,10,2,warm);
    }
  }
  p.slab(0,-65,12,116,38,55,stone);
  p.slab(0,-65,12,117,40,5.5,'graniteLt');
  for(const s of sides) {
    const z=s>0?66:-65,top=s>0?58:67,d=s>0?35:38;
    p.slab(0,z,top-2,121,d+2,2.4,chalk);
    p.roof(0,z,top,135,d+3,21,roof);
    p.slab(0,z,top+20,136,2,1.6,roof);
    for(let j=-4;j<=4;j++) {
      const x=j*12;
      for(const y of [22,42]) {
        if(s>0 && Math.abs(j)<2)continue;
        p.slab(x,z,y,5,d+1,10,(j+y)%4?'operaGlass':'windowAmber');
        if(ctx.hi) {
          p.slab(x,z,y-1,7,d+2,1.4,chalk);
          p.slab(x,z,y,.7,d+1.7,10,'travertineLt');
          p.slab(x,z,y+6.4,5,d+1.8,.7,'travertineLt');
        }
      }
      if(ctx.hi)p.truss([x,z+s*(d+3)/2,top],[x,z,top+21],.5,.5,'ironBronze');
    }
  }
  addArchedWall(ctx,.032,.046,.035,.021,.027,stone,0,.012,.066);
  addArchedWall(ctx,.034,.032,.008,.021,.027,warm,0,.012,.087);
  p.slab(0,87,43,39,10,3,chalk);
  p.slab(0,84,46,29,8,13,stone);
  scrollGable(ctx,p,0,85,57,1,.76);
  for(const s of sides) {
    p.slab(s*13.7,91,13,3.2,3.2,29,chalk);
    p.slab(s*17,92,32,1.8,2,5,'lanternWarm');
    p.slab(s*8,88,47,4,2,7,'operaGlass');
    p.slab(s*78,0,22,5,169,11,'operaGlass');
    for(const row of [22,43])for(const dx of [-12,12]) {
      p.slab(s*78+dx,84,row,4.8,1.4,11,'operaGlass');
    }
  }
  p.oval(0,89,50,3.5,1.3,4.5,'museumBrass');

  // The broad, flat-topped Great Tower is a deliberate counterweight
  // to the narrow copper roofs of the courtyard staircases.
  const x=-79,z=-64;
  p.slab(x,z,12,51,51,90,stone);
  for(const y of [17,39,64,93,99])p.slab(x,z,y,53,53,2.4,'travertineLt');
  for(const h of [29,51,74,85])for(const u of [-13,0,13]) {
    p.slab(x+u,z,h,4,52,7.5,'operaGlass');
    p.slab(x,z+u,h,52,4,7.5,'operaGlass');
  }
  p.slab(x,z,101,55,55,3,warm);
  p.slab(x,z,104,51,51,1.2,'slateRoof');
  for(const s of sides) {
    p.slab(x+s*25,z,104,2.5,52,4,stone);
    p.slab(x,z+s*25,104,52,2.5,4,stone);
  }
  p.round(x,z,105,.8,25,'ironDark');
  p.slab(x+10,z,117,20,.9,12,'crimson');
  p.slab(x+7,z,117,2,1.2,12,'whitewash');
  p.slab(x+10,z,122,20,1.2,2,'whitewash');
  spire(ctx,p,-48,39,106,14);
  spire(ctx,p,48,-37,91,11);
  spire(ctx,p,96,37,82,9.5);
  // Bronze fountain at the paving axes.
  p.round(0,0,14,12,2.4,warm);
  p.round(0,0,16.4,10,.8,'turquoise');
  p.round(0,0,16,1.8,10,'ironBronze');
  p.round(0,0,24,5,2,'verdigris',2);
  p.oval(0,0,28,2,2,3,'museumBrass');
}

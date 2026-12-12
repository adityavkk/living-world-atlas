import { CanvasTexture, SRGBColorSpace } from 'three';
import districts from '../data/districts.json' with { type: 'json' };

// The airborne plan and the raised Taj Ganj streets share the same metre
// conversion and origin. Paths are already bundled, even on a cold visit.
// © OpenStreetMap contributors, ODbL.
export const DISTRICT_SCALE = .00155;
export const AGRA_ORIGIN = .54;

export function agraStreetPlan() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  const { paths, blocks } = districts.cities.taj_mahal;
  // One texel spans 1/192 world units. Centre the plan on the mausoleum.
  ctx.setTransform(192, 0, 0, 192, 384, 384);
  ctx.translate(0, AGRA_ORIGIN);
  ctx.scale(DISTRICT_SCALE, DISTRICT_SCALE);
  ctx.lineJoin = ctx.lineCap = 'round';
  function trace(row) {
    ctx.beginPath();
    ctx.moveTo(row[1], row[2]);
    for (let i = 3; i < row.length; i += 2) ctx.lineTo(row[i], row[i+1]);
  }
  // Fill the unsurveyed frontage along each lane. Keep the same roof
  // and tree colours as the raised wards, even at the smallest mip.
  const roofs = ['#bd8056','#c6a07b','#dfa47a','#cbc0a7','#a1694b','#d3ab8c'];
  let seed = 149;
  const random = () => ((seed = Math.imul(1664525,seed)+1013904223) >>> 0)/4294967296;
  // Orchards and courtyards thin out unevenly behind the road frontage.
  // Draw these first so they never obscure a surveyed path or footprint.
  for (const row of paths) {
    for (let i=1; i<row.length; i+=2) {
      for (let j=0; j<9; j++) {
        const a=random()*Math.PI*2, r=28+random()*104;
        const x=row[i]+Math.sin(a)*r, y=row[i+1]+Math.cos(a)*r;
        if (Math.abs(x)<157 && y < -90) continue;
        ctx.globalAlpha=.74-.004*r;
        ctx.fillStyle=random()<.5 ? '#5f773d' : roofs[Math.floor(random()*roofs.length)];
        ctx.fillRect(x,y,8+random()*19,9+random()*14);
      }
    }
  }
  ctx.globalAlpha=1;
  for (const row of paths) {
    for (let i=3; i<row.length; i+=2) {
      const x=row[i-2], y=row[i-1], dx=row[i]-x, dy=row[i+1]-y;
      const length = Math.hypot(dx,dy);
      if (length < 7) continue;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(Math.atan2(dy,dx));
      for (const side of [-1,1]) {
        let offset=0;
        while (offset<length) {
          const w=10+random()*18, h=13+random()*24;
          const z=side*(row[0]/2+4+random()*4)-(side<0?h:0);
          if (random() < .14) {
            ctx.fillStyle='#646f42';
            ctx.beginPath();
            ctx.arc(offset+w/2,z+h/2,6+random()*8,0,Math.PI*2);
            ctx.fill();
          } else {
            ctx.fillStyle='#8a6247';
            ctx.fillRect(offset-2,z+3,w,h);
            ctx.fillStyle=roofs[Math.floor(random()*roofs.length)];
            ctx.fillRect(offset,z,w,h);
          }
          offset+=w+2;
        }
      }
      ctx.restore();
    }
  }
  for (const row of blocks) {
    trace(row);
    ctx.fillStyle = '#b18b70';
    ctx.fill();
  }
  for (const row of paths) {
    trace(row);
    ctx.lineWidth = row[0]+1;
    ctx.strokeStyle = '#d4b896';
    ctx.stroke();
  }

  const plan = new CanvasTexture(canvas);
  plan.colorSpace = SRGBColorSpace;
  plan.flipY = false;
  return plan;
}

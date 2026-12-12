import { CanvasTexture, SRGBColorSpace } from 'three';
import districts from '../data/districts.json' with { type: 'json' };

// The airborne plan and the raised Taj Ganj streets share the same metre
// conversion and origin. Paths are already bundled, even on a cold visit.
// © OpenStreetMap contributors, ODbL. The gardens use illustrated scale.
export const DISTRICT_SCALE = .00155;
export const AGRA_ORIGIN = .54;

export function agraStreetPlan() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  const { paths, blocks } = districts.cities.taj_mahal;
  // One texel spans 1/192 world units. Centre the plan on the mausoleum.
  ctx.setTransform(192, 0, 0, 192, 384, 384);
  ctx.save();
  ctx.translate(0, AGRA_ORIGIN);
  ctx.scale(DISTRICT_SCALE, DISTRICT_SCALE);
  ctx.lineJoin = ctx.lineCap = 'round';
  function trace(row) {
    ctx.beginPath();
    ctx.moveTo(row[1], row[2]);
    for (let i = 3; i < row.length; i += 2) ctx.lineTo(row[i], row[i+1]);
  }
  for (const row of paths) {
    trace(row);
    ctx.lineWidth = row[0]+17;
    ctx.strokeStyle = '#9f796295';
    ctx.stroke();
  }
  for (const row of blocks) {
    trace(row);
    ctx.fillStyle = '#b18b70';
    ctx.fill();
  }
  for (const row of paths) {
    trace(row);
    ctx.lineWidth = row[0]+1;
    ctx.strokeStyle = '#edd0a4';
    ctx.stroke();
  }
  ctx.restore();

  function garden(z, w, h) {
    ctx.fillStyle = '#c89f75';
    ctx.fillRect(-w/2, z-h/2, w, h);
    ctx.fillStyle = '#577748';
    for (const u of [-1,1]) for (const v of [-1,1]) {
      ctx.fillRect(u*w/4-w*.218, z+v*h/4-h*.215, w*.436, h*.43);
    }
  }
  garden(.17,.235,.24);
  garden(-.731,.23,.194);
  ctx.fillStyle = '#d4b699';
  ctx.fillRect(-.205,-.099,.41,.154);
  ctx.fillStyle = '#eadcc5';
  ctx.fillRect(-.045,-.062,.09,.09);
  ctx.fillStyle = '#ad5a3d';
  for (const side of [-1,1]) ctx.fillRect(.158*side-.027,-.064,.054,.087);

  const plan = new CanvasTexture(canvas);
  plan.colorSpace = SRGBColorSpace;
  plan.flipY = false;
  return plan;
}

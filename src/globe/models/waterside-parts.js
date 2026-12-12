import { addBox, addCyl, addDome, addGableRoof, addPoly, addSphere, addStrut, addTree } from './primitives.js';

// Shore plans use thousandths of a model unit. All heights refer to the same
// waterline at 12. Pack the coordinates in plan order (east, south, height).
export function waterside(ctx) {
  function bank(x, z, w, d, h, mat = 'olive', angle = 0) {
    const hill = addDome(ctx, 0.01, 1, ctx.hi ? 15 : 10, 5, mat, x/1000, 0.009, z/1000);
    hill.scale.set(w/10, h/10, d/10);
    hill.rotation.y = angle;
  }
  function slab(x, z, y, w, d, h, mat, angle = 0) {
    return addBox(ctx, w/1000, h/1000, d/1000, mat, x/1000, y/1000, z/1000, 0, angle);
  }
  function roof(x, z, y, w, d, h, mat, angle = 0) {
    addGableRoof(ctx, w/1000, d/1000, h/1000, mat, x/1000, y/1000, z/1000, angle);
  }
  function round(x, z, y, r, h, mat, base = r) {
    addCyl(ctx, r/1000, base/1000, h/1000, ctx.hi ? 16 : 10, mat, x/1000, y/1000, z/1000);
  }
  function oval(x, z, y, w, d, h, mat, angle = 0) {
    const mesh = addSphere(ctx, 0.01, ctx.hi ? 12 : 8, ctx.hi ? 7 : 4, mat, x/1000, y/1000, z/1000, w/10, h/10, d/10);
    mesh.rotation.y = angle;
    return mesh;
  }
  function rock(x, z, y, w, d, h, mat = 'granite') {
    addPoly(ctx, 'dodeca', 0.01, mat, x/1000, y/1000, z/1000, w/10, h/10, d/10, x*0.057);
  }
  function truss(a, b, width, depth, mat) {
    const point = ([x,z,y]) => [x/1000, y/1000, z/1000];
    addStrut(ctx, point(a), point(b), width/1000, depth/1000, mat);
  }
  function tree(x, z, y, style = 'broadleaf', s = 0.75) {
    addTree(ctx, style, x/1000, y/1000, z/1000, s);
  }
  function canoe(x, z, halfLength, mat = 'woodDark') {
    oval(x,z,14,halfLength,7,6,mat);
    oval(x,z,18,halfLength*0.83,5,3,'woodWarm');
    for (const sign of [-1,1]) {
      truss([x+halfLength*0.77*sign,z,15], [x+halfLength*sign,z,22], 3, 4, mat);
      slab(x+sign*halfLength*0.36,z,20,3,12,1.5,'sandLight');
    }
  }
  return {bank, slab, roof, round, oval, rock, truss, tree, canoe};
}

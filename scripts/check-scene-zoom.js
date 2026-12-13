import assert from 'node:assert/strict';
import { setTimeout as pause } from 'node:timers/promises';

// Position the satellite, then use real wheel, keyboard or pinch events for
// the entire descent. Never select a place or call the visit API.
export async function checkSceneZoom(cdp, waitForVoyageReturn) {
  const run = expression => cdp.eval('window.__voyageApp.' + expression);
  const stats = () => run('getLandmarkExplorerStats()');
  const wheel = (x,y,deltaY) => cdp.send('Input.dispatchMouseEvent',{
    type:'mouseWheel', x,y,deltaX:0,deltaY
  });
  const start = async (lat,lon,dist) => {
    await run(`flySatelliteTo(${lat},${lon},${dist}); true`);
    for(let i=0;i<36 && (await run('getCameraState()')).flying;i++) await pause(100);
    await pause(650);
    assert.equal((await run('getPlaceState()')).journal,null);
  };
  const arrived = async (iso,index) => {
    let scene;
    for(let i=0;i<62;i++) {
      scene = await stats();
      if(scene && !scene.flight) break;
      await pause(100);
    }
    assert.deepEqual([scene?.country,scene?.index,scene?.flight],[iso,index,false],
      'Wrong zoom destination for ' + iso + ' ' + JSON.stringify(scene));
    assert(await cdp.eval('document.querySelector(".landmark-explorer canvas") === window.__zoomCanvas'));
    console.log('[Zoom into scene]',iso,index,scene.modelId);
  };
  const screen = async (width,height,touch) => {
    await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:touch,maxTouchPoints:5});
    await cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:2,mobile:touch});
  };
  await screen(1440,900,false);
  await cdp.eval('window.__zoomCanvas = document.querySelector("#globe-container > canvas"); true');
  const stamps = await run('getLogbookSummary().visitedCount');
  await run("setCraft('satellite',{silent:true});true");
  await run('setPlacesLayer(false);true');
  // Empty water must remain navigable even at the minimum altitude.
  await start(0,-130,11.5);
  await wheel(720,450,-240);
  await pause(250);
  assert.equal(await stats(),null);
  // Aim at Paris off centre, keeping the pointer in one place.
  await start(48.86,16,26);
  const {x,y} = await run('projectPlace(48.86,2.29)');
  assert(Math.abs(x-720)>40);
  for(let i=0;i<18 && !await stats();i++) {
    await wheel(x,y,-125);
    await pause(130);
  }
  await arrived('FR',0);
  for(let i=0;i<14;i++) {
    await wheel(720,450,230);
    await pause(70);
    const scene=await stats();
    if(!scene || scene.returning)break;
  }
  await waitForVoyageReturn(cdp);
  assert(await cdp.eval('document.querySelector("#globe-container > canvas") === window.__zoomCanvas'));
  assert(!(await run('getPlaceState()')).layerEnabled);
  // Pinch with no marker layer, then confirm a subsequent keyboard
  // descent still works with Places enabled.
  await screen(390,844,true);
  await start(27.18,78.04,13);
  for(let span=32;span<=128;span+=8) {
    await cdp.send('Input.dispatchTouchEvent',{type:span===32?'touchStart':'touchMove',
      touchPoints:[{x:195-span,y:422,id:1},{x:195+span,y:422,id:2}]});
    await pause(30);
  }
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await arrived('IN',0);
  await cdp.keyTap('Escape','Escape');
  await waitForVoyageReturn(cdp);
  await run('setPlacesLayer(true);true');
  await start(20.91,107.18,13);
  await cdp.keyTap('+','Equal');
  await arrived('VN',0);
  await cdp.keyTap('Escape','Escape');
  await waitForVoyageReturn(cdp);
  assert((await run('getPlaceState()')).layerEnabled);
  // A visible name should accept the same zoom as the globe beneath it.
  // Reverse before landing, then check a trackpad rebound can't re-enter.
  await start(48.86,2.29,11.5);
  const label = await cdp.eval(`(() => {
    const target = [...document.querySelectorAll('.lx-regions [data-region]')]
      .find(b => b.title.includes('Eiffel') && b.offsetWidth);
    if (!target) return null;
    const {x,y,width,height} = target.getBoundingClientRect();
    return {x:x+width/2,y:y+height/2};
  })()`);
  assert(label, 'Missing regional Eiffel Tower label');
  await wheel(label.x,label.y,-220);
  await pause(160);
  const entering = await stats();
  assert(entering?.country === 'FR' && entering.flight, 'Wheel over a label did not start descent');
  await wheel(195,422,220);
  await pause(160);
  const reverse = await stats();
  assert(!reverse || reverse.returning, 'Could not reverse a zoom descent');
  await waitForVoyageReturn(cdp);
  await wheel(195,422,-60);
  await pause(350);
  assert.equal(await stats(),null);
  // Touching the label still selects the journal. The same zoom and
  // return gesture should preserve that context, not close it.
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[label]});
  await pause(70);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await pause(2000);
  assert.equal((await run('getPlaceState()')).journal,'FR');
  for(let i=0;i<5 && !await stats();i++) {
    await cdp.keyTap('+','Equal');
    await pause(120);
  }
  await arrived('FR',0);
  await cdp.keyTap('Escape','Escape');
  await waitForVoyageReturn(cdp);
  assert.equal((await run('getPlaceState()')).journal,'FR');
  await run('closePort();true');
  assert.equal(await run('getLogbookSummary().visitedCount'),stamps);
  await run('setPlacesLayer(false);true');
  await screen(1440,900,false);
  await run("setCraft('ship',{silent:true});true");
  await cdp.eval('delete window.__zoomCanvas');
}

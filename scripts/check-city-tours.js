// Exercise the compact portrait UI with the same touch input a visitor
// uses. Merely finding the buttons in the document misses folded cards.
const tours = [
  ['Palais de Chaillot', 'chaillot', 'invalides', 'etoile'],
  ['Ellis Island', 'ellis', 'wtc', 'brooklyn'],
  ['Serra do Pilar Monastery', 'pilar', 'cais', 'lodges'],
  ['Agra Fort', 'agra-fort', 'mehtab', 'mosque']
];

async function arrival(cdp, id, number) {
  const controls = await cdp.eval(`new Promise(resolve => {
    const start = performance.now();
    function check() {
      const stats = window.__voyageApp.getLandmarkExplorerStats();
      const stage = document.querySelector('.landmark-explorer');
      if (performance.now()-start > 8000) return resolve(null);
      if (stats?.view !== '${id}' || stats.flight || stage.matches('.lx-moving,.lx-arriving')) {
        return requestAnimationFrame(check);
      }
      const rect = el => {
        const { x, y, width, height } = el.getBoundingClientRect();
        const cx = x+width/2, cy = y+height/2;
        return {
          x:cx, y:cy, width, height,
          visible: x>=0 && y>=0 && x+width<=innerWidth && y+height<=innerHeight &&
            el.contains(document.elementFromPoint(cx,cy))
        };
      };
      const pager = stage.querySelector('.lx-pager');
      const count = pager.querySelector('span');
      resolve({
        prev: rect(pager.querySelector('[data-lx=prev]')),
        next: rect(pager.querySelector('[data-lx=next]')),
        count: count.textContent, label: rect(count).visible, index: stats.index
      });
    }
    check();
  })`);
  if (!controls?.label || controls.count !== number + ' / 3' ||
      [controls.prev,controls.next].some(b => !b.visible || b.width < 44 || b.height < 44)) {
    throw Error('Phone tour controls unavailable at ' + id + ' ' + JSON.stringify(controls));
  }
  return controls;
}

export async function checkCityTours(cdp, waitForVoyageReturn) {
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled:true, maxTouchPoints:5 });
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width:390, height:844, deviceScaleFactor:2, mobile:true
  });
  for (const [name,...ids] of tours) {
    await cdp.eval(`(() => {
      document.querySelector('[data-action=open-search]').click();
      const q = document.querySelector('.v-place-search input');
      q.value = ${JSON.stringify(name)};
      q.dispatchEvent(new Event('input'));
      document.querySelector('.v-place-search [data-view="${ids[0]}"]').click();
    })()`);
    const start = await arrival(cdp, ids[0], 1);
    let current = start;
    for (const i of [1,2,0]) {
      const { x,y } = current.next;
      await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x,y,id:1}]});
      await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]});
      current = await arrival(cdp, ids[i], i+1);
      if (current.index !== start.index) throw Error('Changed parent landmark at ' + ids[i]);
    }
    console.log('[Phone tour]', ids.join(' → '), 'visible 44px controls and wrap passed');
    await cdp.keyTap('Escape','Escape');
    await waitForVoyageReturn(cdp);
  }
}

// Across a survey boundary a clamped texture repeats the last column.
// The streets then have almost no east-west variation despite strong
// north-south edges. Measure small overlapping areas so the rest of
// the city can't hide a streak. Ignore still water with no edges.
export function surveyStreaks({data,width,height}) {
  const stride = data.length / width / height;
  const step = Math.max(6,Math.floor(width / 20));
  let ratio = 0;
  for (let x = step; x + 2*step < width; x += step) {
    for (let y = step; y + 3*step < height; y += step) {
      let horizontal = 0, vertical = 0;
      for (let row = y; row < y + 2*step; row += 2) {
        for (let col = x; col < x + 2*step; col += 2) {
          const i = (row * width + col) * stride;
          for (let c = i; c < i + 3; c++) {
            horizontal += Math.abs(data[c] - data[c-6*stride]);
            vertical += Math.abs(data[c] - data[c-6*width*stride]);
          }
        }
      }
      if (vertical > 1.5*step*step) ratio = Math.max(ratio, vertical / Math.max(1,horizontal));
    }
  }
  return ratio;
}

// Run after the timing checks. Pixel readback can stall the GPU.
// Sample the middle of the descent, before the local waterfront covers
// the Brooklyn street survey. Use a median to exclude a single pier.
export async function checkNewYorkSurvey(cdp) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440, height: 900, deviceScaleFactor: 2, mobile: false
  });
  await cdp.eval(`window.__voyageApp.setSunMode('daylight');
    document.querySelector('[data-action="open-search"]').click()`);
  const results = await cdp.eval(`new Promise((resolve,reject) => {
    const dialog = document.querySelector('.v-place-search[open]');
    const input = dialog.querySelector('input');
    input.value = 'Brooklyn Bridge';
    input.dispatchEvent(new Event('input'));
    const samples = [];
    const start = performance.now();
    const canvases = Array.from({length: 8}, () => {
      const c = document.createElement('canvas');
      c.width = 960;
      c.height = 600;
      return c.getContext('2d');
    });
    function check() {
      const state = window.__voyageApp.getLandmarkExplorerStats();
      if (performance.now() - start > 7500) return reject(Error('Liberty did not arrive'));
      if (state && !state.flight) {
        if (state.modelId !== 'statue_liberty' || state.view !== 'brooklyn') return reject(Error('Wrong harbour'));
        return resolve(samples.map(ctx => (${surveyStreaks})(ctx.getImageData(0,0,960,600))));
      }
      if (state && state.distance <= 2.083 && state.distance >= 2.029 && canvases.length) {
        const ctx = canvases.pop();
        ctx.drawImage(document.querySelector('.landmark-explorer canvas'),0,0,960,600);
        samples.push(ctx);
      }
      requestAnimationFrame(check);
    }
    setTimeout(() => {
      const row = dialog.querySelector('[data-visit-iso="US"][data-view="brooklyn"]');
      if (!row) return reject(Error('Missing city sight in globe search'));
      row.click();
      requestAnimationFrame(check);
    }, 400);
  })`);
  results.sort((a,b) => a-b);
  console.log('[New York survey edge ratios]', results);
  if (results.length < 2 || results[Math.floor(results.length/2)] > 4.5) {
    throw Error('Missing or horizontally stretched New York street survey');
  }
  await cdp.keyTap('Escape','Escape');
}

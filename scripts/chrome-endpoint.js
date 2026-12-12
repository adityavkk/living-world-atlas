import fs from 'node:fs';
import path from 'node:path';

// With --remote-debugging-port=0 Chrome reserves an unused port and writes
// it to this run's private profile. Parallel suites cannot attach to a
// different process's page during startup.
export async function waitForWs(profile, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const port = Number.parseInt(fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8'),10);
      if (!Number.isInteger(port) || port <= 0) throw new Error('Chrome is starting');
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise(resolve => setTimeout(resolve,150));
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

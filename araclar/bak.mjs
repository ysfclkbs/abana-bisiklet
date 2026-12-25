// Bisiklet ve insanın denetim görüntüleri:  node araclar/bak.mjs <klasör> [yalnız, ör. sur|yuru]
import { chromium } from 'playwright';
import { createServer } from 'vite';
const [, , kl = '.', yal = ''] = process.argv, v = await createServer({ server: { host: '127.0.0.1', port: 5190, hmr: false }, logLevel: 'error' }); await v.listen();
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
try {
  const s = await b.newPage({ viewport: { width: 1700, height: 1000 } }); s.on('pageerror', e => console.log('SAYFA HATASI', e.message)); s.on('console', m => { if (m.type() === 'error') console.log('[sayfa]', m.text().slice(0, 300)); });
  await s.route('**/bak.html', r => r.fulfill({ contentType: 'text/html', body: '<body style="margin:0"><script type="module">import * as T from "/node_modules/three/build/three.module.js";window.ok=1</script>' }));
  await s.goto(`http://127.0.0.1:${v.httpServer.address().port}/bak.html`);
  await s.evaluate(async () => {
    const B = await import('/src/bisiklet.ts'), I = await import('/src/insan.ts'), D = await import('/araclar/bak-sahne.ts'); await B.bisikletYukle(); window.sahne = D.kur(B, I);
  });
  const cek = async (ad, ...p) => { await s.evaluate(p => window.sahne(...p), p); await s.screenshot({ path: `${kl}/${ad}.png` }); };
  if (!yal || yal === 'sur') { await cek('p_yan', 'sur'); await cek('p_yakin', 'yakin'); }
  if (!yal || yal === 'in') { await cek('p_in', 'in'); await cek('p_in2', 'in2'); }
  if (!yal || yal === 'yuru') await cek('p_yuru', 'yuru');
} finally { await b.close(); await v.close(); }

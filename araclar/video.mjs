// Filmi kare kare çizip output.mp4 yapar:  npm run video   (isteğe bağlı: npm run video -- 1920 1080 60)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import ffmpegYolu from 'ffmpeg-static';
const [en = 1920, boy = 1080, fps = 60, son] = process.argv.slice(2).map(Number), KARE = 'frames';
if (existsSync(KARE)) { console.error('frames klasörü zaten var. Önce onu kaldır ya da adını değiştir.'); process.exit(1); }
const vite = await createServer({ server: { port: 5199, strictPort: true, hmr: false }, logLevel: 'error' }); await vite.listen();
const arg = { headless: true, args: ['--enable-gpu', '--use-angle=default', '--ignore-gpu-blocklist', '--hide-scrollbars'] };
const tar = await chromium.launch(arg).catch(() => chromium.launch({ ...arg, channel: 'chrome' })); mkdirSync(KARE);
try {
  const s = await tar.newPage({ viewport: { width: en, height: boy }, deviceScaleFactor: 1 }); s.on('pageerror', e => console.error('Sayfa hatası:', e.message));
  await s.addInitScript(() => localStorage.setItem('abana.kalite', '2')); await s.goto('http://localhost:5199/'); await s.waitForFunction(() => typeof window.renderAt === 'function' && !document.getElementById('hazir').hidden, null, { timeout: 180000 });
  const N = son || Math.round(await s.evaluate(() => window.DURATION) * fps), tuval = s.locator('#sahne');
  for (let k = 0; k < N; k++) { await s.evaluate(t => window.renderAt(t), k / fps); await tuval.screenshot({ path: `${KARE}/frame_${String(k).padStart(4, '0')}.png` }); if (k % 60 === 0) console.log(`${k} / ${N}`); }
} finally { await tar.close(); await vite.close(); }
const sonuc = c => spawnSync(c, ['-y', '-framerate', String(fps), '-i', `${KARE}/frame_%04d.png`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', 'output.mp4'], { stdio: ['ignore', 'inherit', 'inherit'] });
let r = sonuc('ffmpeg'); if (r.error) r = sonuc(ffmpegYolu); if (r.status !== 0) { console.error('ffmpeg başarısız; kareler frames klasöründe duruyor.'); process.exit(1); }
rmSync(KARE, { recursive: true }); console.log('output.mp4 hazır');

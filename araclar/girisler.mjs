// Oyuna girenlerin kaydı: saat, ad, IP. Firebase'de proje sahibi olarak oturum açık olmalı (firebase login).
//   node araclar/girisler.mjs [gün sayısı]     (Girisler.bat da bunu çalıştırır)
import { spawnSync } from 'child_process';
const r = spawnSync('firebase database:get /girisler --project abana-simulasyonu', { shell: true, encoding: 'utf8', maxBuffer: 1 << 28 });
let d; try { d = JSON.parse(r.stdout) || {}; } catch { console.log('Kayıtlar okunamadı. Firebase oturumu kapalıysa: firebase login\n' + ((r.stdout || '') + (r.stderr || '')).trim()); process.exit(1); }
const gun = +process.argv[2] || 31, en = Date.now() - gun * 864e5, l = Object.values(d).flatMap(g => Object.values(g?.k || {})).flatMap(k => Object.values(k.g || {})).filter(g => g.t > en).sort((a, b) => a.t - b.t);
const z = t => new Date(t).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }), temiz = s => String(s).replace(/[\u0000-\u001f\u007f-\u009f]/g, '');
console.log('Saat'.padEnd(21) + 'Ad'.padEnd(18) + 'IP'); for (const g of l) console.log(z(g.t).padEnd(21) + temiz(g.ad).padEnd(18) + temiz(g.ip)); console.log(`\n${l.length} giriş, ${new Set(l.map(g => g.ad)).size} ayrı ad, ${new Set(l.map(g => g.ip)).size} ayrı IP`);

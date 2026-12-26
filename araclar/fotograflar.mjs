// Oyuncuların gönderdiği Abana fotoğraflarını indirir, sonra veritabanından siler. Firebase'de proje sahibi olarak oturum açık olmalı (firebase login).
//   node araclar/fotograflar.mjs [klasör]     (Fotograflar.bat da bunu çalıştırır)
import { spawnSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath } from 'url';
const FB = process.env.ABANA_FIREBASE || 'firebase', K = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'gelen-fotograflar')), gec = fs.mkdtempSync(path.join(os.tmpdir(), 'abana-foto-')), G = path.join(gec, 'v.json');
const cik = m => { fs.rmSync(gec, { recursive: true, force: true }); console.log(m); process.exit(1); };
const fb = k => { const r = spawnSync(`${FB} ${k} --project abana-simulasyonu`, { shell: true, encoding: 'utf8', env: { ...process.env, MSYS_NO_PATHCONV: '1' }, cwd: gec }); if (r.status !== 0) cik('Firebase yanıt vermedi. Oturum kapalıysa: firebase login\n' + ((r.stdout || '') + (r.stderr || '')).trim().slice(-600)); };
const al = (y, ek = '') => { fs.rmSync(G, { force: true }); fb(`database:get ${y} -o "${G}" ${ek}`); if (!fs.existsSync(G)) cik('Firebase dosyayı yazmadı, yeniden dene.'); return JSON.parse(fs.readFileSync(G, 'utf8') || 'null') || {}; }, guncelle = (y, d) => { fs.writeFileSync(G, JSON.stringify(d)); fb(`database:update ${y} "${G}" -f`); };
const html = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), iki = n => String(n).padStart(2, '0'), LJ = path.join(K, 'liste.json');
fs.mkdirSync(K, { recursive: true }); const liste = fs.existsSync(LJ) ? JSON.parse(fs.readFileSync(LJ, 'utf8')) : [], bilinen = new Set(liste.map(l => l.id)); let yeni = 0;
const yaz = () => {
  fs.writeFileSync(LJ, JSON.stringify(liste, null, 1)); const kart = [...liste].sort((a, b) => b.t - a.t).map(l => `<figure><a href="${html(encodeURIComponent(l.dosya))}"><img loading="lazy" src="${html(encodeURIComponent(l.dosya))}" alt=""></a><figcaption><b>${html(l.n) || 'Not yok'}</b><br>${html(l.ad)}, ${new Date(l.t).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}${l.la != null ? `<br><a href="https://www.openstreetmap.org/?mlat=${+l.la}&amp;mlon=${+l.lo}#map=19/${+l.la}/${+l.lo}" rel="noreferrer">Haritada göster</a> (yaklaşık ${+l.m || 0} m)` : ''}</figcaption></figure>`).join('\n');
  fs.writeFileSync(path.join(K, 'index.html'), `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Gelen fotoğraflar</title><style>body{font:16px "Segoe UI",Arial;margin:24px;background:#f3f6fb;color:#14233d}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}figure{margin:0;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px #cbd6e8}img{display:block;width:100%;height:230px;object-fit:cover}figcaption{padding:10px 14px;line-height:1.45;overflow-wrap:anywhere}</style><h1>Gelen fotoğraflar (${liste.length})</h1><main>${kart}</main></html>`);
};
const bilgi = al('/foto/k');
for (;;) { // ellişer ellişer: önce diske yazılır, yazıldığı görülünce veritabanından silinir
  const v = al('/foto/v', '--order-by-key --limit-to-first 50'), id = Object.keys(v); if (!id.length) break; const sil = { sayi: { '.sv': { increment: -id.length } } };
  for (const i of id) {
    sil['k/' + i] = sil['v/' + i] = null; if (bilinen.has(i)) continue; const b = bilgi[i] || al('/foto/k/' + i), t = b.t || Date.now(), d = new Date(t), veri = Buffer.from(v[i], 'base64'); if (veri.length < 4 || veri[0] !== 255 || veri[1] !== 216) continue; // resim değil
    const ek = [b.ad, b.n].map(s => String(s ?? '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 40)).filter(Boolean).join(' - '); let dosya, no = 1; do dosya = `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())} ${iki(d.getHours())}.${iki(d.getMinutes())}${ek ? ' ' + ek : ''}${no > 1 ? ` (${no})` : ''}.jpg`; while (no++ && fs.existsSync(path.join(K, dosya)));
    fs.writeFileSync(path.join(K, dosya), veri); if (fs.statSync(path.join(K, dosya)).size !== veri.length) cik('Fotoğraf diske yazılamadı, veritabanında duruyor.'); liste.push({ id: i, dosya, ad: b.ad || '', n: b.n || '', t, ...(b.la != null ? { la: b.la, lo: b.lo, m: b.m } : {}) }); bilinen.add(i); yeni++;
  }
  yaz(); guncelle('/foto', sil); console.log(`${yeni} fotoğraf indirildi`);
}
const gun = Math.floor(Date.now() / 864e5), eski = Object.fromEntries(Object.entries(al('/foto/kisi')).filter(([, o]) => !(o?.g >= gun - 1)).map(([u]) => [u, null])); if (Object.keys(eski).length) guncelle('/foto/kisi', eski); // dolan günlük sayaçlar
fs.rmSync(gec, { recursive: true, force: true }); if (!yeni) console.log('Yeni fotoğraf yok.'); console.log(`Klasör: ${K} (toplam ${liste.length})`);
if (liste.length && !process.env.ABANA_FIREBASE) spawnSync('explorer', [path.join(K, 'index.html')]);

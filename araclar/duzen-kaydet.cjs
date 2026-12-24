// Düzenleme modunun "duzen" kaydı: yalnızca bu bilgisayardan ve oyunun kendi sayfasından gelen isteği dosyaya yazar.
const fs = require('fs'), path = require('path');
const YEREL = /^(localhost|127\.0\.0\.1)(:\d+)?$/;
module.exports = (kok, q, r) => {
  const bit = (k, m) => { r.writeHead(k, { 'Content-Type': 'text/plain; charset=utf-8' }); r.end(m); };
  const host = q.headers.host || '', org = q.headers.origin;
  if (q.method !== 'POST') return bit(405, 'Yalnızca POST');
  if (!YEREL.test(host) || org !== 'http://' + host || !/^application\/json\b/.test(q.headers['content-type'] || '')) return bit(403, 'İzin yok');
  let n = 0; const p = []; q.on('data', c => { n += c.length; if (n > 4e6) { bit(413, 'Çok büyük'); q.destroy(); } else p.push(c); });
  q.on('end', () => {
    try {
      const d = JSON.parse(Buffer.concat(p).toString('utf8')); if (!d || d.v !== 1 || typeof d.b !== 'object' || typeof d.y !== 'object') return bit(400, 'Biçim yanlış');
      for (const k of ['public/veri', 'docs/veri']) { const y = path.join(kok, k); if (!fs.existsSync(y)) continue; const f = path.join(y, 'duzen.json'); fs.writeFileSync(f + '.tmp', JSON.stringify(d)); fs.renameSync(f + '.tmp', f); }
      bit(200, 'Kaydedildi');
    } catch (e) { bit(400, String(e.message)); }
  });
};

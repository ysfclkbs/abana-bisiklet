// Yalnızca bu bilgisayara açık küçük dosya sunucusu.
const http = require('http'), fs = require('fs'), path = require('path'), kaydet = require('./araclar/duzen-kaydet.cjs'), { exec } = require('child_process');
const KOK = path.join(__dirname, 'docs'), TUR = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png' };
const s = http.createServer((q, r) => {
  if (q.url === '/duzen') return kaydet(__dirname, q, r);
  let p; try { p = path.normalize(path.join(KOK, decodeURIComponent(new URL(q.url, 'http://x').pathname))); } catch { r.writeHead(400).end(); return; }
  if (p !== KOK && !p.startsWith(KOK + path.sep)) { r.writeHead(403).end(); return; }
  if (p === KOK || p === KOK + path.sep) p = path.join(KOK, 'index.html');
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404).end('Yok'); return; } r.writeHead(200, { 'Content-Type': TUR[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); r.end(d); });
});
let port = +process.env.PORT || 5173; const son = port + 10;
s.on('error', e => { if (e.code === 'EADDRINUSE' && port < son) s.listen(++port, '127.0.0.1'); else { console.error(e.message); process.exit(1); } });
s.on('listening', () => { const u = `http://localhost:${port}/`; console.log("Abana'da Bisiklet: " + u + '\nKapatmak icin bu pencereyi kapat.'); if (!process.env.ACMA) exec(`start "" "${u}"`); });
s.listen(port, '127.0.0.1');

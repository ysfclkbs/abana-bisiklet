// OpenStreetMap + yükseklik karolarını oyun verisine çevirir.
// Çalıştırma: node araclar/hazirla.mjs   (yalnızca veri güncellenecekse gerekir; pngjs ister)
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { toX, toZ, toLat, toLon, SegIndex, PolyIndex, Grid, inPoly, polyArea, rng, clamp, lerp, smooth } from '../src/geo.ts'; import { izgara, agac as agacKodla } from './veri-kodla.mjs';
const dir = path.dirname(fileURLToPath(import.meta.url)), HAM = dir + '/ham/', OUT = dir + '/../public/veri/';
const { PNG } = createRequire(process.env.PNGJS_FROM || import.meta.url)('pngjs');

/* ---------- OSM ---------- */
const els = JSON.parse(fs.readFileSync(HAM + 'osm.json', 'utf8')).elements;
const flat = g => { const p = []; for (const q of g) if (q) p.push(toX(q.lon), toZ(q.lat)); return p; };
const ways = els.filter(e => e.type === 'way' && e.geometry).map(e => ({ id: e.id, t: e.tags || {}, p: flat(e.geometry) }));
const open = p => { const n = p.length; return (Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]) < .01) ? p.slice(0, n - 2) : p; };
const polys = f => ways.filter(w => f(w.t) && w.p.length > 6).map(w => open(w.p));

/* kıyı çizgisi: doğudan batıya zincir */
let cw = JSON.parse(fs.readFileSync(HAM + 'kiyi.json', 'utf8')).elements.map(e => flat(e.geometry));
const closedCoast = cw.filter(p => Math.hypot(p[0] - p[p.length - 2], p[1] - p[p.length - 1]) < .5).map(open);
cw = cw.filter(p => Math.hypot(p[0] - p[p.length - 2], p[1] - p[p.length - 1]) >= .5);
let chain = null; const key = (x, z) => Math.round(x * 5) + ',' + Math.round(z * 5);
const byStart = new Map(cw.map(p => [key(p[0], p[1]), p])), ends = new Set(cw.map(p => key(p[p.length - 2], p[p.length - 1])));
for (const p of cw) if (!ends.has(key(p[0], p[1]))) {
  let c = [...p], n; const seen = new Set();
  while ((n = byStart.get(key(c[c.length - 2], c[c.length - 1]))) && !seen.has(n)) { seen.add(n); c.push(...n.slice(2)); }
  if (!chain || c.length > chain.length) chain = c;
}
console.log('kıyı', chain.length / 2, 'x', chain[0] | 0, '→', chain[chain.length - 2] | 0, 'ada', closedCoast.length);
const seaPoly = [...chain, -30000, chain[chain.length - 1], -30000, -30000, 30000, -30000, 30000, chain[1]];
const coastIdx = new SegIndex(120); coastIdx.addLine(chain, 0); closedCoast.forEach(p => coastIdx.addLine(p, 0, true));
const isSea = (x, z) => inPoly(seaPoly, x, z) && !closedCoast.some(p => inPoly(p, x, z));

/* ---------- Yükseklik ---------- */
const Z = 14, n14 = 2 ** Z, tiles = new Map();
for (const f of fs.readdirSync(HAM + 'dem')) if (f.endsWith('.png')) tiles.set(f.slice(0, -4), PNG.sync.read(fs.readFileSync(HAM + 'dem/' + f)).data);
const px = (X, Y) => { const t = tiles.get((X >> 8) + '-' + (Y >> 8)); if (!t) return 0; const k = ((Y & 255) * 256 + (X & 255)) * 4; return t[k] * 256 + t[k + 1] + t[k + 2] / 256 - 32768; };
function dem(x, z) {
  const la = toLat(z) * Math.PI / 180, X = (toLon(x) + 180) / 360 * n14 * 256 - .5, Y = (1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * n14 * 256 - .5;
  const i = Math.floor(X), j = Math.floor(Y), f = X - i, g = Y - j;
  return lerp(lerp(px(i, j), px(i + 1, j), f), lerp(px(i, j + 1), px(i + 1, j + 1), f), g);
}
function blur(D, nx, nz, r, times) {
  const T = new Float32Array(D.length);
  while (times--) {
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { let s = 0, c = 0; for (let k = -r; k <= r; k++) { const q = i + k; if (q >= 0 && q < nx) { s += D[j * nx + q]; c++; } } T[j * nx + i] = s / c; }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { let s = 0, c = 0; for (let k = -r; k <= r; k++) { const q = j + k; if (q >= 0 && q < nz) { s += T[q * nx + i]; c++; } } D[j * nx + i] = s / c; }
  }
}

/* yakın bölge ızgarası */
const X0 = -2640, Z0 = -840, ST = 6, NX = 961, NZ = 481, X1 = X0 + (NX - 1) * ST, Z1 = Z0 + (NZ - 1) * ST;
const inside = (x, z, m = 0) => x > X0 + m && x < X1 - m && z > Z0 + m && z < Z1 - m;
const beaches = polys(t => t.natural === 'beach');
for (const e of els) if (e.type === 'relation' && e.tags?.natural === 'beach') for (const m of e.members || []) if (m.geometry && m.role !== 'inner') { const p = open(flat(m.geometry)); if (p.length > 6) beaches.push(p); }
const beachIdx = new PolyIndex(100); beaches.forEach(p => beachIdx.add(p, 1));
const breakw = ways.filter(w => w.t.man_made === 'breakwater');
const bwIdx = new PolyIndex(60); breakw.forEach(w => { const p = open(w.p); if (p.length < w.p.length) bwIdx.add(p, 1); });

/* yollar */
const W = { primary: 9, secondary: 8, tertiary: 7, primary_link: 6, secondary_link: 6, tertiary_link: 5.5, unclassified: 5.5, residential: 5.5, living_street: 5, service: 4.5, services: 4.5, pedestrian: 5, track: 3, cycleway: 2.6, footway: 2.2, path: 1.6, steps: 2 };
// Hasan Doğan Meydanı elle modellenir (js/meydan.js): otomatik ağaç, lamba, araç ve yaya yolu buraya konmaz
const MEY = (x, z) => z < -4 && z > -183 && x < 57 && x > (z < -96 ? (z < -132 ? -8 : 20) : 18.2 - z * .101) && !(x > 43.8 && z > -30);
const roads = [];
for (const w of ways) {
  const c = w.t.highway; if (!W[c] || w.t.area === 'yes') continue; { const m = (w.p.length >> 2) * 2; if (/footway|pedestrian/.test(c) && MEY(w.p[m], w.p[m + 1])) continue; }
  let run = [];
  const flush = () => { if (run.length > 3) roads.push({ id: w.id, n: w.t.name || '', c, w: W[c], p: run, br: !!w.t.bridge && w.t.bridge !== 'no' }); run = []; };
  for (let i = 0; i < w.p.length; i += 2) {
    const x = w.p[i], z = w.p[i + 1];
    if (i) { // en çok 5 m'lik parçalara böl
      const px0 = w.p[i - 2], pz0 = w.p[i - 1], L = Math.hypot(x - px0, z - pz0), k = Math.max(1, Math.ceil(L / 5));
      for (let q = 1; q <= k; q++) { const xx = lerp(px0, x, q / k), zz = lerp(pz0, z, q / k); inside(xx, zz, 30) ? run.push(xx, zz) : flush(); }
    } else if (inside(x, z, 30)) run.push(x, z);
  }
  flush();
}
const roadIdx = new SegIndex(40); roads.forEach(r => roadIdx.addLine(r.p, r));

const H = new Float32Array(NX * NZ), sd = new Float32Array(NX * NZ);
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i;
  H[k] = dem(x, z);
  const q = coastIdx.near(x, z, 480); sd[k] = (isSea(x, z) ? -1 : 1) * (q ? q.d : 480);
}
blur(H, NX, NZ, 3, 3);
{ const Y = H.slice(); blur(Y, NX, NZ, 9, 2); for (let k = 0; k < H.length; k++) H[k] = lerp(Y[k], H[k], smooth(13, 34, Y[k])); } // sahil düzlüğünde yükseklik gürültüsünü bastır
const beachMask = new Uint8Array(NX * NZ);
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i, d = sd[k];
  const b = beachMask[k] = beachIdx.at(x, z) ? 1 : 0;
  if (d <= 0) { H[k] = -Math.min(9, .25 - d * .075); if (bwIdx.at(x, z)) { H[k] = 1.5; sd[k] = 4; } }
  else {
    const lo = b ? Math.min(2.6, d * .075) : Math.min(2.3, d * .32), hi = b ? .4 + d * .09 : .8 + d * .45;
    H[k] = d < 200 ? lerp(clamp(H[k], lo, Math.max(lo, hi)), Math.max(H[k], lo), smooth(60, 200, d)) : Math.max(H[k], 2);
  }
}
// çarşı ve meydan fotoğraflarda düze yakın; uydu verisi binaları da yükseklik sayıyor
const PR = [[-180, 2.5], [-95, 5], [-30, 8.2], [6, 10.4]];
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i, wx = 1 - smooth(75, 190, Math.abs(x - 40)); if (wx <= 0 || z < -180 || z > 66 || sd[k] < 20) continue;
  let t; if (z <= 6) { let q = 0; while (q < 2 && z > PR[q + 1][0]) q++; t = lerp(PR[q][1], PR[q + 1][1], (z - PR[q][0]) / (PR[q + 1][0] - PR[q][0])); } else t = H[k] - 2.4;
  H[k] = lerp(H[k], t, wx * smooth(-180, -165, z) * (1 - smooth(6, 66, z)));
}
const base = new Grid(X0, Z0, ST, NX, NZ, H.slice()); blur(base.data, NX, NZ, 1, 1);
for (let k = 0; k < H.length; k++) if (sd[k] > 10) H[k] = base.data[k];

/* yol yatağı: enine eğim düzleştirilir */
const carRoad = r => r.w > 2;
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i; if (sd[k] < 2) continue;
  const q = roadIdx.near(x, z, 22, carRoad); if (!q) continue;
  const hw = q.ref.w / 2, t = 1 - smooth(hw + 4, hw + 16, q.d);
  if (t > 0) H[k] = lerp(H[k], Math.max(1.6, base.at(q.x, q.z)), t);
}
const pre = new Grid(X0, Z0, ST, NX, NZ, H.slice());

/* Ezine Çayı */
const river = ways.filter(w => w.t.waterway === 'river').sort((a, b) => b.p.length - a.p.length)[0].p;
const rivIdx = new SegIndex(60); rivIdx.addLine(river, 0);
let rp = []; for (let i = 0; i + 3 < river.length; i += 2) { const L = Math.hypot(river[i + 2] - river[i], river[i + 3] - river[i + 1]), k = Math.ceil(L / 8); for (let q = 0; q < k; q++) rp.push([lerp(river[i], river[i + 2], q / k), lerp(river[i + 1], river[i + 3], q / k)]); }
rp = rp.filter(([x, z]) => inside(x, z, 6)); if (rp[0][1] < rp[rp.length - 1][1]) rp.reverse(); // güneyden denize
let lvl = 1e9; const riv = rp.map(([x, z]) => { const s = isSea(x, z); lvl = Math.min(lvl, Math.max(.02, s ? .02 : pre.at(x, z) - 2.4)); return [x, z, lvl]; });
for (let k = riv.length - 2; k >= 0; k--) riv[k][2] = Math.max(riv[k][2], riv[k + 1][2]);
const rivLvl = (x, z) => { let b = 1e9, y = 0; for (const r of riv) { const d = (r[0] - x) ** 2 + (r[1] - z) ** 2; if (d < b) { b = d; y = r[2]; } } return y; };
/* çayı kesen yollar = köprü */
const crosses = r => { for (let i = 0; i + 3 < r.p.length; i += 2) for (let k = 0; k + 1 < rp.length; k++) { const [ax, az] = [r.p[i], r.p[i + 1]], [bx, bz] = [r.p[i + 2], r.p[i + 3]], [cx, cz] = rp[k], [dx, dz] = rp[k + 1]; if (Math.abs(ax - cx) > 40 || Math.abs(az - cz) > 40) continue; const o = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px); if (o(ax, az, bx, bz, cx, cz) * o(ax, az, bx, bz, dx, dz) < 0 && o(cx, cz, dx, dz, ax, az) * o(cx, cz, dx, dz, bx, bz) < 0) return true; } return false; };
for (const r of roads) r.x = crosses(r);
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i, q = rivIdx.near(x, z, 32); if (!q) continue;
  const rd = roadIdx.near(x, z, 14, r => !r.x && carRoad(r));
  let t = 1 - smooth(13, 27, q.d); if (rd) t *= smooth(rd.ref.w / 2 + 1, rd.ref.w / 2 + 7, rd.d);
  if (t > 0) H[k] = Math.min(H[k], lerp(H[k], rivLvl(x, z) - .7 + smooth(0, 14, q.d) * .5, t));
}
const G = new Grid(X0, Z0, ST, NX, NZ, H);
for (const r of roads) if (r.x) {
  r.y = []; let any = false;
  for (let i = 0; i < r.p.length; i += 2) { const q = rivIdx.near(r.p[i], r.p[i + 1], 30); if (q) { any = true; r.y.push(+(Math.max(pre.at(r.p[i], r.p[i + 1]), rivLvl(r.p[i], r.p[i + 1]) + 2.6) + .15).toFixed(2)); } else r.y.push(null); }
  if (!any) delete r.y;
}
console.log('yol', roads.length, 'köprülü', roads.filter(r => r.y).map(r => r.n || r.c));

/* ---------- Binalar ---------- */
const CX = toX(34.008), CZ = toZ(41.9786), blds = [], bIdx = new PolyIndex(40), bSeg = new SegIndex(40);
for (const w of ways) {
  const t = w.t; if (!t.building || t.building === 'roof' || w.p.length < 8) continue;
  let p = open(w.p); if (!inside(p[0], p[1], 40)) continue;
  let A = polyArea(p); if (Math.abs(A) < 8) continue;
  if (A < 0) { const q = []; for (let i = p.length - 2; i >= 0; i -= 2) q.push(p[i], p[i + 1]); p = q; A = -A; }
  const r = rng(w.id), cx = p.reduce((s, v, i) => i % 2 ? s : s + v, 0) / (p.length / 2), cz = p.reduce((s, v, i) => i % 2 ? s + v : s, 0) / (p.length / 2);
  const d = Math.hypot(cx - CX, cz - CZ), g = G.at(cx, cz), hill = g > 14, n = t.name || '';
  let k = 'ev', f;
  if (t.building === 'mosque' || t.amenity === 'place_of_worship') k = 'cami';
  else if (/Abana Evi/.test(n)) k = 'abanaevi';
  else if (/Hamam/.test(n)) k = 'hamam';
  else if (/Belediye|Kaymakam|Hastane|Lisesi|Okul|Halk Eğitim|İtfaiye|Yüksekokul/.test(n) || /civic|school|hospital|university/.test(t.building)) k = 'resmi';
  else if (t.building === 'commercial' || t.building === 'industrial' || A > 900) k = 'ticari';
  if (+t['building:levels']) f = +t['building:levels'];
  else if (k === 'cami') f = 2; else if (k === 'abanaevi') f = 3; else if (k === 'hamam') f = 1; else if (k === 'resmi') f = A > 250 ? 3 : 2; else if (k === 'ticari') f = A > 900 ? 2 : 2;
  else if (A < 35) f = 1;
  else if (hill) f = A > 110 ? 2 + (r() < .4) : 1 + (r() < .6);
  else if (d < 520) f = A > 90 ? 3 + Math.floor(r() * 2.6) : 2 + (r() < .45);
  else f = A > 170 ? 3 + Math.floor(r() * 2.3) : 2 + (r() < .4);
  if (k === 'ev' && f <= 3 && A > 40 && r() < (d < 650 ? .16 : hill ? .22 : .06)) k = 'ahsap';
  const near = roadIdx.near(cx, cz, 30, q => q.w >= 5);
  const shop = k === 'ev' && f >= 3 && d < 430 && near && near.d < 16 ? 1 : 0;
  // merkezdeki binalar: 2005-2008 fotoğraflarından kat, tür ve renk
  const OZ = [[31, 18, 'ev', 5, 1, '#e4e2d8'], [51, 17, 'ev', 1, 1, '#e8dcc4'], [64, 13, 'ev', 1, 1, '#efe6d2'], [79, 13, 'ev', 1, 1, '#e6d9bd'], [89, 11, 'ev', 1, 1, '#eee4cf'], [100, 10, 'ev', 1, 1, '#e9ddc6'], [49, 27, 'ahsap', 2], [58, 29, 'ahsap', 2], [71, 28, 'ahsap', 2], [92, 27, 'ahsap', 2],
    [-1, -5, 'ev', 4, 1, '#f1f1ee'], [1, -12, 'ev', 4, 1, '#f1f1ee'], [-1, -26, 'ev', 4, 1, '#eef0ee'], [3, -32, 'ev', 4, 1, '#f3f2ee'], [5, -38, 'ev', 4, 1, '#e9ebe9'], [5, -45, 'ev', 3, 1, '#c98473'], [-4, -41, 'ev', 3, 1, '#c98473'], [51, -15, 'resmi', 2, 0, '#f4f3ee'], [66, -14, 'resmi', 2, 0, '#f4f3ee'], [122, -21, 'resmi', 3, 0, '#f6f4ec', 'hatil'], [61, -110, 'resmi', 2, 0, '#f7f7f5'], [-2, -76, 'cami', 2, 0, '#dcc9bf', 'sahil'], [39, 70, 'cami', 2, 0, '#e9d3bd', 'ahsap']].find(o => Math.hypot(o[0] - cx, o[1] - cz) < 2.5);
  if (OZ) { k = OZ[2]; f = OZ[3]; }
  let lo = 1e9, hi = -1e9; for (let i = 0; i < p.length; i += 2) { const h = G.at(p[i], p[i + 1]); lo = Math.min(lo, h); hi = Math.max(hi, h); }
  const b = { p: p.map(v => +v.toFixed(1)), lo: +lo.toFixed(2), b: +Math.min(hi, lo + 2.6).toFixed(2), f, k, a: Math.round(A), s: Math.floor(r() * 1e6) };
  if (n) b.n = n; if (OZ ? OZ[4] : shop) b.d = 1; if (OZ?.[5]) b.c = OZ[5]; if (OZ?.[6]) b.m = OZ[6]; blds.push(b); bIdx.add(b.p, b); bSeg.addLine(b.p, b, true);
}
console.log('bina', blds.length, blds.reduce((o, b) => (o[b.k] = (o[b.k] || 0) + 1, o), {}));

/* ---------- Arazi örtüsü ---------- 0 çayır,1 orman,2 plaj,3 yerleşim,4 park,5 taş,6 çakıl(çay),7 mezarlık,8 saha */
const C = new Uint8Array(NX * NZ);
const paint = (list, v) => { for (const p of list) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); } for (let j = Math.max(0, Math.ceil((b - Z0) / ST)); j <= Math.min(NZ - 1, (d - Z0) / ST); j++) for (let i = Math.max(0, Math.ceil((a - X0) / ST)); i <= Math.min(NX - 1, (c - X0) / ST); i++) if (inPoly(p, X0 + i * ST, Z0 + j * ST)) C[j * NX + i] = v; } };
for (let j = 1; j < NZ - 1; j++) for (let i = 1; i < NX - 1; i++) { const k = j * NX + i, sl = Math.hypot(H[k + 1] - H[k - 1], H[k + NX] - H[k - NX]) / (2 * ST); if (H[k] > 22 || sl > .16) C[k] = 1; }
paint(polys(t => t.landuse === 'residential' || t.landuse === 'industrial' || t.landuse === 'construction'), 3);
paint(polys(t => t.landuse === 'forest' || t.natural === 'wood'), 1);
paint(polys(t => t.landuse === 'cemetery'), 7); paint(polys(t => t.leisure === 'park' || t.leisure === 'playground'), 4); paint(polys(t => t.leisure === 'pitch'), 8);
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
  const x = X0 + i * ST, z = Z0 + j * ST, k = j * NX + i;
  if (C[k] < 3 && bSeg.near(x, z, 16)) C[k] = 3;
  if ((C[k] === 3 || C[k] === 0) && Math.hypot(x - CX, z - CZ) < 470 && sd[k] > 40 && H[k] < 24 && (bSeg.near(x, z, 9) || roadIdx.near(x, z, 9, r => r.w >= 5))) C[k] = 9;
  if (beachMask[k]) C[k] = 2; else if (sd[k] < 14) C[k] = sd[k] < 0 ? 2 : (Math.abs(x) < 1000 && z > -260 ? 2 : 5);
  if (bwIdx.at(x, z) || (x > 850 && z < -190 && sd[k] < 26)) C[k] = 5;
  if (MEY(x, z) && z > -180) C[k] = z < -30 && z > -92 ? 4 : 9;
  const q = rivIdx.near(x, z, 24); if (q) C[k] = 6;
}

/* ---------- Ağaçlar ---------- tür: 0 yapraklı,1 çam,2 kavak,3 bahçe/küçük */
const R = rng(2024), trees = [], tg = new Set();
const tryTree = (x, z, ty, gap = 2.6) => {
  if (MEY(x, z)) return;
  if (!inside(x, z, 12)) return; const kk = Math.floor(x / gap) * 100003 + Math.floor(z / gap); if (tg.has(kk)) return;
  if (G.at(x, z) < 1.5) return; const q = roadIdx.near(x, z, 9); if (q && q.d < q.ref.w / 2 + 1.9) return;
  if (bSeg.near(x, z, 2.6) || bIdx.at(x, z)) return; if (rivIdx.near(x, z, 19)) return; tg.add(kk); trees.push([x, z, ty]);
};
for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) {
  const c = C[j * NX + i], x = X0 + i * ST, z = Z0 + j * ST, nz = Math.sin(x * .011) * Math.cos(z * .013) + Math.sin(x * .031 + z * .027) * .5;
  const pr = c === 1 ? .52 + nz * .12 : c === 0 ? .045 + Math.max(0, nz) * .05 : c === 3 ? .075 : c === 4 ? .14 : c === 7 ? .12 : 0;
  if (R() < pr) tryTree(x + R() * ST, z + R() * ST, c === 1 ? (nz + R() * .8 > .55 ? 1 : 0) : c === 7 ? 1 : R() < .5 ? 3 : R() < .3 ? 2 : 0);
}
for (let i = 0; i < rp.length; i++) for (const s of [-1, 1]) if (R() < .4 && i + 1 < rp.length) { const dx = rp[i + 1][0] - rp[i][0], dz = rp[i + 1][1] - rp[i][1], L = Math.hypot(dx, dz), o = s * (22 + R() * 8); tryTree(rp[i][0] - dz / L * o, rp[i][1] + dx / L * o, R() < .5 ? 2 : 0); }
for (const [z, w, e] of [[-35, 0, 0], [-42, 3, 0], [-49, 0, 3], [-74, -1, 0], [-79, 0, 0], [-87, 0, 3], [-66, -1, 0]]) { const ax = 34 - (z + 29) * .039; if (w >= 0) trees.push([ax - 6.6, z, w]); if (e >= 0) trees.push([ax + 6.9, z + 1.5, e]); }
for (const [x, z] of [[-3, -140], [3, -139], [26, -172], [50, -172], [51, -150], [49, -134]]) trees.push([x, z, 0]);
console.log('ağaç', trees.length);

/* ---------- Sokak donanımı ---------- */
const free = (x, z, m) => { if (MEY(x, z)) return false; const q = roadIdx.near(x, z, 10); return !(q && q.d < q.ref.w / 2 + m) && !bSeg.near(x, z, .8) && !bIdx.at(x, z) && G.at(x, z) > 1.2 && !rivIdx.near(x, z, 24); };
const lamps = [], cars = [], signs = [], benches = [], lg = new SegIndex(40), cg = new SegIndex(40), named = {};
for (const r of roads) {
  if (r.w < 4.5) continue; let acc = 10, ac2 = 6, urban = 0;
  for (let i = 0; i + 3 < r.p.length; i += 2) {
    const x = r.p[i], z = r.p[i + 1], dx = r.p[i + 2] - x, dz = r.p[i + 3] - z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L; if (r.y && r.y[i / 2] != null) continue;
    urban = bSeg.near(x, z, 28) ? 1 : 0; acc += L; ac2 += L;
    if (acc > 30 && (urban || r.w >= 8)) { const o = r.w / 2 + 1.1, s = (r.id % 2 ? 1 : -1), lx = x - uz * o * s, lz = z + ux * o * s; if (free(lx, lz, .5) && !lg.near(lx, lz, 18)) { acc = 0; lg.add(lx, lz, lx + .1, lz, 0); lamps.push([lx, lz, Math.atan2(uz * s, -ux * s) ]); } }
    if (urban && ac2 > 7 && r.w <= 7.1 && r.w >= 5 && G.at(x, z) < 30) { if (R() < .34) { const s = R() < .5 ? 1 : -1, o = r.w / 2 + .95, qx = x - uz * o * s, qz = z + ux * o * s, q = roadIdx.near(qx, qz, 9, a => a !== r); if (!MEY(qx, qz) && !(q && q.d < q.ref.w / 2 + 2.6) && !bSeg.near(qx, qz, 1.5) && !cg.near(qx, qz, 5.4) && !lg.near(qx, qz, 2.8) && Math.abs(G.at(qx, qz) - G.at(x, z)) < .5) { ac2 = 0; cg.add(qx, qz, qx + .1, qz, 0); cars.push([qx, qz, Math.atan2(ux, uz) + (R() < .5 ? Math.PI : 0), Math.floor(R() * 8)]); } } }
  }
  if (r.n) (named[r.n] ||= []).push(r);
}
for (const [n, l] of Object.entries(named)) { let last = null; for (const r of l) for (const e of [0, r.p.length - 4]) {
  const x = r.p[e], z = r.p[e + 1], s = e ? -1 : 1, dx = (r.p[e + 2] - x) * (e ? 1 : 1), dz = (r.p[e + 3] - z), L = Math.hypot(dx, dz) || 1, o = r.w / 2 + 1.3;
  for (const f of [1, -1]) { const X = x + dx / L * s * 9 - dz / L * o * f, Zz = z + dz / L * s * 9 + dx / L * o * f; if (last && Math.hypot(last[0] - X, last[1] - Zz) < 170) continue; if (free(X, Zz, .4)) { signs.push([+X.toFixed(1), +Zz.toFixed(1), +Math.atan2(dx, dz).toFixed(2), n]); last = [X, Zz]; } }
} }
for (const t of trees) if (t[2] === 1 && R() < 0) benches.push(t);
/* sahil bankları: kıyıya yakın yaya/servis yolları */
for (const r of roads) if (/footway|pedestrian|cycleway|residential|service|living_street/.test(r.c)) for (let i = 0; i + 3 < r.p.length; i += 12) { const x = r.p[i], z = r.p[i + 1], q = coastIdx.near(x, z, 130); if (!q || r.y) continue; const dx = q.x - x, dz = q.z - z, L = Math.hypot(dx, dz), o = r.w / 2 + 1.4, bx = x + dx / L * o, bz = z + dz / L * o; if (free(bx, bz, .8) && R() < .6) benches.push([+bx.toFixed(1), +bz.toFixed(1), +Math.atan2(dx, dz).toFixed(2)]); }

/* dalgakıran kayaları */
const rocks = [];
const addRocks = (p, closed, step, w) => { const n = p.length; for (let i = 0; i + (closed ? 0 : 3) < n; i += 2) { const x = p[i], z = p[i + 1], X = p[(i + 2) % n], Zz = p[(i + 3) % n], L = Math.hypot(X - x, Zz - z); for (let d = 0; d < L; d += step) rocks.push([x + (X - x) * d / L + (R() - .5) * w, z + (Zz - z) * d / L + (R() - .5) * w, .8 + R() * 1.1]); } };
breakw.forEach(w => { const p = open(w.p); if (inside(p[0], p[1], 60)) { addRocks(p, p.length < w.p.length, 1.8, 2.4); if (p.length < w.p.length) addRocks(p.map((v, i) => { const c = p.reduce((s, q, k) => k % 2 === i % 2 ? s + q : s, 0) / (p.length / 2); return c + (v - c) * .55; }), true, 2, 2); } });
/* liman dış mendireği */
const harbor = polys(t => t.leisure === 'marina')[0] || [];
for (let i = 0; i + 3 < chain.length; i += 2) { const x = chain[i]; if (x > 830 && x < 1420 && chain[i + 1] < -150) { const L = Math.hypot(chain[i + 2] - x, chain[i + 3] - chain[i + 1]); for (let d = 0; d < L; d += 2) rocks.push([lerp(x, chain[i + 2], d / L) + (R() - .5) * 3, lerp(chain[i + 1], chain[i + 3], d / L) + (R() - .5) * 3, .8 + R()]); } }

/* ---------- Uzak arazi ---------- */
const FX0 = -6200, FZ0 = -2600, FS = 80, FNX = 153, FNZ = 98, F = new Float32Array(FNX * FNZ);
for (let j = 0; j < FNZ; j++) for (let i = 0; i < FNX; i++) { const x = FX0 + i * FS, z = FZ0 + j * FS; F[j * FNX + i] = isSea(x, z) ? -8 : Math.max(2.5, (dem(x, z) * 2 + dem(x + 30, z) + dem(x - 30, z) + dem(x, z + 30) + dem(x, z - 30)) / 6); }

/* ---------- Duraklar ---------- */
const nm = els.filter(e => e.tags?.name && !e.tags.highway && (e.lat || e.bounds)).map(e => ({ n: e.tags.name, t: e.tags, x: toX(e.lon ?? (e.bounds.minlon + e.bounds.maxlon) / 2), z: toZ(e.lat ?? (e.bounds.minlat + e.bounds.maxlat) / 2) })).filter(o => inside(o.x, o.z, 40) && !/sınırı|EİH/.test(o.n));
const pois = nm.map(o => ({ n: o.n, x: +o.x.toFixed(1), z: +o.z.toFixed(1), k: o.t.amenity || o.t.shop || o.t.tourism || o.t.leisure || o.t.natural || o.t.place || o.t.historic || o.t.man_made || '' }));

/* ---------- Yaz ---------- */
const yaz = (f, b) => fs.writeFileSync(OUT + f, Buffer.from(b).toString('base64')); // metin: her sunucuda sorunsuz iner
const i16 = (D, s) => { const o = new Int16Array(D.length); for (let i = 0; i < D.length; i++) o[i] = Math.round(D[i] * s); return o; };
yaz('arazi.txt', izgara(i16(H, 50), NX)); yaz('ortu.txt', C); yaz('uzak.txt', izgara(i16(F, 20), FNX));
const tb = new Int16Array(trees.length * 3); trees.forEach((t, i) => { tb[i * 3] = Math.round(t[0] * 10); tb[i * 3 + 1] = Math.round(t[1] * 10); tb[i * 3 + 2] = t[2]; }); yaz('agac.txt', agacKodla(tb));
const r1 = v => +v.toFixed(1);
const lines = o => '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ':' + (Array.isArray(v) && typeof v[0] === 'object' ? '[\n' + v.map(q => JSON.stringify(q)).join(',\n') + '\n]' : JSON.stringify(v))).join(',\n') + '\n}';
fs.writeFileSync(OUT + 'abana.json', lines({
  grid: { x0: X0, z0: Z0, step: ST, nx: NX, nz: NZ, scale: 50 }, far: { x0: FX0, z0: FZ0, step: FS, nx: FNX, nz: FNZ, scale: 20 },
  roads: roads.map(r => ({ n: r.n, c: r.c, w: r.w, p: r.p.map(r1), ...(r.y ? { y: r.y } : {}) })), blds,
  river: riv.map(r => [r1(r[0]), r1(r[1]), +r[2].toFixed(2)]), lamps: lamps.map(l => [r1(l[0]), r1(l[1]), +l[2].toFixed(2)]), cars: cars.map(l => [r1(l[0]), r1(l[1]), +l[2].toFixed(2), l[3]]),
  signs, benches, rocks: rocks.map(l => l.map(r1)), pois, coast: chain.map(r1), parks: polys(t => t.leisure === 'park').filter(p => inside(p[0], p[1])).map(p => p.map(r1)), harbor: harbor.map(r1),
}));
console.log({ lamps: lamps.length, cars: cars.length, signs: signs.length, benches: benches.length, rocks: rocks.length, pois: pois.length });
for (const f of fs.readdirSync(OUT)) console.log(f, (fs.statSync(OUT + f).size / 1024 | 0) + ' KB');
let mx = 0; for (const v of H) mx = Math.max(mx, v); console.log('en yüksek', mx, 'belediye', G.at(CX, CZ), 'köprü yanı', G.at(-560, 180), 'POI', pois.map(p => p.n + '@' + (p.x | 0) + ',' + (p.z | 0)).join(' | '));

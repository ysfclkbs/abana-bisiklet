// Kullanıcı düzenlemeleri: özgün harita verisinin üstüne uygulanan katman (veri/duzen.json).
// { v:1, b:{ anahtar:{sil|p,f,k,d,c,n,h,ds,oz,ct,zy,ak,dv} }, y:{ anahtar:{sil|kp,n,w,c,t} }, c:{ anahtar:{kp,t,h,r} }, a:{ i_j: metre } }   "n…" ile başlayan anahtarlar yeni eklenenlerdir.
import type { Bina, Dunya, Duzen, Yol, Cizgi } from './tipler';
import { giriste } from './giris-yer'; import { benzinde } from './benzin-yer';
import { camda, camYer } from './cam-yer'; import { aptAlani } from './apt-yer';
import { araziUygula, araziDuzlu, type Fark } from './arazi';
import { SegIndex, PolyIndex, polyArea, clamp, rng } from './geo';
export const bosDuzen = (): Duzen => ({ v: 1, b: {}, y: {}, c: {}, a: {} });
const LS = 'abana.duzen', TUR = ['ev', 'ahsap', 'resmi', 'ticari', 'cami', 'hamam', 'abanaevi'], ZEMIN = ['asphalt', 'parke', 'pave', 'dirt'], ALT = ['pencere', 'kapi', 'dukkan', 'tas', 'duz'], CIT_TUR = ['ahsap', 'demir', 'tel', 'duvar', 'cali'], SINIF = /^(primary|secondary|tertiary|unclassified|residential|living_street|service|pedestrian|track|cycleway|footway|path|steps)(_link)?$/;

// dosyadan ya da tarayıcıdan gelen veriyi denetler; bozuk alanları atar
export function temizle(d: any): Duzen {
  const o = bosDuzen(), say = (v: any, a: number, b: number) => Number.isFinite(v) ? clamp(v, a, b) : undefined, nok = (p, m) => Array.isArray(p) && p.length >= m && p.length <= 4000 && p.length % 2 === 0 && p.every(v => Number.isFinite(v) && Math.abs(v) < 9000) ? p : undefined, ad = v => typeof v === 'string' ? v.slice(0, 60) : undefined, koy = (t, k, e) => { for (const q in e) if (e[q] === undefined) delete e[q]; if (Object.keys(e).length) t[k] = e; };
  // ds: { duvar_sıra: { ad, r: renk, t: tente, tn: tente yazısı } }, sıra 2 ve sonrası = özel vitrinin yazıları
  const yz = (v, n) => typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : undefined, dukkan = v => { if (!v || typeof v !== 'object') return undefined; const r = {}; for (const [k, q] of Object.entries<any>(v).slice(0, 80)) if (/^\d{1,3}_\d{1,2}$/.test(k) && q && typeof q === 'object') koy(r, k, { ad: yz(q.ad, 28), tn: yz(q.tn, 40), r: /^#[0-9a-f]{6}$/i.test(q.r) ? q.r : undefined, t: q.t === undefined ? undefined : q.t ? 1 : 0 }); return Object.keys(r).length ? r : undefined; };
  const duvarlar = v => { const r = {}; if (v && typeof v === 'object') for (const [k, q] of Object.entries<any>(v).slice(0, 80)) if (/^\d{1,3}$/.test(k) && ALT.includes(q)) r[k] = q; return Object.keys(r).length ? r : undefined; };
  if (!d || typeof d !== 'object') return o;
  for (const [k, e] of Object.entries<any>(d.b || {})) { if (!e || typeof e !== 'object') continue; const y = k[0] === 'n', p = nok(e.p, 6); if (y && !p) continue; koy(o.b, k, { sil: e.sil && !y ? 1 : undefined, p, f: Number.isFinite(e.f) ? Math.round(clamp(e.f, 1, 20)) : undefined, k: TUR.includes(e.k) ? e.k : undefined, d: e.d === undefined ? undefined : e.d ? 1 : 0, c: e.c === '' || /^#[0-9a-f]{6}$/i.test(e.c) ? e.c : undefined, n: ad(e.n), h: say(e.h, 2.2, 7), ds: dukkan(e.ds), oz: e.oz === 0 ? 0 : undefined, ct: e.ct === undefined ? undefined : e.ct ? 1 : 0, zy: say(e.zy, -6, 6) || undefined, ak: ALT.includes(e.ak) ? e.ak : undefined, dv: duvarlar(e.dv) }); }
  for (const [k, e] of Object.entries<any>(d.y || {})) { if (!e || typeof e !== 'object') continue; const y = k[0] === 'n', kp = nok(e.kp, 4); if (y && !kp) continue; koy(o.y, k, { sil: e.sil && !y ? 1 : undefined, kp, n: ad(e.n), w: say(e.w, 1, 20), c: SINIF.test(e.c) ? e.c : undefined, t: ZEMIN.includes(e.t) ? e.t : undefined }); }
  // çitler
  for (const [k, e] of Object.entries<any>(d.c || {})) { const kp = e && k[0] === 'n' ? nok(e.kp, 4) : undefined; if (kp) koy(o.c, k, { kp, t: CIT_TUR.includes(e.t) ? e.t : 'ahsap', h: say(e.h, .3, 4), r: /^#[0-9a-f]{6}$/i.test(e.r) ? e.r : undefined }); }
  // arazi farkları
  for (const [k, e] of Object.entries<any>(d.a || {})) if (/^\d{1,3}_\d{1,3}$/.test(k) && Number.isFinite(e) && e) o.a[k] = clamp(e, -60, 60);
  return o;
}
// Düzenleme yalnızca bilgisayardaki oyunda açıktır; internetteki sitede herkes dosyadaki haritayı görür
export const yerel = /^(localhost|127\.|\[::1\])/.test(location.hostname);
export const taslak = () => { try { return localStorage.getItem(LS); } catch { return null; } };
export async function duzenOku() {
  if (yerel) try { const t = localStorage.getItem(LS); if (t) return temizle(JSON.parse(t)); } catch { /* bozuk taslak: dosyaya dön */ }
  try { const r = await fetch('veri/duzen.json', { cache: 'no-cache' }); if (r.ok) return temizle(await r.json()); } catch { /* dosya yok ya da bozuk */ }
  return bosDuzen();
}
// Bilgisayardaki sunucu varsa dosyaya, yoksa bu tarayıcıya yazar. 'dosya' | 'tarayici' | null döner.
export async function duzenYaz(d) {
  const t = JSON.stringify(d);
  if (/^(localhost|127\.)/.test(location.hostname)) try { const r = await fetch('duzen', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: t }); if (r.ok) { try { localStorage.removeItem(LS); } catch { /* erişim yok */ } return 'dosya'; } } catch { /* sunucu kapalı */ }
  try { localStorage.setItem(LS, t); return 'tarayici'; } catch { return null; }
}
export const taslakSil = () => { try { localStorage.removeItem(LS); } catch { /* erişim yok */ } };

export const kutu = (p, m = 0) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); } return [a - m, b - m, c + m, d + m]; };
// kontrol noktalarından araziye oturacak sıklıkta yol çizgisi
export function siklastir(kp, ad = 2.5) { const o = [kp[0], kp[1]]; for (let i = 0; i + 3 < kp.length; i += 2) { const L = Math.hypot(kp[i + 2] - kp[i], kp[i + 3] - kp[i + 1]), n = Math.max(1, Math.ceil(L / ad)); if (L < .05) continue; for (let k = 1; k <= n; k++) o.push(+(kp[i] + (kp[i + 2] - kp[i]) * k / n).toFixed(2), +(kp[i + 1] + (kp[i + 3] - kp[i + 1]) * k / n).toFixed(2)); } return o; }
export function sadelestir(p, e = .6) { const n = p.length / 2, tut = new Uint8Array(n); tut[0] = tut[n - 1] = 1; const y = [[0, n - 1]]; while (y.length) { const [a, b] = y.pop(); let m = e, k = -1; const x0 = p[a * 2], z0 = p[a * 2 + 1], dx = p[b * 2] - x0, dz = p[b * 2 + 1] - z0, L = dx * dx + dz * dz || 1e-9; for (let i = a + 1; i < b; i++) { const t = clamp(((p[i * 2] - x0) * dx + (p[i * 2 + 1] - z0) * dz) / L, 0, 1), d = Math.hypot(p[i * 2] - x0 - dx * t, p[i * 2 + 1] - z0 - dz * t); if (d > m) { m = d; k = i; } } if (k > 0) { tut[k] = 1; y.push([a, k], [k, b]); } } const o = []; for (let i = 0; i < n; i++) if (tut[i]) o.push(p[i * 2], p[i * 2 + 1]); return o; }

const tohum = k => { let h = 7; for (const c of k) h = Math.imul(h, 31) + c.charCodeAt(0) >>> 0; return Math.floor(rng(h)() * 1e6); };
const bAn = b => b.p[0] + '_' + b.p[1], yAn = r => [r.p[0], r.p[1], r.p[r.p.length - 2], r.p[r.p.length - 1], r.p.length].join('_');
function zemineOtur(D: Dunya, b) { delete b.sabitT; let lo = 1e9, hi = -1e9; for (let i = 0; i < b.p.length; i += 2) { const h = D.G.at(b.p[i], b.p[i + 1]); lo = Math.min(lo, h); hi = Math.max(hi, h); } b.lo = lo; b.b = Math.min(hi, lo + 2.6); b.a = Math.round(Math.abs(polyArea(b.p))); }

// Düzeni canlı veriye uygular. Yalnızca kaydı değişen nesnelere dokunur ve onları döndürür:
// { b:[{eski,yeni}], y:[{eski,yeni}], sekil } – eski/yeni: taban ya da yol çizgisi
export function uygula(D: Dunya, dz) {
  const sabit = new Map(D.blds.filter(b => b.sabitT !== undefined && b.key).map(b => [b.key!, { t: b.sabitT!, zy: b.zy || 0, p: b.p.join() }]));
  if (!D.asil) {
    const kat = (l, an) => { const m = new Map; for (const o of l) { let k = an(o), i = 2; while (m.has(k)) k = an(o) + '~' + i++; o.key = k; m.set(k, { o: { ...o }, c: o, son: '', var: true }); } return m; };
    D.asil = { b: kat(D.blds, bAn), y: kat(D.roads, yAn), lamps: D.lamps, cars: D.cars, signs: D.signs }; D.yon = Math.sign(polyArea(D.blds[0].p)) || 1;
    const ix = new SegIndex(40); D.roads.forEach(r => ix.addLine(r.p, r)); D.asil.tab = D.signs.map(s => ix.near(s[0], s[1], 20, r => r.n === s[3])?.ref);
  }
  const cs = JSON.stringify(dz.c || {}), de: { b: any[]; y: any[]; sekil: boolean; c: boolean; a: Fark | null } = { b: [], y: [], sekil: false, c: cs !== (D.citSon ?? '{}'), a: araziUygula(D, dz.a || {}) }; D.citSon = cs; D.citler = Object.entries<any>(dz.c || {}).map(([key, e]) => ({ ...e, key }));
  const tur = (ad, kur) => {
    const A = D.asil[ad]; for (const k of Object.keys(dz[ad])) if (!A.has(k) && k[0] === 'n') A.set(k, { o: null, c: { key: k }, son: '', var: false });
    for (const [k, a] of A) {
      const e = dz[ad][k], s = e ? JSON.stringify(e) : ''; if (s === a.son) continue; const eski = a.var ? a.c.p : null; for (const q in a.c) delete a.c[q]; if (a.o) Object.assign(a.c, a.o); a.c.key = k; a.son = s;
      a.var = a.o ? !e?.sil : !!e; if (a.var && e) kur(a.c, e, k); const yeni = a.var ? a.c.p : null; if (!eski || !yeni || eski.join() !== yeni.join()) de.sekil = true; de[ad].push({ eski, yeni, k });
    }
    return [...A.values()].filter(a => a.var).map(a => a.c);
  };
  D.blds = tur('b', (b, e, k) => { if (!b.p) Object.assign(b, { f: 3, k: 'ev', s: tohum(k) }); const { c, n, ...q } = e; Object.assign(b, q); if (e.p) { if (Math.sign(polyArea(b.p)) !== D.yon) { const t = []; for (let i = b.p.length - 2; i >= 0; i -= 2) t.push(b.p[i], b.p[i + 1]); b.p = t; } zemineOtur(D, b); } if (e.k) delete b.m; if (c === '') delete b.c; else if (c) b.c = c; if (n === '') delete b.n; else if (n) b.n = n; });
  zeminler(D, dz, de); D.roads = tur('y', (r, e) => { if (!r.p) Object.assign(r, { n: '', c: 'residential', w: 5.5 }); const { kp, ...q } = e; Object.assign(r, q); if (kp) { r.p = siklastir(kp); delete r.y; } });
  // yeri ve zemini değişmeyen binanın sabit tabanı kat, renk gibi değişikliklerde korunur; elle verilen yükseklik farkı eklenir
  for (const b of D.blds) { const q = b.key ? sabit.get(b.key) : null; if (!q || q.p !== b.p.join()) continue; const k = kutu(b.p), z = de.a?.kutu; if (z && k[0] < z[2] && k[2] > z[0] && k[1] < z[3] && k[3] > z[1]) continue; b.sabitT = q.t + (b.zy || 0) - q.zy; }
  if (de.b.length || de.y.length) cevre(D);
  return de;
}
// zemini değişen binaları yeni araziye oturtur; zemini özgün olanlar haritadaki yüksekliğine döner
function zeminler(D: Dunya, dz, de) {
  if (!D.araziSon?.size && !de.a) return; const [x0, z0, x1, z1] = de.a?.kutu || [1e9, 1e9, -1e9, -1e9], var_ = new Set(de.b.map(q => q.k));
  for (const [k, a] of D.asil.b) { if (!a.var) continue; const b = a.c, q = kutu(b.p, 8), yakin = q[0] < x1 && q[2] > x0 && q[1] < z1 && q[3] > z0; if (!yakin && !var_.has(k)) continue;
    if (a.o && !dz.b[k]?.p) { b.lo = a.o.lo; b.b = a.o.b; let d = false; for (let i = 0; i < b.p.length; i += 2) d ||= araziDuzlu(D, b.p[i], b.p[i + 1]); if (d) zemineOtur(D, b); } else zemineOtur(D, b);
    if (!var_.has(k)) de.b.push({ eski: b.p, yeni: b.p, k }); }
}
/** Elle çizilmiş yolların başka bir yolun ucuna 1,8 m'den yakın kalmış uçlarını o uca getirir (kaçık çizilmiş eski yollar için) */
export function uclariBagla(D: Dunya, dz: Duzen, pay = 1.8) {
  const U: { k: string; p: Cizgi; i: number; elle: boolean }[] = [], al = (k: string, p: Cizgi, elle: boolean) => U.push({ k, p, i: 0, elle }, { k, p, i: p.length - 2, elle });
  D.roads.forEach((r, i) => { const k = yAn(r), e = dz.y[k]; if (!e?.sil && !e?.kp) al(k + '#' + i, r.p, false); }); for (const [k, e] of Object.entries(dz.y)) if (e.kp && !e.sil) al(k, e.kp, k[0] === 'n');
  let say = 0; for (const u of U) { if (!u.elle) continue; let en = pay, s: typeof u | null = null; for (const v of U) { if (v.k === u.k) continue; const d = Math.hypot(v.p[v.i] - u.p[u.i], v.p[v.i + 1] - u.p[u.i + 1]); if (d < 1e-6) { s = null; break; } if (d < en) { en = d; s = v; } } if (s && Math.hypot(u.p[u.i] - u.p[u.i ? 0 : u.p.length - 2], u.p[u.i + 1] - u.p[u.i ? 1 : u.p.length - 1]) > pay * 2) { u.p[u.i] = +s.p[s.i].toFixed(2); u.p[u.i + 1] = +s.p[s.i + 1].toFixed(2); say++; } }
  return say;
}
// Lamba, araç ve tabelaları değişen yol ve binalara göre ayıklar
function cevre(D: Dunya) {
  const A = D.asil, iz = new SegIndex(40), bi = new PolyIndex(40), yi = new SegIndex(40); let var_ = false; D.degisen = { kutu: [], bi, bs: new SegIndex(40), yi: new SegIndex(40) };
  for (const a of A.b.values()) if (a.son && a.var) { const e = JSON.parse(a.son); if (!e.p) continue; var_ = true; iz.addLine(a.c.p, 0, true); D.degisen.bs.addLine(a.c.p, 0, true); D.degisen.kutu.push(kutu(a.c.p, 3)); }
  for (const a of A.y.values()) if (a.son) { const e = JSON.parse(a.son); if (!e.sil && !e.kp && !e.w) continue; var_ = true; if (a.o) iz.addLine(a.o.p, 0); if (a.var) { iz.addLine(a.c.p, 0); D.degisen.yi.addLine(a.c.p, a.c); D.degisen.kutu.push(kutu(a.c.p, a.c.w)); } }
  { const y = camYer(D, true); if (y) D.degisen.kutu.push(y.kutu); }
  for (const b of D.blds) bi.add(b.p, b); for (const r of D.roads) yi.addLine(r.p, r);
  const kalir = (x, z, m) => { if (!iz.near(x, z, 16)) return true; if (bi.at(x, z)) return false; const q = yi.near(x, z, 14); return !!q && q.d > q.ref.w / 2 + m && q.d < q.ref.w / 2 + 3.2; };
  D.lamps = var_ ? A.lamps.filter(l => kalir(l[0], l[1], .3)) : A.lamps; D.cars = var_ ? A.cars.filter(c => kalir(c[0], c[1], .1)) : A.cars;
  D.signs = A.signs.flatMap((s, i) => { const r = A.tab[i]; return !r ? [s] : !D.roads.includes(r) || !r.n ? [] : [[s[0], s[1], s[2], r.n]]; });
  for (const [k, a] of A.y) if (k[0] === 'n' && a.var && a.c.n) { const p = a.c.p, i = Math.min(4, p.length - 4) & ~1, dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], L = Math.hypot(dx, dz) || 1, o = a.c.w / 2 + 1.1; D.signs.push([p[i] - dz / L * o, p[i + 1] + dx / L * o, Math.atan2(dx, dz), a.c.n]); }
  // yolun (ya da kavşakta öteki yolun) üstüne düşen sokak tabelası en yakın boş kaldırıma alınır
  const EN = [...new Set(D.roads.map(r => r.w))], yolda = (x: number, z: number, m: number) => EN.some(w => yi.near(x, z, w / 2 + m, r => r.w === w));
  D.signs = D.signs.map(s => { if (!yolda(s[0], s[1], .1)) return s; for (let R = .5; R < 13; R += .5) for (let i = 0; i < 24; i++) { const a = s[2] + i * Math.PI / 12, x = s[0] + Math.sin(a) * R, z = s[1] + Math.cos(a) * R; if (!yolda(x, z, .55) && !bi.at(x, z)) return [x, z, s[2], s[3]] as typeof s; } return s; });
}
// değişen yol ve binaların üstünde kalan ağaç mı
export const agacTest = D => { const g = D.degisen; return (x, z) => { if (g.bi.at(x, z) || g.bs.near(x, z, 1.6) || giriste(D, x, z, true) || benzinde(D, x, z) || camda(D, x, z, true) || aptAlani(D, x, z, true)) return true; const q = g.yi.near(x, z, 12); return !!q && q.d < q.ref.w / 2 + 1.4; }; };
// Arama ızgaraları; meydan gibi sabit engeller korunur, sabitEkle ile geri konur
export function indeks(D: Dunya) {
  D.sabit = D.bSeg ? D.bSeg.s.filter(s => s[4].solid && !s[4].arac) : [];
  D.roadIdx = new SegIndex(40); for (const r of D.roads) for (let i = 0; i + 3 < r.p.length; i += 2) D.roadIdx.add(r.p[i], r.p[i + 1], r.p[i + 2], r.p[i + 3], { r, i });
  D.bIdx = new PolyIndex(40); D.bSeg = new SegIndex(40); for (const b of D.blds) { D.bIdx.add(b.p, b); D.bSeg.addLine(b.p, b, true); }
}
export function sabitEkle(D: Dunya) { for (const s of D.sabit) D.bSeg.add(s[0], s[1], s[2], s[3], s[4]); D.sabit = []; }

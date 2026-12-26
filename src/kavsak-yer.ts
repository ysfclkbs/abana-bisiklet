// İnönü Caddesi kavşağının (iki gidiş yolu, dönüş yolu ve sahile inen sokak) adaları, kaldırımları ve asfaltla dolan boşlukları.
// Hepsi yol çizgilerinden hesaplanır: yollar düzenlenince kendiliğinden uyar, yollardan biri silinirse kavşak eski hâline döner.
import type { Dunya, Yol } from './tipler';
import { KOT, meydancikta } from './meydancik-yer';
import { girisAlan, YOLKOT } from './giris-yer';
import { benzinde } from './benzin-yer';
import { tabanBul } from './taban';
export type N2 = [number, number];
export interface Sutun { m: N2; n: N2; h: number; }
/** p: bordürün dış çizgisi (kapalı), o: ortası, h: içteki çimin kabarıklığı, beyaz: bordür yalnız beyaz; kol: uzun adalarda orta çizgi, yan yön ve yarı en; k: sınır kutusu */
export interface Ada { ad: 'yuvarlak' | 'buyuk' | 'kucuk' | 'bati' | 'dogu' | 'cali'; p: N2[]; o: N2; h: number; beyaz: boolean; kol?: Sutun[]; /** çim yerine taş döşeli, bas ucu eski kaldırıma bitişik */ tas?: boolean; k: number[]; }
/** kenar: yolun kenarı, dis: bordür, ic: arka kenar (aynı sırada) */
export interface Yaya { ad: 'burun' | 'arsa' | 'evler'; kenar: N2[]; dis: N2[]; ic: N2[]; /** kaldırımla bina arasında kalan döşenmiş yer */ ici?: { p: N2[]; k: number[] }; k: number[]; }
export interface Kavsak { ada: Ada[]; yaya: Yaya[]; /** asfaltla dolan yerler: yol orta çizgileriyle çevrili alanlar */ alan: { p: N2[]; k: number[] }[]; /** çalılı refüjün ucunda iki yolun birleştiği asfalt */ birles: { p: N2[]; k: number[] }[]; /** yuvarlanan köşeyle yol arasında kalan kamalar */ kama: N2[][]; /** caddenin iki gidişinin kavşak içinde kalan orta çizgileri */ cizgi: N2[][]; /** en yakın yol kenarına uzaklık; yolun içinde eksi */ f(x: number, z: number): number; }
const KUZEY = '-140.2_93.5_-592.8_155.1_198', GUNEY = '-592.8_155.1_-140.2_93.5_200', DONUS = '-180.7_97.6_-167.6_95.6_74', BAG = '-205.7_113.6_-189.7_137.6_22', SAHIL = '104.2_190.6_-140.2_93.5_240', CALI = 'n33';
/** bordürün yol kenarından içerisi, kaldırımın eni, batı refüjünün boyu, yol ortasından geçen aracın doğu adasına payı */
const PAY = .1, YAYA = 2.2, REFUJ = 118, ARACPAY = 1.65;
const kutu = (l: N2[], e = 0) => [Math.min(...l.map(p => p[0])) - e, Math.min(...l.map(p => p[1])) - e, Math.max(...l.map(p => p[0])) + e, Math.max(...l.map(p => p[1])) + e];
const nok = (r: Yol): N2[] => Array.from({ length: r.p.length / 2 }, (_, i) => [r.p[i * 2], r.p[i * 2 + 1]]);
const uz = (a: N2, b: N2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const icinde = (p: N2[], k: number[], x: number, z: number) => { if (x < k[0] || z < k[1] || x > k[2] || z > k[3]) return false; let v = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) v = !v; } return v; };
/** çizgideki en yakın yer: uzaklık, nokta sırası, yer */
const yakin = (l: N2[], x: number, z: number) => { let d = 1e9, i = 0, q: N2 = l[0]; for (let k = 0; k + 1 < l.length; k++) { const [a, b] = [l[k], l[k + 1]], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), X = a[0] + dx * t, Z = a[1] + dz * t, e = Math.hypot(x - X, z - Z); if (e < d) { d = e; i = k; q = [X, Z]; } } return { d, i, q }; };
/** Çizgiyi sık aralıkla örnekler; yönler köşelerde yumuşar */
const ornek = (l: N2[], ara = .5) => {
  const o: { p: N2; t: N2 }[] = [], yon = (a: N2, b: N2): N2 => { const L = uz(a, b) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; }, kose = l.map((_, i): N2 => { const a = yon(l[Math.max(0, i - 1)], l[Math.max(1, i)]), b = yon(l[Math.min(l.length - 2, i)], l[Math.min(l.length - 1, i + 1)]), L = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1; return [(a[0] + b[0]) / L, (a[1] + b[1]) / L]; });
  for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i], l[i + 1]], n = Math.max(1, Math.round(uz(a, b) / ara)); for (let q = 0; q < n + (i + 2 === l.length ? 1 : 0); q++) { const t = q / n, x = kose[i][0] + (kose[i + 1][0] - kose[i][0]) * t, z = kose[i][1] + (kose[i + 1][1] - kose[i][1]) * t, L = Math.hypot(x, z) || 1; o.push({ p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], t: [x / L, z / L] }); } } return o;
};
/** çizginin ilk boy metresi */
const kes = (l: N2[], boy: number) => { const o: N2[] = [l[0]]; let s = 0; for (let i = 1; i < l.length; i++) { const d = uz(l[i], l[i - 1]); if (s + d > boy) { const t = (boy - s) / d; o.push([l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t]); break; } s += d; o.push(l[i]); } return o; };
const ters = <X>(l: X[]) => [...l].reverse();

/** Kutudaki yolların en yakın kenarına uzaklık veren işlev; yolun içinde eksi */
function kenarF(D: Dunya, x0: number, z0: number, x1: number, z1: number) {
  const seg: number[][] = []; for (const r of D.roads) if (r.w > 2) for (let i = 0; i + 3 < r.p.length; i += 2) { const p = r.p; if (Math.max(p[i], p[i + 2]) > x0 && Math.min(p[i], p[i + 2]) < x1 && Math.max(p[i + 1], p[i + 3]) > z0 && Math.min(p[i + 1], p[i + 3]) < z1) seg.push([p[i], p[i + 1], p[i + 2] - p[i], p[i + 3] - p[i + 1], r.w / 2]); }
  return (x: number, z: number) => { let e = 1e9; for (const [a, b, dx, dz, w] of seg) { const t = Math.min(1, Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x - a - dx * t, z - b - dz * t) - w; if (d < e) e = d; } return e; };
}
/** Ada ucu: baştan t metredeki yerin, h yarı enli yuvarlak uçtaki en çarpanı */
const yuvar = (t: number, h: number) => t >= h ? 1 : Math.sqrt(Math.max(0, 1 - (1 - t / h) ** 2));
const cevre = (k: Sutun[]) => [...k.map((q): N2 => [q.m[0] - q.n[0] * q.h, q.m[1] - q.n[1] * q.h]), ...ters(k).map((q): N2 => [q.m[0] + q.n[0] * q.h, q.m[1] + q.n[1] * q.h])];
/** Ortası çalılı refüjün doğu ucu: iki yanındaki kaldırımları birleştiren, burnu yuvarlak döşeli ada */
function caliUcu(D: Dunya): { ada: Ada; birles: N2[] } | null {
  const c = D.citler?.find(c => c.key === CALI), n = c?.kp.length || 0; if (!c || n < 4) return null; const e: N2 = [c.kp[n - 2], c.kp[n - 1]], L = Math.hypot(e[0] - c.kp[n - 4], e[1] - c.kp[n - 3]) || 1, u: N2 = [(e[0] - c.kp[n - 4]) / L, (e[1] - c.kp[n - 3]) / L], v: N2 = [-u[1], u[0]], f = kenarF(D, e[0] - 30, e[1] - 30, e[0] + 30, e[1] + 30), k: Sutun[] = [], s = [0], o: N2 = [...e]; for (let i = 0; i < 9 / .35; i++) { o[0] -= u[0] * .35; o[1] -= u[1] * .35; }
  for (let t = 0; t < 26; t += .35) { const m: N2 = k.length ? [k[k.length - 1].m[0] + u[0] * .35, k[k.length - 1].m[1] + u[1] * .35] : [o[0], o[1]], bul = (y: number) => { let d = 0; while (d < 6 && f(m[0] + v[0] * d * y, m[1] + v[1] * d * y) > .04) d += .04; return d; }; if (f(...m) < .1) break; const a = bul(1), b = bul(-1), h = (a + b) / 2 - .06; if (a > 5.9 || b > 5.9 || h < .5) break; const q: N2 = [m[0] + v[0] * (a - b) / 2, m[1] + v[1] * (a - b) / 2]; if (k.length) s.push(s[s.length - 1] + uz(k[k.length - 1].m, q)); k.push({ m: q, n: v, h }); }
  const B = s[s.length - 1]; if (B < 6) return null; const R = 1.5, uc = k[k.length - 1].m; { let i = k.length - 1; while (i && s[i] > B - R - .3) i--; const c = k[i]; for (let j = i + 1; j < k.length; j++) k[j] = { m: [c.m[0] + u[0] * (s[j] - s[i]), c.m[1] + u[1] * (s[j] - s[i])], n: v, h: c.h }; } for (const t of [.5, .25, .1, .03, 0].map(q => q * R)) { let i = 0; while (i + 2 < k.length && s[i + 1] < B - t) i++; const q = (B - t - s[i]) / (s[i + 1] - s[i] || 1); k.push({ m: [k[i].m[0] + (k[i + 1].m[0] - k[i].m[0]) * q, k[i].m[1] + (k[i + 1].m[1] - k[i].m[1]) * q], n: v, h: k[i].h }); s.push(B - t); }
  const l = k.map((q, i) => ({ ...q, s: s[i] })).sort((a, b) => a.s - b.s).filter((q, i, l) => !i || q.s - l[i - 1].s > .01).map(q => ({ m: q.m, n: q.n, h: Math.max(.05, q.h * yuvar(B - q.s, R)) })), p = cevre(l), W = 4.5; return { ada: { ad: 'cali', p, o: l[l.length >> 1].m, h: 0, beyaz: false, kol: l, tas: true, k: kutu(p) }, birles: [[-4, -W], [16, -W], [16, W], [-4, W]].map(([a, b]): N2 => [uc[0] + u[0] * a + v[0] * b, uc[1] + u[1] * a + v[1] * b]) };
}
function kur(D: Dunya): Kavsak | null {
  const bul = (k: string) => D.roads.find(r => r.key === k), rk = bul(KUZEY), rg = bul(GUNEY), rd = bul(DONUS), rb = bul(BAG), rs = bul(SAHIL); if (!rk || !rg || !rd || !rb || !rs) return null;
  const K = nok(rk), S = nok(rg), T = nok(rd), B = nok(rb), Y = nok(rs), A0 = T[0], A1 = T[T.length - 1], son = K[0]; if (uz(S[S.length - 1], son) > 3 || uz(Y[Y.length - 1], son) > 3 || yakin(K, ...A0).d > 2 || yakin(K, ...A1).d > 2) return null;
  const w = (r: Yol) => r.w / 2, f = kenarF(D, A0[0] - 60, A0[1] - 30, son[0] + 30, A0[1] + 75);
  // dönüş yolunun güney gidişini kestiği iki yer (iB batıda, iD doğuda) ve iki kolun buluştuğu en uç
  const gd = T.map(p => yakin(S, ...p).d), uc = gd.indexOf(Math.max(...gd)); if (uc < 3 || uc > T.length - 4) return null; let iB = 0, iD = T.length - 1; gd.forEach((d, i) => { if (i < uc && d < gd[iB]) iB = i; if (i > uc && d < gd[iD]) iD = i; });
  const gB = yakin(S, ...T[iB]).i, gD = yakin(S, ...T[iD]).i, gS = yakin(S, ...B[0]).i, kB = yakin(K, ...A0).i, kD = yakin(K, ...A1).i, dS = yakin(T, ...B[B.length - 1]).i; if (gS >= gB || gB >= gD || kD >= kB) return null;
  const K0 = yakin(K, ...A0).q, K1 = yakin(K, ...A1).q, kama: N2[][] = [];
  /** Yol kenarlarını izleyen, köşeleri r yarıçapla yuvarlanmış çizgi. q: içeride kalan bir nokta; sinir: verilirse bu çizginin öbür yanı alınmaz */
  const hat = (l: { p: N2[]; w: number }[], q: N2, r: number, kapali: boolean, sinir?: N2[]) => {
    const taraf = (x: number, z: number) => { const { i } = yakin(sinir!, x, z), [a, b] = [sinir![i], sinir![i + 1]]; return Math.sign((b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0])); }, ty = sinir ? taraf(...q) : 0;
    const o: { c: N2; n: N2 }[] = [], ic = r - PAY, p: N2[] = [], n: N2[] = [];
    for (const { p, w } of l) { const s = ornek(p); let e = 0; s.forEach((a, i) => { if (uz(a.p, q) < uz(s[e].p, q)) e = i; }); const y = Math.sign(-s[e].t[1] * (q[0] - s[e].p[0]) + s[e].t[0] * (q[1] - s[e].p[1])) || 1; for (const a of s) { const n: N2 = [-a.t[1] * y, a.t[0] * y], c: N2 = [a.p[0] + n[0] * (w + r), a.p[1] + n[1] * (w + r)]; if (f(...c) > r - .05 && (!sinir || taraf(...c) === ty)) o.push({ c, n }); } }
    o.forEach((a, i) => {
      p.push([a.c[0] - a.n[0] * ic, a.c[1] - a.n[1] * ic]); n.push(a.n); const b = o[i + 1] || (kapali ? o[0] : null); if (!b) return; const h = Math.atan2(a.n[1], a.n[0]); let e = Math.atan2(b.n[1], b.n[0]) - h; e -= Math.round(e / 2 / Math.PI) * 2 * Math.PI; if (Math.abs(e) < .16) return;
      const m = Math.ceil(Math.abs(e) / .16), yay: N2[] = [p[p.length - 1]]; for (let k = 1; k < m; k++) { const t = k / m, g: N2 = [Math.cos(h + e * t), Math.sin(h + e * t)], P: N2 = [a.c[0] + (b.c[0] - a.c[0]) * t - g[0] * ic, a.c[1] + (b.c[1] - a.c[1]) * t - g[1] * ic]; p.push(P); n.push(g); yay.push(P); }
      if (kapali) return; yay.push([b.c[0] - b.n[0] * ic, b.c[1] - b.n[1] * ic]); const g = [Math.cos(h + e / 2), Math.sin(h + e / 2)], R = Math.min(r / Math.max(.3, Math.cos(e / 2)), r * 2.4) + .9; kama.push([[(a.c[0] + b.c[0]) / 2 - g[0] * R, (a.c[1] + b.c[1]) / 2 - g[1] * R], ...yay]);
    }); return { p, n };
  };
  const ada: Ada[] = [], ekle = (ad: Ada['ad'], p: N2[], h: number, beyaz: boolean, kol?: Sutun[], o?: N2) => { if (p.length > 5) ada.push({ ad, p, h, beyaz, kol, o: o || [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length], k: kutu(p) }); }, ort = (...l: N2[]): N2 => [l.reduce((a, q) => a + q[0], 0) / l.length, l.reduce((a, q) => a + q[1], 0) / l.length], gor = (a: number, b: number) => S.slice(Math.max(0, a), b + 1);
  // ortadaki yuvarlak ada: iki gidişin arasında, dönüş yolunun iki kolunun ortasında
  { const a = yakin(K, ...ort(A0, A1)).q, b = yakin(S, ...a).q, d = uz(a, b), t = (w(rk) + (d - w(rk) - w(rg)) / 2) / d, o: N2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], R = 2.3; if (d - w(rk) - w(rg) > 1.5) ekle('yuvarlak', Array.from({ length: 36 }, (_, i): N2 => [o[0] + Math.cos(i * Math.PI / 18) * R, o[1] + Math.sin(i * Math.PI / 18) * R]), .1, true, undefined, o); }
  // dönüş yolunun iki kolu arasındaki büyük ada ve bağlantı yolunun yanındaki küçük ada
  ekle('buyuk', hat([{ p: gor(gB, gD + 1), w: w(rg) }, { p: ters(T.slice(uc, iD + 1)), w: w(rd) }, { p: ters(T.slice(iB, uc + 1)), w: w(rd) }], ort(T[iB], T[iD], T[Math.round(iB + (uc - iB) * .4)]), 1.1, true).p, .28, false);
  ekle('kucuk', hat([{ p: gor(gS, gB + 1), w: w(rg) }, { p: T.slice(iB, dS + 1), w: w(rd) }, { p: ters(B), w: w(rb) }], ort(B[0], B[B.length - 1], T[iB]), 1, true, B).p, .18, false);
  /** iki gidiş arasındaki uzun ada: kuzey yolu boyunca sütunlar. en: aralıktan [ortanın yeri, yarı en] */
  const uzun = (l: N2[], en: (d: number) => [number, number], boy: number) => {
    const k: Sutun[] = [], s = [0]; for (const a of ornek(l)) { const b = yakin(S, ...a.p).q, d = uz(a.p, b), n: N2 = [(b[0] - a.p[0]) / d, (b[1] - a.p[1]) / d], [o, h] = en(d), m: N2 = [a.p[0] + n[0] * o, a.p[1] + n[1] * o]; if (!k.length && yakin(T, ...m).d - w(rd) < 1) continue; if (h < .42) break; if (k.length) { const e = s[s.length - 1] + uz(k[k.length - 1].m, m); if (e > boy) break; s.push(e); } k.push({ m, n, h }); }
    const L = s[s.length - 1], H = k.map(q => q.h), son = L; if (L < 6) return []; const al = (t: number): Sutun & { s: number } => { let i = 0; while (i + 2 < k.length && s[i + 1] < t) i++; const u = (t - s[i]) / (s[i + 1] - s[i] || 1), g = (a: number, b: number) => a + (b - a) * u, R = Math.max(1, H[i]); return { m: [g(k[i].m[0], k[i + 1].m[0]), g(k[i].m[1], k[i + 1].m[1])], n: k[i].n, h: Math.max(.06, g(H[i], H[i + 1]) * yuvar(t, R) * yuvar(son - t, R)), s: t }; }; return [...new Set([...[0, .03, .1, .25].flatMap(t => [t, L - t]), ...s.filter(t => t > .35 && t < L - .35)])].sort((a, b) => a - b).map(al);
  };
  { const k = uzun([K0, ...K.slice(kB + 1)], d => { const b = d - w(rk) - w(rg); return [w(rk) + b / 2, b / 2 - .06]; }, REFUJ); ekle('bati', cevre(k), .07, false, k); }
  { const k = uzun([K1, ...ters(K.slice(0, kD + 1))], d => [d / 2, Math.min(1.3, d / 2 - ARACPAY)], 40); ekle('dogu', cevre(k), .07, true, k); }
  const cu = caliUcu(D); if (cu) ada.push(cu.ada); const birles = cu ? [{ p: cu.birles, k: kutu(cu.birles) }] : [];

  // kaldırımlar: eni binaya ve karşı kenara göre daralır, akaryakıt istasyonunun giriş ağızlarında kesilir
  const yaya: Yaya[] = [], yayaEkle = (ad: Yaya['ad'], p: N2[], n: N2[], kenar: N2[] = p.map((a, i): N2 => [a[0] - n[i][0] * .4, a[1] - n[i][1] * .4])) => { if (p.length < 4) return; const ic = p.map((q, i): N2 => { let e = YAYA; for (; e > .7; e -= .1) { const x = q[0] + n[i][0] * e, z = q[1] + n[i][1] * e; if (!D.bIdx.at(x + n[i][0] * .08, z + n[i][1] * .08) && !D.bIdx.at(q[0] + n[i][0] * e * .5, q[1] + n[i][1] * e * .5) && f(x, z) > e - .12) break; } return [q[0] + n[i][0] * e, q[1] + n[i][1] * e]; }); let b = 0; for (let i = 0; i <= p.length; i++) if (i === p.length || benzinde(D, ...p[i])) { if (i - b > 2) { const [k, d, c] = [kenar, p, ic].map(l => l.slice(b, i)); yaya.push({ ad, kenar: k, dis: d, ic: c, k: kutu([...k, ...d, ...c]) }); } b = i + 1; } };
  const yan = (a: N2, b: N2, q: N2) => Math.sign(-(b[1] - a[1]) * (q[0] - a[0]) + (b[0] - a[0]) * (q[1] - a[1])) || 1;
  // sahile inen sokakla dönüş yolu arasındaki burun
  { const l = S.slice(gD), i = Math.max(1, l.length >> 1), y = yan(l[i - 1], l[i], T[uc]), L = uz(l[i - 1], l[i]), q: N2 = [l[i][0] - (l[i][1] - l[i - 1][1]) / L * y * 9, l[i][1] + (l[i][0] - l[i - 1][0]) / L * y * 9], h = hat([{ p: ters(kes(ters(T.slice(uc, iD + 1)), 24)), w: w(rd) }, { p: l, w: w(rg) }, { p: kes(ters(Y), 34), w: w(rs) }], q, 2.2, false); yayaEkle('burun', h.p, h.n); const b = yaya[yaya.length - 1]; if (b?.ad === 'burun') b.ici = { p: b.ic, k: kutu(b.ic) }; }
  // caddenin güneyindeki arsanın kenarı
  { const y = yan(S[gS - 1], S[gS], T[uc]), L = uz(S[gS - 1], S[gS]), u: N2 = [(S[gS][0] - S[gS - 1][0]) / L, (S[gS][1] - S[gS - 1][1]) / L], q: N2 = [B[0][0] - u[0] * 4 - u[1] * y * 16, B[0][1] - u[1] * 4 + u[0] * y * 16], h = hat([{ p: ters(kes(ters(gor(0, gS + 1)), 26)), w: w(rg) }, { p: B, w: w(rb) }, { p: kes(T.slice(dS, uc + 1), 7), w: w(rd) }], q, 1.6, false); yayaEkle('arsa', h.p, h.n); }
  // caddenin kuzey kenarı: batıdaki sokaktan eski evlerin önündeki kaldırımın (giris-yer.ts) başladığı yere kadar
  { const y = -yan(K[1], K[0], B[0]), bas = girisAlan(D).onk?.kaldirim.x0 ?? -159, l = ornek(ters(K.slice(0, kB + 1)), .1).map(({ p, t }) => ({ p: [p[0] - t[1] * y * w(rk), p[1] + t[0] * y * w(rk)] as N2, n: [-t[1] * y, t[0] * y] as N2 })).filter(q => f(...q.p) > -.05 && uz(q.p, A0) > 6.4 && q.p[0] < bas + .06 && f(q.p[0] + q.n[0] * 1.6, q.p[1] + q.n[1] * 1.6) > 1.4).filter((_, i, l) => i % 5 === 0 || i === l.length - 1); yayaEkle('evler', l.map(({ p, n }): N2 => [p[0] + n[0] * PAY, p[1] + n[1] * PAY]), l.map((q, i): N2 => i === l.length - 1 ? [0, -1] : q.n)); }

  const alan = [[...K.slice(0, kB + 1), K0, ...T.slice(0, iB + 1), ...S.slice(gB + 1)], [...gor(gB + 1, gD), ...ters(T.slice(iB, iD + 1))], [...gor(gS, gB), ...T.slice(iB, dS + 1), ...ters(B)], [...kes([K0, ...K.slice(kB + 1)], 14), ...ters(kes([yakin(S, ...T[iB]).q, ...ters(S.slice(0, gB + 1))], 14)), ...ters(T.slice(0, iB + 1))]].map(p => ({ p, k: kutu(p) }));
  return { ada, yaya, alan, birles, kama, cizgi: [[...ters(kes([K0, ...K.slice(kB + 1)], 14)), ...ters(K.slice(0, kB + 1))], S.slice(gB - 2)], f };
}
let hazir: { idx: any; q: Kavsak | null } | null = null;
/** Yol dizini her kurulduğunda bir kez hesaplanır */
export const kavsakAl = (D: Dunya) => { if (hazir?.idx !== D.roadIdx) hazir = { idx: D.roadIdx, q: kur(D) }; return hazir.q; };
const disi = (x: number, z: number) => x < -320 || x > -30 || z < 66 || z > 170, kutuda = (k: number[], x: number, z: number) => x > k[0] && z > k[1] && x < k[2] && z < k[3];
/** Sütunlu alanda mı (a ve b aynı sırada iki kenar) */
const sutunda = (a: N2[], b: N2[], k: number[], x: number, z: number) => kutuda(k, x, z) && icinde([...a, ...ters(b)], k, x, z);
/** Yolun kendi kaldırımı ve sokak lambası konmayan yer */
export const kavsakta = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return false; const q = kavsakAl(D); return !!q && (q.alan.some(a => icinde(a.p, a.k, x, z)) || q.birles.some(a => icinde(a.p, a.k, x, z)) || q.ada.some(a => icinde(a.p, a.k, x, z)) || q.yaya.some(a => sutunda(a.kenar, a.ic, a.k, x, z) || a.ici && icinde(a.ici.p, a.ici.k, x, z))); };
/** Kaldırım örülmeyen döşenmiş yerler: meydancık, ilçe girişi ve kavşak */
export const dosenmis = (D: Dunya, x: number, z: number) => meydancikta(D, x, z) || kavsakta(D, x, z);
/** Asfaltın yolla kesintisiz sürdüğü yer: yol kenarı koyulaşmaz */
export const kavsakYol = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return false; const q = kavsakAl(D); return !!q && (q.alan.some(a => icinde(a.p, a.k, x, z)) || q.birles.some(a => icinde(a.p, a.k, x, z))); };
/** Yolun kendi çizgileri burada çizilmez; kavşağınkileri kavsak.ts çizer */
export const kavsakCizgi = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return false; const q = kavsakAl(D); return !!q && (q.alan.some(a => a.p.some(p => Math.abs(p[0] - x) + Math.abs(p[1] - z) < 1.5))); };
/** Adanın kenarından içeri kabaran çim */
export const tumsek = (a: Ada, x: number, z: number) => { if (a.tas) return 0; if (a.kol) return .02 + a.h * .7; const t = Math.min(1, Math.max(0, (yakin([...a.p, a.p[0]], x, z).d - .15) / 2)); return .02 + a.h * t * (2 - t); };
/** Ada ve kaldırım yüzünün arazi üstündeki yüksekliği, değilse 0 */
export const kavsakKot = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return 0; const q = kavsakAl(D); if (!q) return 0; for (const a of q.ada) if (icinde(a.p, a.k, x, z)) return KOT + tumsek(a, x, z); return q.yaya.some(a => sutunda(a.dis, a.ic, a.k, x, z) || a.ici && icinde(a.ici.p, a.ici.k, x, z)) ? KOT : 0; };
/** Asfalt boşlukları: yolların yüzüyle aynı dokuda, biraz altlarında. g: asfalt örgüsü, sc: doku ölçeği */
export function kavsakDolgu(D: Dunya, g: { p: number[]; i: number[]; v(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number, r?: number): number; q(a: number, b: number, c: number, d: number): void }, sc: number) {
  const q = kavsakAl(D); if (!q) return; const v = (x: number, z: number) => g.v(x, D.G.at(x, z) + YOLKOT, z, 0, 1, 0, x * sc, z * sc, 1), var_ = new Set<string>(), nk = new Map<string, number>(), adada = (x: number, z: number) => q.ada.find(a => icinde(a.p, a.k, x, z)), n = (i: number, j: number) => { const k = i + ',' + j; let a = nk.get(k); if (a === undefined) { const b = adada(i, j); let x = i, z = j; if (b) { const c = yakin([...b.p, b.p[0]], i, j), L = c.d || 1; x = c.q[0] + (i - c.q[0]) / L * .1; z = c.q[1] + (j - c.q[1]) / L * .1; } nk.set(k, a = v(x, z)); } return a; };
  for (const a of [...q.alan, ...q.birles]) for (let i = Math.floor(a.k[0]); i < a.k[2]; i++) for (let j = Math.floor(a.k[1]); j < a.k[3]; j++) { const k = i + ',' + j; if (var_.has(k) || !icinde(a.p, a.k, i + .5, j + .5) || q.f(i + .5, j + .5) < -1 || [[0, 0], [1, 0], [0, 1], [1, 1]].every(([a, b]) => adada(i + a, j + b))) continue; var_.add(k); g.q(n(i, j), n(i, j + 1), n(i + 1, j + 1), n(i + 1, j)); }
  const uc = (a: N2, b: N2, c: N2) => { const k = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]); if (Math.abs(k) < 1e-4) return; const [A, B, C] = [a, b, c].map(p => v(p[0], p[1])); k > 0 ? g.i.push(A, B, C) : g.i.push(A, C, B); };
  for (const l of q.kama) for (let i = 1; i + 1 < l.length; i++) uc(l[0], l[i], l[i + 1]);
  for (const a of q.yaya) for (let i = 0; i + 1 < a.dis.length; i++) { uc(a.kenar[i], a.dis[i], a.dis[i + 1]); uc(a.kenar[i], a.dis[i + 1], a.kenar[i + 1]); }
}
/** Yükleme sırasında bir kez: kavşağın yamuk zemini, çevresindeki sabit köşeler arasında gerilmiş düzgün yüze oturur. Binaların tabanı yerinde kalır */
export function kavsakZemin(D: Dunya) {
  const q = kavsakAl(D); if (!q) return; const { G } = D, H = G.data as Float32Array, ic = q.alan.slice(0, 2), yz = ic[0].p.concat(ic[1].p.filter(p => p[1] < ic[0].k[3] + 12)), k = kutu(yz), l: number[] = [], S = G.step;
  for (let j = Math.ceil((k[1] - 3 - G.z0) / S); j <= (k[3] + 3 - G.z0) / S; j++) for (let i = Math.ceil((k[0] - 4 - G.x0) / S); i <= (k[2] - 2 - G.x0) / S; i++) { const x = G.x0 + i * S, z = G.z0 + j * S; if (q.f(x, z) < 3.2 || ic.some(a => icinde(a.p, a.k, x, z))) l.push(j * G.nx + i); }
  for (const b of D.blds) if (b.sabitT === undefined && b.p.some((v, i) => i % 2 === 0 && kutuda([k[0] - 14, k[1] - 14, k[2] + 14, k[3] + 14], v, b.p[i + 1]))) b.sabitT = tabanBul(D, b);
  // asfaltla dolan yerde kalan sokak adı levhaları en yakın kaldırıma geçer
  D.signs = D.signs.map(s => { if (!q.alan.some(a => icinde(a.p, a.k, s[0], s[1])) && !q.kama.some(a => icinde(a, kutu(a), s[0], s[1]))) return s; let d = 1e9, r = s; for (const a of q.yaya) a.dis.forEach((p, i) => { const o = a.ic[i], L = uz(o, p) || 1, e = Math.hypot(p[0] - s[0], p[1] - s[1]); if (e < d) { d = e; r = [p[0] + (o[0] - p[0]) / L * .6, p[1] + (o[1] - p[1]) / L * .6, s[2], s[3]]; } }); return r; });
  const ilk = l.map(a => H[a]); for (let t = 0; t < 80; t++) for (const a of l) H[a] += ((H[a - 1] + H[a + 1] + H[a - G.nx] + H[a + G.nx]) / 4 - H[a]) * .9; if (D.araziAsil) l.forEach((a, i) => { D.araziAsil![a] += H[a] - ilk[i]; });
}

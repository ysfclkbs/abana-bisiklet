// Ana cadde trafiği: arabalar haritanın bir ucundan öbür ucuna, meydandan geçen tek uzun hat boyunca gider; ara sokağa girmez, geri dönmez.
// Her yönün kendi şeridi vardır. Her arabanın bir çizelgesi vardır: ortak saatin (bütün oyuncularda aynı) her anında nerede olacağı bellidir, bu yüzden herkes aynı arabayı aynı yerde görür.
// İki şeridin iki arabaya yetmediği yerler tek araçlık geçittir: önce gelen geçer, karşıdan gelen çizgide bekler. Bu beklemeler de çizelgeye işlenir (cizelgeKur).
// Oyuncu yolu kesince araba çizelgesinin gerisinde kalır, yol açılınca biraz hızlanıp yerine döner. Filmde yer doğrudan t'nin çizelgesidir.
// Yol açılmazsa sürücüler düşünür (dusun): burun buruna kalan geri alıp yer açar, arkasındakiler de ona yer verir; dar geçidin içi kapalıysa içine girilmez; uygun ara sokak varsa oradan dolaşılıp
// tıkanıklığın ilerisinden ana yola dönülür (sapak.ts). Kararlar ortak saatin tam saniyelerinde verilir ki bütün oyuncularda aynı çıksın.
import { dortZemin, tekerPay } from './zemin';
import type { Dunya, Yol } from './tipler';
import { SegIndex, clamp, lerp, smooth } from './geo';
import { OTO, otoTuru } from './oto-tur';
import { cakisir, sapakBul, sapakHazirla, type Sapak } from './sapak';
const ARA = 2 /* şerit örnekleri arası, m */, MEYDAN = [14.5, 3.2], YARI = 2.15, EN = .85, ANA = /^(primary|secondary|tertiary)$/;
/** Bir yönün şeridi: 2 m arayla yer, yükseklik, yana eğim ve hız sınırı */
export interface Serit { n: number; L: number; x: Float32Array; z: Float32Array; y: Float32Array; e: Float32Array; hiz: Float32Array; /** şerit ortasından yolun sol kenarına uzaklık */ sol: Float32Array; /** solda park edene ya da yolun kenarına uzaklık */ ac: Float32Array; /** karşı şeride uzaklık */ kar: Float32Array; /** o yere kaç saniyede varılır (engelsiz) */ sure: Float32Array; }
interface Yer { x: number; z: number; h: number; }
/** yari, en: boyunun ve eninin yarısı; vx, vz: hızı */
export interface Engel { x: number; z: number; h: number; yari: number; en: number; vx: number; vz: number; }
export interface Araba { no: number; yon: number; s: number; v: number; /** şerit ortasından sağa kayma */ o: number; oh: number; s0: number; o0: number; x: number; z: number; y: number; h: number; pitch: number; roll: number; /** tekerlerin gövdeye göre oynaması */ tk: number[]; fx: number; fz: number; tek: number; fren: number; bas: number; /** araç türü (oto-tur.ts) */ tur: number; /** ön tekerlerin gövdeye göre açısı, sola +; hs: şeridin o an istediği */ steer: number; hs: number; /** geçme izni olan geçit (-1: yok) ve çizgide beklediği süre */ izin: number; bek: number;
  /** neyin arkasında duruyor (0 yok, 1 engel, 2 araba, 3 geçit çizgisi) ve kaç saniyedir */ neden: number; tik: number; /** önündeki engel */ on: Engel | null; /** geri alırken gideceği yer (yoksa -1) */ geri: number; /** girmek istediği ve içinde olduğu ara sokak yolu */ niyet: Sapak | null; sap: Sapak | null; /** ara sokağın sonunda ana yola çıkıyor */ cikis: boolean; /** dolaştığı için arabaların sırası değişti */ kacik: boolean; /** sıradaki geri alma için bekleme */ sabir: number; /** duranın solundan geçerken karşı şeridi nereye kadar tutar (yoksa -1) */ tut: number; /** duranın arkasında geçiş sırası beklediği süre */ sira: number; /** önündeki boşluk, m */ bos: number; }
/** Yöneten oyuncudan gelen araba durumu */
interface Durum { s: number; v: number; o: number; izin: number; tut: number; geri: number; sap: number; niyet: number; cikis: boolean; kacik: boolean; }
/** Tek araçlık geçit: her yönün bekleme çizgisi ve çıkışı (şerit boyunca, m) */
export interface Gecit { dur: [number, number]; cik: [number, number]; }
/** yol açma ve dolaşma durumu yok */
const SERBEST = { neden: 0, tik: 0, on: null as Engel | null, geri: -1, niyet: null as Sapak | null, sap: null as Sapak | null, cikis: false, kacik: false, sabir: 0, tut: -1, sira: 0, bos: 1e9 };
/** Yandan geçerken bırakılan pay: duran arabaya az, kişiye ve gidene çok */
const yanPay = (e: { vs: number; m: Araba | null; g: Engel }) => !e.m && e.g.yari > 1 && Math.hypot(e.g.vx, e.g.vz) < .2 ? .2 : .4;
const ARALIK = 2.1 /* iki arabanın yan yana geçebildiği şerit aralığı */, DT = .25, HIZLAN = .12 /* bekleyen araba arayı bu oranda hızlanarak kapatır */;

/** Yolun iki ucunu ana yollardan birleştiren hat; yon 1: batıdan doğuya. Tek yönlü çift yolda (iki ucu ortak) çizildiği yöne gidilir */
function hatBul(D: Dunya, yon: number): { x: number; z: number; w: number; tek: boolean }[] | null {
  const ad = (x: number, z: number) => x.toFixed(1) + ',' + z.toFixed(1), Y = D.roads.filter(r => r.w >= 5 && !/footway|path|steps|track|cycleway/.test(r.c)), uc = new Map<string, Yol[]>();
  for (const r of Y) if (ANA.test(r.c)) { const k = [ad(r.p[0], r.p[1]), ad(r.p[r.p.length - 2], r.p[r.p.length - 1])].sort().join('|'); const l = uc.get(k); l ? l.push(r) : uc.set(k, [r]); }
  const cift = new Set([...uc.values()].filter(l => l.length === 2).flat()), N = new Map<string, { x: number; z: number; k: { n: string; u: number; r: Yol }[]; ana: boolean }>(), al = (x: number, z: number) => { const k = ad(x, z); let q = N.get(k); if (!q) N.set(k, q = { x, z, k: [], ana: false }); return q; };
  for (const r of Y) for (let i = 0; i + 3 < r.p.length; i += 2) { const [a, b, c, d] = r.p.slice(i, i + 4), p = al(a, b), q = al(c, d), u = Math.hypot(c - a, d - b) * (ANA.test(r.c) ? 1 : 4); if (r.c === 'primary') p.ana = q.ana = true; p.k.push({ n: ad(c, d), u, r }); if (!cift.has(r)) q.k.push({ n: ad(a, b), u, r }); }
  const bir = [...N].filter(([, q]) => q.ana), ana = bir.length ? bir : [...N], en = (f: (q: { x: number; z: number }) => number) => ana.reduce((a, b) => f(b[1]) < f(a[1]) ? b : a)[0]; if (!ana.length) return null;
  const B = en(q => q.x), M = en(q => Math.hypot(q.x - MEYDAN[0], q.z - MEYDAN[1])), O = en(q => -q.x), l = yon > 0 ? [B, M, O] : [O, M, B], sonuc: { x: number; z: number; w: number; tek: boolean }[] = [];
  for (let p = 0; p < 2; p++) {
    const U = new Map([[l[p], 0]]), G = new Map<string, { n: string; r: Yol }>(), Q: [number, string][] = [[0, l[p]]], bit = new Set<string>();
    while (Q.length) { let k = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[k][0]) k = i; const [u, n] = Q.splice(k, 1)[0]; if (bit.has(n)) continue; bit.add(n); if (n === l[p + 1]) break; for (const e of N.get(n)!.k) { const v = u + e.u; if (v < (U.get(e.n) ?? 1e9)) { U.set(e.n, v); G.set(e.n, { n, r: e.r }); Q.push([v, e.n]); } } }
    if (!G.has(l[p + 1])) return null; const y: typeof sonuc = []; for (let n = l[p + 1]; n !== l[p];) { const g = G.get(n)!, q = N.get(n)!; y.push({ x: q.x, z: q.z, w: g.r.w, tek: cift.has(g.r) }); n = g.n; } const b = N.get(l[p])!; if (!p) y.push({ ...y[y.length - 1], x: b.x, z: b.z }); sonuc.push(...y.reverse());
  }
  return sonuc;
}

const ort = (a: Float64Array, r: number) => { const n = a.length, T = new Float64Array(n + 1), o = new Float64Array(n); for (let i = 0; i < n; i++) T[i + 1] = T[i] + a[i]; for (let i = 0; i < n; i++) { const q = Math.min(r, i, n - 1 - i); o[i] = (T[i + q + 1] - T[i - q]) / (2 * q + 1); } return o; };
function seritKur(D: Dunya, yon: number, toros: Yer | null): Serit | null {
  const p = hatBul(D, yon); if (!p || p.length < 3) return null;
  // yumuşatma: köşeler yay olur. Pencere kısa tutulur ki şerit yolun içinde kalsın
  const boy = [0]; for (let i = 1; i < p.length; i++) boy.push(boy[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z)); const L0 = boy[boy.length - 1], n0 = Math.floor(L0 / .5) + 1, X = new Float64Array(n0), Z = new Float64Array(n0), W = new Float64Array(n0), O = new Float64Array(n0);
  for (let i = 0, k = 0; i < n0; i++) { const s = Math.min(L0, i * .5); while (k < p.length - 2 && boy[k + 1] < s) k++; const t = clamp((s - boy[k]) / Math.max(1e-6, boy[k + 1] - boy[k]), 0, 1); X[i] = lerp(p[k].x, p[k + 1].x, t); Z[i] = lerp(p[k].z, p[k + 1].z, t); W[i] = p[k + 1].w; O[i] = p[k + 1].w * .22; }
  let x: Float64Array = X, z: Float64Array = Z; for (const r of [6, 6]) { x = ort(x, r); z = ort(z, r); } const w = ort(ort(W, 20), 20), o = ort(ort(O, 20), 20), sx = new Float64Array(n0), sz = new Float64Array(n0);
  for (let i = 0; i < n0; i++) { const a = Math.max(0, i - 2), b = Math.min(n0 - 1, i + 2), dx = x[b] - x[a], dz = z[b] - z[a], L = Math.hypot(dx, dz) || 1; sx[i] = x[i] - dz / L * o[i]; sz[i] = z[i] + dx / L * o[i]; }
  let lx: Float64Array = sx, lz: Float64Array = sz; for (const r of [14, 14]) { lx = ort(lx, r); lz = ort(lz, r); }
  return konum(D, lx, lz, w, o, toros);
}
/** Toros'un kendi yerine uzaklık; o an orada olmasa da şerit herkeste aynı kalır */
const torosa = (toros: Yer | null, x: number, z: number) => { if (!toros) return null; const s = Math.sin(toros.h), c = Math.cos(toros.h), dx = x - toros.x, dz = z - toros.z, a = clamp(dx * c - dz * s, -.84, .84), b = clamp(dx * s + dz * c, -2.36, 2.12), X = toros.x + a * c + b * s, Z = toros.z - a * s + b * c; return { x: X, z: Z, d: Math.hypot(x - X, z - Z) + -.15 }; };
/** 0,5 m'lik ham çizgiden şerit: eşit aralıklı örnekler, engelden kayma, yükseklik ve hız sınırı. w: yolun eni, o: ortasından kayma; azami: en büyük hız */
export const ornekle = (D: Dunya, lx: Float64Array, lz: Float64Array, w: Float64Array, o: Float64Array, toros: Yer | null, azami = 18) => bitir(D, konum(D, lx, lz, w, o, toros), azami);
function konum(D: Dunya, lx: Float64Array, lz: Float64Array, w: Float64Array, o: Float64Array, toros: Yer | null): Serit {
  const n0 = lx.length, S = [0]; for (let i = 1; i < n0; i++) S.push(S[i - 1] + Math.hypot(lx[i] - lx[i - 1], lz[i] - lz[i - 1])); const L = S[n0 - 1], n = Math.floor(L / ARA) + 1, F = () => new Float32Array(n), r: Serit = { n, L: (n - 1) * ARA, x: F(), z: F(), y: F(), e: F(), hiz: F(), sol: F(), ac: F(), kar: F().fill(9), sure: F() };
  for (let i = 0, k = 0; i < n; i++) { const s = i * ARA; while (k < n0 - 2 && S[k + 1] < s) k++; const t = clamp((s - S[k]) / Math.max(1e-6, S[k + 1] - S[k]), 0, 1); r.x[i] = lerp(lx[k], lx[k + 1], t); r.z[i] = lerp(lz[k], lz[k + 1], t); r.sol[i] = w[k] / 2 + o[k]; }
  // yola taşan duvar ve park etmiş arabadan 1,3 m uzak kalacak kadar, önceden ve yumuşakça kayar
  { let k = new Float64Array(n); for (let i = 1; i + 1 < n; i++) { const o = torosa(toros, r.x[i], r.z[i]); if (o && o.d < 1.3) { const dx = r.x[i + 1] - r.x[i - 1], dz = r.z[i + 1] - r.z[i - 1]; k[i] = (1.3 - o.d) * ((o.x - r.x[i]) * -dz + (o.z - r.z[i]) * dx > 0 ? -1 : 1); continue; } const w = D.bSeg.near(r.x[i], r.z[i], 1.3, a => !a.toros && (a.top ?? 99) > r.y[i] + .3 && !(a.top < D.G.at(r.x[i], r.z[i]))); if (!w) continue; const dx = r.x[i + 1] - r.x[i - 1], dz = r.z[i + 1] - r.z[i - 1]; k[i] = (1.3 - w.d) * ((w.x - r.x[i]) * -dz + (w.z - r.z[i]) * dx > 0 ? -1 : 1); }
    const g = new Float64Array(n); for (let i = 0; i < n; i++) for (let u = Math.max(0, i - 6); u <= Math.min(n - 1, i + 6); u++) if (Math.abs(k[u]) > Math.abs(g[i])) g[i] = k[u]; k = ort(ort(g, 3), 3) as Float64Array<ArrayBuffer>; const x0 = r.x.slice(), z0 = r.z.slice(); for (let i = 1; i + 1 < n; i++) if (k[i]) { const dx = x0[i + 1] - x0[i - 1], dz = z0[i + 1] - z0[i - 1], l = Math.hypot(dx, dz) || 1; r.x[i] -= dz / l * k[i]; r.z[i] += dx / l * k[i]; r.sol[i] += k[i]; } }
  return r;
}
/** İki yönün şeridi birbirine çok yaklaşıyorsa, park edenlerin arasındaki boşluğu paylaşırlar: aralarında 2,2 m kalana kadar ikisi de kendi sağına çekilir, sağındakine YAN kadar yaklaşabilir.
 * Yalnızca sabit yerlere bakar, bütün oyuncularda aynı çıkar. Buna rağmen açılamayan yer tek araçlık geçit olarak kalır */
const YAN = 1.12;
function ayir(D: Dunya, S: Serit[], toros: Yer | null) {
  const B = S.map(q => [q.x.slice(), q.z.slice()]), C = S.map(q => new Float64Array(q.n)), K = S.map(q => new Int32Array(q.n).fill(-1)), ak = S.map(q => new Uint8Array(q.n));
  const uzak = (y: number, i: number) => { const p = S[y], q = S[1 - y], k = K[y][i]; let u = 1e9; for (let j = Math.max(0, k - 4); j < Math.min(q.n - 1, k + 4); j++) { const dx = q.x[j + 1] - q.x[j], dz = q.z[j + 1] - q.z[j], t = clamp(((p.x[i] - q.x[j]) * dx + (p.z[i] - q.z[j]) * dz) / (dx * dx + dz * dz || 1), 0, 1); u = Math.min(u, Math.hypot(p.x[i] - q.x[j] - dx * t, p.z[i] - q.z[j] - dz * t)); } return u; };
  for (const y of [0, 1]) { const p = S[y], q = S[1 - y]; for (let i = 0; i < p.n; i++) { let e = 6; for (let j = 0; j < q.n; j++) { const f = Math.abs(p.x[i] - q.x[j]) + Math.abs(p.z[i] - q.z[j]); if (f < e) { e = f; K[y][i] = j; } } if (K[y][i] >= 0 && uzak(y, i) < 2.3) for (let u = Math.max(1, i - 12); u <= Math.min(p.n - 2, i + 12); u++) ak[y][u] = 1; } }
  for (let tur = 0; tur < 60; tur++) for (const y of [0, 1]) {
    const p = S[y], [bx, bz] = B[y], c = C[y]; for (let i = 1; i + 1 < p.n; i++) if (ak[y][i]) {
      const dx = bx[i + 1] - bx[i - 1], dz = bz[i + 1] - bz[i - 1], x = p.x[i], z = p.z[i]; let k = K[y][i] < 0 ? 0 : Math.max(0, 2.2 - uzak(y, i)) * .5;
      const o = torosa(toros, x, z), w = D.bSeg.near(x, z, 1.7, a => !a.toros && (a.top ?? 99) > D.G.at(x, z) + .3); for (const e of [o, w]) if (e && e.d < 1.7) { if ((e.x - x) * -dz + (e.z - z) * dx > 0) k = Math.min(k, e.d - YAN); else k = Math.max(k, YAN - e.d); }
      c[i] += k * .6;
    }
    for (let i = 1, e = 0; i + 1 < p.n; i++) { const v = c[i]; if (ak[y][i]) { c[i] += .2 * (e + c[i + 1] - 2 * v); const dx = bx[i + 1] - bx[i - 1], dz = bz[i + 1] - bz[i - 1], l = Math.hypot(dx, dz) || 1; p.x[i] = bx[i] - dz / l * c[i]; p.z[i] = bz[i] + dx / l * c[i]; } e = v; }
  }
  for (const y of [0, 1]) for (let i = 0; i < S[y].n; i++) if (ak[y][i]) { S[y].sol[i] += C[y][i]; if (K[y][i] >= 0) S[y].kar[i] = uzak(y, i); }
}
function bitir(D: Dunya, r: Serit, azami = 18, toros: Yer | null = null): Serit {
  const n = r.n, ham = r.sol.slice(); for (let i = 1; i + 1 < n; i++) {
    const dx = r.x[i + 1] - r.x[i - 1], dz = r.z[i + 1] - r.z[i - 1], l = Math.hypot(dx, dz) || 1, nx = dz / l, nz = -dx / l, x = r.x[i], z = r.z[i], yer = D.G.at(x, z) + .3, kati = (a: any) => !a.toros && (a.top ?? 99) > yer, bak = (e: { x: number; z: number } | null) => { if (!e) return false; const u = (e.x - x) * nx + (e.z - z) * nz; if (u > .3) ham[i] = Math.min(ham[i], u); return u > .3; };
    const o = torosa(toros, x, z); if (o && o.d < r.sol[i]) bak(o); if (D.bSeg.near(x, z, r.sol[i], kati)) for (let u = .8; u < ham[i]; u += .35) if (bak(D.bSeg.near(x + nx * u, z + nz * u, .3, kati))) break;
  }
  for (let i = 0; i < n; i++) { r.ac[i] = 1e9; for (let u = Math.max(0, i - 2); u <= Math.min(n - 1, i + 2); u++) r.ac[i] = Math.min(r.ac[i], ham[u]); } for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = r.x[b] - r.x[a], dz = r.z[b] - r.z[a], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, yer = (u: number) => D.surface(r.x[i] + nx * u, r.z[i] + nz * u); r.y[i] = yer(0); r.e[i] = (yer(.7) - yer(-.7)) / 1.4;
    // hız: şehir içi 38, meydan 27, dışarısı 65 km/sa; virajda yana ivme 2 m/sn²'yi geçmez
    let v = Math.min(azami, D.bSeg.near(r.x[i], r.z[i], 28) ? 10.5 : 18); v = Math.min(v, lerp(7.5, 18, smooth(35, 130, Math.hypot(r.x[i] - MEYDAN[0], r.z[i] - MEYDAN[1])))); const c = Math.max(0, i - 2), d = Math.min(n - 1, i + 2), A = Math.atan2(r.x[i] - r.x[c], r.z[i] - r.z[c]), B = Math.atan2(r.x[d] - r.x[i], r.z[d] - r.z[i]), eg = Math.abs(Math.atan2(Math.sin(B - A), Math.cos(B - A))) / (2 * ARA); if (r.kar[i] < 2.4) v = Math.min(v, 6.5); /* karşıdan gelenle yakın geçilen yer */ r.hiz[i] = i > 2 && i < n - 3 ? Math.min(v, Math.sqrt(2 / Math.max(eg, 1e-4))) : v;
  }
  // önceden yavaşla, sonra yavaş yavaş hızlan (1,5 ve 1 m/sn²); hat halka gibi işlenir
  for (let t = 0; t < 2; t++) { for (let i = 2 * n - 1; i >= 0; i--) { const a = i % n, b = (i + 1) % n; r.hiz[a] = Math.min(r.hiz[a], Math.sqrt(r.hiz[b] ** 2 + 3 * ARA)); } for (let i = 1; i < 2 * n; i++) { const a = i % n, b = (i - 1) % n; r.hiz[a] = Math.min(r.hiz[a], Math.sqrt(r.hiz[b] ** 2 + 2 * ARA)); } }
  for (let i = 1; i < n; i++) r.sure[i] = r.sure[i - 1] + ARA * 2 / (r.hiz[i] + r.hiz[i - 1]); return r;
}

export class Trafik {
  serit: Serit[] = []; gecit: Gecit[] = []; l: Araba[] = []; private ix = new SegIndex(24); private sira: Araba[][] = [[], []];
  /** adet: yön başına araba */
  constructor(private D: Dunya, readonly adet = 24) { }
  /** Yollar değişince hat yeniden bulunur */
  kur(toros: Yer | null = null) {
    const s = [seritKur(this.D, 1, toros), seritKur(this.D, -1, toros)]; this.serit = s[0] && s[1] ? s as Serit[] : []; if (this.serit.length) { ayir(this.D, this.serit, toros); for (const q of this.serit) bitir(this.D, q, 18, toros); } this.ix = new SegIndex(24); this.serit.forEach((q, y) => { for (let i = 0; i + 1 < q.n; i++) this.ix.add(q.x[i], q.z[i], q.x[i + 1], q.z[i + 1], y * 1e6 + i); }); if (!this.serit.length) { this.l.length = 0; this.sira = [[], []]; return; }
    if (!this.l.length) for (let i = 0; i < 2 * this.adet; i++) this.l.push({ no: i, yon: i % 2, s: 0, v: 0, o: 0, oh: 0, s0: 0, o0: 0, x: 0, z: 0, y: 0, h: 0, pitch: 0, roll: 0, fx: 0, fz: 1, tek: 0, fren: 0, bas: 0, tur: otoTuru(i), steer: 0, hs: 0, tk: [0, 0, 0, 0], izin: -1, bek: 0, ...SERBEST });
    this.sapaklar = null; this.gecitBul(); this.cizelgeKur();
    this.sapakGetir(); this.otur(this.saat);
  }
  /* Çevrimiçiyken trafiği tek oyuncu yönetir: çizelgesinden ayrılan arabaların durumunu saniyede birkaç kez yollar, ötekilerinki ona uydurulur. Çizelgesinde giden arabalar zaten herkeste aynıdır */
  private hed: Map<number, Durum> | null = null; private hedT = 0; private ilkHed = false; /** araba kaç saniyedir yerinden uzak */ private ayri: number[] = [];
  /** başkası mı yönetiyor */
  get uyan() { return !!this.hed; }
  get an() { return this.saat; }
  /** Çizelgesinden ayrılan arabalar: 'saat|no,s,v,o,işaretler[,izin,tut,geri,ara sokak,niyet];…' */
  durumYaz() {
    const l: string[] = [], sn = (p: Sapak | null, y: number) => p ? this.sapaklar?.[y].indexOf(p) ?? -1 : -1; this.hed = null; for (const m of this.l) {
      if (!m.sap) { const q = this.serit[m.yon]; let ge = this.cizelge(m.no, this.saat) - m.s; ge -= Math.round(ge / q.L) * q.L; if (Math.abs(ge) < 1.5 && Math.abs(m.o) < .15 && m.geri < 0 && m.tut < 0 && !m.niyet) continue; }
      const ek = m.izin >= 0 || m.tut >= 0 || m.geri >= 0 || m.sap || m.niyet; l.push([m.no, Math.round(m.s * 10), Math.round(m.v * 10), Math.round(m.o * 100), (m.cikis ? 1 : 0) + (m.kacik ? 2 : 0), ...ek ? [m.izin, Math.round(m.tut), m.geri < 0 ? -1 : Math.round(m.geri * 10), sn(m.sap, m.yon), sn(m.niyet, m.yon)] : []].join(','));
    } return this.saat.toFixed(2) + '|' + l.join(';');
  }
  /** Yönetenin bildirdiği durum; null: yöneten yok, herkes kendi hesabıyla sürer */
  durumOku(d: string | null) {
    if (d === null) { this.hed = null; return; } const [t, a] = d.split('|'); if (!Number.isFinite(+t) || Math.abs(+t - this.saat) > 6 || !this.serit.length) return; this.ilkHed = !this.hed; this.hedT = +t; this.hed = new Map();
    for (const c of (a || '').split(';')) { const n = c.split(',').map(Number); if (n.length !== 5 && n.length !== 10 || !n.every(Number.isFinite) || !this.l[n[0]]) continue; this.hed.set(n[0], { s: n[1] / 10, v: n[2] / 10, o: n[3] / 100, cikis: !!(n[4] & 1), kacik: !!(n[4] & 2), izin: n[5] ?? -1, tut: n[6] ?? -1, geri: (n[7] ?? -1) < 0 ? -1 : n[7] / 10, sap: n[8] ?? -1, niyet: n[9] ?? -1 }); }
    const sp = this.sapakGetir(); for (const m of this.l) {
      const h = this.hed.get(m.no), p = h && h.sap >= 0 ? sp[m.yon][h.sap] : null, hazir = p && sapakHazirla(this.D, this.serit, p, this.izd) ? p : null; if (m.sap !== hazir) { if (m.sap) m.sap.l.splice(m.sap.l.indexOf(m), 1); else { const l = this.sira[m.yon]; l.splice(l.indexOf(m), 1); } (hazir ? hazir.l : this.sira[m.yon]).push(m); Object.assign(m, SERBEST); m.sap = hazir; m.s = m.s0 = h ? h.s : this.cizelge(m.no, this.saat); m.o = m.o0 = h ? h.o : 0; m.oh = 0; }
      if (!h) { m.geri = m.tut = -1; m.niyet = null; m.kacik = false; continue; } if (h.geri >= 0 !== m.geri >= 0) m.tik = 0; m.izin = h.izin; m.tut = h.tut; m.geri = h.geri; m.cikis = h.cikis; m.kacik = h.kacik; const n = h.niyet >= 0 ? sp[m.yon][h.niyet] : null; m.niyet = n && sapakHazirla(this.D, this.serit, n, this.izd) ? n : null;
    } this.sirala();
  }
  private sirala() { for (const l of this.sira) l.sort((a, b) => a.s - b.s); }
  /** Arabaları yönetendeki yerlerine çeker: küçük fark sezdirmeden kapanır, büyük farkta doğrudan yerine konur */
  private uydur(dt: number) {
    if (!this.hed) return; const yas = this.saat - this.hedT; if (yas > 5) { this.hed = null; return; }
    for (const m of this.l) {
      const h = this.hed.get(m.no); if (!h && m.sap) continue; const q = this.serit[m.yon], hv = h ? h.v : this.cizelgeHiz(m.no, this.saat); let e = (h ? h.s + h.v * clamp(yas, 0, 1) : this.cizelge(m.no, this.saat)) - m.s; if (!m.sap) e -= Math.round(e / q.L) * q.L; const u = Math.abs(e), ho = h ? h.o : 0;
      const ay = this.ayri[m.no] = u > 4 ? (this.ayri[m.no] || 0) + dt : 0;
      if (this.ilkHed && u > .5 || u > 30 || ay > 1.5) { this.ayri[m.no] = 0; m.s += e; if (!m.sap) m.s = (m.s % q.L + q.L) % q.L; m.s0 = m.s; m.v = hv; m.o = m.o0 = ho; m.oh = 0; continue; }
      // önünde benim gördüğüm biri varsa ona doğru itilmez
      if (u > .15) { const k = clamp(e * (1 - Math.exp(-dt / .4)), -10 * dt, Math.min(10 * dt, Math.max(0, m.bos - 1.5) * .1)); m.s = clamp(m.s + k, 0, (m.sap?.q || q).L - .001); m.tek += k; } if (h) { if (m.bos > 6 || hv < m.v) m.v = lerp(m.v, hv, 1 - Math.exp(-dt / .4)); m.o += (ho - m.o) * (1 - Math.exp(-dt / .4)); }
    } this.ilkHed = false; this.sirala();
  }
  /** ortak saat, saniye */
  private saat = 0;
  /** Arabaları t anındaki çizelge yerlerine koyar */
  private otur(t: number) { this.saat = t; this.ilkHed = true; for (const l of this.sapaklar || []) for (const p of l) p.l.length = 0; this.film(t); for (const m of this.l) { m.v = this.cizelgeHiz(m.no, t); m.oh = m.fren = m.bek = 0; m.steer = m.hs; m.izin = this.gecit.findIndex(g => m.s > g.dur[m.yon] + .3 && m.s < g.cik[m.yon]); } for (const y of [0, 1]) this.sira[y] = this.l.filter(m => m.yon === y).sort((a, b) => a.s - b.s); }
  private al(a: Float32Array, s: number) { const i = clamp(Math.floor(s / ARA), 0, a.length - 2); return lerp(a[i], a[i + 1], clamp(s / ARA - i, 0, 1)); }
  /** Yalnızca t'ye bağlı yer: hepsi aynı hız çizelgesiyle, eşit zaman aralığıyla gider */
  film(t: number) { this.l.forEach((m, i) => { Object.assign(m, SERBEST); m.s = m.s0 = this.cizelge(i, t); m.o = m.o0 = 0; }); this.yerles(1); for (const m of this.l) m.steer = m.hs; }
  /** iki şeridin ortak devir süresi, sn; her arabanın 0,25 sn arayla şeritteki yeri ve geçitlere giriş anı */
  private T = 1; private tablo: Float32Array[] = []; private giris: number[][] = [];
  private faz(i: number) { return ((i >> 1) + (i % 2 ? .37 : 0) + (i * .618 % 1) * .45) / this.adet * this.T; }
  /** i. arabanın t anında şeridinde olması gereken yer */
  private cizelge(i: number, t: number) { const T = this.T, u = (((this.faz(i) + t) % T + T) % T) / DT, q = this.tablo[i], a = Math.min(Math.floor(u), q.length - 2); return Math.min(this.serit[this.l[i].yon].L - .001, lerp(q[a], q[a + 1], u - a)); }
  private cizelgeHiz(i: number, t: number) { return Math.max(0, (this.cizelge(i, t + .1) - this.cizelge(i, t - .1)) / .2) % 40; }
  // şeritlerin birbirine çok yaklaştığı yerler; aralarında 15 m'den az olanlar tek geçittir
  private gecitBul() {
    const [p, q] = this.serit, l: number[][] = []; for (let i = 0; i < p.n; i++) { let e = 1e9, k = 0; for (let j = 0; j < q.n; j++) { const f = Math.abs(p.x[i] - q.x[j]) + Math.abs(p.z[i] - q.z[j]); if (f < e) { e = f; k = j; } } if (e > 6) continue;
      let u = 1e9; for (let j = Math.max(0, k - 2); j < Math.min(q.n - 1, k + 2); j++) { const dx = q.x[j + 1] - q.x[j], dz = q.z[j + 1] - q.z[j], t = clamp(((p.x[i] - q.x[j]) * dx + (p.z[i] - q.z[j]) * dz) / (dx * dx + dz * dz || 1), 0, 1); u = Math.min(u, Math.hypot(p.x[i] - q.x[j] - dx * t, p.z[i] - q.z[j] - dz * t)); }
      p.kar[i] = u; q.kar[k] = Math.min(q.kar[k], u); if (u >= ARALIK) continue; const s = l[l.length - 1]; if (s && i * ARA - s[1] < 15) { s[1] = i * ARA; s[2] = Math.min(s[2], k * ARA); s[3] = Math.max(s[3], k * ARA); } else l.push([i * ARA, i * ARA, k * ARA, k * ARA]); }
    const P = YARI + 1.5; this.gecit = l.filter(a => a[0] > 40 && a[2] > 40).map(a => ({ dur: [a[0] - P - 1, a[2] - P - 1], cik: [a[1] + P, a[3] + P] }));
  }
  /** Çizelgeler: engelsiz sürüş + geçitlerde sıra bekleme. Yalnızca şeritlerden hesaplanır, bütün oyuncularda aynı çıkar */
  private cizelgeKur() {
    const S = this.serit, uz = S.map(q => q.sure[q.n - 1]), T = this.T = Math.max(...uz), N = this.l.length, G = this.gecit; S.forEach((q, y) => { const k = uz[y] / T; if (k < 1) for (let i = 0; i < q.n; i++) { q.sure[i] /= k; q.hiz[i] *= k; } }); // iki yön aynı sürede döner
    const n = Math.ceil(T / DT) + 1, yer = (y: number, u: number) => { const q = S[y]; u = clamp(u, 0, T); let a = 0, b = q.n - 1; while (b - a > 1) { const c = (a + b) >> 1; q.sure[c] <= u ? a = c : b = c; } return Math.min(q.L, (a + (u - q.sure[a]) / (q.sure[b] - q.sure[a])) * ARA); }, an = (y: number, s: number) => { const i = clamp(Math.floor(s / ARA), 0, S[y].n - 2); return lerp(S[y].sure[i], S[y].sure[i + 1], s / ARA - i); };
    // bir arabanın çizelge zamanı: izin anına kadar çizgide yavaşlar, sonra hızlanıp geç kaldığı süreyi kapatır. bekle[z] = [izin anı, sırada önündeki araba sayısı]
    const sur = (y: number, bekle: ([number, number] | undefined)[]) => { const o = new Float64Array(n); let w = 0, r = 1; const sira = G.map((g, z) => ({ z, c: an(y, g.dur[y]) })).sort((a, b) => a.c - b.c); for (let i = 0; i < n; i++) { const u = i * DT; o[i] = w; let h = u - w > .05 ? 1 + HIZLAN : 1; for (const { z, c } of sira) { const b = bekle[z]; if (!b || u >= b[0]) continue; const x = c - b[1] * .95 - w; if (x > -.5) { h = Math.min(h, Math.sqrt(.36 * Math.max(0, x))); break; } } r = h > r ? Math.min(h, r + DT / 5) : h; w = Math.min(w + r * DT, Math.max(u + DT, w)); } return o; };
    const ne = (o: Float64Array, c: number) => { let a = 0, b = n - 1; if (o[b] < c) return T; while (b - a > 1) { const m = (a + b) >> 1; o[m] < c ? a = m : b = m; } return (a + (c - o[a]) / Math.max(1e-6, o[b] - o[a])) * DT; };
    const B: ([number, number] | undefined)[][] = this.l.map(() => []), O = this.l.map(m => sur(m.yon, [])), faz = this.l.map((_, i) => this.faz(i));
    for (let tur = 0; tur < (G.length > 1 ? 5 : 1); tur++) G.forEach((g, z) => {
      const gir = [0, 1].map(y => an(y, g.dur[y])), cik = [0, 1].map(y => an(y, g.cik[y])), sira = this.l.map((m, i) => { B[i][z] = undefined; O[i] = sur(m.yon, B[i]); return { i, y: m.yon, t: ((ne(O[i], gir[m.yon]) - faz[i]) % T + T) % T }; }).sort((a, b) => a.t - b.t); const son = [-1e9, -1e9], girdi: number[][] = [[], []];
      // iki devir: ikincisi, devrin başındakilerin sondakileri de görmesi için
      for (let dev = 0; dev < 2; dev++) for (const c of sira) {
        const t = c.t + dev * T, y = c.y, on = girdi[y].filter(a => a > t).length, iz = Math.max(son[1 - y] + .4, on ? girdi[y][girdi[y].length - 1] + 2.2 : -1e9); if (dev) { B[c.i][z] = iz > t ? [iz - dev * T + (ne(O[c.i], gir[y]) - c.t), on] : undefined; }
        const o = iz > t ? sur(y, Object.assign([...B[c.i]], { [z]: [iz - t + ne(O[c.i], gir[y]), on] })) : O[c.i], u0 = ne(O[c.i], gir[y]), giris = t + ne(o, gir[y]) - u0, cikis = t + ne(o, cik[y]) - u0; girdi[y].push(giris); son[y] = Math.max(son[y], cikis); if (dev) O[c.i] = o;
      }
    });
    this.tablo = O.map((o, i) => Float32Array.from(o, w => yer(this.l[i].yon, w))); this.giris = O.map((o, i) => G.map(g => ((ne(o, an(this.l[i].yon, g.dur[this.l[i].yon])) - faz[i]) % T + T) % T));
  }
  /** Araba geçide girebilir mi: içeride karşıdan gelen yoksa ve sıra ondaysa. Sıra çizelgedeki giriş anıdır; uzun süre kimse girmezse beklemez */
  private girer(m: Araba, z: number) {
    const g = this.gecit[z], y = 1 - m.yon, T = this.T, sira = (k: Araba) => { const f = this.giris[k.no][z] - this.saat; return f - Math.round(f / T) * T; };
    for (const k of this.sira[y]) { if (k.izin === z || k.s > g.dur[y] + .3 && k.s < g.cik[y]) return false; const u = g.dur[y] - k.s; if (m.bek < 6 && u > -.5 && u < Math.max(5, k.v * 2.5) && sira(k) < sira(m)) return false; } return !this.sapaklar?.[y].some(p => p.l.some(k => k.cikis) && this.cikisGecidi(p) === z);
  }
  /** Şeridin yanındaki yerin karşılığı: [yön, şerit boyunca yer, sağa uzaklık] */
  private izdus(x: number, z: number, y: number, R: number): [number, number] | null { const q = this.ix.near(x, z, R, (r: any) => (r >= 1e6 ? 1 : 0) === y); if (!q) return null; const S = this.serit[y], i = q.ref - y * 1e6, dx = S.x[i + 1] - S.x[i], dz = S.z[i + 1] - S.z[i], L = Math.hypot(dx, dz) || 1; return [(i + Math.hypot(q.x - S.x[i], q.z - S.z[i]) / L) * ARA, ((x - S.x[i]) * -dz + (z - S.z[i]) * dx) / L]; }
  /** Oyunun bir adımı. simdi: ortak saat (saniye); verilmezse saat adımlarla ilerler. px, pz: bakan oyuncunun yeri */
  adim(dt: number, engel: Engel[], simdi: number | null = null, px = 1e9, pz = 1e9) {
    if (!this.serit.length) return; const S = this.serit; this.saat += dt;
    // saat küçük farkı sezdirmeden kapatır; sekme arkada kaldıysa ya da ortak saat yeni öğrenildiyse arabalar doğrudan yerlerine konur
    if (simdi !== null) { const f = simdi - this.saat; if (Math.abs(f) > 1.5) return this.otur(simdi); this.saat += clamp(f, -.25 * dt, .25 * dt); }
    // engellerin şeritlerdeki yeri; sollayan araba karşı şeridin engelidir
    const E: { s: number; o: number; vs: number; vo: number; yari: number; en: number; m: Araba | null; g: Engel; /** araba değil, karşıdakinin sırası bitene dek durulacak yer */ san?: boolean }[][] = [[], []];
    const ekle = (g: Engel, y: number, m: Araba | null, san = false) => { const q = this.izdus(g.x, g.z, y, 9); if (!q) return; const i = clamp(Math.floor(q[0] / ARA), 0, S[y].n - 2), dx = (S[y].x[i + 1] - S[y].x[i]) / ARA, dz = (S[y].z[i + 1] - S[y].z[i]) / ARA, c = Math.abs(Math.sin(g.h) * dx + Math.cos(g.h) * dz), k = Math.sqrt(Math.max(0, 1 - c * c)); E[y].push({ s: q[0], o: q[1], vs: g.vx * dx + g.vz * dz, vo: g.vz * dx - g.vx * dz, yari: g.yari * c + g.en * k, en: g.en * c + g.yari * k, m, g, san }); };
    for (const g of engel) for (const y of [0, 1]) ekle(g, y, null); for (const m of this.l) if (m.sap) { if (m.s < m.sap.giris || m.cikis) for (const y of [0, 1]) ekle(this.govde(m), y, m); } else if (m.o < -.25 && 2 * EN + .3 - m.o > this.al(S[m.yon].kar, m.s)) ekle(this.govde(m), 1 - m.yon, m);
    for (const m of this.l) if (!m.sap && m.tut > m.s + 3) { this.nok(S[m.yon], m.tut, Math.min(m.o, -1.3), this.A); ekle({ ...this.govde(m), x: this.A[0], z: this.A[1], vx: 0, vz: 0 }, 1 - m.yon, m, true); }
    const tam = Math.floor(this.saat); if (tam !== this.sonTik) { this.sonTik = tam; if (!this.hed) this.dusun(); } const ayrilan: Araba[] = [];
    for (const y of [0, 1]) {
      const q = S[y], l = this.sira[y], N = l.length; for (let i = 0; i < N; i++) {
        const m = l[i], on = l[(i + 1) % N], ce = this.cizelge(m.no, this.saat); let ge = ce - m.s; ge -= Math.round(ge / q.L) * q.L;
        // çok geride kalan araba, iki yeri de oyuncunun görüşünden uzaksa çizelgesine döner
        if (!this.hed && Math.abs(ge) > 260 && Math.hypot(m.x - px, m.z - pz) > 420) { this.nok(q, ce, 0, this.A); if (Math.hypot(this.A[0] - px, this.A[1] - pz) > 420) { m.s = m.s0 = ce; m.v = this.al(q.hiz, ce); m.o = m.o0 = m.oh = m.bek = 0; m.izin = -1; continue; } }
        if (m.kacik && !this.hed) { if (Math.abs(ge) < 6) m.kacik = false; else if (Math.abs(ge) > 20 && Math.hypot(m.x - px, m.z - pz) > 260) { this.nok(q, ce, 0, this.A); if (Math.hypot(this.A[0] - px, this.A[1] - pz) > 260 && !l.some(k => k !== m && Math.abs(k.s - ce) < 9)) { Object.assign(m, SERBEST); m.s = m.s0 = ce; m.v = this.al(q.hiz, ce); m.o = m.o0 = m.oh = m.bek = 0; m.izin = -1; continue; } } }
        m.sabir = Math.max(0, m.sabir - dt); if (m.geri >= 0) { this.geriGit(m, dt, l[(i - 1 + N) % N], E[y], q); continue; }
        const yol = this.al(q.hiz, m.s), vc = this.cizelgeHiz(m.no, this.saat), iste = clamp(vc + ge * .35, Math.min(vc, yol * .6), yol * 1.3); let v0 = Math.max(0, iste), bos = (on.s - m.s + q.L) % q.L - 2 * YARI, vo = on.v, dur = 2.4, hedef = 0, surun = false, tut = -1, bekler = false; if (N < 2) bos = 1e9;
        // geçit: duramayacağı kadar yaklaşmadan izin ister, izin yoksa çizgide bekler
        let cizgi = 1e9, neden = 2, onu: Engel | null = null; for (let z = 0; z < this.gecit.length; z++) { const g = this.gecit[z], u = g.dur[y] - m.s; if (m.izin === z) { if (m.s > g.cik[y] || u > 60) m.izin = -1; continue; } if (u < -.3 || u > 50) continue; const kap = this.kapali(m, g, y, on, E[y]); if (kap) onu = kap; if (u < m.v * m.v / 3.2 + 2.5 && !kap && this.girer(m, z)) { m.izin = z; continue; } cizgi = Math.min(cizgi, u); m.bek = u < 3 && m.v < .5 ? m.bek + dt : 0; }
        for (const e of E[y]) {
          let d = e.s - m.s; if (d < -q.L / 2) d += q.L; if (d < -(YARI + e.yari + 3) || d > 75) continue; const yan = e.o + clamp(e.vo, -2, 2) * .5, g = d - YARI - e.yari, pay = EN + e.en + .4, yp = yanPay(e); if (!e.m && yp < .4 && e.o >= EN + e.en + yp && m.o > -.3) continue; // duran arabanın yanından şeridinden çıkmadan geçer
          // yavaş ya da duran engelin soluna geçilir: yolun solu yetiyorsa ve karşıdan gelen yoksa
          if (!e.m && e.vs < v0 * .6 && yan > -1.2) { let h = Math.min(0, yan - pay - .5), sol = 1.05 - Math.min(this.al(q.ac, m.s), this.al(q.ac, clamp(e.s, 0, q.L)), this.al(q.ac, clamp((m.s + e.s) / 2, 0, q.L))); for (const k of E[y]) if (!k.m && k !== e && k.o < e.o && Math.abs(k.s - e.s) < k.yari + e.yari + 5) sol = Math.max(sol, k.o + k.en + 1.05); if (h <= sol && yp < .4 && sol < yan - EN - e.en - yp - .02) h = sol + .01; const ts = e.s + e.yari + YARI + 5 + Math.max(6, m.v * 2); if (h < 0 && h > sol && (m.o < h * .5 || h > 2 - Math.min(.61 * this.al(q.sol, m.s), this.al(q.kar, m.s), this.al(q.kar, clamp(e.s, 0, q.L))) || g > 3 && g < 26 && this.karsiBos(m, y, g, v0, e.vs, ts))) { hedef = Math.min(hedef, h); tut = Math.max(tut, ts); const gerek = Math.max(0, m.o - h) / .4 + .8; if (g > gerek || Math.abs(yan - m.o) >= pay) continue; if (g > (m.o - h - .9) / .42) { surun = true; continue; } }
            // geçecek yer var ama karşısı boşalmıyor: biraz bekleyince geçiş sırasını alır, karşıdan gelenler daralmanın gerisinde durur
            else if (h < 0 && h > sol && e.vs < .3 && g > -.5 && g < 14 && !this.sira[1 - y].some(k => k.tut >= 0 && Math.abs(k.x - m.x) + Math.abs(k.z - m.z) < 80)) { bekler = true; if (m.v < 1) m.sira += dt; if (m.sira > 1.5) tut = Math.max(tut, ts); } }
          if (Math.abs(yan - m.o) >= EN + e.en + yp || g < -.5 && d < 0) continue; if (g < bos) { bos = Math.max(.05, g); vo = Math.max(0, e.vs); dur = 7.5; neden = e.m ? 2 : 1; onu = e.m ? null : e.g; }
        }
        // ara sokağa sapacak: ayrılma yerine yavaşlayarak gelir, sokak ve karşı şerit boşsa girer
        if (m.niyet) { const n = m.niyet, u = n.bas + 5 - m.s; if (u < -3 || u > 90) m.niyet = null; else { const gir = this.girebilir(n, m, engel); if (u <= .5 && gir && !this.hed) { ayrilan.push(m); continue; } v0 = Math.min(v0, Math.sqrt(20 + 2.4 * Math.max(0, u))); if (!gir && u < m.v * m.v / 3 + 4) cizgi = Math.min(cizgi, Math.max(0, u)); } }
        // karşı şeritteyken üstüne gelen olursa durur
        if (m.o < -.25 && 2 * EN + .1 - m.o > this.al(q.kar, m.s)) for (const k of this.sira[1 - y]) { if (Math.abs(k.x - m.x) + Math.abs(k.z - m.z) > 50) continue; const c = this.izdus(k.x, k.z, y, 9); if (!c) continue; const g = c[0] - m.s - 2 * YARI; if (g < -.5 || Math.abs(c[1] - m.o) > 2 * EN + .1) continue; const u = g - Math.min(6, k.v * 2); if (u < bos) { bos = Math.max(.05, u); vo = 0; dur = 1.5; neden = 1; onu = this.govde(k); } }
        m.tut = tut >= 0 ? tut : m.o < -.25 ? m.tut : -1; if (!bekler && tut < 0) m.sira = 0;
        if (surun) v0 = Math.min(v0, 1.5); // direksiyonu kırıp ağır ağır çıkar
        // çizelgeyi izler; önünde biri varsa IDM'nin izin verdiği kadar
        m.bos = bos;
        if (cizgi < bos) { bos = Math.max(.05, cizgi + 1); vo = 0; dur = 1; neden = onu ? 1 : 3; }
        if (m.v < .2 && bos < 12) { m.tik = neden === m.neden || neden < 3 && m.neden < 3 ? m.tik + dt : 0; m.neden = neden; m.on = onu; } else if (m.v > 1) { m.tik = 0; m.neden = 0; m.on = null; }
        const sy = dur + Math.max(0, m.v * 1.2 + m.v * (m.v - vo) / (2 * Math.sqrt(1.5 * 2.2))), a = clamp(Math.min(clamp((v0 - m.v) * 2, -2.2, 1.7), bos < 200 ? 1.7 * (1 - (sy / Math.max(bos, .05)) ** 2) : 9), -7.5, 1.7); m.fren = lerp(m.fren, a < -.6 || m.v < .1 ? 1 : 0, 1 - Math.exp(-dt * 10));
        m.v = Math.max(0, m.v + a * dt); if (m.v < .02 && a < .05) m.v = 0; m.s0 = m.s; m.s += m.v * dt; m.tek += m.v * dt; if (m.s >= q.L) { m.s -= q.L; m.s0 = m.s; }
        const oh = clamp((hedef - m.o) * 1.1, -.42 * m.v, .42 * m.v); m.oh = lerp(m.oh, clamp(oh, -1.8, 1.8), 1 - Math.exp(-dt * 4)); m.o0 = m.o; m.o += m.oh * dt;
      }
      for (const m of ayrilan) if (m.yon === y) { const p = m.niyet!; Object.assign(m, SERBEST); l.splice(l.indexOf(m), 1); m.sap = p; m.izin = -1; m.s0 = m.s -= p.bas; p.l.push(m); }
      l.sort((a, b) => a.s - b.s);
    }
    this.dolas(dt, engel, px, pz); this.uydur(dt);
    this.yerles(1, 1e9, 1e9); /* tekerler yalnızca çizerken yere basar */ for (const m of this.l) m.steer = lerp(m.steer, m.hs, 1 - Math.exp(-dt * 7));
  }
  private sapaklar: Sapak[][] | null = null; private sonTik = 0;
  private izd = (x: number, z: number, y: number, R: number) => this.izdus(x, z, y, R);
  private govde(m: Araba): Engel { return { x: m.x, z: m.z, h: m.h, yari: YARI, en: EN, vx: m.fx * m.v, vz: m.fz * m.v }; }
  /** Dar geçidin içi duran ya da üstüne gelen bir engelle (veya önündeki takılmış arabayla) doluysa girilmez; engeli döndürür */
  private kapali(m: Araba, g: Gecit, y: number, on: Araba, E: { s: number; o: number; vs: number; en: number; m: Araba | null; g: Engel }[]): Engel | null {
    for (const e of E) if (!e.m && e.vs < .5 && e.s > g.dur[y] && e.s < g.cik[y] + 6 && Math.abs(e.o) < EN + e.en + yanPay(e)) return e.g; return on !== m && on.s > g.dur[y] && on.s < g.cik[y] + 5 && on.v < .3 && on.tik > 3 && on.neden < 3 ? on.on || this.govde(on) : null;
  }
  /** Geri manevra: hedefe ya da arkasındaki şeye 1 m kalana dek yavaşça geri gider */
  private geriGit(m: Araba, dt: number, ar: Araba, E: { s: number; o: number; yari: number; en: number; san?: boolean }[], q: Serit) {
    let g = ar === m ? 1e9 : (m.s - ar.s + q.L) % q.L - 2 * YARI; for (const e of E) { const d = m.s - e.s; if (!e.san && d > 0 && d < 30 && Math.abs(e.o - m.o) < EN + e.en + .3) g = Math.min(g, d - YARI - e.yari); }
    const yol = Math.min(m.s - m.geri, g - 1), v = yol > .05 ? -Math.min(1.7, Math.sqrt(1.6 * yol)) : 0; m.v += clamp(v - m.v, -1.3 * dt, 2.5 * dt); m.v = Math.min(0, m.v); m.s0 = m.s; m.s = Math.max(0, m.s + m.v * dt); m.tek += m.v * dt; m.o0 = m.o; m.tut = -1;
    // karşı şeritten vazgeçti: yanında bir şey yoksa geri giderken kendi şeridine de döner
    m.oh = m.o < -.02 && !E.some(e => !e.san && Math.abs(e.s - m.s) < YARI + e.yari + 1 && e.o > m.o && e.o - e.en < EN + .2) ? Math.min(-m.o * 1.5, .42 * -m.v) : 0; m.o += m.oh * dt; m.fren = lerp(m.fren, v ? 0 : 1, 1 - Math.exp(-dt * 10));
    m.tik += dt; if (m.s - m.geri < .12 || !v && m.v > -.02 && m.tik > 12) { m.geri = -1; m.v = 0; m.tik = 0; m.sabir = 7; }
  }
  /** Sürücülerin kararı, saniyede bir; önden arkaya bakılır ki geri alan arabaya arkasındaki de yer versin */
  private dusun() {
    for (const y of [0, 1]) {
      const q = this.serit[y], l = this.sira[y], N = l.length, tikali: { s: number; t: number }[] = []; if (N < 2) continue;
      for (let i = N - 1; i >= 0; i--) {
        const m = l[i], on = l[(i + 1) % N], ar = l[(i - 1 + N) % N], ara = (on.s - m.s + q.L) % q.L - 2 * YARI, arka = (m.s - ar.s + q.L) % q.L - 2 * YARI, e = m.neden === 1 ? m.on : null; if (e && m.tik > 3) { const d = this.izdus(e.x, e.z, y, 9); tikali.push({ s: d && d[0] > m.s ? d[0] : m.s + 6, t: m.tik }); }
        // işe yarayacak ara sokaklar karardan önce birer birer hazırlanır, oyun takılmaz
        if (e && m.tik > 1 && m.tik < 8) { const p = this.sapakGetir()[y].find(p => p.q === undefined && p.s0 < m.s + 8 && p.s0 > m.s - 190 && p.s1 > m.s + 9); if (p) sapakHazirla(this.D, this.serit, p, this.izd); }
        if (m.geri >= 0) continue;
        // öndeki geri alıyorsa ona yer aç
        if (on.geri >= 0 && ara < 5 && m.v < 1.5) { const h = on.geri - 2 * YARI - 2.2; if (h < m.s - .4 && h > 0) { m.geri = h; m.tik = 0; } continue; }
        // karşıdaki geçiş sırasını almış, bu araba da daralmanın içinde kalmış: sıranın gerisine çekilir
        if (m.v < .2 && m.tik > 1 && m.tut < 0) { let h = -1; for (const k of this.sira[1 - y]) if (k.tut >= 0 && Math.abs(k.x - m.x) + Math.abs(k.z - m.z) < 80) { this.nok(this.serit[1 - y], k.tut, 0, this.A); const c = this.izdus(this.A[0], this.A[1], y, 9), b = this.izdus(k.x, k.z, y, 9); if (c && b && m.s > c[0] - 2 * YARI - 2 && m.s < b[0]) h = c[0] - 2 * YARI - 3; } if (h > 0 && h < m.s - .4) { m.geri = h; m.tik = 0; m.izin = -1; continue; } }
        if (e && e.yari > 1 && m.sabir <= 0 && m.v < .2 && (m.tut < 0 || m.tik > 25)) {
          const uz = Math.hypot(e.x - m.x, e.z - m.z) - YARI - e.yari, bakis = Math.sin(e.h) * m.fx + Math.cos(e.h) * m.fz;
          // burun buruna: yolun genişlediği yere kadar, yol zaten genişse birkaç metre geri al
          if (bakis < -.3 && uz < 9 && m.tik > 2) { let s = m.s; const dar = (u: number) => this.al(q.kar, u) < 2.6; if (dar(m.s) || dar(m.s - 4)) while (s > m.s - 45 && s > 5 && (dar(s) || dar(s - 4))) s -= 2; m.geri = Math.max(1, Math.min(s, m.s - 6)); m.tik = 0; m.izin = -1; continue; }
          // arkasında kaldığı araç solundan geçilemeyecek kadar yakınsa direksiyonu kıracak yer aç
          if (uz < 4.5 && m.tik > 3 && Math.hypot(e.vx, e.vz) < .3) { m.geri = Math.max(1, m.s - 5.5); m.tik = 0; continue; }
        }
        // dar geçidin içinde takılan, karşıdan gelenlere yol açmak için çizgisine döner
        if ((m.neden === 1 || m.neden === 2) && m.tik > 5 && m.sabir <= 0) { const g = this.gecit.find(g => m.s > g.dur[y] + .5 && m.s < g.cik[y]); if (g) { m.geri = g.dur[y] - .8; m.tik = 0; m.izin = -1; continue; } }
        // ileride yol uzun süredir kapalı: ara sokak ara
        let j: { s: number; t: number } | null = null; for (const t of tikali) if (t.s > m.s && t.s - m.s < 190 && t.t > 7) j = t; if (!j) { m.niyet = null; continue; } if (m.niyet) continue;
        let en: Sapak | null = null, puan = 1e9; for (const p of this.sapakGetir()[y]) {
          const u = p.bas + 5 - m.s; if (p.q === null || p.s0 > j.s - 4 || p.s1 < j.s + 9 || u > 70 || u < -36 || p.l.length > 5) continue; if (u > 0 ? ara < u + 1 && on.niyet !== p : arka < -u + 1.5) continue;
          const k = p.boy + (u < -2 ? 60 - 3 * u : 0); if (k < puan && sapakHazirla(this.D, this.serit, p, this.izd)) { puan = k; en = p; }
        }
        if (en) { m.niyet = en; const h = en.bas + 4.5; if (m.s > h + 2) { m.geri = h; m.tik = 0; } }
      }
    }
  }
  private sapakGetir() { return this.sapaklar ||= sapakBul(this.D, this.serit, this.izd).map((l, y) => l.filter(p => !this.gecit.some(g => p.s0 > g.dur[y] - 2 && p.bas < g.cik[y])).sort((a, b) => a.boy - b.boy)); }
  /** Ara sokağın çıkışı dar bir geçidin içine düşüyorsa o geçidin sırası */
  private cikisGecidi(p: Sapak) { return this.gecit.findIndex(g => p.bit > g.dur[p.y] && p.s1 - 12 < g.cik[p.y]); }
  /** Karşı şerit, kesilecek yerde boş mu */
  private karsiAcik(y: number, s: number, sure: number) { return s < 0 || !this.sira[1 - y].some(k => { const d = s - k.s; return d > -7 && d < 7 + k.v * sure; }); }
  /** Şerit boyunca, arabanın önündeki ilk şeye uzaklık ve onun yol yönündeki hızı */
  private onYol(q: Serit, m: Araba, s: number, engel: Engel[], R: number): [number, number] {
    const l = engel.filter(e => Math.abs(e.x - m.x) + Math.abs(e.z - m.z) < R + 14); for (const k of this.l) if (k !== m && Math.abs(k.x - m.x) + Math.abs(k.z - m.z) < R + 14) l.push(this.govde(k)); if (!l.length) return [1e9, 0];
    for (let d = .5; d < R; d += .75) { const u = s + YARI + d; if (u > q.L) break; this.nok(q, u, 0, this.A); for (const e of l) { const a = Math.sin(e.h), b = Math.cos(e.h), dx = this.A[0] - e.x, dz = this.A[1] - e.z; if (Math.abs(dx * a + dz * b) < e.yari + .15 && Math.abs(dx * b - dz * a) < e.en + EN + .2) { const X = this.A[0], Z = this.A[1]; this.nok(q, u - 1, 0, this.A); return [Math.max(.05, d - .5), Math.max(0, e.vx * (X - this.A[0]) + e.vz * (Z - this.A[1]))]; } } } return [1e9, 0];
  }
  private girebilir(p: Sapak, m: Araba, engel: Engel[]) {
    if (!p.q || p.l.some(k => k.s < 14) || !this.karsiAcik(p.y, p.ka, 5)) return false; for (const l of this.sapaklar!) for (const k of l) if (k !== p && k.l.length && k.q && cakisir(p, k)) return false; return this.onYol(p.q, m, Math.max(0, m.s - p.bas), engel, 13)[0] > 12;
  }
  /** Ara sokaktakiler: öndekini ve engelleri izler, sonunda ana yol boşalınca çıkar */
  private dolas(dt: number, engel: Engel[], px: number, pz: number) {
    if (!this.sapaklar) return; for (const l of this.sapaklar) for (const p of l) for (const m of [...p.l]) {
      const q = p.q!, S = this.serit[p.y]; let v0 = this.al(q.hiz, m.s), [bos, vo] = this.onYol(q, m, m.s, engel, 24); const u = p.bek - m.s;
      if (!m.cikis && u < m.v * m.v / 3 + 2 && u > -1) { const s = p.s1, z = this.cikisGecidi(p), g = this.gecit[z]; if ((!g || !this.sira[1 - p.y].some(k => k.izin === z || k.s > g.dur[1 - p.y] - 4 - k.v * 2 && k.s < g.cik[1 - p.y])) && this.karsiAcik(p.y, p.kb, 5) && !this.sira[p.y].some(k => { const d = k.s - s; return d < 13 && d > -9 - k.v * 4; })) m.cikis = true; } if (!m.cikis && u < bos) { bos = Math.max(.05, u + 1); vo = 0; }
      const sy = (u < 3 && !m.cikis ? 1 : 2.2) + Math.max(0, m.v * 1.2 + m.v * (m.v - vo) / (2 * Math.sqrt(3.3))), a = clamp(Math.min(clamp((v0 - m.v) * 2, -2.2, 1.7), bos < 100 ? 1.7 * (1 - (sy / bos) ** 2) : 9), -7.5, 1.7);
      m.fren = lerp(m.fren, a < -.6 || m.v < .1 ? 1 : 0, 1 - Math.exp(-dt * 10)); m.v = Math.max(0, m.v + a * dt); if (m.v < .02 && a < .05) m.v = 0; m.tik = m.v < .2 ? m.tik + dt : 0; m.s0 = m.s; m.s += m.v * dt; m.tek += m.v * dt; m.oh = lerp(m.oh, clamp(-m.o * 1.1, -.42 * m.v, .42 * m.v), 1 - Math.exp(-dt * 4)); m.o0 = m.o; m.o += m.oh * dt;
      const don = (s: number) => { p.l.splice(p.l.indexOf(m), 1); const v = m.v; Object.assign(m, SERBEST); m.kacik = true; m.v = v; m.izin = this.cikisGecidi(p); m.s = s; m.s0 = s; this.sira[p.y].push(m); this.sira[p.y].sort((a, b) => a.s - b.s); };
      if (m.s >= q.L - 5 && this.hed) m.s = Math.min(m.s, q.L - .001); else if (m.s >= q.L - 5) { const k = m.v * dt; don(p.bit - (q.L - m.s)); m.s0 = m.s - k; }
      // ara sokakta kimsenin görmediği yerde takılan araba çizelgesine döner
      else if (!this.hed && m.tik > 20 && Math.hypot(m.x - px, m.z - pz) > 260) { const ce = this.cizelge(m.no, this.saat); this.nok(S, ce, 0, this.A); if (Math.hypot(this.A[0] - px, this.A[1] - pz) > 260 && !this.sira[p.y].some(k => Math.abs(k.s - ce) < 9)) { don(ce); m.v = this.al(S.hiz, ce); m.o = m.o0 = m.oh = 0; } }
    }
  }
  // sollama bitene dek karşıdan gelen olmamalı
  private karsiBos(m: Araba, y: number, bos: number, v0: number, ve: number, ts: number) { const sure = (bos + 14 + (this.al(this.serit[y].kar, m.s) < 2.6 ? 12 : 0)) / Math.max(1.5, Math.max(m.v, v0 * .85) - ve) + 1.5; for (const k of this.sira[1 - y]) { if (m.tut >= 0 && Math.abs(k.x - m.x) + Math.abs(k.z - m.z) < 200) { const c = this.izdus(k.x, k.z, y, 9); if (c && c[0] - YARI > ts + 2 + k.v * k.v / 3) continue; } const dx = k.x - m.x, dz = k.z - m.z, f = dx * m.fx + dz * m.fz; if (f > -6 && Math.hypot(dx, dz) < sure * (m.v * .5 + v0 * .5 + Math.max(k.v, 6)) + 12) return false; } return this.al(this.serit[y].hiz, m.s + 20) > 5; }
  private nok(q: Serit, s: number, o: number, c: Float64Array) { s = clamp(s, 0, q.L - .001); const i = Math.floor(s / ARA), t = s / ARA - i, dx = (q.x[i + 1] - q.x[i]) / ARA, dz = (q.z[i + 1] - q.z[i]) / ARA; c[0] = lerp(q.x[i], q.x[i + 1], t) - dz * o; c[1] = lerp(q.z[i], q.z[i + 1], t) + dx * o; c[2] = lerp(q.y[i], q.y[i + 1], t) + lerp(q.e[i], q.e[i + 1], t) * o; c[3] = lerp(q.e[i], q.e[i + 1], t); }
  private A = new Float64Array(4); private B = new Float64Array(4);
  /** a: önceki adımla bu adım arasındaki yer (0–1). Yön, ön ve arka dingilin şeritteki yerinden bulunur */
  yerles(a: number, px?: number, pz?: number) {
    const { A, B } = this; for (const m of this.l) { const q = m.sap?.q || this.serit[m.yon], s = lerp(m.s0, m.s, a), o = lerp(m.o0, m.o, a), tr = OTO[m.tur], D2 = tr.aks, eg = m.v > .5 ? m.oh / m.v * D2 : 0; this.nok(q, s + D2, o + eg, A); this.nok(q, s - D2, o - eg, B); const dx = A[0] - B[0], dz = A[1] - B[1], L = Math.hypot(dx, dz); if (L > .5) { m.fx = dx / L; m.fz = dz / L; m.h = Math.atan2(dx, dz); } m.x = (A[0] + B[0]) / 2; m.z = (A[1] + B[1]) / 2; m.y = (A[2] + B[2]) / 2; m.pitch = Math.atan2(A[2] - B[2], 2 * D2); m.roll = -Math.atan((A[3] + B[3]) / 2);
      // ön teker, dingilinin şeritte gittiği yöne bakar
      { const k = eg / D2; this.nok(q, s + D2 + 2.4, o + eg + k * 2.4, A); this.nok(q, s + D2 - 1.6, o + eg - k * 1.6, B); const f = Math.atan2(A[0] - B[0], A[1] - B[1]) - m.h; m.hs = clamp(Math.atan2(Math.sin(f), Math.cos(f)), -.6, .6); }
      // yakındakilerin tekerleri tek tek yere basar; uzaktakilere şeridin yüksekliği yeter
      if (px === undefined || Math.abs(m.x - px) + Math.abs(m.z - pz!) < 90) { const g = dortZemin(this.D, m.x, m.z, m.h, tr.iz, tr.aks, -tr.aks, tr.R); const p = tekerPay(g, g.y, g.pitch, g.roll, tr.iz, tr.aks, -tr.aks); m.y = g.y + p.kalk; m.pitch = g.pitch; m.roll = g.roll; m.tk = p.t; } }
  }
  /** Bir arabanın içindeki nokta en yakın kenardan dışarı itilir: [dx, dz, arabanın hızı] */
  it(x: number, z: number, R: number): [number, number, number] | null { for (const m of this.l) { const dx = x - m.x, dz = z - m.z; if (Math.abs(dx) + Math.abs(dz) > 6) continue; const b = dx * m.fx + dz * m.fz, a = dz * m.fx - dx * m.fz, u = YARI + R - Math.abs(b), k = EN + R - Math.abs(a); if (u <= 0 || k <= 0) continue; return u < k ? [m.fx * Math.sign(b || 1) * u, m.fz * Math.sign(b || 1) * u, m.v] : [-m.fz * Math.sign(a || 1) * k, m.fx * Math.sign(a || 1) * k, m.v]; } return null; }
}

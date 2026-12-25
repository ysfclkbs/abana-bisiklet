// Ana cadde trafiği: arabalar haritanın bir ucundan öbür ucuna, meydandan geçen tek uzun hat boyunca gider; ara sokağa girmez, geri dönmez.
// Her yönün kendi şeridi vardır. Her arabanın bir çizelgesi vardır: ortak saatin (bütün oyuncularda aynı) her anında nerede olacağı bellidir, bu yüzden herkes aynı arabayı aynı yerde görür.
// Oyuncu yolu kesince araba çizelgesinin gerisinde kalır, yol açılınca biraz hızlanıp yerine döner. Filmde yer doğrudan t'nin çizelgesidir.
import { dortZemin, tekerPay } from './zemin';
import type { Dunya, Yol } from './tipler';
import { SegIndex, clamp, lerp, smooth } from './geo';
const ARA = 2 /* şerit örnekleri arası, m */, MEYDAN = [14.5, 3.2], YARI = 2.15, EN = .85, ANA = /^(primary|secondary|tertiary)$/;
/** Bir yönün şeridi: 2 m arayla yer, yükseklik, yana eğim ve hız sınırı */
export interface Serit { n: number; L: number; x: Float32Array; z: Float32Array; y: Float32Array; e: Float32Array; hiz: Float32Array; /** şerit ortasından yolun sol kenarına uzaklık */ sol: Float32Array; /** o yere kaç saniyede varılır (engelsiz) */ sure: Float32Array; }
/** yari, en: boyunun ve eninin yarısı; vx, vz: hızı */
export interface Engel { x: number; z: number; h: number; yari: number; en: number; vx: number; vz: number; }
export interface Araba { no: number; yon: number; s: number; v: number; /** şerit ortasından sağa kayma */ o: number; oh: number; s0: number; o0: number; x: number; z: number; y: number; h: number; pitch: number; roll: number; /** tekerlerin gövdeye göre oynaması */ tk: number[]; fx: number; fz: number; tek: number; fren: number; bas: number; }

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

function seritKur(D: Dunya, yon: number): Serit | null {
  const p = hatBul(D, yon); if (!p || p.length < 3) return null;
  // yumuşatma: köşeler yay olur. Pencere kısa tutulur ki şerit yolun içinde kalsın
  const boy = [0]; for (let i = 1; i < p.length; i++) boy.push(boy[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z)); const L0 = boy[boy.length - 1], n0 = Math.floor(L0 / .5) + 1, X = new Float64Array(n0), Z = new Float64Array(n0), W = new Float64Array(n0), O = new Float64Array(n0);
  for (let i = 0, k = 0; i < n0; i++) { const s = Math.min(L0, i * .5); while (k < p.length - 2 && boy[k + 1] < s) k++; const t = clamp((s - boy[k]) / Math.max(1e-6, boy[k + 1] - boy[k]), 0, 1); X[i] = lerp(p[k].x, p[k + 1].x, t); Z[i] = lerp(p[k].z, p[k + 1].z, t); W[i] = p[k + 1].w; O[i] = p[k + 1].w * .22; }
  const ort = (a: Float64Array, r: number) => { const n = a.length, T = new Float64Array(n + 1), o = new Float64Array(n); for (let i = 0; i < n; i++) T[i + 1] = T[i] + a[i]; for (let i = 0; i < n; i++) { const q = Math.min(r, i, n - 1 - i); o[i] = (T[i + q + 1] - T[i - q]) / (2 * q + 1); } return o; };
  let x: Float64Array = X, z: Float64Array = Z; for (const r of [6, 6]) { x = ort(x, r); z = ort(z, r); } const w = ort(ort(W, 20), 20), o = ort(ort(O, 20), 20), sx = new Float64Array(n0), sz = new Float64Array(n0);
  for (let i = 0; i < n0; i++) { const a = Math.max(0, i - 2), b = Math.min(n0 - 1, i + 2), dx = x[b] - x[a], dz = z[b] - z[a], L = Math.hypot(dx, dz) || 1; sx[i] = x[i] - dz / L * o[i]; sz[i] = z[i] + dx / L * o[i]; }
  let lx: Float64Array = sx, lz: Float64Array = sz; for (const r of [14, 14]) { lx = ort(lx, r); lz = ort(lz, r); }
  // eşit aralıklı örnekler
  const S = [0]; for (let i = 1; i < n0; i++) S.push(S[i - 1] + Math.hypot(lx[i] - lx[i - 1], lz[i] - lz[i - 1])); const L = S[n0 - 1], n = Math.floor(L / ARA) + 1, F = () => new Float32Array(n), r: Serit = { n, L: (n - 1) * ARA, x: F(), z: F(), y: F(), e: F(), hiz: F(), sol: F(), sure: F() };
  for (let i = 0, k = 0; i < n; i++) { const s = i * ARA; while (k < n0 - 2 && S[k + 1] < s) k++; const t = clamp((s - S[k]) / Math.max(1e-6, S[k + 1] - S[k]), 0, 1); r.x[i] = lerp(lx[k], lx[k + 1], t); r.z[i] = lerp(lz[k], lz[k + 1], t); r.sol[i] = w[k] / 2 + o[k]; }
  // yola taşan duvar ve park etmiş arabadan 1,3 m uzak kalacak kadar, önceden ve yumuşakça kayar
  { let k = new Float64Array(n); for (let i = 1; i + 1 < n; i++) { const w = D.bSeg.near(r.x[i], r.z[i], 1.3, a => !a.toros && (a.top ?? 99) > r.y[i] + .3 && !(a.top < D.G.at(r.x[i], r.z[i]))); if (!w) continue; const dx = r.x[i + 1] - r.x[i - 1], dz = r.z[i + 1] - r.z[i - 1]; k[i] = (1.3 - w.d) * ((w.x - r.x[i]) * -dz + (w.z - r.z[i]) * dx > 0 ? -1 : 1); }
    const g = new Float64Array(n); for (let i = 0; i < n; i++) for (let u = Math.max(0, i - 6); u <= Math.min(n - 1, i + 6); u++) if (Math.abs(k[u]) > Math.abs(g[i])) g[i] = k[u]; k = ort(ort(g, 3), 3) as Float64Array<ArrayBuffer>; const x0 = r.x.slice(), z0 = r.z.slice(); for (let i = 1; i + 1 < n; i++) if (k[i]) { const dx = x0[i + 1] - x0[i - 1], dz = z0[i + 1] - z0[i - 1], l = Math.hypot(dx, dz) || 1; r.x[i] -= dz / l * k[i]; r.z[i] += dx / l * k[i]; r.sol[i] += k[i]; } }
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = r.x[b] - r.x[a], dz = r.z[b] - r.z[a], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, yer = (u: number) => D.surface(r.x[i] + nx * u, r.z[i] + nz * u); r.y[i] = yer(0); r.e[i] = (yer(.7) - yer(-.7)) / 1.4;
    // hız: şehir içi 38, meydan 27, dışarısı 65 km/sa; virajda yana ivme 2 m/sn²'yi geçmez
    let v = D.bSeg.near(r.x[i], r.z[i], 28) ? 10.5 : 18; v = Math.min(v, lerp(7.5, 18, smooth(35, 130, Math.hypot(r.x[i] - MEYDAN[0], r.z[i] - MEYDAN[1])))); const c = Math.max(0, i - 2), d = Math.min(n - 1, i + 2), A = Math.atan2(r.x[i] - r.x[c], r.z[i] - r.z[c]), B = Math.atan2(r.x[d] - r.x[i], r.z[d] - r.z[i]), eg = Math.abs(Math.atan2(Math.sin(B - A), Math.cos(B - A))) / (2 * ARA); r.hiz[i] = i > 2 && i < n - 3 ? Math.min(v, Math.sqrt(2 / Math.max(eg, 1e-4))) : v;
  }
  // önceden yavaşla, sonra yavaş yavaş hızlan (1,5 ve 1 m/sn²); hat halka gibi işlenir
  for (let t = 0; t < 2; t++) { for (let i = 2 * n - 1; i >= 0; i--) { const a = i % n, b = (i + 1) % n; r.hiz[a] = Math.min(r.hiz[a], Math.sqrt(r.hiz[b] ** 2 + 3 * ARA)); } for (let i = 1; i < 2 * n; i++) { const a = i % n, b = (i - 1) % n; r.hiz[a] = Math.min(r.hiz[a], Math.sqrt(r.hiz[b] ** 2 + 2 * ARA)); } }
  for (let i = 1; i < n; i++) r.sure[i] = r.sure[i - 1] + ARA * 2 / (r.hiz[i] + r.hiz[i - 1]); return r;
}

export class Trafik {
  serit: Serit[] = []; l: Araba[] = []; private ix = new SegIndex(24); private sira: Araba[][] = [[], []];
  /** adet: yön başına araba */
  constructor(private D: Dunya, readonly adet = 24) { }
  /** Yollar değişince hat yeniden bulunur */
  kur() {
    const s = [seritKur(this.D, 1), seritKur(this.D, -1)]; this.serit = s[0] && s[1] ? s as Serit[] : []; this.ix = new SegIndex(24); this.serit.forEach((q, y) => { for (let i = 0; i + 1 < q.n; i++) this.ix.add(q.x[i], q.z[i], q.x[i + 1], q.z[i + 1], y * 1e6 + i); }); if (!this.serit.length) { this.l.length = 0; this.sira = [[], []]; return; }
    if (!this.l.length) for (let i = 0; i < 2 * this.adet; i++) this.l.push({ no: i, yon: i % 2, s: 0, v: 0, o: 0, oh: 0, s0: 0, o0: 0, x: 0, z: 0, y: 0, h: 0, pitch: 0, roll: 0, fx: 0, fz: 1, tek: 0, fren: 0, bas: 0, tk: [0, 0, 0, 0] });
    this.otur(this.saat);
  }
  /** ortak saat, saniye */
  private saat = 0;
  /** Arabaları t anındaki çizelge yerlerine koyar */
  private otur(t: number) { this.saat = t; this.film(t); for (const m of this.l) { m.v = this.al(this.serit[m.yon].hiz, m.s); m.oh = m.fren = 0; } for (const y of [0, 1]) this.sira[y] = this.l.filter(m => m.yon === y).sort((a, b) => a.s - b.s); }
  private al(a: Float32Array, s: number) { const i = clamp(Math.floor(s / ARA), 0, a.length - 2); return lerp(a[i], a[i + 1], clamp(s / ARA - i, 0, 1)); }
  /** Yalnızca t'ye bağlı yer: hepsi aynı hız çizelgesiyle, eşit zaman aralığıyla gider */
  film(t: number) { this.l.forEach((m, i) => { m.s = m.s0 = this.cizelge(i, t); m.o = m.o0 = 0; }); this.yerles(1); }
  /** i. arabanın t anında şeridinde olması gereken yer */
  private cizelge(i: number, t: number) { const y = this.l[i].yon, q = this.serit[y], T = q.sure[q.n - 1], u = (((i >> 1) + (y ? .37 : 0) + (i * .618 % 1) * .45) / this.adet * T + t) % T; let a = 0, b = q.n - 1; while (b - a > 1) { const c = (a + b) >> 1; q.sure[c] <= u ? a = c : b = c; } return Math.min(q.L - .001, (a + (u - q.sure[a]) / (q.sure[b] - q.sure[a])) * ARA); }
  /** Şeridin yanındaki yerin karşılığı: [yön, şerit boyunca yer, sağa uzaklık] */
  private izdus(x: number, z: number, y: number, R: number): [number, number] | null { const q = this.ix.near(x, z, R, (r: any) => (r >= 1e6 ? 1 : 0) === y); if (!q) return null; const S = this.serit[y], i = q.ref - y * 1e6, dx = S.x[i + 1] - S.x[i], dz = S.z[i + 1] - S.z[i], L = Math.hypot(dx, dz) || 1; return [(i + Math.hypot(q.x - S.x[i], q.z - S.z[i]) / L) * ARA, ((x - S.x[i]) * -dz + (z - S.z[i]) * dx) / L]; }
  /** Oyunun bir adımı. simdi: ortak saat (saniye); verilmezse saat adımlarla ilerler. px, pz: bakan oyuncunun yeri */
  adim(dt: number, engel: Engel[], simdi: number | null = null, px = 1e9, pz = 1e9) {
    if (!this.serit.length) return; const S = this.serit; this.saat += dt;
    // saat küçük farkı sezdirmeden kapatır; sekme arkada kaldıysa ya da ortak saat yeni öğrenildiyse arabalar doğrudan yerlerine konur
    if (simdi !== null) { const f = simdi - this.saat; if (Math.abs(f) > 1.5) return this.otur(simdi); this.saat += clamp(f, -.25 * dt, .25 * dt); }
    // engellerin şeritlerdeki yeri; sollayan araba karşı şeridin engelidir
    const E: { s: number; o: number; vs: number; vo: number; yari: number; en: number; m: Araba | null }[][] = [[], []];
    const ekle = (g: Engel, y: number, m: Araba | null) => { const q = this.izdus(g.x, g.z, y, 9); if (!q) return; const i = clamp(Math.floor(q[0] / ARA), 0, S[y].n - 2), dx = (S[y].x[i + 1] - S[y].x[i]) / ARA, dz = (S[y].z[i + 1] - S[y].z[i]) / ARA, c = Math.abs(Math.sin(g.h) * dx + Math.cos(g.h) * dz), k = Math.sqrt(Math.max(0, 1 - c * c)); E[y].push({ s: q[0], o: q[1], vs: g.vx * dx + g.vz * dz, vo: g.vz * dx - g.vx * dz, yari: g.yari * c + g.en * k, en: g.en * c + g.yari * k, m }); };
    for (const g of engel) for (const y of [0, 1]) ekle(g, y, null); for (const m of this.l) if (m.o < -1.2) ekle({ x: m.x, z: m.z, h: m.h, yari: YARI, en: EN, vx: m.fx * m.v, vz: m.fz * m.v }, 1 - m.yon, m);
    for (const y of [0, 1]) {
      const q = S[y], l = this.sira[y], N = l.length; for (let i = 0; i < N; i++) {
        const m = l[i], on = l[(i + 1) % N], ce = this.cizelge(m.no, this.saat); let ge = ce - m.s; ge -= Math.round(ge / q.L) * q.L;
        // çok geride kalan araba, iki yeri de oyuncunun görüşünden uzaksa çizelgesine döner
        if (Math.abs(ge) > 260 && Math.hypot(m.x - px, m.z - pz) > 420) { this.nok(q, ce, 0, this.A); if (Math.hypot(this.A[0] - px, this.A[1] - pz) > 420) { m.s = m.s0 = ce; m.v = this.al(q.hiz, ce); m.o = m.o0 = m.oh = 0; continue; } }
        const yol = this.al(q.hiz, m.s), iste = clamp(this.al(q.hiz, ce) + ge * .35, yol * .6, yol * 1.3); let v0 = Math.max(1.5, iste), bos = (on.s - m.s + q.L) % q.L - 2 * YARI, vo = on.v, dur = 2.4, hedef = 0, surun = false; if (N < 2) bos = 1e9;
        for (const e of E[y]) {
          let d = e.s - m.s; if (d < -q.L / 2) d += q.L; if (d < -(YARI + e.yari + 3) || d > 75) continue; const yan = e.o + clamp(e.vo, -2, 2) * .5, g = d - YARI - e.yari, pay = EN + e.en + .4;
          // yavaş ya da duran engelin soluna geçilir: yolun solu yetiyorsa ve karşıdan gelen yoksa
          if (!e.m && e.vs < v0 * .6 && yan > -1.2) { const h = Math.min(0, yan - pay - .5); if (h < 0 && h > 1.05 - this.al(q.sol, m.s) && (m.o < h * .5 || h > 2 - .61 * this.al(q.sol, m.s) || g > 3 && g < 26 && this.karsiBos(m, y, g, v0, e.vs))) { hedef = Math.min(hedef, h); const gerek = Math.max(0, m.o - h) / .4 + .8; if (g > gerek || Math.abs(yan - m.o) >= pay) continue; if (g > (m.o - h - .9) / .42) { surun = true; continue; } } }
          if (Math.abs(yan - m.o) >= pay || g < -.5 && d < 0) continue; if (g < bos) { bos = Math.max(.05, g); vo = Math.max(0, e.vs); dur = 7.5; }
        }
        if (surun) v0 = Math.min(v0, 1.5); // direksiyonu kırıp ağır ağır çıkar
        // çizelgeyi izler; önünde biri varsa IDM'nin izin verdiği kadar
        const sy = dur + Math.max(0, m.v * 1.2 + m.v * (m.v - vo) / (2 * Math.sqrt(1.5 * 2.2))), a = clamp(Math.min(clamp((v0 - m.v) * 2, -2.2, 1.7), bos < 200 ? 1.7 * (1 - (sy / Math.max(bos, .05)) ** 2) : 9), -7.5, 1.7); m.fren = lerp(m.fren, a < -.6 || m.v < .1 ? 1 : 0, 1 - Math.exp(-dt * 10));
        m.v = Math.max(0, m.v + a * dt); if (m.v < .02 && a < .05) m.v = 0; m.s0 = m.s; m.s += m.v * dt; m.tek += m.v * dt; if (m.s >= q.L) { m.s -= q.L; m.s0 = m.s; }
        const oh = clamp((hedef - m.o) * 1.1, -.42 * m.v, .42 * m.v); m.oh = lerp(m.oh, clamp(oh, -1.8, 1.8), 1 - Math.exp(-dt * 4)); m.o0 = m.o; m.o += m.oh * dt;
      }
      l.sort((a, b) => a.s - b.s);
    }
    this.yerles(1, 1e9, 1e9); // tekerler yalnızca çizerken yere basar
  }
  // sollama bitene dek karşıdan gelen olmamalı
  private karsiBos(m: Araba, y: number, bos: number, v0: number, ve: number) { const sure = (bos + 14) / Math.max(1.5, Math.max(m.v, v0 * .85) - ve) + 1.5; for (const k of this.sira[1 - y]) { const dx = k.x - m.x, dz = k.z - m.z, f = dx * m.fx + dz * m.fz; if (f > -6 && Math.hypot(dx, dz) < sure * (m.v * .5 + v0 * .5 + Math.max(k.v, 6)) + 12) return false; } return this.al(this.serit[y].hiz, m.s + 20) > 5; }
  private nok(q: Serit, s: number, o: number, c: Float64Array) { s = clamp(s, 0, q.L - .001); const i = Math.floor(s / ARA), t = s / ARA - i, dx = (q.x[i + 1] - q.x[i]) / ARA, dz = (q.z[i + 1] - q.z[i]) / ARA; c[0] = lerp(q.x[i], q.x[i + 1], t) - dz * o; c[1] = lerp(q.z[i], q.z[i + 1], t) + dx * o; c[2] = lerp(q.y[i], q.y[i + 1], t) + lerp(q.e[i], q.e[i + 1], t) * o; c[3] = lerp(q.e[i], q.e[i + 1], t); }
  private A = new Float64Array(4); private B = new Float64Array(4);
  /** a: önceki adımla bu adım arasındaki yer (0–1). Yön, ön ve arka dingilin şeritteki yerinden bulunur */
  yerles(a: number, px?: number, pz?: number) {
    const { A, B } = this; for (const m of this.l) { const q = this.serit[m.yon], s = lerp(m.s0, m.s, a), o = lerp(m.o0, m.o, a), eg = m.v > .5 ? m.oh / m.v * 1.27 : 0; this.nok(q, s + 1.27, o + eg, A); this.nok(q, s - 1.26, o - eg, B); const dx = A[0] - B[0], dz = A[1] - B[1], L = Math.hypot(dx, dz); if (L > .5) { m.fx = dx / L; m.fz = dz / L; m.h = Math.atan2(dx, dz); } m.x = (A[0] + B[0]) / 2; m.z = (A[1] + B[1]) / 2; m.y = (A[2] + B[2]) / 2; m.pitch = Math.atan2(A[2] - B[2], 2.53); m.roll = -Math.atan((A[3] + B[3]) / 2);
      // yakındakilerin tekerleri tek tek yere basar; uzaktakilere şeridin yüksekliği yeter
      if (px === undefined || Math.abs(m.x - px) + Math.abs(m.z - pz!) < 90) { const g = dortZemin(this.D, m.x, m.z, m.h, .745, 1.27, -1.26, .31); const p = tekerPay(g, g.y, g.pitch, g.roll, .745, 1.27, -1.26); m.y = g.y + p.kalk; m.pitch = g.pitch; m.roll = g.roll; m.tk = p.t; } }
  }
  /** Bir arabanın içindeki nokta en yakın kenardan dışarı itilir: [dx, dz, arabanın hızı] */
  it(x: number, z: number, R: number): [number, number, number] | null { for (const m of this.l) { const dx = x - m.x, dz = z - m.z; if (Math.abs(dx) + Math.abs(dz) > 6) continue; const b = dx * m.fx + dz * m.fz, a = dz * m.fx - dx * m.fz, u = YARI + R - Math.abs(b), k = EN + R - Math.abs(a); if (u <= 0 || k <= 0) continue; return u < k ? [m.fx * Math.sign(b || 1) * u, m.fz * Math.sign(b || 1) * u, m.v] : [-m.fz * Math.sign(a || 1) * k, m.fx * Math.sign(a || 1) * k, m.v]; } return null; }
}

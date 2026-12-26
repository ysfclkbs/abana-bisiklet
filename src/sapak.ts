// Ana yol tıkanınca arabaların dolaşabildiği ara sokak yolları: ana yoldan ayrılır, yan sokaklardan geçer, ileride yine ana yola çıkar.
// Yalnızca yol verisinden bulunur; bütün oyuncularda aynı çıkar. Şeridi ilk gerektiğinde hazırlanır.
import type { Dunya, Yol } from './tipler';
import { clamp, lerp } from './geo';
import { ornekle, type Araba, type Serit } from './trafik';
const ARA = 2, YAN = 2.6 /* ana şeritten bu kadar uzaktaki araba ana yolu kapatmaz */;
export interface Sapak {
  y: number; /** ana şeritte: yolun çizildiği ilk ve son yer */ bas: number; bit: number; /** ana şeritte: ayrılma ve dönme kavşağı */ s0: number; s1: number; boy: number; yol: { x: number; z: number; w: number }[]; /** null: geçilemiyor, undefined: henüz hazırlanmadı */ q?: Serit | null;
  /** yol boyunca: ana yolun boşaldığı yer ve dönüşte bekleme çizgisi */ giris: number; bek: number; /** ayrılırken ve dönerken karşı şeridi kestiği yer (karşı şerit boyunca, -1: kesmez) */ ka: number; kb: number; l: Araba[];
}
type Izdus = (x: number, z: number, y: number, R: number) => [number, number] | null;

export function sapakBul(D: Dunya, S: Serit[], izdus: Izdus): Sapak[][] {
  const ad = (x: number, z: number) => x.toFixed(1) + ',' + z.toFixed(1), Y = D.roads.filter(r => r.w >= 4.4 && !/footway|path|steps|track|cycleway/.test(r.c));
  interface Dugum { x: number; z: number; ana: ([number, number] | null)[]; k: { n: Dugum; u: number; w: number }[]; }
  const N = new Map<string, Dugum>(), al = (x: number, z: number) => { const k = ad(x, z); let q = N.get(k); if (!q) N.set(k, q = { x, z, ana: [0, 1].map(y => { const i = izdus(x, z, y, 4.5); return i && Math.abs(i[1]) < 4 ? i : null; }), k: [] }); return q; };
  const uc = new Map<string, Yol[]>(); for (const r of Y) { const k = [ad(r.p[0], r.p[1]), ad(r.p[r.p.length - 2], r.p[r.p.length - 1])].sort().join('|'), l = uc.get(k); l ? l.push(r) : uc.set(k, [r]); }
  for (const r of Y) for (let i = 0; i + 3 < r.p.length; i += 2) { const p = al(r.p[i], r.p[i + 1]), q = al(r.p[i + 2], r.p[i + 3]), m = [(p.x + q.x) / 2, (p.z + q.z) / 2]; if ([0, 1].some(y => p.ana[y] && q.ana[y] && izdus(m[0], m[1], y, 4.5))) continue; const u = Math.hypot(q.x - p.x, q.z - p.z); if (u < .05) continue; p.k.push({ n: q, u, w: r.w }); q.k.push({ n: p, u, w: r.w }); }
  const sonuc: Sapak[][] = [[], []], dugum = [...N.values()];
  for (const y of [0, 1]) for (const b of dugum) {
    if (!b.ana[y] || !b.k.length) continue; const s0 = b.ana[y]![0]; if (s0 < 60 || s0 > S[y].L - 200) continue;
    const U = new Map([[b, 0]]), G = new Map<Dugum, { n: Dugum; w: number }>(), Q: [number, Dugum][] = [[0, b]], bit = new Set<Dugum>(), l: Sapak[] = [];
    while (Q.length) {
      let k = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[k][0]) k = i; const [u, n] = Q.splice(k, 1)[0]; if (bit.has(n)) continue; bit.add(n);
      // ana yola değen düğümde yol biter
      if (n !== b && (n.ana[0] || n.ana[1])) { const s1 = n.ana[y]?.[0], d = s1 === undefined ? 0 : s1 - s0; if (s1 !== undefined && d > 24 && d < 900 && u < 2.6 * d + 220 && s1 < S[y].L - 60) { const yol = [{ x: n.x, z: n.z, w: G.get(n)!.w }]; for (let q = n; q !== b;) { const g = G.get(q)!; q = g.n; yol.push({ x: q.x, z: q.z, w: g.w }); } l.push({ y, s0, s1, bas: s0 - 22, bit: s1 + 22, boy: u, yol: yol.reverse(), giris: 0, bek: 0, ka: -1, kb: -1, l: [] }); } continue; }
      for (const e of n.k) { const v = u + e.u; if (v < 750 && v < (U.get(e.n) ?? 1e9)) { U.set(e.n, v); G.set(e.n, { n, w: e.w }); Q.push([v, e.n]); } }
    }
    sonuc[y].push(...l.sort((p, q) => p.boy - q.boy).slice(0, 8));
  }
  return sonuc;
}

/** Yolun şeridi: ana şeritten yumuşakça ayrılır, sokağın sağından gider, ana şeride yumuşakça girer. Sığmayan ya da duvara değen yol null olur */
export function sapakHazirla(D: Dunya, S: Serit[], p: Sapak, izdus: Izdus): Serit | null {
  if (p.q !== undefined) return p.q; p.q = null; const X: number[] = [], Z: number[] = [], W: number[] = [], O: number[] = [], A = S[p.y];
  const ana = (a: number, b: number) => { for (let s = a; s <= b; s += .5) { const i = clamp(Math.floor(s / ARA), 0, A.n - 2), t = s / ARA - i; X.push(lerp(A.x[i], A.x[i + 1], t)); Z.push(lerp(A.z[i], A.z[i + 1], t)); W.push(8); O.push(1.7); } }, y = p.yol;
  const duz = (x: number, z: number, w: number, o: number) => { const n = X.length - 1, x0 = X[n], z0 = Z[n], d = Math.hypot(x - x0, z - z0), m = Math.max(1, Math.round(d / .5)); for (let i = 1; i <= m; i++) { X.push(lerp(x0, x, i / m)); Z.push(lerp(z0, z, i / m)); W.push(w); O.push(o); } };
  ana(p.bas, p.s0 - 6); { let u = 0; for (let i = 1; i < y.length; i++) { const a = y[i - 1], b = y[i], d = Math.hypot(b.x - a.x, b.z - a.z) || 1, dx = (b.x - a.x) / d, dz = (b.z - a.z) / d, o = b.w * .2; for (let s = 0; s < d; s += 1) { const k = u + s; if (k < 7 || k > p.boy - 7) continue; duz(a.x + dx * s - dz * o, a.z + dz * s + dx * o, b.w, o); } u += d; } }
  { const n = X.length, i = Math.floor((p.s1 + 6) / ARA), t = (p.s1 + 6) / ARA - i; if (n < 10) return null; duz(lerp(A.x[i], A.x[i + 1], t), lerp(A.z[i], A.z[i + 1], t), 8, 1.7); ana(p.s1 + 6.5, p.bit); }
  const n = X.length, ort = (a: number[] | Float64Array, r: number) => { const T = new Float64Array(n + 1), o = new Float64Array(n); for (let i = 0; i < n; i++) T[i + 1] = T[i] + a[i]; for (let i = 0; i < n; i++) { const q = Math.min(r, i, n - 1 - i); o[i] = (T[i + q + 1] - T[i - q]) / (2 * q + 1); } return o; };
  const q = ornekle(D, ort(ort(X, 7), 7), ort(ort(Z, 7), 7), Float64Array.from(W), Float64Array.from(O), null, 7); if (q.n < 24) return null; const bit = izdus(q.x[q.n - 1], q.z[q.n - 1], p.y, 6); if (!bit || Math.abs(bit[1]) > .3) return null; p.bit = bit[0]; // örnekler 2 m'de bir: yolun gerçek bittiği yer
  const uz = Array.from({ length: q.n }, (_, i) => [0, 1].map(k => { const o = izdus(q.x[i], q.z[i], k, 8); return o ? [Math.abs(o[1]), o[0]] : [9, 0]; })), yak = (i: number) => Math.min(uz[i][0][0], uz[i][1][0]) < YAN;
  let a = 0, b = q.n - 1; while (a < q.n && yak(a)) a++; while (b > 0 && yak(b)) b--; p.giris = a * ARA + 2.5; p.bek = b * ARA - 3.2; if (p.bek < p.giris + 8) return null;
  for (let i = 1; i + 1 < q.n; i++) {
    if (i > a && i < b && yak(i)) return null; if (D.bSeg.near(q.x[i], q.z[i], .95, w => !w.toros && (w.top ?? 99) > q.y[i] + .3 && !(w.top < D.G.at(q.x[i], q.z[i])))) return null;
    const j = Math.max(0, i - 2), k = Math.min(q.n - 1, i + 2), f = Math.atan2(q.x[k] - q.x[i], q.z[k] - q.z[i]) - Math.atan2(q.x[i] - q.x[j], q.z[i] - q.z[j]); if (Math.abs(Math.atan2(Math.sin(f), Math.cos(f))) > 1.2) return null;
  }
  const kes = (i0: number, i1: number) => { let e = 1.7, s = -1; for (let i = i0; i <= i1; i++) if (uz[i][1 - p.y][0] < e) { e = uz[i][1 - p.y][0]; s = uz[i][1 - p.y][1]; } return s; }; p.ka = kes(0, a); p.kb = kes(b, q.n - 1); return p.q = q;
}

/** Dar sokakta karşı karşıya gelecek iki yol aynı anda kullanılmaz */
const cakis = new WeakMap<Sapak, Map<Sapak, boolean>>();
export function cakisir(a: Sapak, b: Sapak): boolean {
  let m = cakis.get(a); if (!m) cakis.set(a, m = new Map); const v = m.get(b); if (v !== undefined) return v; const p = a.q!, q = b.q!; let r = false;
  const i0 = Math.ceil(a.giris / ARA), i1 = Math.floor(a.bek / ARA), j0 = Math.ceil(b.giris / ARA), j1 = Math.floor(b.bek / ARA); for (let i = Math.max(1, i0); i < i1 && !r; i++) for (let j = Math.max(1, j0); j < j1; j++) if (Math.abs(p.x[i] - q.x[j]) + Math.abs(p.z[i] - q.z[j]) < 3.2 && (p.x[i] - p.x[i - 1]) * (q.x[j] - q.x[j - 1]) + (p.z[i] - p.z[i - 1]) * (q.z[j] - q.z[j - 1]) < -.8) { r = true; break; }
  m.set(b, r); return r;
}

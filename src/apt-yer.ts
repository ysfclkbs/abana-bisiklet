// Kavşaktaki köşe apartmanıyla balkonlu komşusu arasındaki toprak otoparkın yerleri ve zemini. Hepsi köşe apartmanının cadde duvarına göre hesaplanır; bina düzenleyicide taşınırsa birlikte gider.
import type { Dunya } from './tipler';
import { tabanBul } from './taban';
export type N2 = [number, number];
const KOSE = '-148.5_130.1', KOMSU = 'n41';
/** Yerel yer: s cadde boyunca (köşe apartmanının otopark köşesi 0, komşuya doğru artar), d duvar hizasından içeri. yon(s, d): yerel yönün dünya açısı */
export interface AptYer { yer(s: number, d: number): N2; ic(x: number, z: number): N2; yon(s: number, d: number): number; toprak: N2[]; cit: N2[]; kutu: number[]; }
/** toprağın köşeleri [s, d]; caddeye açılan ilk kenarla bina diplerinde toprak kesintisiz, YUMUSAK kenarlarda ota karışır */
export const ALAN: N2[] = [[-.2, -.5], [12.7, -.5], [12.7, 3.3], [9, 3.3], [9, 9.6], [5.2, 9.6], [5.2, 18.3], [-8.4, 18.3], [-8.4, 12], [-3.5, 11.8], [-3.5, 9.4], [-.2, 9.4]];
const YUMUSAK = [6, 7], CIT: N2[] = [[5.4, 18.9], [-2, 19.1], [-8.6, 18.9], [-9.4, 15]];
/** otoparkın caddeden arkaya yükselişi (metre başına) */
const EGIM = .05;
let son: { idx: any; y: AptYer | null } | null = null;
export function aptYer(D: Dunya): AptYer | null {
  if (son?.idx === D.bIdx) return son!.y; const b = D.blds.find(b => b.key === KOSE), p = b?.p; son = { idx: D.bIdx, y: null }; if (!b || b.oz === 0 || !p || p.length !== 26) return null;
  const L = Math.hypot(p[16] - p[18], p[17] - p[19]) || 1, sx = (p[16] - p[18]) / L, sz = (p[17] - p[19]) / L, dx = sz, dz = -sx, yer = (s: number, d: number): N2 => [p[16] + sx * s + dx * d, p[17] + sz * s + dz * d], k = [...ALAN, ...CIT].map(q => yer(...q)), X = k.map(q => q[0]), Z = k.map(q => q[1]);
  return son.y = { yer, ic: (x, z) => [(x - p[16]) * sx + (z - p[17]) * sz, (x - p[16]) * dx + (z - p[17]) * dz], yon: (s, d) => Math.atan2(sx * s + dx * d, sz * s + dz * d), toprak: ALAN.map(q => yer(...q)), cit: CIT.map(q => yer(...q)), kutu: [Math.min(...X) - 4, Math.min(...Z) - 4, Math.max(...X) + 4, Math.max(...Z) + 4] };
}
/** [toprağın içinde mi, yumuşak kenarlara uzaklık, bütün kenarlara uzaklık] */
export function aptIci(s: number, d: number): [boolean, number, number] { let ic = false, y = 1e9, h = 1e9; const n = ALAN.length; for (let i = 0; i < n; i++) { const a = ALAN[i], b = ALAN[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((s - a[0]) * dx + (d - a[1]) * dz) / (dx * dx + dz * dz))), u = Math.hypot(s - a[0] - dx * t, d - a[1] - dz * t); if (a[1] > d !== b[1] > d && s < dx * (d - a[1]) / dz + a[0]) ic = !ic; h = Math.min(h, u); if (YUMUSAK.includes(i)) y = Math.min(y, u); } return [ic, y, h]; }
/** (x,z) otoparkın mı: ot, kaldırım ve sokak eşyası konmaz. agac: haritadaki ağaçlar çit bitkisine ve otoparkın 2 m yanına da girmez */
export function aptAlani(D: Dunya, x: number, z: number, agac = false) {
  const y = aptYer(D); if (!y || x < y.kutu[0] || z < y.kutu[1] || x > y.kutu[2] || z > y.kutu[3]) return false; const [s, d] = y.ic(x, z), [ic, , h] = aptIci(s, d); if (ic ? d > .5 : agac && h < 2) return true;
  return agac && CIT.some((a, i) => { const b = CIT[i + 1]; if (!b) return false; const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((s - a[0]) * dx + (d - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(s - a[0] - dx * t, d - a[1] - dz * t) < 1.8; });
}
/** Otoparkta duran, binilebilen araçlar; arka sıra, dar yerden çıkabilsinler diye çıkışa verev durur: [x, z, yön, renk, 0 otomobil / 1 ticari, kesin renk] (giris-yer.ts girisParklari ile aynı biçim) */
export function aptParklari(D: Dunya): number[][] {
  const y = aptYer(D); return y ? ([[6.7, 3.1, .06, 1, 0, 0x6b1a26], [10.6, 1.35, 1, .02, 0, 0xe8e8e4], [-4.7, 16, -.55, 1, 1, 0xe8e8e4], [-1.1, 16, -.5, 1, 0, 0x8b9096], [2.4, 15.9, -.35, 1, 0, 0x5e1822]] as number[][]).map(([s, d, vs, vd, t, r]) => { const [x, z] = y.yer(s, d); return [x, z, y.yon(vs, vd), 5, t, r]; }) : [];
}
/** Yükleme sırasında bir kez: iki binanın arasındaki dik yamaç, caddeden arkaya hafifçe yükselen düzlüğe iner. Köşe apartmanının tabanı yerinde kalır; yamaca göre yüksekte duran komşunun zemin katı cadde hizasına gelir */
export function aptZemin(D: Dunya) {
  const y = aptYer(D); if (!y) return; const { G } = D, H = G.data as Float32Array, S = G.step, k = y.kutu;
  for (const b of D.blds) if (b.sabitT === undefined && b.key !== KOMSU && b.p.some((v, i) => i % 2 === 0 && v > k[0] - S && v < k[2] + S && b.p[i + 1] > k[1] - S && b.p[i + 1] < k[3] + S)) b.sabitT = tabanBul(D, b);
  const on = (s: number) => { const [x, z] = y.yer(Math.max(0, Math.min(13, s)), -.6); return G.at(x, z); }, nok: [number, number, number][] = [], ilk = new Map<number, number>(), acik = new Map<number, boolean>();
  for (let d = 1; d <= 18.5; d += .75) for (let s = -8.4; s <= 12.7; s += .75) if (aptIci(s, d)[0]) nok.push([...y.yer(s, d), on(s) + d * EGIM]);
  for (let t = 0; t < 60; t++) for (const [x, z, h] of nok) {
    const f = G.at(x, z) - h, i = Math.floor((x - G.x0) / S), j = Math.floor((z - G.z0) / S), u = (x - G.x0) / S - i, v = (z - G.z0) / S - j;
    for (const [a, b, w] of [[i, j, (1 - u) * (1 - v)], [i + 1, j, u * (1 - v)], [i, j + 1, (1 - u) * v], [i + 1, j + 1, u * v]]) { const n = b * G.nx + a; let o = acik.get(n); if (o === undefined) { const X = G.x0 + a * S, Z = G.z0 + b * S, q = D.roadIdx.near(X, Z, 12, r => r.r.w > 2); acik.set(n, o = !q || q.d - q.ref.r.w / 2 > 2); } if (!o) continue; if (!ilk.has(n)) ilk.set(n, H[n]); H[n] -= f * w * .35; }
  }
  if (D.araziAsil) for (const [n, h] of ilk) D.araziAsil[n] += H[n] - h;
  const c = D.blds.find(b => b.key === KOMSU); if (c && c.sabitT === undefined && c.p.length === 26) { const [x, z] = [(c.p[18] + c.p[20]) / 2, (c.p[19] + c.p[21]) / 2]; c.sabitT = Math.min(tabanBul(D, c), G.at(x, z) + .5 + (c.zy || 0)); }
}

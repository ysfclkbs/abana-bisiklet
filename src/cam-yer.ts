// Simge çamın, yanındaki eski evin, yeşil çitin ve çitin arkasındaki toprak otoparkın yerleri. Hepsi evin ön köşesine göre hesaplanır; ev düzenleyicide taşınırsa birlikte gider.
import type { Dunya } from './tipler';
export type N2 = [number, number];
export const CAMEV = '-145_75.4';
/** Yerel yer: u ön duvar boyunca sağa (ev köşesi 0), v duvardan caddeye. yer: [x, z]; yon: yerel yönün dünya açısı (0 = +v) */
export interface CamYer { yer(u: number, v: number): N2; yon(a: number): number; cit: N2[][]; direk: N2[]; konteyner: { p: N2; a: number; acik: boolean }[]; toprak: N2[]; cam: N2; kutu: number[]; }
/** kapı aralığı evin kapısının önünde; ikinci dizi çamın önünden konteynerlerin arkasına, üçüncüsü yan sokak boyunca */
const CIT: N2[][] = [[[-12.9, 1.4], [-8.6, 1.4]], [[-7, 1.4], [2.7, 1.3], [5.6, -.5], [8.3, -3.7], [16.7, -5.6]], [[19.7, -6.3], [21.1, -7.9], [21.2, -9.4]]];
/** toprak alanın köşeleri; 3. kenarı (sokağa açılan ağız) dışında kenarları ota yumuşak geçer */
export const TOPRAK: N2[] = [[11, -6.6], [16.5, -6.3], [20.4, -7.8], [22.2, -9.8], [22.2, -19.4], [17.5, -20.6], [11.2, -20], [9.6, -14]], AGIZ = 3;
export const CAM: N2 = [4.3, -4.7];
/** sarmaşıklı ağaçlar, çıplak ağaçlar [u, v, boy] */
export const SARMA: [number, number, number][] = [[8, -16, 1.05], [5.6, -21, .92]], CIPLAK: [number, number, number][] = [[8.6, -12.4, 1.4], [2.6, -17.5, 1.7], [2, -.9, 1.05], [11, -23.4, 1.5]];
let son: { idx: any; y: CamYer | null } | null = null;
export function camYer(D: Dunya, taze = false): CamYer | null {
  if (!taze && son?.idx === D.bIdx) return son!.y; const b = D.blds.find(b => b.key === CAMEV), p = b?.p; son = { idx: D.bIdx, y: null }; if (!b || b.oz === 0 || !p || p.length !== 8) return null;
  const L = Math.hypot(p[2] - p[4], p[3] - p[5]) || 1, ux = (p[2] - p[4]) / L, uz = (p[3] - p[5]) / L, vx = -uz, vz = ux, yer = (u: number, v: number): N2 => [p[2] + ux * u + vx * v, p[3] + uz * u + vz * v], h = Math.atan2(vx, vz), yon = (a: number) => h + a, k: CamYer['konteyner'] = [];
  // konteynerler ikinci çitin önünde: [parça, parça başından metre, açık mı]
  for (const [i, t, acik, e] of [[1, .95, 0, .05], [1, 2.5, 0, -.06], [3, 1.3, 1, .04], [3, 2.95, 1, -.05], [3, 4.6, 1, .06], [3, 6.35, 0, -.03]]) { const [a, c] = [CIT[1][i], CIT[1][i + 1]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), dx = (c[0] - a[0]) / l, dz = (c[1] - a[1]) / l; k.push({ p: yer(a[0] + dx * t - dz * .78, a[1] + dz * t + dx * .78), a: yon(Math.atan2(-dz, dx) + e), acik: !!acik }); }
  const cit = CIT.map(l => l.map(q => yer(...q))), top = TOPRAK.map(q => yer(...q)), X = [...cit.flat(), ...top].map(q => q[0]), Z = [...cit.flat(), ...top].map(q => q[1]);
  return son.y = { yer, yon, cit, direk: [yer(16.9, -5.65), yer(19.55, -6.2)], konteyner: k, toprak: top, cam: yer(...CAM), kutu: [Math.min(...X) - 9, Math.min(...Z) - 9, Math.max(...X) + 2, Math.max(...Z) + 3] };
}
/** Toprak alanın kenarına uzaklık (içeride artı); agiz: sokağa açılan kenar sayılsın mı */
export function toprakIci(y: CamYer, x: number, z: number, agiz = true) { let ic = false, d = 1e9; const p = y.toprak, n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); if (a[1] > z !== b[1] > z && x < dx * (z - a[1]) / dz + a[0]) ic = !ic; if (agiz || i !== AGIZ) d = Math.min(d, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return ic ? d : -d; }
/** (x,z) bu yerin mi: agac verilirse haritadaki sıradan ağaçlar çamın tacına ve sarmaşıklı ağaçlara da girmez; verilmezse yalnızca ot çıkmayan yerler */
export function camda(D: Dunya, x: number, z: number, agac = false) {
  const y = camYer(D); if (!y || x < y.kutu[0] || x > y.kutu[2] || z < y.kutu[1] || z > y.kutu[3]) return false; if (toprakIci(y, x, z) > (agac ? -2 : .7)) return true; if (!agac) return false;
  if (Math.hypot(x - y.cam[0], z - y.cam[1]) < 10) return true; for (const [u, v] of [...SARMA, ...CIPLAK]) { const q = y.yer(u, v); if (Math.hypot(x - q[0], z - q[1]) < 3.5) return true; } return y.cit.some(l => l.some((a, i) => { const b = l[i + 1]; if (!b) return false; const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < 1.8; }));
}
/** Toprak alanda duran, binilebilen araçlar: [x, z, yön, renk, 0 otomobil / 1 ticari, kesin renk] (giris-yer.ts girisParklari ile aynı biçim) */
export function camParklari(D: Dunya): number[][] { const y = camYer(D); return y ? ([[17, -11.9, .06, 0, 0x1f55b5], [17.3, -14.6, -.05, 1, 0xe8e8e4], [18, -18.9, .05, 0, 0x8b9096]] as number[][]).map(([u, v, a, t, r]) => { const [x, z] = y.yer(u, v); return [x, z, y.yon(Math.PI / 2 + a), 5, t, r]; }) : []; }
/** toprak otoparkın sokağa açılan ağzının önü mü: haritadaki park arabaları burada durmaz, çıkış açık kalır */
export function agzinda(D: Dunya, x: number, z: number) { const y = camYer(D); if (!y) return false; const a = y.toprak[AGIZ], b = y.toprak[AGIZ + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < 5.5; }

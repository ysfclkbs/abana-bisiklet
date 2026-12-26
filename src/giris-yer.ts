// İlçe girişindeki döşenmiş alanların sınırı: müze binasının yanındaki taksi alanı ve karşısındaki köşe binanın çevresi.
// Yollara, binalara ve istinat duvarına göre hesaplanır; biri düzenlenince alan kendiliğinden ona uyar.
import type { Bina, Dunya, Yol } from './tipler';
import { KOT } from './meydancik-yer';
type N2 = [number, number];
/** ic: bina ya da duvar kenarı, dis: karşısındaki yol kenarı (aynı sırada) */
export interface Alan { ic: N2[]; dis: N2[]; x0: number; x1: number; z0: number; z1: number; }
export interface Giris { taksi?: Alan; /** köşe binanın iki yan duvarı boyunca dar kaldırım */ kose: Alan[]; /** köşe binanın önünde yola katılan, yolla aynı düzeyde asfalt yer */ yol?: Alan; /** istinat duvarının arkasındaki üst yol */ teras?: Alan; }
const MUZE = 'n7', KOSE = 'n24', DUVAR = 'n53', BOY = 38, TERAS = 4.6, YAYA = 1.5, YEL = 28;
/** Yola katılan yerin arazi üstündeki yüksekliği (yolun yüzüyle bir) */
export const YOLKOT = .068;
/** (x,z) bir yolun yüzünde mi */
const yolda = (D: Dunya, x: number, z: number) => { const gec: Yol[] = []; for (let e = 0; e < 4; e++) { const q = D.roadIdx.near(x, z, 6, a => a.r.w > 2 && !gec.includes(a.r)); if (!q) return false; if (q.d < q.ref.r.w / 2) return true; gec.push(q.ref.r); } return false; };
/** (x,z)'den (dx,dz) yönünde ilk yola uzaklık */
const uzak = (D: Dunya, x: number, z: number, dx: number, dz: number, en: number) => { let a = 0; for (let s = .2; s <= en; s += .2) { if (yolda(D, x + dx * s, z + dz * s)) { let b = s; for (let i = 0; i < 5; i++) { const m = (a + b) / 2; yolda(D, x + dx * m, z + dz * m) ? b = m : a = m; } return a; } a = s; } return en; };
const yap = (ic: N2[], dis: N2[]): Alan | undefined => { if (ic.length < 3) return; const l = [...ic, ...dis]; return { ic, dis, x0: Math.min(...l.map(p => p[0])), x1: Math.max(...l.map(p => p[0])), z0: Math.min(...l.map(p => p[1])), z1: Math.max(...l.map(p => p[1])) }; };
const duvarZ = (k: number[], x: number) => { for (let i = 0; i + 3 < k.length; i += 2) if ((x - k[i]) * (x - k[i + 2]) <= 0 && k[i] !== k[i + 2]) return k[i + 1] + (k[i + 3] - k[i + 1]) * (x - k[i]) / (k[i + 2] - k[i]); return null; };
function kur(D: Dunya): Giris {
  const g: Giris = { kose: [] }, m = D.blds.find(b => b.key === MUZE), b = D.blds.find(b => b.key === KOSE), c = D.citler?.find(c => c.key === DUVAR);
  if (m && c && m.p.length === 8) {
    const [wx, wz, ex, ez, , , bx] = m.p, ic: N2[] = [], d: number[] = [], ek = (x: number, z: number) => { ic.push([x, z]); d.push(uzak(D, x, z - .1, 0, -1, 26)); }, X0 = wx - BOY; for (let x = X0; x < wx - .3; x += .8) { const z = duvarZ(c.kp, x); if (z != null) ek(x, z - .15); }
    const z = duvarZ(c.kp, Math.min(wx, bx) - .03); if (z != null && ic.length) { ek(Math.min(wx, bx) - .03, z - .15); const n = Math.ceil((ex - wx) / .8); for (let i = 0; i <= n; i++) ek(wx + (ex - wx) * i / n, wz + (ez - wz) * i / n); g.taksi = yap(ic, ic.map((p, i) => [p[0], p[1] - d[i]])); }
    const A: N2[] = [], B: N2[] = []; for (let x = X0; x <= Math.min(wx, bx) + .01; x += 2) { const z = duvarZ(c.kp, x); if (z != null) { A.push([x, z]); B.push([x, z + TERAS]); } } { const x = Math.min(wx, bx) - .02, z = duvarZ(c.kp, x); if (z != null) { A.push([x, z]); B.push([x, z + TERAS]); } } g.teras = yap(A, B);
  }
  if (b && b.p.length === 8) { // i2, i0 ve i6 duvarlarının önü: köşelerde yelpaze gibi döner
    const p = b.p, K: N2[] = [[p[4], p[5]], [p[2], p[3]], [p[0], p[1]], [p[6], p[7]]], ic: N2[] = [], y: N2[] = [], son: number[] = [], kenarda: number[] = []; let on: number | null = null;
    for (let i = 0; i < 3; i++) { const [a, e] = [K[i], K[i + 1]], L = Math.hypot(e[0] - a[0], e[1] - a[1]), nx = (a[1] - e[1]) / L, nz = (e[0] - a[0]) / L, h = Math.atan2(nz, nx); if (on != null) { let f = h - on; if (f > Math.PI) f -= 2 * Math.PI; if (f < -Math.PI) f += 2 * Math.PI; for (let q = 1; q < YEL; q++) { ic.push([a[0], a[1]]); y.push([Math.cos(on + f * q / YEL), Math.sin(on + f * q / YEL)]); kenarda.push(0); } } const n = Math.max(2, Math.round(L / .7)); for (let q = 0; q <= n; q++) { ic.push([a[0] + (e[0] - a[0]) * q / n, a[1] + (e[1] - a[1]) * q / n]); y.push([nx, nz]); kenarda.push([1, 0, 2][i]); } on = h; }
    ic.forEach((q, i) => son.push(uzak(D, q[0], q[1], y[i][0], y[i][1], 13))); const git = (i: number, d: number): N2 => [ic[i][0] + y[i][0] * d, ic[i][1] + y[i][1] * d], en = son.map((d, i) => kenarda[i] ? Math.min(d, YAYA) : 0);
    for (const k of [1, 2]) { const l = ic.map((_, i) => i).filter(i => kenarda[i] === k), a = yap(l.map(i => ic[i]), l.map(i => git(i, en[i]))); if (a) g.kose.push(a); } g.yol = yap(ic.map((_, i) => git(i, en[i])), ic.map((_, i) => git(i, son[i])));
  } return g;
}
let son: { idx: any; g: Giris } | null = null;
/** Alanlar yol dizini her kurulduğunda bir kez hesaplanır */
export const girisAlan = (D: Dunya): Giris => { if (son?.idx !== D.roadIdx) { son = { idx: D.roadIdx, g: { kose: [] } }; son.g = kur(D); } return son.g; };
const icinde = (a: Alan | undefined, x: number, z: number) => { if (!a || x < a.x0 || x > a.x1 || z < a.z0 || z > a.z1) return false; let v = false; const n = a.ic.length, N = 2 * n, P = (i: number) => i < n ? a.ic[i] : a.dis[N - 1 - i]; for (let i = 0, j = N - 1; i < N; j = i++) { const p = P(i), q = P(j); if (p[1] > z !== q[1] > z && x < (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]) + p[0]) v = !v; } return v; };
const kosede = (g: Giris, x: number, z: number) => g.kose.some(a => icinde(a, x, z)), disi = (x: number, z: number) => x < -90 || x > 30 || z < 30 || z > 120;
/** Köşe binanın önünde yola katılan yerde mi */
export const girisYol = (D: Dunya, x: number, z: number) => !disi(x, z) && icinde(girisAlan(D).yol, x, z);
/** Döşenmiş alanda mı; ust: duvarın arkasındaki üst yol da sayılır (ağaçlar için) */
export const giriste = (D: Dunya, x: number, z: number, ust = false) => { if (x < -90 || x > 30 || z < 30 || z > 120 && !ust) return false; const g = girisAlan(D); return icinde(g.taksi, x, z) || kosede(g, x, z) || icinde(g.yol, x, z) || ust && icinde(g.teras, x, z); };
export const girisKot = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return 0; const g = girisAlan(D); return icinde(g.taksi, x, z) || kosede(g, x, z) ? KOT : icinde(g.yol, x, z) ? YOLKOT : 0; };
/** Alanlarda duran araçlar: [x, z, yön, renk, 0 otomobil / 1 ticari / 2 minibüs, kesin renk] */
export function girisParklari(D: Dunya): number[][] {
  const g = girisAlan(D), l: number[][] = [], SARI = 0xf2b90c, m = D.blds.find(b => b.key === MUZE);
  if (g.taksi && m) { const wx = m.p[0], wz = m.p[1], k = (g.taksi.ic as N2[]).filter(p => p[0] < wx - .02), z = (x: number) => k.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a)[1]; l.push([wx - 4.1, wz + 4.6, Math.PI - .25, 5, 0, SARI], [wx - 10.6, z(wx - 10.6) - 3.4, Math.PI + .3, 5, 0, SARI], [wx - 16.2, z(wx - 16.2) - 3.1, Math.PI - .04, 5, 0, SARI], [wx - 23, z(wx - 23) - 1.7, -Math.PI / 2 - .05, 5, 1, SARI]); }
  const b = D.blds.find(b => b.key === KOSE); if (g.yol && b) { const p = b.p, L = Math.hypot(p[2] - p[0], p[3] - p[1]), dx = (p[2] - p[0]) / L, dz = (p[3] - p[1]) / L, nx = dz, nz = -dx, h = Math.atan2(dx, dz); for (const [u, v, a] of MINI) { const q: N2 = [p[0] + dx * u + nx * v, p[1] + dz * u + nz * v]; l.push([q[0], q[1], h + a, 0, 2]); } }
  return l;
}
/** Köşe binanın önünde yan yana, burnu yola dönük iki minibüs: duvarın başından uzaklık, duvardan uzaklık, dönüş */
const MINI: [number, number, number][] = [[5.2, 3.55, Math.PI / 2 + .03], [8.55, 3.6, Math.PI / 2 - .02]];

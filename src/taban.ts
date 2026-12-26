// Binanın yola en uygun duvarı ve zemin katının yüksekliği (binalar.ts çizer, giris-yer.ts önündeki döşemeyi buna göre eğer)
import type { Bina, Dunya } from './tipler';
/** [puan, duvarın önündeki zemin, yola bakan duvar var mı, duvarın sırası] */
export function onDuvar(D: Dunya, b: Bina): number[] {
  const p = b.p, n = p.length, fr = [0, 0, 0, -1]; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, L = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]), nx = (p[j + 1] - p[i + 1]) / (L || 1), nz = -(p[j] - p[i]) / (L || 1), mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2, q = L > 3 && D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5); if (q && (q.x - mx) * nx + (q.z - mz) * nz > 0 && L / (q.d + 4) > fr[0]) { fr[0] = L / (q.d + 4); fr[1] = D.G.at(mx + nx * .4, mz + nz * .4); fr[2] = 1; fr[3] = i; } } return fr;
}
/** sabitT: önündeki zemin döşeme için indirilmiş binanın eski yüksekliği; bina düzenlenince silinir */
export const tabanBul = (D: Dunya, b: Bina, fr = onDuvar(D, b)): number => b.sabitT ?? (fr[2] ? Math.min(Math.max(fr[1], b.lo!), b.lo! + 3.2) : b.b!) + .18 + (b.zy || 0);

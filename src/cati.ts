// Her taban biçimine uyan kırma çatı: kenarlar eşit hızla içeri kaydırılır, birleştikleri yerler mahya olur
import { ShapeUtils, Vector2 } from 'three';
type N = [number, number];
interface Kenar { nx: number; nz: number; c: number; ux: number; uz: number; }
export interface Parca { e: Kenar; a: N; b: N; c: N; d: N; t0: number; t1: number; }
export interface Cati { parca: Parca[]; kapak: { p: N[]; t: number }[]; dis: N[]; tepe: number; }
const kes = (a: Kenar, b: Kenar, t: number): N | null => { const d = a.nx * b.nz - a.nz * b.nx; if (Math.abs(d) < 1e-3) return null; const p = a.c + t, q = b.c + t; return [(p * b.nz - q * a.nz) / d, (q * a.nx - p * b.nx) / d]; };
const alan = (p: N[]) => { let s = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return s / 2; };
export const ucgenle = (p: N[]) => ShapeUtils.triangulateShape(p.map(q => new Vector2(q[0], q[1])), []);

// yok olan kenarları ve aynı doğrultudaki komşuları atar; kapanan halka için null
function ayikla(h: Kenar[], t: number): Kenar[] | null {
  for (let tur = 0; tur < 200; tur++) {
    if (h.length < 3) return null; const n = h.length; let sil = -1;
    for (let i = 0; i < n && sil < 0; i++) { const a = h[i], b = h[(i + 1) % n]; if (Math.abs(a.nx * b.nz - a.nz * b.nx) < 1e-3) { if (a.nx * b.nx + a.nz * b.nz > 0) { sil = i; continue; }
      // sırt sırta gelen iki kenar: önce biten (kısa olan) atılır, uzun olanın kalanı sürer
      const p = kes(h[(i + n - 1) % n], a, t), q = kes(b, h[(i + 2) % n], t); if (!p || !q || Math.abs(p[0] * b.nx + p[1] * b.nz - b.c - t) > .3) return null; sil = (q[0] - p[0]) * a.ux + (q[1] - p[1]) * a.uz > 0 ? (i + 1) % n : i; } }
    if (sil < 0) { let en = 1e-3; for (let i = 0; i < n; i++) { const p = kes(h[(i + n - 1) % n], h[i], t), q = kes(h[i], h[(i + 1) % n], t); if (!p || !q) return null; const L = (q[0] - p[0]) * h[i].ux + (q[1] - p[1]) * h[i].uz; if (L < en) { en = L; sil = i; } } }
    if (sil < 0) return h; h = h.filter((_, i) => i !== sil);
  } return null;
}
// p: düz dizi [x,z,...], alanı pozitif yönde; sacak: duvardan dışarı taşma (m)
export function catiKur(p: number[], sacak: number): Cati | null {
  const n = p.length / 2, ilk: Kenar[] = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = p[j * 2] - p[i * 2], dz = p[j * 2 + 1] - p[i * 2 + 1], L = Math.hypot(dx, dz); if (L < .05) continue; const ux = dx / L, uz = dz / L; ilk.push({ nx: -uz, nz: ux, c: -uz * p[i * 2] + ux * p[i * 2 + 1], ux, uz }); }
  const b0 = ayikla(ilk, -sacak); if (!b0) return null; const kose = (h: Kenar[], t: number) => h.map((e, i) => kes(h[(i + h.length - 1) % h.length], e, t)!);
  let t = -sacak, hal: Kenar[][] = [b0]; const dis = kose(b0, t), o: Cati = { parca: [], kapak: [], dis, tepe: 0 }; if (alan(dis) <= 0) return null;
  for (let tur = 0; hal.length && tur < 400; tur++) {
    let dt = 1e9; const D = hal.map(h => { const P = kose(h, t), Q = kose(h, t + 1); return { h, P, V: P.map((q, i): N => [Q[i][0] - q[0], Q[i][1] - q[1]]) }; }), bol: { k: number; i: number; j: number; s: number }[] = [];
    D.forEach(({ h, P, V }, k) => {
      const m = h.length; for (let i = 0; i < m; i++) {
        const j = (i + 1) % m, e = h[i], l = (P[j][0] - P[i][0]) * e.ux + (P[j][1] - P[i][1]) * e.uz, dl = (V[j][0] - V[i][0]) * e.ux + (V[j][1] - V[i][1]) * e.uz; if (dl < -1e-9) dt = Math.min(dt, Math.max(0, l / -dl));
        const g = h[(i + m - 1) % m]; if (g.ux * e.uz - g.uz * e.ux > -1e-3) continue; // yalnızca içe dönük köşe karşı kenarı bölebilir
        for (let q = 0; q < m; q++) { if (q === i || q === (i + m - 1) % m) continue; const f = h[q], d = P[i][0] * f.nx + P[i][1] * f.nz - f.c - t, dd = V[i][0] * f.nx + V[i][1] * f.nz - 1; if (dd > -1e-9 || d < -1e-4) continue; const s = Math.max(0, d / -dd), r = (q + 1) % m, x = P[i][0] + V[i][0] * s, z = P[i][1] + V[i][1] * s, a = (x - P[q][0] - V[q][0] * s) * f.ux + (z - P[q][1] - V[q][1] * s) * f.uz, b = (P[r][0] + V[r][0] * s - x) * f.ux + (P[r][1] + V[r][1] * s - z) * f.uz; if (a > -1e-4 && b > -1e-4) bol.push({ k, i, j: q, s }); }
      }
    });
    for (const b of bol) dt = Math.min(dt, b.s); if (!(dt < 500)) { for (const { P } of D) o.kapak.push({ p: P, t }); break; }
    const t1 = t + dt; if (dt > 1e-6) for (const { h, P, V } of D) h.forEach((e, i) => { const j = (i + 1) % h.length; o.parca.push({ e, a: P[i], b: P[j], c: [P[j][0] + V[j][0] * dt, P[j][1] + V[j][1] * dt], d: [P[i][0] + V[i][0] * dt, P[i][1] + V[i][1] * dt], t0: t, t1 }); });
    t = t1; const yeni: Kenar[][] = []; D.forEach(({ h }, k) => { const b = bol.find(q => q.k === k && q.s <= dt + 1e-6), m = h.length, dil = (a: number, c: number) => { const r: Kenar[] = []; for (let i = a; ; i = (i + 1) % m) { r.push(h[i]); if (i === c) break; } return r; }; for (const q of b ? [dil(b.i, b.j), dil(b.j, (b.i + m - 1) % m)] : [h]) { const a = ayikla(q, t); if (a && alan(kose(a, t)) > 1e-3) yeni.push(a); } }); hal = yeni;
  }
  o.tepe = t; let top = 0; for (const q of o.parca) top += alan([q.a, q.b, q.c, q.d]); for (const q of o.kapak) top += alan(q.p); if (Math.abs(top - alan(dis)) > alan(dis) * .03 + .1) return null; // eksik kalan çatı kullanılmaz
  return o.parca.every(q => [q.a, q.b, q.c, q.d].every(v => Number.isFinite(v[0]) && Number.isFinite(v[1]))) ? o : null;
}

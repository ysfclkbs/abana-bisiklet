import type { Dunya } from './tipler';
// Araçların bastığı yer. Yolun ve kaldırımın yüksekliği hesapla kestirilmez, çizilen üçgenlerden okunur;
// böylece yol türü, köşe ve düzenleme ne olursa olsun teker görünen yüzeye değer.
const BOY = 3, clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Yola yakın üçgenlerin kare dizini */
export class Yuzey {
  private U = new Float32Array(0); private bas = new Int32Array(1); private ix = new Int32Array(0); private x0 = 0; private z0 = 0; private nx = 0; private nz = 0;
  /** p: köşeler, i: üçgen dizinleri. Dik yüzler (bordürün yanı) alınmaz */
  kur(l: { p: ArrayLike<number>; i: ArrayLike<number> }[]) {
    let n = 0; for (const g of l) n += g.i.length / 3; const U = new Float32Array(n * 9); let k = 0, x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const { p, i } of l) for (let t = 0; t < i.length; t += 3) {
      const a = i[t] * 3, b = i[t + 1] * 3, c = i[t + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], al = ux * vz - vx * uz; if (Math.abs(al) < 1e-5 || Math.abs(al) < .7 * Math.hypot(uy * vz - uz * vy, al, ux * vy - uy * vx)) continue;
      const o = k++ * 9, X = p[a], Z = p[a + 2]; U[o] = X; U[o + 1] = p[a + 1]; U[o + 2] = Z; U[o + 3] = ux; U[o + 4] = uy; U[o + 5] = uz; U[o + 6] = vx; U[o + 7] = vy; U[o + 8] = vz; x0 = Math.min(x0, X, X + ux, X + vx); x1 = Math.max(x1, X, X + ux, X + vx); z0 = Math.min(z0, Z, Z + uz, Z + vz); z1 = Math.max(z1, Z, Z + uz, Z + vz);
    }
    this.U = U; if (!k) { this.nx = this.nz = 0; return; } this.x0 = x0; this.z0 = z0; const nx = this.nx = Math.floor((x1 - x0) / BOY) + 1, nz = this.nz = Math.floor((z1 - z0) / BOY) + 1, say = new Int32Array(nx * nz + 1);
    // iki geçiş: önce karelerdeki üçgenler sayılır, sonra yerlerine yazılır. Uzun ve verev üçgenler yalnızca değdikleri karelere girer
    const gez = (f: (kare: number, t: number) => void) => { for (let t = 0; t < k; t++) {
      const o = t * 9, ax = U[o] - x0, az = U[o + 2] - z0, bx = ax + U[o + 3], bz = az + U[o + 5], cx = ax + U[o + 6], cz = az + U[o + 8], yon = Math.sign(U[o + 3] * U[o + 8] - U[o + 6] * U[o + 5]);
      const i1 = Math.floor(Math.max(ax, bx, cx) / BOY), j1 = Math.floor(Math.max(az, bz, cz) / BOY), i0 = Math.floor(Math.min(ax, bx, cx) / BOY), j0 = Math.floor(Math.min(az, bz, cz) / BOY); if (i0 === i1 && j0 === j1) { f(j0 * nx + i0, t); continue; }
      const dis = (x: number, z: number, X: number, Z: number, mx: number, mz: number) => { const dx = X - x, dz = Z - z; return (dx * (mz - z) - dz * (mx - x)) * yon < -(Math.abs(dx) + Math.abs(dz)) * BOY * .501; };
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const mx = (i + .5) * BOY, mz = (j + .5) * BOY; if (!dis(ax, az, bx, bz, mx, mz) && !dis(bx, bz, cx, cz, mx, mz) && !dis(cx, cz, ax, az, mx, mz)) f(j * nx + i, t);
      } } };
    gez(q => { say[q + 1]++; }); for (let i = 0; i < nx * nz; i++) say[i + 1] += say[i]; const yer = say.slice(), ix = new Int32Array(say[nx * nz]); gez((q, t) => { ix[yer[q]++] = t; }); this.bas = say; this.ix = ix;
  }
  /** (x,z)'de, y'nin en çok pay kadar üstündeki ya da altındaki yüzeylerin en yükseği; yoksa null */
  at(x: number, z: number, y: number, pay = .6): number | null {
    const i = Math.floor((x - this.x0) / BOY), j = Math.floor((z - this.z0) / BOY); if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return null; const { U, ix, bas } = this, k = j * this.nx + i; let e = -1e9;
    for (let q = bas[k]; q < bas[k + 1]; q++) { const o = ix[q] * 9, px = x - U[o], pz = z - U[o + 2], ux = U[o + 3], uz = U[o + 5], vx = U[o + 6], vz = U[o + 8], al = ux * vz - vx * uz, u = (px * vz - vx * pz) / al, w = (ux * pz - px * uz) / al; if (u < -1e-4 || w < -1e-4 || u + w > 1.0001) continue; const h = U[o + 1] + u * U[o + 4] + w * U[o + 7]; if (h > e && h < y + pay && h > y - pay) e = h; }
    return e > -1e8 ? e : null;
  }
}

const HALKA = [.25, .45, .6, .72, .82, .9];
/** Tekerin değdiği yükseklik: önündeki ya da arkasındaki basamağa yarıçapı kadar erken tırmanır. (fx,fz): gidiş yönü */
export function temas(D: Dunya, x: number, z: number, fx: number, fz: number, R: number) {
  const y = D.surface(x, z), q = R * .9, on = D.surface(x + fx * q, z + fz * q), ar = D.surface(x - fx * q, z - fz * q); if (Math.abs(on - y) < .045 && Math.abs(ar - y) < .045) return y;
  let e = y; for (const k of HALKA) { const d = k * R, c = R - Math.sqrt(R * R - d * d); e = Math.max(e, D.surface(x + fx * d, z + fz * d) - c, D.surface(x - fx * d, z - fz * d) - c); } return e;
}

/** Bisikletin dingilleri (gövdenin sıfırına göre) ve teker yarıçapı */
export const ARKA_D = -.46, ON_D = .62, BIS_R = .35;
/** İki tekerin bastığı yükseklikler, gövdenin yeri ve eğimi */
export function bisZemin(D: Dunya, x: number, z: number, h: number) {
  const fx = Math.sin(h), fz = Math.cos(h), on = temas(D, x + fx * ON_D, z + fz * ON_D, fx, fz, BIS_R), arka = temas(D, x + fx * ARKA_D, z + fz * ARKA_D, fx, fz, BIS_R), e = (on - arka) / (ON_D - ARKA_D);
  return { on, arka, y: arka - ARKA_D * e, pitch: Math.atan(e) };
}

/** Lastiğin yarı genişliği: kenarı basamağa binen teker de basamağın üstünde durur */
const LAS = .08;
export interface DortTeker { y: number; pitch: number; roll: number; t: [number, number, number, number]; /** tekerlerin altındaki en büyük kenar basamağı */ kenar: number; }
/** Dört tekerin bastığı yükseklikler (t: sol ön, sağ ön, sol arka, sağ arka) ve gövdenin oturduğu düzlem. iz: yarım iz genişliği; on, arka: dingiller */
export function dortZemin(D: Dunya, x: number, z: number, h: number, iz: number, on: number, arka: number, R: number): DortTeker {
  let kenar = 0; const s = Math.sin(h), c = Math.cos(h), T = (a: number, b: number) => temas(D, x + c * a + s * b, z - s * a + c * b, s, c, R), y = (a: number, b: number) => { const p = T(a - LAS, b), q = T(a + LAS, b); kenar = Math.max(kenar, Math.abs(p - q)); return Math.max(p, q); }, t: DortTeker['t'] = [y(iz, on), y(-iz, on), y(iz, arka), y(-iz, arka)], F = (t[0] + t[1]) / 2, A = (t[2] + t[3]) / 2, e = (F - A) / (on - arka);
  return { y: A - arka * e, pitch: Math.atan(e), roll: Math.atan((t[0] + t[2] - t[1] - t[3]) / (4 * iz)), t, kenar };
}
/** Yayların en çok oynadığı pay */
const YAY = .09;
/** Her tekerin gövde düzleminden ne kadar yukarı ya da aşağı durduğu; kalk: yaylar yetmiyorsa gövdenin yükselmesi gereken pay */
export function tekerPay(g: DortTeker, y: number, pitch: number, roll: number, iz: number, on: number, arka: number) {
  const f = g.t.map((h, i) => h - y - Math.tan(pitch) * (i < 2 ? on : arka) - Math.tan(roll) * (i % 2 ? -iz : iz)), kalk = Math.max(0, Math.max(...f) - YAY); return { kalk, t: f.map(a => clamp(a - kalk, -YAY, YAY)) };
}

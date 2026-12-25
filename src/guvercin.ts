// Atatürk Heykeli'nin çevresindeki güvercinler: yerde yürüyüp yem gagalar, oyuncu yaklaşınca havalanıp daire çizer, uzaklaşınca 10 sn sonra iner.
// Yerdeki duruş yalnızca zamana bağlıdır (film de bunu çizer); uçuş, oyunun sabit adımlarıyla ilerler.
import * as T from 'three';
import type { Dunya } from './tipler';
import { rng, lerp, clamp } from './geo';
import { orgu, ORTAK2 } from './parca';
const N = 28, DIL = 5.4, URK = 4.6, UZAK = 13, BEKLE = 10, yum = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const karma = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const PARCA = ['gyer', 'guc', 'gbas', 'gayak', 'gkanat0_0', 'gkanat0_1', 'gkanat1_0', 'gkanat1_1'];
const enum Hal { yer, kalkacak, ucuyor, iniyor, konuyor }
interface Kus { ev: [number, number]; no: number; hal: Hal; gz: number; tl: number; p: T.Vector3; o: T.Vector3; v: T.Vector3; h: number; oh: number; egim: number; dik: number; kf: number; ka: number; kt: number; a0: T.Vector3; v0: T.Vector3; a1: T.Vector3; v1: T.Vector3; sure: number; }

export class Guvercinler {
  grp = new T.Group(); kus: Kus[] = []; uzakSure = 0; private pr = new Map<string, { m: T.InstancedMesh; n: number }>(); private tavan = 14; private renk: T.Color[];
  private M = new T.Matrix4(); private B = new T.Matrix4(); private Q = new T.Matrix4(); private E = new T.Euler(0, 0, 0, 'YXZ'); private t = 0; private w = new T.Vector3();
  constructor(ust: T.Object3D, readonly D: Dunya, readonly X: number, readonly Z: number, readonly zemin: (x: number, z: number) => number, uygun: (x: number, z: number) => boolean) {
    const r = rng(1923); this.uygun = uygun; ust.add(this.grp);
    for (const ad of PARCA) for (const e of ['', '_u']) { const m = new T.InstancedMesh(orgu(ad + e), ORTAK2, ad === 'gayak' ? N * 2 : N); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(m.count * 3), 3); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.count = 0; m.userData.dizi = 1; this.grp.add(m); this.pr.set(ad + e, { m, n: 0 }); }
    for (const b of D.blds) for (let i = 0; i < b.p.length; i += 2) if (Math.hypot(b.p[i] - X, b.p[i + 1] - Z) < 26) this.tavan = Math.max(this.tavan, (b.top ?? b.b + b.f * 3.1) + 3 - D.G.at(X, Z));
    for (let i = 0, d = 0; i < N && d < 4000; d++) { const ic = i % 2 === 0, a = r() * 6.2832, R = ic ? 2.9 + r() * 2.2 : 7 + r() * 4, x = X + Math.cos(a) * R, z = Z + Math.sin(a) * R; if (!uygun(x, z) || this.kus.some(k => Math.hypot(k.ev[0] - x, k.ev[1] - z) < .95)) continue; const V = () => new T.Vector3; this.kus.push({ ev: [x, z], no: i, hal: Hal.yer, gz: 0, tl: r() * DIL * 40, p: V(), o: V(), v: V(), h: 0, oh: 0, egim: 0, dik: 0, kf: r() * 6, ka: 0, kt: 0, a0: V(), v0: V(), a1: V(), v1: V(), sure: 1 }); i++; }
    const R = [[1, 1, 1], [.92, .95, 1.02], [1.12, 1.1, 1.08], [.5, .5, .55], [1.05, 1, .98], [2.5, 2.45, 2.35], [1.2, .85, .66], [.75, .78, .85]]; this.renk = this.kus.map((_, i) => { const [a, b, c] = R[i % 9 === 5 ? 5 : i % 7 === 3 ? 3 : i % 11 === 6 ? 6 : [0, 1, 2, 4, 7][i % 5]]; return new T.Color(a, b, c); });
  }
  private uygun: (x: number, z: number) => boolean;
  /** k. dilimin başında durulan yer */
  private yer(k: Kus, n: number): [number, number] { const a = karma(k.no, n) * 6.2832, r = .25 + karma(n, k.no + 9) * .75, x = k.ev[0] + Math.cos(a) * r, z = k.ev[1] + Math.sin(a) * r, ic = Math.hypot(k.ev[0] - this.X, k.ev[1] - this.Z) < 6, R = Math.hypot(x - this.X, z - this.Z); return this.uygun(x, z) && (ic ? R < 5.6 : R > 6.4) ? [x, z] : k.ev; }
  /** yerdeki duruş: önce birkaç adım yürür, sonra yem gagalar, arada başını kaldırıp bakınır */
  private yerdeki(k: Kus, tl: number) {
    const n = Math.floor(tl / DIL), u = tl - n * DIL, a = this.yer(k, n), b = this.yer(k, n + 1), e = this.yer(k, n - 1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), W = Math.min(3.4, L / .38), yon = (p: number[], q: number[], y: number) => Math.hypot(q[0] - p[0], q[1] - p[1]) > .02 ? Math.atan2(q[0] - p[0], q[1] - p[1]) : y;
    const h1 = yon(a, b, k.no), h0 = yon(e, a, h1), s = clamp(u / Math.max(.01, W), 0, 1), yur = L > .02 && u < W ? 1 : 0, x = lerp(a[0], b[0], s), z = lerp(a[1], b[1], s); let d = h1 - h0; d = Math.atan2(Math.sin(d), Math.cos(d));
    const ad = s * L / .085, q = u - W, i = Math.floor(q / .62), f = q / .62 - i, gaga = q > .15 && i >= 0 && karma(k.no * 3 + i, n) < .74 ? Math.min(yum(0, .3, f), 1 - yum(.42, .82, f)) * (.93 + .07 * Math.sin(f * 40)) : 0, bak = yur ? 0 : (karma(n, i + k.no) - .5) * 1.3 * (1 - gaga);
    return { x, z, y: this.zemin(x, z), h: h0 + d * yum(0, .45, u), gaga, bak, ad: yur ? ad : 0, yur };
  }
  private duvar(x: number, z: number, y: number) { const b = this.D.bIdx.at(x, z); return !!b && y < (b.top ?? 99) + .6; }
  /** Sabit adım; sürü havalandığında true döner */
  adim(dt: number, x: number, z: number) {
    const R = Math.hypot(x - this.X, z - this.Z); this.t += dt; let kalkti = false; if (R > 260) return false; this.uzakSure = R > UZAK ? this.uzakSure + dt : 0;
    for (const k of this.kus) if (k.hal === Hal.yer && Math.hypot(k.p.x - x, k.p.z - z) < URK) { for (const q of this.kus) if (q.hal === Hal.yer) { q.hal = Hal.kalkacak; q.gz = (q === k ? 0 : .06 + Math.hypot(q.p.x - k.p.x, q.p.z - k.p.z) * .055 + karma(q.no, Math.floor(this.t * 7)) * .3); } this.uzakSure = 0; kalkti = true; break; }
    const cy = this.D.G.at(this.X, this.Z);
    for (const k of this.kus) {
      k.o.copy(k.p); k.oh = k.h;
      if (k.hal === Hal.yer || k.hal === Hal.kalkacak) { if (k.hal === Hal.kalkacak) { k.gz -= dt; if (k.gz <= 0) { k.hal = Hal.ucuyor; k.kt = 0; k.ka = 1.2; const a = Math.atan2(k.p.x - x, k.p.z - z) + (karma(k.no, 5) - .5) * 1.2; k.v.set(Math.sin(a) * 2.6, 3.4, Math.cos(a) * 2.6); } } else k.tl += dt; const q = this.yerdeki(k, k.tl); if (k.hal !== Hal.ucuyor) { k.p.set(q.x, q.y, q.z); k.h = q.h; } k.dik = k.egim = 0; continue; }
      k.kt += dt; const s1 = karma(k.no, 1), s2 = karma(k.no, 2), s3 = karma(k.no, 3);
      if (k.hal === Hal.ucuyor && this.uzakSure > BEKLE + s1 * 2.2) k.hal = Hal.iniyor; else if (k.hal === Hal.iniyor && this.uzakSure === 0) k.hal = Hal.ucuyor;
      if (k.hal === Hal.konuyor && Math.hypot(k.a1.x - x, k.a1.z - z) < 7) { k.hal = Hal.ucuyor; k.v.y = Math.max(k.v.y, 1.5); }
      const y0 = k.p.y - cy, on = k.v.x * k.v.x + k.v.z * k.v.z > .01 ? Math.atan2(k.v.x, k.v.z) : k.h;
      if (k.hal === Hal.konuyor) { // Hermite eğrisiyle yere: sona doğru yavaşlar ve gövdesini diker
        const u = clamp(k.kt / k.sure, 0, 1), a = u * u, b = a * u, S = k.sure; k.p.set(0, 0, 0).addScaledVector(k.a0, 2 * b - 3 * a + 1).addScaledVector(k.v0, (b - 2 * a + u) * S).addScaledVector(k.a1, 3 * a - 2 * b).addScaledVector(k.v1, (b - a) * S); k.v.copy(k.p).sub(k.o).divideScalar(dt); k.p.y = Math.max(k.p.y, this.zemin(k.p.x, k.p.z));
        const q = yum(.55, .95, u); k.dik = lerp(k.dik, .85 * q * (1 - yum(.97, 1, u)), .15); k.egim *= .9; k.ka = lerp(k.ka, lerp(.35, 1.15, q), .12); k.kf += dt * 6.2832 * lerp(5, 8.5, q); if (u >= 1) { k.hal = Hal.yer; const y = this.yerdeki(k, k.tl); k.p.set(y.x, y.y, y.z); k.h = y.h; continue; }
      } else { // daire: alçakta heykele yakın, çatıların üstünde geniş
        const in_ = k.hal === Hal.iniyor, hy = in_ ? 4 : this.tavan + 1 + s2 * 5 + Math.sin(this.t * .4 + s3 * 6) * 1.2, r = lerp(3.6 + s3 * 1.6, 13 + s3 * 6, yum(this.tavan * .62, this.tavan, y0)), a = Math.atan2(k.p.x - this.X, k.p.z - this.Z) + .75, hiz = lerp(5.2, 9.2, yum(4, this.tavan, y0)) * (.94 + .12 * s1), w = this.w.set(this.X + Math.sin(a) * r - k.p.x, 0, this.Z + Math.cos(a) * r - k.p.z).normalize().multiplyScalar(hiz); w.y = clamp((hy - y0) * .9, in_ ? -4 : -1.5, 4.2);
        let e = Math.min(1, dt * lerp(1.6, 2.6, yum(0, 1.5, k.kt))); if (this.duvar(k.p.x + k.v.x * .55, k.p.z + k.v.z * .55, k.p.y)) { w.set(this.X - k.p.x, 0, this.Z - k.p.z).normalize().multiplyScalar(5); w.y = in_ ? 1 : 4.5; e = Math.min(1, dt * 7); }
        k.v.lerp(w, e); k.p.addScaledVector(k.v, dt); k.p.y = Math.max(k.p.y, this.zemin(k.p.x, k.p.z) + .05);
        const suz = !in_ && k.v.y < .8 && Math.sin(this.t * .55 + s2 * 2.2) > .45; k.ka = lerp(k.ka, suz ? .05 : k.v.y > 1.5 ? 1.1 : .7, .06); k.kf += dt * 6.2832 * (k.kt < 1.6 ? 9 : k.v.y > 1.5 ? 7.5 : 5.6); k.dik = lerp(k.dik, clamp(k.v.y * .11, -.3, .75), .08);
        if (in_ && y0 < 6.2 && k.kt > 1) { const n = Math.ceil(k.tl / DIL) + 1; k.tl = n * DIL; const q = this.yerdeki(k, k.tl), yx = q.x - k.p.x, yz = q.z - k.p.z, L = Math.hypot(yx, yz) || 1; k.a0.copy(k.p); k.v0.copy(k.v); k.a1.set(q.x, q.y, q.z); k.v1.set(yx / L * .9, -.5, yz / L * .9); k.sure = clamp(Math.hypot(L, k.p.y - q.y) / 3.6, 1.6, 3.4); k.kt = 0; k.hal = Hal.konuyor; }
      }
      let d = on - k.h; d = Math.atan2(Math.sin(d), Math.cos(d)); k.h += d * Math.min(1, dt * 7); if (k.hal !== Hal.konuyor) k.egim = lerp(k.egim, clamp(-d * 2.4, -.8, .8), .08);
    }
    return kalkti;
  }
  private koy(ad: string, i: number, m: T.Matrix4, u: string) { const q = this.pr.get(ad + u)!; q.m.setMatrixAt(q.n, m); q.m.setColorAt(q.n++, this.renk[i]); }
  /** film: t saniyesindeki yer duruşu; oyunda son iki adımın arası */
  ciz(cam: T.Vector3, ara: number, film: number | null) {
    const uz = Math.hypot(cam.x - this.X, cam.z - this.Z); this.grp.visible = uz < 170; if (uz >= 170) return; const { M, B, Q, E } = this; for (const q of this.pr.values()) q.n = 0;
    const yap = (o: T.Matrix4, x: number, y: number, z: number, rx: number, ry = 0, rz = 0) => (Q.makeRotationFromEuler(E.set(rx, ry, rz)), Q.setPosition(x, y, z), o.multiply(Q));
    this.kus.forEach((k, i) => {
      if (film !== null || k.hal === Hal.yer || k.hal === Hal.kalkacak) {
        const q = this.yerdeki(k, film !== null ? film + i * 7.31 : k.tl), u = cam.distanceToSquared(this.w.set(q.x, q.y, q.z)) > 200 ? '_u' : '', s = Math.sin(q.ad * Math.PI), kalk = k.hal === Hal.kalkacak && film === null ? 1 : 0;
        M.makeRotationY(q.h).setPosition(q.x, q.y, q.z); this.koy('gyer', i, yap(B.copy(M), 0, .088, 0, q.gaga * .62 + s * .02, 0, s * .03), u); this.koy('gbas', i, yap(B, 0, .058 + kalk * .012, .075 + (q.yur ? Math.sin(q.ad * 6.2832) * .012 : 0), .1 + q.gaga * 1.27 - kalk * .15, q.bak), u);
        for (const e of [1, -1]) this.koy('gayak', i, yap(B.copy(M), e * .022, .069 + (q.yur ? Math.max(0, e * Math.cos(q.ad * Math.PI)) * .01 : 0), 0, q.yur ? -e * s * .55 : 0), u); return;
      }
      const w = this.w.lerpVectors(k.o, k.p, ara), u = cam.distanceToSquared(w) > 260 ? '_u' : ''; let d = k.h - k.oh; d = Math.atan2(Math.sin(d), Math.cos(d)); M.makeRotationFromEuler(E.set(-k.dik, k.oh + d * ara, k.egim)); M.setPosition(w.x, w.y + .1, w.z);
      this.koy('guc', i, M, u); this.koy('gbas', i, yap(B.copy(M), 0, .045, .085, .72 + k.dik * .7), u); for (const e of [1, -1]) this.koy('gayak', i, yap(B.copy(M), e * .02, -.03, -.02, k.hal === Hal.konuyor ? .2 : 1.45), u);
      const f = Math.sin(k.kf), a = .16 + f * k.ka, b = -.05 + Math.sin(k.kf - .9) * k.ka * .55, sup = Math.max(0, Math.cos(k.kf)) * k.ka * .45; // yukarı kalkarken el kanadı geriye toplanır
      for (const e of [0, 1]) { const s = e ? -1 : 1; yap(B.copy(M), s * .035, .035, .035, 0, s * sup * .5, s * a); this.koy('gkanat0_' + e, i, B, u); this.koy('gkanat1_' + e, i, yap(B, s * .115, 0, 0, 0, s * sup, s * b), u); }
    });
    for (const { m, n } of this.pr.values()) { m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; } }
  }
}

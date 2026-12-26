// Yürüyen oyuncu: konum, dönüş, hız ve çarpışma. Durum yalnızca adım sayısına ve girdilere bağlıdır.
import type { Dunya } from './tipler';
import { turBoyu } from './insan';
import { clamp, lerp } from './geo';
import type { Olcu } from './toros';
export const YURUME = 1.5, KOSMA = 3.9, R = .3;
/** Bisikletten inince durulan yer (bisiklet eksenlerinde; x>0 bisikletin solu) */
export const YANI = { x: .45, z: -.15 };
const fark = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export class Yaya {
  x = 0; y = 0; z = 0; h = 0; v = 0; faz = 0; dist = 0; bak = 0; pitch = 0; /** yerinde dönerken adım atma hızı, yalnız görüntü */ adimV = 0; near: any = null; onRoad: any = null;
  constructor(private D: Dunya, private agac: any) { }
  koy(x: number, z: number, h: number) { this.x = x; this.z = z; this.h = h; this.v = 0; this.adimV = 0; this.faz = 0; this.y = this.D.surface(x, z); }
  /** Bisikletin yanındaki yer; bin: bisiklet */
  static yani(b: { x: number; z: number; h: number }, x = YANI.x, z = YANI.z) { const s = Math.sin(b.h), c = Math.cos(b.h); return { x: b.x + x * c + z * s, z: b.z - x * s + z * c }; }
  private engel = (a: any) => (a?.top ?? 99) > this.y + .3;
  // duvar, çit, ağaç ve bisikletten dışarı iter; içeride kalıyorsa false
  private it(p: { x: number; z: number }, bis: any) {
    const { D } = this;
    for (let i = 0; i < 4; i++) { const q = D.bSeg.near(p.x, p.z, R, this.engel); if (!q || q.d >= R - 1e-4) break; const L = q.d || 1; if (q.d < 1e-3) return false; p.x = q.x + (p.x - q.x) / L * R; p.z = q.z + (p.z - q.z) / L * R; }
    const a = this.agac?.hit(p.x, p.z) ?? -1; if (a >= 0) { const dx = p.x - this.agac.X[a], dz = p.z - this.agac.Zz[a], d = Math.hypot(dx, dz); if (d > 1e-3 && d < .5) { p.x += dx / d * (.5 - d); p.z += dz / d * (.5 - d); } }
    if (bis) { const s = Math.sin(bis.h), c = Math.cos(bis.h), t = clamp((p.x - bis.x) * s + (p.z - bis.z) * c, -.62, .75), qx = bis.x + s * t, qz = bis.z + c * t, dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz); if (d < .4 && d > 1e-3) { p.x = qx + dx / d * .4; p.z = qz + dz / d * .4; } }
    return !D.bIdx.at(p.x, p.z) && !D.bSeg.near(p.x, p.z, R * .8, this.engel);
  }
  /** Burada ayakta durulabilir mi */
  uygun(x: number, z: number) { this.y = this.D.surface(x, z); return this.y > .1 && !this.D.bIdx.at(x, z) && !this.D.bSeg.near(x, z, R * .8, this.engel); }
  // istenen hız ve yöne doğru ilerler
  private ilerle(dt: number, hiz: number, yon: number, bis: any) {
    const D = this.D, ev: any = {}, a = fark(yon, this.h); if (hiz) this.h += clamp(a * (1 - Math.exp(-dt * 11)), -7 * dt, 7 * dt);
    const hedef = hiz * Math.max(.25, Math.cos(clamp(a, -1.4, 1.4))); this.v += clamp(hedef - this.v, -9 * dt, 5.5 * dt); if (!hiz && this.v < .03) this.v = 0;
    const m = this.v * dt, p = { x: this.x + Math.sin(this.h) * m, z: this.z + Math.cos(this.h) * m }, y0 = this.y;
    if (m) {
      const cik = p.x < D.grid.x0 + 45 || p.x > D.x1 - 45 || p.z > D.z1 - 45 || p.z < D.grid.z0 + 45;
      if (cik || D.surface(p.x, p.z) < .1) { ev[cik ? 'edge' : 'sea'] = true; this.v = 0; p.x = this.x; p.z = this.z; } else if (!this.it(p, bis)) { p.x = this.x; p.z = this.z; }
    }
    const g = Math.hypot(p.x - this.x, p.z - this.z); if (m && g < m * .5) this.v = Math.min(this.v, Math.max(g / dt, .35)); // duvara yaslanınca yerinde koşmaz
    this.x = p.x; this.z = p.z; this.dist += g; const on = Math.floor(this.faz * 2 + .5); this.faz += this.v * dt / turBoyu(this.v); ev.adim = this.v > .3 && Math.floor(this.faz * 2 + .5) !== on;
    const yy = D.surface(p.x, p.z); this.onRoad = D.onRoad; this.near = D.lastRoad; this.y = lerp(y0, yy, 1 - Math.exp(-dt * 16)); if (Math.abs(this.y - yy) > .6) this.y = yy; return ev;
  }
  /** gx: sola +1, gz: ileri +1 (kameraya göre); oy: farenin çevirdiği açı */
  step(dt: number, gx: number, gz: number, kos: boolean, oy: number, bis: any, don = false) {
    const var_ = !!(gx || gz), yon = this.bak + oy + Math.atan2(gx, gz), ev = this.ilerle(dt, var_ ? (kos ? KOSMA : YURUME) : 0, var_ ? yon : this.h, bis);
    // don: fareyle bakılan yana dururken de döner, dönerken yerinde adım atar
    let hiz = 0; if (!var_ && don) { const q = clamp(fark(this.bak + oy, this.h) * (1 - Math.exp(-dt * 9)), -6 * dt, 6 * dt); this.h += q; hiz = Math.min(.8, Math.abs(q) / dt * .3); }
    this.adimV = lerp(this.adimV, hiz, 1 - Math.exp(-dt * 8)); if (this.adimV < .02) this.adimV = 0; else if (this.v < this.adimV) this.faz += this.adimV * dt / turBoyu(this.adimV);
    if (this.v > .3 && gx) this.bak += Math.sin(fark(this.h, this.bak + oy)) * Math.min(1, this.v / 2) * dt * 1.1; return ev; // kamera yana yürürken ağır ağır döner
  }
  /** Bisikletin yanına kendi yürür; vardığında true */
  yaklas(dt: number, b: { x: number; z: number; h: number }) {
    const s = Math.sin(b.h), c = Math.cos(b.h), dx = this.x - b.x, dz = this.z - b.z, lx = dx * c - dz * s, lz = dx * s + dz * c, son = Yaya.yani(b);
    // öbür yandaysa bisikletin yakın ucundan dolanır
    const ara = lx < .15 ? Yaya.yani(b, lx < -.25 && Math.abs(lz) < .95 ? -.55 : .5, lz > .1 ? 1.35 : -1.25) : son, ux = ara.x - this.x, uz = ara.z - this.z, d = Math.hypot(ux, uz);
    if (ara === son && d < .3) { this.v = lerp(this.v, 0, 1 - Math.exp(-dt * 12)); const k = 1 - Math.exp(-dt * 9); this.x += ux * k; this.z += uz * k; this.h += fark(b.h, this.h) * k; this.y = lerp(this.y, this.D.surface(this.x, this.z), k); return d < .03 && Math.abs(fark(b.h, this.h)) < .06; }
    this.adimV = 0; this.ilerle(dt, YURUME, Math.atan2(ux, uz), null); return false;
  }
  /** Verilen yere yürür, orada verilen yöne döner; vardığında true */
  git(dt: number, q: { x: number; z: number; h: number }) {
    const ux = q.x - this.x, uz = q.z - this.z, d = Math.hypot(ux, uz); if (d > .3) { this.adimV = 0; this.ilerle(dt, YURUME, Math.atan2(ux, uz), null); return false; }
    const k = 1 - Math.exp(-dt * 7), a = clamp(fark(q.h, this.h) * k, -4 * dt, 4 * dt); this.v = lerp(this.v, 0, 1 - Math.exp(-dt * 12)); if (this.v < .03) this.v = 0; this.x += ux * k; this.z += uz * k; this.h += a; this.y = lerp(this.y, this.D.surface(this.x, this.z), k);
    this.adimV = lerp(this.adimV, Math.min(.8, Math.abs(a) / dt * .3), 1 - Math.exp(-dt * 8)); this.faz += this.adimV * dt / turBoyu(this.adimV); return d < .03 && Math.abs(fark(q.h, this.h)) < .05;
  }
  /** Arabanın bir kapısına kendi yürür (gerekirse önünden ya da arkasından dolanır); vardığında true. k: kapının yeri, araba eksenlerinde */
  yanas(dt: number, o: { x: number; z: number; h: number; o: Olcu }, kp: { x: number; z: number }) {
    const y = Math.sign(kp.x), k = { x: Math.abs(kp.x), z: kp.z }; // sağ kapılar için yanlar ters çevrilir
    const s = Math.sin(o.h), c = Math.cos(o.h), dx = this.x - o.x, dz = this.z - o.z, a = y * (dx * c - dz * s), b = dx * s + dz * c, P = o.o.en + .51, on = o.o.onu + .55, ar = o.o.arkasi - .55, yol = (u: number) => Math.hypot(a + P, b - u) + 2 * P + Math.hypot(P - k.x, u - k.z), uc = b > on - .15 ? on : b < ar + .15 ? ar : yol(on) < yol(ar) ? on : ar;
    const son = a > .95, [ga, gb] = son ? [k.x, k.z] : b > on - .15 || b < ar + .15 ? [P, uc] : [-P, uc], ux = o.x + y * ga * c + gb * s - this.x, uz = o.z - y * ga * s + gb * c - this.z, d = Math.hypot(ux, uz);
    if (son && d < .3) { this.v = lerp(this.v, 0, 1 - Math.exp(-dt * 12)); const q = 1 - Math.exp(-dt * 9); this.x += ux * q; this.z += uz * q; this.h += fark(o.h, this.h) * q; this.y = lerp(this.y, this.D.surface(this.x, this.z), q); return d < .03 && Math.abs(fark(o.h, this.h)) < .06; }
    this.adimV = 0; this.ilerle(dt, YURUME, Math.atan2(ux, uz), null); return false;
  }
}

import type { Dunya } from './tipler';
// Park hâlindeki arabalar: hepsine binilip sürülebilir. Her arabanın sırası (no) bütün oyuncularda aynıdır, 0 Toros'tur.
// Kimsenin kullanmadığı arabayı filo toplu çizer; yanına gelinen ya da sürülen araba, kapıları açılan ayrı bir örneğe (Arac) geçer, boşalınca filoya döner.
import type * as T from 'three';
import { Arac, type Tekerlekli } from './arac';
import { OTO } from './oto-tur';
import { koseler } from './toros';
import { dortZemin, tekerPay } from './zemin';
import type { Filo, Oto } from './filo';
import type { Engel } from './trafik';
export interface ParkYeri { no: number; tur: number; renk: T.Color; x: number; z: number; h: number; steer: number; tek: number; }
interface Araba { p: ParkYeri; o: Oto; iz: any; a: Arac | null; /** park yerinden oynatıldı; bos: boş durduğu süre */ oynadi: boolean; bos: number; }
/** Bırakılan araba bu kadar saniye boş kalır ve çevresinde kimse olmazsa park yerine döner */
const DONUS = 180, IRAK = 70;
export class Garaj {
  private l = new Map<number, Araba>(); private dis: Arac[] = [];
  constructor(private D: Dunya, private filo: Filo, readonly toros: Arac, private trafik: Tekerlekli[], private ust: T.Object3D) { }
  agac: any = null;
  /** Bina ve yollar kurulunca: yerinden oynatılan arabalar olduğu yerde kalır */
  kur(l: ParkYeri[]) {
    const eski = this.l; this.l = new Map(); for (const p of l) { const e = eski.get(p.no); eski.delete(p.no); const q: Araba = e && (e.oynadi || e.a) ? { ...e, p, iz: null } : { p, o: this.oto(p), iz: null, a: null, oynadi: false, bos: 0 }; this.l.set(p.no, q); if (q.a) { q.a.cizgi = null; if (!q.a.kullanan) { q.a.koy(q.a.x, q.a.z, q.a.h); q.a.park(); } } else this.cizgi(q); }
    for (const e of eski.values()) if (e.a) e.a.toros.kok.removeFromParent(); this.yay();
  }
  private oto(p: ParkYeri): Oto { const o: Oto = { tur: p.tur, renk: p.renk, x: p.x, y: 0, z: p.z, h: p.h, pitch: 0, roll: 0, tk: [0, 0, 0, 0], tek: p.tek, steer: p.steer, fren: 0, no: -1 }; this.otur(o); return o; }
  private otur(o: Oto) { const t = OTO[o.tur], g = dortZemin(this.D, o.x, o.z, o.h, t.iz, t.aks, -t.aks, t.R), p = tekerPay(g, g.y, g.pitch, g.roll, t.iz, t.aks, -t.aks); o.y = g.y + p.kalk; o.pitch = g.pitch; o.roll = g.roll; o.tk = p.t; }
  private cizgi(q: Araba) { q.iz = { solid: 1, arac: 1, top: q.o.y + (OTO[q.o.tur].boy || 1.45) }; this.D.bSeg.addLine(koseler(q.o.x, q.o.z, q.o.h, OTO[q.o.tur]), q.iz, true); }
  private yay() { this.filo.parkKur([...this.l.values()].filter(q => !q.a).map(q => q.o)); }
  /** Numarası verilen araba; o numarada araba yoksa null */
  al(no: number): Arac | null {
    if (!no) return this.toros; const q = this.l.get(no); if (!q) return null; if (q.a) return q.a;
    const { o } = q, a = q.a = new Arac(this.D, this.filo.gorsel(o.tur, o.renk, this.ust), no); a.agac = this.toros.agac; a.trafik = this.trafik; a.koy(o.x, o.z, o.h); a.steer = o.steer; a.teker = o.tek / OTO[o.tur].R; a.oynadi = q.oynadi; a.cizgi = q.iz; q.iz = null; a.toros.ciz(a.durus()); this.yay(); return a;
  }
  /** Aynı arabayı iki kişi birden sürüyorsa ikincisi için ayrı örnek (Toros için torosKur) */
  kopya(no: number): Arac | null { const q = this.l.get(no); if (!q) return null; const a = new Arac(this.D, this.filo.gorsel(q.o.tur, q.o.renk, this.ust), no); a.trafik = this.trafik; return a; }
  benim(a: Arac | null) { return !!a && (a === this.toros || this.l.get(a.no)?.a === a); }
  /** Verilen yere R metreden yakın en yakın araba (Toros dahil). tut: seçili araba; ancak öbürü belirgin yakınsa bırakılır */
  enYakin(x: number, z: number, R: number, tut: Arac): Arac | null {
    let en = -1, u = R; const bak = (no: number, d: number) => { if (no === tut.no) d -= .2; if (d < u) { u = d; en = no; } }; const t = this.toros.uzaklik(x, z); if (t < R) bak(0, t);
    for (const [no, { o, a }] of this.l) { const X = a ? a.x : o.x, Z = a ? a.z : o.z, dx = x - X, dz = z - Z, e = OTO[o.tur]; if (dx * dx + dz * dz > Math.max(16, (1.5 - e.arkasi) ** 2)) continue; if (a) { const d = a.uzaklik(x, z); if (d < R) bak(no, d); continue; } const s = Math.sin(o.h), c = Math.cos(o.h), b = dx * s + dz * c, d = Math.hypot(Math.max(0, Math.abs(dx * c - dz * s) - e.en), Math.max(0, b - e.onu, e.arkasi - b)); if (d < R) bak(no, d); }
    return en < 0 ? null : this.al(en);
  }
  /** Ayrı çizilen arabalar (Toros hariç) */
  get acik(): Arac[] { return this.dis; }
  /** Her sabit adımda: benimki dışındakiler dinlenir, boşalanlar filoya döner, uzun süre boş kalanlar park yerine gider. tutulan: o arabada ya da kapısında biri var */
  adim(dt: number, ben: Arac, tutulan: (a: Arac) => boolean, kisiler: { x: number; z: number }[], ortak: (no: number) => boolean = () => false) {
    let yeni = false; const uzak = (x: number, z: number) => kisiler.every(k => Math.hypot(k.x - x, k.z - z) > IRAK);
    if (this.toros !== ben && this.toros.var && !this.toros.uzakta) { this.toros.dinlen(dt); this.toros.toros.ciz(this.toros.durus()); }
    for (const q of this.l.values()) {
      const a = q.a; if (a) {
        if (a.oynadi) q.oynadi = true; if (a !== ben && !a.uzakta) { a.dinlen(dt); a.toros.ciz(a.durus()); }
        if (a === ben || a.uzakta || a.kullanan || a.kapi.some(k => k > .001) || tutulan(a)) { q.bos = 0; continue; }
        Object.assign(q.o, { x: a.x, z: a.z, h: a.h, steer: a.steer, tek: a.teker * OTO[q.o.tur].R }); this.otur(q.o); q.iz = a.cizgi; a.cizgi = null; q.a = null; this.filo.birak(a.toros); yeni = true;
      }
      if (!q.oynadi || ortak(q.p.no)) continue; q.bos += dt; const { p, o } = q; if (q.bos < DONUS || !uzak(o.x, o.z) || !uzak(p.x, p.z) || this.evDolu(q)) continue;
      if (q.iz) this.D.bSeg.cikar(q.iz); q.o = this.oto(p); q.oynadi = false; q.bos = 0; this.cizgi(q); yeni = true;
    }
    this.dis = []; for (const q of this.l.values()) if (q.a) this.dis.push(q.a); if (yeni) this.yay();
  }
  /** Kimsenin kullanmadığı arabayı, bütün oyuncularda durduğu yere koyar; kullanılıyorsa false */
  tasi(no: number, x: number, z: number, h: number, tutulan: (a: Arac) => boolean) {
    const q = this.l.get(no), a = no ? q?.a : this.toros; if (no && !q || a && (a.uzakta || a.kapi.some(k => k > .001) || tutulan(a) || !a.var)) return false; const e = a || q!.o; if (Math.hypot(e.x - x, e.z - z) < .1 && Math.abs(Math.sin(e.h - h)) < .02) return true;
    if (a) { a.oynadi = true; if (q) q.oynadi = true; a.koy(x, z, h); a.park(); a.toros.ciz(a.durus()); return true; }
    if (q!.iz) this.D.bSeg.cikar(q!.iz); Object.assign(q!.o, { x, z, h, steer: 0 }); this.otur(q!.o); q!.oynadi = true; q!.bos = 0; this.cizgi(q!); this.yay(); return true;
  }
  /** Arabanın park yeri; yerinde bir başkası duruyorsa null */
  evi(no: number): { x: number; z: number; h: number } | null { if (!no) return this.toros.yer as any; const q = this.l.get(no); return !q || this.evDolu(q) ? null : q.p; }
  private evDolu({ p, iz, a }: Araba) { const t = OTO[p.tur]; return [-1.4, 0, 1.4, ...(t.onu > 2.6 ? [t.arkasi + .8, t.onu - .8] : [])].some(k => this.D.bSeg.near(p.x + Math.sin(p.h) * k, p.z + Math.cos(p.h) * k, .8, r => r.arac && r !== iz && r !== a?.cizgi)); }
  /** Boş arabayı park yerine döndürür */
  eve(no: number, tutulan: (a: Arac) => boolean) {
    const q = this.l.get(no), a = no ? q?.a : this.toros; if (no && !q || a && (a.uzakta || a.kapi.some(k => k > .001) || tutulan(a))) return;
    if (!no) { if (this.toros.yer) { this.toros.oynadi = false; this.toros.yerles(this.toros.yer as any); } return; }
    if (a) { a.koy(q!.p.x, q!.p.z, q!.p.h); a.park(); a.oynadi = q!.oynadi = false; a.toros.ciz(a.durus()); return; } if (q!.iz) this.D.bSeg.cikar(q!.iz); q!.o = this.oto(q!.p); q!.oynadi = false; q!.bos = 0; this.cizgi(q!); this.yay();
  }
  /** Trafiğin önünde duracağı ya da yanından geçeceği arabalar: Toros ile yerinden oynatılmış olanlar */
  engeller(): Engel[] {
    const l: Engel[] = [], ek = (x: number, z: number, h: number, v: number, o: { onu: number; arkasi: number; en: number }) => l.push({ x, z, h, yari: (o.onu - o.arkasi) / 2, en: o.en, vx: Math.sin(h) * v, vz: Math.cos(h) * v });
    if (this.toros.var) ek(this.toros.x, this.toros.z, this.toros.h, this.toros.v, this.toros.o); for (const { a, o, oynadi } of this.l.values()) if (a && (a.oynadi || a.kullanan)) ek(a.x, a.z, a.h, a.v, a.o); else if (!a && oynadi) ek(o.x, o.z, o.h, 0, OTO[o.tur]); return l;
  }
  /** Yayaların kenara çekileceği arabalar */
  gezen(): Arac[] { return [this.toros, ...this.dis].filter(a => a.oynadi); }
  bak(x: number, z: number) { for (const a of this.dis) a.toros.bak(x, z); }
}

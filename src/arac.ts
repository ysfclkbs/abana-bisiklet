import type { Dunya } from './tipler';
// Araba sürme: fizik, çarpışma, arabaya binme ve inme duruşları. Durum yalnızca adım sayısına ve girdilere bağlıdır.
import * as T from 'three';
import { ACIKLIK, DUMEN, koseler, zemin, type Durus, type KapiOlcu, type Olcu, type Toros } from './toros';
import { tekerPay, type DortTeker } from './zemin';
import { izle, type Yol } from './iz';
import { GIDON, type Buk, type Insan, type Surus } from './insan';
import { clamp, lerp, smooth } from './geo';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), fark = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/* ---- fizik ---- */
// Koltuklar: 0 sürücü, 1 sağ ön, 2 sol arka, 3 sağ arka. Sayılar Toros içindir, öbür arabalarda ölçülerine göre kayar (Olcu).
// KAPI: o koltuğun kapısının yanında durulan yer (araba eksenlerinde; x>0 sol); GOZ: koltukta oturanın göz yeri
const KAPI = [{ x: 1.2, z: -.38 }, { x: -1.2, z: -.38 }, { x: 1.2, z: -1.22 }, { x: -1.2, z: -1.22 }];
const GOZ = [[.36, 1.17, -.2], [-.36, 1.17, -.2], [.36, 1.17, -.9], [-.36, 1.17, -.9]];
const kayma = (o: Olcu, k: number) => k > 1 ? o.dzr : o.dz;
export const kapiYeri = (o: Olcu, k: number) => { const [a, b] = o.kapi[k >> 1].dis; return { x: KAPI[k].x + (k % 2 ? -a : a), z: KAPI[k].z + kayma(o, k) + b }; };
export const gozYeri = (o: Olcu, k: number): [number, number, number] => [GOZ[k][0], GOZ[k][1] + o.dy, GOZ[k][2] + kayma(o, k)];
export const BINME = 3.1, INME = 2.7; // saniye
const GERI = 5, VITES = [8, 14, 21, 32];
/** Azami hız (km/sa) ve tam gazda kalkış ivmesi (m/sn²): Toros, minibüs ve kamyonet 140, öbürleri 160; Golf ve Clio çevik, hafif ticari ikisinin arası, kamyonet ve minibüs daha ağır */
const GUC: Record<string, { azami: number; ivme: number }> = { golf: { azami: 160, ivme: 6 }, clio: { azami: 160, ivme: 5.8 }, doblo: { azami: 160, ivme: 4.7 }, minibus: { azami: 140, ivme: 4.2 }, kamyonet: { azami: 140, ivme: 4.4 }, toros: { azami: 140, ivme: 3.9 } };
/** en hızlı aracın azami hızı, m/sn; ağdan gelen hız bununla sınırlanır */
export const EN_HIZLI = Math.max(...Object.values(GUC).map(g => g.azami)) / 3.6;
const gucu = (o: Olcu) => { const g = GUC[(o as { ad?: string }).ad || 'toros'] || GUC.toros; return { azami: g.azami / 3.6, ivme: g.ivme }; };
// çarpışma için arabayı örten daireler: [yan, boy, yarıçap]
const daireler = ({ en, onu, arkasi }: Olcu) => { const r = en - .02, O = [onu - r, .36, -.6, arkasi + r], ara = O.slice(1).map((b, i) => [O[i], b]).filter(([a, b]) => a - b > 1.3).map(([a, b]) => [0, (a + b) / 2, r]); /* uzun arabada araya da daire girer */ return [[0, onu - r, r], [0, .36, r], [0, -.6, r], [0, arkasi + r, r], [en - .25, onu - .25, .25], [.25 - en, onu - .25, .25], [en - .25, arkasi + .25, .25], [.25 - en, arkasi + .25, .25], ...ara]; };
export interface Tekerlekli { x?: number; z?: number; fx?: number; fz?: number; }
export interface Girdi { git: number; fren: number; el: number; steer: number; hizli: number; }
export class Arac {
  x = 1e9; y = 0; z = 1e9; h = 0; v = 0; steer = 0; pitch = 0; roll = 0; teker = 0; burun = 0; yat = 0; kapi = [0, 0, 0, 0]; tek = [0, 0, 0, 0]; frende = false; dist = 0; near: any = null; onRoad: any = null;
  devir = 0; vites = 0; vitT = 9; gaz = 0; kayma = 0; agac: any = null; trafik: Tekerlekli[] = [];
  /** ilk park yeri; oynadi: oyuncu yerinden oynattı, düzenleme sonrasında da olduğu yerde kalır */
  yer: { x: number; z: number } | null = null; oynadi = false; kullanan = false; uzakta = ''; // uzakta: süren öteki oyuncunun adı
  private bV = 0; private yV = 0; private iz: any = null; private vurT = 0;
  readonly o: Olcu; private DAIRE: number[][];
  /** no: 0 Toros, öbürleri park yerindeki sırası (garaj.ts) */
  constructor(private D: Dunya, public toros: Toros, readonly no = 0) { this.o = toros.olcu; this.DAIRE = daireler(this.o); }
  get var() { return this.x < 1e8; }
  /** Bina ve yollar yeniden kurulunca: araba park yerine ya da bırakıldığı yere oturur */
  yerles(p: { x: number; z: number; h: number } | null) { if (this.iz) this.D.bSeg.cikar(this.iz); this.iz = null; this.yer = p; if (!this.oynadi) { if (p) this.koy(p.x, p.z, p.h); else this.x = this.z = 1e9; this.toros.goster(!!p); } else { this.koy(this.x, this.z, this.h); if (!this.kullanan && this.degiyor()) this.toRoad(this.x, this.z); } if (this.var && !this.kullanan) this.park(); this.toros.ciz(this.durus()); }
  koy(x: number, z: number, h: number) { Object.assign(this, { x, z, h, v: 0, steer: 0, burun: 0, yat: 0, kayma: 0, bV: 0, yV: 0 }); const g = zemin(this.D, x, z, h, this.o); this.y = g.y; this.pitch = g.pitch; this.roll = g.roll; this.bas(g); }
  // tekerler zemine tam basar; gövde yumuşak izler, aradaki farkı yaylar alır
  private bas(g: DortTeker) { const p = tekerPay(g, this.y, this.pitch, this.roll, this.o.iz, this.o.aks, -this.o.aks); this.y += p.kalk; this.tek = p.t; }
  /** Park edince çarpışma çizgileri konur, sürerken kalkar */
  park() { this.kalk(); this.v = 0; this.kullanan = false; this.frende = false; this.izle(); }
  private izle() { this.iz = { solid: 1, arac: 1, toros: 1, top: this.y + (this.o.boy || 1.45) }; this.D.bSeg.addLine(koseler(this.x, this.z, this.h, this.o), this.iz, true); }
  /** Çarpışma çizgilerini dışarıdan alır ya da verir: park hâlindeki arabaya yaklaşınca çizgileri yeniden kurulmaz */
  get cizgi() { return this.iz; } set cizgi(r: any) { this.iz = r; }
  kalk() { if (this.iz) this.D.bSeg.cikar(this.iz); this.iz = null; this.kullanan = true; }
  durus(): Durus { const { x, y, z, h, pitch, roll, steer, teker, burun, yat, kapi, tek } = this; return { x, y, z, h, pitch, roll, steer, teker, burun, yat, kapi: [...kapi], tek, fren: this.frende }; }
  /** Araba eksenlerindeki noktanın dünyadaki yeri */
  nokta(a: number, b: number) { const s = Math.sin(this.h), c = Math.cos(this.h); return { x: this.x + a * c + b * s, z: this.z - a * s + b * c }; }
  /** Noktanın arabanın kenarına uzaklığı */
  uzaklik(px: number, pz: number) { if (!this.var) return 1e9; const s = Math.sin(this.h), c = Math.cos(this.h), dx = px - this.x, dz = pz - this.z, a = Math.abs(dx * c - dz * s) - this.o.en, b0 = dx * s + dz * c, b = Math.max(b0 - this.o.onu, this.o.arkasi - b0); return Math.hypot(Math.max(0, a), Math.max(0, b)); }
  /** Koltuğun kapısının yanında durulan yer (dünya) */
  kapida(koltuk: number) { const k = kapiYeri(this.o, koltuk); return this.nokta(k.x, k.z); }
  /** Koltuğun kapısının açılacağı yer boş mu */
  kapiBos(koltuk = 0) { const { D } = this, K = this.o.kapi[koltuk >> 1], en = K.x - .808; return (K.kay ? [[1.2, -.3], [1.2, -.75]] : [[1.25, -.285], [1.6, -.465]]).every(([a, b]) => { const p = this.nokta((a + en) * (koltuk % 2 ? -1 : 1), b + K.z), q = D.bSeg.near(p.x, p.z, .12, r => (r.top ?? 99) > this.y + .3 && r !== this.iz); return !q && !D.bIdx.at(p.x, p.z); }); }
  toRoad(x: number, z: number) {
    const D = this.D; let q = null; for (const R of [15, 40, 90, 200, 500]) if (q = D.roadIdx.near(x, z, R, a => a.r.w >= 4.5)) break; if (!q) return false;
    // sağ şeride, gidiş yönüne en yakın doğrultuda konur; orası doluysa yol boyunca boş yer aranır
    const L = Math.hypot(q.dx, q.dz) || 1; let ux = q.dx / L, uz = q.dz / L; if (ux * Math.sin(this.h) + uz * Math.cos(this.h) < 0) { ux = -ux; uz = -uz; } const h = Math.atan2(ux, uz), yan = Math.max(0, q.ref.r.w / 4 - .1);
    for (const boy of [0, 3, -3, 6, -6, 10, -10]) for (const e of [yan, 0]) { this.koy(q.x - uz * e + ux * boy, q.z + ux * e + uz * boy, h); if (!this.degiyor()) return true; } this.koy(q.x, q.z, h); return true;
  }
  private engel = (r: any) => (r?.top ?? 99) > this.y + .35;
  degiyor() { return this.DAIRE.some(([a, b, r]) => { const p = this.nokta(a, b); return !!this.D.bIdx.at(p.x, p.z) || !!this.D.bSeg.near(p.x, p.z, r, this.engel); }); }
  // duvardan, çitten, ağaçtan ve öteki arabalardan dışarı iter; vuruş hızını döndürür
  private coz(bis: { x: number; z: number; h: number } | null) {
    const { D } = this; let vur = 0; const yakin = !!D.bSeg.near(this.x, this.z, Math.max(3.4, .6 - this.o.arkasi), this.engel), T2 = this.trafik.filter(m => m.x != null && Math.hypot(m.x - this.x, m.z! - this.z) < Math.max(6, 3.4 - this.o.arkasi)), agac = this.agac && !this.onRoad;
    if (!yakin && !T2.length && !agac && !bis) return 0;
    for (let tur = 0; tur < 3; tur++) {
      let oynadi = false;
      for (const [a, b, r] of this.DAIRE) {
        const p = this.nokta(a, b), it = (qx: number, qz: number, R: number) => {
          const dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz); if (d >= R || d < 1e-4) return; const nx = dx / d, nz = dz / d, pen = R - d, ox = p.x - this.x, oz = p.z - this.z;
          this.x += nx * pen; this.z += nz * pen; p.x += nx * pen; p.z += nz * pen; oynadi = true; // köşeden itilince döner
          this.h += clamp(pen * (nx * oz - nz * ox) / (ox * ox + oz * oz + 1.2), -.03, .03);
          const yon = this.h - this.kayma, dn = (Math.sin(yon) * nx + Math.cos(yon) * nz) * Math.sign(this.v || 1); if (dn < 0) { const w = -dn * Math.abs(this.v); vur = Math.max(vur, w); this.v *= 1 - dn * dn; if (w > 3 && dn < -.75) this.v = -Math.sign(this.v || 1) * w * .12; }
        };
        if (yakin) { const q = D.bSeg.near(p.x, p.z, r, this.engel); if (q) it(q.x, q.z, r); }
        for (const m of T2) for (const e of [-1.15, 1.15]) it(m.x! + m.fx! * e, m.z! + m.fz! * e, r + .8);
        if (bis) for (const e of [-.45, .5]) it(bis.x + Math.sin(bis.h) * e, bis.z + Math.cos(bis.h) * e, r + .12);
        if (agac && r > .5) for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const i = agac ? this.agac.hit(p.x + dx, p.z + dz) : -1; if (i >= 0) it(this.agac.X[i], this.agac.Zz[i], r + .22); }
      }
      if (!oynadi) break;
    }
    return vur;
  }
  /** Yayların, direksiyonun ve zemine oturmanın adımı; ivme: ileri, yan */
  private yay(dt: number, ivme: number, yan: number) {
    this.bV += (-(this.burun - clamp(-ivme * .0075, -.05, .06)) * 110 - this.bV * 12) * dt; this.burun += this.bV * dt; this.yV += (-(this.yat - clamp(yan * .0085, -.065, .065)) * 95 - this.yV * 11) * dt; this.yat += this.yV * dt;
    const g = zemin(this.D, this.x, this.z, this.h, this.o), k = 1 - Math.exp(-dt * 20); this.y = Math.abs(this.y - g.y) > .6 ? g.y : lerp(this.y, g.y, k); this.pitch = lerp(this.pitch, g.pitch, k); this.roll = lerp(this.roll, g.roll, k); this.bas(g);
  }
  /** Sürücü yokken ya da kapıdayken */
  dinlen(dt: number) { this.v = 0; this.frende = false; this.gaz = 0; this.vitT += dt; if (this.oynadi) this.steer = lerp(this.steer, 0, 1 - Math.exp(-dt * 2)); this.devir = lerp(this.devir, this.kullanan ? 850 : 0, 1 - Math.exp(-dt * 5)); this.yay(dt, 0, 0); }
  /** Başka bir oyuncu sürerken: konum ağdan gelir */
  uzaktan(dt: number, x: number, z: number, h: number, v: number, steer: number) { const m = Math.hypot(x - this.x, z - this.z), v0 = this.v, h0 = this.h; if (m < 6) { this.teker += m * (v < 0 ? -1 : 1) / this.o.R; } this.oynadi = true; this.x = x; this.z = z; this.h = h; this.v = v; this.steer = steer; const d = Math.max(dt, 1e-3); this.frende = v0 - v > dt * 3 && v > .5; if (dt > 0) this.yay(Math.min(dt, .03), clamp((v - v0) / d, -9, 5), clamp(v * fark(h, h0) / d, -7, 7)); this.dist += m < 6 ? m : 0; this.gaz = lerp(this.gaz, v - v0 > dt * .3 ? 1 : 0, 1 - Math.exp(-dt * 4)); this.disli(dt); }
  /** Vites ve devir (motor sesi ve vites kolu için) */
  private disli(dt: number) { const n = this.v * 28 / gucu(this.o).azami; /* vitesler azami hıza göre açılır */ this.vitT += dt; if (n > VITES[this.vites] * .9 && this.vites < 3) { this.vites++; this.vitT = 0; } else if (this.vites && n < VITES[this.vites - 1] * .6) { this.vites--; this.vitT = 0; } const dv = 850 + Math.abs(n) / VITES[this.vites] * 4300 * (n < 0 ? 1.4 : 1) + this.gaz * 350; this.devir = lerp(this.devir, this.vitT < .25 && this.gaz > .3 ? dv * .7 : dv, 1 - Math.exp(-dt * 9)); }
  step(dt: number, inp: Girdi, bis: { x: number; z: number; h: number } | null): any {
    // hızlıyken adım ikiye bölünür: ince engelin içinden geçmez
    if (dt > .01 && Math.abs(this.v) > 24) { const a = this.step(dt / 2, inp, bis), b = this.step(dt / 2, inp, bis); return { ...a, ...b, ...(a.hit || b.hit ? { hit: Math.max(a.hit || 0, b.hit || 0) } : {}) }; }
    const D = this.D, { aks: AKS, onu: ONU, arkasi: ARKASI } = this.o, DINGIL = 2 * AKS, ev: any = {}; this.oynadi = true; D.surface(this.x, this.z); const yol = this.onRoad = D.onRoad, dirt = !!yol && yol.k === 'dirt'; this.near = D.lastRoad;
    const v0 = this.v, git = clamp(inp.git, 0, 1), fr = clamp(inp.fren, 0, 1), { azami, ivme } = gucu(this.o), top = yol ? dirt ? Math.min(azami * .7, 21) : azami : Math.min(azami * .5, 14); let v = this.v, frende = false;
    // gaz, fren, geri vites
    // azami hıza yaklaştıkça çekiş azalır (hava direnci bunun içinde); hızlan tuşu tam gazdır
    const ceker = git > 0 && v > -.15 && v < top; if (ceker) v = Math.min(top, v + ivme * git * (inp.hizli ? 1 : .62) * (1 - (v / (top * 1.02)) ** 2) * dt); else if (git && v <= -.15) { v = Math.min(0, v + 8 * dt); frende = true; }
    if (fr) { if (v > .15) { v = Math.max(0, v - 8.5 * fr * dt); frende = true; } else if (!git) v = Math.max(-GERI, v - 2.6 * fr * dt); }
    if (inp.el) { v -= Math.sign(v) * Math.min(Math.abs(v), 6.5 * dt); frende = true; }
    const s = Math.sign(v), bos = !git && !fr; if (!ceker) v -= s * Math.min(Math.abs(v), ((bos ? .9 : .15) + .0016 * v * v + (yol ? dirt ? .4 : 0 : .8)) * dt); if (Math.abs(v) > .25 || git) v -= 9.81 * Math.sin(this.pitch) * (git ? .35 : .6) * dt; if (bos && Math.abs(v) < .25 || inp.el && Math.abs(v) < .1) v = 0; this.v = clamp(v, -GERI, azami);
    // direksiyon: hızlandıkça daralır (yanal ivme sınırı: yavaşta 7,2, hızlıda 12,5 m/sn²)
    const a = Math.abs(this.v), en = Math.min(.6, Math.atan(DINGIL * (7.2 + 5.3 * smooth(8, 36, a)) / Math.max(1, a * a))), hedef = inp.steer * en; this.steer = lerp(this.steer, hedef, 1 - Math.exp(-dt * (Math.abs(hedef) < Math.abs(this.steer) ? 8 : 5.8)));
    // arka dingil gövde doğrultusunda gider; el freninde arka kayar
    const don = this.v * Math.tan(this.steer) / DINGIL * (inp.el && a > 4 ? 1.5 : 1), x0 = this.x, z0 = this.z, h0 = this.h; if (inp.el && a > 4) this.kayma += don * dt * .8; this.kayma = clamp(this.kayma * Math.exp(-dt * (inp.el ? 1.4 : 5)), -.55, .55);
    let ax = this.x - Math.sin(this.h) * AKS, az = this.z - Math.cos(this.h) * AKS; const yon = this.h - this.kayma; ax += Math.sin(yon) * this.v * dt; az += Math.cos(yon) * this.v * dt; this.h += don * dt; this.x = ax + Math.sin(this.h) * AKS; this.z = az + Math.cos(this.h) * AKS;
    // çarpışma, deniz, harita kenarı
    const w = this.coz(bis); this.vurT -= dt; if (w > 1.8 && this.vurT < 0) { ev.hit = w; this.vurT = .35; }
    const geri = () => { this.x = x0; this.z = z0; this.h = h0; this.v = 0; }, uc = [ONU, ARKASI].map(b => this.nokta(0, b)), eski = [ONU, ARKASI].map(b => ({ x: x0 + Math.sin(h0) * b, z: z0 + Math.cos(h0) * b })), tasma = (p: { x: number; z: number }) => Math.max(D.grid.x0 + 45 - p.x, p.x - D.x1 + 45, p.z - D.z1 + 45, D.grid.z0 + 45 - p.z), dik = (q: { pitch: number; roll: number }) => Math.max(Math.abs(q.pitch), Math.abs(q.roll));
    // dışarıda ya da dik yerdeyse yalnızca daha kötüye gidiş engellenir, geri dönebilir
    if (uc.some((p, i) => tasma(p) > 0 && tasma(p) > tasma(eski[i]) + 1e-6)) { geri(); ev.edge = true; } else if (dik(zemin(D, this.x, this.z, this.h, this.o)) > Math.max(.55, dik(zemin(D, x0, z0, h0, this.o)))) geri(); else if (uc.some(p => D.surface(p.x, p.z) < .28)) { geri(); ev.sea = true; } else if (this.DAIRE.slice(0, 4).some(([p, q]) => { const n = this.nokta(p, q); return D.bIdx.at(n.x, n.z); })) geri();
    const m = Math.hypot(this.x - x0, this.z - z0); this.dist += m; if (m < Math.abs(this.v) * dt * .3) this.v = Math.sign(this.v) * m / dt; this.teker += (inp.el ? 0 : Math.min(m, Math.abs(this.v) * dt) * Math.sign(this.v)) / this.o.R; this.frende = frende || !!inp.el; this.gaz = lerp(this.gaz, git || (fr && this.v < -.1 ? .5 : 0), 1 - Math.exp(-dt * 8));
    this.yay(dt, clamp((this.v - v0) / dt, -9, 5), clamp(this.v * don, -7, 7));
    this.disli(dt);
    ev.rough = yol ? yol.k === 'parke' ? .5 : dirt ? .8 : .08 : 1; ev.kayma = Math.abs(this.v) > 3 && (inp.el || Math.abs(this.kayma) > .12) ? 1 : 0; return ev;
  }
}
/** İki adım arasındaki duruş */
export function araDurus(a: Durus, b: Durus, k: number): Durus { const o = { ...b }; for (const n of ['x', 'y', 'z', 'pitch', 'roll', 'steer', 'teker', 'burun', 'yat'] as const) o[n] = lerp(a[n], b[n], k); o.kapi = b.kapi.map((q, i) => lerp(a.kapi[i], q, k)); o.tek = b.tek.map((q, i) => lerp(a.tek[i], q, k)); o.h = a.h + fark(b.h, a.h) * k; return o; }

/* ---- binme ve inme ----
   u: 0 kapının yanında ayakta … 1 koltukta, kapı kapalı. Bütün noktalar arabanın eksenlerindedir: x>0 sol (sürücü), z>0 ön.
   Sağ el kolu çekip kapıyı açar, sağ ayak eşikten geçer, kalça eğilerek koltuğa iner, sol bacak toplanır, sol el kapıyı çeker. İnerken tersi. */
const OTUR: [number, number, number] = [.36, .455, -.08];
const K_KALCA: Yol = [[0, 1.2, .895, -.38], [.12, 1.19, .885, -.34], [.26, 1.16, .885, -.22], [.36, 1.06, .83, -.12], [.47, .78, .64, -.08], [.56, .52, .51, -.08], [.66, .41, .47, -.08], [.78, .37, .46, -.08], [1, ...OTUR]];
const K_SAG: Yol = [[0, 1.06, .004, -.266], [.17, 1.06, .004, -.266], [.27, 1.02, .3, .08], [.36, .78, .52, .36], [.45, .42, .46, .5], [.54, .28, .34, .6], [.8, .27, .36, .62], [1, .27, .4, .63]];
const K_SOL: Yol = [[0, 1.334, .004, -.266], [.08, 1.334, .004, -.266], [.13, 1.29, .07, -.06], [.19, 1.22, .004, .14], [.56, 1.22, .004, .14], [.64, 1.12, .22, .26], [.71, .86, .5, .42], [.78, .58, .46, .5], [.86, .46, .345, .56], [1, .46, .345, .57]];
const K_GOVDE: Yol = [[0, .04, 0, 0], [.1, .22, .04, 0], [.24, .14, 0, .15], [.36, .1, -.1, .4], [.47, .02, -.36, .6], [.56, .12, -.68, .7], [.64, .32, -.5, .6], [.72, .3, -.16, .45], [.81, .02, -.1, .15], [.9, -.24, -.05, 0], [1, -.32, 0, 0]]; // [öne eğim, yana (içeri +), kalçanın sola dönüşü]
// yolcular. Yollar sol yan için yazılıdır, sağ koltuklarda aynalanır. Önde ayaklar düz basar; arkada ön koltuğun arkasına toplanır
const Y_SAG: Yol = [...K_SAG.slice(0, 6), [.8, .27, .345, .58], [1, .27, .335, .57]];
const A_KALCA: Yol = [[0, 1.2, .895, -1.22], [.12, 1.19, .885, -1.18], [.26, 1.16, .885, -1.02], [.36, 1.06, .83, -.86], [.47, .80, .65, -.76], [.56, .54, .52, -.75], [.66, .42, .475, -.78], [.78, .37, .46, -.81], [1, .36, .455, -.82]];
const A_SAG: Yol = [[0, 1.06, .004, -1.106], [.17, 1.06, .004, -1.106], [.27, 1.02, .3, -.78], [.36, .78, .5, -.5], [.45, .45, .46, -.4], [.54, .3, .37, -.36], [.8, .27, .335, -.37], [1, .27, .335, -.37]];
const A_SOL: Yol = [[0, 1.334, .004, -1.106], [.08, 1.334, .004, -1.106], [.13, 1.29, .07, -.92], [.19, 1.22, .004, -.76], [.56, 1.22, .004, -.76], [.64, 1.12, .24, -.64], [.71, .86, .5, -.5], [.78, .6, .46, -.42], [.86, .46, .345, -.37], [1, .46, .335, -.37]];
/** Kapının açıklığı (0–1) */
export const kapiAcik = (u: number) => smooth(.1, .27, u) * (1 - smooth(.77, .92, u));
/** Kapının çizimdeki hareketi: menteşede dönme ve sürgülü kapının kayması (dışa, geriye) */
export const kapiHareketi = (K: KapiOlcu, k: number) => K.kay ? { don: 0, yan: .075 * smooth(0, .22, k), geri: K.kay * smooth(.12, 1, k) } : { don: k * ACIKLIK, yan: 0, geri: 0 };
const GOBEK = V(.36, .895, .36), EGIM = .5, HALKA = .19, WX = new T.Vector3(1, 0, 0), WZ = new T.Vector3(0, 0, 1);
// kapının üstündeki nokta: r menteşeden uzaklık, d dışa doğru
const kapida = (K: KapiOlcu, k: number, r: number, y: number, d: number) => { const m = kapiHareketi(K, k), s = Math.sin(m.don), c = Math.cos(m.don); return V(K.x + s * r + c * d + m.yan, y, K.z - c * r + s * d - m.geri); };
type El = [T.Vector3, T.Vector3, T.Vector3]; const elKar = (a: El, b: El, k: number): El => [a[0].clone().lerp(b[0], k), a[1].clone().lerp(b[1], k).normalize(), a[2].clone().lerp(b[2], k).normalize()];
// tutulan noktadan bileği bulur: d parmak yönü, a avuç içi
const tut = (p: T.Vector3, d: T.Vector3, a: T.Vector3): El => { d.normalize(); a.addScaledVector(d, -a.dot(d)).normalize(); return [p.clone().addScaledVector(d, -.085).addScaledVector(a, -.03), d, a]; };
// Simidi kavrama: açılar elin yüzey noktalarından hesaplandı, her boğum simide değer. Bilek simitten KAV_BOY geride, avuç KAV_AVUC uzakta
const KAV_BOY = 0.078, KAV_AVUC = 0.0365, KAVRA: Buk[][] = [[[0.563, -0.022, -0.037], 0.041, 0.081], [0.75, 0.925, 0.5], [1.025, 0.775, 0.95], [1.025, 0.45, 0.85], [0.725, 0.45, 0.25]];
const parmakKar = (w: number): Buk[][] => KAVRA.map((p, i) => p.map((b, j) => { const a = GIDON[i][j]; return typeof b === 'number' ? lerp(a, b, w) : [b[0] * w, b[1] * w, lerp(a, b[2], w)] as Buk; }));
function dumende(y: number, dumen: number): El {
  const a0 = y > 0 ? .3 : Math.PI - .3, r = V(Math.cos(a0), Math.sin(a0), 0), d = V(-y * 0.05, 0.3, 0.95).normalize(), a = r.clone().multiplyScalar(-.9).add(V(0, 0, 0.1)); a.addScaledVector(d, -a.dot(d)).normalize();
  const w = r.clone().multiplyScalar(HALKA).addScaledVector(d, -KAV_BOY).addScaledVector(a, -KAV_AVUC), f = clamp(dumen, -1.15, 1.15); for (const v of [w, d, a]) v.applyAxisAngle(WZ, f).applyAxisAngle(WX, EGIM); return [w.add(GOBEK), d, a];
}
export interface Sofor { dumen: number; fren: boolean; vit: number; gaz: number; }
// dizin üstünde duran el
const dizde = (x: number, arka: boolean): El => tut(V(x, .72, arka ? -.715 : .025), V(0, .8, .58), V(0, -.58, .8));
export const YOLCU: Sofor = { dumen: 0, fren: false, vit: 0, gaz: 0 };
/** Kişiyi arabada çizer. dis: u<1 iken yanında durduğu yer (dünya); koltuk: bkz. KAPI */
export function aractaCiz(kisi: Insan, toros: Toros, u: number, t: number, s: Sofor, dis: { x: number; y: number; z: number } | null, koltuk = 0) {
  const yolcu = koltuk > 0, arka = koltuk > 1, sagda = koltuk % 2 === 1, o = toros.olcu, KP = KAPI[koltuk], K = o.kapi[koltuk >> 1], OF = V(0, o.dy, kayma(o, koltuk));
  const kok = kisi.kok; if (kok.parent !== toros.kabin) toros.kabin.add(kok); kok.position.copy(OF); kok.quaternion.identity();
  const k = kapiAcik(u), g = izle(K_GOVDE, u), nefes = Math.sin(t * 1.7) * .006, oturan = smooth(.85, 1, u);
  const q: Surus = { kalca: izle(arka ? A_KALCA : K_KALCA, u), egim: g.x + nefes, sag: g.y, bakis: lerp(.35 * smooth(.02, .1, u) * (1 - smooth(.3, .4, u)), yolcu ? Math.sin(t * .23 + koltuk * 2.1) * .3 + Math.sin(t * .61 + koltuk) * .08 : clamp(-s.dumen * .22, -.5, .5) + Math.sin(t * .37) * .05, oturan), bas: lerp(.25 * smooth(.3, .45, u) * (1 - smooth(.6, .75, u)), .05, oturan), el: [], taban: [], kalcaDon: { don: g.z, yat: 0, one: 0 } };
  // ayaklar: sağ ayak gazda, fren yaparken ortadaki pedalda
  const sag = izle(arka ? A_SAG : yolcu ? Y_SAG : K_SAG, u), sol = izle(arka ? A_SOL : K_SOL, u), pd = oturan * (s.fren ? 1 : 0), yerde = (v: number) => 1 - smooth(.004, .2, v); sag.x += pd * .09; sag.z += oturan * (s.gaz * .025 + pd * .02);
  q.taban.push({ p: sag, egim: lerp(-.35, 0, yerde(sag.y)) * (1 - oturan) - oturan * (arka ? 0 : yolcu ? .1 : .62 - s.gaz * .12 - pd * .1), acik: lerp(-.25 * smooth(.2, .3, u), .08, smooth(.45, .6, u)) }, { p: sol, egim: lerp(-.3, 0, yerde(sol.y)) * (1 - oturan) - oturan * (arka ? 0 : yolcu ? .1 : .32), acik: lerp(.45 * smooth(.08, .19, u) * (1 - smooth(.62, .78, u)), .1, oturan) }); if (arka) for (const x of q.taban) x.diz = lerp(.25, 1.5, smooth(.4, .6, u));
  // kapının dışında durduğu yer arabaya göre değişir: gövde ve her ayak, kendi adımını atarken Toros'taki yoluna girer
  const kay = (p: T.Vector3, w: number) => { p.x += K.dis[0] * w; p.z += K.dis[1] * w; }; kay(q.kalca, 1 - smooth(.14, .36, u)); kay(sag, 1 - smooth(.17, .28, u)); kay(sol, 1 - smooth(.08, .19, u));
  // eller arabanın eksenlerinde hesaplanır; koltuktaki yerler sürücü köşesiyle birlikte kayar
  const ic_ = (e: El): El => { e[0].add(OF); return e; }, KR = K.kay ? .02 : K.r - .02, KI = K.kay ? .13 : K.r - .27;
  // sağ el: kapı kolu → direksiyon (vites değişirken vites kolu)
  let r = elKar(tut(kapida(K, k, K.r, K.y, .045), V(-.35, -.35, .85), V(-.85, .2, -.3)), ic_(yolcu ? dizde(.27, arka) : dumende(-1, s.dumen)), smooth(.26, .5, u)); if (s.vit > 0) r = elKar(r, ic_(tut(V(0, .72, .2), V(.1, -.35, .9), V(.1, -1, -.1))), s.vit * oturan);
  // sol el: kapının üst kenarı → iç kolu → direksiyon
  const ust = tut(kapida(K, k, KR, K.y + .155 - (K.y > 1 ? .12 : 0), .0), V(.5, -.35, .75), V(.2, -.95, -.2)), ic = tut(kapida(K, k, KI, Math.min(K.y, .92), -.09), V(.45, .1, .9), V(.95, -.1, -.2)), l = elKar(elKar(ust, ic, smooth(.6, .74, u)), ic_(yolcu ? dizde(.45, arka) : dumende(1, s.dumen)), smooth(.9, 1, u));
  q.el.push(r, l); if (!yolcu) q.parmak = [parmakKar(smooth(.42, .5, u) * (1 - s.vit * oturan)), parmakKar(smooth(.95, 1, u))];
  if (sagda) { // sağ kapıdan binen: bütün duruş aynalanır, eller ve ayaklar yer değiştirir
    q.sag *= -1; q.bakis *= -1; q.kalcaDon!.don *= -1; q.el.reverse(); q.taban.reverse(); for (const p of [q.kalca, ...q.el.flat(), ...q.taban.map(x => x.p)]) p.x *= -1;
  }
  if (u < 1 && dis) {
    // dışarıda dik durur ve yaya olarak bastığı yerdedir; oturdukça arabanın eğimine geçer
    const e = 1 - smooth(.12, .5, u), kb = toros.kabin; kb.updateWorldMatrix(true, false); const w = kb.getWorldQuaternion(new T.Quaternion), dik = w.clone().invert().multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), toros.durus.h)), yer = kb.worldToLocal(V(dis.x, dis.y, dis.z)).sub(V(KP.x + (sagda ? -1 : 1) * K.dis[0], 0, KP.z + K.dis[1]).applyQuaternion(dik));
    kok.quaternion.slerp(dik, e); kok.position.lerp(yer, e);
  }
  { const ters = kok.quaternion.clone().invert(); for (const x of q.el) { x[0].sub(kok.position).applyQuaternion(ters); x[1].applyQuaternion(ters); x[2].applyQuaternion(ters); } }
  // koltukta omurga çöker: beden %5 kısalır, tutunduğu noktalar aynı kalır
  const boy = lerp(1, .95, smooth(.5, .68, u)); kok.scale.setScalar(boy); for (const n of [q.kalca, ...q.el.map(x => x[0]), ...q.taban.map(x => x.p)]) n.divideScalar(boy);
  kisi.surus(q);
  if (u < .4) { const gv = 1 - smooth(0, .13, u), sagK = 1 - smooth(0, .09, u), solK = 1 - smooth(.24, .38, u), ba = 1 - smooth(0, .08, u), kol = /^(kopru|ustkol|onkol|el|p\d\d)_(\d)/, bac = /^(uyluk|baldir|ayak|uc)_/; kisi.karistir(t, ad => { const m = kol.exec(ad); return m ? (m[2] === '0') !== sagda ? sagK : solK : bac.test(ad) ? ba : gv; }, V(KP.x + (sagda ? -1 : 1) * K.dis[0], 0, KP.z + K.dis[1])); }
}
export const sofor = (d: Durus, vitT: number, gaz: number): Sofor => ({ dumen: -d.steer * DUMEN, fren: d.fren, vit: smooth(0, .16, vitT) * (1 - smooth(.42, .62, vitT)), gaz });

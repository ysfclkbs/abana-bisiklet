// Çevrimiçi oyun: öteki bisikletliler, ad ve konuşma etiketleri, sohbet paneli
import * as T from 'three';
import { buildBike } from './bisiklet';
import { alkisAni, JEST, turBoyu } from './insan';
import { torosKur, type Toros } from './toros'; import { bisZemin } from './zemin';
import { EN_HIZLI, Arac, aractaCiz, gozYeri, kapiAcik, kapiYeri, sofor, BINME, INME, YOLCU } from './arac'; import type { Garaj } from './garaj';
import { clamp, lerp } from './geo';
import { AYAR } from './firebase-ayar';
import { firebaseAc, sekmeAc, type Tasima } from './tasima'; import type { FotoYolla } from './foto';
import type { Dunya } from './tipler';
import type { Engel } from './trafik';
import type { Farli } from './gece';
import { ATMA, elDizde, oturaklar, oturCiz, OTURMA, Sigara, SON } from './oturma';
interface Kare { t: number; x: number; z: number; h: number; v: number; st: number; ln: number; pe: number; bis: { x: number; z: number; h: number } | null; /** araba sürüyor */ ar: boolean; /** sürdüğü ya da yolcusu olduğu arabanın sırası (garaj.ts), 0 Toros */ no: number; /** yolcuysa koltuğu (1–3), değilse 0 */ ko: number; /** dönme hızı ve ivme: paketler arasında yer bunlarla yürütülür; uf: en çok kaç saniye ileri */ w: number; iv: number; uf: number; }
interface Oyuncu { /** ifade ve başladığı an (-1: ilk çizimde başlar) */ emo: number; emoT: number; ad: string; k: Kare[]; x: number; z: number; y: number; h: number; yol: number; bis: any; et: HTMLElement | null; soz: string; sozT: number; dur: number; faz: number; gec: number; bi: { x: number; z: number; h: number }; ag: number; /** sürdüğü araba */ to: Arac | null; /** yolcu olduğu araba ve koltuğu */ ic: Arac | null; kol: number; uid: string; /** ağdan gelen son yer */ px: number; pz: number; bek: number; /** oturduğu sandalye, oturma payı, sigaranın ve yanmanın süresi */ sira: number; ou: number; sg: number; yan: number; icer: boolean; sig: Sigara | null; /** el hareketi (insan.ts JEST) ve süresi */ jk: number; js: number; /** çizilen yerin hesaplanandan farkı: yeni paket gelince sıçramaz, bu fark erir */ ox: number; oz: number; oh: number; /** çizilen hız, direksiyon ve yatış */ cv: number; cs: number; cl: number; }
/** Yerinden oynatılmış boş araba; t: bırakıldığı an, sunucu saati (ms) */
interface Birakilan { x: number; z: number; h: number; t: number; }
/** Başın üstünde beliren ifadeler; index.html'deki düğmelerle aynı sıra */
export const EMOJI = ['', '❤️', '😂', '😊', '😍', '😎', '😢', '😡', '👍'], EMOJI_SURE = 2.8;
interface Ben { /** az önce seçtiği ifade (EMOJI sırası) */ emo?: number; /** el hareketi: 1–3 */ jest?: number; /** az önce zil ya da korna çaldı */ zil?: boolean; x: number; y: number; z: number; h: number; v: number; steer: number; lean: number; pedaling: boolean; yaya?: boolean; arac?: boolean; koltuk?: number; /** bindiği arabanın sırası */ no?: number; /** sandalyedeyse (sıra + 1) / 10, sigara içiyorsa + 0,5 */ otur?: number; /** az önce çay söyledi */ cay?: boolean; ix?: number; iz?: number; bx?: number; bz?: number; bh?: number; }
const $ = (i: string): any => document.getElementById(i), RENK = ['#1f6fa8', '#e0952b', '#2f7f6a', '#8d3f8c', '#d8432f', '#3a3f45', '#6b8e23', '#c2557a'], YAKIN = 45, EN_COK = 14, SURE = 5, /** boş araba bu kadar ms sonra, çevresinde kimse yoksa park yerine döner */ DONUS = 180000, TOROS_DONUS = 1800000, IRAK = 70;
const aci = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const ozet = (s: string) => { let h = 7; for (const c of s) h = Math.imul(h, 31) + c.charCodeAt(0) >>> 0; return h; };
export const adTemizle = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();

export class Cevrimici {
  private l = new Map<string, Oyuncu>(); private bos: any[] = []; private tas: Tasima | null = null; private t = 0; private sonP = ''; private sonIm = 0; private sonV = 0; private sonT = 0; private benim = { emo: 0, emoT: -99, soz: '', sozT: -99, et: null as HTMLElement | null }; private sessiz = new Set<string>(); private v = new T.Vector3(); private okunmadi = 0; private gonderT = -9; private enYakin = 1e9;
  /** Oyuncunun hâli, her adımda ana döngüden gelir: arac'ı sürüyor (binip inerken de), arac'ın içinde. arac: bindiği ya da yanında durduğu araba, yoksa Toros */
  sofor = false; icimde = false;
  /** Öteki oyunculardan biri çay söyledi */
  cay: () => void = () => 0;
  /** Öteki oyunculardan duyulan ses; yer: o an nerede olduğu */
  duyur: (tur: 'zil' | 'korna' | 'alkis', yer: () => { x: number; z: number }) => void = () => 0; private cayT = new Map<string, number>();
  readonly acik: boolean; readonly yerel: boolean; private emulator: boolean;
  constructor(private scene: T.Scene, private D: Dunya, public arac: Arac, private garaj: Garaj) {
    const ev = /^(localhost|127\.|\[::1\])/.test(location.hostname); this.emulator = ev && new URLSearchParams(location.search).has('emulator'); this.yerel = !AYAR && !this.emulator; this.acik = !this.yerel || (ev && 'BroadcastChannel' in window);
    $('sohbet').hidden = $('kisiler').hidden = $('adkutu').hidden = !this.acik; $('kayit').hidden = !this.acik || ev; if (!this.acik) return; $('kbas').onclick = () => { const k = $('kisiler').classList.toggle('kapali'); $('kbas').setAttribute('aria-expanded', String(!k)); $('kbas').blur(); };
    $('sform').onsubmit = (e: Event) => { e.preventDefault(); this.yolla(); }; $('syaz').onkeydown = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); $('syaz').blur(); } }; $('sbas').onclick = () => this.panel($('sohbet').classList.contains('kapali'));
    $('sliste').onclick = (e: any) => { const u = e.target.dataset?.uid; if (!u || u === this.tas?.uid) return; const s = !this.sessiz.has(u); s ? this.sessiz.add(u) : this.sessiz.delete(u); for (const q of $('sliste').children) if (q.dataset.kim === u) q.classList.toggle('sessiz', s); this.satir('', e.target.textContent + (s ? ' sessize alındı.' : ' yeniden duyuluyor.'), 'bilgi'); };
    if (matchMedia('(pointer:coarse),(max-width:760px)').matches) { this.panel(false); $('kisiler').classList.add('kapali'); $('kbas').setAttribute('aria-expanded', 'false'); } this.sayi('Bağlanıyor');
  }
  async baglan(ad: string, ben: Ben) {
    if (!this.acik || this.tas) return; this.adim = ad; const p = this.paket(ben), d = {
      oyuncu: (u: string, o: any) => this.oyuncu(u, o), ileti: (i: any, yeni: boolean) => this.ileti(i, yeni), iletiSil: (id: string) => { for (const q of $('sliste').children) if (q.dataset.id === id) { q.remove(); break; } },
      rekor: (n: number) => { this.rekor = n; this.rekorBak(); },
      saat: (f: number) => { this.saatFark = f; }, atildi: (kalan: number) => this.atildi(kalan), torosGeldi: () => this.torosGeldi(), fotoSayi: (n: number) => { this.fotoSayi = n; }, araba: (no: number, p: string | null, t: number) => this.arabaGeldi(no, p, t), trafik: (u: string, p: string) => this.trafikGeldi(u, p),
      durum: (s: string) => { if (s === 'bagli') this.sayi(); else { this.ping = null; this.yok = 0; this.sayi('Bağlantı koptu, yeniden deneniyor'); for (const u of [...this.l.keys()]) this.oyuncu(u, null); } },
    };
    try { this.tas = this.yerel ? sekmeAc(ad, p, d) : await firebaseAc(!this.emulator && AYAR || { apiKey: 'yerel', projectId: 'demo-abana', appId: 'yerel', databaseURL: 'http://127.0.0.1:9000/?ns=demo-abana-default-rtdb' }, this.emulator, ad, p, d); this.sonP = p; } catch (e) { console.warn('Çevrimiçi olunamadı', e); this.sayi('Çevrimiçi olunamadı'); }
    if (this.yerel) this.satir('', 'Deneme kipi: yalnızca bu bilgisayardaki sekmeler birbirini görür.', 'bilgi');
  }

  /* ---- ağ ---- */
  // yedi sayı: x, z, yön, hız, direksiyon, yatış, pedal. Yayayken pedal 2, Toros'u sürerken 3 olur; ardından bırakılan bisikletin x, z ve yönü gelir. Toros'ta yolcuyken pedal 2'dir, direksiyonun yerinde koltuk numarası (1–3) durur: eski sürümler onu yaya görür. Yayayken yatışın yerinde oturduğu sandalye durur (bkz. Ben.otur); çay söyleyince birkaç saniye direksiyonun yerinde 0,5 durur
  // zil, korna ve el hareketi yarım saniyelik izlerdir: bisiklette pedala onda birlerle eklenir (,1–,3 hareket, ,5 zil), yayada direksiyonun yerinde durur (,4 zil), arabada yatışın yerinde 0,5 kornadır. İfade aynı yere binde birlerle eklenir; arabada yoktur. Arabanın sırası (0 Toros) yatışın yerindeki korna izinin tam sayı kısmıdır; paket en çok 64 harftir
  private paket(b: Ben) { const iz = (b.jest || 0) / 10, em = (b.emo || 0) / 1000; const y2 = (h: number) => Math.atan2(Math.sin(h), Math.cos(h)).toFixed(2); if (b.arac) return [(b.ix ?? b.x).toFixed(2), (b.iz ?? b.z).toFixed(2), y2(b.h), b.v.toFixed(1), b.steer.toFixed(2), (b.no || 0) + (b.zil ? .5 : 0), 3, b.bx!.toFixed(1), b.bz!.toFixed(1), y2(b.bh!)].join(','); if (b.yaya) return [(b.ix ?? b.x).toFixed(2), (b.iz ?? b.z).toFixed(2), y2(b.h), b.koltuk ? 0 : Math.abs(b.v).toFixed(1), b.koltuk || +((b.cay ? .5 : iz || (b.zil ? .4 : 0)) + em).toFixed(3), b.koltuk ? (b.no || 0) + (b.zil ? .5 : 0) : b.otur ? b.otur.toFixed(1) : 0, 2, b.bx!.toFixed(2), b.bz!.toFixed(2), y2(b.bh!)].join(','); return [b.x.toFixed(2), b.z.toFixed(2), (Math.atan2(Math.sin(b.h), Math.cos(b.h))).toFixed(2), b.v.toFixed(1), b.steer.toFixed(2), b.lean.toFixed(2), +((b.pedaling ? 1 : 0) + iz + (b.zil ? .5 : 0) + em).toFixed(3)].join(','); }
  /** Paketteki iz: [el hareketi, zil ya da korna, ifade] */
  private iz(n: number[]): [number, boolean, number] { const p = n[6]; if (p === 3 || p === 2 && [1, 2, 3].includes(n[4])) return [0, n[5] % 1 >= .45, 0]; const b = Math.round((p === 2 ? Math.abs(n[4]) : p % 1) * 1000), q = Math.floor(b / 100), e = b % 100 < EMOJI.length ? b % 100 : 0; return p === 2 ? [q < 4 ? q : 0, q === 4, e] : [q % 5 < 4 ? q % 5 : 0, q >= 5, e]; }
  private izler = new Map<string, [number, boolean, number]>();
  private oyuncu(u: string, d: { ad: string; p: string } | null) {
    let o = this.l.get(u); if (!d) { if (o) { const a = o.to; this.birak(o); o.et?.remove(); this.l.delete(u); if (a && this.garaj.benim(a) && this.ilk()) this.arabaYaz(a); /* direksiyondayken bağlantısı gitti: arabanın son yerini kalanlardan biri yazar */ this.izler.delete(u); this.sayi(); } return; }
    const n = String(d.p || '').split(',').map(Number); if (n.length !== (n[6] === 2 || n[6] === 3 ? 10 : 7) || n.some(q => !Number.isFinite(q))) return; const arb = n[6] === 3 || n[6] === 2 && [1, 2, 3].includes(n[4]), k: Kare = { t: this.t, no: arb ? Math.floor(Math.max(0, n[5])) : 0, x: n[0], z: n[1], h: n[2], v: clamp(n[3], -6, EN_HIZLI + .1), st: clamp(n[4], -1, 1), ln: arb ? 0 : clamp(n[5], -1, 1), pe: n[6] >= 1 && n[6] < 2 ? 1 : 0, bis: n[6] >= 2 ? { x: n[7], z: n[8], h: n[9] } : null, ar: n[6] === 3, ko: n[6] === 2 && [1, 2, 3].includes(n[4]) ? n[4] : 0, w: 0, iv: 0, uf: .5 };
    if (!o) { this.l.set(u, o = { ad: String(d.ad).slice(0, 16), k: [], x: k.x, z: k.z, y: this.D.surface(k.x, k.z), h: k.h, yol: 0, bis: null, et: null, soz: '', sozT: -99, dur: 9, faz: 0, gec: k.bis ? 1 : 0, bi: k.bis || { x: k.x, z: k.z, h: k.h }, ag: k.ar || k.ko ? 1 : 0, to: null, ic: null, kol: k.ko, uid: u, px: k.x, pz: k.z, bek: 0, sira: 0, ou: 0, sg: -1, yan: 0, icer: false, sig: null, jk: 0, js: 0, emo: 0, emoT: -99, ox: 0, oz: 0, oh: 0, cv: k.v, cs: k.st, cl: k.ln }); this.sayi(); }
    { const y = this.iz(n), e = this.izler.get(u), q = o; this.izler.set(u, y); if (e) { if (y[0] && y[0] !== e[0]) { q.jk = y[0]; q.js = 0; } if (y[2] && y[2] !== e[2] && !this.sessiz.has(u)) { q.emo = y[2]; q.emoT = -1; } if (y[1] && !e[1] && !this.sessiz.has(u)) this.duyur(k.ar || k.ko ? 'korna' : 'zil', () => q); } }
    const s = o.k[o.k.length - 1], cay = (q?: Kare) => !!q && !!q.bis && !q.ar && Math.abs(q.st - .5) < .02; if (s && cay(k) && !cay(s) && !this.sessiz.has(u) && performance.now() - (this.cayT.get(u) ?? -1e9) > 20000) { this.cayT.set(u, performance.now()); this.cay(); }
    const eski = s && this.yeri(s); if (s) {
      // paketin çıkış anı: ağdaki oynama hızlı arabayı titretmesin diye alınan yol / hızdan bulunur, varış anına yavaşça uydurulur
      const d = Math.hypot(s.x - k.x, s.z - k.z), va = Math.abs(s.v + k.v) / 2, ayni = s.ar === k.ar && s.ko === k.ko && !s.bis === !k.bis; if (ayni && va > 2 && d > .1) { const t = s.t + d / va, f = this.t - t; if (Math.abs(f) < .2) k.t = t + f * .12; }
      const g = k.t - s.t; if (ayni && g > .02 && g < 1.5) { k.uf = clamp(g * 1.6, .5, 1.3); if ((k.ar || !k.bis) && Math.abs(k.v) > .5) { k.w = lerp(s.w, clamp(aci(k.h - s.h) / g, -2.5, 2.5), .6); k.iv = lerp(s.iv, clamp((k.v - s.v) / g, -11, 6), .6); } }
      const y = this.yeri(k), ox = eski![0] + o.ox - y[0], oz = eski![1] + o.oz - y[1]; if (ayni && Math.hypot(ox, oz) < Math.max(4, Math.abs(k.v) * .5)) { o.ox = ox; o.oz = oz; o.oh = aci(eski![2] + o.oh - y[2]); } else { o.ox = o.oz = o.oh = 0; o.cv = k.v; }
    } o.k = [k];
  }
  /** Paketin bu cihaza kadar geçirdiği süre, sn: benim gidiş dönüşümün yarısı ile göndereninki, onunki de benimki kadar sayılır */
  private yolda = .06;
  /** Paketteki kişinin ya da arabanın şu anki yeri: son hızı, ivmesi ve dönüşüyle ilerletilir. [x, z, yön, hız] */
  private yeri(k: Kare): [number, number, number, number] {
    const a = clamp(this.t - k.t + this.yolda, -.1, k.uf); let v = k.v + k.iv * a, m = (k.v + v) / 2 * a; if (v * k.v < 0) { v = 0; m = -k.v * k.v / (2 * k.iv); } const y = k.h + k.w * a / 2; return [k.x + Math.sin(y) * m, k.z + Math.cos(y) * m, k.h + k.w * a, v];
  }

  /* ---- yerinden oynatılan arabalar ---- */
  // Yerleri veritabanında durur: sonradan giren de herkesin gördüğü yerde görür, trafik herkeste aynı arabanın arkasında bekler
  private arb = new Map<number, Birakilan>(); private arbT = 0; private surdu: Arac | null = null; private yazT = 0; private yazX = 1e9; private yazZ = 1e9;
  private arabaGeldi(no: number, p: string | null, t: number) { if (p === null) { if (this.arb.delete(no)) this.garaj.eve(no, a => this.tutulan(a) || this.icimde && a === this.arac); return; } const n = p.split(',').map(Number); if (n.length === 3 && n.every(Number.isFinite)) { this.arb.set(no, { x: n[0], z: n[1], h: n[2], t }); this.arbT = 0; } }
  private arabaYaz(a: Arac) { if (a.oynadi && a.var) this.tas?.arabaYaz?.(a.no, [a.x.toFixed(2), a.z.toFixed(2), aci(a.h).toFixed(3)].join(',')); }
  /** Bağlı oyuncular içinde sırası ilk olan ben miyim: ortak işi tek kişi yapar */
  private ilk() { return !!this.tas && [...this.l.keys()].every(u => u > this.tas!.uid); }
  private arabalar(t: number, ben: Ben) {
    // sürdüğüm arabanın yeri birkaç saniyede bir ve inince yazılır
    const s = this.sofor ? this.arac : null; if (this.surdu && this.surdu !== s) { this.arabaYaz(this.surdu); this.yazX = 1e9; } this.surdu = s; if (s && t - this.yazT > 3 && Math.hypot(s.x - this.yazX, s.z - this.yazZ) > 3) { this.yazT = t; this.yazX = s.x; this.yazZ = s.z; this.arabaYaz(s); }
    if (t < this.arbT) return; this.arbT = t + .5; const kisi = [ben, ...this.l.values()], uzak = (x: number, z: number) => kisi.every(k => Math.hypot(k.x - x, k.z - z) > IRAK), simdi = this.saat * 1000;
    for (const [no, q] of this.arb) { if (!this.garaj.tasi(no, q.x, q.z, q.h, a => this.tutulan(a) || this.icimde && a === this.arac)) continue; const ev = this.garaj.evi(no); if (simdi - q.t > (no ? DONUS : TOROS_DONUS) + 2000 && ev && uzak(q.x, q.z) && uzak(ev.x, ev.z) && this.ilk()) this.tas?.arabaSil?.(no); }
  }
  /* ---- ortak trafik ---- */
  // trafiği bir oyuncu yönetir (trafik.ts durumYaz): kaydın sahibi odur. Birkaç saniye ses çıkmazsa (sekmesi arkada, çıkmış) bir başkası devralır; ikisi birden yönetemez, kurallar yalnız sahibine yazdırır
  trafik: { durumYaz(): string; durumOku(d: string | null): void; readonly an: number } | null = null; private yon = ''; private yonT = 0; private yonD = ''; private yonY = 0; private yonAn = 0;
  private trafikGeldi(u: string, d: string) { if (d === this.yonD || Math.abs(parseFloat(d) - this.saat) > 6) return; this.yonD = d; this.yon = u; this.yonT = this.t; if (u !== this.tas?.uid) this.trafik?.durumOku(d); }
  private trafikYonet(t: number) {
    const T = this.trafik; if (!T || !this.tas?.trafikYaz) return; if (this.basT < 0) this.basT = t; if (!this.l.size) { if (this.yon) { this.yon = ''; T.durumOku(null); } this.yonT = t; return; } if (T.an === this.yonAn) return;
    if (this.yon !== this.tas.uid) { const ben = this.tas.uid, sira = [...this.l.keys()].filter(u => u < ben).length; if (t - this.yonT < (this.yon && this.l.has(this.yon) ? 3 : 1) + sira * .7 + (t - this.basT < 8 ? 3 : 0) || t < this.yonY) return; this.yonY = t + 2.5; } else if (t < this.yonY) return; else this.yonY = t + .3;
    this.yonAn = T.an; this.tas.trafikYaz(T.durumYaz());
  }
  /** Oyuna girdiğim an: yeni giren, içeridekinin trafiği yönetmesini bekler */
  private basT = -1;
  /** Yeri ortak tutulan araba: dönme süresini Garaj saymaz */
  ortak(no: number) { return this.arb.has(no); }

  /* ---- sohbet ---- */
  private adim = ''; private yok = 0; private rekor: number | null = null; private rekorT = 0;
  // rekor: kalabalık birkaç saniye sürerse yazılır (sayfa yenileyen bir an iki kişi sayılmasın). Herkes aynı anda yazmasın diye kimlik sırasına göre beklenir
  private rekorBak() {
    if (this.rekor !== null) { $('krek').textContent = 'Rekor ' + Math.max(this.rekor, 1); $('krek').hidden = false; } const y = this.tas?.rekorYaz; if (!y || this.rekorT || this.rekor === null || this.l.size + 1 <= this.rekor) return;
    this.rekorT = window.setTimeout(async () => { try { for (let n = this.rekor! + 1; n <= this.l.size + 1; n++) await y(n); } catch { /* başkası önce yazdı ya da bağlantı koptu */ } this.rekorT = 0; }, 5000 + 3000 * [...this.l.keys()].filter(u => u < this.tas!.uid).length);
  }
  /** Sunucuya gidiş dönüş süresi (ms); bağlı değilken null */
  private saatFark = 0;
  /** bütün oyuncularda aynı olan saat, saniye: trafik buna göre yürür */
  get saat() { return (Date.now() + this.saatFark) / 1000; }
  ping: number | null = null;
  pingOlc() { if (this.yok || !this.tas?.yokla) return; const n = this.yok = performance.now(); this.tas.yokla().then(() => { if (this.yok === n) this.ping = Math.round(performance.now() - n); }, () => { if (this.yok === n) this.ping = null; }).finally(() => { if (this.yok === n) this.yok = 0; }); }
  // solda çevrimiçi oyuncular: başta ben, sonra ada göre; nokta gömleğinin rengidir. m: bağlı değilken gösterilen durum
  private sayi(m?: string) {
    $('sbas').querySelector('span').textContent = m || `${this.l.size + 1} kişi çevrimiçi`; $('ksay').textContent = m ? '–' : this.l.size + 1; const L = $('kliste'); L.replaceChildren(); if (m) { const e = document.createElement('li'); e.textContent = m; L.append(e); return; }
    const ek = (ad: string, renk: string) => { const e = document.createElement('li'), i = document.createElement('i'), s = document.createElement('span'); i.style.background = renk; s.textContent = ad; e.append(i, s); L.append(e); };
    ek(this.adim + ' (sen)', '#ffffff'); for (const [u, o] of [...this.l].sort((a, b) => a[1].ad.localeCompare(b[1].ad, 'tr'))) ek(adTemizle(o.ad) || 'Bisikletli', RENK[ozet(u) % RENK.length]); this.rekorBak();
  }
  panel(ac: boolean) { $('sohbet').classList.toggle('kapali', !ac); $('sbas').setAttribute('aria-expanded', String(ac)); if (ac) { this.okunmadi = 0; $('sbas').classList.remove('yeni'); $('sliste').scrollTop = 1e6; } }
  odak() { if (!this.acik) return false; this.panel(true); $('syaz').focus(); return true; }
  private satir(ad: string, m: string, sinif = '', id = '', uid = '') { const e = document.createElement('p'), L = $('sliste'), alt = L.scrollHeight - L.scrollTop - L.clientHeight < 40; if (sinif) e.className = sinif; if (id) e.dataset.id = id; if (uid) e.dataset.kim = uid; if (ad) { const b = document.createElement(uid === this.tas?.uid ? 'b' : 'button'); b.textContent = ad; b.dataset.uid = uid; if (uid !== this.tas?.uid) b.title = 'Sessize al / aç'; b.style.color = RENK[ozet(uid) % RENK.length]; e.append(b, ' '); } e.append(m); L.append(e); while (L.children.length > 80) L.firstChild.remove(); if (alt) L.scrollTop = 1e6; return e; }
  private ileti(i: { id: string; uid: string; ad: string; m: string }, yeni: boolean) {
    const m = adTemizle(String(i.m)).slice(0, 120), ad = adTemizle(String(i.ad)).slice(0, 16); if (!m || !ad) return; const s = this.sessiz.has(i.uid); this.satir(ad, m, s ? 'sessiz' : '', i.id, i.uid); if (!yeni || s) return;
    if (i.uid !== this.tas?.uid && $('sohbet').classList.contains('kapali')) { this.okunmadi++; $('sbas').classList.add('yeni'); }
    const o: any = i.uid === this.tas?.uid ? this.benim : this.l.get(i.uid); if (o) { o.soz = m; o.sozT = this.t; }
  }
  /** Yönetici panelini açar (main.ts) */
  yonetimAc: (parola: string) => void = () => 0;
  /** Yönetici bu oyuncuyu çıkardı */
  atildi: (kalan: number) => void = () => 0;
  /** Yönetici panelinin kullandığı işler */
  readonly yonetimAg = { foto: () => this.fotoSayi, kisiler: () => [...this.l].map(([uid, o]) => ({ uid, ad: adTemizle(o.ad) || 'Bisikletli' })), gir: (p: string) => this.tas?.yonetici?.(p) ?? Promise.reject(), at: (u: string, sure: number) => this.tas?.at?.(u, sure) ?? Promise.reject(), sohbetSil: () => this.tas?.sohbetSil?.() ?? Promise.reject(), torosGetir: () => this.tas?.torosGetir?.() ?? Promise.reject() };
  /** İndirilmeyi bekleyen fotoğraflar, yalnız yönetici girince dolar */
  fotoSayi = 0;
  /** Gerçek Abana fotoğrafı gönderir (foto.ts) */
  readonly fotoYolla: FotoYolla = (f, i) => this.tas?.fotoYolla?.(f, i) ?? Promise.reject(new Error('bağlantı yok'));
  /** Yönetici Toros'u park yerine getirtti (main.ts) */
  torosGeldi: () => void = () => 0; private getirT = -1;
  /** Oyunculardan birinin kapısında ya da içinde olduğu araba */
  tutulan(a: Arac) { for (const o of this.l.values()) if (o.to === a || o.ic === a) return true; return false; }
  /** Başkalarının sürdüğü arabalar */
  surulen() { const l: Arac[] = []; for (const o of this.l.values()) if (o.to && o.ag === 1) l.push(o.to); return l; }
  /** Toros'un içindeki herkes iner; gelmekte olan eski paketler arabayı geri götürmesin diye birkaç saniye dikkate alınmaz */
  torosBosalt() { this.arb.delete(0); if (!this.surdu?.no) this.surdu = null; this.getirT = this.t + 3; for (const o of this.l.values()) if ((o.to || o.ic || o.kol) && !(o.to || o.ic)?.no) { this.torosBirak(o); this.yolcuBirak(o); o.kol = o.ag = 0; } }
  // eğik çizgiyle başlayan yazı komuttur, kimseye gönderilmez
  private komut(m: string) {
    if (/^\/toros(\s|$)/i.test(m)) return void this.yonetimAg.torosGetir().then(() => this.satir('', 'Toros yerine getirildi.', 'bilgi'), () => this.satir('', 'Bu komut yöneticiye özel. Önce /admin ile gir.', 'bilgi'));
    const k = /^\/(?:admin|y[oö]netim|y[oö]netici)(?:\s+(.*))?$/i.exec(m); if (!k) return void this.satir('', 'Böyle bir komut yok.', 'bilgi'); if (!this.tas?.yonetici) return void this.satir('', 'Yönetici paneli yalnız çevrimiçiyken açılır.', 'bilgi'); this.yonetimAc(k[1] || ''); }
  private async yolla() { const e = $('syaz'), m = adTemizle(e.value).slice(0, 120); if (!m) { e.blur(); return; } if (m[0] === '/') { e.value = ''; e.blur(); return this.komut(m); } if (!this.tas) return void this.satir('', 'Henüz bağlanılmadı.', 'bilgi'); if (this.t - this.gonderT < 1.2) return void this.satir('', 'Biraz yavaş, saniyede bir ileti gönderebilirsin.', 'bilgi'); this.gonderT = this.t; e.value = ''; e.blur(); try { await this.tas.yaz(m); } catch { if (!e.value) e.value = m; this.satir('', 'Gönderilemedi. Bağlantını kontrol edip yeniden dene.', 'bilgi'); } }

  /* ---- görüntü ---- */
  // her araba tektir: süren kişinin arabası buradaki aynı sıralı arabadır. Aynı anda ben de sürüyorsam onunki için ayrı bir örnek çizilir
  private torosAl(o: Oyuncu, no: number) { if (o.to) return o.to; const a = this.garaj.al(no); if (a?.var && !a.kullanan && !a.uzakta) { a.kalk(); a.uzakta = o.ad; return o.to = a; } const b = no && this.garaj.kopya(no) || new Arac(this.D, torosKur(this.scene)); return o.to = b; }
  private torosBirak(o: Oyuncu) { const b = o.to; if (!b) return; o.to = null; b.kapi[0] = 0; if (this.garaj.benim(b)) { b.uzakta = ''; b.park(); b.toros.ciz(b.durus()); } else b.toros.kok.removeFromParent(); }
  // yolcunun arabası: aynı sıralı arabalardan bildirdiği yere en yakını
  private yolcuAl(o: Oyuncu, x: number, z: number, no: number) {
    const l = [this.garaj.al(no) || this.garaj.toros]; for (const q of this.l.values()) if (q.to && q.to !== l[0] && q.to.no === no) l.push(q.to); if (o.ic && l.includes(o.ic)) return o.ic; if (o.ic) this.yolcuBirak(o);
    const u = (a: Arac) => Math.hypot(a.x - x, a.z - z); return o.ic = l.reduce((a, b) => u(b) < u(a) ? b : a);
  }
  private yolcuBirak(o: Oyuncu) { if (!o.ic) return; o.ic.kapi[o.kol] = 0; o.ic = null; }
  private onda(s: Kare) { return s.no === this.arac.no; }
  /** arac'ın koltuğunda oturan (ya da binen, inen) öteki oyuncu */
  dolu(k: number): Oyuncu | null { for (const o of this.l.values()) { const s = o.k[o.k.length - 1]; if (k ? o.ic ? o.ic === this.arac && o.kol === k : s.ko === k && this.onda(s) : o.to ? o.to === this.arac : s.ar && this.onda(s)) return o; } return null; }
  /** İki kişi aynı anda aynı koltuğa bindiyse kimliği küçük olan kalır; ben çekileceksem ötekini döndürür */
  onceki(k: number) { for (const o of this.l.values()) { const s = o.k[o.k.length - 1]; if ((k ? s.ko === k : s.ar) && this.onda(s) && o.uid < this.tas!.uid && (!o.ic || o.ic === this.arac)) return o; } return null; }
  /** arac'a şu an binen ya da ondan inen yolcu: sürücü onu bekler */
  kapida() { for (const o of this.l.values()) { const s = o.k[o.k.length - 1]; if (o.ic ? o.ic === this.arac && o.ag < 1 : s.ko && this.onda(s)) return o; } return null; }
  private sandalye(s: Kare) { return s.bis && !s.ar && !s.ko && s.ln > 0 ? Math.round((s.ln % .5) * 10) - 1 : -1; }
  /** Sandalyede oturan öteki oyuncu; once: yalnız benden önce gelen (kimliği küçük) */
  oturan(k: number, once = false) { for (const o of this.l.values()) if (this.sandalye(o.k[o.k.length - 1]) === k && (!once || o.uid < this.tas!.uid)) return o; return null; }
  private birak(o: Oyuncu, arabada = false) { o.sig?.sok(); if (o.bis && (o.to || o.ic)) o.bis.man.add(o.bis.kisi.kok); if (!arabada) { this.torosBirak(o); this.yolcuBirak(o); } if (o.bis) { o.bis.goster(false); this.bos.push(o.bis); o.bis = null; } if (o.et) o.et.hidden = true; }
  private etiket(e: HTMLElement | null, ad: string, soz: string, x: number, y: number, z: number, cam: T.PerspectiveCamera, emo = 0, s = 0): HTMLElement {
    if (!e) { e = document.createElement('div'); e.className = 'kisi'; e.append(document.createElement('i'), document.createElement('q'), document.createElement('b')); $('etiketler').append(e); }
    const v = this.v.set(x, y, z).project(cam), [i, q, b] = e.children as any; let gor = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.2; const c = cam.position;
    for (let i = 1; gor && i < 14; i++) { const k = i / 14, X = lerp(c.x, x, k), Z = lerp(c.z, z, k), a = this.D.bIdx.at(X, Z); if (a && lerp(c.y, y, k) < (a.top ?? 0)) gor = false; } // bina arkasında
    e.hidden = !gor || (!ad && !soz && !emo); if (e.hidden) return e; i.hidden = !emo; if (emo) { if (i.dataset.e !== EMOJI[emo]) i.textContent = i.dataset.e = EMOJI[emo]; const g = clamp(s / .22, 0, 1), u = s / EMOJI_SURE; i.style.setProperty('--u', u.toFixed(3)); i.style.opacity = String(clamp((1 - u) * 5, 0, 1)); i.style.transform = `translateY(${(-14 * u + Math.sin(s * 5) * 3).toFixed(1)}px) rotate(${(Math.sin(s * 6) * 7).toFixed(1)}deg) scale(${(g * (1 + .35 * Math.sin(g * Math.PI))).toFixed(3)})`; } if (b.textContent !== ad) b.textContent = ad; b.hidden = !ad; if (q.textContent !== soz) q.textContent = soz; q.hidden = !soz; e.style.transform = `translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`; return e;
  }
  /** Yol üstündeki öteki oyuncular: arabalar onların önünde durur */
  /** gece farı yanan öteki oyuncular */
  farlar(): Farli[] { const l: Farli[] = []; for (const o of this.l.values()) if ((o as any).e && !o.kol) { if (o.to) { if (o.to !== this.arac) l.push({ x: o.to.x, y: this.D.surface(o.to.x, o.to.z), z: o.to.z, h: o.to.h, araba: true, fren: 0, tur: o.to.no ? o.to.o as any : undefined }); } else if (!o.gec && !o.ic) l.push({ x: o.x, y: o.y, z: o.z, h: o.h, araba: false, fren: 0 }); } return l; }
  engeller(): Engel[] { const l: Engel[] = []; for (const o of this.l.values()) { if (!(o as any).e || o.kol) continue; const v = (o as any).e[0]; if (o.to) { if (!this.garaj.benim(o.to)) l.push({ x: o.to.x, z: o.to.z, h: o.to.h, yari: 2.24, en: .84, vx: Math.sin(o.to.h) * v, vz: Math.cos(o.to.h) * v }); continue; } l.push({ x: o.x, z: o.z, h: o.h, yari: o.gec ? .3 : .9, en: .35, vx: Math.sin(o.h) * v, vz: Math.cos(o.h) * v }); if (o.gec) l.push({ x: o.bi.x, z: o.bi.z, h: o.bi.h, yari: .9, en: .35, vx: 0, vz: 0 }); } return l; }
  // harita için
  get noktalar() { return [...this.l.values()]; }
  // t: oyunun sabit adımlardan gelen saati; ağdan gelen konumlar arasında ara değer bulunur.
  // Kameradan önce çağrılır: yolcunun kamerası arabanın bu karedeki yerini izler. Önce sürücüler, sonra onların arabasındaki yolcular
  ilerle(t: number, dt: number, ben: Ben) {
    this.t = t; if (!this.tas) return; this.arabalar(t, ben); this.trafikYonet(t); this.yolda = lerp(this.yolda, this.ping === null ? .06 : clamp(this.ping / 1000, .01, .25), 1 - Math.exp(-dt * .7)); this.enYakin = 1e9; const surer = (o: Oyuncu) => o.to || o.k[o.k.length - 1].ar ? 0 : 1;
    for (const o of [...this.l.values()].sort((a, b) => surer(a) - surer(b))) {
      const k = o.k[o.k.length - 1], y = this.yeri(k), er = Math.exp(-dt / .13), ek = 1 - Math.exp(-dt / .07); o.ox *= er; o.oz *= er; o.oh *= er; o.cv = lerp(o.cv, y[3], ek); o.cs = lerp(o.cs, k.st, ek); o.cl = lerp(o.cl, k.ln, ek);
      const x = y[0] + o.ox, z = y[1] + o.oz, H = y[2] + o.oh, v = o.cv, st = o.cs, ln = o.cl, s = t < this.getirT && (k.ar || k.ko) ? { ...k, ar: false, ko: 0 } : k;
      const m = Math.hypot(x - o.px, z - o.pz), yy = s.bis, a0 = o.ag; o.px = x; o.pz = z; o.dur = m < .002 && Math.abs(v) < .15 ? o.dur + dt : 0;
      // ikimiz birden direksiyona geçtiysek birimiz çekilene dek ikinci araba çizilmez
      o.bek = s.ar && !o.to && this.sofor && this.onda(s) ? o.bek + dt : 0; const surer = s.ar && (!o.bek || o.bek > 1.5), icerde = surer || s.ko > 0;
      if (icerde && (o.to || o.ic) && (o.to || o.ic)!.no !== s.no) { this.torosBirak(o); this.yolcuBirak(o); } // başka arabaya geçti
      if (surer && o.kol || s.ko && s.ko !== o.kol) { if (o.kol) this.yolcuBirak(o); else if (o.to) this.torosBirak(o); o.kol = s.ko; } // koltuk değiştirdi
      if (yy) { o.bi = yy; if (m < 5 && !icerde) o.faz += m / turBoyu(v); } else { o.bi = { x, z, h: H }; o.yol += m > 5 ? 0 : m * (v < 0 ? -1 : 1); }
      o.gec = icerde ? 1 : clamp(o.gec + (yy ? dt / 1.35 : -dt / 1.15), 0, 1); o.ag = clamp(o.ag + (icerde ? dt / BINME : -dt / INME), 0, 1); if (m > 30 || (!yy && o.ag)) o.ag = icerde ? 1 : 0;
      o.x = x; o.z = z; o.h = H;
      if (o.jk) { const s0 = o.js; o.js += dt; if (o.jk === 2 && alkisAni(s0, o.js) && !this.sessiz.has(o.uid)) this.duyur('alkis', () => o); if (o.js >= JEST[o.jk].sure || icerde) o.jk = 0; }
      const otr = this.sandalye(s), icer = otr >= 0 && s.ln >= .45; if (otr >= 0) o.sira = otr; o.ou = clamp(o.ou + (otr >= 0 ? dt : -dt) / OTURMA, 0, 1); if (icer && !o.icer) o.sg = o.yan = 0; o.icer = icer;
      if (o.sg >= 0) { o.sg += dt; if (o.sg < ATMA) { o.yan = o.sg; if (!icer && elDizde(o.sg)) o.sg = ATMA; } if (o.sg >= SON || !o.ou) o.sg = -1; }
      if (!o.ag) { this.torosBirak(o); this.yolcuBirak(o); o.kol = 0; }
      else if (o.kol) {
        const c = this.yolcuAl(o, x, z, icerde ? s.no : o.ic?.no ?? 0);
        // sürücüsüz kalan arabanın yerini, sonradan gelenler içinde oturan yolcudan öğrenir
        if (this.garaj.benim(c) && s.ko && !c.kullanan && !c.uzakta && !(this.icimde && c === this.arac) && o.dur > 1 && Math.hypot(x - c.x, z - c.z) > 3) { c.oynadi = true; c.koy(x, z, H); c.park(); }
        c.kapi[o.kol] = kapiAcik(o.ag); if (o.ag > .5) { const g = gozYeri(c.o, o.kol), q = c.nokta(g[0] * 1.6, g[2]); o.x = q.x; o.z = q.z; o.h = c.h; }
      } else {
        const c = this.torosAl(o, s.no); if (surer && o.ag === 1) c.uzaktan(dt, x, z, H, v, st); else if (surer && a0 === 0) c.uzaktan(dt, s.x, s.z, s.h, 0, 0); /* binmeye başladı: ara değer yürüdüğü yerden geldiği için arabanın bildirilen yeri alınır */
        else { if (!s.ar && a0 === 1) { const S = Math.sin(s.h), C = Math.cos(s.h), q = kapiYeri(c.o, 0); c.koy(s.x - q.x * C - q.z * S, s.z + q.x * S - q.z * C, s.h); } /* inen, kapının yanındadır: arabanın son yeri oradan bulunur */ c.dinlen(dt); } c.kapi[0] = kapiAcik(o.ag);
      }
      o.y = this.D.surface(o.x, o.z); (o as any).u = Math.hypot(o.x - ben.x, o.z - ben.z); (o as any).e = [v, st, ln, s.pe]; this.enYakin = Math.min(this.enYakin, (o as any).u);
    }
  }
  /** kendi ifadem */
  emoji(n: number) { this.benim.emo = n; this.benim.emoT = -1; }
  /** başlayan ifadenin geçen süresi; bitince sıfırlar */
  private emoS(o: { emo: number; emoT: number }, t: number) { if (!o.emo) return 0; if (o.emoT < 0) o.emoT = t; const s = t - o.emoT; if (s >= EMOJI_SURE) o.emo = 0; return s; }
  ciz(t: number, ben: Ben, cam: T.PerspectiveCamera, etiketli: boolean, kendim: boolean) {
    { const b = this.benim, s = t - b.sozT < SURE ? b.soz : ''; if (ben.arac || ben.koltuk) b.emo = 0; const es = this.emoS(b, t); if (etiketli && kendim && (s || b.emo)) b.et = this.etiket(b.et, '', s, ben.x, ben.y + 2.0, ben.z, cam, b.emo, es); else if (b.et) b.et.hidden = true; }
    if (!this.tas) return; const kisi = [...this.l.values()].filter((o: any) => o.e);
    kisi.sort((a: any, b: any) => a.u - b.u).forEach((o: any, i) => {
      if (i >= EN_COK || o.u > 320) { this.birak(o, true); if (o.to) { o.to.toros.ciz(o.to.durus()); o.to.toros.bak(cam.position.x, cam.position.z); } return; } const [v, st, ln, pe] = o.e;
      if (!o.bis) { o.bis = this.bos.pop() || buildBike(this.scene); o.bis.goster(true); let u = 0; for (const [q, w] of this.l) if (w === o) u = ozet(q); o.bis.shirt.color.set(RENK[u % RENK.length]); }
      const B = o.bi, { y: by, pitch: eg } = bisZemin(this.D, B.x, B.z, B.h), yu = o.gec >= 1, dik = o.gec > 0 || o.dur > .4;
      o.bis.root.position.set(B.x, by, B.z); o.bis.root.rotation.set(-eg, B.h, 0); o.bis.lean.rotation.z = -(o.gec ? 0 : ln) + (dik ? -.07 : 0); o.bis.ayrinti(o.u < 18);
      if (o.u < 160 || yu) o.bis.pose(o.yol / .35 * .42, o.gec ? 0 : st, o.yol / .35, pe && v > .3 ? 1 : 0, t, dik, yu ? -1 : o.gec, o.y - by); if (o.ic) { const q = o.ic.kapida(o.kol); aractaCiz(o.bis.kisi, o.ic.toros, o.ag, t, YOLCU, o.ag < 1 ? { x: q.x, y: this.D.surface(q.x, q.z), z: q.z } : null, o.kol); } else if (o.to) { const d = o.to.durus(), q = o.to.kapida(0); o.to.toros.ciz(d); o.to.toros.bak(cam.position.x, cam.position.z); aractaCiz(o.bis.kisi, o.to.toros, o.ag, t, sofor(d, 9, .3), o.ag < 1 ? { x: q.x, y: this.D.surface(q.x, q.z), z: q.z } : null); } else if (yu && o.ou && oturaklar[o.sira]) { const q = oturaklar[o.sira]; o.bis.yuru(q.x, q.y, q.z, q.h, 0, 0, t); if (o.sg >= 0) o.sig ||= new Sigara(); oturCiz(o.bis.kisi, o.ou, t, o.sg, o.yan, o.sig); } else if (yu) { o.sig?.gizle(); o.bis.yuru(o.x, o.y, o.z, o.h, v, o.faz, t); } if (o.jk && !o.ou && (yu || !o.gec)) o.bis.kisi.jest(o.jk, o.js);
      if (o.ic || o.to) o.emo = 0; const es = this.emoS(o, t), soz = t - o.sozT < SURE && o.u < YAKIN ? o.soz : ''; if (etiketli && (o.u < 90 || soz)) o.et = this.etiket(o.et, o.ad, soz, o.x, o.y + (o.kol > 1 ? 2.3 : 2), o.z, cam, o.emo, es); else if (o.et) o.et.hidden = true;
    });
    // yakında biri varsa araba saniyede 10, öbürleri 7 kez; uzaktayken seyrek. Duran hiç göndermez, yolcunun yeri arabasından bilinir
    // zil, korna, el hareketi, binip inme, kalkma, durma ve çarpma beklemeden gider
    const im = (ben.jest || 0) + (ben.zil ? 10 : 0) + (ben.emo || 0) * 100 + (ben.arac ? 1000 : ben.koltuk ? 2000 * ben.koltuk : ben.yaya ? 10000 : 0) + (Math.abs(ben.v) > .3 ? 20000 : 0), g = t - this.sonT, hemen = im !== this.sonIm || g > .05 && Math.abs(ben.v - this.sonV) > 3, ara = ben.koltuk ? .4 : this.enYakin < 150 ? ben.arac ? .1 : .15 : this.enYakin < 400 ? .3 : 1; if (hemen || g >= ara - .004) { this.sonIm = im; this.sonV = ben.v; const p = this.paket(ben); if (p !== this.sonP) { this.sonP = p; this.sonT = t; this.tas.konum(p); } }
  }
}

// Çevrimiçi oyun: öteki bisikletliler, ad ve konuşma etiketleri, sohbet paneli
import * as T from 'three';
import { buildBike } from './bisiklet';
import { clamp, lerp } from './geo';
import { AYAR } from './firebase-ayar';
import { firebaseAc, sekmeAc, type Tasima } from './tasima';
import type { Dunya } from './tipler';
interface Kare { t: number; x: number; z: number; h: number; v: number; st: number; ln: number; pe: number; }
interface Oyuncu { ad: string; k: Kare[]; x: number; z: number; y: number; h: number; yol: number; bis: any; et: HTMLElement | null; soz: string; sozT: number; dur: number; }
interface Ben { x: number; y: number; z: number; h: number; v: number; steer: number; lean: number; pedaling: boolean; }
const $ = (i: string): any => document.getElementById(i), RENK = ['#1f6fa8', '#e0952b', '#2f7f6a', '#8d3f8c', '#d8432f', '#3a3f45', '#6b8e23', '#c2557a'], YAKIN = 45, EN_COK = 14, GECIKME = .32, SURE = 5;
const ozet = (s: string) => { let h = 7; for (const c of s) h = Math.imul(h, 31) + c.charCodeAt(0) >>> 0; return h; };
export const adTemizle = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();

export class Cevrimici {
  private l = new Map<string, Oyuncu>(); private bos: any[] = []; private tas: Tasima | null = null; private t = 0; private sonP = ''; private sonT = 0; private benim = { soz: '', sozT: -99, et: null as HTMLElement | null }; private sessiz = new Set<string>(); private v = new T.Vector3(); private okunmadi = 0; private gonderT = -9;
  readonly acik: boolean; readonly yerel: boolean; private emulator: boolean;
  constructor(private scene: T.Scene, private D: Dunya) {
    const ev = /^(localhost|127\.|\[::1\])/.test(location.hostname); this.emulator = ev && new URLSearchParams(location.search).has('emulator'); this.yerel = !AYAR && !this.emulator; this.acik = !this.yerel || (ev && 'BroadcastChannel' in window);
    $('sohbet').hidden = $('adkutu').hidden = !this.acik; if (!this.acik) return;
    $('sform').onsubmit = (e: Event) => { e.preventDefault(); this.yolla(); }; $('syaz').onkeydown = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); $('syaz').blur(); } }; $('sbas').onclick = () => this.panel($('sohbet').classList.contains('kapali'));
    $('sliste').onclick = (e: any) => { const u = e.target.dataset?.uid; if (!u || u === this.tas?.uid) return; const s = !this.sessiz.has(u); s ? this.sessiz.add(u) : this.sessiz.delete(u); for (const q of $('sliste').children) if (q.dataset.kim === u) q.classList.toggle('sessiz', s); this.satir('', e.target.textContent + (s ? ' sessize alındı.' : ' yeniden duyuluyor.'), 'bilgi'); };
    if (matchMedia('(pointer:coarse),(max-width:760px)').matches) this.panel(false); this.sayi('Bağlanıyor');
  }
  async baglan(ad: string, ben: Ben) {
    if (!this.acik || this.tas) return; const p = this.paket(ben), d = {
      oyuncu: (u: string, o: any) => this.oyuncu(u, o), ileti: (i: any, yeni: boolean) => this.ileti(i, yeni), iletiSil: (id: string) => { for (const q of $('sliste').children) if (q.dataset.id === id) { q.remove(); break; } },
      durum: (s: string) => { if (s === 'bagli') this.sayi(); else { this.sayi('Bağlantı koptu, yeniden deneniyor'); for (const u of [...this.l.keys()]) this.oyuncu(u, null); } },
    };
    try { this.tas = this.yerel ? sekmeAc(ad, p, d) : await firebaseAc(AYAR || { apiKey: 'yerel', projectId: 'demo-abana', appId: 'yerel', databaseURL: 'http://127.0.0.1:9000/?ns=demo-abana-default-rtdb' }, this.emulator, ad, p, d); this.sonP = p; } catch (e) { console.warn('Çevrimiçi olunamadı', e); this.sayi('Çevrimiçi olunamadı'); }
    if (this.yerel) this.satir('', 'Deneme kipi: yalnızca bu bilgisayardaki sekmeler birbirini görür.', 'bilgi');
  }

  /* ---- ağ ---- */
  private paket(b: Ben) { return [b.x.toFixed(2), b.z.toFixed(2), (Math.atan2(Math.sin(b.h), Math.cos(b.h))).toFixed(2), b.v.toFixed(1), b.steer.toFixed(2), b.lean.toFixed(2), b.pedaling ? 1 : 0].join(','); }
  private oyuncu(u: string, d: { ad: string; p: string } | null) {
    let o = this.l.get(u); if (!d) { if (o) { this.birak(o); o.et?.remove(); this.l.delete(u); this.sayi(); } return; }
    const n = String(d.p || '').split(',').map(Number); if (n.length !== 7 || n.some(q => !Number.isFinite(q))) return; const k: Kare = { t: this.t, x: n[0], z: n[1], h: n[2], v: clamp(n[3], -3, 25), st: clamp(n[4], -1, 1), ln: clamp(n[5], -1, 1), pe: n[6] ? 1 : 0 };
    if (!o) { this.l.set(u, o = { ad: String(d.ad).slice(0, 16), k: [], x: k.x, z: k.z, y: this.D.surface(k.x, k.z), h: k.h, yol: 0, bis: null, et: null, soz: '', sozT: -99, dur: 9 }); this.sayi(); }
    const s = o.k[o.k.length - 1]; if (s && Math.hypot(s.x - k.x, s.z - k.z) > 30) o.k = []; // ışınlanma
    else if (s && k.t - s.t > .6 && Math.abs(s.v) < .3) o.k.push({ ...s, t: k.t - .2 }); o.k.push(k); if (o.k.length > 12) o.k.shift();
  }

  /* ---- sohbet ---- */
  private sayi(m?: string) { $('sbas').querySelector('span').textContent = m || `${this.l.size + 1} kişi çevrimiçi`; }
  panel(ac: boolean) { $('sohbet').classList.toggle('kapali', !ac); $('sbas').setAttribute('aria-expanded', String(ac)); if (ac) { this.okunmadi = 0; $('sbas').classList.remove('yeni'); $('sliste').scrollTop = 1e6; } }
  odak() { if (!this.acik) return false; this.panel(true); $('syaz').focus(); return true; }
  private satir(ad: string, m: string, sinif = '', id = '', uid = '') { const e = document.createElement('p'), L = $('sliste'), alt = L.scrollHeight - L.scrollTop - L.clientHeight < 40; if (sinif) e.className = sinif; if (id) e.dataset.id = id; if (uid) e.dataset.kim = uid; if (ad) { const b = document.createElement(uid === this.tas?.uid ? 'b' : 'button'); b.textContent = ad; b.dataset.uid = uid; if (uid !== this.tas?.uid) b.title = 'Sessize al / aç'; b.style.color = RENK[ozet(uid) % RENK.length]; e.append(b, ' '); } e.append(m); L.append(e); while (L.children.length > 80) L.firstChild.remove(); if (alt) L.scrollTop = 1e6; return e; }
  private ileti(i: { id: string; uid: string; ad: string; m: string }, yeni: boolean) {
    const m = adTemizle(String(i.m)).slice(0, 120), ad = adTemizle(String(i.ad)).slice(0, 16); if (!m || !ad) return; const s = this.sessiz.has(i.uid); this.satir(ad, m, s ? 'sessiz' : '', i.id, i.uid); if (!yeni || s) return;
    if ($('sohbet').classList.contains('kapali')) { this.okunmadi++; $('sbas').classList.add('yeni'); }
    const o: any = i.uid === this.tas?.uid ? this.benim : this.l.get(i.uid); if (o) { o.soz = m; o.sozT = this.t; }
  }
  private async yolla() { const e = $('syaz'), m = adTemizle(e.value).slice(0, 120); if (!m) { e.blur(); return; } if (!this.tas) return void this.satir('', 'Henüz bağlanılmadı.', 'bilgi'); if (this.t - this.gonderT < 1.2) return void this.satir('', 'Biraz yavaş, saniyede bir ileti gönderebilirsin.', 'bilgi'); this.gonderT = this.t; e.value = ''; e.blur(); try { await this.tas.yaz(m); } catch { if (!e.value) e.value = m; this.satir('', 'Gönderilemedi. Bağlantını kontrol edip yeniden dene.', 'bilgi'); } }

  /* ---- görüntü ---- */
  private birak(o: Oyuncu) { if (o.bis) { o.bis.root.visible = false; this.bos.push(o.bis); o.bis = null; } if (o.et) o.et.hidden = true; }
  private etiket(e: HTMLElement | null, ad: string, soz: string, x: number, y: number, z: number, cam: T.PerspectiveCamera): HTMLElement {
    if (!e) { e = document.createElement('div'); e.className = 'kisi'; e.append(document.createElement('q'), document.createElement('b')); $('etiketler').append(e); }
    const v = this.v.set(x, y, z).project(cam), [q, b] = e.children as any; let gor = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.2; const c = cam.position;
    for (let i = 1; gor && i < 14; i++) { const k = i / 14, X = lerp(c.x, x, k), Z = lerp(c.z, z, k), a = this.D.bIdx.at(X, Z); if (a && lerp(c.y, y, k) < (a.top ?? 0)) gor = false; } // bina arkasında
    e.hidden = !gor || (!ad && !soz); if (e.hidden) return e; if (b.textContent !== ad) b.textContent = ad; b.hidden = !ad; if (q.textContent !== soz) q.textContent = soz; q.hidden = !soz; e.style.transform = `translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`; return e;
  }
  // harita için
  get noktalar() { return [...this.l.values()]; }
  // t: oyunun sabit adımlardan gelen saati; ağdan gelen konumlar arasında ara değer bulunur
  ciz(t: number, dt: number, ben: Ben, cam: T.PerspectiveCamera, etiketli: boolean, kendim: boolean) {
    this.t = t; if (!this.tas) return; const kisi = [...this.l.values()]; let enYakin = 1e9;
    for (const o of kisi) {
      const K = o.k, h = t - GECIKME; while (K.length > 2 && K[1].t <= h) K.shift(); const a = K[0], b = K[1]; let x = a.x, z = a.z, H = a.h, v = a.v, st = a.st, ln = a.ln;
      if (b && h > a.t) { const k = clamp((h - a.t) / Math.max(.001, b.t - a.t), 0, 1); x = lerp(a.x, b.x, k); z = lerp(a.z, b.z, k); H = a.h + Math.atan2(Math.sin(b.h - a.h), Math.cos(b.h - a.h)) * k; v = lerp(a.v, b.v, k); st = lerp(a.st, b.st, k); ln = lerp(a.ln, b.ln, k); }
      const s = b || a, ileri = clamp(h - s.t, 0, .4); if (ileri > 0) { x = s.x + Math.sin(s.h) * s.v * ileri; z = s.z + Math.cos(s.h) * s.v * ileri; H = s.h; v = s.v; st = s.st; ln = s.ln; }
      const m = Math.hypot(x - o.x, z - o.z); o.yol += m > 5 ? 0 : m * (v < 0 ? -1 : 1); o.dur = m < .002 && Math.abs(v) < .15 ? o.dur + dt : 0; o.x = x; o.z = z; o.h = H; o.y = this.D.surface(x, z); (o as any).u = Math.hypot(x - ben.x, z - ben.z); (o as any).e = [v, st, ln, s.pe]; enYakin = Math.min(enYakin, (o as any).u);
    }
    kisi.sort((a: any, b: any) => a.u - b.u).forEach((o: any, i) => {
      if (i >= EN_COK || o.u > 320) return this.birak(o); const [v, st, ln, pe] = o.e;
      if (!o.bis) { o.bis = this.bos.pop() || buildBike(this.scene); o.bis.root.visible = true; let u = 0; for (const [q, w] of this.l) if (w === o) u = ozet(q); o.bis.shirt.color.set(RENK[u % RENK.length]); }
      const sin = Math.sin(o.h), cos = Math.cos(o.h), eg = Math.atan2(this.D.surface(o.x + sin * .54, o.z + cos * .54) - this.D.surface(o.x - sin * .54, o.z - cos * .54), 1.08), dik = o.dur > .4; o.bis.root.position.set(o.x, o.y, o.z); o.bis.root.rotation.set(-eg, o.h, 0); o.bis.lean.rotation.z = -ln + (dik ? -.07 : 0); if (o.u < 160) o.bis.pose(o.yol / .35 * .42, st, o.yol / .35, pe && v > .3 ? 1 : 0, t, dik);
      const soz = t - o.sozT < SURE && o.u < YAKIN ? o.soz : ''; if (etiketli && (o.u < 90 || soz)) o.et = this.etiket(o.et, o.ad, soz, o.x, o.y + 2.0, o.z, cam); else if (o.et) o.et.hidden = true;
    });
    const s = t - this.benim.sozT < SURE ? this.benim.soz : ''; if (etiketli && kendim && s) this.benim.et = this.etiket(this.benim.et, '', s, ben.x, ben.y + 2.0, ben.z, cam); else if (this.benim.et) this.benim.et.hidden = true;
    // yakında biri varsa saniyede 5, yoksa 1 kez; duran bisiklet hiç göndermez
    if (t - this.sonT >= (enYakin < 150 ? .2 : 1)) { const p = this.paket(ben); if (p !== this.sonP) { this.sonP = p; this.sonT = t; this.tas.konum(p); } }
  }
}

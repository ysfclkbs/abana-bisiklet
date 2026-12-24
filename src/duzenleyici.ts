// Düzenleme modu: binaları ve yolları oyunun içinde değiştirme, ekleme, çıkarma
import * as T from 'three';
import { clamp } from './geo';
import { Geo } from './dunya';
import { obb, hucre } from './binalar';
import { uygula, indeks, sabitEkle, agacTest, siklastir, sadelestir, kutu, duzenYaz, taslakSil, temizle, bosDuzen } from './duzen-veri';
import { dukkanlari, ozelKaydi, OZEL_YER, TENTE, type Dukkan, type Duvar } from './tabela';
import type { Bina, Cizgi, Duzen, Dunya, Yol } from './tipler';

const RENK = ['#f3efe4', '#ffffff', '#efe6d0', '#f2e3b8', '#e8c98a', '#e9cfae', '#eccdb8', '#d99a7c', '#c98473', '#b5563b', '#d9e2d2', '#9db89a', '#dfe5e3', '#9fb9c9', '#5f94ab', '#a9a7a2'];
const TUR: [string, string][] = [['ev', 'Ev / apartman'], ['ahsap', 'Ahşap ev'], ['abanaevi', 'Mavi konak'], ['ticari', 'İş yeri'], ['resmi', 'Resmî bina'], ['cami', 'Cami'], ['hamam', 'Hamam']];
const ZEMIN: [string, string, string][] = [['asphalt', 'Asfalt', 'unclassified'], ['parke', 'Parke taşı', 'residential'], ['pave', 'Yaya yolu', 'pedestrian'], ['dirt', 'Toprak yol', 'track']];
type Alet = 'sec' | 'bina' | 'yol';
type Secim = { t: 'b'; o: Bina } | { t: 'y'; o: Yol } | null;
interface Bag { D: Dunya; cam: T.PerspectiveCamera; cv: HTMLCanvasElement; scene: T.Scene; bina: any; yollar: any; esya: any; agac: any; sonra: () => void; bitti: (git: [number, number] | null) => void; }

const PANEL = `
<header><h2>Düzenleme</h2><button data-i="bitti" class="ana2">Bitti</button></header>
<div class="alet"><button data-a="sec">Seç</button><button data-a="bina">Bina ekle</button><button data-a="yol">Yol çiz</button></div>
<div class="alet"><button data-i="geri" title="Ctrl+Z">Geri al</button><button data-i="ileri" title="Ctrl+Y">Yinele</button></div>
<p class="ipucu"></p>
<div class="cizim" hidden><button data-i="yolbitir" class="ana2">Yolu bitir</button><button data-i="sonnokta">Son noktayı sil</button><button data-i="vazgec">Vazgeç</button></div>
<div class="fb" hidden>
  <h3>Bina</h3>
  <label>Kat<span class="ad"><button data-s="f" data-d="-1">−</button><input data-b="f" type="number" min="1" max="20"><button data-s="f" data-d="1">+</button></span></label>
  <label>Kat yüksekliği (m)<span class="ad"><button data-s="h" data-d="-0.2">−</button><input data-b="h" type="number" min="2.2" max="7" step="0.1"><button data-s="h" data-d="0.2">+</button></span></label>
  <label>Tür<select data-b="k">${TUR.map(([k, a]) => `<option value="${k}">${a}</option>`).join('')}</select></label>
  <label class="onay"><input data-b="d" type="checkbox"> Altında dükkân var</label>
  <label class="onay ozl"><input data-b="oz" type="checkbox"> Fotoğraftaki gerçek vitrin</label>
  <div class="dk" hidden><div class="et">Dükkân tabelaları ve tente yazıları</div><div class="dl"></div></div>
  <div class="et">Renk</div><div class="renk">${RENK.map(c => `<button data-r="${c}" style="background:${c}" aria-label="Renk ${c}"></button>`).join('')}<input data-b="c" type="color" aria-label="Başka renk"></div>
  <label>Bina adı (tabelada yazar)<input data-b="n" type="text" maxlength="60"></label>
  <label>Uzun kenar (m)<span class="ad"><button data-s="en" data-d="-1">−</button><input data-b="en" type="number" min="3" max="120"><button data-s="en" data-d="1">+</button></span></label>
  <label>Kısa kenar (m)<span class="ad"><button data-s="boy" data-d="-1">−</button><input data-b="boy" type="number" min="3" max="120"><button data-s="boy" data-d="1">+</button></span></label>
  <div class="alet"><button data-i="sol">⟲ Döndür</button><button data-i="sag">⟳ Döndür</button><button data-i="hizala">Yola hizala</button><button data-i="kopya">Kopyala</button></div>
</div>
<div class="fy" hidden>
  <h3>Yol</h3>
  <label>Sokak adı<input data-y="n" type="text" maxlength="60"></label>
  <label>Genişlik (m)<span class="ad"><button data-s="w" data-d="-0.5">−</button><input data-y="w" type="number" min="1" max="20" step="0.5"><button data-s="w" data-d="0.5">+</button></span></label>
  <label>Zemin<select data-y="t">${ZEMIN.map(([k, a]) => `<option value="${k}">${a}</option>`).join('')}</select></label>
  <div class="alet"><button data-i="bol">Noktadan böl</button><button data-i="noktasil">Noktayı sil</button></div>
</div>
<div class="alet ortak" hidden><button data-i="eski">Eski haline al</button><button data-i="sil" class="kir">Sil</button></div>
<details><summary>Dosya ve sıfırlama</summary><div class="alet"><button data-i="indir">Dosya olarak indir</button><button data-i="yukle">Dosyadan yükle</button><button data-i="sifirla" class="kir">Hepsini sıfırla</button></div></details>
<label class="onay"><input data-g="agac" type="checkbox" checked> Ağaçları göster</label>
<p class="durum" role="status"></p><input type="file" accept="application/json,.json" hidden>`;

export class Duzenleyici {
  acik = false; hedef = { x: 0, y: 0, z: 0 };
  private yaw = 0; private el = .85; private R = 70; private alet: Alet = 'sec'; private sec: Secim = null; private nokta = -1; private ciz: Cizgi = []; private imlec: [number, number] | null = null;
  private gecmis: string[] = []; private gelecek: string[] = []; private par = new Map<number, { x: number; y: number }>(); private is: any = null; private kz: any = 0; private tus = new Set<string>(); private no = 0;
  private el_: HTMLElement; private ray = new T.Raycaster(); private g = new T.Group(); private hayalet: T.Mesh; private tut: T.InstancedMesh; private noktalar: { x: number; z: number; i: number; ara: boolean }[] = [];
  constructor(private b: Bag) {
    const e = this.el_ = document.createElement('section'); e.id = 'duzenle'; e.hidden = true; e.innerHTML = PANEL; document.body.append(e); this.g.visible = false; b.scene.add(this.g);
    this.hayalet = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: .26, depthTest: false, side: T.DoubleSide, fog: false })); this.hayalet.renderOrder = 20; this.hayalet.frustumCulled = false;
    this.tut = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), new T.MeshBasicMaterial({ depthTest: false, transparent: true, fog: false }), 400); this.tut.renderOrder = 21; this.tut.frustumCulled = false; this.tut.count = 0; this.tut.setColorAt(0, new T.Color()); this.g.add(this.hayalet, this.tut);
    e.addEventListener('click', ev => this.tikla(ev.target as HTMLElement)); e.addEventListener('change', ev => { const i = ev.target as HTMLInputElement; this.degisti(i); if (/checkbox|color|select/.test(i.type)) i.blur(); }); e.addEventListener('focusin', ev => { const i = ev.target as HTMLInputElement; if (/^(ad|tn)$/.test(i.dataset?.t || '')) setTimeout(() => i.select()); });
    this.q('input[type=file]').addEventListener('change', () => this.dosyadan());
  }
  private q(s: string): any { return this.el_.querySelector(s); }
  private get dz(): Duzen { return this.b.D.duzen; }

  /* ---- aç / kapat ---- */
  ac(x: number, z: number, h: number) { this.acik = true; this.hedef.x = x; this.hedef.z = z; this.yaw = h + Math.PI; this.el = .85; this.R = 70; this.g.visible = true; this.el_.hidden = false; this.aletSec('sec'); this.durum(''); this.no = Math.max(this.no, ...[...Object.keys(this.dz.b), ...Object.keys(this.dz.y)].map(k => k[0] === 'n' ? +k.slice(1) || 0 : 0)); }
  kapat(git = false) { this.sec = null; this.ciz = []; this.imlec = null; this.par.clear(); this.is = null; this.tus.clear(); this.acik = false; this.g.visible = false; this.el_.hidden = true; this.b.agac.grp.visible = true; this.hemenKaydet(); this.b.bitti(git ? [this.hedef.x, this.hedef.z] : null); }
  private durum(m: string) { this.q('.durum').textContent = m; }
  private aletSec(a: Alet) { this.alet = a; this.ciz = []; this.imlec = null; if (a !== 'sec') this.sec = null; for (const x of this.el_.querySelectorAll('[data-a]')) x.classList.toggle('secili', (x as HTMLElement).dataset.a === a); this.goster(); }

  /* ---- veri ---- */
  private an() { this.gecmis.push(JSON.stringify(this.dz)); if (this.gecmis.length > 200) this.gecmis.shift(); this.gelecek = []; }
  private yaz(t: 'b' | 'y', k: string, d: any) { const l: any = this.dz[t]; l[k] = { ...l[k], ...d }; }
  private uygula() {
    const { D, bina, yollar, esya, agac } = this.b, de = uygula(D, this.dz);
    if (de.b.length || de.y.length) {
      const hep = [...de.b, ...de.y].flatMap((q: any) => [q.eski, q.yeni]).filter(Boolean).map((p: Cizgi) => kutu(p, 25)), hs = new Set<string>(); for (const q of de.b as any[]) for (const p of [q.eski, q.yeni]) if (p) hs.add(hucre({ p }));
      for (const b of D.blds) { const k = kutu(b.p); if (hep.some(h => k[0] < h[2] && k[2] > h[0] && k[1] < h[3] && k[3] > h[1])) hs.add(hucre(b)); }
      indeks(D); if (de.sekil || de.y.length) yollar.yenile(); bina.yenile(hs); sabitEkle(D); esya.yenile(); if (D.degisen) agac.maske(D.degisen.kutu, agacTest(D)); this.b.sonra();
      if (this.sec) { const s = this.sec, l: any[] = s.t === 'b' ? D.blds : D.roads; if (!l.includes(s.o)) this.sec = null; }
    }
    this.goster(); this.durum('Kaydediliyor'); clearTimeout(this.kz); this.kz = setTimeout(() => this.hemenKaydet(), 500);
  }
  private async hemenKaydet() { clearTimeout(this.kz); const r = await duzenYaz(this.dz); this.durum(r === 'dosya' ? 'Oyunun dosyasına kaydedildi.' : r === 'tarayici' ? 'Bu tarayıcıda saklandı.' : 'Kaydedilemedi. Dosya olarak indir.'); }
  private yukle(d: Duzen) { this.b.D.duzen = d; this.uygula(); }
  private geri(a: string[], c: string[]) { const s = a.pop(); if (!s) return; c.push(JSON.stringify(this.dz)); this.nokta = -1; this.yukle(JSON.parse(s)); }
  private yeniAd() { return 'n' + ++this.no; }
  private secilen(k: string, t: 'b' | 'y') { const o: any = (t === 'b' ? this.b.D.blds : this.b.D.roads as any[]).find(q => q.key === k); this.sec = o ? { t, o } as Secim : null; this.nokta = -1; }

  /* ---- bina ---- */
  private bina(d: any) { if (this.sec?.t !== 'b') return; this.an(); this.yaz('b', this.sec.o.key!, d); this.uygula(); }
  private donustur(f: (u: number, v: number) => [number, number], p = (this.sec as any).o.p as Cizgi) { const o = obb(p), r: Cizgi = []; for (let i = 0; i < p.length; i += 2) { const dx = p[i] - o.cx, dz = p[i + 1] - o.cz, [u, v] = f(dx * o.ux + dz * o.uz, -dx * o.uz + dz * o.ux); r.push(+(o.cx + u * o.ux - v * o.uz).toFixed(2), +(o.cz + u * o.uz + v * o.ux).toFixed(2)); } return r; }
  private dondur(a: number) { const c = Math.cos(a), s = Math.sin(a); this.bina({ p: this.donustur((u, v) => [u * c - v * s, u * s + v * c]) }); }
  private yolAcisi(x: number, z: number) { const q = this.b.D.roadIdx.near(x, z, 60, a => a.r.w >= 3); return q ? Math.atan2(q.dz, q.dx) : 0; }
  private binaEkle(x: number, z: number) { const a = this.yolAcisi(x, z), c = Math.cos(a), s = Math.sin(a), p: Cizgi = []; for (const [u, v] of [[-7, -5], [7, -5], [7, 5], [-7, 5]]) p.push(+(x + u * c - v * s).toFixed(2), +(z + u * s + v * c).toFixed(2)); this.an(); const k = this.yeniAd(); this.dz.b[k] = { p, f: 4, k: 'ev', d: 0 }; this.aletSec('sec'); this.uygula(); this.secilen(k, 'b'); this.goster(); }

  /* ---- yol ---- */
  private kp(r: Yol): Cizgi { return this.dz.y[r.key!]?.kp || sadelestir(r.p); }
  private yolYaz(r: Yol, kp: Cizgi) { this.an(); this.yaz('y', r.key!, { kp: kp.map(v => +v.toFixed(2)) }); this.uygula(); }
  private yapis(x: number, z: number, haric?: Yol): [number, number] { const q = this.b.D.roadIdx.near(x, z, 3.5, a => a.r !== haric); return q ? [q.x, q.z] : [x, z]; }
  private yolBitir() { const c = this.ciz; if (c.length >= 4) { this.an(); const k = this.yeniAd(); this.dz.y[k] = { kp: c.map(v => +v.toFixed(2)), n: '', w: 5.5, c: 'residential', t: 'parke' }; this.aletSec('sec'); this.uygula(); this.secilen(k, 'y'); this.goster(); } else this.aletSec('sec'); }
  private bol() {
    const s = this.sec; if (s?.t !== 'y') return; const r = s.o, kp = this.kp(r), i = this.nokta; if (i <= 0 || i >= kp.length / 2 - 1) return this.durum('Önce yolun ortasındaki bir kırmızı noktaya dokun, sonra böl.');
    this.an(); const o = { n: r.n || '', w: r.w, c: r.c, t: r.k || 'asphalt' }, a = this.yeniAd(), b = this.yeniAd(); this.dz.y[a] = { ...o, kp: kp.slice(0, i * 2 + 2) }; this.dz.y[b] = { ...o, kp: kp.slice(i * 2) }; if (r.key![0] === 'n') delete this.dz.y[r.key!]; else this.dz.y[r.key!] = { sil: 1 }; this.uygula(); this.secilen(b, 'y'); this.goster(); this.durum('Yol ikiye bölündü. Seçili parçayı ayrı düzenleyebilirsin.');
  }
  private sil() { const s = this.sec; if (!s) return; this.an(); const l: any = this.dz[s.t], k = s.o.key!; if (k[0] === 'n') delete l[k]; else l[k] = { sil: 1 }; this.sec = null; this.uygula(); }

  /* ---- panel ---- */
  private tikla(e: HTMLElement) {
    const b = e.closest('button') as HTMLButtonElement | null; if (!b) return; const d = b.dataset, s = this.sec; b.blur();
    if (d.a) return this.aletSec(d.a as Alet); if (d.r) return this.bina({ c: d.r });
    if (d.s) { const i = this.q(`[data-b="${d.s}"],[data-y="${d.s}"]`); i.value = String(+(clamp((+i.value || 0) + +d.d!, +i.min, +i.max)).toFixed(2)); return this.degisti(i); }
    const is: Record<string, () => void> = {
      bitti: () => this.kapat(), geri: () => this.geri(this.gecmis, this.gelecek), ileri: () => this.geri(this.gelecek, this.gecmis), yolbitir: () => this.yolBitir(), sonnokta: () => { this.ciz.splice(-2); this.goster(); }, vazgec: () => this.aletSec('sec'), sil: () => this.sil(),
      sol: () => this.dondur(-Math.PI / 36), sag: () => this.dondur(Math.PI / 36), bol: () => this.bol(),
      hizala: () => { if (s?.t !== 'b') return; const o = obb(s.o.p), a = this.yolAcisi(o.cx, o.cz) - Math.atan2(o.uz, o.ux); this.dondur(a - Math.round(a / (Math.PI / 2)) * Math.PI / 2); },
      kopya: () => { if (s?.t !== 'b') return; const o = obb(s.o.p), m = o.w * 2 + 1, k = this.yeniAd(), { f, d, c, h } = s.o; this.an(); this.dz.b[k] = JSON.parse(JSON.stringify({ p: s.o.p.map((v, i) => +(v + (i % 2 ? o.uz : o.ux) * m).toFixed(2)), f, k: s.o.k, d: d ? 1 : 0, c, h })); this.uygula(); this.secilen(k, 'b'); this.goster(); },
      noktasil: () => { if (s?.t !== 'y') return; const kp = [...this.kp(s.o)]; if (this.nokta < 0 || kp.length <= 4) return this.durum(kp.length <= 4 ? 'Yolda en az iki nokta kalmalı.' : 'Önce bir kırmızı noktaya dokun.'); kp.splice(this.nokta * 2, 2); this.nokta = -1; this.yolYaz(s.o, kp); },
      eski: () => { if (!s) return; this.an(); delete (this.dz[s.t] as any)[s.o.key!]; this.uygula(); },
      indir: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(this.dz)], { type: 'application/json' })); a.download = 'duzen.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }, yukle: () => this.q('input[type=file]').click(),
      sifirla: () => { if (!confirm('Yaptığın bütün düzenlemeler silinip harita ilk haline dönecek. Emin misin?')) return; this.an(); taslakSil(); this.sec = null; this.yukle(bosDuzen()); },
    }; is[d.i || '']?.();
  }
  private degisti(i: HTMLInputElement) {
    if (i.dataset.g === 'agac') { this.b.agac.grp.visible = i.checked; return; } const b = i.dataset.b, y = i.dataset.y, tb = i.dataset.t, s = this.sec, say = () => clamp(+i.value || 0, +i.min, +i.max);
    if (tb && s?.t === 'b') { const sk = (i.closest('[data-sk]') as HTMLElement).dataset.sk!, ds = { ...s.o.ds }, dg = i.value.trim(); ds[sk] = { ...ds[sk], [tb]: tb === 't' ? (i.checked ? 1 : 0) : dg || undefined, ...(tb === 'tn' && dg && !sk.endsWith('_2') ? { t: 1 } : {}) }; return this.bina({ ds: JSON.parse(JSON.stringify(ds)) }); }
    if (b && s?.t === 'b') { if (b === 'd') return this.bina({ d: i.checked ? 1 : 0 }); if (b === 'oz') return this.bina({ oz: i.checked ? undefined : 0 }); if (b === 'en' || b === 'boy') { const o = obb(s.o.p), m = say() / 2; return this.bina({ p: this.donustur((u, v) => b === 'en' ? [u * m / o.w, v] : [u, v * m / o.h]) }); } return this.bina({ [b]: b === 'f' ? Math.round(say()) : b === 'h' ? say() : i.value.trim() }); }
    if (y && s?.t === 'y') {
      this.an(); const r = s.o; if (y === 'n') { const eski = r.n, yeni = i.value.trim(); for (const q of eski ? this.b.D.roads.filter(q => q.n === eski) : [r]) this.yaz('y', q.key!, { n: yeni }); } else if (y === 'w') this.yaz('y', r.key!, { w: say() }); else this.yaz('y', r.key!, { t: i.value, c: ZEMIN.find(z => z[0] === i.value)![2] }); this.uygula();
    }
  }
  private async dosyadan() { const f = this.q('input[type=file]'), d = f.files[0]; f.value = ''; if (!d) return; try { const j = JSON.parse(await d.text()); if (j?.v !== 1) throw 0; this.an(); this.sec = null; this.yukle(temizle(j)); } catch { this.durum('Bu dosya bir düzenleme dosyası değil.'); } }

  // seçili binanın dükkân tabelaları: yazı, renk, tente
  private dukler(b: Bina): Dukkan[] { return this.b.bina.shops.filter(s => s.key === b.key).flatMap(dukkanlari); }
  private ozelleri(b: Bina): Duvar[] { return this.b.bina.shops.filter(s => s.key === b.key && s.oz && TENTE[s.oz.tur]); }
  private tabelalar(b: Bina) {
    const l = this.dukler(b), oz = this.ozelleri(b), k = b.key + '|' + [...oz.map(s => s.i + '_2'), ...l.map(d => d.sk)].join(), dl = this.q('.dl') as HTMLElement; this.q('.dk').hidden = !l.length && !oz.length;
    if (dl.dataset.k !== k) { dl.dataset.k = k; dl.innerHTML = oz.map(s => { const t = TENTE[s.oz!.tur]!; return `<div class="ds" data-sk="${s.i}_2"><label>${t.ad}: tente yazısı<input data-t="tn" type="text" maxlength="40"></label></div>`; }).join('') + l.map((d, i) => `<div class="ds" data-sk="${d.sk}"><input data-t="ad" type="text" maxlength="28" aria-label="${i + 1}. tabelanın yazısı"><input data-t="r" type="color" aria-label="${i + 1}. tabelanın rengi"><label class="onay"><input data-t="t" type="checkbox"> Tente</label><input data-t="tn" type="text" maxlength="40" placeholder="Tente yazısı" aria-label="${i + 1}. tentenin yazısı"></div>`).join(''); }
    const yz = (e: Element, a: string, v: string) => { const q = e.querySelector(`[data-t=${a}]`) as HTMLInputElement; if (q) q.value = v; }; oz.forEach((s, i) => { const t = TENTE[s.oz!.tur]!, d = ozelKaydi(s); yz(dl.children[i], 'tn', d.tn || t.tn); });
    l.forEach((d, i) => { const e = dl.children[oz.length + i]; yz(e, 'tn', d.tn); (e.querySelector('[data-t=ad]') as HTMLInputElement).value = d.ad; (e.querySelector('[data-t=r]') as HTMLInputElement).value = d.renk; (e.querySelector('[data-t=t]') as HTMLInputElement).checked = d.tente; });
  }
  // dokunulan dükkânın satırını öne getirir
  private tabelaSec(x: number, z: number) { const s = this.sec, dl = this.q('.dl') as HTMLElement; let en = 4, sk = ''; if (s?.t === 'b') for (const d of this.dukler(s.o)) { const u = Math.hypot(d.x - x, d.z - z); if (u < en) { en = u; sk = d.sk; } } if (s?.t === 'b') for (const q of this.ozelleri(s.o)) { const u = (x - q.ax) * q.dx + (z - q.az) * q.dz, v = Math.abs((x - q.ax) * q.nx + (z - q.az) * q.nz); if (v < 1.5 && u > q.oz!.u0 && u < q.oz!.u1) sk = q.i + '_2'; } for (const e of dl.children as any) { const v = e.dataset.sk === sk; e.classList.toggle('sec', v); if (v) e.scrollIntoView({ block: 'center' }); } }
  // paneli ve sarı seçim gölgesini günceller
  private goster() {
    const s = this.sec, c = this.alet === 'yol'; this.q('.fb').hidden = s?.t !== 'b'; this.q('.fy').hidden = s?.t !== 'y'; this.q('.ortak').hidden = !s; this.q('.cizim').hidden = !c; this.q('[data-i=geri]').disabled = !this.gecmis.length; this.q('[data-i=ileri]').disabled = !this.gelecek.length;
    this.q('.ipucu').textContent = c ? 'Yolun geçeceği yerlere sırayla dokun. Var olan bir yola yaklaşınca kendisi yapışır.' : this.alet === 'bina' ? 'Binanın duracağı yere dokun.' : s?.t === 'b' ? 'Binayı tutup sürükleyerek taşı. Bir dükkâna dokununca tabelası panelde açılır.' : s?.t === 'y' ? (s.o.y ? 'Köprünün şekli değişmez; adını ve genişliğini değiştirebilirsin.' : 'Kırmızı noktayı sürükle: yol kayar. Beyaz noktayı sürükle: yeni köşe açılır.') : 'Bir binaya ya da yola dokun. Sürükle: gez. Sağ tuş: döndür. Tekerlek: yaklaş.';
    if (s?.t === 'b') { const b = s.o, o = obb(b.p), v: any = { f: b.f, h: +(((b.top ?? 0) - this.taban(b)) / b.f).toFixed(2), k: b.k, c: /^#/.test(b.c || '') ? b.c : '#f3efe4', n: b.n || '', en: +(o.w * 2).toFixed(1), boy: +(o.h * 2).toFixed(1) }; for (const k in v) this.q(`[data-b="${k}"]`).value = v[k]; this.q('[data-b=d]').checked = !!b.d; this.q('.ozl').hidden = !OZEL_YER[b.key!]; this.q('[data-b=oz]').checked = b.oz !== 0; this.tabelalar(b); }
    if (s?.t === 'y') { this.q('[data-y=n]').value = s.o.n || ''; this.q('[data-y=w]').value = s.o.w; this.q('[data-y=t]').value = s.o.k || 'asphalt'; }
    if (s) { const e: any = this.dz[s.t][s.o.key!]; this.q('[data-i=eski]').hidden = !e || s.o.key![0] === 'n'; }
    this.golge(s?.t === 'b' ? s.o.p : null, c ? [...this.ciz, ...(this.imlec && this.ciz.length ? this.imlec : [])] : s?.t === 'y' && !s.o.y ? this.kp(s.o) : null, s?.t === 'y' ? s.o : null);
  }
  private taban(b: Bina) { return b.taban ?? b.b + .18; }
  private golge(bp: Cizgi | null, kp: Cizgi | null, r: Yol | null) {
    const { G } = this.b.D, g = new Geo(); this.noktalar = []; this.hayalet.position.set(0, 0, 0);
    if (bp && this.sec?.t === 'b') { const b = this.sec.o, y0 = b.lo - .3, y1 = (b.top ?? b.lo + 6) + .25; for (let i = 0; i < bp.length; i += 2) { const j = (i + 2) % bp.length; g.q(g.v(bp[i], y0, bp[i + 1], 0, 1, 0, 0, 0), g.v(bp[j], y0, bp[j + 1], 0, 1, 0, 0, 0), g.v(bp[j], y1, bp[j + 1], 0, 1, 0, 0, 0), g.v(bp[i], y1, bp[i + 1], 0, 1, 0, 0, 0)); } }
    const cz = kp && kp.length >= 4 ? siklastir(kp, 3) : r?.y ? r.p : null, w = (r?.w || 5.5) / 2;
    if (cz) { let pv: number[] | null = null; for (let i = 0; i < cz.length; i += 2) { const a = Math.max(0, i - 2), b = Math.min(cz.length - 2, i + 2), dx = cz[b] - cz[a], dz = cz[b + 1] - cz[a + 1], L = Math.hypot(dx, dz) || 1, now = [-1, 1].map(o => { const x = cz[i] - dz / L * w * o, z = cz[i + 1] + dx / L * w * o; return g.v(x, (r?.y?.[i / 2] ?? G.at(x, z)) + .25, z, 0, 1, 0, 0, 0); }); if (pv) g.q(pv[0], now[0], now[1], pv[1]); pv = now; } }
    this.hayalet.geometry.dispose(); this.hayalet.geometry = g.build(); this.hayalet.visible = g.i.length > 0;
    if (kp) for (let i = 0; i < kp.length; i += 2) { this.noktalar.push({ x: kp[i], z: kp[i + 1], i: i / 2, ara: false }); if (r && i + 3 < kp.length && Math.hypot(kp[i + 2] - kp[i], kp[i + 3] - kp[i + 1]) > 8) this.noktalar.push({ x: (kp[i] + kp[i + 2]) / 2, z: (kp[i + 1] + kp[i + 3]) / 2, i: i / 2, ara: true }); }
    this.noktalar.length = Math.min(this.noktalar.length, 400);
  }

  /* ---- görüş ---- */
  kamera(dt: number, cam: T.PerspectiveCamera) {
    const h = this.hedef, { D } = this.b, v = this.R * .9 * dt, s = Math.sin(this.yaw), c = Math.cos(this.yaw), t = (a: string, b: string) => (this.tus.has(a) || this.tus.has(b) ? 1 : 0), i = t('KeyW', 'ArrowUp') - t('KeyS', 'ArrowDown'), y = t('KeyD', 'ArrowRight') - t('KeyA', 'ArrowLeft'); this.yaw += (t('KeyQ', 'KeyQ') - t('KeyE', 'KeyE')) * dt * 1.5;
    h.x = clamp(h.x + (-s * i + c * y) * v, D.grid.x0 + 60, D.x1 - 60); h.z = clamp(h.z + (-c * i - s * y) * v, D.grid.z0 + 60, D.z1 - 60); h.y = Math.max(0, D.G.at(h.x, h.z));
    cam.position.set(h.x + s * Math.cos(this.el) * this.R, h.y + Math.sin(this.el) * this.R, h.z + c * Math.cos(this.el) * this.R); cam.position.y = Math.max(cam.position.y, D.G.at(cam.position.x, cam.position.z) + 2); cam.up.set(0, 1, 0); cam.lookAt(h.x, h.y, h.z); if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); } cam.updateMatrixWorld();
    const m = new T.Matrix4(), k = new T.Color(); this.noktalar.forEach((n, j) => { const yy = D.G.at(n.x, n.z) + .4, r = cam.position.distanceTo(new T.Vector3(n.x, yy, n.z)) * (n.ara ? .0075 : .0115); this.tut.setMatrixAt(j, m.makeScale(r, r, r).setPosition(n.x, yy, n.z)); this.tut.setColorAt(j, k.set(n.ara ? '#ffffff' : n.i === this.nokta && this.alet === 'sec' ? '#1a52b0' : '#d3202a')); }); this.tut.count = this.noktalar.length; this.tut.instanceMatrix.needsUpdate = true; if (this.tut.instanceColor) this.tut.instanceColor.needsUpdate = true;
  }
  // ekran noktasından dünyaya: önce bina, sonra zemin
  private isin(e: { clientX: number; clientY: number }, binaBak = true): { b: Bina | null; x: number; z: number } | null {
    const { D, cam, cv } = this.b, r = cv.getBoundingClientRect(); this.ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const o = this.ray.ray.origin, d = this.ray.ray.direction, ic = D.bIdx.at(o.x, o.z); // kamera bir binanın içindeyse o bina atlanır
    for (let t = 1; t < 1500; t += t < 250 ? .35 : 1.2) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (x < D.grid.x0 || x > D.x1 || z < D.grid.z0 || z > D.z1) { if (d.y >= 0) return null; continue; } if (binaBak && y < 90) { const b = D.bIdx.at(x, z); if (b && b !== ic && y < Math.max(b.top ?? 0, Math.min(b.ry ?? 0, (b.top ?? 0) + 4))) return { b, x, z }; } if (y <= Math.max(0, D.G.at(x, z))) return { b: null, x, z }; } return null;
  }
  private tutamak(e: PointerEvent) { const { D, cam, cv } = this.b, r = cv.getBoundingClientRect(), v = new T.Vector3(); let en = e.pointerType === 'touch' ? 26 : 14, s = null; for (const n of this.noktalar) { v.set(n.x, D.G.at(n.x, n.z) + .4, n.z).project(cam); if (v.z > 1) continue; const d = Math.hypot((v.x + 1) / 2 * r.width + r.left - e.clientX, (1 - v.y) / 2 * r.height + r.top - e.clientY) + (n.ara ? 3 : 0); if (d < en) { en = d; s = n; } } return s; }

  /* ---- fare ve dokunma ---- */
  bas(e: PointerEvent) {
    this.par.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.b.cv.setPointerCapture(e.pointerId); (document.activeElement as HTMLElement)?.blur?.(); if (this.par.size > 1) { this.goster(); this.is = { t: 'iki' }; return; }
    const s = this.sec; this.is = { t: e.button === 2 || e.button === 1 ? 'don' : 'gez', x: e.clientX, y: e.clientY, m: false }; if (e.button) return;
    if (this.alet === 'sec' && s?.t === 'y' && !s.o.y) { const n = this.tutamak(e); if (n) { const kp = [...this.kp(s.o)]; if (n.ara) kp.splice(n.i * 2 + 2, 0, n.x, n.z); this.is = { ...this.is, t: 'nokta', i: n.ara ? n.i + 1 : n.i, kp }; return; } }
    if (this.alet === 'sec' && s?.t === 'b') { const v = this.isin(e); if (v?.b === s.o) { const z = this.isin(e, false); if (z) this.is = { ...this.is, t: 'tasi', x0: z.x, z0: z.z }; } }
  }
  surukle(e: PointerEvent) {
    const p = this.par.get(e.pointerId); if (!p) { if (this.alet === 'yol' && this.ciz.length) { const v = this.isin(e, false); this.imlec = v ? this.yapis(v.x, v.z) : null; this.goster(); } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y, i = this.is, k = 2 * Math.tan(25 * Math.PI / 180) * this.R / innerHeight; if (!i) return;
    if (i.t === 'iki') { const o = [...this.par.entries()].find(q => q[0] !== e.pointerId)?.[1]; if (o) { const a = Math.hypot(p.x - o.x, p.y - o.y), b = Math.hypot(e.clientX - o.x, e.clientY - o.y); this.R = clamp(this.R * a / Math.max(20, b), 14, 420); this.yaw -= Math.atan2(e.clientY - o.y, e.clientX - o.x) - Math.atan2(p.y - o.y, p.x - o.x); } p.x = e.clientX; p.y = e.clientY; return; }
    if (!i.m && Math.hypot(e.clientX - i.x, e.clientY - i.y) < 5) return; i.m = true; p.x = e.clientX; p.y = e.clientY; const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    if (i.t === 'gez') { const f = dy * k / Math.max(.35, Math.sin(this.el)); this.hedef.x -= c * dx * k + s * f; this.hedef.z -= -s * dx * k + c * f; }
    else if (i.t === 'don') { this.yaw -= dx * .006; this.el = clamp(this.el + dy * .005, .22, 1.5); }
    else { const v = this.isin(e, false); if (!v) return; if (i.t === 'tasi') { i.dx = v.x - i.x0; i.dz = v.z - i.z0; this.hayalet.position.set(i.dx, 0, i.dz); } else if (this.sec?.t === 'y') { const [x, z] = this.yapis(v.x, v.z, this.sec.o); i.kp[i.i * 2] = x; i.kp[i.i * 2 + 1] = z; this.nokta = i.i; this.golge(null, i.kp, this.sec.o); } }
  }
  birak(e: PointerEvent, iptal = false) {
    this.par.delete(e.pointerId); const i = this.is; if (!i || i.t === 'iki') { if (!this.par.size) this.is = null; return; } this.is = null; if (iptal) return this.goster();
    if (i.m) { if (i.t === 'tasi' && this.sec?.t === 'b' && i.dx != null) this.bina({ p: this.sec.o.p.map((v, q) => +(v + (q % 2 ? i.dz : i.dx)).toFixed(2)) }); else if (i.t === 'nokta' && this.sec?.t === 'y') this.yolYaz(this.sec.o, i.kp); return; }
    if (i.t === 'don') return; if (i.t === 'nokta') { this.nokta = i.i; return this.goster(); }
    const v = this.isin(e, this.alet === 'sec'); if (!v) return; if (this.alet === 'bina') return this.binaEkle(v.x, v.z); if (this.alet === 'yol') { const [x, z] = this.yapis(v.x, v.z), c = this.ciz, n = c.length; if (!n || Math.hypot(c[n - 2] - x, c[n - 1] - z) > .8) c.push(x, z); return this.goster(); }
    this.nokta = -1; if (v.b) { this.sec = { t: 'b', o: v.b }; this.goster(); return this.tabelaSec(v.x, v.z); } else { const q = this.b.D.roadIdx.near(v.x, v.z, 12); this.sec = q && q.d < q.ref.r.w / 2 + 1 ? { t: 'y', o: q.ref.r } : null; } this.goster();
  }
  teker(e: WheelEvent) { this.R = clamp(this.R * Math.exp(e.deltaY * .001), 14, 420); }
  tusBas(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey) { if (e.code === 'KeyZ' || e.code === 'KeyY') { e.preventDefault(); e.code === 'KeyY' || e.shiftKey ? this.geri(this.gelecek, this.gecmis) : this.geri(this.gecmis, this.gelecek); } return; }
    if (/^(Key[WASDQE]|Arrow)/.test(e.code)) { this.tus.add(e.code); e.preventDefault(); return; } if (e.repeat) return;
    if (e.code === 'Escape') { if (this.alet !== 'sec') this.aletSec('sec'); else if (this.sec) { this.sec = null; this.goster(); } else this.kapat(); } else if (e.code === 'Enter' && this.alet === 'yol') this.yolBitir(); else if (e.code === 'Backspace' && this.alet === 'yol') { this.ciz.splice(-2); this.goster(); } else if (e.code === 'Delete' && this.sec) this.sil();
  }
  tusBirak(e: KeyboardEvent) { this.tus.delete(e.code); }
  odakGitti() { this.tus.clear(); }
}

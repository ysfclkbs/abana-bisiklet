// Yer her okumada dinleyiciye göre güncel uzaklığı (metre) ve yönü verir.
export type Yer = () => { d: number; yan: number };
type Arac = { no: number; d: number; yan: number; v: number };
type Yol = 'cevre' | 'arac' | 'oyuncu' | 'olay';
type Dongu = { sure: number; devir?: number };
const PAY = .25, SINIR = 24;
const sinir = (x: number, alt = 0, ust = 1) => Math.max(alt, Math.min(ust, x));
const rastgele = (genislik: number) => (2 * Math.random() - 1) * genislik;

// Süre iki taraftaki payı içermez. Devir, son MP3'te ölçülen ateşleme frekansından.
export const DONGULER: Record<string, Dongu> = {
  'bisiklet/lastik_asfalt': { sure: 5.4 },
  'bisiklet/lastik_parke': { sure: 5.1039909297052155 },
  'bisiklet/lastik_toprak': { sure: 5.1 },
  'bisiklet/zincir': { sure: 3.6 },
  'bisiklet/disli': { sure: 2.5 },
  'araba/rolanti': { sure: 4.1, devir: 865 },
  'araba/devir_orta': { sure: 4, devir: 2041 },
  'araba/devir_yuksek': { sure: 3.1249886621315195, devir: 3840 },
  'araba/lastik_yol': { sure: 5.2 },
  'araba/lastik_kayma': { sure: 1.65 },
  'araba/gecis': { sure: 4.8 },
  'cevre/deniz': { sure: 24 },
  'cevre/ruzgar': { sure: 13 },
  'cevre/kasaba_gunduz': { sure: 28 },
  'cevre/gece': { sure: 23 },
};
const MOTOR = ['araba/rolanti', 'araba/devir_orta', 'araba/devir_yuksek'];
const CESIT: Record<string, number> = {
  'adim/yuru': 6, 'adim/kos': 6, 'olay/alkis': 5, 'olay/carpma': 2, 'cevre/marti': 4, 'cevre/guvercin': 2,
};
const TEK: Record<string, number> = {
  'bisiklet/zil': .83, 'araba/korna': .78, 'araba/mars': .59, 'araba/kapi_ac': .62,
  'araba/kapi_kapa': .72, 'olay/cakmak': .63, 'olay/durak': .6, 'adim/yuru': .64,
  'adim/kos': .72, 'olay/alkis': .86, 'olay/carpma': .76, 'cevre/marti': .22, 'cevre/guvercin': .47,
};
const vuruslar = Object.keys(TEK).flatMap(ad => CESIT[ad]
  ? Array.from({ length: CESIT[ad] }, (_, i) => ad + '_' + (i + 1)) : [ad]);
export const SESLER = [...vuruslar, ...Object.keys(DONGULER)];
const ilk = ['bisiklet/zil', ...SESLER.filter(ad => ad.startsWith('adim/') || ad.includes('/lastik_'))];

interface Kaynak {
  s: AudioScheduledSourceNode;
  oncelik: number;
  temizle: () => void;
}
interface Calan extends Kaynak {
  s: AudioBufferSourceNode;
  g: GainNode;
  f?: BiquadFilterNode;
  p?: StereoPannerNode;
  iz?: number;
  son?: number;
  hedef: number;
  oran: number;
  frekans: number;
}

export class Ses {
  on = true;
  gece = false;
  c?: AudioContext;
  private m?: GainNode;
  private yollar: Record<Yol, GainNode>;
  private dis: BiquadFilterNode;
  private ic = false;
  private araba = false;
  private martiT = 6 + Math.random() * 12;
  private kayit = new Map<string, AudioBuffer>();
  private etkin = new Set<Kaynak>();
  private tekrar = new Map<string, Calan>();
  private sonSecim = new Map<string, number>();
  private yakin = new Set<string>();
  private kisikSon = 0;
  yuklendi?: Promise<void>;

  private oturum() {
    // iPhone'un sessiz düğmesi açıkken de oyun sesini duyur.
    try {
      const a = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (a && a.type !== 'playback') a.type = 'playback';
    } catch { /* Eski Safari */ }
  }

  start() {
    if (this.c) return this.uyan();
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (!C) return;
    this.oturum();
    const c: AudioContext = this.c = new C();
    this.uyan();
    for (const olay of ['pointerdown', 'touchend', 'click', 'keydown'])
      addEventListener(olay, () => this.uyan(), { capture: true, passive: true });
    // Arkadaki sekmede oyun durur; son motor ve dalga sesi çalıp durmasın.
    document.addEventListener('visibilitychange', () => { if (document.hidden) c.suspend().catch(() => 0); else this.uyan(); });

    this.m = c.createGain();
    this.m.gain.value = this.on ? .8 : 0;
    this.m.connect(c.createDynamicsCompressor()).connect(c.destination);
    this.dis = c.createBiquadFilter();
    this.dis.frequency.value = 19000;
    this.dis.Q.value = -.8;
    this.dis.connect(this.m);
    this.yollar = { cevre: c.createGain(), arac: c.createGain(), oyuncu: c.createGain(), olay: c.createGain() };
    this.yollar.cevre.connect(this.dis);
    this.yollar.oyuncu.connect(this.dis);
    this.yollar.arac.connect(this.m);
    this.yollar.olay.connect(this.m);
    this.yuklendi = this.yukle(ilk).then(() => this.yukle(SESLER.filter(ad => !ilk.includes(ad))));
  }

  // Arama, kilit veya uygulama değişiminden sonra ilk dokunuşta yeniden aç.
  uyan() {
    const c = this.c;
    if (!c || c.state === 'closed') return;
    this.oturum();
    if (c.state !== 'running') return c.resume().catch(() => 0);
  }

  set(acik: boolean) {
    this.on = acik;
    if (!this.c) return;
    this.m.gain.setTargetAtTime(acik ? .8 : 0, this.c.currentTime, .05);
    if (!acik) {
      for (const ses of this.tekrar.values()) this.sondur(ses, .14);
      this.yakin.clear();
    }
  }

  get yuklenen() { return this.kayit.size; }

  private async yukle(liste: string[]) {
    const c = this.c;
    let i = 0;
    // Büyük ortam kayıtlarını aynı anda çözerek telefonu meşgul etme.
    const isci = async () => {
      while (i < liste.length) {
        const ad = liste[i++];
        const kontrol = new AbortController();
        const zaman = window.setTimeout(() => kontrol.abort(), 18000);
        try {
          const r = await fetch('ses/' + ad + '.mp3', { signal: kontrol.signal });
          if (r.ok) this.kayit.set(ad, await c.decodeAudioData(await r.arrayBuffer()));
        } catch { /* Eksik veya bozuk tek bir kayıt diğerlerini engellemez. */ }
        finally { clearTimeout(zaman); }
      }
    };
    await Promise.all([isci(), isci(), isci()]);
  }

  // Sessizleşenler ve eski düşük öncelikli vuruşlar önce yer açar.
  private yerAc(oncelik: number) {
    if (this.etkin.size < SINIR) return true;
    let aday: Kaynak | undefined;
    for (const k of this.etkin)
      if (!aday || k.oncelik < aday.oncelik) aday = k;
    if (!aday || aday.oncelik > oncelik) return false;
    aday.s.stop();
    aday.temizle();
    return true;
  }

  private baslat(ad: string, yol: Yol, oncelik: number, konumlu = false, anahtar?: string): Calan | undefined {
    const c = this.c, b = this.kayit.get(ad);
    if (!this.on || !c || !b || !this.yerAc(oncelik)) return;
    const s = c.createBufferSource(), g = c.createGain();
    const f = konumlu || yol === 'arac' || ad === 'cevre/ruzgar' ? c.createBiquadFilter() : undefined;
    const p = konumlu ? c.createStereoPanner?.() : undefined;
    s.buffer = b;
    g.gain.value = 0;
    if (f) {
      f.frequency.value = 19000;
      f.Q.value = -.8;
      s.connect(f).connect(g);
    } else s.connect(g);
    if (p) g.connect(p).connect(this.yollar[yol]);
    else g.connect(this.yollar[yol]);

    const k: Calan = {
      s, g, f, p, oncelik, hedef: 0, oran: 1, frekans: 19000,
      temizle: () => {
        if (!this.etkin.delete(k)) return;
        clearInterval(k.iz);
        clearTimeout(k.son);
        if (this.tekrar.get(anahtar) === k) this.tekrar.delete(anahtar);
        s.onended = null;
        s.disconnect(); f?.disconnect(); g.disconnect(); p?.disconnect();
      },
    };
    s.onended = k.temizle;
    this.etkin.add(k);
    if (anahtar) {
      const sure = DONGULER[ad].sure;
      this.tekrar.set(anahtar, k);
      s.loop = true;
      s.loopStart = PAY;
      s.loopEnd = PAY + sure;
      s.start(0, PAY + Math.random() * sure);
    }
    return k;
  }

  private gecis(k: Calan, hedef: number, sure: number) {
    if (k.hedef === hedef) return;
    k.hedef = hedef;
    const t = this.c.currentTime, g = k.g.gain;
    const simdi = g.value;
    g.cancelScheduledValues(t);
    g.setValueAtTime(simdi, t);
    g.linearRampToValueAtTime(hedef, t + sure);
  }

  private sondur(k: Calan, sure: number) {
    if (k.son !== undefined) return;
    this.gecis(k, 0, sure);
    k.oncelik = 0;
    k.son = window.setTimeout(() => { k.s.stop(); k.temizle(); }, sure * 1000 + 15);
  }

  private dongu(ad: string, yol: Yol, duzey: number, oran = 1, sure = .2, hz = 19000,
                anahtar = ad, yan?: number) {
    let k = this.tekrar.get(anahtar);
    if (!this.on || duzey <= .0001) {
      if (k) this.sondur(k, sure);
      return;
    }
    const oncelik = yan == null ? 3 : 2;
    const yeni = !k;
    k ||= this.baslat(ad, yol, oncelik, yan != null, anahtar);
    if (!k) return;
    if (k.son !== undefined) {
      clearTimeout(k.son);
      k.son = undefined;
      k.oncelik = oncelik;
    }
    const t = this.c.currentTime;
    if (Math.abs(k.oran - oran) > .0005) {
      if (yeni) k.s.playbackRate.value = oran;
      else k.s.playbackRate.setTargetAtTime(oran, t, .035);
      k.oran = oran;
    }
    if (k.f && Math.abs(k.frekans - hz) > 4) {
      k.f.frequency.setTargetAtTime(hz, t, .06);
      k.frekans = hz;
    }
    if (k.p) {
      const pan = .9 * sinir(yan, -1, 1);
      if (yeni) k.p.pan.value = pan;
      else k.p.pan.setTargetAtTime(pan, t, .04);
    }
    if (Math.abs(k.hedef - duzey) > .0001) this.gecis(k, duzey, sure);
  }

  private uzaktan(k: Calan, yer: Yer, yari: number, son: number, duzey: number) {
    const ayarla = (ilk: boolean) => {
      const { d, yan } = yer(), t = this.c.currentTime;
      const v = duzey * yari / (yari + Math.max(0, d)) * sinir(1 - d / son);
      const hz = 17000 / (1 + Math.max(0, d) * 4 / son);
      const konum = .9 * sinir(yan, -1, 1);
      if (ilk) {
        k.g.gain.value = v;
        k.f.frequency.value = hz;
        if (k.p) k.p.pan.value = konum;
      } else {
        k.g.gain.setTargetAtTime(v, t, .04);
        k.f.frequency.setTargetAtTime(hz, t, .05);
        k.p?.pan.setTargetAtTime(konum, t, .04);
      }
    };
    ayarla(true);
    k.iz = window.setInterval(() => ayarla(false), 50);
  }

  private oneAl(sure: number) {
    const t = this.c.currentTime, g = this.yollar.cevre.gain;
    this.kisikSon = Math.max(this.kisikSon, t + sure);
    g.cancelScheduledValues(t);
    g.setTargetAtTime(.38, t, .018);
    g.setTargetAtTime(1, this.kisikSon, .16);
  }

  private vur(ad: string, yol: Yol, yer?: Yer, yari = 0, son = 0, carpan = 1) {
    if (!this.on || !this.c || (yer && yer().d >= son)) return false;
    const grup = ad.replace(/_\d+$/, '');
    const belirgin = ad === 'bisiklet/zil' || ad === 'araba/korna';
    const k = this.baslat(ad, yol, belirgin ? 4 : 1, !!yer);
    if (!k) return false;
    const v = TEK[grup] * carpan * 10 ** (rastgele(1.15) / 20);
    k.s.playbackRate.value = 1 + rastgele(.035);
    if (yer) this.uzaktan(k, yer, yari, son, v);
    else k.g.gain.value = v;
    if (belirgin && (!yer || yer().d < yari)) this.oneAl(k.s.buffer.duration);
    k.s.start();
    return true;
  }

  private cesit(grup: string, yol: Yol, yer?: Yer, yari = 0, son = 0, carpan = 1) {
    const n = CESIT[grup], once = this.sonSecim.get(grup);
    let i = Math.floor(Math.random() * n);
    for (let j = 0; j < n; j++) {
      i = i % n + 1;
      if (i === once || !this.kayit.has(grup + '_' + i)) continue;
      if (this.vur(grup + '_' + i, yol, yer, yari, son, carpan)) this.sonSecim.set(grup, i);
      break;
    }
  }

  zil(yer?: Yer) { this.vur('bisiklet/zil', 'olay', yer, 18, 170); }
  korna(yer?: Yer) { this.vur('araba/korna', 'olay', yer, 45, 450); }
  alkis(yer?: Yer) { this.cesit('olay/alkis', 'olay', yer, 9, 90); }
  adim(v: number) { this.cesit(v < 2.5 ? 'adim/yuru' : 'adim/kos', 'oyuncu'); }
  kanat(d: number) { this.cesit('cevre/guvercin', 'cevre', undefined, 0, 0, 1 / (1 + .06 * d)); }
  mars() { this.vur('araba/mars', 'arac'); }
  kapiSes(ac: boolean) { this.vur(ac ? 'araba/kapi_ac' : 'araba/kapi_kapa', 'arac'); }
  carp() { this.cesit('olay/carpma', 'olay'); }
  bul() { this.vur('olay/durak', 'olay'); }
  cakmak() { this.vur('olay/cakmak', 'olay'); }

  motor(acik: boolean, devir: number, gaz: number, kayma: number, ic: boolean) {
    if (!this.c || !this.on || (!acik && !this.araba)) return;
    this.araba = acik;
    if (this.ic !== (acik && ic)) {
      this.ic = acik && ic;
      this.dis.frequency.setTargetAtTime(this.ic ? 2100 : 19000, this.c.currentTime, .08);
    }
    const rpm = sinir(devir, 850, 5500), yuk = sinir(gaz);
    // Katmanlar ancak her iki kaydın da doğal aralığında kesişir.
    const aci = (i: number) => {
      const alt = .6 * DONGULER[MOTOR[i+1]].devir, ust = 1.7 * DONGULER[MOTOR[i]].devir;
      return sinir((rpm-alt)/(ust-alt)) * Math.PI / 2;
    };
    const a = aci(0), b = aci(1);
    const duzey = acik ? (.28 + .21*yuk + .08*rpm/5500) * (ic ? .78 : 1) : 0;
    const hz = (1200 + 6800*yuk + .4*rpm) * (ic ? .44 : 1);
    for (let i = 0; i < MOTOR.length; i++) {
      const ad = MOTOR[i], oran = sinir(rpm / DONGULER[ad].devir, .6, 1.7);
      const k = i === 0 ? Math.cos(a) : i === 1 ? Math.sin(a)*Math.cos(b) : Math.sin(b);
      this.dongu(ad, 'arac', duzey*k, oran, .07, hz);
    }
    this.dongu('araba/lastik_kayma', 'arac', acik ? sinir(kayma)*.29 : 0, 1, .07, ic ? 2600 : 7000);
    if (!acik) this.dongu('araba/lastik_yol', 'arac', 0, 1, .12);
  }

  update(dt: number, r: { v: number; pedaling: boolean }, seaD: number, rough: number) {
    if (!this.c || !this.on) return;
    const kiyi = Math.exp(-Math.max(0, seaD) / 130), v = Math.abs(r.v);
    const hiz = this.araba ? 0 : v;
    this.dongu('cevre/deniz', 'cevre', kiyi * .37, 1, .35);
    this.dongu('cevre/ruzgar', 'cevre', .07 + .23*sinir(hiz*hiz/190), 1, .22, 1200 + sinir(hiz/14)*4600);
    this.dongu('cevre/kasaba_gunduz', 'cevre', this.gece ? 0 : (1-kiyi)*.24, 1, .7);
    this.dongu('cevre/gece', 'cevre', this.gece ? .055 + (1-kiyi)*.07 : 0, 1, .7);
    this.martiT -= dt;
    if (this.martiT <= 0) {
      this.martiT = 6 + Math.random() * 12;
      if (!this.gece && kiyi > .22) this.cesit('cevre/marti', 'cevre', undefined, 0, 0, .45 + .55*kiyi);
    }

    const lastik = sinir(hiz/8)**.72, oran = sinir(.67 + hiz*.049, .67, 1.55);
    const a = sinir((rough-.08)/.42) * Math.PI/2, b = sinir((rough-.5)/.3) * Math.PI/2;
    const sure = hiz ? .21 : .055;
    this.dongu('bisiklet/lastik_asfalt', 'oyuncu', .17*lastik*Math.cos(a), oran, sure);
    this.dongu('bisiklet/lastik_parke', 'oyuncu', .24*lastik*Math.sin(a)*Math.cos(b), oran, sure);
    this.dongu('bisiklet/lastik_toprak', 'oyuncu', .27*lastik*Math.sin(b), oran, sure);
    this.dongu('bisiklet/zincir', 'oyuncu', r.pedaling ? .115*lastik : 0, oran, .09);
    this.dongu('bisiklet/disli', 'oyuncu', !r.pedaling && hiz > .8 ? .18*lastik : 0, sinir(hiz/6, .4, 1.9), .09);
    this.dongu('araba/lastik_yol', 'arac', this.araba ? .27*sinir(v/22) : 0,
      sinir(.64 + v*.024, .65, 1.5), v ? .18 : .055, this.ic ? 1750 : 12000);
  }

  // Menü ya da düzenleyici açıkken oyun ilerlemez: harekete bağlı sesler sönsün, çevre sürsün.
  dur() {
    if (!this.c || !this.on) return;
    this.motor(false, 850, 0, 0, false);
    for (const [ad, k] of this.tekrar) if (ad.startsWith('bisiklet/')) this.sondur(k, .15);
  }

  trafik(l: Arac[]) {
    if (!this.on || !this.c) return;
    const secilen = l.filter(o => o.d < 60).sort((a, b) => a.d - b.d).slice(0, 4);
    const yeni = new Set<string>();
    for (const o of secilen) {
      const d = Math.max(0, o.d), v = Math.abs(o.v), k = (1-d/60) * 13/(13+d);
      const hz = (14500 - 11700*d/60) * (this.ic ? .36 : 1);
      const ad = v < .4 ? 'araba/rolanti' : 'araba/gecis';
      const anahtar = o.no + '/' + ad;
      yeni.add(anahtar);
      this.dongu(ad, 'arac', k * (v < .4 ? .055 : .16 + .18*sinir(v/14)),
        v < .4 ? 1 : sinir(.72 + v*.024, .74, 1.45), .3, hz, anahtar, o.yan);
    }
    for (const ad of this.yakin) {
      const k = this.tekrar.get(ad);
      if (k && !yeni.has(ad)) this.sondur(k, .3);
    }
    this.yakin = yeni;
  }

  // Dinleme sayfası da oyunun çözdüğü tamponları ve aynı düğümleri kullanır.
  dinle(ad: string, acik = true) {
    if (!this.kayit.has(ad)) return false;
    const yol: Yol = ad === 'araba/korna' || ad === 'bisiklet/zil' ? 'olay'
      : ad.startsWith('araba/') ? 'arac' : ad.startsWith('cevre/') ? 'cevre'
      : ad.startsWith('olay/') ? 'olay' : 'oyuncu';
    if (!DONGULER[ad]) return this.vur(ad, yol);
    this.dongu(ad, yol, acik ? .52 : 0, 1, .12, 19000, 'dinle/' + ad);
    return true;
  }

  dinlemeyiBitir() {
    for (const k of this.etkin) {
      k.s.stop();
      k.temizle();
    }
    this.kisikSon = 0;
    if (this.c) {
      this.yollar.cevre.gain.cancelScheduledValues(this.c.currentTime);
      this.yollar.cevre.gain.setValueAtTime(1, this.c.currentTime);
    }
  }

  // çay siparişi: public/ses/cay.mp3, kıraathanenin içinden gelir. yer: ocağa uzaklık d (m), yan: -1 sol … 1 sağ, oturan: sandalyede; çalarken kamera döndükçe yeniden okunur. Camın ardından geldiği için boğuk, salonda hafifçe yankılı;
  // uzaklaştıkça kısılır ama rahat duyulacak düzeyin altına inmez; oturanlar hep net duyar. Dosya açılamazsa bardakta dönen kaşık ve tabağa konan bardak
  private cayK?: Promise<AudioBuffer | null>;
  async caySoyle(yer: () => { d: number; yan: number; oturan: boolean }) {
    const c = this.c; if (!c || !this.on) return; if (c.state !== 'running') { await Promise.race([this.uyan(), new Promise(r => setTimeout(r, 400))]); if ((c.state as string) !== 'running') return; } const b = await (this.cayK ||= fetch('ses/cay.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(a => c.decodeAudioData(a)).catch(() => null)), ayar = () => { const { d, yan, oturan } = yer(), k = 1.25 * 14 / (14 + Math.max(0, d - 8)); return { k: Math.max(oturan ? 1.1 : .32, k), f: Math.max(2000, 3400 - d * 12), yan: Math.max(-.9, Math.min(.9, yan * .9)) }; }, { k, f: f0, yan } = ayar();
    if (!this.on || !this.yerAc(5)) return;
    this.oneAl(b?.duration || 1.6);
    if (b) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner?.(), e = c.createDelay(.1), eg = c.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = f0; f.Q.value = .4; g.gain.value = k; e.delayTime.value = .047; eg.gain.value = .3;
      s.connect(f).connect(g); f.connect(e).connect(eg).connect(g); eg.connect(e); if (p) { p.pan.value = yan; g.connect(p).connect(this.yollar.olay); } else g.connect(this.yollar.olay); s.start(); const iz = setInterval(() => { const a = ayar(), t = c.currentTime; p?.pan.setTargetAtTime(a.yan, t, .04); g.gain.setTargetAtTime(a.k, t, .06); f.frequency.setTargetAtTime(a.f, t, .06); }, 40);
      const ses: Kaynak = { s, oncelik: 5, temizle: () => {
        if (!this.etkin.delete(ses)) return;
        clearInterval(iz);
        s.onended = null;
        s.disconnect(); f.disconnect(); e.disconnect(); eg.disconnect(); g.disconnect(); p?.disconnect();
      }};
      this.etkin.add(ses);
      s.onended = () => setTimeout(ses.temizle, 600);
      return;
    }
    const cin = (f: number, v: number, u0: number) => { for (const [q, a, u] of [[1, 1, 1], [2.32, .45, .6], [4.1, .2, .35]]) this.ping(f * q, u0 * u, v * a * k); };
    for (let i = 0; i < 7; i++) setTimeout(() => cin(i % 2 ? 2480 : 2790, .07 + (i % 3) * .015, .28), i * 150); setTimeout(() => cin(1720, .13, .5), 1250); setTimeout(() => cin(1980, .06, .3), 1330);
  }

  // Sadece mevcut çay kaydı açılamadığında kullanılan eski kaşık/bardak yedeği.
  private ping(fr: number, d: number, v: number) {
    const c = this.c;
    if (!c || !this.on || !this.yerAc(5)) return;
    const s = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    s.frequency.value = fr;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + .004);
    g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(g).connect(this.yollar.olay);
    const ses: Kaynak = { s, oncelik: 5, temizle: () => {
      this.etkin.delete(ses);
      s.onended = null;
      s.disconnect(); g.disconnect();
    }};
    this.etkin.add(ses);
    s.onended = ses.temizle;
    s.start(t);
    s.stop(t + d + .02);
  }
}

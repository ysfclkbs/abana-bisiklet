import { Alan, type Bolge, type Model, Gecis, SesKalitesi, type TrafikSesi, type Zemin } from './ses-alan';
export { model, zemin } from './ses-alan';
export type KareSes = {
  v:number; pedaling:boolean; crank?:number; effort?:number; egim?:number;
  fren?:boolean; x:number; z:number; sagX:number; sagZ:number;
  model:Model; surus:boolean; bisiklet:boolean; ic:boolean;
  devir:number; gaz:number; vites:number; kayma:number; rough:number; zemin:Zemin;
};
// Yer her okumada dinleyiciye göre güncel uzaklığı (metre) ve yönü verir.
export type Yer = () => { d: number; yan: number };
type Yol = 'cevre' | 'arac' | 'oyuncu' | 'olay' | 'trafik' | 'adim';
/** Kullanıcı kararı: çevre (kuş, deniz, rüzgâr) ve adımlar geride kalır */
const CEVRE = .5, ADIM = .3;
type Dongu = { sure: number; devir?: number };
const PAY = .25;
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
const EK = ['golf','clio','doblo'] as const;
const ORTAM = ['liman','dere','orman','pazar','kahve'];
for (const [i,ad] of ORTAM.entries()) DONGULER['v2/alan/'+ad]={sure:[8.6,7.5,10.5,8.3,6][i]};
for (const ad of EK) {
  for (const [i,d] of MOTOR.entries()) {
    const oran = ad==='golf' ? 1 : ad==='clio' ? 1.10 : .92;
    DONGULER['v2/'+ad+'/'+d.slice(6)]={sure:[2.45,2.35,2.2][i],devir:DONGULER[d].devir*oran};
  }
  for (const [k,v] of Object.entries({ac:.58,kapa:.72,mars:.59,korna:.78})) TEK['v2/'+ad+'/'+k]=v;
}
Object.assign(TEK,{'v2/doblo/ray':.42,'v2/araba/vites':.33,'v2/bisiklet/esik':.43,
 'v2/bisiklet/fren':.48,'v2/bisiklet/pedal':.20,'v2/darbe/bisiklet':.64,'v2/darbe/araba':.75});
Object.assign(CESIT,{'v2/bisiklet/fren':2,'v2/bisiklet/pedal':2,'v2/darbe/bisiklet':2,'v2/darbe/araba':2});
for(const mat of ['tas','toprak','ot']) {
  TEK['v2/adim/'+mat]=.68;
  CESIT['v2/adim/'+mat]=3;
}
const motorlar:Record<Model,string[]>={toros:MOTOR,golf:[],clio:[],doblo:[]};
for(const ad of EK) motorlar[ad]=MOTOR.map(a=>'v2/'+ad+'/'+a.slice(6));
CESIT['v2/sokak/havlama']=2;
TEK['v2/sokak/havlama']=.19;
const vuruslar = Object.keys(TEK).flatMap(ad => CESIT[ad]
  ? Array.from({ length: CESIT[ad] }, (_, i) => ad + '_' + (i + 1)) : [ad]);
export const SESLER = [...vuruslar, ...Object.keys(DONGULER)];
const ilk = ['bisiklet/zil',...vuruslar.filter(a=>a.startsWith('adim/')),...Object.keys(DONGULER).filter(a=>a.startsWith('bisiklet/'))];
const ortak = vuruslar.filter(a=>!ilk.includes(a) && !EK.some(m=>a.startsWith('v2/'+m+'/')));
const boy = (b:AudioBuffer)=>b.length*b.numberOfChannels*4;
const baslangic = () => {
  if (typeof navigator==='undefined') return 2;
  const ram=(navigator as Navigator & {deviceMemory?:number}).deviceMemory || 8;
  const cekirdek=navigator.hardwareConcurrency || 8;
  return ram<=2 || cekirdek<=2 ? 0 : ram<=4 || cekirdek<=4 ? 1 : 2;
};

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
    this.disSes=c.createGain();
    this.dis.connect(this.disSes).connect(this.m);
    this.disFiltre=c.createBiquadFilter();
    this.disFiltre.frequency.value=19000;
    this.disFiltre.Q.value=-.7;
    this.icGain=c.createGain();
    this.disFiltre.connect(this.icGain).connect(this.m);
    this.yollar={cevre:c.createGain(),arac:c.createGain(),oyuncu:c.createGain(),olay:c.createGain(),trafik:c.createGain(),adim:c.createGain()};
    this.yollar.cevre.gain.value=CEVRE;
    this.yollar.adim.gain.value=ADIM;
    // topuk vuruşunun sert tınısı yumuşar
    const yumusak=c.createBiquadFilter();
    yumusak.type='lowpass';yumusak.frequency.value=2200;yumusak.Q.value=-3;
    this.yollar.adim.connect(yumusak).connect(this.dis);
    this.yollar.cevre.connect(this.dis);
    this.yollar.trafik.connect(this.dis);
    this.yollar.oyuncu.connect(this.dis);
    this.yollar.arac.connect(this.disFiltre);
    this.yollar.olay.connect(this.m);
    this.yuklendi=this.yukle(ilk).then(()=>this.yukle(ortak));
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
      this.yakin.clear();this.iz.sifirla();this.ortamSure=0;
    }
  }

  get yuklenen() { return this.kayit.size; }

  // Bir örnek yalnızca bir kez çözülür. Kısa ortak olaylar hazır, uzun döngüler gerektikçe.
  readonly kalite = new SesKalitesi(baslangic());
  private alan?:Alan;
  private bolge?:Bolge;
  private iz = new Gecis();
  private sure=0;
  private ortamSure=0;
  private sonPedal=-1;
  private sonVites=-1;
  private sonZemin?:Zemin;
  private frenT=0;
  private esikT=0;
  private sokakT=13+Math.random()*18;
  private onbellekSayaci=0;
  private oncekiModel:Model='toros';
  private aktifModel:Model='toros';
  private bekleyen=new Map<string,Promise<void>>();
  private hata=new Map<string,number>();
  private kuyruk:(()=>Promise<void>)[]=[];
  private isci=0;
  private son=new Map<string,number>();
  private pcm=0;
  private bosaltT=0;
  private alanlar = new Set<string>();
  private icGain: GainNode;
  private disSes: GainNode;
  private disFiltre: BiquadFilterNode;
  private rejim: 'yaya'|'bisiklet'|'araba'='yaya';
  harita(...p:ConstructorParameters<typeof Alan>){this.alan=new Alan(...p);this.ortamSure=0;}
  get durum(){
    return {ses:this.etkin.size, dongu:[...this.tekrar.keys()],adet:this.kayit.size,pcm:this.pcm,
      hata:[...this.hata.keys()], yukleniyor:this.bekleyen.size, seviye:this.kalite.seviye,
      sinir:this.kalite.butce.ses, model:this.aktifModel, kabin:this.ic, bolge:this.bolge};
  }
  private pompa(){
    const n=this.kalite.seviye===0?1:2;
    while(this.isci<n && this.kuyruk.length){
      this.isci++;
      this.kuyruk.shift()!().finally(()=>{this.isci--;this.pompa();});
    }
  }
  private iste(ad:string, acil=false):Promise<void> {
    if(!this.c || this.kayit.has(ad) || (this.hata.get(ad)??0)>performance.now())return Promise.resolve();
    const eski=this.bekleyen.get(ad);
    if(eski)return eski;
    const gorev=new Promise<void>(bitti=>{
      const yukle=async()=>{
        const kontrol=new AbortController();
        // Ağ zaman aşımı için ana iş parçacığının yanıt verdiği süreyi say.
        // Uzun bir WebGL karesi bittiğinde bekleyen ağ olayı iptalden önce işlenebilsin.
        const ilkAn=performance.now();
        let tik=ilkAn, kalan=18000;
        const zaman=window.setInterval(()=>{
          const t=performance.now();
          kalan-=Math.min(1500,t-tik);
          tik=t;
          if(kalan<=0 || t-ilkAn>=60000)kontrol.abort();
        },1000);
        try {
          const r=await fetch('ses/'+ad+'.mp3',{signal:kontrol.signal});
          if(!r.ok) throw Error('MP3');
          const data=await r.arrayBuffer();
          clearInterval(zaman); // Ağ süresi ile tarayıcının çözme sırasını ayır.
          const b=await this.c.decodeAudioData(data);
          if(DONGULER[ad] && b.duration < DONGULER[ad].sure+PAY-.002)throw Error('Kısa döngü');
          this.kayit.set(ad,b);
          this.pcm+=boy(b);
          this.hata.delete(ad);
          this.son.set(ad,performance.now());
        } catch {
          // Kısa bir kesintide bir süre mevcut ses bankasına dön. Yeniden deneme
          // aralığı dolunca yalnızca hâlâ ihtiyaç duyulan sesleri geri getir.
          this.hata.set(ad,performance.now()+(kontrol.signal.aborted?4000:30000));
        }
        finally {clearInterval(zaman); this.bekleyen.delete(ad); bitti();}
      };
      if(acil)this.kuyruk.unshift(yukle); else this.kuyruk.push(yukle);
    });
    this.bekleyen.set(ad,gorev);this.pompa();return gorev;
  }
  private async yukle(liste:string[]){ await Promise.all(liste.map(a=>this.iste(a))); }
  async onYukle(ad:string) { if(SESLER.includes(ad))await this.iste(ad,true); }
  async hazirla(m:Model) {
    if(!this.on || !this.c)return;
    if(m!=='toros')await this.yukle(['ac','kapa','mars','korna',...(m==='doblo'?['ray']:[])].map(s=>'v2/'+m+'/'+s));
    await this.yukle(motorlar[m]);
  }
  private bosalt(){
    const t=performance.now(), limit=this.kalite.butce.pcm*1048576;
    const calan=new Set([...this.tekrar.values()].map(k=>k.s.buffer));
    // Kısa olaylar, çalan sesler ve aktif aracın iki devir arasındaki geçişi korunur.
    for(const [ad,z] of [...this.son].sort((a,b)=>a[1]-b[1])){
      const b=this.kayit.get(ad);
      if(!b || !DONGULER[ad] || calan.has(b) || this.araba && motorlar[this.aktifModel].includes(ad))continue;
      if(t-z < 1800 || (this.pcm<limit && t-z < 14000))continue;
      this.pcm-=boy(b);this.kayit.delete(ad);this.son.delete(ad);
    }
  }
  olc(fps:number){
    this.kalite.olc(fps);
    if(this.etkin.size>this.kalite.butce.ses)this.yerAc(-1);
  }

  private yerAc(oncelik:number) {
    const limit=this.kalite.butce.ses;
    const hedef=oncelik<0 ? limit : limit-1;
    while(this.etkin.size>hedef){
      let aday:Kaynak|undefined;
      for(const k of this.etkin)if(!aday || k.oncelik<aday.oncelik)aday=k;
      if(!aday || oncelik>=0 && aday.oncelik>oncelik)return false;
      aday.s.stop();aday.temizle();
    }
    return true;
  }

  private baslat(ad: string, yol: Yol, oncelik: number, konumlu = false, anahtar?: string): Calan | undefined {
    const c = this.c, b = this.kayit.get(ad);
    if (!this.on || !c || !b || !this.yerAc(oncelik)) return;
    const s = c.createBufferSource(), g = c.createGain();
    const f = konumlu || yol === 'arac' || ad === 'cevre/ruzgar' ? c.createBiquadFilter() : undefined;
    const p = konumlu ? c.createStereoPanner?.() : undefined;
    this.son.set(ad,performance.now());
    s.buffer = b;
    g.gain.value = 0;
    if (f) {
      f.frequency.value = 19000;
      f.Q.value = -.8;
      s.connect(f).connect(g);
    } else s.connect(g);
    if (p) g.connect(p).connect(this.yollar[yol==='olay'?'trafik':yol]);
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
    if(!k && !this.kayit.has(ad)){
      if(!this.bekleyen.has(ad))void this.iste(ad);
      return;
    }
    const oncelik = yol==='trafik' || ad.startsWith('v2/alan/') ? 1 : ad==='cevre/ruzgar'?2:3;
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
      else if(Math.abs(k.p.pan.value-pan)>.008) k.p.pan.setTargetAtTime(pan, t, .04);
    }
    if (Math.abs(k.hedef - duzey) > .00065 || yeni) this.gecis(k, duzey, sure);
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
    g.setTargetAtTime(.38 * CEVRE, t, .018);
    g.setTargetAtTime(CEVRE, this.kisikSon, .16);
  }

  private vur(ad: string, yol: Yol, yer?: Yer, yari = 0, son = 0, carpan = 1, oran = 1) {
    if (!this.on || !this.c || (yer && yer().d >= son)) return false;
    if(!this.kayit.has(ad) && this.hata.has(ad))void this.iste(ad);
    const grup = ad.replace(/_\d+$/, '');
    const belirgin = ad === 'bisiklet/zil' || ad.endsWith('/korna');
    const k = this.baslat(ad, yol, belirgin || /\/(darbe|mars|kapi_|ac$|kapa|durak)/.test(ad) ? 4 : 2, !!yer);
    if (!k) return false;
    const v = (TEK[grup]??.55) * carpan * 10 ** (rastgele(1.15) / 20);
    k.s.playbackRate.value = oran*(1 + rastgele(.035));
    if (yer) this.uzaktan(k, yer, yari, son, v);
    else k.g.gain.value = v;
    if (belirgin && (!yer || yer().d < yari)) this.oneAl(k.s.buffer.duration);
    k.s.start();
    return true;
  }

  private cesit(grup: string, yol: Yol, yer?: Yer, yari = 0, son = 0, carpan = 1, oran = 1) {
    const n = CESIT[grup], once = this.sonSecim.get(grup);
    let i = Math.floor(Math.random() * n);
    for (let j = 0; j < n; j++) {
      i = i % n + 1;
      if (i === once && j<n-1) continue;
      const ad=grup+'_'+i;
      if(!this.kayit.has(ad)){
        if(this.hata.has(ad))void this.iste(ad);
        continue;
      }
      if (this.vur(grup + '_' + i, yol, yer, yari, son, carpan, oran)) this.sonSecim.set(grup, i);
      break;
    }
  }

  zil(yer?: Yer) { this.vur('bisiklet/zil', 'olay', yer, 18, 170); }
  korna(yer?: Yer, m:Model=this.aktifModel) {
    const ad='v2/'+m+'/korna';
    this.vur(!yer && this.kayit.has(ad)?ad:'araba/korna','olay',yer,45,450);
  }
  alkis(yer?: Yer) { this.cesit('olay/alkis', 'olay', yer, 9, 90); }
  adim(v:number, mat:Zemin='asfalt'){
    const hiz=Math.abs(v);
    const ad='v2/adim/'+mat, kos=hiz>=2.5;
    if(mat!=='asfalt' && this.kayit.has(ad+'_1'))
      this.cesit(ad,'adim',undefined,0,0,kos?1:.85,kos?1.13:.97);
    else this.cesit(kos?'adim/kos':'adim/yuru','adim',undefined,0,0,kos?.8:1);
  }
  kanat(d: number) { this.cesit('cevre/guvercin', 'cevre', undefined, 0, 0, .7 / (1 + .06 * d)); }
  mars(m:Model='toros') {
    this.aktifModel=m;
    void this.hazirla(m);
    if(m==='toros' || !this.vur('v2/'+m+'/mars','arac'))this.vur('araba/mars','arac');
  }
  kapiSes(ac:boolean, m:Model='toros', arka=false) {
    const ad='v2/'+m+(ac?'/ac':'/kapa');
    if(m==='toros' || !this.vur(ad,'arac'))this.vur(ac?'araba/kapi_ac':'araba/kapi_kapa','arac');
    if(m==='doblo' && arka)this.vur('v2/doblo/ray','arac',undefined,0,0,.84,ac?1:.86);
  }
  carp(w=5, araba=true, mat:Zemin='asfalt'){
    const ad=araba?'v2/darbe/araba':'v2/darbe/bisiklet';
    const enerji=sinir((Math.abs(w)-1.6)/(araba?10:6));
    const katsayi=mat==='ot'?.65:mat==='toprak'?.79:mat==='tas'?1.04:1;
    this.cesit(this.kayit.has(ad+'_1')?ad:'olay/carpma','olay',undefined,0,0,
      (.29+.84*Math.sqrt(enerji))*katsayi,1.08-.18*enerji-(1-katsayi)*.3);
  }
  bul() { this.vur('olay/durak', 'olay'); }
  cakmak() { this.vur('olay/cakmak', 'olay'); }
  private kabin(ic:boolean) {
    if(this.ic===ic)return;
    this.ic=ic;
    this.iz.sifirla();
    const t=this.c.currentTime;
    this.dis.frequency.setTargetAtTime(ic?1820:19000,t,.095);
    this.disSes.gain.setTargetAtTime(ic?.49:1,t,.085);
    this.disFiltre.frequency.setTargetAtTime(ic?2750:19000,t,.09);
    this.icGain.gain.setTargetAtTime(ic?.71:1,t,.08);
  }
  motor(acik:boolean,devir:number,gaz:number,kayma:number,ic:boolean,m:Model='toros',fren=false) {
    if(!this.c || !this.on || (!acik && !this.araba))return;
    this.araba=acik;
    this.sonRpm=devir;
    this.sonGaz=gaz;
    this.kabin(ic && acik);
    if(acik)this.aktifModel=m;
    const aday=motorlar[m];
    const kullan=acik && aday.every(a=>this.kayit.has(a)) ? m : 'toros';
    if(kullan!==this.oncekiModel || !acik){
      for(const ad of motorlar[this.oncekiModel]){
        const k=this.tekrar.get(ad);
        if(k)this.sondur(k,.115);
      }
      this.oncekiModel=kullan;
    }
    if(!acik){
      this.dongu('araba/lastik_yol','arac',0);
      this.dongu('araba/lastik_kayma','arac',0);
      return;
    }
    const rpm=sinir(devir,850,5500),yuk=sinir(gaz);
    const l=motorlar[kullan];
    const aci=(i:number)=>{
      const alt=.6*DONGULER[l[i+1]].devir,ust=1.7*DONGULER[l[i]].devir;
      return sinir((rpm-alt)/(ust-alt))*Math.PI/2;
    };
    const a=aci(0),b=aci(1);
    const kes=yuk<.09 && rpm>1550;
    const duzey=(.275+.23*yuk+.08*rpm/5500)*(ic?.84:1)*(kes?.78:1);
    const kesim=(1380+6600*yuk+.42*rpm)*(ic?.46:1)*(fren?.78:1);
    for(let i=0;i<l.length;i++){
      const ad=l[i],oran=sinir(rpm/DONGULER[ad].devir,.6,1.7);
      const k=i===0?Math.cos(a):i===1?Math.sin(a)*Math.cos(b):Math.sin(b);
      this.dongu(ad,'arac',duzey*k,oran,.08,kesim);
    }
    this.dongu('araba/lastik_kayma','arac',sinir(kayma)*(ic?.18:.29),.93+.12*kayma,.085,ic?2280:7100);
  }
  private ortam(dt:number,r:KareSes,metre?:number){
    this.ortamSure-=dt;
    this.martiT-=dt;
    this.sokakT-=dt;
    this.bosaltT-=dt;
    if(this.bosaltT<=0){this.bosalt();this.bosaltT=2;}
    if(this.ortamSure>0)return;
    this.ortamSure=1/this.kalite.butce.bolge;
    const b=this.bolge=this.alan?.oku(r,r.sagX,r.sagZ);
    const kiyi=Math.exp(-Math.max(0,metre??b?.metre??1040)/130);
    const gece=this.gece;
    const orman=b?.orman??0, pazar=b?.carsi??0;
    this.dongu('cevre/deniz','cevre',kiyi>.003?kiyi*.37:0,1,.44,14900,'cevre/deniz',b?.deniz??0);
    this.dongu('cevre/kasaba_gunduz','cevre',gece?0:(1-kiyi)*(.12+.05*pazar)*(1-.87*orman),1,.72);
    this.dongu('cevre/gece','cevre',gece?.047+(1-kiyi)*(.055+.035*orman):0,1,.75);
    if(this.martiT<=0){
      this.martiT=6+Math.random()*12;
      if(!gece && kiyi>.22)this.cesit('cevre/marti','cevre',undefined,0,0,.3+.4*kiyi);
    }
    if(!b)return;
    // Seyrek ve uzaktaki bir sokak sesi. Orman, kıyı ve çarşıda susar.
    if(this.sokakT<=0 && r.zemin!=='ot' && b.metre>180 && b.metre<840 &&
        Math.max(orman,pazar,b.kahve,b.akarsu)<.18 && Math.abs(r.v)<9) {
      const yan=rastgele(.9);
      this.cesit('v2/sokak/havlama','cevre',()=>({d:47,yan}),32,145,gece?.86:.61);
      this.sokakT=39+Math.random()*67;
    }
    // Harmason, liman ve kahvehane tekil kaynaklar, orman ve çarşı alansal.
    const liste:[string,number,number,number][]=[
      ['liman',b.iskele*.245,b.iskelePan*.72,10500],
      ['dere',b.akarsu*.255,b.suPan*.69,10600],
      ['orman',orman*(gece?.044:.2),0,gece?1050:11200],
      ['pazar',pazar*(gece?.018:.141)*(1-.81*b.kahve),0,1550],
      ['kahve',b.kahve*(gece?.144:.264),b.kahvePan*.7,1440],
    ];
    const yeni=new Set<string>();
    for(const [ad,v,yan,hz] of liste.filter(e=>e[1]>.008).sort((a,b)=>b[1]-a[1]).slice(0,this.kalite.butce.katman)){
      const id='v2/alan/'+ad;
      yeni.add(id);
      this.dongu(id,'cevre',v,1,.65,hz,id,yan);
    }
    for(const id of this.alanlar)if(!yeni.has(id))this.dongu(id,'cevre',0,1,.72);
    this.alanlar=yeni;
  }
  private mekanik(dt:number,r:KareSes){
    const v=Math.abs(r.v);
    this.frenT-=dt;
    this.esikT-=dt;
    if(r.bisiklet){
      const yarim=Math.floor((r.crank??0)/Math.PI);
      if(r.pedaling && this.sonPedal>=0 && yarim!==this.sonPedal && v>.4 && this.kalite.seviye>0)
        this.cesit('v2/bisiklet/pedal','oyuncu',undefined,0,0,.55+sinir(r.effort??0));
      this.sonPedal=r.pedaling?yarim:-1;
      if(r.fren && v>1.45 && this.frenT<=0){
        this.cesit('v2/bisiklet/fren','oyuncu',undefined,0,0,sinir(v/7,.32,1));
        this.frenT=.79;
      }
      if(this.sonZemin && r.zemin!==this.sonZemin && v>1.35 && this.esikT<=0){
        this.vur('v2/bisiklet/esik','oyuncu',undefined,0,0,sinir(v/6,.24,1));
        this.esikT=.34;
      }
      this.sonZemin=r.zemin;
    }else{ this.sonZemin=undefined; this.sonPedal=-1; }
    if(r.surus && this.sonVites!==-1 && r.vites!==this.sonVites)
      this.vur('v2/araba/vites','arac',undefined,0,0,r.ic?1.16:.71);
    this.sonVites=r.surus?r.vites:-1;
  }
  kare(dt:number,r:KareSes,metre?:number) {
    if(!this.c || !this.on)return;
    this.mekanik(dt,r);
    this.ortam(dt,r,metre);
    const hal=r.surus?'araba':r.bisiklet?'bisiklet':'yaya';
    this.sure+=dt;
    const per=1/this.kalite.butce.hz;
    const degisti=this.rejim!==hal || this.ic!==r.ic || r.surus && this.aktifModel!==r.model;
    if(!degisti && this.sure+1e-7<per)return;
    this.sure=degisti?0:Math.max(0,this.sure-per);
    this.onbellekSayaci-=per;
    if(r.surus && (degisti || this.onbellekSayaci<=0)){
      if(degisti || !motorlar[r.model].every(ad=>this.kayit.has(ad)))void this.hazirla(r.model);
      else if(this.hata.size)for(const [ad,t] of this.hata){
        if(ad.startsWith('v2/'+r.model+'/') && performance.now()>=t)void this.iste(ad);
      }
      this.onbellekSayaci=4;
    }
    this.rejim=hal;
    this.motor(r.surus,r.devir,r.gaz,r.kayma,r.ic,r.model,r.fren);
    const v=Math.abs(r.v),h=r.bisiklet?v:0;
    const hava=sinir(h/14);
    this.dongu('cevre/ruzgar','cevre',.064+.23*hava*hava,.99+.06*hava,.19,1290+hava*4680);
    const teker=sinir(h/8)**.72,oran=sinir(.67+h*.049,.67,1.55);
    const a=sinir((r.rough-.08)/.42)*Math.PI/2,b=sinir((r.rough-.5)/.3)*Math.PI/2;
    const sure=h?.19:.068;
    this.dongu('bisiklet/lastik_asfalt','oyuncu',.17*teker*Math.cos(a),oran,sure);
    this.dongu('bisiklet/lastik_parke','oyuncu',.24*teker*Math.sin(a)*Math.cos(b),oran,sure);
    this.dongu('bisiklet/lastik_toprak','oyuncu',.27*teker*Math.sin(b),oran,sure);
    const yuk=sinir(.78*(r.effort??.4)+Math.max(0,r.egim??0)*2.7);
    const kadans=sinir(h/.35/2.5,2.2,9.5);
    const darbe=.91+.09*Math.cos(2*(r.crank??0));
    this.dongu('bisiklet/zincir','oyuncu',r.pedaling?(.075+.084*yuk)*teker*darbe:0,.52+.087*kadans,.085);
    this.dongu('bisiklet/disli','oyuncu',!r.pedaling && h>.8?.18*teker:0,sinir(h/6,.4,1.9),.09);
    const puruz=sinir(r.rough);
    this.dongu('araba/lastik_yol','arac',r.surus?(.24+.12*puruz)*sinir(v/22)*(r.ic?.71:1):0,
      sinir(.64+v*.024,.65,1.5)*(1-.13*puruz),v?.17:.055,(r.ic?1730:11900)*(1-.43*puruz));
  }
  // Eski dinleme aracının çağrıları da çalışır.
  update(dt:number,r:{v:number;pedaling:boolean},seaD:number,rough:number) {
    this.kare(dt,{...r,x:0,z:0,sagX:1,sagZ:0,model:this.aktifModel,surus:this.araba,bisiklet:!this.araba,
      ic:this.ic,devir:this.sonRpm,gaz:this.sonGaz,vites:0,kayma:0,rough,zemin:'asfalt'},seaD);
  }
  private sonRpm=850;
  private sonGaz=0;
  dur() {
    if(!this.c || !this.on)return;
    this.motor(false,850,0,0,false);
    this.iz.sifirla();
    this.sonPedal=this.sonVites=-1;
    this.sonZemin=undefined;
    this.ortamSure=0;
    this.dongu('cevre/ruzgar','cevre',.064,1,.22,1290);
    for(const [ad,k] of this.tekrar)if(ad.startsWith('bisiklet/'))this.sondur(k,.15);
  }
  trafik(l:TrafikSesi[],dt=.1) {
    if(!this.on || !this.c)return;
    const yeni=new Set<string>();
    for(const o of this.iz.sec(l,dt,this.kalite.butce.arac)){
      const d=o.d,v=Math.abs(o.v),k=(1-d/60)*13/(13+d);
      const hz=(14500-11700*d/60)*(o.hiz<0?.78:1);
      const ad=v<.4?'araba/rolanti':'araba/gecis';
      const anahtar='trafik/'+o.no+'/'+ad;
      const ton=o.model==='doblo'?.88:o.model==='clio'?1.09:o.model==='golf'?.98:1;
      yeni.add(anahtar);
      this.dongu(ad,'trafik',k*(v<.4?.055:.16+.18*sinir(v/14)),
        (v<.4?1:sinir(.72+v*.024,.74,1.45))*o.doppler*ton,.14,hz,anahtar,o.yan);
    }
    for(const ad of this.yakin){
      const k=this.tekrar.get(ad);
      if(k && !yeni.has(ad))this.sondur(k,.3);
    }
    this.yakin=yeni;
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
    this.iz.sifirla();this.yakin.clear();this.ortamSure=0;this.sonVites=this.sonPedal=-1;
    if(this.c)this.kabin(false);
    this.araba=false;this.rejim='yaya';this.alanlar.clear();this.sonZemin=undefined;
    if (this.c) {
      this.yollar.cevre.gain.cancelScheduledValues(this.c.currentTime);
      this.yollar.cevre.gain.setValueAtTime(CEVRE, this.c.currentTime);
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

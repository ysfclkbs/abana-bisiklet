// Birim metre. Harita için oyunun kendi SegIndex örneklerini kullanır.
export type Model = 'toros' | 'golf' | 'clio' | 'doblo';
export type Zemin = 'asfalt' | 'tas' | 'toprak' | 'ot';
export type Nokta = { x: number; z: number };
type Cizgi = { addLine(p: number[], ref?: any, kapali?: boolean): void; near(x: number,z: number,r: number): {d:number;x:number;z:number} | null };
type Veri = { coast: number[]; harbor: number[]; river: number[][]; pois: (Nokta & { n: string })[] };
export const tut = (a: number, min = 0, max = 1) => Math.max(min, Math.min(max,a));
export function model(o?: { kapi?: unknown; ad?: string }): Model {
  const a = o?.ad === 'minibus' || o?.ad === 'kamyonet' ? 'doblo' : o?.ad; // minibüs ve kamyonet, hafif ticarinin seslerini kullanır
  return a === 'golf' || a === 'clio' || a === 'doblo' ? a : 'toros';
}
export function zemin(yol?: {k?: string} | null, kenar = Infinity): Zemin {
  if (!yol) return kenar < 1.9 ? 'tas' : 'ot';
  return yol.k === 'parke' || yol.k === 'pave' ? 'tas' : yol.k === 'dirt' ? 'toprak' : 'asfalt';
}
function yakin(d:number, r:number) { const t = tut(1 - d / r); return t*t*(3 - 2*t); }
const uzak = (a:Nokta,b:Nokta) => Math.hypot(a.x-b.x,a.z-b.z);
export class Alan {
  private kiyi: Cizgi;
  private liman: Cizgi;
  private dere: Cizgi;
  private orman: Nokta;
  private iskele: Nokta;
  private merkez: Nokta;
  constructor(d:Veri, Indeks:new (c:number)=>Cizgi, private ocak: Nokta) {
    this.kiyi = new Indeks(120);
    this.kiyi.addLine(d.coast);
    this.liman = new Indeks(96);
    if (d.harbor.length >= 4) this.liman.addLine(d.harbor, 1, true);
    this.dere = new Indeks(80);
    this.dere.addLine(d.river.flatMap(p=>[p[0],p[1]]));
    const bul = (n:string,x:number,z:number) => d.pois.find(v=>v.n===n) ?? {x,z};
    this.orman = bul('Abana Kent Ormanı',798,309);
    this.iskele = bul('Abana Limanı',1139,-257);
    this.merkez = bul('Atatürk Heykeli',36,-15);
  }
  oku(p:Nokta, sagX:number, sagZ:number) {
    const {x,z} = p;
    const yon = (q:Nokta) => tut(((q.x-x)*sagX+(q.z-z)*sagZ)/Math.max(6,uzak(p,q)),-1,1);
    const k = this.kiyi.near(x,z,180) ?? this.kiyi.near(x,z,450) ?? this.kiyi.near(x,z,1040);
    const l = this.liman.near(x,z,185);
    const s = this.dere.near(x,z,85);
    // Harmason Köprüsü, ana dere verisinden ayrı bir yol.
    const kopru = {x:-672,z:158};
    const akarsu = s && s.d < uzak(p,kopru) ? s : kopru;
    const liman = l && l.d < uzak(p,this.iskele) ? l : this.iskele;
    const kahve = yakin(uzak(p,this.ocak),32);
    const orman = yakin(uzak(p,this.orman),345);
    const carsi = Math.max(yakin(uzak(p,this.merkez),187),yakin(uzak(p,{x:-59,z:26}),90));
    return { metre:k?.d ?? 1040, deniz:k ? yon(k)*.55 : 0,
      iskele:yakin(uzak(p,liman),185), iskelePan:yon(liman), orman,
      akarsu:yakin(uzak(p,akarsu),85), suPan:yon(akarsu),
      carsi,kahve,kahvePan:yon(this.ocak) };
  }
}
export type Bolge = ReturnType<Alan['oku']>;
export type TrafikSesi = {no:number;d:number;yan:number;v:number;model?:Model};
export class Gecis {
  private iz = new Map<number,{d:number;hiz:number}>();
  sec(l:TrafikSesi[],dt:number,n:number) {
    const yeni:typeof this.iz = new Map();
    const sec = l.filter(a=>a.d >= 0 && a.d < 60 && Number.isFinite(a.v+a.yan))
      .sort((a,b)=>a.d-b.d+(this.iz.has(b.no)?1.8:0)-(this.iz.has(a.no)?1.8:0)).slice(0,n);
    const sonuc = sec.map(a=>{
      const o=this.iz.get(a.no);
      // Kamera atlama, duraklama, ışınlanma ve araç değişiminde eski türevi yok say.
      const devam = o && dt >= .045 && dt < .26 && Math.abs(a.d-o.d) < 50*dt;
      const hiz = devam ? o.hiz + (tut((o.d-a.d)/dt,-38,38)-o.hiz)*(1-Math.exp(-dt/.095)) : 0;
      yeni.set(a.no,{d:a.d,hiz});
      return {...a, doppler:tut(343/(343-hiz),.91,1.105), hiz};
    });
    this.iz=yeni;
    return sonuc;
  }
  sifirla(){ this.iz.clear(); }
}
export const BUTCE = [
  {ses:12, arac:2, hz:20, bolge:4, katman:1, pcm:32},
  {ses:18, arac:3, hz:30, bolge:5, katman:2, pcm:38},
  {ses:24, arac:4, hz:30, bolge:6, katman:3, pcm:44},
];
export class SesKalitesi {
  seviye:number;
  private yavas=0;
  private iyi=0;
  private sabit?:number;
  constructor(private tavan=2){ this.seviye = tavan; }
  get butce(){return BUTCE[this.seviye];}
  sec(q?:number){ this.sabit=q; this.seviye=q==null ? this.tavan : tut(Math.round(q),0,2); this.iyi=this.yavas=0; }
  olc(fps:number) {
    if(this.sabit!=null || !Number.isFinite(fps) || fps<=0)return;
    this.yavas = fps<43 ? this.yavas+1 : 0;
    this.iyi = fps>55 ? this.iyi+1 : 0;
    if((fps<27 || this.yavas>=2) && this.seviye>0){ this.seviye--; this.yavas=this.iyi=0; }
    if(this.iyi>=10 && this.seviye<this.tavan){ this.seviye++; this.iyi=this.yavas=0; }
  }
}

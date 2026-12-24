// Dükkân tabelaları (varsayılan ve kullanıcının verdiği adlar) ile fotoğrafa göre çizilen özel vitrinlerin yerleri
import { rng } from './geo';
import type { Bina, DukkanKaydi } from './tipler';
export const GN = ['MARKET', 'FIRIN', 'MANAV', 'BERBER', 'KASAP', 'ÇAY OCAĞI', 'BALIKÇI', 'KIRTASİYE', 'LOKANTA', 'PASTANE', 'BAKKAL', 'TERZİ', 'KURUYEMİŞ', 'ÇİÇEKÇİ', 'HIRDAVAT', 'BÜFE'];
export const GC = ['#a51d24', '#7a4a1f', '#2f6d3a', '#1f3f73', '#8d1c1c', '#5b3a20', '#1a5f7d', '#53307a', '#9a3d14', '#a33a62', '#1d5a3b', '#3a3a3a', '#80510f', '#3d7a42', '#444c55', '#b0651a'];
export type OzelTur = 'celikbas' | 'kahve' | 'kahveyan';
// boy: vitrinin duvarda kapladığı uzunluk; bas: duvarın hangi ucunda durduğu (true = başı, caddeden bakınca sağ köşe)
export const OZEL: Record<OzelTur, { boy: number; bas: boolean }> = { celikbas: { boy: 8, bas: true }, kahve: { boy: 12.6, bas: false }, kahveyan: { boy: 10.2, bas: true } };
// bina anahtarı → vitrin ve duvarın başlangıç köşesinin sırası
export const OZEL_YER: Record<string, { tur: OzelTur; i: number }[]> = { '-150.1_-15.5': [{ tur: 'celikbas', i: 6 }], '-109_-36.2': [{ tur: 'kahve', i: 2 }, { tur: 'kahveyan', i: 4 }] };
export interface Ozel { tur: OzelTur; u0: number; u1: number; }
export function ozelBul(b: Bina, i: number, L: number): Ozel | null { const y = b.oz === 0 ? null : OZEL_YER[b.key || '']?.find(q => q.i === i); if (!y) return null; const { boy, bas } = OZEL[y.tur]; return L < boy + .4 ? null : { tur: y.tur, u0: bas ? 0 : L - boy, u1: bas ? boy : L }; }
// tabela ya da vitrin taşıyan duvar: (ax,az) başı, (dx,dz) yönü, (nx,nz) dışa bakan dik
export interface Duvar { x: number; z: number; ax: number; az: number; nx: number; nz: number; dx: number; dz: number; L: number; y: number; taban: number; s: number; i: number; key: string; ds: Record<string, DukkanKaydi>; genel: boolean; oz: Ozel | null; }
export interface Dukkan { sk: string; x: number; z: number; w: number; ad: string; renk: string; tente: boolean; tn: string; }
// özel vitrinlerin değiştirilebilen tente yazıları; kayıt anahtarı duvar_2
export const TENTE: Partial<Record<OzelTur, { ad: string; tn: string }>> = { celikbas: { ad: 'Fotoğraftaki dükkân', tn: 'ÇELİKBAŞ DEKORASYON VE NALBUR' }, kahve: { ad: 'Kıraathane', tn: '' } };
export const ozelKaydi = (s: Duvar): DukkanKaydi => s.ds[s.i + '_2'] || {};
export function dukkanlari(s: Duvar): Dukkan[] {
  if (!s.genel) return []; const no = Math.floor(rng(s.s)() * 16), w = Math.min(s.L / 2 - .15, 1.7), r: Dukkan[] = [];
  for (const q of s.L >= 7.4 ? [0, 1] : [0]) {
    const u = s.L / 2 + (s.L >= 7.4 ? (q ? 1 : -1) * s.L / 4 : 0), sk = s.i + '_' + q, d = s.ds[sk] || {}; if (s.oz && u + w > s.oz.u0 - .2 && u - w < s.oz.u1 + .2) continue;
    r.push({ sk, x: s.ax + s.dx * u, z: s.az + s.dz * u, w, ad: d.ad || GN[no], renk: d.r || GC[no], tente: d.t === undefined ? !!((s.s >> 2) % 3) : !!d.t, tn: d.tn || '' });
  } return r;
}

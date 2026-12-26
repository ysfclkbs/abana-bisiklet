// Dükkân tabelaları (varsayılan ve kullanıcının verdiği adlar) ile fotoğrafa göre çizilen özel vitrinlerin yerleri
import { rng } from './geo';
import type { Bina, DukkanKaydi } from './tipler';
import BOSLUK from './cadde.json';
export const GN = ['MARKET', 'FIRIN', 'MANAV', 'BERBER', 'KASAP', 'ÇAY OCAĞI', 'BALIKÇI', 'KIRTASİYE', 'LOKANTA', 'PASTANE', 'BAKKAL', 'TERZİ', 'KURUYEMİŞ', 'ÇİÇEKÇİ', 'HIRDAVAT', 'BÜFE'];
export const GC = ['#a51d24', '#7a4a1f', '#2f6d3a', '#1f3f73', '#8d1c1c', '#5b3a20', '#1a5f7d', '#53307a', '#9a3d14', '#a33a62', '#1d5a3b', '#3a3a3a', '#80510f', '#3d7a42', '#444c55', '#b0651a'];
export type OzelTur = 'celikbas' | 'kahve' | 'kahveyan' | 'carsi' | 'sira' | 'yorganci' | 'bufe' | 'yufka' | 'karsi' | 'hali' | 'sari' | 'yan' | 'arka' | 'belsol' | 'belara' | 'belsag' | 'belyan' | 'belek' | 'uzun' | 'balik' | 'balikkose' | 'balikyan' | 'muze' | 'muzeyan' | 'eski' | 'kizil' | 'kizilyan' | 'alcak' | 'kose' | 'sadirvan' | 'revak';
// ust: üst katların pencerelerini de vitrin çizer. pay: duvarda vitrinden artması gereken en az uzunluk (varsayılan 0,4). boy: vitrinin duvarda kapladığı uzunluk; bas: duvarın hangi ucunda durduğu (true = başı, caddeden bakınca sağ köşe)
export const OZEL: Record<OzelTur, { boy: number; bas: boolean; ust?: boolean; pay?: number }> = { celikbas: { boy: 8, bas: true }, kahve: { boy: 12.6, bas: false }, kahveyan: { boy: 10.2, bas: true }, carsi: { boy: 21.2, bas: false, ust: true }, sira: { boy: 18, bas: false }, yorganci: { boy: 15.2, bas: false }, bufe: { boy: 15.6, bas: false, ust: true, pay: 8 }, yufka: { boy: 14.4, bas: false, ust: true, pay: 0 }, karsi: { boy: 27.5, bas: false, ust: true, pay: 0 }, hali: { boy: 15, bas: false, ust: true, pay: 0 }, sari: { boy: 17.5, bas: false, ust: true, pay: 0 }, yan: { boy: 25, bas: false, ust: true, pay: 0 }, arka: { boy: 25, bas: false, ust: true, pay: 0 }, belsol: { boy: 9.1, bas: false, ust: true, pay: 0 }, belara: { boy: 4.6, bas: false, ust: true, pay: 0 }, belsag: { boy: 9.6, bas: false, ust: true, pay: 0 }, belyan: { boy: 14.2, bas: false, ust: true, pay: 0 }, belek: { boy: 13.6, bas: true, ust: true, pay: 0 }, uzun: { boy: 52.7, bas: false, ust: true, pay: 0 }, balik: { boy: 15.1, bas: false, pay: 0 }, balikkose: { boy: 2.82, bas: false, pay: 0 }, balikyan: { boy: 27.6, bas: false, pay: 0 }, muze: { boy: 11.9, bas: false, ust: true, pay: 0 }, muzeyan: { boy: 7.9, bas: false, ust: true, pay: 0 }, eski: { boy: 11.9, bas: false, ust: true, pay: 0 }, kizil: { boy: 11.9, bas: false, ust: true, pay: 0 }, kizilyan: { boy: 7.9, bas: false, ust: true, pay: 0 }, alcak: { boy: 11.4, bas: false, ust: true, pay: 0 }, kose: { boy: 11.7, bas: false, ust: true, pay: 0 }, sadirvan: { boy: 6, bas: false }, revak: { boy: 7, bas: true } };
// bina anahtarı → vitrin ve duvarın başlangıç köşesinin sırası
export const OZEL_YER: Record<string, { tur: OzelTur; i: number }[]> = { '-150.1_-15.5': [{ tur: 'celikbas', i: 6 }, { tur: 'bufe', i: 6 }], '-135.9_-12.5': [{ tur: 'yufka', i: 6 }], '-144.9_-50.5': [{ tur: 'karsi', i: 2 }], '-121.1_-9.7': [{ tur: 'hali', i: 6 }], '-90.7_-5.1': [{ tur: 'sari', i: 6 }, { tur: 'yan', i: 4 }], '-93.2_26.2': [{ tur: 'arka', i: 4 }], '-109_-36.2': [{ tur: 'kahve', i: 2 }, { tur: 'kahveyan', i: 4 }], n22: [{ tur: 'carsi', i: 4 }], n13: [{ tur: 'sira', i: 6 }], '37.1_31.3': [{ tur: 'yorganci', i: 4 }], '43.9_-21.8': [{ tur: 'belsol', i: 12 }, { tur: 'belara', i: 10 }, { tur: 'belsag', i: 8 }, { tur: 'belyan', i: 6 }], '74.1_-20': [{ tur: 'belek', i: 2 }], n25: [{ tur: 'uzun', i: 6 }], '1.1_59.2': [{ tur: 'balik', i: 12 }, { tur: 'balikkose', i: 10 }, { tur: 'balikyan', i: 8 }], n7: [{ tur: 'muze', i: 0 }, { tur: 'muzeyan', i: 6 }], n8: [{ tur: 'eski', i: 0 }], n9: [{ tur: 'kizil', i: 0 }, { tur: 'kizilyan', i: 2 }], '-5.7_1.2': [{ tur: 'alcak', i: 0 }], '-5.7_-9': [{ tur: 'kose', i: 6 }] };
/** duvarın kendisine dokunmadan önüne konan yapılar; boy: duvarın en az uzunluğu */
export const EK_YER: Record<string, { tur: OzelTur; i: number }[]> = { '32.4_59.9': [{ tur: 'sadirvan', i: 6 }, { tur: 'revak', i: 0 }] };
/** çatısını cephe parçasının çizdiği binalar: [kat sayısı, en, boy] */
const KENDI_CATI: Record<string, [number, number, number]> = { n7: [3, 12, 8] };
export const kendiCati = (b: Bina) => { const q = KENDI_CATI[b.key || ''], p = b.p; return !!q && b.oz !== 0 && b.f === q[0] && p.length === 8 && [0, 2].every(i => Math.abs(Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]) - q[i ? 2 : 1]) < .5); };
/** eskimiş kiremitlerin renk çarpanı */
export const CATI_RENK: Record<string, [number, number, number]> = { '32.4_59.9': [.66, .78, .9], '1.1_59.2': [.68, .62, .58], n8: [.66, .58, .52], n9: [.82, .7, .66] };
/** fotoğraftaki sıva rengi: kullanıcı renk seçmediyse */
export const BINA_RENK: Record<string, string> = { '-150.1_-15.5': '#d9c9ac', '-135.9_-12.5': '#a8a59d', '-144.9_-50.5': '#b7b7b3', '-121.1_-9.7': '#f1ddd0', '-90.7_-5.1': '#f3e4a0', '-93.2_26.2': '#f3e4a0', n25: '#f2f1ed', '1.1_59.2': '#e4e0d6', n7: '#f1efea', n8: '#75685a', n9: '#a4523f', '-5.7_1.2': '#f1f0ec' };
/** aynı üst katları kullanan cepheler */
const UST_ES: Partial<Record<OzelTur, OzelTur>> = { arka: 'yan' };
/** f. katta vitrinin duvarda açtığı boşluklar: [x0, x1, y0, y1], x caddeden bakınca vitrinin solundan, y 2,95 m'lik kata göre */
export const bosluk = (t: OzelTur, f: number): number[][] => { const l = (BOSLUK as Record<string, number[][][]>)[UST_ES[t] || t]; return l ? l[ustNo(f, l.length)] : []; };
export const ustNo = (f: number, n: number) => f <= n ? f - 1 : n < 2 ? 0 : n - 1 - (f - n) % 2;
export interface Ozel { tur: OzelTur; u0: number; u1: number; }
/** Duvardaki vitrinler, duvarın başından sonuna sıralı */
export function ozelBul(b: Bina, i: number, L: number): Ozel[] { if (b.oz === 0) return []; const r: Ozel[] = []; for (const y of OZEL_YER[b.key || ''] || []) { if (y.i !== i) continue; const { boy, bas, pay = .4 } = OZEL[y.tur]; if (L >= boy + pay) r.push({ tur: y.tur, u0: bas ? 0 : L - boy, u1: bas ? boy : L }); } return r.sort((a, c) => a.u0 - c.u0); }
// tabela ya da vitrin taşıyan duvar: (ax,az) başı, (dx,dz) yönü, (nx,nz) dışa bakan dik
export interface Duvar { x: number; z: number; ax: number; az: number; nx: number; nz: number; dx: number; dz: number; L: number; y: number; taban: number; s: number; i: number; key: string; ds: Record<string, DukkanKaydi>; genel: boolean; oz: Ozel | null; ozl?: Ozel[]; kat: number; fh: number; }
export interface Dukkan { sk: string; x: number; z: number; w: number; ad: string; renk: string; tente: boolean; tn: string; }
// özel vitrinlerin değiştirilebilen yazıları; kayıt anahtarı duvar_q (q 2'den başlar), x: caddeden bakınca soldan başlayarak kapladığı yer
export interface Yazi { q: number; ad: string; tn: string; x?: [number, number]; }
export const YAZI: Partial<Record<OzelTur, Yazi[]>> = {
  revak: [{ q: 2, ad: 'Revak levhası', tn: 'CAMİ' }],
  celikbas: [{ q: 2, ad: 'Fotoğraftaki dükkân: tente yazısı', tn: 'ÇELİKBAŞ DEKORASYON VE NALBUR' }], kahve: [{ q: 2, ad: 'Kıraathane: tente yazısı', tn: '' }],
  carsi: [{ q: 2, ad: 'Eczane tabelası', tn: 'ECZANE', x: [0, 8.2] }, { q: 3, ad: 'Manav tabelası', tn: 'MANAV', x: [8.2, 14.1] }, { q: 4, ad: 'Kafe tentesi', tn: '', x: [14.1, 22] }],
  sira: [{ q: 2, ad: 'Kuaför yazısı', tn: 'ERKEK KUAFÖRÜ', x: [0, 4] }, { q: 3, ad: 'Kırmızı dükkân tabelası', tn: 'ÇİĞ KÖFTE', x: [4, 7.7] }, { q: 4, ad: 'Mavi tabela', tn: 'TERZİ', x: [7.7, 11.3] }, { q: 5, ad: 'Mor tenteli kafe', tn: 'KAFE', x: [11.3, 19] }],
  bufe: [{ q: 3, ad: 'Büfe tabelası', tn: 'BÜFE', x: [10.4, 15.7] }, { q: 4, ad: 'Temsilcilik tabelası', tn: 'İLÇE BAŞKANLIĞI', x: [7, 10.4] }],
  yufka: [{ q: 2, ad: 'Yufkacı levhası', tn: 'YUFKACI', x: [6.4, 9.5] }, { q: 3, ad: 'Koyu tabela', tn: 'İNŞAAT', x: [1.9, 6.4] }],
  karsi: [{ q: 2, ad: 'Ahşap çıtalı tabela', tn: 'TEKNOLOJİ', x: [0, 11.5] }, { q: 3, ad: 'Mavi tente yazısı', tn: '', x: [11.5, 15.4] }, { q: 4, ad: 'Makyaj stüdyosu tabelası', tn: 'MAKYAJ STÜDYOSU', x: [15.4, 21.2] }],
  hali: [{ q: 2, ad: 'Şarküteri cam yazısı', tn: 'ŞARKÜTERİ', x: [0, 4.9] }, { q: 3, ad: 'Halıcı cam yazısı', tn: '', x: [6.2, 15.1] }],
  sari: [{ q: 2, ad: 'Köşe dükkânın yazısı', tn: '', x: [12.9, 17.6] }, { q: 3, ad: 'Orta dükkânın yazısı', tn: '', x: [9.3, 12.9] }],
  arka: [{ q: 2, ad: 'Mavi tabela', tn: 'TESİSAT', x: [4.9, 8.9] }, { q: 3, ad: 'Lacivert tabela', tn: 'ELEKTRİK', x: [12.6, 16.7] }],
  belsol: [{ q: 2, ad: 'Eczane tabelası', tn: 'ECZANE', x: [0, 7.4] }, { q: 3, ad: 'Duvardaki dikey yazı', tn: 'BELEDİYE', x: [7.4, 9.2] }],
  belsag: [{ q: 2, ad: 'Sundurma yazısı', tn: 'FAST FOOD KAFE', x: [3.4, 9.7] }, { q: 3, ad: 'Yeşil beyaz levha', tn: 'GENÇLİK MERKEZİ', x: [3.4, 9.7] }, { q: 4, ad: 'Balkondaki siyah afiş', tn: 'ÖĞRENCİ KOÇLUĞU', x: [0, 1.9] }, { q: 5, ad: 'Balkondaki pembe afiş', tn: 'NOTERLİK', x: [1.9, 3.4] }],
  belyan: [{ q: 2, ad: 'Soldaki kırmızı tabela', tn: 'EMLAK', x: [8.3, 11.2] }, { q: 3, ad: 'Sağdaki kırmızı tabela', tn: 'TERZİ', x: [11.2, 14.3] }],
  belek: [{ q: 2, ad: '1. dükkân tabelası', tn: 'KUAFÖR', x: [0, 3.4] }, { q: 3, ad: '2. dükkân tabelası', tn: 'TUHAFİYE', x: [3.4, 6.8] }, { q: 4, ad: '3. dükkân tabelası', tn: '', x: [6.8, 10.2] }, { q: 5, ad: '4. dükkân tabelası', tn: 'ÇEYİZ', x: [10.2, 13.7] }],
  uzun: ([['TURİZM', 0, 4.6], ['EMLAK', 4.6, 11.8], ['GİYİM', 11.8, 17.9], ['PİDE - ETLİ EKMEK', 17.9, 24.9], ['KASAP', 24.9, 31.5], ['ŞARKÜTERİ', 31.5, 38], ['SÜPERMARKET', 38, 44.4], ['İLETİŞİM', 44.4, 48.4], ['GİYİM', 48.4, 52.8]] as [string, number, number][]).map(([tn, a, b], i) => ({ q: i + 2, ad: `${i + 1}. dükkân tabelası`, tn, x: [a, b] as [number, number] })),
  balik: [{ q: 2, ad: 'Kafe tentesi', tn: 'KAFE', x: [0, 3.7] }, { q: 3, ad: 'Mavi tabela', tn: 'TÜP BAYİ', x: [3.7, 7.1] }, { q: 4, ad: 'Lokanta tabelası', tn: 'LOKANTA', x: [7.1, 11.2] }, { q: 5, ad: 'Balıkçı tabelası', tn: 'BALIKÇI', x: [11.2, 15.2] }, { q: 6, ad: 'Balıkçı tentesi', tn: 'TAZE BALIK', x: [11.2, 15.2] }],
  balikkose: [{ q: 2, ad: 'Köşedeki balıkçı tabelası', tn: 'BALIKÇI' }],
  balikyan: [{ q: 2, ad: 'Kırmızı tabela', tn: 'ÇAY OCAĞI', x: [10.7, 15.4] }, { q: 3, ad: 'Beyaz tabela', tn: 'NAKLİYAT', x: [15.4, 19] }, { q: 4, ad: 'Cam yazısı', tn: 'EMLAK', x: [19, 23] }],
  muze: [{ q: 2, ad: 'Kapı üstü levhası', tn: 'KENT MÜZESİ', x: [0, 6.6] }, { q: 3, ad: 'Balkondaki beyaz levha', tn: 'POLİKLİNİK', x: [6.6, 12] }], muzeyan: [{ q: 2, ad: 'Yan duvardaki levha', tn: 'KENT MÜZESİ' }],
  eski: [{ q: 2, ad: 'Kapı yazısı', tn: 'LOKAL' }], kizil: [{ q: 2, ad: 'Beyaz tabela', tn: 'EV YEMEKLERİ' }],
  alcak: [{ q: 2, ad: 'Soldaki ahşap tabela', tn: '', x: [0, 4.4] }, { q: 3, ad: 'Sağdaki ahşap tabela', tn: 'ÇİĞ KÖFTE', x: [4.4, 11.5] }],
  kose: [{ q: 2, ad: '1. tabela', tn: 'TELEFON', x: [0, 3.2] }, { q: 3, ad: '2. tabela', tn: 'BUTİK', x: [3.2, 6.4] }, { q: 4, ad: '3. tabela', tn: 'BÜFE', x: [6.4, 9.2] }, { q: 5, ad: 'Üst kattaki afiş', tn: 'SATILIK DAİRELER', x: [9.2, 11.8] }],
  yorganci: [{ q: 2, ad: 'Yeşil tabela', tn: 'YORGANCI', x: [6.4, 10.6] }, { q: 3, ad: 'Köşe dükkân tabelası', tn: 'BAKKAL', x: [10.6, 16] }],
};
export const yaziSk = (s: Duvar, y: Yazi) => s.i + '_' + y.q;
export const yazisi = (s: Duvar, q: number) => s.ds[s.i + '_' + q]?.tn || YAZI[s.oz!.tur]?.find(y => y.q === q)?.tn || '';
export const ozelKaydi = (s: Duvar): DukkanKaydi => s.ds[s.i + '_2'] || {};
export function dukkanlari(s: Duvar): Dukkan[] {
  if (!s.genel) return []; const no = Math.floor(rng(s.s)() * 16), w = Math.min(s.L / 2 - .15, 1.7), r: Dukkan[] = [];
  for (const q of s.L >= 7.4 ? [0, 1] : [0]) {
    const u = s.L / 2 + (s.L >= 7.4 ? (q ? 1 : -1) * s.L / 4 : 0), sk = s.i + '_' + q, d = s.ds[sk] || {}; if (s.ozl?.some(o => u + w > o.u0 - .2 && u - w < o.u1 + .2)) continue;
    r.push({ sk, x: s.ax + s.dx * u, z: s.az + s.dz * u, w, ad: d.ad || GN[no], renk: d.r || GC[no], tente: d.t === undefined ? !!((s.s >> 2) % 3) : !!d.t, tn: d.tn || '' });
  } return r;
}

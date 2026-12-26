// Çarşı caddesinin sahil tarafındaki sıra (giyimci, taş kaplı giyimci, su ürünleri ile el sanatları, yapı market, köşedeki kıraathane), yanındaki kırmızı gri apartman
// ve meydan çevresindeki üç köşe cephe. Sahibinin fotoğraflarına göre; işletme, apartman, marka ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/dizi.py
import * as T from 'three';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili, orgu } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye, cay } from './kahve';
import { ustKur, resim, esyaKoy, boyali, bayrak } from './cadde';
import { tabak, ilan } from './apartman';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D; type Tez = ReturnType<typeof tezgah>;
/** Uzun parçalar bölünür ki yakın/uzak seçimi duvar boyunca doğru olsun: [ek, orta x] */
const BOL: [string, number][] = [['a', 7], ['b', 22.6], ['c', 40.7]], BOLG: [string, number][] = [['a', 7.3], ['b', 21.8]];
export const RK = ['#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da', '#d9692a'], KUMAS = ['#2f4a6d', '#7a3340', '#4d5b45', '#b9a88a', '#2b2c30', '#c9c4ba', '#c4433f', '#d8b13a'];
export const derin = (y: number) => Math.max(1, Math.min(3.4, y - .1));
/** Saydam zemine tek satır yazı */
export const yazi = (renk: string, golge = '', kal = 800) => (c: C, w: number, h: number, s: string) => { c.clearRect(0, 0, w, h); if (!s) return; if (golge) ortala(c, s, w / 2 + h * .06, h * .6, h * .84, w * .94, golge, kal); ortala(c, s, w / 2, h * .54, h * .84, w * .94, renk, kal); };
/** Alt alta harfler; boşluk yarım aralık bırakır */
const dikey = (renk: string, golge: string) => (c: C, w: number, h: number, s: string) => { c.clearRect(0, 0, w, h); if (!s) return; const l = [...s], a = Math.min(w * 1.05, h / l.length); l.forEach((q, i) => { const y = a * (i + .55); ortala(c, q, w / 2 + a * .06, y + a * .06, a * .95, w, golge); ortala(c, q, w / 2, y, a * .95, w, renk); }); };
/** Askıda sıkışık duran giysiler */
export function askilik(t: Tez, x0: number, x1: number, z: number, y: number, r: () => number) { t.ic.push(kt(x0, x1, y, y + .03, z - .015, z + .015, '#4a4d50')); for (let q = x0 + .05; q < x1 - .06; q += .09) t.ic.push(kt(q, q + .06, y - .65 - r() * .3, y - .02, z - .2, z + .2, KUMAS[Math.floor(r() * 8)])); }
export function yigin(t: Tez, x0: number, x1: number, y: number, z: number, r: () => number, renk = RK, h = .22) { for (let x = x0; x < x1 - .1;) { const w = .09 + r() * .16; t.ic.push(kt(x, x + w, y, y + h * (.5 + r()), z - .14, z + .14, renk[Math.floor(r() * renk.length)])); x += w + .02; } }
export function mankenler(t: Tez, l: [string, number, number, number][]) { for (const [c, x, z, a] of l) { const m = new T.Mesh(orgu('dk_manken'), boyali(c)); m.position.set(x, .04, z); m.rotation.y = a; m.castShadow = m.receiveShadow = true; t.g.add(m); } }

/** Camdaki küçük resimler ve mankenler yalnız yakındayken çizilir: uzaktan seçilmezler */
export function yakinda(t: Tez, R = 38) {
  const M = new Map<number, T.Mesh[]>(); for (const o of t.g.children as T.Mesh[]) { if (!o.isMesh) continue; const g = o.geometry as T.PlaneGeometry, p = g.parameters, afis = g.type === 'PlaneGeometry' && !!(o.material as T.MeshStandardMaterial).map && p.width * p.height < 2.6; if (!afis && g !== orgu('dk_manken')) continue; const k = Math.floor(o.position.x / 13); M.get(k)?.push(o) ?? M.set(k, [o]); }
  for (const [k, l] of M) { const d = new T.LOD(), x = (k + .5) * 13, g = new T.Group(); g.position.x = -x; g.add(...l); d.position.x = x; d.addLevel(g, 0); d.addLevel(new T.Object3D(), R); t.g.add(d); }
}

/* ---- köşedeki kıraathaneden bej binaya kadar ---- */
export function dizi(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(511); for (const [e, x] of BOL) ikili(t.g, 'dk_dizi' + e, 40, 0, 1, x);
  // giyimci
  for (const [a, b, y] of [[.75, 2.35, .45], [3.9, 5.7, .45], [5.7, 6.8, .05], [6.8, 8.2, .45]]) t.pencere(a, b, y, 2.5);
  t.oda(.1, 8.4, 4.4, '#e6ddd0', '#a59684'); askilik(t, .4, 2.4, -2.6, 1.7, r); askilik(t, 4, 8.1, -3.4, 1.9, r); askilik(t, 4, 8.1, -3.9, 1.1, r); i.push(kt(4, 5.6, .05, .5, -.9, -.25, '#7a4a2c'), kt(6.9, 8.1, .05, .5, -.9, -.25, '#7a4a2c')); yigin(t, 4.05, 5.55, .5, -.5, r, KUMAS); mankenler(t, [['#d9d2c4', 4.3, -.6, .2], ['#2b9348', 7.5, -.6, -.2], ['#c4433f', 1.5, -.6, .1]]);
  t.levha(2, 5.25, 8.45, 3.02, 3.58, .146, yazi('#f7f6f2', 'rgba(5,8,12,.8)'), 220, true); t.levha(3, 5.5, 8.3, 1.97, 2.19, 1.768, yazi('#f1d9d6'), 220, true);
  // taş kaplı giyimci: solda reklam camı, açık kapıdan görünen kutular, sağda perdeli büyük cam
  t.pencere(12.5, 13.85, .05, 2.5); t.pencere(15.8, 19.4, .35, 2.5); t.oda(12.2, 15.6, 5, '#d8d3c8', '#8b8378', ['#efece4', '#26282c', '#b98d5c', '#8d3a30', '#33465f'], 512); for (let k = 0; k < 9; k++) i.push(kt(14.6, 15.1, .02 + k * .17, .17 + k * .17, -1.6 - (k % 3) * .04, -1.2, ['#2b2c30', '#c9a26a', '#efece4', '#d9692a'][k % 4])); askilik(t, 12.4, 14.2, -3.2, 1.75, r); mankenler(t, [['#23262d', 13.1, -.7, .15]]);
  resim(t, 15.86, 19.34, .41, 2.44, -.075, 256, 150, c => { const g = c.createLinearGradient(0, 0, 256, 150); g.addColorStop(0, '#8fa1a6'); g.addColorStop(.5, '#a9b7ba'); g.addColorStop(1, '#8a9ba0'); c.fillStyle = g; c.fillRect(0, 0, 256, 150); }, { roughness: .12, metalness: .15 });
  resim(t, 10.25, 11.75, .7, 2.1, -.055, 380, 355, c => { c.clearRect(0, 0, 380, 355); ortala(c, 'ERKEK GİYİM', 190, 120, 84, 340, '#e9e7e2'); ortala(c, 'AYAKKABI', 190, 200, 58, 300, '#c9c6bf', 600); c.fillStyle = 'rgba(233,231,226,.6)'; c.fillRect(110, 240, 160, 4); }, { transparent: true });
  t.levha(4, 13.1, 16.6, 2.47, 3.05, .136, yazi('#f0efec', 'rgba(5,8,10,.8)'), 220, true); resim(t, 13.35, 13.72, 1.5, 1.78, -.045, 128, 96, c => { c.fillStyle = '#f7f6f1'; c.fillRect(0, 0, 128, 96); c.fillStyle = 'rgba(40,40,44,.6)'; for (let k = 0; k < 4; k++) c.fillRect(16, 16 + k * 18, 96 - (k % 2) * 24, 7); });
  // su ürünleri tentesi, el sanatları vitrini: maketler, ahşap kutular, küçük oyuncaklar
  t.levha(5, 20.2, 23.7, 2.04, 2.34, 1.168, yazi('#2c4f8c'), 220, true); t.pencere(24.45, 27.55, .12, 2.5); t.oda(24.3, 27.7, 4, '#d9d5ca', '#a9a294', ['#c9a26a', '#8a5a34', '#e3c48f', '#b5463a', '#efe9da'], 513); i.push(kt(24.6, 25.4, .05, .75, -1.5, -.4, '#efe9da'), kt(26.4, 27.4, .05, .7, -1.3, -.35, '#c9a26a'), kt(26.3, 27.4, 1.2, 1.24, -1, -.5, '#8a5a34'), kt(26.3, 27.4, 1.75, 1.79, -1, -.5, '#8a5a34'));
  yigin(t, 26.45, 27.3, .7, -.7, r, ['#c9a26a', '#8a5a34', '#c4433f', '#2f6fb0', '#e8b02e'], .16); yigin(t, 26.35, 27.35, 1.24, -.75, r, ['#e3c48f', '#8a5a34', '#c4433f'], .2); for (const [x, y] of [[26.75, 1.79], [25, .75]]) i.push(kt(x - .22, x + .22, y + .02, y + .1, -.85, -.72, '#8d3a30'), kt(x - .008, x + .008, y + .1, y + .5, -.79, -.775, '#5b4a32'), kt(x - .16, x - .02, y + .14, y + .42, -.79, -.78, '#f1ead6'), kt(x + .02, x + .14, y + .14, y + .36, -.79, -.78, '#f1ead6'));
  t.levha(6, 24.62, 25.42, 1.5, 1.95, -.05, (c, w, h, s) => { c.fillStyle = '#26282b'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e9e6dc'; c.lineWidth = h * .025; c.strokeRect(h * .06, h * .06, w - h * .12, h * .88); if (s) { const l = s.split(' '), n = l.length; l.forEach((q, k) => ortala(c, q, w / 2, h * (.5 + (k - (n - 1) / 2) * .34), h * .32, w * .82, '#f1efe8')); } }, 260); resim(t, 26.5, 27.15, .2, .85, -.05, 130, 130, c => { c.fillStyle = '#cda66d'; c.fillRect(0, 0, 130, 130); c.fillStyle = 'rgba(50,34,20,.7)'; for (let k = 0; k < 5; k++) c.fillRect(18, 18 + k * 20, 92 - (k % 3) * 18, 7); });
  // yapı market
  for (const [a, b, y] of [[31.3, 34.6, .3], [34.8, 35.9, .05], [36.1, 38.3, .3]]) t.pencere(a, b, y, 2.5); t.oda(31.2, 38.4, 5, '#d9d5ca', '#8f887c', ['#c5241f', '#2f6fb0', '#e8e4da', '#e8b02e', '#3f8a4a', '#8d9092'], 514); for (const x of [31.6, 36.4]) { i.push(kt(x, x + 1.7, .9, .94, -1.3, -.4, '#c9ccce')); yigin(t, x + .05, x + 1.65, .35, -.8, r, RK, .4); yigin(t, x + .05, x + 1.65, .94, -.8, r, ['#e8e4da', '#8d9092', '#2f6fb0', '#c5241f'], .4); }
  t.levha(7, 32.05, 36.05, 2.7, 3.18, .146, (c, w, h, s) => { c.fillStyle = '#f7f5f1'; c.fillRect(0, 0, w, h); const l = ['#e8792c', '#d8412f', '#c22a3a', '#8a2f6e', '#4b3c93', '#2f63b0']; l.forEach((q, k) => { c.fillStyle = q; c.beginPath(); c.moveTo(w * (.02 + k * .1), h); c.lineTo(w * (.1 + k * .1), 0); c.lineTo(w * (.205 + k * .1), 0); c.lineTo(w * (.125 + k * .1), h); c.fill(); }); ortala(c, s, w * .32, h * .55, h * .84, w * .5, '#ffffff'); ortala(c, 'BOYA - HIRDAVAT', w * .85, h * .72, h * .26, w * .26, '#c8303a', 700); }, 230);
  { const d = resim(t, 36.19, 36.81, 2.69, 3.31, .305, 200, 200, c => { c.clearRect(0, 0, 200, 200); c.fillStyle = '#d8392f'; c.beginPath(); c.arc(100, 100, 92, 0, 7); c.fill(); ortala(c, 'BOYA', 100, 106, 74, 150, '#ffffff'); }, { transparent: true }); d.renderOrder = 4; }
  t.levha(8, 32.1, 35.1, 1.8, 2.04, 1.612, yazi('#77684f'), 220, true);
  // kıraathane: masalar, sandalyeler, çaylar
  for (const [a, b] of [[47.15, 47.95], [48.8, 49.6]]) t.pencere(a, b, .5, 2.1); t.pencere(47.95, 48.8, .1, 2.1); t.oda(40.2, 50, 6, '#c9d2b8', '#8d7a63'); i.push(kt(43.4, 45.6, 0, 1.05, -5.6, -5, '#7a4a2c'), kt(43.3, 45.7, 1.05, 1.1, -5.7, -4.9, '#c9b48e'), kt(43.6, 45.4, 1.5, 1.54, -5.9, -5.7, '#7a4a2c')); yigin(t, 43.65, 45.35, 1.54, -5.8, r, ['#efe9da', '#a3371a', '#c9c4b8'], .14);
  for (const [x, z] of [[41.4, -1.4], [43.5, -1.5], [45.7, -1.4], [48.9, -2.4], [42.4, -3.5], [46.3, -3.6]] as [number, number][]) { const M = new T.Matrix4().makeTranslation(x, 0, z), k = (l: any[]) => { for (const [g, c, m] of l) i.push([g, c, M.clone().multiply(m)]); }; k(masa(.8, .8, '#4d7a55')); k(cay(.2, .15)); k(cay(-.2, -.1)); k(sandalye(-.7, 0, Math.PI / 2, '#8a5a34')); k(sandalye(.7, 0, -Math.PI / 2, '#8a5a34')); }
  t.levha(9, 47.1, 49.65, 2.15, 2.69, .106, (c, w, h, s) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#dcc68c'); g.addColorStop(1, '#efe2b6'); c.fillStyle = g; c.fillRect(0, 0, w, h); if (s) { c.lineJoin = 'round'; c.lineWidth = h * .1; c.strokeStyle = '#fbf8ee'; c.font = `800 ${h * .58}px "Barlow Condensed","Arial Narrow",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText(s, w * .43, h * .53, w * .74); ortala(c, s, w * .43, h * .53, h * .58, w * .74, '#26357e'); } const x = w * .9, q = h * .3; c.fillStyle = '#b3341d'; c.beginPath(); c.moveTo(x - q * .5, h * .22); c.quadraticCurveTo(x - q * .1, h * .5, x - q * .42, h * .74); c.lineTo(x + q * .42, h * .74); c.quadraticCurveTo(x + q * .1, h * .5, x + q * .5, h * .22); c.fill(); c.fillStyle = '#f7f4ea'; c.beginPath(); c.ellipse(x, h * .79, q * .9, h * .06, 0, 0, 7); c.fill(); }, 260);
  const ap = t.levha(10, 41.66, 42.14, 4.0, 8.6, .03, dikey('#5d6063', 'rgba(30,32,34,.35)'), 170, true);
  yakinda(t); const u = ustKur(t.g, 'dizi', 4, BOL), cat = ikili(t.g, 'dk_dizicati', 95, 0, 1, 25);
  return { ...t.bitir(), ust(k, f) { u(k, f); cat.position.y = k * f; cat.visible = k === 5; ap.visible = k > 2; }, kutular: [[2.68, 3.62, .05, .3, 2], [9.9, 11.6, .6, .95, 1.1], [27.85, 28.55, 0, .5, 1.3], [31.3, 32.65, .1, .75, .7], [32.9, 34.4, .3, .95, 1.5], [41, 44, .15, .75, .95], [45, 45.6, .5, 1, .5]], x0: 0, x1: OZEL.dizi.boy, sag: null, derin, yuk: .172, yaya: 1.35 }; // kaldırım dar: önüne araba sığmaz
}

/* ---- kırmızı gri apartman ---- */
export function gri(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(611); for (const [e, x] of BOLG) ikili(t.g, 'dk_gri' + e, 40, 0, 1, x);
  // kafe: koyu zemin, ortada açık renk yol, sarkıt lambalar
  t.pencere(.6, 1.9, .05, 2.5); t.pencere(4.2, 5.7, .05, 2.5); t.pencere(6.7, 9.2, .3, 2.5); t.oda(.3, 9.3, 7, '#8b8680', '#3a322c'); i.push(kt(2.4, 3.6, .01, .015, -6.8, -.1, '#cfc4ae'), kt(5.6, 5.75, 0, 2.7, -7, -3, '#d9d5cc'), kt(6.4, 9, 0, 1.05, -5.4, -4.8, '#5a3a28'), kt(6.3, 9.1, 1.05, 1.1, -5.5, -4.7, '#c9b48e'), kt(2.6, 3.6, .2, 2.4, -6.99, -6.95, '#9fc48a')); yigin(t, 6.5, 8.9, 1.1, -5.1, r, ['#efe9da', '#26282c', '#b98d5c'], .2);
  for (let k = 0; k < 6; k++) { const x = 3.2 + (k % 3) * .35, y = 1.9 + (k % 2) * .22; i.push(kt(x - .004, x + .004, y, 2.7, -2.2, -2.19, '#c9a24a'), kt(x - .05, x + .05, y - .1, y, -2.25, -2.15, '#ffd98a')); }
  for (const [x, z] of [[1.3, -1.5], [1.3, -3.4], [4.7, -1.7], [4.7, -3.7], [7.4, -1.4], [8.6, -2.6]] as [number, number][]) { const M = new T.Matrix4().makeTranslation(x, 0, z), k = (l: any[]) => { for (const [g, c, m] of l) i.push([g, c, M.clone().multiply(m)]); }; k(masa(.7, .7, '#9a6b42')); k(sandalye(-.62, 0, Math.PI / 2, '#26282b')); k(sandalye(.62, 0, -Math.PI / 2, '#26282b')); }
  t.levha(2, 6.8, 9.1, 1.0, 1.24, -.05, (c, w, h, s) => { c.fillStyle = 'rgba(206,210,212,.55)'; c.fillRect(0, 0, w, h); for (const k of [.17, .5, .83]) ortala(c, s, w * k, h * .54, h * .74, w * .28, '#ffffff', 700); }, 260, true);
  for (const [x, z] of [[5.1, .75], [7.8, .75]]) { t.koy(x, z, [[new T.CylinderGeometry(.3, .3, .03, 20), '#e9e8e4', new T.Matrix4().makeTranslation(0, .74, 0)], kt(-.025, .025, 0, .73, -.025, .025, '#2b2c2e'), kt(-.2, .2, 0, .03, -.03, .03, '#2b2c2e'), kt(-.03, .03, 0, .03, -.2, .2, '#2b2c2e'), ...sandalye(-.62, 0, Math.PI / 2, '#1f2022'), ...sandalye(.62, 0, -Math.PI / 2, '#1f2022')]); }
  { const g = new T.Group(); for (const s of [-1, 1]) { const m = resim({ ...t, ek: (a: any, b: any) => { const q = new T.Mesh(a, b); g.add(q); return q; } } as Tez, -.3, .3, 0, .95, 0, 200, 316, c => { c.fillStyle = '#b5703a'; c.fillRect(0, 0, 200, 316); c.fillStyle = '#25282a'; c.fillRect(14, 14, 172, 280); if (s > 0) { ortala(c, 'KAHVE', 100, 52, 44, 150, '#f1efe8'); c.fillStyle = 'rgba(241,239,232,.75)'; for (let k = 0; k < 8; k++) c.fillRect(34, 92 + k * 23, 90 - (k % 3) * 16, 7), c.fillRect(146, 92 + k * 23, 22, 7); } }); m.rotation.set(-.22 * s, s > 0 ? 0 : Math.PI, 0); m.position.set(0, .48, .11 * s); (m.material as T.MeshStandardMaterial).side = T.DoubleSide; } t.g.add(g); t.mallar.push({ g, x: .1, z: 1.0 }); }
  // pideci: camda yemek resimleri, içeride tezgâh
  for (const [a, b, y] of [[11.4, 12.55, .5], [12.55, 13.7, .5], [14.75, 15.6, .05], [15.6, 16.45, .4], [16.95, 18.8, .5], [18.8, 20.65, .5]]) t.pencere(a, b, y, 2.5); t.oda(11.35, 14.6, 4.6, '#e8dcc6', '#a08a6c'); i.push(kt(12.4, 14.2, 0, 1.05, -2.6, -2, '#8a4522'), kt(12.3, 14.3, 1.05, 1.1, -2.7, -1.9, '#d9cdb4'), kt(11.5, 12.3, .9, 1.5, -1.4, -.9, '#dfe6ea'));
  t.levha(3, 11.46, 13.64, 2.03, 2.44, -.05, (c, w, h, s) => { c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .56, w * .9, '#c2262c'); }, 260); resim(t, 11.48, 12.48, .56, .98, -.05, 300, 126, tabak(612)); resim(t, 12.63, 13.62, .56, .98, -.05, 300, 126, tabak(613)); resim(t, 12.75, 13.4, 1.6, 1.9, -.05, 200, 92, c => { c.fillStyle = '#f3f1ea'; c.fillRect(0, 0, 200, 92); ortala(c, 'ETLİ EKMEK', 100, 50, 46, 184, '#c2262c'); });
  // dar dükkân: camında bayrak, içeride koliler
  t.oda(14.7, 16.5, 3.6, '#cfc8b8', '#8f887c'); for (let k = 0; k < 7; k++) i.push(kt(14.9 + (k % 3) * .42, 15.25 + (k % 3) * .42, .02 + Math.floor(k / 3) * .4, .4 + Math.floor(k / 3) * .4, -2.2, -1.8, k % 2 ? '#c9a26a' : '#b98d5c')); resim(t, 15.78, 16.32, .85, 1.85, -.045, 220, 400, bayrak(true));
  // elektronikçi
  t.oda(16.85, 20.75, 4.2, '#dedacf', '#a39b8c', ['#26282c', '#8d9092', '#e8e4da', '#2f6fb0', '#e8b02e'], 614); i.push(kt(17.1, 20.5, .05, .5, -.95, -.25, '#d8c39a')); yigin(t, 17.1, 20.4, .5, -.6, r, ['#26282c', '#efece4', '#8d9092', '#e8c42e', '#2f6fb0'], .3); i.push(kt(18.35, 18.65, .5, .82, -.42, -.25, '#f0c81e'), kt(18.42, 18.58, .58, .74, -.25, -.24, '#26282c')); for (const [x, y] of [[17.3, 1.5], [19.2, 1.45], [19.9, 1.6]]) i.push(kt(x, x + .6, y, y + .38, -1.2, -1.1, '#1b1d21'));
  t.levha(4, 17.1, 18.65, 1.45, 1.8, -.05, yazi('#58a5e0', 'rgba(20,40,80,.7)'), 240, true); t.levha(5, 20.93, 21.72, 2.54, 2.84, .046, (c, w, h, s) => { c.fillStyle = '#25272a'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .5, w * .86, '#e9e6dc'); }, 260);
  // hediyelik
  for (const [a, b] of [[22.6, 24.4], [24.7, 26.3], [27.3, 28.2]]) t.pencere(a, b, .45, 2.5); t.oda(22.5, 28.3, 4.4, '#e3d9c8', '#9c8f7c', ['#d8b13a', '#c4433f', '#e6ddcb', '#3b6fae', '#5e8c5a', '#7a3f6b'], 615); askilik(t, 24.8, 26.2, -2.4, 1.8, r); i.push(kt(22.8, 24.3, .05, .7, -1.2, -.4, '#efe9da')); yigin(t, 22.85, 24.2, .7, -.8, r, KUMAS, .3); mankenler(t, [['#e6ddcb', 24.95, -.6, .1], ['#cfe0dc', 25.4, -.55, -.1], ['#4fb0a5', 25.85, -.6, 0], ['#9fbce0', 27.7, -.55, -.2]]);
  t.levha(6, 24.35, 25.45, 2.98, 3.54, .09, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1b1c1f'; c.beginPath(); c.ellipse(w / 2, h / 2, w * .49, h * .48, 0, 0, 7); c.fill(); c.strokeStyle = '#e9e6dc'; c.lineWidth = h * .03; c.beginPath(); c.ellipse(w / 2, h / 2, w * .44, h * .42, 0, 0, 7); c.stroke(); ortala(c, s, w / 2, h * .53, h * .36, w * .76, '#f3f1ea'); }, 260, true);
  const ap = t.levha(7, 15.42, 15.86, 4.6, 8.7, .03, dikey('#d8333c', 'rgba(90,20,24,.4)'), 170, true);
  yakinda(t); const u = ustKur(t.g, 'gri', 3, BOLG), ek = ikili(t.g, 'dk_griek', 80, 0, 1, 14.5);
  return { ...t.bitir(), ust(k, f) { u(k, f); ek.position.y = k * f; ek.scale.y = f / 2.95; ek.visible = k === 4; ap.visible = k > 2; }, kutular: [[4.2, 6, .35, 1.1, .9], [6.9, 8.7, .35, 1.1, .9], [-.25, .45, .75, 1.25, 1], [22.5, 24.6, .2, .95, .7], [26.5, 27.3, .6, 1.3, .8], [27.35, 28.5, .55, 1, .8]], x0: 0, x1: OZEL.gri.boy, sag: null, derin, yuk: .172, yaya: 1.35 };
}

/* ---- uzun binanın caddeye bakan başı: deniz malzemeleri ---- */
export function uzunbas(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(711), DENIZ = ['#e8492f', '#f4d63a', '#2f7fc4', '#48c84f', '#e85f9a', '#f0ece2', '#1d1f24', '#f08a2f']; ikili(t.g, 'dk_uzunbas', 40, 0, 1, 6.3);
  for (const [a, b] of [[.42, 4.36], [4.61, 8.38], [8.63, 12.07]]) t.pencere(a, b, .8, 2.55); t.oda(4.35, 12.6, 5, '#ebe7dc', '#b3aa9b'); // soldaki camın arkası uzun yüzün köşe dükkânıdır
  for (const y of [.82, 1.2, 1.58]) { i.push(kt(.55, 4.2, y - .03, y, -.6, -.2, '#d9d6cd')); yigin(t, .6, 4.15, y, -.4, r, DENIZ, .24); } askilik(t, 4.7, 8.3, -1.3, 1.5, r); askilik(t, 4.7, 8.3, -2.6, 2.2, r); askilik(t, 8.7, 12, -1.4, 1.75, r); for (let x = 4.75; x < 8.2; x += .13) i.push(kt(x, x + .09, .55 + r() * .2, 1.4, -1.05, -.95, DENIZ[Math.floor(r() * 8)]));
  mankenler(t, [['#d86a86', -.45, .85, .5]]); t.koy(8.25, .95, [...sandalye(0, 0, 0, '#2f66c0')]);
  t.levha(2, 4.8, 8.2, 2.18, 2.48, -.05, yazi('#c8303a'), 220, true);
  yakinda(t); const u = ustKur(t.g, 'uzunbas', 2, [['', 6.3]]), sac = ikili(t.g, 'dk_uzunbassacak', 80, 0, 1, 6.3);
  return { ...t.bitir(), ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [[-1.45, 1.15, .35, 1.3, 1.2], [1.1, 2.65, .45, 1, 1], [8, 8.5, .7, 1.2, .5], [10, 12.2, .2, .65, .5]], x0: 0, x1: OZEL.uzunbas.boy, sag: null, derin, yuk: .27, yaya: 1.7, park: [{ x: 3.4, renk: 5, boya: 0xe8c81a }, { x: 9.6, renk: 5, boya: 0xe0b52a }] };
}

/* ---- beş katlı gri beyaz bina ---- */
export function bes(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(811); ikili(t.g, 'dk_bes', 40, 0, 1, 6.2);
  for (const [a, b, y] of [[2.25, 3.9, .4], [4.1, 5.5, .4], [5.9, 7.2, .05], [7.35, 9.6, .4], [9.8, 11.95, .4]]) t.pencere(a, b, y, 2.5); t.oda(.15, 5.7, 4.6, '#e9ecec', '#b9b5ab'); i.push(kt(2.3, 5.2, 0, .95, -2.6, -1.9, '#e4e6e6'), kt(2.3, 5.2, .95, 1.4, -2.5, -2, '#bcd0d6')); yigin(t, 2.4, 5.1, .97, -2.2, r, ['#e9b7a0', '#d98a7c', '#f1ead6'], .16);
  t.oda(5.8, 12.1, 4.6, '#e3d9c6', '#a08f7a', RK, 812); for (const [a, b] of [[7.45, 9.5], [9.9, 11.85]]) { i.push(kt(a, b, .05, .8, -.9, -.3, '#d9d5ca')); yigin(t, a + .05, b - .05, .8, -.6, r, RK, .4); }
  const pano = (ana: string, zem: string, alt: string) => (c: C, w: number, h: number, s: string) => { c.fillStyle = zem; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(80,140,60,.55)'; c.fillRect(0, h * .84, w, h * .16); ortala(c, s, w / 2, h * .36, h * .46, w * .86, ana); ortala(c, alt, w / 2, h * .69, h * .2, w * .8, '#3a5f8c', 700); };
  t.levha(2, .08, 1.92, 2.53, 3.07, .646, pano('#c8262c', '#f3f4f0', 'TAZE TAVUK'), 260); t.levha(3, 2.03, 3.87, 2.53, 3.07, .646, pano('#a3262c', '#cfe3ee', 'ŞARKÜTERİ VE SÜT ÜRÜNLERİ'), 260); t.levha(4, 3.98, 5.82, 2.53, 3.07, .646, pano('#c8262c', '#f3f4f0', 'GÜNLÜK ÜRÜN'), 260);
  resim(t, 2.32, 3.8, 1.2, 2.3, -.05, 300, 223, ilan(813, '#eef3f4', 3, 3)); resim(t, 4.2, 5.4, 1.3, 2.3, -.05, 260, 217, ilan(814, '#f4f1ea', 3, 3)); resim(t, 2.53, 3.07, .15, .9, 2.106, 160, 222, c => { c.fillStyle = '#e8e0ae'; c.fillRect(0, 0, 160, 222); ['MEŞE', 'MANGAL', 'KÖMÜRÜ'].forEach((q, k) => ortala(c, q, 80, 52 + k * 58, 50, 140, k ? '#2b2b2e' : '#a3262c')); });
  t.levha(5, 7.4, 11, 1.88, 2.1, 2.02, yazi('#f3e6e2'), 220, true);
  yakinda(t); const u = ustKur(t.g, 'bes', 4, [['', 6.2]]), cat = ikili(t.g, 'dk_bescati', 90, 0, 1, 6.2);
  return { ...t.bitir(), ust(k, f) { u(k, f); cat.position.y = k * f; cat.visible = k === 5; }, kutular: [[-.1, 2.3, 1.3, 1.95, 1], [2.5, 3.1, 2, 2.25, .9], [10.9, 12.8, .3, 1.1, 1.7]], x0: 0, x1: OZEL.bes.boy, sag: null, derin: () => 1.25, yuk: .172, yaya: 2.4 };
}

/* ---- şıngıl sundurmalı eski bina ---- */
export function insaat(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(911); ikili(t.g, 'dk_insaat', 40, 0, 1, 7.7);
  for (const [a, b, y] of [[.4, 1.5, .5], [1.5, 2.5, .05], [3, 5.4, .5], [5.4, 6.4, .05], [6.9, 9.5, .5], [10, 14.8, .5]]) t.pencere(a, b, y, 2.5); t.oda(.2, 9.7, 4.6, '#e3dfd4', '#a59c8d'); t.oda(9.9, 15.1, 4.6, '#cfc8ba', '#8f887c'); i.push(kt(3.4, 5, .7, .76, -2.6, -1.9, '#7a5232'), kt(3.5, 4.9, 0, .7, -2.5, -2, '#6b4326'), kt(7.2, 9, .7, .76, -2.6, -1.9, '#7a5232'), kt(7.3, 8.9, 0, .7, -2.5, -2, '#6b4326'), kt(10.4, 14.6, .05, 1.9, -1, -.95, '#c9b48e')); yigin(t, .6, 2.3, .9, -3, r, RK, .3);
  resim(t, 7, 7.75, 1.1, 1.9, -.05, 150, 160, ilan(912, '#f4f1ea', 2, 3)); resim(t, 3.1, 3.72, 1.1, 1.9, -.05, 124, 160, ilan(913, '#eef3f4', 2, 3));
  t.levha(2, 4.86, 8.84, 3.06, 3.7, .106, yazi('#d9c17a', 'rgba(70,52,16,.9)', 700), 220, true);
  t.levha(3, 12.05, 14.7, 1.35, 2.42, -.05, (c, w, h, s) => { c.fillStyle = '#efece2'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9b48e'; c.fillRect(w * .62, 0, w * .38, h); c.fillStyle = '#8a7a52'; for (const y of [.14, .5]) { c.beginPath(); c.moveTo(w * .66, h * y); c.lineTo(w * .92, h * y); c.lineTo(w * .96, h * (y + .13)); c.lineTo(w * .92, h * (y + .26)); c.lineTo(w * .66, h * (y + .26)); c.fill(); } const l = s.split(' '); l.forEach((q, k) => ortala(c, q, w * .31, h * (.5 + (k - (l.length - 1) / 2) * .3), h * .28, w * .54, '#6b5a34')); }, 240);
  yakinda(t); const u = ustKur(t.g, 'insaat', 4, [['', 7.7]]), cat = ikili(t.g, 'dk_insaatcati', 70, 0, 1, 7.7);
  return { ...t.bitir(), ust(k, f) { u(k, f); cat.position.y = k * f; }, kutular: [[0, .25, 1.35, 1.6, 2], [7.5, 7.7, 1.35, 1.6, 2], [15.15, 15.4, 1.35, 1.6, 2]], x0: 0, x1: OZEL.insaat.boy, sag: null, derin, yuk: .172, yaya: 1.7 };
}

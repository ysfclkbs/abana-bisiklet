// Uzun beyaz sıranın arka sokağa bakan yüzü (butik, köy ürünleri, kasap, etli ekmek, giyim) ile ucundaki dört katlı binanın iki yüzü ve beşik çatısı.
// Sahibinin fotoğraflarına göre; işletme, marka ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/arkasira.py
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye, cay } from './kahve';
import { ustKur, resim } from './cadde';
import { tabak, ilan } from './apartman';
import { RK, askilik, yigin, mankenler, yakinda, yazi, derin } from './dizi';
import * as T from 'three';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
/** Uzun parçalar bölünür ki yakın/uzak seçimi duvar boyunca doğru olsun: [ek, orta x] */
const BOL: [string, number][] = [['a', 8.5], ['b', 25.5], ['c', 42.5]];
/** önündeki döşemeyi giris.ts çizer */
const az = () => .06;

export function sirt(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(2021); for (const [e, x] of BOL) ikili(t.g, 'dk_sirt' + e, 40, 0, 1, x);
  // apartman girişleri: camın ardı loş
  for (const [a, b] of [[6, 7.1], [11.2, 12.4], [23.8, 24.8], [49.4, 50.4]]) { t.pencere(a, b, 1.08, 2.48); i.push(kt(a, b, .04, 2.5, -.62, -.58, '#4a4641'), kt(a + .2, b - .2, .04, 1.6, -.58, -.56, '#6b655c')); }
  // butik
  for (const [a, b, y] of [[.5, 2.3, .53], [2.3, 3.3, .27], [3.5, 5.4, .53]]) t.pencere(a, b, y, 2.48); t.oda(.3, 5.6, 4, '#e9e2d4', '#9a8468'); askilik(t, .6, 2.6, -2.8, 1.65, r); askilik(t, 3.4, 5.4, -2.2, 1.6, r); mankenler(t, [['#d98aa0', 1.2, -.6, .1], ['#e8b02e', 4.4, -.6, -.1]]);
  t.levha(2, .75, 5.15, 2.55, 2.95, .114, yazi('#8c1f33'), 220, true);
  // köy ürünleri: raflarda kavanozlar
  for (const [a, b, y] of [[17.6, 19.8, .58], [19.8, 20.8, .27], [20.8, 23, .58]]) t.pencere(a, b, y, 2.48); t.oda(17.4, 23.2, 4.2, '#e6e0cf', '#a08a68', RK, 2022); for (const [a, b] of [[17.7, 19.7], [20.9, 22.9]]) for (const y of [.6, 1.05, 1.5]) { i.push(kt(a, b, y - .03, y, -.7, -.3, '#a97f4c')); yigin(t, a + .04, b - .04, y, -.5, r, ['#c98a2e', '#a5392c', '#6f9247', '#e8d9a8', '#7a3f2a'], .26); }
  t.levha(3, 17.5, 23.1, 2.53, 2.99, .126, (c, w, h, s) => { c.clearRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .74, w * .8, '#fbf3cf'); for (const [x, k] of [[.05, '#d8432f'], [.95, '#e8a52e']] as [number, string][]) { c.fillStyle = k; c.beginPath(); c.arc(w * x, h * .56, h * .28, 0, 7); c.fill(); c.fillStyle = '#7fb35a'; c.fillRect(w * x - h * .04, h * .16, h * .08, h * .18); } }, 220, true);
  // kasap
  t.pencere(26.1, 28.6, .63, 2.48); t.oda(25.9, 29.95, 3.8, '#eceeed', '#c4bfb4'); i.push(kt(26.3, 28.4, 0, .75, -1.4, -.6, '#e9e9e6'), kt(26.3, 28.4, 1.2, 1.24, -1.4, -.75, '#c9ccce')); for (let k = 0; k < 9; k++) i.push(kt(26.35 + k * .225, 26.54 + k * .225, .75, .84 + r() * .06, -1.3, -.66, ['#b23a33', '#c96a5c', '#e2a08c'][k % 3])); i.push(kt(26.2, 29.6, 1.95, 1.99, -3.6, -3.5, '#8d9092')); for (let k = 0; k < 8; k++) i.push(kt(26.4 + k * .4, 26.62 + k * .4, 1.2 + r() * .3, 1.95, -3.6, -3.4, ['#b23a33', '#c96a5c', '#e6cbb4'][k % 3]));
  const et = tabak(2023); t.levha(4, 25.88, 31.52, 2.55, 2.99, .156, (c, w, h, s) => { c.clearRect(0, 0, w, h); const o = document.createElement('canvas'); o.width = 160; o.height = 100; et(o.getContext('2d')!); c.drawImage(o, h * .1, h * .06, h * 1.4, h * .88); c.drawImage(o, w - h * 1.5, h * .06, h * 1.4, h * .88); ortala(c, s, w / 2, h * .54, h * .72, w - h * 3.4, '#fdf6ea'); }, 220, true);
  // etli ekmek salonu
  for (const [a, b, y] of [[34.6, 37.2, .63], [37.6, 38.7, .27], [39, 41.6, .63]]) t.pencere(a, b, y, 2.48); t.oda(34.4, 41.9, 5, '#e3cfa8', '#8a6a48'); i.push(kt(35, 37.4, 0, 1.05, -4.4, -3.7, '#b5653a'), kt(35.6, 36.8, 1.05, 2.3, -4.9, -4.3, '#a5583a'), kt(35.95, 36.45, 1.2, 1.55, -4.32, -4.28, '#1d1613')); for (const [x, z] of [[35.4, -1.5], [40, -1.5], [41, -3.4], [39, -3.5]] as [number, number][]) { const M = new T.Matrix4().makeTranslation(x, 0, z); for (const [g, c, m] of [...masa(.8, .8, '#7a4a2c'), ...cay(.18, .1), ...sandalye(-.7, 0, Math.PI / 2, '#5e3a24'), ...sandalye(.7, 0, -Math.PI / 2, '#5e3a24')] as any[]) i.push([g, c, M.clone().multiply(m)]); }
  const tente = (c: C, w: number, h: number, s: string) => { c.fillStyle = '#7d2233'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .86, w * .9, '#fbf3e2'); }; t.levha(5, 34.32, 38.18, 2.15, 2.41, 1.516, tente, 240); t.levha(6, 38.37, 42.18, 2.15, 2.41, 1.516, tente, 240); t.koy(35.1, .7, [...sandalye(0, 0, 0, '#5e3a24')]); t.koy(40.6, .75, [...masa(.7, .7, '#7a4a2c'), ...sandalye(-.62, .05, Math.PI / 2, '#5e3a24'), ...sandalye(.6, 0, -Math.PI / 2, '#5e3a24')]);
  // giyim
  for (const [a, b, y] of [[43.1, 45.6, .33], [45.6, 46.7, .27], [46.7, 48.7, .33]]) t.pencere(a, b, y, 2.48); t.oda(42.8, 49, 4.6, '#efede8', '#a49c92'); askilik(t, 43.2, 45.4, -3.2, 1.65, r); askilik(t, 46.6, 48.6, -2.8, 1.6, r); mankenler(t, [['#26282c', 43.7, -.7, .1], ['#c9c4ba', 44.9, -.8, -.15]]); resim(t, 43.25, 43.7, .5, 1.1, -.05, 100, 128, ilan(2024, '#26282c', 2, 2));
  t.levha(7, 42.95, 48.75, 2.54, 3.08, .176, yazi('#f6f5f1'), 220, true);
  yakinda(t); const u = ustKur(t.g, 'sirt', 2, BOL), sac = ikili(t.g, 'dk_sirtsacak', 90, 0, 1, 25);
  return { ...t.bitir(), x0: 0, x1: OZEL.sirt.boy, sag: null, derin, yuk: .172, yaya: 1.7, ust(k, f) { u(k, f); sac.position.y = k * f; sac.visible = k === 3; }, kutular: [[17.75, 19.7, .28, .75, .6], [21.05, 23, .28, .75, .6], [35.8, 36.7, .1, .5, .8]] };
}

export function ucyan(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_ucyan', 40, 0, 1, 5.3); for (const [a, b] of [[.8, 1.9], [3.9, 5]]) { t.pencere(a, b, 1.08, 2.48); i.push(kt(a, b, .04, 2.5, -.62, -.58, '#4a4641')); } t.pencere(6.2, 8.3, .33, 2.48); t.pencere(8.3, 9.4, .05, 2.48); i.push(kt(6.2, 9.4, .04, 2.5, -.42, -.4, '#5c6a71')); for (let y = .4; y < 2.4; y += .12) i.push(kt(6.22, 8.28, y, y + .09, -.4, -.385, '#a9b4b8'));
  t.koy(8.3, .7, [...sandalye(0, 0, .2, '#c9c4ba')]); t.koy(9.2, .8, [...sandalye(0, 0, -.3, '#8a5a34')]);
  return { ...t.bitir(), ust: ustKur(t.g, 'ucyan', 3, [['', 5.3]]), kutular: [[6.3, 7.8, .33, .8, .85]], x0: 0, x1: OZEL.ucyan.boy, sag: null, derin: az, yuk: .172, yaya: 0 };
}
/** İlçe girişine bakan uç duvar ve beşik çatı */
export function uc(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_uc', 45, 0, 1, 5.3); for (const [a, b, y] of [[.5, 3.4, .28], [3.7, 6.6, .28], [6.9, 9, .28], [9, 10.2, .05]]) t.pencere(a, b, y, 2.48); t.oda(.3, 10.45, 3.4, '#dfe3e4', '#8f9496'); i.push(kt(4.2, 6.2, .72, .76, -2.4, -1.7, '#8a5a34'), kt(4.25, 4.3, 0, .72, -2.35, -1.75, '#4a4d50'), kt(6.1, 6.15, 0, .72, -2.35, -1.75, '#4a4d50'), kt(5, 5.5, .8, 1.12, -2.1, -2.07, '#1d1f22'), kt(7.2, 8.8, 0, 1.7, -3.35, -3, '#c9b48e')); for (const [x, z, a] of [[5.2, -2.7, 0], [1.4, -1.2, Math.PI / 2], [2.4, -1.2, -Math.PI / 2]] as [number, number, number][]) for (const q of sandalye(x, z, a, '#2f4f78')) i.push(q); resim(t, 1, 2.6, 1.2, 2.1, -3.38, 200, 112, c => { const g = c.createLinearGradient(0, 0, 0, 112); g.addColorStop(0, '#8fc0e0'); g.addColorStop(.55, '#dcecf2'); g.addColorStop(.56, '#2f7f9a'); g.addColorStop(1, '#4fa3b0'); c.fillStyle = g; c.fillRect(0, 0, 200, 112); });
  t.levha(2, 1.35, 9.05, 2.54, 2.96, .114, yazi('#27506e'), 200, true); const u = ustKur(t.g, 'uc', 3, [['', 5.3]]), cat = ikili(t.g, 'dk_uccati', 90, 0, 1, 5.3);
  return { ...t.bitir(), ust(k, f, der = 0) { u(k, f); cat.position.y = k * f; cat.scale.z = der / 10.66 || 1; cat.visible = der > 0; }, kutular: [], x0: 0, x1: OZEL.uc.boy, sag: null, derin: az, yuk: .172, yaya: 0 };
}

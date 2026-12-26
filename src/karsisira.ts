// Çarşı caddesinin kara tarafındaki sıra: köşedeki gri beyaz binanın uzun yüzü (kırtasiye, kasap, tüpçü, butik, kafe), turuncu karolu bina (yapı malzemesi, çiğ köfte), kiremit renkli bina (yapı market).
// Sahibinin fotoğraflarına göre; işletme, marka ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/karsisira.py
import * as T from 'three';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye, cay } from './kahve';
import { ustKur, resim } from './cadde';
import { tabak, ilan } from './apartman';
import { RK, askilik, yigin, mankenler, yakinda, yazi, derin } from './dizi';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
const taban = (tur: 'besyan' | 'besek' | 'turuncu' | 'kiremit') => ({ x0: 0, x1: OZEL[tur].boy, sag: null, derin, yuk: .172, yaya: 1.7 });
const LAF = ['#efece4', '#e8b02e', '#2f6fb0', '#c4433f', '#7a4fa0', '#3f8a4a', '#26282c', '#d98aa0'];
/** Sarı çınar yaprağı */
const yaprak = (c: C, x: number, y: number, r: number, a: number) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#ecc53a'; c.beginPath(); const n = [1, .45, .82, .38, .7, .3, .42]; for (let i = 0; i < 14; i++) { const k = i < 7 ? i : 13 - i, q = -Math.PI / 2 + (i < 7 ? 1 : -1) * k * .42, R = r * n[k]; c.lineTo(Math.cos(q) * R, Math.sin(q) * R); } c.fill(); c.strokeStyle = '#c99a22'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, -r * .8); c.lineTo(0, r * .75); c.stroke(); c.restore(); };

export function besyan(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(1021); ikili(t.g, 'dk_besyan', 40, 0, 1, 10);
  // kırtasiye ve market: camın hemen ardında dolu raflar
  for (const [a, b] of [[2.12, 5.98], [6.62, 8.88]]) t.pencere(a, b, .22, 2.48, -.045); t.oda(1.9, 9, 2.6, '#d9d2c0', '#9c917c');
  for (const [a, b] of [[2.2, 4], [4.12, 5.9], [6.7, 8.8]]) { for (const y of [.3, .72, 1.12, 1.5]) { i.push(kt(a, b, y - .03, y, -.62, -.2, '#a97f4c')); yigin(t, a + .03, b - .03, y, -.38, r, a > 6 ? ['#5f7fc4', '#efece4', '#7a4fa0', '#c4433f', '#8fb0d8'] : LAF, .3); } i.push(kt(a, b, 1.9, 1.93, -.62, -.2, '#a97f4c')); yigin(t, a + .05, b - .1, 1.93, -.4, r, ['#e3c48f', '#d9b27a', '#efece4', '#3a3c40'], .42); }
  // kasap: soğutmalı dolap, arkada tepsiler
  t.pencere(9.1, 11.2, .4, 2.48); t.pencere(11.35, 12.4, .05, 2.48); t.oda(9.02, 12.55, 4.4, '#eceeed', '#c4bfb4'); i.push(kt(9.3, 11, 0, .62, -1.5, -.7, '#e9e9e6'), kt(9.3, 11, .62, .66, -1.5, -.7, '#c9ccce'), kt(9.3, 11, .66, 1.15, -1.5, -1.46, '#dfe6ea'), kt(9.3, 11, 1.15, 1.19, -1.5, -.85, '#c9ccce')); for (let k = 0; k < 7; k++) i.push(kt(9.36 + k * .23, 9.55 + k * .23, .66, .74 + r() * .05, -1.4, -.76, ['#b23a33', '#c96a5c', '#e2a08c'][k % 3]));
  resim(t, 9.3, 11, .1, .58, -.69, 340, 96, tabak(1022)); i.push(kt(9.4, 12.2, 1.9, 1.94, -4.3, -4.2, '#8d9092')); for (let k = 0; k < 8; k++) i.push(kt(9.6 + k * .32, 9.78 + k * .32, 1.2 + r() * .3, 1.9, -4.28, -4.1, ['#b23a33', '#c96a5c', '#e6cbb4'][k % 3]));
  t.levha(2, 9.4, 10.95, 1.42, 1.86, -.05, yazi('#c8202a', 'rgba(255,255,255,.75)'), 240, true); resim(t, 11.55, 12.18, 1.25, 1.75, -.045, 160, 128, c => { c.clearRect(0, 0, 160, 128); c.fillStyle = 'rgba(112,72,160,.85)'; for (let k = 0; k < 5; k++) c.fillRect(10 + (k % 2) * 10, 12 + k * 22, 130 - (k % 3) * 26, 13); }, { transparent: true });
  // tüpçü
  t.pencere(12.75, 13.85, .05, 2.48); t.oda(12.6, 14.05, 3.4, '#d5dbe0', '#8f8c86'); for (let k = 0; k < 5; k++) t.ic.push([new T.CylinderGeometry(.15, .15, .5, 12), ['#c9ccce', '#4a78b8'][k % 2], new T.Matrix4().makeTranslation(12.95 + (k % 3) * .36, .28 + Math.floor(k / 3) * .55, -1.6)]);
  t.levha(3, 12.65, 14.02, 2.33, 2.87, .106, (c, w, h, s) => { c.fillStyle = '#eef1f5'; c.fillRect(0, 0, w, h); c.fillStyle = '#23407c'; c.beginPath(); c.moveTo(w * .4, h * .08); c.lineTo(w * .64, h * .2); c.lineTo(w * .55, h * .46); c.lineTo(w * .36, h * .4); c.fill(); c.fillStyle = '#d8432f'; c.beginPath(); c.moveTo(w * .4, h * .08); c.lineTo(w * .5, h * .26); c.lineTo(w * .36, h * .4); c.fill(); ortala(c, s, w / 2, h * .74, h * .36, w * .9, '#23407c'); }, 260);
  // butik
  t.pencere(15.6, 16.95, .16, 2.48); t.pencere(17.2, 19.6, .16, 2.48); t.oda(15.55, 19.8, 4.6, '#efede8', '#a49c92'); askilik(t, 15.8, 17, -3.6, 1.75, r); askilik(t, 17.6, 19.6, -2.6, 1.6, r); i.push(kt(17.5, 17.53, .02, 1.65, -2.2, -2.17, '#2b2c2e'), kt(18.9, 18.93, .02, 1.65, -2.2, -2.17, '#2b2c2e'), kt(17.5, 18.93, 1.62, 1.65, -2.2, -2.17, '#2b2c2e')); mankenler(t, [['#e0703a', 17.6, -.7, .1], ['#26282c', 18.7, -.9, -.2], ['#d9d2c4', 16.3, -.8, .15]]); resim(t, 16.05, 16.45, 1.5, 1.8, -4.55, 120, 90, ilan(1023, '#d9c9b0', 2, 1));
  t.levha(4, 17.13, 19.97, 2.45, 3.03, .54, (c, w, h, s) => { c.fillStyle = '#f5f4ee'; c.fillRect(0, 0, w, h); for (const [x, y, q, a] of [[.1, .5, .44, -.4], [.21, .62, .3, .5], [.82, .56, .4, .4], [.92, .42, .36, -.3], [.75, .74, .22, 1]]) yaprak(c, w * x, h * y, h * q, a); ortala(c, s, w / 2, h * .54, h * .56, w * .5, '#2b2a28', 700); }, 260);
  yakinda(t); const u = ustKur(t.g, 'besyan', 4, [['', 10]]);
  return { ...t.bitir(), ...taban('besyan'), ust: u, kutular: [[-.4, 1.85, .5, 1.05, 1.9], [12.5, 12.95, .3, .7, 1.2]], park: [{ x: 6.4, renk: 0, ticari: true }, { x: 13.4, renk: 2 }] };
}

export function besek(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(1121); ikili(t.g, 'dk_besek', 40, 0, 1, 5);
  t.pencere(3.85, 4.9, .92, 2.48); for (const [a, b] of [[6.45, 8.1], [8.1, 9.85]]) t.pencere(a, b, .78, 2.48); t.oda(2.2, 10, 6.4, '#b98d5c', '#6e5842'); i.push(kt(3.2, 4.85, 0, 1.05, -1.6, -1, '#b98d5c'), kt(3.1, 4.9, 1.05, 1.1, -1.7, -.9, '#4a2f1e'), kt(4.2, 4.45, 1.1, 1.45, -1.4, -1.15, '#c9ccce')); yigin(t, 2.6, 5, 1.5, -6.1, r, RK, .24); i.push(kt(2.5, 5.1, 1.46, 1.5, -6.3, -5.95, '#4a2f1e'), kt(6.8, 9.4, 1.2, 2.1, -6.38, -6.34, '#26282b'));
  for (const [x, z] of [[7, -1.4], [9, -1.6], [6.6, -3.6], [8.6, -4]] as [number, number][]) { const M = new T.Matrix4().makeTranslation(x, 0, z), k = (l: any[]) => { for (const [g, c, m] of l) i.push([g, c, M.clone().multiply(m)]); }; k(masa(.8, .8, '#8a5a34')); k(cay(.18, .1)); k(sandalye(-.7, 0, Math.PI / 2, '#d8b13a')); k(sandalye(.7, 0, -Math.PI / 2, '#d8b13a')); }
  // kaldırımdaki masalar: lacivert ve sarı sandalyeler
  const B = '#2f4f78', S = '#d9b45a'; t.koy(2.75, .72, [...sandalye(0, 0, Math.PI / 2, S)]); t.koy(7.6, .78, [...masa(1.1, .7, '#4a3a30'), ...cay(.25, .1), ...cay(-.3, -.1), ...sandalye(-.85, -.05, Math.PI / 2, B), ...sandalye(.85, 0, -Math.PI / 2, S)]); t.koy(9.3, .72, [...masa(.7, .7, '#4a3a30'), ...sandalye(-.62, .05, Math.PI / 2, S), ...sandalye(.6, 0, -Math.PI / 2, '#26282b')]); t.koy(6.35, .5, [...sandalye(0, 0, 0, B)]);
  t.levha(2, 7.2, 9.6, 1.95, 2.2, -.045, yazi('#f3f1ea', 'rgba(20,20,24,.5)'), 220, true); yakinda(t); const u = ustKur(t.g, 'besek', 4, [['', 5]]), cat = ikili(t.g, 'dk_besekcati', 90, 0, 1, 5);
  return { ...t.bitir(), ...taban('besek'), ust(k, f) { u(k, f); cat.position.y = k * f; cat.visible = k === 5; }, kutular: [[2.45, 3.05, .4, 1.05, .9], [6.05, 6.65, .2, .8, .9], [6.45, 9.95, .35, 1.2, .9]], park: [{ x: 5.4, renk: 6 }] };
}

export function turuncu(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(1221); ikili(t.g, 'dk_turuncu', 40, 0, 1, 5);
  // yapı malzemesi: karo örnekleri, lavabo
  t.pencere(.5, 3.6, .48, 2.48); t.pencere(3.9, 5, .05, 2.48); t.oda(.2, 5.2, 4.8, '#e6e3da', '#b9b3a6'); for (let k = 0; k < 7; k++) i.push(kt(.65 + k * .42, 1.02 + k * .42, .05, .75 + (k % 3) * .3, -.75 - (k % 2) * .5, -.7 - (k % 2) * .5, ['#d9cdb8', '#8a7a68', '#efece4', '#5f6f7d', '#c9a886', '#3a3c40', '#b8c4c4'][k])); i.push(kt(3.95, 4.5, .7, .84, -4.6, -4.1, '#f7f7f4'), kt(4.15, 4.3, 0, .7, -4.5, -4.3, '#f7f7f4'), kt(3.8, 4.7, 1.2, 2, -4.77, -4.74, '#b9c9d0')); yigin(t, .5, 3.4, .02, -3.4, r, ['#d9cdb8', '#efece4', '#8a7a68', '#c9a26a'], .9);
  resim(t, .56, 2.02, 2.02, 2.44, -.052, 256, 74, c => { const g = c.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, '#9fb6c4'); g.addColorStop(1, '#d9dee0'); c.fillStyle = g; c.fillRect(0, 0, 256, 74); }); resim(t, 2.08, 3.54, 2.02, 2.44, -.052, 256, 74, c => { for (let k = 0; k < 9; k++) { c.fillStyle = ['#c4433f', '#e8b02e', '#3f8a4a', '#2f6fb0', '#7a4fa0'][k % 5]; c.beginPath(); c.moveTo(256, 74); c.arc(256, 74, 250, Math.PI + k * .175, Math.PI + (k + 1) * .175); c.fill(); } }); resim(t, 4, 4.9, 2.02, 2.44, -.052, 190, 88, c => { c.fillStyle = '#cfd5d8'; c.fillRect(0, 0, 190, 88); ortala(c, 'HER TÜRLÜ', 95, 24, 24, 170, '#4a5358', 700); ortala(c, 'TADİLAT YAPILIR', 95, 58, 26, 176, '#4a5358', 700); });
  t.levha(2, .7, 5.15, 2.56, 3.02, .146, yazi('#f3f2ee', 'rgba(0,0,0,.6)'), 220, true); resim(t, .2, .62, 2.58, 3, .146, 100, 100, c => { c.clearRect(0, 0, 100, 100); c.strokeStyle = '#f3f2ee'; c.lineWidth = 7; c.beginPath(); c.arc(50, 50, 40, 0, 7); c.stroke(); c.beginPath(); c.moveTo(22, 58); c.lineTo(50, 28); c.lineTo(78, 58); c.moveTo(32, 54); c.lineTo(32, 74); c.lineTo(68, 74); c.lineTo(68, 54); c.stroke(); }, { transparent: true });
  // çiğ köfteci ve pilavcı
  t.pencere(5.4, 6.5, .33, 2.48); t.pencere(6.5, 7.6, .05, 2.48); t.pencere(7.85, 9.15, .33, 2.48); t.oda(5.2, 9.4, 4.2, '#c9352f', '#8f887c'); i.push(kt(5.5, 9, 0, 1, -2.6, -2, '#26282b'), kt(5.4, 9.1, 1, 1.05, -2.7, -1.9, '#d9d4c8'), kt(5.7, 7, 1.05, 1.35, -2.5, -2.1, '#c9d6da'), kt(5.4, 9.2, 1.8, 2.4, -4.18, -4.14, '#f3efe6'));
  for (const [a, b, s] of [[5.5, 6.42, 1231], [7.95, 9.05, 1232]] as [number, number, number][]) resim(t, a, b, 1.9, 2.42, -.052, 220, 120, c => { c.fillStyle = '#e8e2d4'; c.fillRect(0, 0, 220, 120); const q = rng(s); c.fillStyle = '#c9a878'; c.fillRect(0, 88, 220, 32); c.fillStyle = '#f7f1df'; c.beginPath(); c.ellipse(110, 82, 84, 56, 0, Math.PI, 0); c.fill(); for (let k = 0; k < 240; k++) { const a1 = Math.PI * (1 + q()), R = q(); c.fillStyle = ['#e6d3a4', '#fffaf0', '#d9b878'][k % 3]; c.fillRect(110 + Math.cos(a1) * 80 * R, 82 + Math.sin(a1) * 52 * R, 5, 2); } c.fillStyle = '#fbfaf6'; c.beginPath(); c.ellipse(110, 86, 100, 12, 0, 0, 7); c.fill(); });
  resim(t, 6.62, 7.48, 1.92, 2.42, -.052, 200, 116, c => { c.fillStyle = '#c4242c'; c.fillRect(0, 0, 200, 116); tabak(1233)(Object.assign(c)); c.fillStyle = 'rgba(196,36,44,.55)'; c.fillRect(0, 0, 200, 116); ortala(c, 'ACILI', 100, 58, 56, 170, '#fff4e0'); }); resim(t, 5.75, 6.2, 1.2, 1.55, -.05, 128, 100, c => { c.clearRect(0, 0, 128, 100); c.fillStyle = '#d8242c'; c.beginPath(); c.ellipse(64, 50, 62, 48, 0, 0, 7); c.fill(); ortala(c, 'PAKET', 64, 34, 30, 96, '#fff'); ortala(c, 'SERVİS', 64, 66, 30, 100, '#fff'); }, { transparent: true }); for (const [a, s] of [[5.62, 1234], [8.2, 1235]]) resim(t, a, a + .4, .62, 1.12, -.05, 100, 124, ilan(s, '#26282c', 2, 2));
  t.levha(3, 5.4, 7.3, 2.56, 3.06, .146, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#ffe9c4'; c.lineWidth = h * .035; c.beginPath(); c.arc(h * .5, h * .5, h * .36, 0, 7); c.stroke(); c.fillStyle = '#ffe9c4'; c.beginPath(); c.ellipse(h * .5, h * .52, h * .2, h * .12, -.5, 0, 7); c.fill(); ortala(c, s, h + (w - h) / 2, h * .54, h * .56, (w - h) * .92, '#fff6e6'); }, 240, true); t.levha(4, 7.45, 9.35, 2.56, 3.06, .146, yazi('#f3f1ea'), 240, true);
  yakinda(t); const u = ustKur(t.g, 'turuncu', 4, [['', 5]]), cat = ikili(t.g, 'dk_turuncucati', 90, 0, 1, 5);
  return { ...t.bitir(), ...taban('turuncu'), ust(k, f) { u(k, f); cat.position.y = k * f; cat.visible = k === 5; }, kutular: [[.6, 1.6, .2, .6, .6]], park: [{ x: 6.6, renk: 5 }] };
}

export function kiremit(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(1321); ikili(t.g, 'dk_kiremit', 40, 0, 1, 4.2);
  t.pencere(2.7, 4.3, .43, 2.48); t.pencere(5.85, 8.1, .43, 2.48); t.oda(2.6, 8.2, 5, '#d9d5ca', '#8f887c', RK, 1322); for (const [a, b] of [[2.8, 4.2], [5.95, 8]]) { i.push(kt(a, b, .4, .44, -.9, -.2, '#b9bcbe'), kt(a, b, 1.1, 1.13, -.9, -.4, '#b9bcbe')); yigin(t, a, b, .44, -.5, r, RK, .42); yigin(t, a, b, 1.13, -.6, r, ['#efece4', '#e8b02e', '#8d9092', '#c4433f'], .4); } i.push(kt(5.3, 7.4, 0, 1, -3.4, -2.8, '#7a4a2c'), kt(5.2, 7.5, 1, 1.05, -3.5, -2.7, '#c9b48e'));
  t.levha(2, 1.54, 2.56, 2.46, 2.98, .106, (c, w, h, s) => { c.clearRect(0, 0, w, h); const l = s.split(' '), n = l.length; l.forEach((q, k) => ortala(c, q, w / 2, h * (.52 + (k - (n - 1) / 2) * .42), h * (n > 1 ? .4 : .56), w * .92, '#fbfbf8')); }, 260, true);
  t.levha(2, 2.06, 2.64, .8, 2.15, .546, (c, w, h, s) => { c.clearRect(0, 0, w, h); ortala(c, s, w / 2, h * .1, h * .1, w * .92, '#fbfbf8'); ['HIRDAVAT', 'BOYA', 'ELEKTRİK', 'SU TESİSATI', 'KİLİT', 'BAHÇE'].forEach((q, k) => ortala(c, q, w / 2, h * (.26 + k * .115), h * .075, w * .86, '#eaf3fb', 700)); }, 260, true);
  yakinda(t); const u = ustKur(t.g, 'kiremit', 4, [['', 4.2]]), cat = ikili(t.g, 'dk_kiremitcati', 90, 0, 1, 4.2);
  return { ...t.bitir(), ...taban('kiremit'), ust(k, f) { u(k, f); cat.position.y = k * f; cat.visible = k === 5; }, kutular: [[2.02, 2.68, .45, .6, 2], [2.8, 4.1, .35, 1, .5], [6.2, 8.15, .3, .95, .8]] };
}

// Otopark cebinin arkasındaki iki apartmanın cadde yüzü: kahverengi gri bantlı apartman (kasap, fırın, giriş, yapı dükkânı, dondurma salonu)
// ve söveli beyaz apartman (inşaat bürosu, tuğla vitrin, emlak, elektrik, yetkili servis, butik). Sahibinin fotoğraflarına göre; işletme, apartman,
// marka ve kişi adı, telefon numarası yoktur. Sonda kavşaktaki açık gri köşe apartmanı, balkonlu komşusu ve aralarındaki toprak otopark vardır (yerleri: src/apt-yer.ts). Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/apt.py
import * as T from 'three';
import type { Dunya } from './tipler';
import { rng, clamp } from './geo';
import { OZEL } from './tabela';
import { dizi, ikili, ORTAK2 } from './parca';
import { at } from './esya';
import { doku, dokuMat } from './cephe';
import { ALAN, aptIci, aptYer } from './apt-yer';
import { tezgah, ortala } from './carsi';
import { kt } from './kahve';
import { ustKur, resim, esyaKoy } from './cadde';
import { tabak, ilan } from './apartman';
import { RK, askilik, yigin, mankenler, yakinda, yazi } from './dizi';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
/** Uzun parçalar bölünür ki yakın/uzak seçimi duvar boyunca doğru olsun: [ek, orta x] */
const BOLB: [string, number][] = [['a', 5.8], ['b', 16.9]], BOLW: [string, number][] = [['a', 7.2], ['b', 21.8]];
/** önündeki kaldırımı ve otopark cebini giris.ts çizer */
const az = () => .06;
const rozet = (c: C, s: string, x: number, y: number, w: number, h: number, zemin: string, renk: string) => { c.fillStyle = zemin; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fill(); ortala(c, s, x, y + h * .06, h * .8, w * .86, renk, 700); };
const ekmekler = (tohum: number) => (c: C) => { const { width: W, height: H } = c.canvas, r = rng(tohum); c.fillStyle = '#e6c14a'; c.fillRect(0, 0, W, H); for (let k = 0; k * H * 1.05 < W; k++) { const x = H * (.55 + k * 1.05), y = H * .52, g = c.createRadialGradient(x - H * .1, y - H * .12, 0, x, y, H * .46); g.addColorStop(0, '#f0c680'); g.addColorStop(1, '#a9662a'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, H * .46, H * (k % 3 ? .4 : .22), k % 3 ? 0 : -.5, 0, 7); c.fill(); c.strokeStyle = 'rgba(110,60,20,.55)'; c.lineWidth = H * .035; for (let j = -1; j < 2; j++) { c.beginPath(); c.moveTo(x + j * H * .2 - H * .1, y - H * .16); c.lineTo(x + j * H * .2 + H * (.04 + r() * .08), y + H * .16); c.stroke(); } } };

export function boz(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(3001); for (const [e, x] of BOLB) ikili(t.g, 'dk_boz' + e, 40, 0, 1, x);
  // kasap
  for (const [a, b, y] of [[.55, 1.55, .33], [1.55, 2.75, .27], [3.05, 7.05, .38]]) t.pencere(a, b, y, 2.48); t.oda(.2, 7.2, 4, '#e6e8e8', '#b9b5ab'); i.push(kt(3.3, 6.7, 0, .8, -2, -1.1, '#e9e9e6'), kt(3.3, 6.7, 1.24, 1.28, -2, -1.2, '#c9ccce'), kt(.6, 6.9, 1.98, 2.02, -3.75, -3.65, '#8d9092')); for (let k = 0; k < 14; k++) i.push(kt(3.36 + k * .24, 3.56 + k * .24, .8, .9 + r() * .06, -1.9, -1.16, ['#b23a33', '#c96a5c', '#e2a08c'][k % 3])); for (let k = 0; k < 13; k++) i.push(kt(.75 + k * .47, 1.0 + k * .47, 1.1 + r() * .35, 1.98, -3.8, -3.55, ['#b23a33', '#c96a5c', '#e6cbb4'][k % 3]));
  t.levha(2, .12, 7.28, 2.05, 2.73, .312, (c, w, h, s) => {
    c.fillStyle = '#121315'; c.fillRect(0, 0, w, h); const [a, ...b] = s.split(' '), T_ = '#f39a25'; if (b.length) { ortala(c, a, w * .22, h * .37, h * .52, w * .36, T_); ortala(c, b.join(' '), w * .78, h * .37, h * .52, w * .36, T_); } else if (s) { ortala(c, s, w * .22, h * .37, h * .52, w * .36, T_); ortala(c, 'ŞARKÜTERİ', w * .78, h * .37, h * .52, w * .36, T_); }
    ['ET', 'TAVUK'].forEach((q, k) => rozet(c, q, w * (.13 + k * .17), h * .8, w * .14, h * .22, '#efece6', '#1b1c1e')); ['SAKAT', 'ŞARKÜTERİ'].forEach((q, k) => rozet(c, q, w * (.7 + k * .17), h * .8, w * .15, h * .22, '#efece6', '#1b1c1e'));
    // ortada sığır başı çizimli yuvarlak rozet
    const x = w / 2, y = h * .5, R = h * .47; c.fillStyle = '#f7f3ea'; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.fillStyle = T_; c.beginPath(); c.arc(x, y, R * .88, 0, 7); c.fill(); c.fillStyle = '#1b1c1e'; c.beginPath(); c.ellipse(x, y + R * .12, R * .3, R * .46, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x - R * .4, y - R * .12, R * .2, R * .1, .3, 0, 7); c.ellipse(x + R * .4, y - R * .12, R * .2, R * .1, -.3, 0, 7); c.fill(); c.lineWidth = R * .1; c.strokeStyle = '#1b1c1e'; c.beginPath(); c.arc(x, y - R * .58, R * .36, .25, Math.PI - .25); c.stroke(); c.fillStyle = '#f7f3ea'; c.beginPath(); c.ellipse(x, y + R * .42, R * .2, R * .13, 0, 0, 7); c.fill();
  }, 230);
  esyaKoy(t, 'dk_boga', 5.2, .55); esyaKoy(t, 'dk_ebis', 6.05, .92, .06);
  // fırın
  t.pencere(7.65, 10.3, .28, 2.48); t.pencere(10.3, 11.35, .27, 2.48); t.oda(7.5, 11.6, 4, '#eadcc0', '#a08a68', ['#c98a3e', '#d9a052', '#b8752e', '#e3c48f'], 3002); i.push(kt(8, 10.2, 0, 1, -2.4, -1.8, '#8a5a34'));
  for (const [y0, y1, q] of [[.3, .56, 1], [1.84, 2.02, 2]]) resim(t, 7.72, 10.24, y0, y1, -.05, 512, Math.round(512 * (y1 - y0) / 2.52), ekmekler(3003 + q));
  t.levha(3, 7.42, 11.93, 2.05, 2.73, .352, (c, w, h, s) => { c.fillStyle = '#17181a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8582e'; c.beginPath(); c.ellipse(w * .13, h * .5, w * .095, h * .4, 0, 0, 7); c.fill(); c.strokeStyle = '#f7f3ea'; c.lineWidth = h * .03; c.beginPath(); c.ellipse(w * .13, h * .5, w * .085, h * .34, 0, 0, 7); c.stroke(); ortala(c, 'TAZE', w * .13, h * .4, h * .24, w * .14, '#ffffff'); ortala(c, 'her gün', w * .13, h * .64, h * .18, w * .14, '#ffffff', 600); ortala(c, s, w * .62, h * .54, h * .62, w * .7, '#f0713a'); }, 230);
  resim(t, 11.44, 11.7, .2, 1.94, .062, 64, 428, c => { c.fillStyle = '#9aa3a3'; c.fillRect(0, 0, 64, 428); [...'FIRIN'].forEach((q, k) => ortala(c, q, 32, 50 + k * 82, 66, 56, '#e8752e')); });
  // camlı kapı, apartman girişi: camın ardı loş
  t.pencere(11.95, 13.35, .06, 2.48); t.pencere(13.85, 15.15, .75, 2.05); i.push(kt(11.9, 13.4, 0, 2.5, -1.2, -1.16, '#7c7870'), kt(13.8, 15.2, 0, 2.5, -1.2, -1.16, '#5b554d'), kt(14.1, 14.9, .02, 1.9, -1.15, -1.12, '#8a7f70')); t.levha(4, 13.98, 15.02, 2.1, 2.4, -.024, (c, w, h, s) => { c.fillStyle = '#3a2f24'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .5, w * .86, '#cdb98a'); }, 260);
  // yapı ve doğalgaz dükkânı: camda ürün afişi, içeride boyalar
  t.pencere(15.65, 16.65, .33, 2.48); t.pencere(16.65, 17.7, .27, 2.48); t.oda(15.6, 17.8, 3.6, '#e3dfd4', '#8f887c', RK, 3004); const afis = (y: number) => (c: C, w: number, h: number, s: string) => { c.fillStyle = '#f4f3ef'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * y, h * .6, w * .88, '#c4242c'); };
  t.levha(5, 16.72, 17.63, 2.08, 2.44, -.05, afis(.54), 260); t.levha(6, 15.72, 16.58, 2.08, 2.44, -.05, afis(.54), 260); resim(t, 15.75, 16.55, .5, 1.9, -.05, 220, 385, c => { c.fillStyle = 'rgba(244,243,239,.94)'; c.fillRect(0, 0, 220, 385); c.fillStyle = '#c8102e'; c.fillRect(70, 18, 80, 54); c.fillStyle = '#fff'; c.beginPath(); c.arc(104, 45, 15, 0, 7); c.fill(); c.fillStyle = '#c8102e'; c.beginPath(); c.arc(109, 45, 12, 0, 7); c.fill(); ['BOYA', 'ALÇIPAN', 'SU TESİSATI', 'KOMBİ', 'PETEK', 'FAYANS', 'TADİLAT'].forEach((q, k) => ortala(c, q, 110, 100 + k * 32, 25, 190, '#c4242c', 700)); c.fillStyle = '#d9d6cd'; c.fillRect(30, 330, 60, 40); c.fillStyle = '#e8b02e'; c.fillRect(120, 322, 52, 48); });
  // dondurma salonu: boydan beyaz perdeler, köşede dik yan tabela
  t.pencere(18.35, 21.75, .15, 2.48); t.oda(18, 21.95, 4.4, '#e3cfa8', '#a49c8c'); for (let x = 18.95; x < 21.7; x += .11) i.push(kt(x, x + .1, .1, 1.8, -.34 - (Math.round(x * 9) % 2) * .04, -.3, ['#f2f0ea', '#e2dfd6'][Math.round(x * 9) % 2])); i.push(kt(18.4, 18.9, .06, 1.05, -.7, -.3, '#f2f0ea')); resim(t, 18.4, 18.85, .55, 1.9, -.05, 100, 300, c => { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, 100, 300); const o = document.createElement('canvas'); o.width = 100; o.height = 80; [11, 12, 13].forEach((k, j) => { tabak(k)(o.getContext('2d')!); c.drawImage(o, 0, 10 + j * 96); }); });
  { const son = (c: C, w: number, h: number, s: string) => { c.fillStyle = '#f4f5f5'; c.fillRect(0, 0, w, h); const l = s.split(' '); l.forEach((q, k) => ortala(c, q, w / 2, h * (k + .6) / (l.length + .2), h * .82 / (l.length + .2), w * .88, k % 2 ? '#c4242c' : '#2f63b0')); }; for (const yon of [1, -1]) { const o = t.levha(7, 21.33, 22.17, 1.79, 2.56, 0, son, 240); o.position.set(21.75 + yon * .056, 2.175, .505); o.rotation.y = yon * Math.PI / 2; } }
  yakinda(t); const u = ustKur(t.g, 'boz', 4, BOLB), sac = ikili(t.g, 'dk_bozsacak', 95, 0, 1, 11);
  return { ...t.bitir(), x0: 0, x1: OZEL.boz.boy, sag: null, derin: az, yuk: .172, yaya: 1.15, ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [[4, 6.1, .25, .85, 1.3], [5.3, 6.9, .75, 1.05, 1], [11.95, 13.25, .25, .6, .9], [.08, .48, .1, .48, .65], [7.0, 7.4, .1, .48, .65]] };
}

export function beyazapt(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(3101); for (const [e, x] of BOLW) ikili(t.g, 'dk_beyazapt' + e, 40, 0, 1, x);
  // inşaat bürosu ve tuğla desenli vitrin
  t.pencere(1.75, 2.9, 2.06, 2.48); t.pencere(3.1, 4.2, .27, 2.48); t.oda(1.6, 4.3, 3.4, '#d9d5ca', '#8f887c'); i.push(kt(2.0, 2.9, 0, .75, -1.9, -1.4, '#8a5a34'));
  t.pencere(4.6, 8.2, .33, 2.48); t.oda(4.5, 8.3, 3, '#cfd2d0', '#8f9496'); i.push(kt(4.65, 8.15, 0, 1.14, -.24, -.2, '#e9e6de')); resim(t, 4.75, 8.05, 1.2, 1.9, -.05, 512, 108, c => { c.clearRect(0, 0, 512, 108); ortala(c, 'PROJE · TAAHHÜT', 256, 38, 46, 460, '#e9eef2', 700); ortala(c, 'KAZI · DOLGU · YIKIM', 256, 82, 30, 420, '#e9eef2', 600); }, { transparent: true });
  t.levha(2, 2.34, 6.16, 2.15, 2.6, .308, (c, w, h, s) => { c.fillStyle = '#17181b'; c.fillRect(0, 0, w, h); const [a, b] = s.split(' · '); c.strokeStyle = '#f4f5f5'; c.lineWidth = h * .1; c.beginPath(); c.moveTo(w * .05, h * .78); c.lineTo(w * .085, h * .24); c.lineTo(w * .115, h * .62); c.lineTo(w * .145, h * .24); c.stroke(); c.strokeStyle = '#2f7fd0'; c.beginPath(); c.moveTo(w * .15, h * .24); c.lineTo(w * .185, h * .78); c.stroke(); if (b) { ortala(c, a, w * .42, h * .54, h * .72, w * .38, '#f4f5f5'); ortala(c, b, w * .79, h * .54, h * .62, w * .32, '#5aa7ea'); } else ortala(c, s, w * .6, h * .54, h * .74, w * .7, '#f4f5f5'); }, 240);
  // demir kapı, emlakçının beyaz kapısı
  t.pencere(8.85, 10.05, 1.02, 2.48); i.push(kt(8.8, 10.1, .02, 2.5, -.7, -.66, '#4a4038')); t.pencere(10.45, 11.55, .27, 2.48); t.pencere(11.65, 12.3, .28, 2.48); t.oda(10.35, 12.45, 3, '#dfe2e2', '#8f9496'); i.push(kt(10.5, 12.3, .1, 1.9, -.5, -.46, '#c9d3d6'));
  t.levha(3, 10.56, 11.44, .8, 1.85, -.05, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.fillStyle = '#2f63b0'; c.beginPath(); c.moveTo(w * .2, h * .3); c.lineTo(w * .5, h * .08); c.lineTo(w * .8, h * .3); c.lineTo(w * .72, h * .3); c.lineTo(w * .5, h * .15); c.lineTo(w * .28, h * .3); c.fill(); ortala(c, s, w / 2, h * .5, h * .26, w * .92, '#d2332f'); ortala(c, 'DANIŞMANLIK', w / 2, h * .74, h * .14, w * .88, '#2f63b0', 700); }, 260, true);
  resim(t, 11.7, 12.25, .5, 1.95, -.05, 110, 290, c => { c.clearRect(0, 0, 110, 290); ['1+1', '2+1', '3+1', '4+1'].forEach((q, k) => ortala(c, q, 55, 40 + k * 70, 50, 96, '#d2332f')); }, { transparent: true });
  // emlakçı: ilan kartları
  t.pencere(12.85, 13.85, 2.06, 2.48); t.pencere(13.85, 16.75, .95, 2.48); t.oda(12.7, 17, 3.8, '#e6e0d0', '#9a8468'); i.push(kt(14.2, 15.8, 0, .76, -2.4, -1.7, '#8a5a34'));
  t.levha(4, 14.35, 16.25, 1.98, 2.44, -.05, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.fillStyle = '#d2332f'; c.beginPath(); c.moveTo(w * .3, h * .36); c.lineTo(w * .5, h * .03); c.lineTo(w * .7, h * .36); c.lineTo(w * .63, h * .36); c.lineTo(w * .5, h * .15); c.lineTo(w * .37, h * .36); c.fill(); ortala(c, s, w / 2, h * .69, h * .6, w * .9, '#d2332f'); }, 230, true);
  resim(t, 13.95, 16.65, 1.02, 1.95, -.05, 640, 220, c => { c.clearRect(0, 0, 640, 220); const K = ['#f1c93a', '#f6f4ee', '#8fc0e6', '#f6f4ee', '#f1c93a', '#bfe08f']; for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) { const X = 6 + x * 79, Y = 6 + y * 54; c.fillStyle = K[(x + y * 3) % 6]; c.fillRect(X, Y, 72, 46); c.fillStyle = ['#7f9a6a', '#a58a6a', '#6a8aa5'][(x * 2 + y) % 3]; c.fillRect(X + 4, Y + 12, 32, 28); c.fillStyle = '#d2332f'; c.fillRect(X + 4, Y + 3, 64, 6); c.fillStyle = 'rgba(40,40,44,.55)'; for (let q = 0; q < 3; q++) c.fillRect(X + 40, Y + 14 + q * 9, 26 - q * 5, 4); } });
  resim(t, 13.95, 15.0, .14, .86, -.012, 210, 144, c => { c.fillStyle = '#d2332f'; c.fillRect(0, 0, 210, 144); ['SATILIK', 'KİRALIK', 'DAİRE · ARSA'].forEach((q, k) => ortala(c, q, 105, 26 + k * 46, 38, 190, '#ffffff')); });
  // elektrikçi: raflarda kutular, önünde uydu çanağı ve jeneratörler
  t.pencere(17.5, 20.5, .33, 2.48); t.pencere(20.5, 21.65, .27, 2.48); t.oda(17.3, 21.9, 4, '#5a5d60', '#6f6c66', ['#efece4', '#2f6fb0', '#e8b02e', '#c9c4ba', '#3b3e42'], 3102); i.push(kt(17.6, 20.3, .85, .89, -.9, -.35, '#c9ccce')); yigin(t, 17.65, 20.25, .37, -.6, r, ['#efece4', '#c9a26a', '#2f6fb0', '#d9d6cd'], .34); yigin(t, 17.65, 20.25, .89, -.6, r, ['#efece4', '#c9a26a', '#26282c', '#e8792c'], .3); for (let x = 17.8; x < 20.3; x += .32) i.push(kt(x, x + .02, 1.7 + r() * .2, 2.4, -.61, -.59, '#26282c'), kt(x - .06, x + .08, 1.55, 1.75, -.66, -.54, ['#f3e3a8', '#efece4', '#d9a052'][Math.floor(r() * 3)]));
  t.levha(5, 17.27, 21.73, 2.05, 2.73, .312, (c, w, h, s) => { c.fillStyle = '#1d1e20'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8792c'; for (const x of [0, .935]) for (let k = 0; k < 2; k++) c.fillRect(w * x, h * (.1 + k * .2), w * .065, h * .12); ortala(c, s, w / 2, h * .34, h * .56, w * .82, '#f0862f'); const l = ['PROJE', 'TESİSAT', 'KAMERA']; l.forEach((q, k) => ortala(c, q, w * (.2 + k * .3), h * .8, h * .32, w * .27, k === 1 ? '#f0862f' : '#f4f5f5')); }, 230);
  t.koy(17.35, .42, [kt(-.32, .32, .3, .92, .02, .05, '#e4e2dc'), kt(-.26, .26, .24, .98, .02, .05, '#e4e2dc'), kt(-.02, .02, 0, .6, -.06, .02, '#6d7173'), kt(-.2, .2, 0, .03, -.15, .1, '#6d7173')]); for (const [x, c] of [[18.5, '#e8b02e'], [19.35, '#2b2d30']] as [number, string][]) t.koy(x, .5, [kt(-.36, .36, .08, .62, -.24, .24, c), kt(-.3, .02, .2, .5, .24, .25, '#1d1f22'), kt(.08, .3, .3, .5, .24, .26, '#c9ccce'), kt(-.38, .38, .62, .66, -.26, .26, '#3b3e42'), ...[-.3, .24].map(q => kt(q, q + .07, 0, .1, -.22, .22, '#1d1f22'))]);
  // yetkili servis
  t.pencere(22.3, 24.1, .33, 2.48); i.push(kt(22.2, 24.2, 0, 2.5, -1.4, -1.36, '#5f7480')); resim(t, 22.36, 24.04, .4, 1.95, -.05, 336, 310, c => { const g = c.createLinearGradient(0, 0, 0, 310); g.addColorStop(0, '#5a8db4'); g.addColorStop(1, '#a8c4d6'); c.fillStyle = g; c.fillRect(0, 0, 336, 310); ortala(c, 'KOMBİ · KLİMA', 168, 90, 54, 310, '#143f78'); ortala(c, 'BAKIM ONARIM', 168, 150, 38, 290, '#143f78', 700); c.fillStyle = '#e9eef0'; c.fillRect(50, 200, 90, 96); c.fillRect(170, 214, 120, 60); c.fillStyle = '#8d9a9f'; c.fillRect(66, 272, 58, 8); c.fillRect(182, 256, 96, 7); });
  t.levha(6, 21.9, 25.35, 2.07, 2.67, .252, (c, w, h, s) => { c.fillStyle = '#f7f8f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f6fc0'; c.beginPath(); c.arc(w * .1, h * .5, h * .34, 0, 7); c.fill(); c.fillStyle = '#f7f8f8'; c.beginPath(); c.moveTo(w * .1, h * .22); c.bezierCurveTo(w * .06, h * .5, w * .065, h * .74, w * .1, h * .74); c.bezierCurveTo(w * .135, h * .74, w * .14, h * .5, w * .1, h * .22); c.fill(); ortala(c, s, w * .58, h * .54, h * .62, w * .74, '#1f63b0'); }, 230);
  t.pencere(24.45, 25.5, 1.02, 2.48); i.push(kt(24.4, 25.6, .02, 2.5, -.7, -.66, '#4a4038'));
  // butik
  for (const [a, b] of [[25.95, 27.35], [27.35, 28.45], [28.45, 29]]) t.pencere(a, b, .28, 2.48); t.oda(25.85, 29.1, 4, '#efede8', '#a49c92'); askilik(t, 26, 28.9, -3, 1.65, r); mankenler(t, [['#d98aa0', 26.3, -.55, .1], ['#26282c', 26.95, -.65, -.1]]); resim(t, 27.5, 28.3, 1.35, 1.75, -.05, 160, 80, c => { c.clearRect(0, 0, 160, 80); ortala(c, 'İNDİRİM', 80, 42, 46, 150, '#d2332f'); }, { transparent: true });
  t.levha(7, 25.66, 29.09, 2.06, 2.72, .272, yazi('#f4f3ef'), 220, true); resim(t, 11.68, 12.27, .3, .48, -.05, 60, 18, ilan(3103, '#f4f3ef', 3, 1));
  // büronun önündeki tuğlalar
  t.koy(.95, .4, [kt(-.3, .1, 0, .5, -.16, .16, '#e4e2dc'), kt(.14, .4, 0, .2, -.14, .14, '#b5603f'), kt(.16, .42, .2, .4, -.13, .15, '#a8563a')]);
  yakinda(t); const u = ustKur(t.g, 'beyazapt', 4, BOLW), sac = ikili(t.g, 'dk_beyazaptsacak', 95, 0, 1, 14.6);
  return { ...t.bitir(), x0: 0, x1: OZEL.beyazapt.boy, sag: null, derin: az, yuk: .172, yaya: 1.1, ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [[.65, 1.35, .22, .56, .5], [17, 17.7, .3, .5, 1], [18.1, 19.75, .24, .76, .7], [20.4, 21.75, 0, .3, .01], [24.35, 25.6, 0, .56, .01], [27.25, 28.55, 0, .84, .01]] };
}

/** önündeki kaldırımla duvar arasını doldurur; kaldırım bunun üstünde kalır */
const doldur = (y: number) => Math.max(.4, Math.min(2.4, y - .1)), BOLK: [string, number][] = [['a', 6.4], ['b', 18.6]];
const kose = (t: ReturnType<typeof tezgah>, L: number[][], alt = .5) => { for (const [a, b, k] of L) t.pencere(a, b, k ? .27 : alt + .03, 2.48); };
/** Kavşaktaki köşe apartmanının cadde yüzü: lokanta, kuaför, giriş, emlakçı, büro */
export function koseapt(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(3201); for (const [e, x] of BOLK) ikili(t.g, 'dk_koseapt' + e, 40, 0, 1, x);
  // lokanta: tezgâh, masalar, camda yemek resimleri
  kose(t, [[.35, 3], [3, 4.05, 1], [4.05, 6.3]]); t.oda(.2, 6.5, 4, '#efe3cc', '#a58c68'); i.push(kt(.6, 5.4, 0, 1, -3.2, -2.5, '#b23a33'), kt(.6, 5.4, 1, 1.04, -3.25, -2.45, '#d9d6cd')); for (const x of [1.2, 2.3, 5.1]) i.push(kt(x - .38, x + .38, .7, .74, -1.5, -.8, '#c98a3e'), kt(x - .05, x + .05, 0, .7, -1.2, -1.1, '#3b3e42'), kt(x - .2, x + .2, .42, .46, -.7, -.35, '#7a4a34'), kt(x - .2, x + .2, .46, .9, -.38, -.34, '#7a4a34'));
  resim(t, .45, 1.55, .62, 1.9, -.05, 200, 233, c => { c.fillStyle = '#c9252c'; c.fillRect(0, 0, 200, 233); const o = document.createElement('canvas'); o.width = 100; o.height = 80; [21, 22, 23, 24].forEach((k, j) => { tabak(k)(o.getContext('2d')!); c.drawImage(o, 4 + (j % 2) * 98, 44 + (j >> 1) * 92, 94, 84); }); ortala(c, 'GÜNÜN MENÜSÜ', 100, 23, 24, 184, '#ffffff'); });
  t.levha(2, .19, 6.41, 2.1, 2.74, .252, (c, w, h, s) => { c.fillStyle = '#c9252c'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f3ef'; c.fillRect(w * .52, 0, w * .48, h); ortala(c, s, w * .26, h * .54, h * .72, w * .46, '#ffffff'); ortala(c, 'IZGARA · PİDE', w * .76, h * .36, h * .4, w * .42, '#c9252c'); ortala(c, 'ÇORBA · KAHVALTI', w * .76, h * .76, h * .28, w * .42, '#26282c', 700); }, 230);
  // kuaför: aynalar ve koltuklar
  kose(t, [[6.95, 9.55], [9.55, 10.6, 1], [10.6, 12.5]]); t.oda(6.75, 12.65, 3.8, '#e9e6de', '#6b6762'); for (const x of [7.6, 9, 10.6, 11.9]) i.push(kt(x - .4, x + .4, .95, 2.1, -3.72, -3.68, '#b9cbd2'), kt(x - .45, x + .45, .8, .86, -3.7, -3.35, '#3a3d40'), kt(x - .28, x + .28, .45, .58, -2.9, -2.35, '#1d1e20'), kt(x - .28, x + .28, .58, 1.15, -2.42, -2.32, '#1d1e20'), kt(x - .05, x + .05, 0, .45, -2.7, -2.6, '#a9adaf'));
  t.levha(3, 6.78, 12.62, 2.15, 2.68, .272, (c, w, h, s) => { c.fillStyle = '#141416'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b25a'; c.lineWidth = h * .05; c.beginPath(); c.arc(w * .075, h * .68, h * .13, 0, 7); c.arc(w * .125, h * .68, h * .13, 0, 7); c.moveTo(w * .083, h * .56); c.lineTo(w * .13, h * .12); c.moveTo(w * .117, h * .56); c.lineTo(w * .07, h * .12); c.stroke(); ortala(c, s, w * .57, h * .39, h * .7, w * .74, '#d8b25a'); ortala(c, 'SAÇ · SAKAL · BAKIM', w * .57, h * .86, h * .25, w * .7, '#f4f3ef', 600); }, 240);
  resim(t, 11.1, 12.4, .65, 1.8, -.05, 200, 177, c => { c.clearRect(0, 0, 200, 177); ['KESİM', 'BOYA', 'FÖN', 'BAKIM'].forEach((q, k) => ortala(c, q, 100, 26 + k * 42, 32, 180, '#f4f3ef', 700)); }, { transparent: true });
  // giriş
  t.pencere(13.1, 14.35, .06, 2.48); i.push(kt(13.05, 14.4, 0, 2.5, -1.3, -1.26, '#8a8d8e'));
  // emlakçı: ilan kartları
  kose(t, [[14.95, 17.25], [17.25, 18.3, 1], [18.3, 19.35]]); t.oda(14.75, 19.5, 3.8, '#eae6da', '#9a8468'); i.push(kt(15.4, 17, 0, .76, -2.5, -1.8, '#8a5a34'), kt(15.9, 16.4, .9, 1.25, -2.2, -2.17, '#26282c')); for (const [a, b] of [[15.05, 17.15], [18.4, 19.25]]) resim(t, a, b, .65, 1.75, -.05, Math.round((b - a) * 200), 220, c => { const W = c.canvas.width; c.clearRect(0, 0, W, 220); const n = Math.round(W / 84); for (let y = 0; y < 4; y++) for (let x = 0; x < n; x++) { const X = 5 + x * (W - 6) / n, Y = 5 + y * 54, e = (W - 6) / n - 8; c.fillStyle = ['#f6f4ee', '#f1c93a', '#f6f4ee', '#8fc0e6'][(x + y * 3) % 4]; c.fillRect(X, Y, e, 46); c.fillStyle = ['#7f9a6a', '#a58a6a', '#6a8aa5'][(x * 2 + y) % 3]; c.fillRect(X + 4, Y + 12, e * .5, 28); c.fillStyle = '#2f63b0'; c.fillRect(X + 4, Y + 3, e - 8, 6); } });
  t.levha(4, 14.89, 19.36, 2.12, 2.7, .212, (c, w, h, s) => { c.fillStyle = '#f7f8f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f63b0'; c.beginPath(); c.moveTo(w * .04, h * .5); c.lineTo(w * .11, h * .14); c.lineTo(w * .18, h * .5); c.lineTo(w * .16, h * .5); c.lineTo(w * .16, h * .84); c.lineTo(w * .06, h * .84); c.lineTo(w * .06, h * .5); c.fill(); ortala(c, s, w * .46, h * .54, h * .68, w * .44, '#1f63b0'); ortala(c, 'SATILIK', w * .84, h * .34, h * .3, w * .24, '#d2332f', 700); ortala(c, 'KİRALIK', w * .84, h * .72, h * .3, w * .24, '#d2332f', 700); }, 230);
  // köşedeki büro
  kose(t, [[19.9, 22], [22, 23.05, 1], [23.05, 24.1]]); t.oda(19.7, 24.3, 3.6, '#dfe2e2', '#8f9496'); i.push(kt(20.3, 21.9, 0, .76, -2.4, -1.7, '#c9c4ba'), kt(20.9, 21.3, .8, 1.15, -2.1, -2.06, '#26282c')); for (let x = 19.98; x < 21.95; x += .13) i.push(kt(x, x + .09, .5, 2.46, -.3, -.28, '#e9e6de'));
  t.levha(5, 20.63, 23.27, 2.15, 2.59, .152, (c, w, h, s) => { c.fillStyle = '#f7f8f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#26282c'; c.fillRect(w * .06, h * .2, h * .6, h * .6); c.fillStyle = '#f7f8f8'; c.fillRect(w * .06 + h * .14, h * .34, h * .32, h * .1); c.fillRect(w * .06 + h * .14, h * .54, h * .32, h * .1); ortala(c, s, w * .6, h * .54, h * .62, w * .62, '#26282c'); }, 230);
  yakinda(t); const u = ustKur(t.g, 'koseapt', 4, BOLK), sac = ikili(t.g, 'dk_koseaptsacak', 95, 0, 1, 12);
  return { ...t.bitir(), x0: 0, x1: OZEL.koseapt.boy, sag: null, derin: doldur, yuk: .172, yaya: .9, ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [[15.2, 16.7, .2, .62, .9], [20, 21.5, .2, .62, .9], [22, 23.05, 0, .52, .01]] };
}
/** Köşe apartmanının otoparka bakan yüzü */
export function koseyan(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_koseyan', 40, 0, 1, 4); kose(t, [[.3, 2.5]]); t.ic.push(kt(.25, 2.55, .3, 2.5, -.9, -.86, '#c9c4ba')); for (let x = .4; x < 2.45; x += .13) t.ic.push(kt(x, x + .09, .5, 2.46, -.3, -.28, '#e9e6de'));
  const u = ustKur(t.g, 'koseyan', 4, [['', 4]]), sac = ikili(t.g, 'dk_koseyansacak', 95, 0, 1, 4); return { ...t.bitir(), x0: 0, x1: OZEL.koseyan.boy, sag: null, derin: az, yuk: .02, yaya: 0, ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [] };
}
/** Otoparkın öbür yanındaki antrasit bantlı, balkonlu apartman */
export function balkonlu(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_balkonlu', 40, 0, 1, 4); kose(t, [[.75, 1.75, 1], [1.75, 3.95], [4.55, 7.65]], .2); t.oda(.6, 7.8, 4.2, '#e4e2dc', '#9b978f'); i.push(kt(5, 6.8, 0, .76, -2.6, -1.9, '#8a5a34'), kt(5.6, 6.1, .8, 1.15, -2.3, -2.26, '#26282c'), kt(2, 3.6, 0, .42, -2.6, -2, '#5a5d60'), kt(2, 3.6, .42, .85, -2.6, -2.45, '#5a5d60'), kt(4.7, 7.5, .24, .9, -.5, -.46, '#d6d3ca'));
  t.levha(2, 1.95, 3.8, .32, .95, -.05, (c, w, h, s) => { c.fillStyle = '#f7f8f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#4d5156'; [[.3, .5], [.38, .24], [.46, .4]].forEach(([x, y]) => c.fillRect(w * (x + .08), h * (.06 + y * .4), w * .06, h * (.28 - y * .4 + .04))); ortala(c, s, w / 2, h * .66, h * .3, w * .84, '#26282c'); ortala(c, 'SATILIK DAİRELER', w / 2, h * .9, h * .15, w * .84, '#4d5156', 700); }, 260);
  const u = ustKur(t.g, 'balkonlu', 4, [['', 4]]), sac = ikili(t.g, 'dk_balkonlusacak', 95, 0, 1, 5.8); return { ...t.bitir(), x0: 0, x1: OZEL.balkonlu.boy, sag: null, derin: doldur, yuk: .172, yaya: .8, ust(k, f) { u(k, f); sac.position.y = k * f; }, kutular: [[.75, 1.75, 0, .5, .01]] };
}

let TOPRAK: Awaited<ReturnType<typeof doku>>, hazir: Promise<void> | null = null;
export const aptYukle = () => hazir ||= doku('toprak', 8).then(t => { TOPRAK = t; });
/** Toprak otopark: çakıllı zemin, arkasında budanmış çit bitkisi ve otlu şev. m: küçük meydanın çizimi; düzenleyici onu her yenilediğinde burası da yeniden kurulur */
export function buildApt(m: { grp: T.Object3D; yenile: () => void }, D: Dunya) {
  const grp = new T.Group(), G = D.G; m.grp.add(grp); const mat = dokuMat(TOPRAK, { vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, 1);
  const yenile = () => {
    grp.traverse((o: any) => { if (o.userData.toprak) o.geometry.dispose(); o.dispose?.(); }); grp.clear(); const Y = aptYer(D); if (!Y) return; const r = rng(3411), E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); };
    // çit bitkisi: 1 m'lik parçalar eğime uyar
    Y.cit.forEach((a, i) => { const b = Y.cit[i + 1]; if (!b) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L)); for (let k = 0; k < n; k++) { const [[x0, z0], [x1, z1]] = [k / n, (k + 1) / n].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), X = (x0 + x1) / 2, Z = (z0 + z1) / 2; if (D.bIdx.at(X, Z) || D.bIdx.at(x0, z0) || D.bIdx.at(x1, z1)) continue; const y0 = G.at(x0, z0), y1 = G.at(x1, z1), e = 1.03 * (k % 2 ? 1 : -1); koy('dk_citbitki', new T.Matrix4().makeBasis(new T.Vector3((x1 - x0) * e, (y1 - y0) * e, (z1 - z0) * e), new T.Vector3(0, .95 + r() * .14, 0), new T.Vector3(-(z1 - z0) * n / L * Math.sign(e), 0, (x1 - x0) * n / L * Math.sign(e))).setPosition(X, (y0 + y1) / 2 - .05, Z)); D.bSeg.addLine([x0, z0, x1, z1], { solid: 1, arac: 1, top: Math.max(y0, y1) + 1.1 }, false); } });
    // şevdeki sarmaşıklar ve toprağın kıyısındaki ot öbekleri
    for (let k = 0; k < 110; k++) { const s = -16 + r() * 23, d = 13 + r() * 12.5, [x, z] = Y.yer(s, d), o = .7 + r() * .9, [ic, , h] = aptIci(s, d); if (ic || h < 1.3 || D.bIdx.at(x, z) || (d < 20.2 && s > -10.4)) continue; koy('dk_sarmasik', at(x, G.at(x, z), z, 0, r() * 6.3, 0, [o, o * (.8 + r() * .8), o])); }
    // çakıllar
    for (let k = 0; k < 70; k++) { const s = -8.4 + r() * 21, d = .8 + r() * 17.3, [ic, , h] = aptIci(s, d), [x, z] = Y.yer(s, d); if (ic && h > .5 && !D.bIdx.at(x, z)) koy('dk_cakil', at(x, G.at(x, z) + .03, z, 0, r() * 6.3, 0, .7 + r() * .5)); }
    { // toprak: teker izleri koyu, ortası açık; duvar diplerinde kesintisiz, arkada ota karışır
      const S = ALAN.map(q => q[0]), Q = ALAN.map(q => q[1]), s0 = Math.min(...S), d0 = Math.min(...Q), ad = .5, nx = Math.ceil((Math.max(...S) - s0) / ad), nz = Math.ceil((Math.max(...Q) - d0) / ad), P: number[] = [], N: number[] = [], U: number[] = [], C: number[] = [], I: number[] = [], g = new T.BufferGeometry();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const s = s0 + i * ad, d = d0 + j * ad, [x, z] = Y.yer(s, d), [ic, y, h] = aptIci(s, d), e = .5, iz = Math.max(0, 1 - Math.min(Math.abs(s - 1.7), Math.abs(s - 3.3)) / .5) * (d < 11 ? .13 : 0), k = .84 - iz + .14 * Math.sin(x * .9 + z * .5) * Math.sin(z * 1.3 - x * .4) + r() * .08, n = new T.Vector3(G.at(x - e, z) - G.at(x + e, z), 2 * e, G.at(x, z - e) - G.at(x, z + e)).normalize(); P.push(x, G.at(x, z) + .035, z); N.push(n.x, n.y, n.z); U.push(x / 3, z / 3); C.push(k, k * .94, k * .86, ic || h < .3 ? clamp((y + r() * .8 - .5) / 1.5, 0, 1) : 0); }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; if (C[a * 4 + 3] + C[a * 4 + 7] + C[b * 4 + 3] + C[b * 4 + 7] > 0) I.push(a, a + 1, b, a + 1, b + 1, b); }
      { const [a, b, c] = [I[0], I[1], I[2]].map(q => [P[q * 3], P[q * 3 + 2]]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) for (let q = 0; q < I.length; q += 3) [I[q + 1], I[q + 2]] = [I[q + 2], I[q + 1]]; }
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 4)); g.setIndex(I); const q = new T.Mesh(g, mat); q.userData.toprak = 1; q.receiveShadow = true; q.renderOrder = 6; grp.add(q);
    }
    for (const ad in E) dizi(grp, ad, E[ad], { mat: ORTAK2, R: ad === 'dk_cakil' ? 14 : 24, son: ad === 'dk_cakil' ? 45 : undefined, golge: ad !== 'dk_cakil', golgeUzak: 45 });
  };
  const once = m.yenile; m.yenile = () => { once(); yenile(); }; yenile(); return { grp, yenile };
}

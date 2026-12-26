// Küçük meydanın arkasındaki tek katlı bina. Ön yüz: kafe, tüpçü, lokanta, balıkçı; pahlı köşe: balıkçının kapısı; yan sokak: posterli cam, çay ocağı, nakliyat, emlak, boş dükkân.
// Sahibinin fotoğraflarına göre; işletme, marka ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/sokak.py
import * as T from 'three';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye, cay, bisikletci } from './kahve';
import { resim, esyaKoy } from './cadde';
import { tabak, ilan } from './apartman';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
const RK = ['#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da', '#d9692a'], YUK = .172;
/** Yandan görünen balık; başı solda */
const balikCiz = (c: C, x: number, y: number, L: number, renk: string, a = 0) => {
  c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -L * .16, 0, L * .16); g.addColorStop(0, renk); g.addColorStop(.55, '#dfe6ea'); g.addColorStop(1, '#f7f9fa'); c.fillStyle = g; c.strokeStyle = 'rgba(24,34,44,.75)'; c.lineWidth = Math.max(1, L * .012);
  c.beginPath(); c.moveTo(-L * .5, 0); c.quadraticCurveTo(-L * .2, -L * .24, L * .3, -L * .035); c.lineTo(L * .5, -L * .15); c.lineTo(L * .44, 0); c.lineTo(L * .5, L * .15); c.lineTo(L * .3, L * .035); c.quadraticCurveTo(-L * .2, L * .22, -L * .5, 0); c.fill(); c.stroke();
  c.fillStyle = renk; c.beginPath(); c.moveTo(-L * .12, -L * .14); c.quadraticCurveTo(0, -L * .25, L * .12, -L * .1); c.fill(); c.beginPath(); c.arc(-L * .38, -L * .02, L * .022, 0, 7); c.fillStyle = '#15191d'; c.fill(); c.beginPath(); c.arc(-L * .27, 0, L * .1, -1.1, 1.1); c.stroke(); c.restore();
};
const DENIZ = ['#5d7f96', '#7b8b95', '#c0705f', '#4e6f88', '#8a7f6a'];
/** Balıkçının açık mavi tabelası: kırmızı kabarık harf, balıklar, altta hizmet yazısı */
const balikTabela = (iki: boolean) => (c: C, w: number, h: number, s: string) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8cc3dd'); g.addColorStop(1, '#b9deea'); c.fillStyle = g; c.fillRect(0, 0, w, h); balikCiz(c, w * .13, h * .27, w * .19, DENIZ[0], -.12); balikCiz(c, w * .14, h * .66, w * .2, DENIZ[2], .1); if (iki) balikCiz(c, w * .88, h * .3, w * .17, DENIZ[3], .15);
  const x = iki ? w * .52 : w * .62, en = iki ? w * .5 : w * .68; c.lineJoin = 'round'; ortala(c, s, x, h * .36, h * .56, en, '#ffffff'); c.strokeStyle = '#ffffff'; c.lineWidth = h * .07; c.strokeText(s, x, h * .36, en); ortala(c, s, x, h * .36, h * .56, en, '#d5262b'); ortala(c, 'EV VE İŞ YERLERİNE PİŞİRİLMİŞ BALIK SERVİSİ', w * .58, h * .8, h * .17, w * .78, '#1c3f6e', 700);
};
const duz = (zemin: string, renk: string, oran = .72) => (c: C, w: number, h: number, s: string) => { c.fillStyle = zemin; c.fillRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .54, h * oran, w * .92, renk); };
const ince = (oda: number[][], renk: string, sand: string, ic: any[]) => { for (const [x, z] of oda) { ic.push(kt(x - .38, x + .38, .72, .76, z - .38, z + .38, renk), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const e of [-.62, .62]) ic.push(kt(x + e - .18, x + e + .18, .42, .46, z - .18, z + .18, sand), kt(x + e + (e > 0 ? .14 : -.18), x + e + (e > 0 ? .18 : -.14), .46, .9, z - .18, z + .18, sand)); } };

export function balik(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(501); ikili(t.g, 'dk_balik', 45, 0, 1, 7.5);
  // kafe
  t.pencere(.45, 3.25, .62, 2.42); t.oda(.1, 3.65, 4.2, '#cdb795', '#7c654c'); ince([[1, -1.1], [2.7, -1.2], [1.1, -2.7]], '#7a4c2c', '#3a2c24', i); i.push(kt(1.9, 3.5, 0, 1.1, -3.9, -3.4, '#5e3a24'), kt(1.9, 3.5, 1.5, 2.2, -4.18, -4.1, '#3a2a20')); for (let x = 2; x < 3.4; x += .16) i.push(kt(x, x + .09, 1.55, 1.75 + r() * .15, -4.1, -4.0, RK[Math.floor(r() * 6)]));
  t.levha(2, .2, 2.8, 2.09, 2.31, .815, duz('#1f4a37', '#f3efe2', .8), 200);
  // tüpçü: camın ardında torbalar, içeride tüpler
  t.pencere(3.95, 6.1, .12, 2.62); t.pencere(6.3, 6.95, .02, 2.62); t.oda(3.75, 7.1, 3.6, '#ebe7dd', '#b3ab9d', ['#efe9da', '#c5241f', '#2f6fb0', '#d9d4c6'], 502); for (let k = 0; k < 9; k++) i.push(kt(4.1 + (k % 5) * .38, 4.42 + (k % 5) * .38, .14 + Math.floor(k / 5) * .3, .4 + Math.floor(k / 5) * .3, -.6, -.25, ['#3f8a4a', '#d9692a', '#efe9da', '#5fa05a', '#c5241f'][k % 5])); for (const x of [4.3, 4.75, 5.2, 5.65]) i.push(kt(x - .16, x + .16, 0, .62, -1.6, -1.28, '#6f7f8c'), kt(x - .07, x + .07, .62, .74, -1.51, -1.37, '#4a565f'));
  t.levha(3, 3.7, 6.96, 2.11, 2.75, .164, (c, w, h, s) => { c.fillStyle = '#2a63ad'; c.fillRect(0, 0, w, h); c.save(); c.transform(1, 0, -.18, 1, h * .1, 0); ortala(c, s, w / 2, h * .54, h * .74, w * .8, '#fbfcfd'); c.restore(); }, 220);
  for (const k of [-1, 1]) { const q = resim(t, 6.44, 7.0, 1.7, 2.26, .62, 128, 128, c => { c.fillStyle = '#e9ebee'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#2a63ad'; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill(); c.fillStyle = '#f2f5f8'; c.beginPath(); c.ellipse(64, 64, 46, 27, -.3, 0, 7); c.fill(); ortala(c, 'TÜP', 64, 66, 42, 70, '#2a63ad'); }); q.position.x = 6.72 + k * .053; q.rotation.y = k * Math.PI / 2; }
  // lokanta
  t.pencere(7.36, 9.6, .5, 2.62); t.oda(7.15, 11.1, 4.6, '#e2d3b4', '#8d7a63'); ince([[8, -1.2], [9.3, -2.6], [8, -3.4]], '#efece4', '#8a5a34', i); i.push(kt(8.3, 8.85, 0, 1.9, -.75, -.3, '#c4242c'), kt(8.35, 8.8, .2, 1.7, -.3, -.28, '#7d1c22'), kt(9.8, 11, 0, 1.05, -3.4, -2.8, '#c8ccce'));
  t.levha(4, 7.54, 10.41, 2.14, 2.72, .104, (c, w, h, s) => { c.fillStyle = '#f0e7d3'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .32, h * .56, w * .9, '#cf2a26'); for (let k = 0; k < 6; k++) { const x = w * (.13 + k * .148), y = h * .78, R = h * .17; c.fillStyle = '#fbf9f3'; c.beginPath(); c.ellipse(x, y, R * 1.5, R, 0, 0, 7); c.fill(); for (let q = 0; q < 7; q++) { c.fillStyle = ['#b5483e', '#d9a04a', '#4f8f45', '#8e3b28', '#e6c65a'][(q + k) % 5]; c.beginPath(); c.ellipse(x + Math.cos(q * .9) * R * .7, y + Math.sin(q * .9) * R * .45, R * .36, R * .24, q, 0, 7); c.fill(); } } }, 260);
  // balıkçı
  t.oda(11.3, 14.4, 3.4, '#dfe5e4', '#9aa3a4'); i.push(kt(11.6, 14.1, 1.1, 1.9, -3.38, -3.34, '#a9cfe0'), kt(13.3, 14.3, 0, .9, -3.2, -2.6, '#c8ccce'));
  t.levha(5, 11.24, 14.58, 2.13, 2.75, .304, balikTabela(false), 280); t.levha(6, 11.1, 14.54, 1.7, 1.87, .93, duz('#6b2430', '#f1e4dc', .86), 200);
  resim(t, 14.5, 15.06, .02, 2.0, .042, 140, 495, c => { const g = c.createLinearGradient(0, 0, 0, 495); g.addColorStop(0, '#bfe0ea'); g.addColorStop(1, '#e4f1f4'); c.fillStyle = g; c.fillRect(0, 0, 140, 495); for (let k = 0; k < 9; k++) balikCiz(c, 70, 36 + k * 53, 104 + (k * 37) % 22, DENIZ[k % 5], (k % 3 - 1) * .06); });
  for (const x of [1.6, 4.7]) esyaKoy(t, 'dk_duba', x, 2.35); esyaKoy(t, 'dk_parkyasak', 14.75, .72);
  return { ...t.bitir(), kutular: [[11.4, 14.35, 0, .4, .6]], x0: 0, x1: OZEL.balik.boy, sag: null, derin: y => Math.max(.9, Math.min(3, y - .1)), yuk: YUK, yaya: 1.5 };
}

export function balikkose(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_balikkose', 40, 0, 1, 1.4); t.pencere(.8, 1.82, 1.05, 2.45); t.oda(.1, 2.7, 1.4, '#d5dbda', '#9aa3a4'); t.levha(2, .08, 2.74, 2.06, 2.74, .304, balikTabela(true), 280); esyaKoy(t, 'dk_duba', 2.45, .5);
  return { ...t.bitir(), kutular: [], x0: -.6, x1: 3.4, sag: null, derin: y => Math.max(1.2, Math.min(2.4, y - .1)), yuk: YUK, yaya: 1.3 };
}

export function balikyan(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(511); ikili(t.g, 'dk_balikyana', 40, 0, 1, 5.3); ikili(t.g, 'dk_balikyanb', 40, 0, 1, 19);
  // posterli cam
  const G = (5.65 - 1.5) / 4, poster = (k: number) => (c: C) => {
    const { width: W, height: H } = c.canvas; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1f6fa8'); g.addColorStop(1, '#5fb0d2'); c.fillStyle = g; c.fillRect(0, 0, W, H); ortala(c, ['TAZE', 'BALIK', 'KARGO', 'PAKET'][k], W / 2, H * .09, H * .12, W * .88, '#ffffff');
    if (k === 0) { c.fillStyle = '#39434b'; c.fillRect(W * .06, H * .17, W * .88, H * .2); for (let q = 0; q < 16; q++) balikCiz(c, W * (.14 + (q % 8) * .1), H * (.22 + Math.floor(q / 8) * .1), W * .22, DENIZ[q % 2], 1.2); }
    if (k === 1) for (let q = 0; q < 3; q++) balikCiz(c, W * .5, H * (.2 + q * .075), W * .62, DENIZ[q + 1], .1);
    if (k < 2) for (let q = 0; q < 14; q++) balikCiz(c, W * (.3 + (q % 2) * .42), H * (.46 + Math.floor(q / 2) * .072), W * .34, DENIZ[(q + k) % 5]);
    else { c.fillStyle = '#e9f1f5'; c.beginPath(); c.ellipse(W / 2, H * .28, W * .38, H * .1, 0, 0, 7); c.fill(); if (k === 2) { c.fillStyle = '#c5241f'; c.fillRect(W * .24, H * .23, W * .32, H * .08); c.fillStyle = '#2f3b46'; c.fillRect(W * .58, H * .255, W * .16, H * .055); for (const x of [.32, .5, .68]) { c.beginPath(); c.arc(W * x, H * .32, W * .035, 0, 7); c.fill(); } } else balikCiz(c, W / 2, H * .28, W * .5, DENIZ[2]); ['ADRESE', 'TESLİM', 'HER GÜN', 'GÜVENLİ'].forEach((s, q) => ortala(c, s, W / 2, H * (.5 + q * .11), H * .085, W * .84, q % 2 ? '#f6e08a' : '#ffffff')); }
  };
  for (let k = 0; k < 4; k++) resim(t, 1.53 + G * k, 1.47 + G * (k + 1), .5, 2.08, -.05, 200, 330, poster(k)); t.pencere(1.5, 5.65, .45, 2.12, -.03);
  // boş kapı ve pencere
  t.pencere(6.2, 6.95, .95, 2.5); t.pencere(7.2, 10.35, .75, 2.28); t.oda(6.1, 10.6, 3.6, '#ddd2b8', '#97876e', ['#efe9da', '#7a5232', '#a9b5a0'], 512); i.push(kt(7.6, 9.4, .7, .76, -1.9, -1.2, '#7a5232'), kt(9.6, 10.3, 0, 1.6, -2.6, -2.1, '#8a6a48'));
  // çay ocağı
  t.pencere(11.1, 12.1, .06, 2.36); t.pencere(12.35, 14.95, .53, 2.36); t.oda(10.75, 15.35, 4.2, '#d8c39c', '#7c654c'); ince([[12.9, -1.2], [14.4, -1.3], [12.6, -2.9]], '#7a4c2c', '#5e3a24', i); i.push(kt(13.6, 15.2, 0, 1.1, -3.9, -3.3, '#6a4630'), kt(13.9, 14.3, 1.1, 1.65, -3.75, -3.45, '#c2a24e'));
  t.levha(2, 11.04, 13.96, 2.23, 2.71, .345, (c, w, h, s) => { c.fillStyle = '#c5222b'; c.fillRect(0, 0, w, h); c.fillStyle = '#f7efe4'; c.beginPath(); c.moveTo(h * .32, h * .2); c.lineTo(h * .82, h * .2); c.quadraticCurveTo(h * .66, h * .5, h * .78, h * .74); c.lineTo(h * .36, h * .74); c.quadraticCurveTo(h * .48, h * .5, h * .32, h * .2); c.fill(); c.fillStyle = '#a3371a'; c.fillRect(h * .42, h * .36, h * .3, h * .32); c.fillStyle = '#f7efe4'; c.beginPath(); c.ellipse(h * .57, h * .8, h * .38, h * .06, 0, 0, 7); c.fill(); ortala(c, s, w * .57, h * .54, h * .78, w * .74, '#ffffff'); }, 230);
  // nakliyat ve emlak
  t.pencere(15.75, 16.55, .9, 2.55); t.pencere(16.85, 18.75, .62, 2.55); t.oda(15.45, 18.95, 3.6, '#e6e2d8', '#a9a194'); for (let k = 0; k < 7; k++) i.push(kt(16.9 + (k % 4) * .45, 17.3 + (k % 4) * .45, Math.floor(k / 4) * .42, .38 + Math.floor(k / 4) * .42, -2.4, -1.9, k % 2 ? '#b98a4a' : '#a87c42'));
  t.levha(3, 16.64, 18.66, 2.13, 2.69, .304, duz('#efeeea', '#c5222b', .78), 240);
  t.pencere(19.4, 20.2, 1.0, 2.35); t.pencere(20.55, 22.7, .52, 2.35); t.oda(19.1, 22.9, 3.6, '#ebe7dd', '#b0a897'); i.push(kt(20.9, 22.3, .7, .76, -2.4, -1.7, '#7a5232'), kt(21.3, 21.9, .5, 1.15, -2.9, -2.8, '#23262a'));
  t.levha(4, 21.7, 22.62, 1.5, 1.93, -.045, duz('#f6f5f1', '#2f3f8e', .8), 260); resim(t, 20.62, 21.55, 1.45, 1.92, -.05, 200, 100, c => { c.fillStyle = '#f6f5f1'; c.fillRect(0, 0, 200, 100); ortala(c, 'DAİRE - DÜKKÂN - ARSA', 100, 34, 34, 180, '#2f3f8e'); ortala(c, 'ALIM SATIM KİRALAMA', 100, 72, 26, 180, '#c5222b'); }); resim(t, 21.72, 22.6, .72, 1.46, -.05, 200, 170, ilan(513, '#f2dcd6', 2, 2));
  // kaldırımdakiler
  esyaKoy(t, 'dk_pano', .95, .42); esyaKoy(t, 'dk_kasalar', 2.35, .42); t.koy(9.35, .46, [kt(-.62, .62, .06, .84, -.3, .3, '#efeee9'), kt(-.64, .64, .84, .92, -.32, .32, '#e2e1db'), kt(-.1, .1, .7, .74, .3, .315, '#8d9294')]);
  t.koy(13.3, .62, [...masa(.65, .6, '#e9e6dd'), ...cay(-.12, .08), ...cay(.16, -.1), ...sandalye(-.62, 0, Math.PI / 2, '#3d4f66'), ...sandalye(.62, .03, -Math.PI / 2, '#3d4f66')]); esyaKoy(t, 'dk_torbalar', 17.75, .5); t.koy(24.6, .55, bisikletci('#d9d6d0'), t.mt);
  return { ...t.bitir(), kutular: [[.45, 1.45, .1, .74, 1.2], [1.65, 3, .2, .66, .6], [8.7, 10, .14, .78, .95], [12.4, 14.2, .25, 1, .95], [17.1, 18.4, .2, .85, .8]], x0: 0, x1: OZEL.balikyan.boy, sag: null, derin: () => .06, yuk: .02, yaya: 1.25 };
}

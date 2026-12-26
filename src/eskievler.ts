// Küçük meydanın arkasındaki sokağın karşı kaldırımı: ahşap balkonlu beyaz müze binası (ön ve yan yüz), eski ahşap ev, kızıl ahşap ev; caminin şadırvanı; köşedeki beyaz beş katlı bina ile yanındaki alçak bina.
// Sahibinin fotoğraflarına göre; kurum, parti, işletme ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/sokak.py
import * as T from 'three';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili, orgu } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye, cay } from './kahve';
import { ustKur, resim, esyaKoy, boyali, bayrak } from './cadde';
import { tabak, ilan } from './apartman';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
const RK = ['#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da', '#d9692a'], az = () => .06;
/** Üst katlara asılan levhalar (y'ler 2,95 m'lik kata göre); bina kat sayısından alçaksa görünmez */
const asili = (kat: number, l: T.Object3D[]) => { const y0 = l.map(o => o.position.y); return (k: number, fh: number) => l.forEach((o, i) => { o.visible = k > kat; o.position.y = y0[i] * fh / 2.95; o.scale.y = fh / 2.95; }); };
const altin = (c: C, w: number, h: number, s: string) => { c.fillStyle = '#141516'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b79a55'; c.lineWidth = h * .025; c.strokeRect(h * .06, h * .06, w - h * .12, h - h * .12); const l = s.split(' '), a = l.length > 1 ? [l.slice(0, Math.ceil(l.length / 2)).join(' '), l.slice(Math.ceil(l.length / 2)).join(' ')] : [s]; a.forEach((q, i) => ortala(c, q, w / 2, h * (a.length > 1 ? .33 + i * .37 : .54), h * (a.length > 1 ? .36 : .6), w * .84, '#d8bf7c', 700)); };

export function muze(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(601); ikili(t.g, 'dk_muze', 45, 0, 1, 6); for (const [a, b, y] of [[1.1, 3.8, .5], [4.4, 6.3, .5], [6.9, 10.6, .5]]) t.pencere(a, b, y, 2.55);
  // içerisi: ahşap zemin, vitrinler, duvarda eski fotoğraflar
  t.oda(.9, 10.8, 5, '#e9e1cf', '#7a5636'); for (const [x, z] of [[1.6, -1.4], [3.1, -2.4], [7.6, -1.5], [9.7, -1.5], [8.6, -3.2]]) { i.push(kt(x - .45, x + .45, 0, .85, z - .3, z + .3, '#5e3a24'), kt(x - .43, x + .43, .85, 1.3, z - .28, z + .28, '#b9c6c4')); for (let k = 0; k < 3; k++) i.push(kt(x - .3 + k * .22, x - .18 + k * .22, .87, 1 + r() * .2, z - .08, z + .08, ['#b08d3c', '#8a4a30', '#d8d0bd'][k])); } for (let x = 1.4; x < 10.4; x += 1.1) i.push(kt(x, x + .7, 1.3, 2, -4.98, -4.95, '#3a2a20'), kt(x + .06, x + .64, 1.37, 1.93, -4.95, -4.94, ['#a89b80', '#8f8570', '#b9ac8e'][Math.floor(r() * 3)]));
  t.levha(2, 4.38, 6.32, 2.21, 2.91, .104, altin, 260); resim(t, 10.88, 11.52, 1.28, 1.92, .047, 128, 128, c => { c.fillStyle = '#a98f4e'; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(50,38,16,.65)'; for (let k = 0; k < 9; k++) c.fillRect(16, 16 + k * 11, 96 * (k % 3 === 2 ? .7 : 1), 4); }, { metalness: .35 });
  const P = t.levha(3, 3.5, 6.5, 5.98, 6.82, .975, (c, w, h, s) => { c.fillStyle = '#f7f6f3'; c.fillRect(0, 0, w, h); c.fillStyle = '#b3355a'; c.beginPath(); c.arc(h * .5, h * .5, h * .3, 0, 7); c.fill(); c.fillStyle = '#f7f6f3'; c.fillRect(h * .44, h * .32, h * .12, h * .36); c.fillRect(h * .32, h * .44, h * .36, h * .12); ortala(c, s, w * .6, h * .54, h * .42, w * .66, '#a12c50'); }, 200), d = asili(2, [P]);
  const u = ustKur(t.g, 'muze', 2), cat = ikili(t.g, 'dk_muzecati', 90, 0, 1, 6); esyaKoy(t, 'dk_yangin', .75, .75); esyaKoy(t, 'dk_parkyasak', -.4, 1.1); esyaKoy(t, 'dk_duba', 11.2, 1.4);
  return { ...t.bitir(), ust(k, f) { u(k, f); d(k, f); cat.position.y = k * f; cat.visible = k === 3; }, kutular: [], x0: 0, x1: OZEL.muze.boy, sag: null, derin: y => Math.max(.8, Math.min(1.9, y - 1.6)), yuk: .1, yaya: 0 };
}
/** Sokağa dik yan yüz; önünde taksi durağı */
export function muzeyan(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_muzeyan', 45, 0, 1, 4); const d = asili(1, [t.levha(2, .39, 1.71, 4.74, 5.41, .066, altin, 260)]), u = ustKur(t.g, 'muzeyan', 2), k = esyaKoy(t, 'dk_taksi', 3.3, 1.25); const q = resim(t, -1.0, .7, 2.24, 2.58, 1.004, 256, 52, c => { c.clearRect(0, 0, 256, 52); c.fillStyle = '#f0b81e'; c.fillRect(0, 0, 256, 52); ortala(c, 'TAKSİ', 128, 29, 46, 230, '#1d1d1f'); }); k.add(q);
  return { ...t.bitir(), ust(a, f) { u(a, f); d(a, f); }, kutular: [[1.6, 5, .3, 2.2, 2.4]], x0: 1.3, x1: 7.4, sag: null, derin: () => 2.6, yuk: .06, yaya: 0, park: [{ x: 5.5, renk: 5, boya: 0xf2b90c }] };
}
export function eski(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_eski', 45, 0, 1, 6); for (const [a, b, y] of [[.5, 4, .55], [4.4, 5.5, .85], [6, 9.8, .55]]) t.pencere(a, b, y, 2.45); t.oda(.3, 10, 4.4, '#e6dcc6', '#8b7a63'); for (const [x, z] of [[1.6, -1.4], [3.2, -2.8], [7, -1.4], [8.8, -2.6]]) i.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#2f6d4a'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20'), ...[-.66, .66].map(e => kt(x + e - .18, x + e + .18, .1, .85, z - .18, z + .18, '#7a4c2c')));
  // camda kırmızı şeritler ve ay yıldız
  for (const [a, b] of [[.6, 2.2], [2.3, 3.9], [7.95, 9.7]]) resim(t, a, b, .62, .95, -.05, 64, 16, c => { c.fillStyle = '#c21f2a'; c.fillRect(0, 0, 64, 16); c.fillStyle = '#f4f2ed'; c.fillRect(0, 2, 64, 2); }); resim(t, 6.12, 7.82, .66, 1.72, -.05, 360, 224, bayrak());
  t.levha(2, 4.42, 5.48, 1.86, 2.36, -.045, (c, w, h, s) => { c.fillStyle = '#f4f3ef'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .6, w * .88, '#2f4f94'); }, 260);
  const B = resim(t, .15, 1.3, 3.05, 4.95, .16, 240, 396, bayrak(true)), d = asili(1, [B]), u = ustKur(t.g, 'eski', 2);
  for (const [x, z] of [[2.2, .85], [8.2, .85]]) t.koy(x, z, [...masa(.62, .6, '#b98a4a'), ...cay(-.1, .08), ...cay(.14, -.1), ...sandalye(-.6, .02, Math.PI / 2, '#3d4f66'), ...sandalye(.6, 0, -Math.PI / 2, '#5e3a24')]);
  return { ...t.bitir(), ust(k, f) { u(k, f); d(k, f); }, kutular: [[1.4, 3, .5, 1.2, .9], [7.4, 9, .5, 1.2, .9]], x0: 0, x1: OZEL.eski.boy, sag: null, derin: y => Math.max(.8, Math.min(1.9, y - 1.6)), yuk: .1, yaya: 1.6 };
}
export function kizil(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_kizil', 45, 0, 1, 6); for (const [a, b, y] of [[.5, 3.4, .5], [3.8, 6.8, .5], [7.2, 8.2, .9], [8.6, 11.4, .5]]) t.pencere(a, b, y, 2.45); t.oda(.3, 7, 4.2, '#e6e0d0', '#9b8b74', RK, 602); t.oda(7.1, 11.6, 4.2, '#e2d3b4', '#8d7a63', ['#efe9da', '#7a5232', '#b98a4a'], 603);
  t.levha(2, 3.74, 6.86, 2.33, 2.83, .124, (c, w, h, s) => { c.fillStyle = '#efeee9'; c.fillRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .54, h * .74, w * .9, '#26303c'); }, 220); resim(t, .7, 1.6, .75, 1.75, -.05, 160, 200, ilan(604, '#f4f1ea', 2, 3)); const u = ustKur(t.g, 'kizil', 2);
  return { ...t.bitir(), ust: u, kutular: [], x0: 0, x1: OZEL.kizil.boy, sag: null, derin: az, yuk: .02, yaya: 0 };
}
export function kizilyan(): Vitrin { const t = tezgah(); ikili(t.g, 'dk_kizilyan', 45, 0, 1, 4); t.ic.push(kt(2.2, 3.1, 1.2, 1.21, -.12, -.1, '#1d2830')); return { ...t.bitir(), ust: ustKur(t.g, 'kizilyan', 2), kutular: [], x0: 0, x1: OZEL.kizilyan.boy, sag: null, derin: az, yuk: .02, yaya: 0 }; }

/** Caminin sokağa bakan duvarının önündeki şadırvan (duvarı değiştirmez); yerini ve boyunu ozel.ts duvarla kaldırım arasına göre bulur */
export function sadirvan(): Vitrin {
  const t = tezgah(), X = 3.1, Z = 4.7; t.ic.push(kt(X - .1, X + .1, .9, .95, Z - .1, Z + .1, '#cfcabf')); const k = new T.Group(); ikili(k, 'dk_sadirvan', 60); t.g.add(k); t.mallar.push({ g: k, x: X, z: Z }); const d = [-2.05, 0, 2.05], dir = d.flatMap(a => d.map(b => [a, b])).filter(([a, b]) => a || b).map(([a, b]) => [X + a - .12, X + a + .12, Z + b - .12, Z + b + .12, 2.4]);
  return { ...t.bitir(), kutular: [[X - .8, X + .8, Z - .8, Z + .8, 1.2], ...dir], x0: X - 1, x1: X + 1, sag: null, derin: az, yuk: .05, yaya: 0, orta: [X, Z, 2.85] };
}

/** Caminin kapısının önündeki revak: sağ ucu duvarın köşesinde durur, arkasındaki duvarı değiştirmez */
export function revak(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_revak', 45); t.ic.push(kt(3, 3.7, .64, .655, .3, .9, '#5d4f49')); t.levha(2, 3.27, 3.87, 2.6, 2.84, 2.108, (c, w, h, s) => { c.fillStyle = '#8f5a41'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .72, w * .9, '#f0b45a'); }, 200);
  return { ...t.bitir(), kutular: [[0, 7, 0, 2.15, 3], [-1.6, 0, 0, 1.05, .65]], x0: 0, x1: OZEL.revak.boy, sag: OZEL.revak.boy, derin: az, yuk: .02, yaya: 0 };
}

/* ---- köşedeki beyaz bina ve yanındaki alçak bina ---- */
const harf = (c: C, w: number, h: number, s: string) => { c.clearRect(0, 0, w, h); if (!s) return; ortala(c, s, w / 2 + h * .05, h * .6, h * .86, w * .94, 'rgba(20,8,4,.6)'); ortala(c, s, w / 2, h * .54, h * .86, w * .94, '#fbfaf6'); };
export function alcak(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_alcak', 45, 0, 1, 5.7); for (const [a, b, y] of [[.55, 1.65, .35], [1.65, 2.65, .06], [5.75, 6.75, .06], [6.75, 7.7, .3], [7.7, 10.7, .06]]) t.pencere(a, b, y, 2.5); t.oda(.35, 2.8, 3.4, '#e9e5da', '#b3ab9d', RK, 611); t.oda(5.65, 10.9, 4.2, '#efe7da', '#a8a094'); i.push(kt(8, 10.6, 0, 1.05, -3, -2.4, '#c4242c'), kt(8, 10.6, 1.05, 1.35, -2.9, -2.5, '#d9e6ea'), kt(8, 10.6, 1.8, 2.3, -4.15, -4.1, '#c4242c')); for (const x of [6.4, 7.6]) i.push(kt(x - .35, x + .35, .72, .76, -1.8, -1.1, '#efece4'), kt(x - .03, x + .03, 0, .72, -1.48, -1.42, '#8d9294'));
  resim(t, 6.8, 7.66, .36, 2.08, -.05, 180, 360, c => { c.fillStyle = '#f6f1e8'; c.fillRect(0, 0, 180, 360); for (const [y, k] of [[8, 612], [128, 613], [248, 614]] as [number, number][]) { c.save(); c.translate(10, y); const o = document.createElement('canvas'); o.width = 160; o.height = 100; tabak(k)(o.getContext('2d')!); c.drawImage(o, 0, 0); c.restore(); } });
  t.levha(2, .6, 2.65, 2.47, 2.88, .172, harf, 230, true); t.levha(3, 6.4, 10.3, 2.47, 2.91, .172, harf, 230, true); const u = ustKur(t.g, 'alcak', 2);
  return { ...t.bitir(), ust: u, kutular: [], x0: 0, x1: OZEL.alcak.boy, sag: null, derin: az, yuk: .02, yaya: 0 };
}
export function kose(): Vitrin {
  const t = tezgah(), i = t.ic, r = rng(621); ikili(t.g, 'dk_kose', 45, 0, 1, 5.85); t.pencere(.35, 1.25, .3, 2.5); t.pencere(1.25, 2.4, .06, 2.5); t.pencere(2.65, 6, .14, 2.5); t.oda(.1, 2.6, 3.6, '#ece9e2', '#b9b2a5', ['#c4242c', '#efe9da', '#26282c'], 622); t.oda(2.65, 6.1, 4.2, '#ece8e0', '#b9b2a5');
  for (const x of [2.9, 4.5]) { i.push(kt(x, x + 1.4, 1.6, 1.63, -3.4, -3.37, '#4a4d50')); for (let q = x + .05; q < x + 1.35; q += .09) i.push(kt(q, q + .06, .75 + r() * .2, 1.58, -3.6, -3.2, ['#2f4a6d', '#7a3340', '#4d5b45', '#b9a88a', '#2b2c30'][Math.floor(r() * 5)])); }
  [['#8a5a3c', 3.1, .15], ['#e9dfd2', 3.75, 0], ['#d9607c', 4.5, -.1], ['#c23a52', 5.2, -.2]].forEach(([c, x, a]) => { const m = new T.Mesh(orgu('dk_manken'), boyali(c as string)); m.position.set(x as number, .02, -.6); m.rotation.y = a as number; m.castShadow = m.receiveShadow = true; t.g.add(m); }); resim(t, .4, 1.2, .5, 2.2, -.05, 120, 255, ilan(623, '#c4242c', 1, 3));
  t.levha(2, .75, 3.1, 2.47, 2.9, .172, harf, 230, true); t.levha(3, 3.5, 5.95, 2.47, 2.9, .172, harf, 230, true); t.levha(4, 7.3, 11.05, 2.47, 2.9, .172, harf, 230, true);
  const afis = t.levha(5, 5.5, 8.4, 7.7, 11.2, .12, (c, w, h, s) => { c.fillStyle = '#f1e2a4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1d1d1f'; c.lineWidth = h * .03; c.beginPath(); for (const x of [.3, .42]) { c.moveTo(w * x, h * .17); c.lineTo(w * (x + .12), h * .05); } c.moveTo(w * .54, h * .17); c.lineTo(w * .64, h * .05); c.lineTo(w * .74, h * .17); c.stroke(); const l = s.split(' '), a = l[0] || '', b = l.slice(1).join(' '); c.fillStyle = '#c4242c'; c.fillRect(w * .05, h * .27, w * .9, h * .19); ortala(c, a, w / 2, h * .37, h * .19, w * .8, '#ffffff'); ortala(c, b, w / 2, h * .57, h * .2, w * .88, '#c4242c'); c.fillStyle = '#1d1d1f'; c.fillRect(w * .05, h * .69, w * .9, h * .1); ortala(c, 'KİRALIK - SATILIK', w / 2, h * .745, h * .09, w * .8, '#f7f3e4'); ortala(c, 'GÜVENLE KOLAYCA HIZLICA', w / 2, h * .88, h * .06, w * .8, '#3a3a3c', 700); }, 150);
  const d = asili(3, [afis]), u = ustKur(t.g, 'kose', 2), sac = ikili(t.g, 'dk_kosesacak', 80, 0, 1, 5.85); esyaKoy(t, 'dk_dondurma', 11.9, .9);
  return { ...t.bitir(), ust(k, f) { u(k, f); d(k, f); sac.position.y = k * f; }, kutular: [], x0: 0, x1: OZEL.kose.boy, sag: null, derin: az, yuk: .02, yaya: 0 };
}

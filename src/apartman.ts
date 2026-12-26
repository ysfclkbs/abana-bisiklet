// Halıcı ile şarküterinin olduğu pembe bina, yan sokağın köşesindeki sarı bina (ön ve yan yüzü) ve arkasındaki eş bina.
// Sahibinin fotoğraflarına göre; işletme, marka ve kişi adı, telefon numarası yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/cadde.py
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvas, tex } from './tex';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah, ortala } from './carsi';
import { std, kt } from './kahve';
import { ustKur, resim, esyaKoy, bayrak } from './cadde';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
type Tez = ReturnType<typeof tezgah>;
const derin = (y: number) => Math.max(1, Math.min(7, y - 1.4));
/** Saydam zemine yazı: kullanıcı ad vermediyse boş kalır */
const camYazi = (renk: string) => (c: C, w: number, h: number, s: string) => { c.clearRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .54, h * .8, w * .94, renk); };

/** Dik duran ve yere serilen rulo halılar; sekiz desen tek dokuda */
function halilar(t: Tez, l: [number, number, number, number, number][]) {
  const G = 128, doku = tex(canvas(G * 4, G * 2, c => {
    const r = rng(41), Z = ['#d8d0c2', '#7c2a2c', '#c9c6c0', '#33465f', '#b7a68c', '#e3dfd6', '#6b6f74', '#8f5a3c'], D = ['#8b8378', '#e2c999', '#4c4f55', '#d9d4c6', '#6d4a34', '#a8433c', '#dcdad3', '#ecd9b4'];
    for (let i = 0; i < 8; i++) { c.save(); c.translate((i % 4) * G, i > 3 ? G : 0); c.beginPath(); c.rect(0, 0, G, G); c.clip(); c.fillStyle = Z[i]; c.fillRect(0, 0, G, G); c.strokeStyle = c.fillStyle = D[i]; c.lineWidth = 4;
      if (i % 4 === 0) for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(r() * G, r() * G, 8 + r() * 14, 0, 7); c.stroke(); } else if (i % 4 === 1) { for (let x = 16; x < G; x += 32) for (let y = 16; y < G; y += 32) { c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 14, y); c.lineTo(x, y + 14); c.lineTo(x - 14, y); c.closePath(); (x + y) % 64 ? c.fill() : c.stroke(); } }
      else if (i % 4 === 2) for (let k = 0; k < 40; k++) { c.globalAlpha = .5; c.fillRect(r() * G, r() * G, 4 + r() * 26, 3); } else for (let k = -G; k < G; k += 18) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k + G, G); c.moveTo(k + G, 0); c.lineTo(k, G); c.stroke(); } c.restore(); }
  }), { rep: false }), geo: T.BufferGeometry[] = [], r = rng(43);
  for (const [x0, x1, z, h, yat] of l) for (let x = x0, i = 0; x < x1; i++) { const R = .1 + r() * .05, g = new T.CylinderGeometry(R, R, yat ? yat : h * (.82 + r() * .3), 12), k = Math.floor(r() * 8), u = g.attributes.uv; for (let j = 0; j < u.count; j++) u.setXY(j, ((k % 4) + .03 + u.getX(j) * .94) / 4, ((k > 3 ? 0 : 1) + .03 + u.getY(j) * .94) / 2); const H = (g.parameters as any).height; if (yat) { g.rotateX(Math.PI / 2); g.translate(x + R, .14 + R + (i % 2) * .22, z); } else { g.rotateZ((r() - .5) * .1); g.rotateX(-.06); g.translate(x + R, .14 + H / 2, z + (r() - .5) * .12); } geo.push(g); x += R * 2 + .02 + (r() < .12 ? .25 : 0); }
  t.ek(mergeGeometries(geo)!, std({ map: doku, roughness: .95 }), false);
}
/** Tabakta et, peynir ve yeşillik */
export const tabak = (tohum: number) => (c: C) => { const { width: W, height: H } = c.canvas, q = rng(tohum); c.fillStyle = '#f3efe6'; c.fillRect(0, 0, W, H); for (let i = 0; i < 15; i++) { const x = q() * W, y = H * (.35 + q() * .6), R = H * (.14 + q() * .14); c.fillStyle = ['#b23a33', '#c96a5c', '#f2e6c4', '#8e2b28', '#efd9a0'][i % 5]; c.beginPath(); c.ellipse(x, y, R * 1.3, R, q() * 3, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,240,225,.7)'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, R * .8, R * .55, q() * 3, 0, 5); c.stroke(); } c.fillStyle = '#4f8f45'; for (let i = 0; i < 12; i++) { c.beginPath(); c.ellipse(q() * W, H * (.5 + q() * .45), H * .1, H * .035, q() * 3, 0, 7); c.fill(); } };
/** Ürün resimlerinden ilan sayfası; okunur yazı yoktur */
export const ilan = (tohum: number, zemin: string, en = 3, boy = 5) => (c: C) => { const { width: W, height: H } = c.canvas, r = rng(tohum), RK = ['#c5241f', '#2f6fb0', '#e8b02e', '#3f8a4a', '#d9692a', '#23262a', '#7a4fa0']; c.fillStyle = zemin; c.fillRect(0, 0, W, H); c.fillStyle = RK[Math.floor(r() * 5)]; c.fillRect(0, 0, W, H * .1); const w = W / en, h = H * .88 / boy; for (let j = 0; j < boy; j++) for (let i = 0; i < en; i++) { const x = i * w + w * .08, y = H * .11 + j * h + h * .06; c.fillStyle = '#ffffff'; c.fillRect(x, y, w * .84, h * .88); c.fillStyle = RK[Math.floor(r() * 7)]; r() < .5 ? c.fillRect(x + w * .24, y + h * .1, w * .36, h * .5) : (c.beginPath(), c.ellipse(x + w * .42, y + h * .35, w * .24, h * .22, 0, 0, 7), c.fill()); c.fillStyle = '#c8202a'; c.fillRect(x + w * .1, y + h * .68, w * .4, h * .13); c.fillStyle = 'rgba(40,40,44,.5)'; c.fillRect(x + w * .56, y + h * .7, w * .2, h * .05); } };

/* ---- pembe bina: şarküteri, apartman girişi, halıcı ---- */
export function hali(): Vitrin {
  const EN = OZEL.hali.boy, t = tezgah(), r = rng(47); ikili(t.g, 'dk_hali');
  t.pencere(.15, 2.15, .3, 2.45); t.pencere(2.15, 3, .5, 2.45); t.pencere(3.3, 4.7, .3, 2.45); t.oda(.1, 4.85, 3.8, '#e6e2d8', '#b5ada0', ['#c5241f', '#e8b02e', '#efe9da', '#3f8a4a', '#d9692a', '#8d1c1c'], 48);
  t.ic.push(kt(1.0, 4.2, 0, .95, -2.4, -1.7, '#dfe3e4'), kt(1.0, 4.2, .95, 1.35, -2.3, -1.8, '#b9c6ca')); for (let x = 1.1; x < 4.1; x += .22) t.ic.push(kt(x, x + .17, .97, 1.12 + r() * .1, -2.2, -1.9, ['#b5483e', '#efe0b8', '#8d2f2a', '#f1ead6'][Math.floor(r() * 4)]));
  // camların üstünde beyaz şerit yazı, altında et ve peynir resmi
  for (const [a, b] of [[.2, 2.1], [3.36, 4.64]]) t.levha(2, a, b, 1.98, 2.36, -.052, (c, w, h, s) => { c.fillStyle = '#f7f6f2'; c.fillRect(0, 0, w, h); c.fillStyle = '#d0342b'; c.fillRect(0, h * .9, w, h * .1); ortala(c, s, w / 2, h * .48, h * .66, w * .9, '#cf2f28'); }, 260);
  resim(t, .2, 2.1, .37, .9, -.052, 640, 180, tabak(49)); resim(t, 3.36, 4.64, .37, .9, -.052, 440, 182, tabak(50)); resim(t, 1.27, 1.78, 1.0, 1.9, -.05, 200, 352, bayrak(true));
  // halıcı: vitrin boyunca dizilmiş rulolar
  t.pencere(6.4, 8.75, .3, 2.45); t.pencere(9.3, 10.55, .12, 2.45); t.pencere(10.63, 11.87, .24, 2.02); t.pencere(10.55, 11.95, 2.02, 2.45); t.pencere(11.95, 14.88, .12, 2.45); t.oda(6.25, 14.95, 5, '#d9d2c5', '#8a7f70'); for (let i = 0; i < 9; i++) t.ic.push(kt(6.5 + i * .92, 7.3 + i * .92, .5, 2.4, -4.95, -4.9, ['#7c2a2c', '#c9bfa9', '#33465f', '#a8433c', '#d9d2c0'][i % 5]));
  halilar(t, [[6.55, 8.6, -.55, 1.25, 0], [6.5, 8.65, -1.0, 1.5, 0], [9.4, 10.35, -.55, 1.2, 0], [12.1, 14.75, -.55, 1.15, 0], [12.05, 14.8, -1.0, 1.45, 0], [9.4, 10.3, -2.6, 1.5, 0], [12.2, 14.6, -2.9, 0, 1.9]]);
  t.levha(3, 12.05, 14.8, 2.09, 2.39, -.052, camYazi('#f4f2ec'), 220, true);
  esyaKoy(t, 'dk_icecek', 2.62, .46);
  return { ...t.bitir(), ust: ustKur(t.g, 'hali', 4), kutular: [[2.2, 3.05, .1, .8, 2], [5.9, 6.22, 0, .22, .5]], x0: 0, x1: EN, sag: null, derin, yuk: .15, yaya: 1.7, park: [{ x: 3.1, renk: 1 }, { x: 11.6, renk: 0, ticari: true }] };
}

/* ---- sarı bina: caddeye bakan yüz ---- */
export function sari(): Vitrin {
  const EN = OZEL.sari.boy, t = tezgah(), i = t.ic, r = rng(61); ikili(t.g, 'dk_sari');
  t.pencere(.35, 2.75, .3, 2.45); t.pencere(3.15, 5.4, .3, 2.45); t.pencere(7.8, 9.1, .3, 2.45); t.pencere(9.5, 12.65, .36, 2.45); t.pencere(13.1, 14.25, .3, 2.45); t.pencere(14.42, 15.58, .36, 2.28); t.pencere(15.75, 17.05, .3, 2.45);
  t.oda(.2, 5.7, 4.2, '#d9d5cb', '#8f887c', ['#dfe6ea', '#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da'], 62); t.oda(7.6, 12.8, 4.4, '#e3dfd5', '#a59c8d', ['#c5241f', '#e8b02e', '#efe9da', '#2f6fb0', '#d9692a'], 63); t.oda(12.95, 17.2, 4.6, '#e8e5dc', '#b0a897', ['#c5241f', '#e8b02e', '#3f8a4a', '#2f6fb0', '#efe9da', '#d9692a', '#7a3f8c'], 64);
  for (const [a, b] of [[.7, 2.4], [3.4, 5.1], [8.0, 9.2], [15.9, 16.9]]) { i.push(kt(a, b, 0, .95, -1.5, -.9, '#c9c4b8')); for (let x = a + .05; x < b - .15;) { const w = .1 + r() * .14; i.push(kt(x, x + w, .95, 1.1 + r() * .3, -1.4, -1.0, ['#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da', '#d9692a'][Math.floor(r() * 6)])); x += w + .03; } }
  // camlardaki ürün ilanları
  resim(t, 13.32, 13.98, .95, 2.3, -.05, 300, 614, ilan(65, '#f4f1ea', 3, 6)); resim(t, 15.86, 16.62, .42, 1.02, -.05, 340, 268, ilan(66, '#e8584a', 3, 2)); resim(t, 16.2, 16.66, 1.3, 1.95, -.05, 220, 311, c => { c.fillStyle = '#f0c22e'; c.fillRect(0, 0, 220, 311); c.fillStyle = '#1d1d1f'; c.fillRect(20, 24, 180, 40); c.fillRect(20, 80, 120, 14); c.fillStyle = '#ffffff'; c.fillRect(28, 120, 164, 150); c.fillStyle = '#c8202a'; c.beginPath(); c.arc(110, 195, 52, 0, 7); c.fill(); });
  resim(t, 11.86, 12.54, .62, 1.96, -.05, 300, 592, ilan(67, '#eef3f4', 3, 6)); resim(t, 9.66, 10.14, 1.35, 1.9, -.05, 210, 240, ilan(68, '#f4f1ea', 2, 2));
  t.levha(2, 13.2, 16.95, 2.5, 2.88, .106, camYazi('#2b2b2e'), 200, true); t.levha(3, 9.6, 12.6, 2.5, 2.88, .106, camYazi('#2b2b2e'), 200, true);
  return { ...t.bitir(), ust: ustKur(t.g, 'sari', 3), kutular: [[12.95, 16.35, 0, .8, .36], [9.95, 12.1, 0, .78, .36], [5.85, 7.45, 0, .35, .36]], x0: 0, x1: EN, sag: null, derin, yuk: .15, yaya: 1.9, park: [{ x: 7.4, renk: 5 }] };
}
/* ---- sarı binanın yan sokağa bakan yüzü: koyu kepenkler ---- */
export function yan(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_yan'); t.ic.push(kt(1.4, 1.5, .4, .5, -.13, -.12, FUME));
  return { ...t.bitir(), ust: ustKur(t.g, 'yan', 2), kutular: [], x0: 0, x1: OZEL.yan.boy, sag: null, derin: () => .06, yuk: .15, yaya: .9, park: [{ x: 5, renk: 0 }, { x: 11.4, renk: 1, ticari: true }, { x: 17.4, renk: 1, ticari: true }] };
}
const FUME = '#5a5d66';
/* ---- arkadaki eş bina: aynı üst katlar, altında camlı dükkânlar ---- */
export function arka(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_arka'); const G = [[.6, 4.6], [5.1, 8.6], [9.1, 12.2], [12.8, 16.4], [17, 20.4], [21, 24.4]], RK = ['#dfe6ea', '#4f6a7a', '#c9a24a', '#8d9296', '#b0502c', '#d9d4c6'];
  G.forEach(([a, b], i) => { t.pencere(a, a + .95, .08, 2.5); t.pencere(a + .95, b, .4, 2.5); t.oda(a - .1, b + .1, 3.4, '#dcd8ce', '#968e81', i % 3 === 2 ? undefined : RK, 120 + i); if (i % 2) t.ic.push(kt(a + 1.4, b - .5, .7, .76, -2.2, -1.5, '#7a5232')); });
  for (const [q, a, b] of [[2, 5.05, 8.65], [3, 12.75, 16.45]]) t.levha(q, a + .1, b - .1, 2.53, 2.85, .096, camYazi('#f6f5f0'), 200, true);
  return { ...t.bitir(), ust: ustKur(t.g, 'yan', 2), kutular: [], x0: 0, x1: OZEL.arka.boy, sag: null, derin: () => .06, yuk: .15, yaya: .9, park: [{ x: 4, renk: 10 }, { x: 10.5, renk: 8 }, { x: 18, renk: 0, ticari: true }] };
}

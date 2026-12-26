// Belediye binası: heykel meydanına bakan çıkma (eczane), girinti (turuncu balkonlar, sundurmalı kafe), yola bakan yan yüz ve bitişikteki eş yapı.
// Sahibinin fotoğrafına göre; kurum arması, ilçe, işletme ve kişi adı yoktur. Yerel eksenler cadde.ts'deki gibidir. Cepheler: araclar/blender/merkez.py
import * as T from 'three';
import { rng } from './geo';
import { merge } from './esya';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah, ortala } from './carsi';
import { kt, masa, sandalye } from './kahve';
import { ustKur, resim } from './cadde';
import { tabak } from './apartman';
import type { Vitrin } from './ozel';
type C = CanvasRenderingContext2D;
const RK = ['#c5241f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efe9da', '#d9692a'], FH = 3.4, az = () => .06;
const duz = (zemin: string, renk: string, oran = .7) => (c: C, w: number, h: number, s: string) => { c.fillStyle = zemin; c.fillRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .54, h * oran, w * .92, renk); };
/** Üst katlarda asılı levhalar; bina 3,4 m'lik dört kattan alçaksa görünmez */
const ustte = (l: T.Object3D[]) => { const y0 = l.map(o => o.position.y); return (kat: number, fh: number) => l.forEach((o, i) => { o.visible = kat > 3; o.position.y = y0[i] * fh / FH; o.scale.y = fh / FH; }); };

/* ---- soldaki çıkma: eczane, duvarında dikey BELEDİYE yazısı ---- */
export function belsol(): Vitrin {
  const t = tezgah(), r = rng(301); ikili(t.g, 'dk_belsol'); for (const [a, b] of [[.95, 3.3], [3.5, 5.8], [6, 8.2]]) t.pencere(a, b, .62, 2.5);
  t.oda(.8, 8.3, 4, '#f0efea', '#c9c5bb', ['#eef2f4', '#dfe8ee', '#c5241f', '#3f8a4a', '#2f6fb0', '#f4efe0'], 302); t.ic.push(kt(2.5, 6.5, 0, 1.0, -2.8, -2.2, '#e9e7e2'), kt(2.45, 6.55, 1, 1.05, -2.85, -2.15, '#c9ccce')); for (let x = 1.1; x < 8;) { const w = .1 + r() * .16; t.ic.push(kt(x, x + w, .66, .8 + r() * .24, -.55, -.35, ['#ffffff', '#dfe8ee', '#c5241f', '#3f8a4a'][Math.floor(r() * 4)])); x += w + .05 + r() * .1; }
  t.levha(2, 2.36, 6.84, 2.55, 3.25, .235, duz('#f3f2ee', '#c21f2a', .84), 230);
  const dik = (c: C, w: number, h: number, s: string) => { c.clearRect(0, 0, w, h); c.scale(1.9, 1); w /= 1.9; const l = [...s.slice(0, 14)], k = h / Math.max(8, l.length); l.forEach((q, i) => { ortala(c, q, w / 2 + 5, k * (i + .54) + 5, Math.min(k * .98, w * 1.25), w * .9, 'rgba(60,54,48,.55)'); ortala(c, q, w / 2, k * (i + .54), Math.min(k * .98, w * 1.25), w * .9, '#fbfaf7'); }); };
  const B = t.levha(3, 7.62, 8.42, 4.5, 11.6, .09, dik, 150, true), d = ustte([B]), u = ustKur(t.g, 'belsol', 3);
  return { ...t.bitir(), ust(k, f) { u(k, f); d(k, f); }, kutular: [[.7, 9.1, 0, 1.22, .4]], x0: 0, x1: OZEL.belsol.boy, sag: null, derin: az, yuk: .02, yaya: 1.5 };
}
/** çıkmanın yan yüzü */
export function belara(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_belara'); t.pencere(1, 3.1, .08, 2.5); t.oda(.9, 3.2, 3, '#ecebe6', '#c4bfb4', RK, 303);
  return { ...t.bitir(), ust: ustKur(t.g, 'belara', 1), kutular: [], x0: 0, x1: OZEL.belara.boy, sag: null, derin: az, yuk: .02, yaya: 0 };
}
/* ---- girinti: turuncu balkonlar, altında giriş; sağda gençlik merkezi, altında sundurmalı kafe ---- */
export function belsag(): Vitrin {
  const t = tezgah(), i = t.ic; ikili(t.g, 'dk_belsag'); t.pencere(.2, 3.25, .06, 2.5); t.pencere(3.5, 6, .4, 2.5); t.pencere(7.2, 9.3, .4, 2.5); t.oda(.1, 3.35, 5, '#d9d5cb', '#a39c90'); t.oda(3.45, 9.45, 5, '#e3d2b4', '#8d7760', RK, 304);
  i.push(kt(4, 8.6, 0, 1.1, -3.6, -3, '#6b4630'), kt(3.9, 8.7, 1.1, 1.15, -3.65, -2.95, '#d8d2c4')); for (const [x, z] of [[4.4, -1.4], [8.3, -1.4]]) i.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#7a4a2c'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#2f2620'));
  // camlardaki yemek resimleri ve kırmızı şeritler
  for (const [a, b, k] of [[3.62, 4.66, 305], [4.84, 5.9, 306], [7.32, 8.18, 307]]) resim(t, a, b, .55, 1.35, -.05, 300, 230, tabak(k)); for (const [a, b] of [[3.62, 5.9], [7.32, 9.2]]) resim(t, a, b, 2.1, 2.42, -.05, 256, 40, c => { c.fillStyle = '#b8202a'; c.fillRect(0, 0, 256, 40); c.fillStyle = '#e8b02e'; c.fillRect(0, 34, 256, 6); });
  t.levha(2, 4.6, 8.6, 2.21, 2.52, 2.215, duz('#f0eeea', '#b8202a', .84), 260);
  const yesil = (c: C, w: number, h: number, s: string) => { c.fillStyle = '#eef0f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#35a24b'; c.fillRect(0, 0, w * .3, h); c.strokeStyle = '#fff'; c.lineWidth = h * .05; c.beginPath(); c.arc(w * .15, h * .5, h * .28, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w * .15, h * .4, h * .08, 0, 7); c.fill(); c.fillRect(w * .15 - h * .05, h * .5, h * .1, h * .2); ortala(c, s, w * .645, h * .54, h * .56, w * .64, '#2c7f62'); };
  const kasa = t.ek(merge([kt(3.85, 9.05, -.44, .44, 0, .13, '#c9cdce')]), t.vm); kasa.position.y = 10.32;
  const L = [t.levha(3, 3.88, 9.02, 9.91, 10.73, .135, yesil, 200), kasa, t.levha(4, .2, 1.86, 7.05, 7.98, 1.075, duz('#1d1d20', '#e9e4da', .3), 260), t.levha(5, 1.92, 3.25, 7.05, 7.98, 1.078, duz('#e79ac0', '#8d2358', .34), 260)], d = ustte(L), u = ustKur(t.g, 'belsag', 3), sac = ikili(t.g, 'dk_beltac', 60);
  // sundurmanın altındaki masalar
  const KH = '#5b3a26', dort = (x: number, z: number) => t.koy(x, z, [...masa(.8, .8, '#7a5232'), ...sandalye(-.66, 0, Math.PI / 2, KH), ...sandalye(.66, 0, -Math.PI / 2, KH), ...sandalye(0, -.66, 0, KH)]); dort(4.5, 1.2); dort(8.4, 1.2);
  return { ...t.bitir(), ust(k, f) { u(k, f); d(k, f); sac.position.y = k * f; }, kutular: [[3.7, 5.3, .5, 1.7, .75], [7.6, 9.2, .5, 1.7, .75]], x0: 0, x1: OZEL.belsag.boy, sag: null, derin: () => 4.5, yuk: .03, yaya: 2.4 };
}
/* ---- yola bakan yan yüz ---- */
export function belyan(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_belyan'); for (const [a, b] of [[.3, 3.3], [3.6, 4.7], [6.4, 8], [8.6, 11], [11.5, 13.8]]) t.pencere(a, b, a > 6 ? .06 : .4, 2.5);
  t.oda(.1, 5.8, 3.2, '#e3d2b4', '#8d7760', RK, 311); t.oda(6.2, 8.2, 4, '#d9d5cb', '#a39c90'); t.oda(8.4, 11.2, 3.4, '#e9e5dc', '#a59c8d', RK, 312); t.oda(11.3, 14, 3.4, '#e4e0d6', '#a59c8d', RK, 313); for (const x of [1.2, 2.6]) t.ic.push(kt(x - .4, x + .4, .72, .76, -1.4, -.6, '#7a4a2c'));
  resim(t, 9.7, 10.85, .6, 1.5, -.05, 300, 235, c => { c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, 300, 235); const r = rng(314); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { c.fillStyle = RK[Math.floor(r() * 6)]; c.fillRect(12 + i * 72, 12 + j * 74, 60, 44); c.fillStyle = 'rgba(40,40,44,.5)'; c.fillRect(12 + i * 72, 62 + j * 74, 44, 6); } });
  t.levha(2, 8.35, 11.2, 2.57, 2.91, .166, duz('#c2262c', '#fbf7f0'), 240); t.levha(3, 11.25, 14, 2.57, 2.91, .166, duz('#c2262c', '#fbf7f0'), 240);
  return { ...t.bitir(), ust: ustKur(t.g, 'belyan', 3), kutular: [], x0: 0, x1: OZEL.belyan.boy, sag: null, derin: az, yuk: .15, yaya: 0 };
}
/* ---- bitişikteki eş yapı: sütunlu cephe, altında küçük dükkânlar ---- */
export function belek(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_belek'); [0, 1, 3].forEach(k => { const a = k * 3.4 + .25; t.pencere(a, a + 2.9, .06, 2.5); t.oda(a - .1, a + 3, 3.6, ['#e9e5dc', '#e4dccb', '', '#dfe3e2'][k], '#a59c8d', RK, 320 + k); });
  [2, 3, 4, 5].forEach((q, k) => { const a = k * 3.4 + .15; t.levha(q, a, a + 3.1, 2.57, 2.91, .146, k % 3 ? duz('#eceae5', '#2b2b2e') : duz('#c2262c', '#fbf7f0'), 230); });
  return { ...t.bitir(), ust: ustKur(t.g, 'belek', 2), kutular: [], x0: 0, x1: OZEL.belek.boy, sag: OZEL.belek.boy, derin: y => Math.max(.3, Math.min(2.4, y - .2)), yuk: .15, yaya: 0 };
}

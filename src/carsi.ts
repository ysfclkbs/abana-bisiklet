// Küçük meydanın çevresindeki dükkân cepheleri: eczane, manav, kafe (uzun bina); alçak dükkân sırası; yorgancı ve köşe dükkân.
// Oranlar göz kararıdır. Yerel eksenler: x = caddeden bakınca sol köşeden sağa, y = yukarı, z = meydana doğru (m).
import * as T from 'three';
import { canvas, tex } from './tex';
import { merge, at, B, Cy } from './esya';
import { rng } from './geo';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { std, kt, sandalye, masa, cay, camM, bisikletci } from './kahve';
import type { Vitrin } from './ozel';
const YUK = .172, YAZIT = '"Barlow Condensed","Arial Narrow",Arial';
type Ciz = (c: CanvasRenderingContext2D, w: number, h: number, yazi: string) => void;

// ortak kurucu: katı parçalar, içerisi, camlar, yazılı levhalar ve malların toplandığı tezgâh
export function tezgah() {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], ic: any[] = [], vm = std({ vertexColors: true, side: T.DoubleSide }), mt = std({ vertexColors: true, roughness: .45, metalness: .35 }), cam = camM(), yz: { q: number; yap: (s: string) => void; son: string }[] = [];
  const ek = (geo: T.BufferGeometry, m: T.Material | T.Material[], golge = true, hd: T.Object3D = g) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; hd.add(q); return q; };
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(); ek(merge(l), m, true, k); g.add(k); mallar.push({ g: k, x, z }); };
  // camlar; doğramaları Blender'daki cephededir
  const pencere = (x0: number, x1: number, y0: number, y1: number, z = -.07) => {
    const q = ek(new T.PlaneGeometry(x1 - x0, y1 - y0), cam, false); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); q.renderOrder = 3;
  };
  // dükkânın içi: zemin, tavan, üç duvar ve raflar
  const oda = (x0: number, x1: number, der: number, duvar: string, zem: string, raf?: string[], s = 7, /** sağ duvar: köşe dükkânında yan vitrine açılır */ sag = true) => {
    ic.push(kt(x0, x1, -.02, .01, -der, -.1, zem), kt(x0, x1, 2.7, 2.72, -der, -.1, '#cfcac0'), kt(x0, x1, 0, 2.7, -der - .02, -der, duvar), kt(x0 - .02, x0, 0, 2.7, -der, -.1, duvar), ...(sag ? [kt(x1, x1 + .02, 0, 2.7, -der, -.1, duvar)] : []), kt((x0 + x1) / 2 - .6, (x0 + x1) / 2 + .6, 2.65, 2.69, -der / 2 - .1, -der / 2 + .1, '#ffffff'));
    if (!raf) return; const r = rng(s); for (const y of [.35, .8, 1.25, 1.7]) { ic.push(kt(x0 + .15, x1 - .15, y - .03, y, -der, -der + .35, '#e6e2d8')); for (let x = x0 + .2; x < x1 - .3;) { const w = .08 + r() * .16; ic.push(kt(x, x + w, y, y + .14 + r() * .2, -der + .05, -der + .3, raf[Math.floor(r() * raf.length)])); x += w + .03; } }
  };
  // yazısı değişebilen levha
  const levha = (q: number, x0: number, x1: number, y0: number, y1: number, z: number, ciz: Ciz, px = 170, seffaf = false) => {
    const m = std({ roughness: .55, transparent: seffaf, depthWrite: !seffaf }), o = ek(new T.PlaneGeometry(x1 - x0, y1 - y0), m, false); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); const W = Math.min(2048, Math.round((x1 - x0) * px)), H = Math.round(W * (y1 - y0) / (x1 - x0));
    yz.push({ q, son: '\u0000', yap(s) { m.map?.dispose(); m.map = tex(canvas(W, H, c => ciz(c, W, H, s)), { rep: false }); m.needsUpdate = true; } }); return o;
  };
  return { g, mallar, ic, vm, mt, ek, koy, pencere, oda, levha,
    bitir(): Pick<Vitrin, 'g' | 'mallar' | 'yaz'> { ek(merge(ic), new T.MeshBasicMaterial({ vertexColors: true, color: 0x8a8378 }), false); return { g, mallar, yaz(_, oku) { for (const y of yz) { const s = oku(y.q); if (s !== y.son) { y.son = s; y.yap(s); } } } }; } };
}
export const ortala = (c: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, en: number, renk: string, kal = 800) => { c.font = `${kal} ${px}px ${YAZIT}`; c.fillStyle = renk; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y, en); };

/* ---- uzun bina: eczane, manav, kafe ve üst katlar ---- */
export function carsi(): Vitrin {
  const EN = OZEL.carsi.boy, t = tezgah(); ikili(t.g, 'dk_carsi');

  /* eczane */
  t.pencere(.4, 3.3, .12, 2.62); t.pencere(3.75, 4.95, 0, 2.62); t.pencere(5.3, 8, .12, 2.62);
  t.oda(.2, 8.2, 4, '#e9ebe8', '#d6d2c8', ['#ffffff', '#cfe3ea', '#e9c9c2', '#b9d8bf', '#dfe6ef', '#e8dca6'], 21); t.ic.push(kt(2.6, 5.8, 0, 1.05, -2.9, -2.4, '#f4f3ef'), kt(2.5, 5.9, 1.05, 1.1, -3, -2.3, '#7fae8c'));
  { const r = rng(61); for (const [a, b] of [[.55, 3.15], [5.45, 7.85]]) for (let x = a; x < b; x += .34) { const h = .35 + r() * .5; t.ic.push(kt(x, x + .26, .12, .12 + h, -.55, -.35, ['#f3f1ea', '#dbe7ea', '#f0d6d0', '#cfe0c8'][Math.floor(r() * 4)])); } }

  t.levha(2, 2.85, 6.05, 2.7, 3.58, .222, (c, w, h, s) => { c.fillStyle = '#f7f5f0'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .53, h * .78, w * .92, '#c3281e'); });
  for (const [a, b] of [[.3, 4.2], [4.4, 8.2]]) { const y = 2.5; t.levha(2, a, b, y - .27, y + .005, .775, (c, w, h, s) => { c.fillStyle = '#b92c21'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4efe6'; c.fillRect(0, h - 4, w, 4); ortala(c, s, w / 2, h * .53, h * .86, w * .8, '#f7f3ea'); }); }

  /* manav: önü açık, meyve sebze tezgâhları kaldırımda */
  t.pencere(11.27, 13.75, 0, 2.62);
  t.oda(8.45, 13.95, 3.6, '#b7c2a4', '#a59b88', ['#d9482e', '#e8a22b', '#7fae3a', '#f0d9a0', '#b9372c', '#4f8a3c'], 33);
  t.levha(3, 8.52, 14.08, 2.68, 3.58, .17, (c, w, h, s) => {
    const r = rng(77); c.fillStyle = '#3f7a35'; c.fillRect(0, 0, w, h); const G = [['#d8322a', '#f06a4a'], ['#f08c1f', '#ffc061'], ['#e9c92f', '#fff09a'], ['#6fae35', '#b6dd6b'], ['#7d2c66', '#b765a0'], ['#c2203a', '#f07a7a']];
    for (let i = 0; i < 260; i++) { const x = (i % 2 ? 1 : 0) * w + (i % 2 ? -1 : 1) * Math.pow(r(), 1.25) * w * .3, y = r() * h, R = h * (.07 + r() * .09), q = G[Math.floor(r() * 6)], gr = c.createRadialGradient(x - R * .3, y - R * .35, R * .1, x, y, R); gr.addColorStop(0, q[1]); gr.addColorStop(1, q[0]); c.fillStyle = gr; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); if (r() < .25) { c.fillStyle = '#3f8a35'; c.beginPath(); c.ellipse(x, y - R, R * .7, R * .25, r() * 3, 0, 7); c.fill(); } }
    c.fillStyle = '#c4271f'; c.beginPath(); c.roundRect(w * .22, h * .08, w * .56, h * .74, h * .12); c.fill(); ortala(c, s, w / 2, h * .47, h * .66, w * .5, '#ffffff'); c.fillStyle = '#f3efe2'; c.fillRect(0, h * .88, w, h * .12);
  });
  // kasalar ve üstlerindeki meyveler
  { const r = rng(91), renk: Record<string, string[]> = { kir: ['#b3201f', '#c93028', '#d8553a'], por: ['#ee8a1d', '#f29a2e', '#e67a12'], sar: ['#e6c634', '#efd658'], yes: ['#6da83a', '#8dbf4a', '#4f8f33'], dom: ['#cf2f22', '#de3e2b'], mor: ['#5a2350', '#74336a'], lim: ['#f0d63a', '#e9cb22'], ispanak: ['#2f6d2c', '#3f7f35'] };
    const kasa = (x: number, y: number, z: number, eg: number, c: string): any[] => { const M = at(x, y, z, eg), p = (w: number, h: number, e: number, a: number, b: number, q: number) => [B(w, h, e), c, M.clone().multiply(at(a, b, q))]; return [p(.52, .02, .36, 0, 0, 0), p(.52, .13, .015, 0, .06, .18), p(.52, .13, .015, 0, .06, -.18), p(.015, .13, .36, .26, .06, 0), p(.015, .13, .36, -.26, .06, 0)]; };
    const tez = (X: number, w: number, ust: string[][]) => { const l: any[] = [], n = ust[0].length, gx = w / n; for (let a = 0; a < 3; a++) { const y = .42 + a * .27, z = .42 - a * .36; l.push(kt(-w / 2, w / 2, 0, y - .06, z - .18, z + .16, a ? '#6f665a' : '#5d564c')); for (let i = 0; i < n; i++) { const x = -w / 2 + gx * (i + .5), k = renk[ust[a][i]]; l.push(...kasa(x, y, z, .38, i % 2 ? '#2a4f9a' : '#23262b')); const M = at(x, y, z, .38); for (let q = 0; q < 26; q++) { const R = .042 + r() * .012; l.push([new T.SphereGeometry(R, 6, 4), k[Math.floor(r() * k.length)], M.clone().multiply(at(((q % 6) - 2.5) * .082 + (r() - .5) * .02, .1 + r() * .05, (Math.floor(q / 6) - 1.7) * .08))]); } } }
      for (let i = 0; i < n; i++) l.push(...kasa(-w / 2 + gx * (i + .5), .06, .78, 0, i % 3 ? '#23262b' : '#2a4f9a'), kt(-w / 2 + gx * (i + .5) - .22, -w / 2 + gx * (i + .5) + .22, .07, .17, .62, .94, ['#7d9b45', '#b98a4a', '#5f8f3a', '#c9b26a'][i % 4])); t.koy(X, .55, l); };
    tez(9.85, 2.5, [['kir', 'yes', 'sar', 'kir'], ['kir', 'kir', 'lim', 'yes'], ['dom', 'sar', 'kir', 'mor']]); tez(12.65, 2.3, [['por', 'yes', 'dom', 'ispanak'], ['por', 'por', 'dom', 'yes'], ['por', 'lim', 'yes', 'ispanak']]);
    t.koy(11.25, 1.55, [kt(-.28, .28, 0, .3, -.2, .2, '#2a4f9a'), kt(-.26, .26, .3, .36, -.18, .18, '#c9862e')]); t.koy(14.0, 1.0, [kt(-.24, .24, 0, .62, -.2, .2, '#e9e6dd'), kt(-.24, .24, .62, .9, -.2, .2, '#d9d4c6')]); }

  /* kafe: beyaz doğramalı camlar, koyu tente, kırmızı sandalyeler */
  t.pencere(14.2, 17.45, .1, 2.62); t.pencere(17.8, 19, 0, 2.62); t.pencere(19, EN - .35, .1, 2.62);
  t.oda(14.15, EN - .1, 4.4, '#cbb999', '#8b7a63'); for (const [x, z] of [[15.2, -1.3], [17, -2.4], [19.8, -1.4], [18.4, -3.2]]) { t.ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#8a5a34'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const e of [-.65, .65]) t.ic.push(kt(x + e - .19, x + e + .19, .42, .46, z - .19, z + .19, '#a02824'), kt(x + e - .19 + (e > 0 ? .34 : 0), x + e + .19 - (e < 0 ? .34 : 0), .46, .88, z - .19, z + .19, '#a02824')); } t.ic.push(kt(14.6, 17.4, 0, 1.1, -4.1, -3.6, '#6a4630'));
  { const y = 2.5; t.levha(4, 14.35, EN - .1, y - .24, y + .005, 1.175, (c, w, h, s) => { c.fillStyle = '#2f2927'; c.fillRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .53, h * .8, w * .9, '#efe6d4', 700); }, 120); }
  const KZ = '#b3261f'; for (const [x, z] of [[15.3, 1.15], [17.05, 1.2], [19.75, 1.15]]) t.koy(x, z, [...masa(.75, .7), ...cay(-.15, .1), ...cay(.18, -.12), ...sandalye(-.66, .02, Math.PI / 2, KZ), ...sandalye(.66, -.03, -Math.PI / 2, KZ), ...sandalye(.04, .68, Math.PI, KZ)]);
  t.koy(3.4, 1.15, bisikletci('#d8517c'), t.mt); t.koy(1.75, 1.25, bisikletci('#2f7fc4'), t.mt);

  const taban = t.bitir(); let son = '', ug: T.Object3D[] = [];
  /* üst katlar: kat başına bir cephe parçası (panjur, pencere, klima, silme) */
  const ust = (kat: number, fh: number) => { const k = kat + '|' + fh; if (k === son) return; son = k; for (const o of ug) taban.g.remove(o); ug = []; for (let f = 1; f < kat; f++) ug.push(ikili(taban.g, 'dk_carsiust' + (f < 4 ? f : 2 + f % 2), 60, f * fh, fh / 2.95)); };
  return { ...taban, ust, kutular: [[8.55, 13.85, 0, 1.45, 1.3], [14.4, 17.95, .5, 1.95, 1], [18.9, 20.7, .5, 1.95, 1], [.6, 4.6, 1, 1.5, .9]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 2.6 };
}

/* ---- alçak sıra: kuaför, kırmızı dükkân, terzi, mor tenteli kafe ---- */
export function sira(): Vitrin {
  const EN = OZEL.sira.boy, t = tezgah(); ikili(t.g, 'dk_sira');
  // kuaför
  t.pencere(.35, 2.85, .48, 2.5); t.pencere(3.05, 3.95, .04, 2.5);
  t.levha(2, .42, 2.78, 2.1, 2.42, -.025, (c, w, h, s) => { c.fillStyle = '#f4f4f1'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .55, h * .82, w * .94, '#1c3f86'); });
  t.oda(.2, 4.05, 3.2, '#dfe4e8', '#b9b4aa'); for (const x of [1, 2.2, 3.3]) t.ic.push(kt(x - .3, x + .3, 1, 2, -3.18, -3.14, '#a9c3cf'), kt(x - .28, x + .28, .42, .55, -2.3, -1.8, '#1f2226'), kt(x - .28, x + .28, .55, 1.15, -1.85, -1.75, '#1f2226'), kt(x - .05, x + .05, 0, .42, -2.1, -2, '#9da1a4')); { const r = rng(17); for (let i = 0; i < 9; i++) t.ic.push(kt(.45 + i * .27, .66 + i * .27, .5, .75 + r() * .7, -.3, -.24, ['#23314f', '#3b5583', '#1b2230'][i % 3])); }
  // kırmızı dükkân
  t.pencere(4.6, 6.1, .1, 2.5); t.pencere(6.1, 7.2, .02, 2.5);
  t.oda(4.2, 7.6, 3, '#e6d9c4', '#a89c88', ['#c5241f', '#e8b02e', '#7fae3a', '#f0ead8'], 45); t.ic.push(kt(4.7, 7, 0, 1.05, -1.9, -1.4, '#c5241f'), kt(4.7, 7, 1.05, 1.35, -1.9, -1.45, '#d9e6ea'));
  t.levha(3, 4.12, 7.68, 2.2, 2.82, .147, (c, w, h, s) => { c.fillStyle = '#c4221c'; c.fillRect(0, 0, w, h); const R = h * .36, x = h * .56, y = h * .5; c.fillStyle = '#f7e9cf'; c.beginPath(); c.ellipse(x, y, R * 1.2, R, 0, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#8b2c16' : '#a53a1c'; c.beginPath(); c.ellipse(x + Math.cos(i * .7) * R * .6, y + Math.sin(i * .7) * R * .5, R * .28, R * .16, i, 0, 7); c.fill(); } ortala(c, s, w * .58, h * .54, h * .8, w * .68, '#ffffff'); });
  { const m = std({ map: tex(canvas(256, 340, c => { c.fillStyle = '#1d3a1c'; c.fillRect(0, 0, 256, 340); const r = rng(5); for (let i = 0; i < 90; i++) { c.fillStyle = ['#4f8f33', '#79b04a', '#a8361c', '#c94f2a', '#e3c23a'][Math.floor(r() * 5)]; c.beginPath(); c.ellipse(r() * 256, 110 + r() * 230, 10 + r() * 22, 6 + r() * 14, r() * 3, 0, 7); c.fill(); } ortala(c, 'ACILI', 128, 40, 50, 230, '#f4d23a'); ortala(c, 'ACISIZ', 128, 88, 44, 230, '#ffffff'); }), { rep: false }), roughness: .5 }), q = t.ek(new T.PlaneGeometry(1.2, 1.5), m, false); q.position.set(5.35, .92, -.02); }
  // terzi
  t.pencere(7.9, 9.85, .5, 2.5); t.pencere(9.85, 11, .03, 2.5);
  t.oda(7.7, 11.2, 3.2, '#d9d4c7', '#a69a86', ['#2f4a7a', '#7a2f3c', '#d9cdb3', '#4d6b58', '#8a8f96'], 88); t.ic.push(kt(8.2, 9.6, .7, .76, -1.8, -1.1, '#8a5a34'), kt(8.6, 9, .76, 1.05, -1.6, -1.3, '#22262a'), kt(9.1, 9.6, .4, .48, -.95, -.5, '#1f2226'), kt(9.1, 9.6, .48, 1.05, -.5, -.44, '#1f2226'));
  t.levha(4, 8.55, 10.75, 2.2, 2.68, .03, (c, w, h, s) => { c.fillStyle = '#1f3f92'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8ecf5'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); ortala(c, s, w / 2, h * .54, h * .74, w * .88, '#ffffff'); });
  // kafe
  t.pencere(11.9, 15.3, .06, 2.3, -.04); t.pencere(16.1, 17.75, .06, 2.3, -.04);
  t.oda(11.4, EN - .1, 4, '#d9cfc0', '#9b8b74'); for (const [x, z] of [[12.6, -1.2], [14.4, -1.4], [16.8, -1.2], [13.4, -2.9], [15.8, -2.8]]) { t.ic.push(kt(x - .35, x + .35, .72, .75, z - .35, z + .35, '#efece4'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#d8d5cd')); for (const e of [-.6, .6]) t.ic.push(kt(x + e - .18, x + e + .18, .42, .46, z - .18, z + .18, '#f4f2ec'), kt(x + e - .18 + (e > 0 ? .33 : 0), x + e + .18 - (e < 0 ? .33 : 0), .46, .9, z - .18, z + .18, '#f4f2ec')); }
  t.levha(5, 15.32, 16.08, 2.36, 2.86, .06, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.fillStyle = '#e9e5da'; c.beginPath(); c.ellipse(w / 2, h / 2, w * .49, h * .48, 0, 0, 7); c.fill(); c.fillStyle = '#26302c'; c.beginPath(); c.ellipse(w / 2, h / 2, w * .45, h * .43, 0, 0, 7); c.fill(); c.strokeStyle = '#e9e5da'; c.lineWidth = h * .035; c.beginPath(); c.ellipse(w * .48, h * .33, w * .1, h * .1, 0, 0, Math.PI); c.closePath(); c.stroke(); c.beginPath(); c.arc(w * .6, h * .37, h * .05, 0, 7); c.stroke(); ortala(c, s, w / 2, h * .66, h * .3, w * .72, '#f3efe4', 700); }, 520, true);
  // önündekiler: saksılar, turuncu bariyer, sandalyeler
  for (const x of [15.7, 17.95]) t.koy(x, .34, [[Cy(.17, .12, .3, 14), '#b0532f', at(0, .15, 0)], [new T.IcosahedronGeometry(.24, 1), '#4c7a3a', at(0, .46, 0)], [new T.IcosahedronGeometry(.15, 1), '#6a9a4a', at(.1, .62, .04)]]); t.koy(1.4, .75, [...sandalye(-.35, 0, 0, '#2c2f33'), ...sandalye(.35, .04, .1, '#2c2f33')]); t.koy(8.75, .8, [...masa(.6, .6), ...cay(.05, .02), ...sandalye(-.6, 0, Math.PI / 2, '#2c2f33'), ...sandalye(.6, 0, -Math.PI / 2, '#2c2f33')]);

  return { ...t.bitir(), kutular: [[.8, 2, .4, 1.1, 1], [7.95, 9.55, .45, 1.15, 1]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 1.9 };
}

/* ---- arkadaki bina: kafenin devamı, yorgancı, köşe dükkân ---- */
export function yorganci(): Vitrin {
  const EN = OZEL.yorganci.boy, t = tezgah(); ikili(t.g, 'dk_yorganci');
  t.pencere(.3, 3.1, .1, 2.6); t.pencere(3.45, 6.15, .1, 2.6); t.pencere(6.6, 9, .12, 2.6); t.pencere(9, 10.2, .02, 2.6); t.pencere(10.7, 11.9, .02, 2.6); t.pencere(11.9, 14.7, .3, 2.6);
  t.oda(.1, 6.3, 4, '#c6b494', '#8b7a63'); for (const [x, z] of [[1.4, -1.3], [3, -2.4], [4.8, -1.4]]) { t.ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#8a5a34'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const e of [-.65, .65]) t.ic.push(kt(x + e - .19, x + e + .19, .42, .46, z - .19, z + .19, '#a02824'), kt(x + e - .19 + (e > 0 ? .34 : 0), x + e + .19 - (e < 0 ? .34 : 0), .46, .88, z - .19, z + .19, '#a02824')); }
  // yorgan yığınları
  t.oda(6.5, 10.4, 3, '#e6e2d6', '#a99c86'); { const r = rng(29), C = ['#c94b6b', '#4f7fb5', '#e3c25a', '#7a5aa0', '#5aa37a', '#e08a4a', '#f0ebe0']; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) t.ic.push(kt(6.7 + i * .4, 7.06 + i * .4, .13 + j * .2, .31 + j * .2, -1.1 - (i % 2) * .4, -.5, C[Math.floor(r() * 7)])); }
  t.oda(10.6, EN - .1, 3.2, '#e2ddcf', '#a89c88', ['#c5241f', '#e8b02e', '#3f8a4a', '#2f6fb0', '#f0ead8', '#7a4a2a'], 53);

  t.levha(2, 6.58, 10.22, 2.69, 3.39, .147, (c, w, h, s) => { c.fillStyle = '#eef0e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f5a3c'; c.fillRect(0, h * .7, w, h * .3); c.fillStyle = '#dfe8d8'; for (let i = 0; i < 24; i++) c.fillRect(w * (i + .3) / 24, h * .83, w / 48, h * .05); ortala(c, s, w / 2, h * .37, h * .62, w * .9, '#1f5a3c'); });
  t.levha(3, 10.68, 14.82, 2.69, 3.27, .127, (c, w, h, s) => { c.fillStyle = '#6e2622'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .74, w * .9, '#f3e7c8'); });
  const KZ = '#b3261f'; for (const [x, z] of [[1.55, 1.05], [4.75, 1.05]]) t.koy(x, z, [...masa(.75, .7), ...cay(-.15, .1), ...sandalye(-.66, .02, Math.PI / 2, KZ), ...sandalye(.66, -.03, -Math.PI / 2, KZ), ...sandalye(.04, .66, Math.PI, KZ)]); t.koy(7.6, .5, [kt(-.55, .55, 0, .5, -.25, .25, '#8a6a48'), ...['#c94b6b', '#4f7fb5', '#e3c25a', '#f0ebe0'].map((c, i) => kt(-.5, .5, .5 + i * .15, .64 + i * .15, -.23, .23, c))]); t.koy(13.3, .45, [kt(-.9, .9, 0, .55, -.22, .22, '#6b5a44'), ...[0, 1, 2, 3].map(i => kt(-.85 + i * .44, -.47 + i * .44, .55, .74, -.2, .2, ['#c5241f', '#e8b02e', '#3f8a4a', '#d9d4c6'][i]))]);
  return { ...t.bitir(), kutular: [[.65, 2.45, .4, 1.85, 1], [3.85, 5.65, .4, 1.85, 1], [7, 8.2, .2, .8, 1], [12.35, 14.25, .2, .7, 1]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 2.2 };
}

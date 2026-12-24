// Küçük meydanın çevresindeki dükkân cepheleri: eczane, manav, kafe (uzun bina); alçak dükkân sırası; yorgancı ve köşe dükkân.
// Oranlar göz kararıdır. Yerel eksenler: x = caddeden bakınca sol köşeden sağa, y = yukarı, z = meydana doğru (m).
import * as T from 'three';
import { canvas, tex } from './tex';
import { merge, at, B, Cy } from './esya';
import { Geo } from './dunya';
import { rng, lerp } from './geo';
import { OZEL } from './tabela';
import { std, kt, sandalye, masa, cay, camM, bisikletci } from './kahve';
import type { Vitrin } from './ozel';
const U = 2.95, D0 = -.16, BY = '#eceae4', YUK = .172, YAZIT = '"Barlow Condensed","Arial Narrow",Arial';
type Ciz = (c: CanvasRenderingContext2D, w: number, h: number, yazi: string) => void;

// ortak kurucu: katı parçalar, içerisi, camlar, yazılı levhalar ve malların toplandığı tezgâh
function tezgah() {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], d: any[] = [], ic: any[] = [], vm = std({ vertexColors: true, side: T.DoubleSide }), mt = std({ vertexColors: true, roughness: .45, metalness: .35 }), cam = camM(), yz: { q: number; yap: (s: string) => void; son: string }[] = [];
  const ek = (geo: T.BufferGeometry, m: T.Material | T.Material[], golge = true, hd: T.Object3D = g) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; hd.add(q); return q; };
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(); ek(merge(l), m, true, k); g.add(k); mallar.push({ g: k, x, z }); };
  // çerçeveli cam: n bölme, istenirse yatay kayıtlar
  const pencere = (x0: number, x1: number, y0: number, y1: number, n: number, c = BY, yat: number[] = [], z = -.07) => {
    const w = (x1 - x0) / n; for (let i = 0; i <= n; i++) { const x = x0 + w * i, a = i === 0 ? 0 : i === n ? -.06 : -.03; d.push(kt(x + a, x + a + .06, y0, y1, z - .04, z + .04, c)); } for (const y of [y0, y1 - .06, ...yat]) d.push(kt(x0, x1, y, y + (yat.includes(y) ? .035 : .06), z - .04, z + .04, c));
    const q = ek(new T.PlaneGeometry(x1 - x0, y1 - y0), cam, false); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); q.renderOrder = 3;
  };
  // dükkânın içi: zemin, tavan, üç duvar ve raflar
  const oda = (x0: number, x1: number, der: number, duvar: string, zem: string, raf?: string[], s = 7) => {
    ic.push(kt(x0, x1, -.02, .01, -der, -.1, zem), kt(x0, x1, 2.7, 2.72, -der, -.1, '#cfcac0'), kt(x0, x1, 0, 2.7, -der - .02, -der, duvar), kt(x0 - .02, x0, 0, 2.7, -der, -.1, duvar), kt(x1, x1 + .02, 0, 2.7, -der, -.1, duvar), kt((x0 + x1) / 2 - .6, (x0 + x1) / 2 + .6, 2.65, 2.69, -der / 2 - .1, -der / 2 + .1, '#ffffff'));
    if (!raf) return; const r = rng(s); for (const y of [.35, .8, 1.25, 1.7]) { ic.push(kt(x0 + .15, x1 - .15, y - .03, y, -der, -der + .35, '#e6e2d8')); for (let x = x0 + .2; x < x1 - .3;) { const w = .08 + r() * .16; ic.push(kt(x, x + w, y, y + .14 + r() * .2, -der + .05, -der + .3, raf[Math.floor(r() * raf.length)])); x += w + .03; } }
  };
  // yazısı değişebilen levha
  const levha = (q: number, x0: number, x1: number, y0: number, y1: number, z: number, ciz: Ciz, px = 170, seffaf = false) => {
    const m = std({ roughness: .55, transparent: seffaf, depthWrite: !seffaf }), o = ek(new T.PlaneGeometry(x1 - x0, y1 - y0), m, false); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); const W = Math.min(2048, Math.round((x1 - x0) * px)), H = Math.round(W * (y1 - y0) / (x1 - x0));
    yz.push({ q, son: '\u0000', yap(s) { m.map?.dispose(); m.map = tex(canvas(W, H, c => ciz(c, W, H, s)), { rep: false }); m.needsUpdate = true; } }); return o;
  };
  // eğik tente; ön eteği sarkar
  const tente = (x0: number, x1: number, y: number, e: number, dus: number, etek: number, c: string, cz?: string) => {
    const t = new Geo, n = Math.max(1, Math.round((x1 - x0) / .3)), K = new T.Color(c), L = new T.Color(cz || c), yy = (z: number) => y - dus * z / e, nr = Math.hypot(e, dus); for (let i = 0; i < n; i++) { const a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n), q = i % 2 ? L : K, V = (x: number, yv: number, z: number, ny: number, nz: number, s = 1) => t.v(x, yv, z, 0, ny, nz, 0, 0, q.r * s, q.g * s, q.b * s); t.q(V(a, y, .02, e / nr, dus / nr), V(a, yy(e), e, e / nr, dus / nr), V(b, yy(e), e, e / nr, dus / nr), V(b, y, .02, e / nr, dus / nr)); t.q(V(a, yy(e), e, 0, 1), V(a, yy(e) - etek, e + .01, 0, 1, .8), V(b, yy(e) - etek, e + .01, 0, 1, .8), V(b, yy(e), e, 0, 1)); }
    ek(t.build(), std({ vertexColors: true, side: T.DoubleSide, roughness: .92 })); const b: any[] = [[Cy(.02, .02, x1 - x0, 6), '#b9bcbe', at((x0 + x1) / 2, yy(e) + .01, e - .03, 0, 0, Math.PI / 2)]]; for (const x of [x0 + .15, x1 - .15]) b.push([Cy(.014, .014, Math.hypot(e, dus), 6), '#b9bcbe', at(x, y - dus / 2 - .03, e / 2, Math.PI / 2 + Math.atan2(dus, e))]); ek(merge(b), mt, false); return yy(e);
  };
  return { g, mallar, d, ic, vm, mt, ek, koy, pencere, oda, levha, tente,
    bitir(): Pick<Vitrin, 'g' | 'mallar' | 'yaz'> { ek(merge(d), vm); ek(merge(ic), new T.MeshBasicMaterial({ vertexColors: true, color: 0x8a8378 }), false); return { g, mallar, yaz(_, oku) { for (const y of yz) { const s = oku(y.q); if (s !== y.son) { y.son = s; y.yap(s); } } } }; } };
}
const ortala = (c: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, en: number, renk: string, kal = 800) => { c.font = `${kal} ${px}px ${YAZIT}`; c.fillStyle = renk; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y, en); };

/* ---- uzun bina: eczane, manav, kafe ve üst katlar ---- */
export function carsi(): Vitrin {
  const EN = OZEL.carsi.boy, t = tezgah(), { d } = t, GRI = '#8f9194', KIR = '#c8372a';
  d.push(kt(0, EN, 2.62, U, D0, 0, '#d9d7cf'), kt(0, EN, -1, -.005, -.1, .03, '#77706a'));

  /* eczane */
  for (const [a, b] of [[0, .4], [3.3, 3.75], [4.95, 5.3], [8, 8.45]]) d.push(kt(a, b, 0, 2.62, D0, .02, GRI));
  t.pencere(.4, 3.3, .12, 2.62, 3); t.pencere(3.75, 4.95, 0, 2.62, 2, BY, [2.05]); t.pencere(5.3, 8, .12, 2.62, 3); d.push(kt(.4, 3.3, -.05, .12, D0, .03, '#d9502c'), kt(5.3, 8, -.05, .12, D0, .03, '#d9502c'), kt(4.31, 4.35, .95, 1.25, -.03, .03, '#9a9d9f'));
  t.oda(.2, 8.2, 4, '#e9ebe8', '#d6d2c8', ['#ffffff', '#cfe3ea', '#e9c9c2', '#b9d8bf', '#dfe6ef', '#e8dca6'], 21); t.ic.push(kt(2.6, 5.8, 0, 1.05, -2.9, -2.4, '#f4f3ef'), kt(2.5, 5.9, 1.05, 1.1, -3, -2.3, '#7fae8c'));
  { const r = rng(61); for (const [a, b] of [[.55, 3.15], [5.45, 7.85]]) for (let x = a; x < b; x += .34) { const h = .35 + r() * .5; t.ic.push(kt(x, x + .26, .12, .12 + h, -.55, -.35, ['#f3f1ea', '#dbe7ea', '#f0d6d0', '#cfe0c8'][Math.floor(r() * 4)])); } }
  t.ek(merge([kt(.25, 8.25, 2.66, 3.62, 0, .2, '#efede8'), kt(.28, 2.85, 2.72, 3.56, .2, .215, KIR), kt(6.05, 8.22, 2.72, 3.56, .2, .215, KIR), kt(.25, 8.25, 3.62, 3.68, 0, .24, '#d8d5cd')]), t.vm);
  t.levha(2, 2.85, 6.05, 2.7, 3.58, .222, (c, w, h, s) => { c.fillStyle = '#f7f5f0'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .53, h * .78, w * .92, '#c3281e'); });
  for (const [a, b] of [[.3, 4.2], [4.4, 8.2]]) { const y = t.tente(a, b, 2.66, .75, .16, .02, KIR); t.levha(2, a, b, y - .27, y + .005, .765, (c, w, h, s) => { c.fillStyle = '#b92c21'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4efe6'; c.fillRect(0, h - 4, w, 4); ortala(c, s, w / 2, h * .53, h * .86, w * .8, '#f7f3ea'); }); }

  /* manav: önü açık, meyve sebze tezgâhları kaldırımda */
  d.push(kt(13.75, 14.2, 0, 2.62, D0, .02, GRI), kt(11.2, 11.27, 0, 2.62, -.1, -.02, '#5d6164')); t.pencere(11.27, 13.75, 0, 2.62, 3, '#5d6164', [2.05]);
  t.oda(8.45, 13.95, 3.6, '#b7c2a4', '#a59b88', ['#d9482e', '#e8a22b', '#7fae3a', '#f0d9a0', '#b9372c', '#4f8a3c'], 33);
  t.ek(merge([kt(8.5, 14.1, 2.66, 3.6, 0, .16, '#c9c5bb')]), t.vm);
  t.levha(3, 8.52, 14.08, 2.68, 3.58, .17, (c, w, h, s) => {
    const r = rng(77); c.fillStyle = '#3f7a35'; c.fillRect(0, 0, w, h); const G = [['#d8322a', '#f06a4a'], ['#f08c1f', '#ffc061'], ['#e9c92f', '#fff09a'], ['#6fae35', '#b6dd6b'], ['#7d2c66', '#b765a0'], ['#c2203a', '#f07a7a']];
    for (let i = 0; i < 260; i++) { const x = (i % 2 ? 1 : 0) * w + (i % 2 ? -1 : 1) * Math.pow(r(), 1.25) * w * .3, y = r() * h, R = h * (.07 + r() * .09), q = G[Math.floor(r() * 6)], gr = c.createRadialGradient(x - R * .3, y - R * .35, R * .1, x, y, R); gr.addColorStop(0, q[1]); gr.addColorStop(1, q[0]); c.fillStyle = gr; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); if (r() < .25) { c.fillStyle = '#3f8a35'; c.beginPath(); c.ellipse(x, y - R, R * .7, R * .25, r() * 3, 0, 7); c.fill(); } }
    c.fillStyle = '#c4271f'; c.beginPath(); c.roundRect(w * .22, h * .08, w * .56, h * .74, h * .12); c.fill(); ortala(c, s, w / 2, h * .47, h * .66, w * .5, '#ffffff'); c.fillStyle = '#f3efe2'; c.fillRect(0, h * .88, w, h * .12);
  });
  t.tente(8.55, 14.05, 2.64, 1.75, .3, .2, '#8b8f94');
  // kasalar ve üstlerindeki meyveler
  { const r = rng(91), renk: Record<string, string[]> = { kir: ['#b3201f', '#c93028', '#d8553a'], por: ['#ee8a1d', '#f29a2e', '#e67a12'], sar: ['#e6c634', '#efd658'], yes: ['#6da83a', '#8dbf4a', '#4f8f33'], dom: ['#cf2f22', '#de3e2b'], mor: ['#5a2350', '#74336a'], lim: ['#f0d63a', '#e9cb22'], ispanak: ['#2f6d2c', '#3f7f35'] };
    const kasa = (x: number, y: number, z: number, eg: number, c: string): any[] => { const M = at(x, y, z, eg), p = (w: number, h: number, e: number, a: number, b: number, q: number) => [B(w, h, e), c, M.clone().multiply(at(a, b, q))]; return [p(.52, .02, .36, 0, 0, 0), p(.52, .13, .015, 0, .06, .18), p(.52, .13, .015, 0, .06, -.18), p(.015, .13, .36, .26, .06, 0), p(.015, .13, .36, -.26, .06, 0)]; };
    const tez = (X: number, w: number, ust: string[][]) => { const l: any[] = [], n = ust[0].length, gx = w / n; for (let a = 0; a < 3; a++) { const y = .42 + a * .27, z = .42 - a * .36; l.push(kt(-w / 2, w / 2, 0, y - .06, z - .18, z + .16, a ? '#6f665a' : '#5d564c')); for (let i = 0; i < n; i++) { const x = -w / 2 + gx * (i + .5), k = renk[ust[a][i]]; l.push(...kasa(x, y, z, .38, i % 2 ? '#2a4f9a' : '#23262b')); const M = at(x, y, z, .38); for (let q = 0; q < 26; q++) { const R = .042 + r() * .012; l.push([new T.IcosahedronGeometry(R, 1), k[Math.floor(r() * k.length)], M.clone().multiply(at(((q % 6) - 2.5) * .082 + (r() - .5) * .02, .1 + r() * .05, (Math.floor(q / 6) - 1.7) * .08))]); } } }
      for (let i = 0; i < n; i++) l.push(...kasa(-w / 2 + gx * (i + .5), .06, .78, 0, i % 3 ? '#23262b' : '#2a4f9a'), kt(-w / 2 + gx * (i + .5) - .22, -w / 2 + gx * (i + .5) + .22, .07, .17, .62, .94, ['#7d9b45', '#b98a4a', '#5f8f3a', '#c9b26a'][i % 4])); t.koy(X, .55, l); };
    tez(9.85, 2.5, [['kir', 'yes', 'sar', 'kir'], ['kir', 'kir', 'lim', 'yes'], ['dom', 'sar', 'kir', 'mor']]); tez(12.65, 2.3, [['por', 'yes', 'dom', 'ispanak'], ['por', 'por', 'dom', 'yes'], ['por', 'lim', 'yes', 'ispanak']]);
    t.koy(11.25, 1.55, [kt(-.28, .28, 0, .3, -.2, .2, '#2a4f9a'), kt(-.26, .26, .3, .36, -.18, .18, '#c9862e')]); t.koy(14.0, 1.0, [kt(-.24, .24, 0, .62, -.2, .2, '#e9e6dd'), kt(-.24, .24, .62, .9, -.2, .2, '#d9d4c6')]); }

  /* kafe: beyaz doğramalı camlar, koyu tente, kırmızı sandalyeler */
  for (const [a, b] of [[17.45, 17.8], [EN - .35, EN]]) d.push(kt(a, b, 0, 2.62, D0, .02, GRI)); t.pencere(14.2, 17.45, .1, 2.62, 4, BY, [2.0]); t.pencere(17.8, 19, 0, 2.62, 2, BY, [2.05]); t.pencere(19, EN - .35, .1, 2.62, 3, BY, [2.0]); d.push(kt(14.2, 17.45, -.05, .1, D0, .02, '#a9a49a'), kt(19, EN - .35, -.05, .1, D0, .02, '#a9a49a'));
  t.oda(14.15, EN - .1, 4.4, '#cbb999', '#8b7a63'); for (const [x, z] of [[15.2, -1.3], [17, -2.4], [19.8, -1.4], [18.4, -3.2]]) { t.ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#8a5a34'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const e of [-.65, .65]) t.ic.push(kt(x + e - .19, x + e + .19, .42, .46, z - .19, z + .19, '#a02824'), kt(x + e - .19 + (e > 0 ? .34 : 0), x + e + .19 - (e < 0 ? .34 : 0), .46, .88, z - .19, z + .19, '#a02824')); } t.ic.push(kt(14.6, 17.4, 0, 1.1, -4.1, -3.6, '#6a4630'));
  { const y = t.tente(14.35, EN - .1, 2.78, 1.15, .28, .02, '#3b3431'); t.levha(4, 14.35, EN - .1, y - .24, y + .005, 1.165, (c, w, h, s) => { c.fillStyle = '#2f2927'; c.fillRect(0, 0, w, h); if (s) ortala(c, s, w / 2, h * .53, h * .8, w * .9, '#efe6d4', 700); }, 120); }
  const KZ = '#b3261f'; for (const [x, z] of [[15.3, 1.15], [17.05, 1.2], [19.75, 1.15]]) t.koy(x, z, [...masa(.75, .7), ...cay(-.15, .1), ...cay(.18, -.12), ...sandalye(-.66, .02, Math.PI / 2, KZ), ...sandalye(.66, -.03, -Math.PI / 2, KZ), ...sandalye(.04, .68, Math.PI, KZ)]);
  t.koy(3.4, 1.15, bisikletci('#d8517c'), t.mt); t.koy(1.75, 1.25, bisikletci('#2f7fc4'), t.mt);

  const taban = t.bitir(); let son = '', ug: T.Object3D[] = [];
  /* üst katlar: koyu gri söveli pencereler, inik panjurlar, geniş çıkmalı pencereler */
  const KOYU = '#565a60', kepM = std({ map: tex(canvas(16, 128, c => { for (let y = 0; y < 128; y += 8) { c.fillStyle = '#f0efea'; c.fillRect(0, y, 16, 8); c.fillStyle = '#cfcdc6'; c.fillRect(0, y + 6, 16, 2); } })), roughness: .6 }), koyuCam = std({ color: 0x27323a, roughness: .12, metalness: .35, envMapIntensity: 1.5 });
  const ust = (kat: number, fh: number) => {
    const k = kat + '|' + fh; if (k === son) return; son = k; for (const o of ug as T.Mesh[]) { o.geometry.dispose(); taban.g.remove(o); } ug = []; const l: any[] = [], cl: any[] = [], kp: T.BufferGeometry[] = [], r = rng(408);
    const klima = (x: number, y: number) => l.push(kt(x - .42, x + .42, y, y + .58, .06, .36, '#e6e4dd'), [Cy(.2, .2, .02, 20), '#8d9092', at(x - .1, y + .29, .365, Math.PI / 2)], [Cy(.05, .05, .03, 10), '#c9c9c4', at(x - .1, y + .29, .37, Math.PI / 2)], kt(x - .36, x - .3, y - .1, y, .02, .34, '#777'), kt(x + .3, x + .36, y - .1, y, .02, .34, '#777'));
    for (let f = 1; f < kat; f++) {
      const y0 = f * fh + .78, y1 = Math.min(f * fh + 2.32, (f + 1) * fh - .3);
      for (const [cx, w, tip] of [[1.9, 2.7, 1], [5.6, 2.3, 1], [9.35, 2.0, 0], [12.5, 2.9, 2], [16, 1.55, 0], [19.2, 1.75, 0]]) {
        const a = cx - w / 2, b = cx + w / 2, z = tip === 2 ? .2 : 0, y = tip === 2 && f > 1 ? y0 - .2 : y0;
        if (tip === 2) { l.push(kt(a - .16, b + .16, y1 + .1, y1 + .48, 0, z + .1, KOYU), kt(a - .16, b + .16, f > 1 ? y - .42 : y - .08, f > 1 ? y - .1 : y, 0, z + .1, KOYU), kt(a - .1, b + .1, f > 1 ? y - .1 : y, y1 + .1, 0, z, '#dcdad2')); }
        else for (const [p, q, s, u] of [[a - .16, a, y - .16, y1 + .16], [b, b + .16, y - .16, y1 + .16], [a, b, y1, y1 + .16], [a, b, y - .16, y]]) l.push(kt(p, q, s, u, 0, .07, KOYU));
        const kapali = tip === 1 ? r() < .72 : r() < .12;
        if (kapali) { const g = new T.PlaneGeometry(w, y1 - y), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 1.5); g.applyMatrix4(at(cx, (y + y1) / 2, z + .035)); kp.push(g); l.push(kt(a, b, y1 - .02, y1 + .02, z, z + .06, '#e9e8e3')); continue; }
        cl.push(kt(a, b, y, y1, z, z + .012, '#ffffff')); const n = tip === 2 ? 4 : 2; for (let i = 0; i <= n; i++) { const x = lerp(a, b - .06, i / n); l.push(kt(x, x + .06, y, y1, z, z + .05, '#f2f1ec')); } for (const v of [y, y1 - .06, ...(tip === 2 ? [lerp(y, y1, .5), lerp(y, y1, .76)] : [])]) l.push(kt(a, b, v, v + (v === y || v === y1 - .06 ? .06 : .03), z, z + .05, '#f2f1ec'));
        if (r() < .75) for (const [p, q] of [[a + .08, a + w * .27], [b - w * .27, b - .08]]) l.push(kt(p, q, y + .06, y1 - .06, z + .012, z + .016, '#e4ded0')); // perde
      }
      l.push(kt(0, EN, (f + 1) * fh - .05, (f + 1) * fh + .02, 0, .035, '#cfcdc5')); if (f > 1 || kat > 2) { const y = f * fh; if (f % 2) klima(7.75, y + 1.75); else klima(3.85, y + 1.7); if (f < 3) klima(14.6 + f * 3.0, y + .1 + f * .35); }
      // baklava biçimli süs
      { const y = f * fh + 1.5; if (f % 2) for (const s of [.42, .3, .16]) l.push([B(s * 1.35, s * 1.35, .03 + (.42 - s) * .1), s === .3 ? '#dcdad2' : KOYU, at(3.72 + (f % 4 === 1 ? 0 : 3.6), y, .02, 0, 0, Math.PI / 4)]); }
    }
    if (!l.length) return; l.push([Cy(.055, .055, (kat - 1) * fh, 10), '#dedcd4', at(14.55, fh + (kat - 1) * fh / 2, .08)]); const vk = (geo: T.BufferGeometry, m: T.Material) => { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = true; taban.g.add(o); ug.push(o); }; vk(merge(l), t.vm); if (cl.length) vk(merge(cl), koyuCam); for (const q of kp) vk(q, kepM);
  };
  return { ...taban, ust, kutular: [[8.55, 13.85, 0, 1.45, 1.3], [14.4, 17.95, .5, 1.95, 1], [18.9, 20.7, .5, 1.95, 1], [.6, 4.6, 1, 1.5, .9]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 2.6 };
}

/* ---- alçak sıra: kuaför, kırmızı dükkân, terzi, mor tenteli kafe ---- */
export function sira(): Vitrin {
  const EN = OZEL.sira.boy, t = tezgah(), { d } = t, G = '#a3a5a8';
  d.push(kt(0, EN, 2.5, U, D0, 0, G), kt(0, EN, -1, .02, -.1, .02, '#7b7873'));
  // kuaför
  d.push(kt(0, .35, 0, 2.5, D0, 0, G), kt(.35, 2.85, 0, .42, D0, 0, G), kt(2.85, 3.05, 0, 2.5, D0, 0, G), kt(3.95, 4.15, 0, 2.5, D0, 0, G), kt(.3, 2.9, .42, .48, D0, .06, '#d9d7d0')); t.pencere(.35, 2.85, .48, 2.5, 4, '#f4f3ef', [2.02]); t.pencere(3.05, 3.95, .04, 2.5, 1, '#f4f3ef', [2.05]); d.push(kt(3.14, 3.86, .1, 1.0, -.09, -.05, '#f4f3ef'), kt(3.78, 3.82, 1, 1.22, -.03, .02, '#9a9d9f'));
  t.levha(2, .42, 2.78, 2.1, 2.42, -.025, (c, w, h, s) => { c.fillStyle = '#f4f4f1'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .55, h * .82, w * .94, '#1c3f86'); });
  t.oda(.2, 4.05, 3.2, '#dfe4e8', '#b9b4aa'); for (const x of [1, 2.2, 3.3]) t.ic.push(kt(x - .3, x + .3, 1, 2, -3.18, -3.14, '#a9c3cf'), kt(x - .28, x + .28, .42, .55, -2.3, -1.8, '#1f2226'), kt(x - .28, x + .28, .55, 1.15, -1.85, -1.75, '#1f2226'), kt(x - .05, x + .05, 0, .42, -2.1, -2, '#9da1a4')); { const r = rng(17); for (let i = 0; i < 9; i++) t.ic.push(kt(.45 + i * .27, .66 + i * .27, .5, .75 + r() * .7, -.3, -.24, ['#23314f', '#3b5583', '#1b2230'][i % 3])); }
  // kırmızı dükkân
  d.push(kt(4.15, 4.6, 0, 2.5, D0, .08, '#c5241f'), kt(7.2, 7.65, 0, 2.5, D0, .08, '#c5241f'), kt(4.15, 7.65, 2.5, 2.62, D0, .08, '#c5241f')); t.pencere(4.6, 6.1, .1, 2.5, 1, '#d7d5ce'); t.pencere(6.1, 7.2, .02, 2.5, 1, '#d7d5ce', [2.05]); d.push(kt(4.6, 6.1, -.02, .1, D0, .02, '#c5241f'));
  t.oda(4.2, 7.6, 3, '#e6d9c4', '#a89c88', ['#c5241f', '#e8b02e', '#7fae3a', '#f0ead8'], 45); t.ic.push(kt(4.7, 7, 0, 1.05, -1.9, -1.4, '#c5241f'), kt(4.7, 7, 1.05, 1.35, -1.9, -1.45, '#d9e6ea'));
  t.ek(merge([kt(4.1, 7.7, 2.18, 2.84, 0, .14, '#8e1814')]), t.vm); t.levha(3, 4.12, 7.68, 2.2, 2.82, .147, (c, w, h, s) => { c.fillStyle = '#c4221c'; c.fillRect(0, 0, w, h); const R = h * .36, x = h * .56, y = h * .5; c.fillStyle = '#f7e9cf'; c.beginPath(); c.ellipse(x, y, R * 1.2, R, 0, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#8b2c16' : '#a53a1c'; c.beginPath(); c.ellipse(x + Math.cos(i * .7) * R * .6, y + Math.sin(i * .7) * R * .5, R * .28, R * .16, i, 0, 7); c.fill(); } ortala(c, s, w * .58, h * .54, h * .8, w * .68, '#ffffff'); });
  { const m = std({ map: tex(canvas(256, 340, c => { c.fillStyle = '#1d3a1c'; c.fillRect(0, 0, 256, 340); const r = rng(5); for (let i = 0; i < 90; i++) { c.fillStyle = ['#4f8f33', '#79b04a', '#a8361c', '#c94f2a', '#e3c23a'][Math.floor(r() * 5)]; c.beginPath(); c.ellipse(r() * 256, 110 + r() * 230, 10 + r() * 22, 6 + r() * 14, r() * 3, 0, 7); c.fill(); } ortala(c, 'ACILI', 128, 40, 50, 230, '#f4d23a'); ortala(c, 'ACISIZ', 128, 88, 44, 230, '#ffffff'); }), { rep: false }), roughness: .5 }), q = t.ek(new T.PlaneGeometry(1.2, 1.5), m, false); q.position.set(5.35, .92, -.02); }
  // terzi
  d.push(kt(7.65, 7.9, 0, 2.5, D0, 0, '#dcdad3'), kt(11, 11.35, 0, 2.5, D0, 0, '#dcdad3'), kt(7.9, 9.85, 0, .5, D0, 0, '#e9e7e1')); t.pencere(7.9, 9.85, .5, 2.5, 2, '#f4f3ef', [2.0]); t.pencere(9.85, 11, .03, 2.5, 1, '#f4f3ef', [2.05]); d.push(kt(9.95, 10.9, .1, .75, -.09, -.05, '#f4f3ef'));
  t.oda(7.7, 11.2, 3.2, '#d9d4c7', '#a69a86', ['#2f4a7a', '#7a2f3c', '#d9cdb3', '#4d6b58', '#8a8f96'], 88); t.ic.push(kt(8.2, 9.6, .7, .76, -1.8, -1.1, '#8a5a34'), kt(8.6, 9, .76, 1.05, -1.6, -1.3, '#22262a'), kt(9.1, 9.6, .4, .48, -.95, -.5, '#1f2226'), kt(9.1, 9.6, .48, 1.05, -.5, -.44, '#1f2226'));
  t.levha(4, 8.55, 10.75, 2.2, 2.68, .03, (c, w, h, s) => { c.fillStyle = '#1f3f92'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8ecf5'; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12); ortala(c, s, w / 2, h * .54, h * .74, w * .88, '#ffffff'); });
  // kafe: çapraz taş kaplama, kareli beyaz camlar
  { const m = std({ map: tex(canvas(512, 256, c => { const r = rng(12); c.fillStyle = '#8b8d90'; c.fillRect(0, 0, 512, 256); c.save(); c.translate(256, 128); c.rotate(-.62); for (let y = -340; y < 340; y += 26) for (let x = -380 + (y / 26 % 2 ? 40 : 0); x < 380; x += 82) { const l = 146 + r() * 34; c.fillStyle = `rgb(${l},${l + 1},${l + 4})`; c.fillRect(x + 1.5, y + 1.5, 79, 23); } c.restore(); })), roughness: .85 }), tas = (a: number, b: number, y0: number, y1: number) => { const g = B(b - a, y1 - y0, .2), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) + a) / 3, (p.getY(i) + y0) / 1.5); t.ek(g, m).position.set((a + b) / 2, (y0 + y1) / 2, -.06); };
    tas(11.35, 11.9, 0, 2.94); tas(15.3, 16.1, 0, 2.94); tas(17.75, EN, 0, 2.94); tas(11.9, 15.3, 2.3, 2.94); tas(16.1, 17.75, 2.3, 2.94); }
  t.pencere(11.9, 15.3, .06, 2.3, 7, '#f4f3ef', [.62, 1.18, 1.74], -.04); t.pencere(16.1, 17.75, .06, 2.3, 4, '#f4f3ef', [.62, 1.18, 1.74], -.04);
  t.oda(11.4, EN - .1, 4, '#d9cfc0', '#9b8b74'); for (const [x, z] of [[12.6, -1.2], [14.4, -1.4], [16.8, -1.2], [13.4, -2.9], [15.8, -2.8]]) { t.ic.push(kt(x - .35, x + .35, .72, .75, z - .35, z + .35, '#efece4'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#d8d5cd')); for (const e of [-.6, .6]) t.ic.push(kt(x + e - .18, x + e + .18, .42, .46, z - .18, z + .18, '#f4f2ec'), kt(x + e - .18 + (e > 0 ? .33 : 0), x + e + .18 - (e < 0 ? .33 : 0), .46, .9, z - .18, z + .18, '#f4f2ec')); }
  // mor kubbe tenteler
  { const k = new Geo, C = [.105, .022, .12], kubbe = (cx: number, a: number, y0: number, h: number, e: number) => { const N = 24, M = 7, id: number[][] = []; for (let i = 0; i <= N; i++) { const s = i / N * Math.PI, c = Math.cos(s), q = Math.sin(s), row: number[] = [], kr = i % 4 === 0 ? .72 : 1; for (let j = 0; j <= M; j++) { const f = j / M * Math.PI / 2, X = c, Y = q * Math.cos(f), Z = q * Math.sin(f), L = Math.hypot(X / a, Y / h, Z / e) || 1; row.push(k.v(cx + X * a, y0 + Y * h, .03 + Z * e, X / a / L, Y / h / L, Z / e / L, 0, 0, C[0] * kr, C[1] * kr, C[2] * kr)); } const d = .17 + .035 * Math.abs(Math.sin(i * Math.PI / 2 + .5)); for (const s2 of [0, d]) row.push(k.v(cx + c * a, y0 - s2, .03 + q * e, c, 0, q, 0, 0, C[0] * .8, C[1] * .8, C[2] * .8)); id.push(row); } for (let i = 0; i < N; i++) { for (let j = 0; j < M; j++) k.q(id[i][j], id[i][j + 1], id[i + 1][j + 1], id[i + 1][j]); k.q(id[i][M + 1], id[i][M + 2], id[i + 1][M + 2], id[i + 1][M + 1]); } };
    kubbe(12.72, .9, 2.06, .72, .85); kubbe(14.55, .9, 2.06, .72, .85); kubbe(16.92, .92, 2.06, .72, .85); t.ek(k.build(), std({ vertexColors: true, side: T.DoubleSide, roughness: .85 })); }
  t.levha(5, 15.32, 16.08, 2.36, 2.86, .06, (c, w, h, s) => { c.clearRect(0, 0, w, h); c.fillStyle = '#e9e5da'; c.beginPath(); c.ellipse(w / 2, h / 2, w * .49, h * .48, 0, 0, 7); c.fill(); c.fillStyle = '#26302c'; c.beginPath(); c.ellipse(w / 2, h / 2, w * .45, h * .43, 0, 0, 7); c.fill(); c.strokeStyle = '#e9e5da'; c.lineWidth = h * .035; c.beginPath(); c.ellipse(w * .48, h * .33, w * .1, h * .1, 0, 0, Math.PI); c.closePath(); c.stroke(); c.beginPath(); c.arc(w * .6, h * .37, h * .05, 0, 7); c.stroke(); ortala(c, s, w / 2, h * .66, h * .3, w * .72, '#f3efe4', 700); }, 520, true);
  // önündekiler: saksılar, turuncu bariyer, sandalyeler
  for (const x of [15.7, 17.95]) t.koy(x, .34, [[Cy(.17, .12, .3, 14), '#b0532f', at(0, .15, 0)], [new T.IcosahedronGeometry(.24, 1), '#4c7a3a', at(0, .46, 0)], [new T.IcosahedronGeometry(.15, 1), '#6a9a4a', at(.1, .62, .04)]]); t.koy(1.4, .75, [...sandalye(-.35, 0, 0, '#2c2f33'), ...sandalye(.35, .04, .1, '#2c2f33')]); t.koy(8.75, .8, [...masa(.6, .6), ...cay(.05, .02), ...sandalye(-.6, 0, Math.PI / 2, '#2c2f33'), ...sandalye(.6, 0, -Math.PI / 2, '#2c2f33')]);
  t.ek(merge([kt(3.35, 3.95, 2.52, 2.9, .02, .3, '#e4e2db'), [Cy(.14, .14, .02, 16), '#8b8e90', at(3.58, 2.71, .305, Math.PI / 2)]]), t.vm);
  return { ...t.bitir(), kutular: [[.8, 2, .4, 1.1, 1], [7.95, 9.55, .45, 1.15, 1]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 1.9 };
}

/* ---- arkadaki bina: kafenin devamı, yorgancı, köşe dükkân ---- */
export function yorganci(): Vitrin {
  const EN = OZEL.yorganci.boy, t = tezgah(), { d } = t, G = '#c9c6bd', KY = '#3b4043';
  d.push(kt(0, EN, 2.6, U, D0, 0, '#dcdad2'), kt(0, EN, -1, -.005, -.1, .02, '#77706a')); for (const [a, b] of [[0, .3], [3.1, 3.45], [6.15, 6.6], [10.2, 10.7], [14.7, EN]]) d.push(kt(a, b, 0, 2.6, D0, .01, G));
  t.pencere(.3, 3.1, .1, 2.6, 4, KY, [2.0]); t.pencere(3.45, 6.15, .1, 2.6, 3, KY, [2.0]); t.pencere(6.6, 9, .12, 2.6, 2, BY); t.pencere(9, 10.2, .02, 2.6, 1, BY, [2.05]); t.pencere(10.7, 11.9, .02, 2.6, 1, BY, [2.05]); t.pencere(11.9, 14.7, .3, 2.6, 3, BY); d.push(kt(.3, 6.15, -.03, .1, D0, .01, '#a9a49a'), kt(6.6, 9, -.03, .12, D0, .01, G), kt(11.9, 14.7, -.03, .3, D0, .01, G));
  t.oda(.1, 6.3, 4, '#c6b494', '#8b7a63'); for (const [x, z] of [[1.4, -1.3], [3, -2.4], [4.8, -1.4]]) { t.ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#8a5a34'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const e of [-.65, .65]) t.ic.push(kt(x + e - .19, x + e + .19, .42, .46, z - .19, z + .19, '#a02824'), kt(x + e - .19 + (e > 0 ? .34 : 0), x + e + .19 - (e < 0 ? .34 : 0), .46, .88, z - .19, z + .19, '#a02824')); }
  // yorgan yığınları
  t.oda(6.5, 10.4, 3, '#e6e2d6', '#a99c86'); { const r = rng(29), C = ['#c94b6b', '#4f7fb5', '#e3c25a', '#7a5aa0', '#5aa37a', '#e08a4a', '#f0ebe0']; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) t.ic.push(kt(6.7 + i * .4, 7.06 + i * .4, .13 + j * .2, .31 + j * .2, -1.1 - (i % 2) * .4, -.5, C[Math.floor(r() * 7)])); }
  t.oda(10.6, EN - .1, 3.2, '#e2ddcf', '#a89c88', ['#c5241f', '#e8b02e', '#3f8a4a', '#2f6fb0', '#f0ead8', '#7a4a2a'], 53);
  { const y = t.tente(.15, 6.3, 2.78, 1.1, .26, .22, '#3b3431'); void y; t.tente(10.6, 14.9, 2.6, 1, .24, .18, '#7d2b28', '#e6dfd0'); }
  t.ek(merge([kt(6.55, 10.25, 2.66, 3.42, 0, .14, '#dcd9cf'), kt(10.65, 14.85, 2.66, 3.3, 0, .12, '#5b2320')]), t.vm);
  t.levha(2, 6.58, 10.22, 2.69, 3.39, .147, (c, w, h, s) => { c.fillStyle = '#eef0e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f5a3c'; c.fillRect(0, h * .7, w, h * .3); c.fillStyle = '#dfe8d8'; for (let i = 0; i < 24; i++) c.fillRect(w * (i + .3) / 24, h * .83, w / 48, h * .05); ortala(c, s, w / 2, h * .37, h * .62, w * .9, '#1f5a3c'); });
  t.levha(3, 10.68, 14.82, 2.69, 3.27, .127, (c, w, h, s) => { c.fillStyle = '#6e2622'; c.fillRect(0, 0, w, h); ortala(c, s, w / 2, h * .54, h * .74, w * .9, '#f3e7c8'); });
  const KZ = '#b3261f'; for (const [x, z] of [[1.55, 1.05], [4.75, 1.05]]) t.koy(x, z, [...masa(.75, .7), ...cay(-.15, .1), ...sandalye(-.66, .02, Math.PI / 2, KZ), ...sandalye(.66, -.03, -Math.PI / 2, KZ), ...sandalye(.04, .66, Math.PI, KZ)]); t.koy(7.6, .5, [kt(-.55, .55, 0, .5, -.25, .25, '#8a6a48'), ...['#c94b6b', '#4f7fb5', '#e3c25a', '#f0ebe0'].map((c, i) => kt(-.5, .5, .5 + i * .15, .64 + i * .15, -.23, .23, c))]); t.koy(13.3, .45, [kt(-.9, .9, 0, .55, -.22, .22, '#6b5a44'), ...[0, 1, 2, 3].map(i => kt(-.85 + i * .44, -.47 + i * .44, .55, .74, -.2, .2, ['#c5241f', '#e8b02e', '#3f8a4a', '#d9d4c6'][i]))]);
  return { ...t.bitir(), kutular: [[.65, 2.45, .4, 1.85, 1], [3.85, 5.65, .4, 1.85, 1], [7, 8.2, .2, .8, 1], [12.35, 14.25, .2, .7, 1]], x0: 0, x1: EN, sag: null, derin: () => .06, yuk: YUK, yaya: 2.2 };
}

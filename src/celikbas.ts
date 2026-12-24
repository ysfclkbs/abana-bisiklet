// Çelikbaş dükkânının vitrini: sahibinin kendi çektiği fotoğrafa göre modellendi.
// Yerel eksenler: x = caddeden bakınca sağ, y = yukarı (0 = dükkân zemini), z = caddeye doğru. Ölçüler metre.
import * as T from 'three';
import { canvas, tex } from './tex';
import { merge, at, B, Cy } from './esya';
import { Geo } from './dunya';
import { rng } from './geo';
import { OZEL, YAZI } from './tabela';
import type { Vitrin } from './ozel';

const SAG = 3.15, SOL = SAG - OZEL.celikbas.boy, MAVI = '#1d3f98', BRONZ = '#7d5a26', KREM = '#ddd5c6';
const yazi = (c: CanvasRenderingContext2D, t: string, x: number, y: number, f: string, r: string, en?: number) => { c.font = f; c.fillStyle = r; c.fillText(t, x, y, en); };
const orta = (c: CanvasRenderingContext2D) => { c.textAlign = 'center'; c.textBaseline = 'middle'; };

function tabelaDoku() {
  return tex(canvas(1536, 416, c => {
    c.fillStyle = '#1b1b1d'; c.fillRect(0, 0, 1536, 416); c.strokeStyle = '#4c4c50'; c.lineWidth = 13;
    for (const s of [0, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = 46 + i * 78 - (j % 2) * 22, y = 178 + j * 82; c.beginPath(); c.arc(s ? 1536 - x : x, y - (s ? 60 : 0), 25, 0, 7); c.stroke(); }
    c.fillStyle = '#d3182c'; c.beginPath(); c.moveTo(250, 0); c.quadraticCurveTo(90, 208, 250, 416); c.lineTo(1286, 416); c.quadraticCurveTo(1446, 208, 1286, 0); c.fill();
    c.fillStyle = '#1b1b1d'; c.beginPath(); c.roundRect(258, 96, 176, 176, 22); c.fill(); c.fillStyle = '#ffd21c'; c.beginPath(); c.roundRect(258, 88, 176, 128, 20); c.fill(); c.strokeStyle = '#3a2408'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(346, 118, 62, .35, 2.8); c.stroke(); c.fillStyle = '#8d1520'; for (const x of [296, 396]) { c.beginPath(); c.arc(x, 128, 13, 0, 7); c.fill(); }
    orta(c); yazi(c, 'Polisan', 868, 172, '900 226px "Arial Black",Verdana,Arial,sans-serif', '#fff', 770); yazi(c, 'ÇELİK BAŞ TİCARET', 768, 346, '600 74px Arial,sans-serif', '#d9d3d3', 620);
  }), { rep: false });
}
function tenteDoku(tn: string) {
  return tex(canvas(2048, 124, c => {
    c.fillStyle = MAVI; c.fillRect(0, 0, 2048, 124); orta(c); const f = '700 74px "Times New Roman",Georgia,serif';
    if (tn === YAZI.celikbas![0].tn) for (const [t, x, w] of [['ÇELİKBAŞ', 400, 330], ['DEKORASYON', 960, 470], ['VE', 1330, 110], ['NALBUR', 1650, 300]] as [string, number, number][]) yazi(c, t, x, 66, f, '#fff', w); else yazi(c, tn, 1024, 66, f, '#fff', 1940);
  }), { rep: false });
}
const dikey = (t: string) => tex(canvas(128, 1024, c => { c.fillStyle = MAVI; c.fillRect(0, 0, 128, 1024); orta(c); const n = t.length, h = 1000 / n; [...t].forEach((q, i) => yazi(c, q, 64, 12 + h * (i + .5), `italic 700 ${Math.min(100, h * .98)}px "Times New Roman",Georgia,serif`, '#fff')); }), { rep: false });
const pano = () => tex(canvas(512, 640, c => {
  c.fillStyle = '#f6f5f0'; c.fillRect(0, 0, 512, 640); c.strokeStyle = '#26407c'; c.lineWidth = 5; c.beginPath(); c.roundRect(20, 20, 472, 600, 34); c.stroke(); orta(c); yazi(c, 'ÇELİKBAŞ', 256, 92, '900 92px "Arial Black",Arial', '#e0561c', 430); yazi(c, 'YAPI & DEKORASYON', 256, 176, '700 52px Arial', '#1c3f94', 430);
  c.fillStyle = '#e9e4da'; c.fillRect(46, 226, 200, 210); c.fillRect(266, 226, 200, 210); c.fillStyle = '#2b2a2c'; c.fillRect(66, 250, 160, 62); c.fillStyle = '#b9b1a4'; c.fillRect(66, 330, 160, 84); c.fillStyle = '#b5562c'; c.fillRect(286, 246, 70, 170); c.fillStyle = '#8f3f22'; c.fillRect(368, 300, 80, 116); c.fillStyle = '#cfe0ea'; c.fillRect(372, 246, 72, 44);
  yazi(c, 'HOŞGELDİNİZ', 256, 530, '700 54px Arial', '#1c3f94', 400);
}), { rep: false });
const camYazi = () => tex(canvas(1024, 400, c => { c.clearRect(0, 0, 1024, 400); orta(c); const r = '#ffe21a'; yazi(c, 'ÇELİKBAŞ YAPI DEKORASYON', 512, 70, '700 82px "Times New Roman",serif', r, 990); yazi(c, 'NALBURİYE', 512, 178, '700 104px "Times New Roman",serif', r, 620); }), { rep: false });
const ilan = () => tex(canvas(256, 512, c => { c.fillStyle = '#f7f6ee'; c.fillRect(0, 0, 256, 512); c.fillStyle = '#f4efc4'; c.fillRect(0, 212, 256, 120); c.fillStyle = '#a9d6d2'; c.fillRect(0, 336, 256, 176); orta(c); ['Hazır', 'Branda', 'Bulunur'].forEach((t, i) => yazi(c, t, 128, 46 + i * 62, '700 52px Arial', '#2c4c8c', 230)); ['TAHTA', 'PARÇASI', 'BULUNUR'].forEach((t, i) => yazi(c, t, 128, 236 + i * 36, '700 34px Arial', '#222', 230)); ['KİLO İLE', 'POŞET', 'BULUNUR'].forEach((t, i) => yazi(c, t, 128, 376 + i * 48, '700 42px Arial', '#17343a', 230)); }), { rep: false });

export function celikbas(): Vitrin {
  const mallar: Vitrin['mallar'] = [], g = new T.Group(), r = rng(616), std = (o: any) => new T.MeshStandardMaterial({ roughness: .75, ...o }), vc = (o: any = {}) => std({ vertexColors: true, side: T.DoubleSide, ...o });
  const ek = (geo: T.BufferGeometry, m: T.Material | T.Material[], x = 0, y = 0, z = 0, golge = true) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = golge; q.receiveShadow = true; g.add(q); return q; };
  const kt = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => [B(x1 - x0, y1 - y0, z1 - z0), c, at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)];

  /* duvar kabuğu: açıklıklar apartman kapısı, dükkân kapısı ve vitrin */
  const U = 2.95, D0 = -.14, d: any[] = [kt(SOL, SAG, 2.25, U, D0, 0, KREM), kt(SOL, -4.4, 0, 2.25, D0, 0, KREM), kt(-3, -2.5, 0, 2.25, D0, 0, KREM), kt(-1, -.66, 0, 2.25, D0, .015, '#e4ddcf'), kt(-.66, 2.5, 0, .38, D0, .02, '#e6e0d4'), kt(2.5, SAG, 0, 2.25, D0, 0, KREM), kt(-.72, 2.56, .36, .41, D0, .07, '#efeae0')];
  for (let i = 1; i < 8; i++) d.push(kt(-.66 + i * .395, -.655 + i * .395, .01, .36, .02, .023, '#bdb5a6')); d.push(kt(-.66, 2.5, .19, .196, .02, .023, '#bdb5a6'), kt(-1, -.66, .74, .748, .015, .018, '#bdb5a6'), kt(-1, -.66, 1.5, 1.508, .015, .018, '#bdb5a6'));
  // apartman girişi: kahverengi demir kapı
  d.push(kt(-4.4, -3, 0, 2.25, -.42, -.36, '#6a3d22'), kt(-4.3, -3.1, .02, 1.95, -.36, -.32, '#33251f'), kt(-3.72, -3.68, .02, 1.95, -.32, -.29, '#6a4a34'), kt(-4.2, -3.8, 1.0, 1.8, -.32, -.3, '#1d1a1a'), kt(-3.6, -3.2, 1.0, 1.8, -.32, -.3, '#1d1a1a'), kt(-4.2, -3.8, .2, .85, -.32, -.3, '#4a342a'), kt(-3.6, -3.2, .2, .85, -.32, -.3, '#4a342a'), kt(-4.06, -3.92, 1.15, 1.35, -.3, -.29, '#c9402a'), kt(-4.44, -4.4, 0, 2.25, -.4, .01, '#5c3721'), kt(-3, -2.96, 0, 2.25, -.4, .01, '#5c3721'));
  // bronz doğramalar
  const F = (x0, x1, y0, y1, z = -.07) => d.push(kt(x0, x1, y0, y1, z - .04, z + .04, BRONZ)); F(-2.5, -1, 2.16, 2.25); F(-2.5, -2.43, 0, 2.25); F(-1.56, -1.48, 0, 2.25); F(-1.06, -1, 0, 2.25); F(-1.5, -1, 0, .1); F(-1.5, -1, .78, .84); F(-2.5, -1, 1.98, 2.04); F(-.66, 2.5, 2.18, 2.25); F(-.66, 2.5, .41, .49); F(-.66, -.59, .4, 2.25); F(2.43, 2.5, .4, 2.25); F(.86, .95, .4, 2.25); F(-.66, 2.5, 1.98, 2.02);
  ek(merge(d), vc());
  // basamak
  ek(merge([kt(SOL, -.95, -1.2, -.005, 0, .5, '#d8d3c8'), kt(SOL, -.95, -.02, .0, .47, .53, '#8f8b84'), kt(-.95, SAG, -1.2, -.12, 0, .06, '#cfc8bb')]), vc());

  /* içerisi: raflar, boya kutuları, tezgâh */
  const ic: any[] = [kt(-2.5, 2.5, -.02, 0, -3, -.1, '#cfcac0'), kt(-2.5, 2.5, 2.5, 2.52, -3, -.1, '#b5b2aa'), kt(-2.5, 2.5, 0, 2.5, -3.02, -3, '#8f8a7e'), kt(-2.52, -2.5, 0, 2.5, -3, -.1, '#7f7a70'), kt(2.5, 2.52, 0, 2.5, -3, -.1, '#7f7a70')], RK = ['#c9262e', '#f0c21e', '#1f56a8', '#e9e7e0', '#2f8a4c', '#e8782a', '#d9d6cc', '#7a3f8c', '#39a5c4', '#f4f2ec'];
  for (let k = 0; k < 5; k++) { const y = .3 + k * .44; ic.push(kt(-2.4, 2.4, y - .03, y, -2.95, -2.55, '#c9c6bd')); for (let x = -2.3; x < 2.3;) { const w = .14 + r() * .16, h = .16 + r() * .2, c = RK[Math.floor(r() * 10)], n = 1 + Math.floor(r() * 3); for (let j = 0; j < n && x < 2.3; j++) { ic.push(r() < .5 ? [Cy(w * .46, w * .46, h, 10), c, at(x + w / 2, y + h / 2, -2.72)] : kt(x, x + w * .92, y, y + h, -2.88, -2.6, c), kt(x + w * .08, x + w * .84, y + h * .3, y + h * .62, -2.6, -2.585, '#f3f1ea')); x += w; } x += .04; } }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const y = .35 + k * .5; ic.push(kt(s > 0 ? 2.15 : -2.48, s > 0 ? 2.48 : -2.2, y - .03, y, -2.4, -.7, '#bdbab2')); for (let z = -2.3; z < -.8; z += .24) ic.push(kt(s > 0 ? 2.2 : -2.44, s > 0 ? 2.44 : -2.24, y, y + .18 + r() * .2, z, z + .2, RK[Math.floor(r() * 10)])); }
  ic.push(kt(1.35, 2.1, 0, 1.0, -1.1, -.45, '#e2e3e2'), kt(.0, .7, .41, .56, -.75, -.3, '#d8d5cc')); for (let i = 0; i < 9; i++) ic.push([Cy(.09, .09, .2, 12), i % 3 ? '#eceae4' : '#c9262e', at(-.45 + (i % 3) * .2, .6 + Math.floor(i / 3) * .22, -.45)]); for (let i = 0; i < 6; i++) ic.push([Cy(.055, .055, .3, 10), RK[(i * 3) % 10], at(.42 + (i % 3) * .13, .72 + Math.floor(i / 3) * .32, -.5)]);
  for (const [x, y, c] of [[1.55, 1.12, '#f1b51d'], [1.8, 1.14, '#2466b8'], [2, 1.1, '#2466b8']] as [number, number, string][]) ic.push([new T.SphereGeometry(.13, 14, 8, 0, 6.29, 0, 1.6), c, at(x, y - .06, -.7)]); ic.push(kt(-1.6, 1.6, 2.44, 2.49, -1.6, -1.45, '#ffffff'));
  ek(merge(ic), new T.MeshBasicMaterial({ vertexColors: true, color: 0x77746d }), 0, 0, 0, false);
  // açık dükkân kapısı (içeri dönük kanat)
  const kapi = ek(merge([kt(0, .07, 0, 1.98, -.02, .02, '#241e1a'), kt(.83, .9, 0, 1.98, -.02, .02, '#241e1a'), kt(0, .9, 0, .5, -.02, .02, '#2c2520'), kt(0, .9, 1.9, 1.98, -.02, .02, '#241e1a'), kt(.07, .83, .5, 1.9, -.006, .006, '#cfd6d6'), kt(.42, .62, .62, .8, .007, .009, '#f7f7f4'), [Cy(.012, .012, .3, 8), '#c9ccd0', at(.78, 1.05, .05)]]), vc({ roughness: .4 }), -2.42, 0, -.1); kapi.rotation.y = 1.15;

  /* camlar */
  const cam = new T.MeshStandardMaterial({ color: 0x9fb6bd, transparent: true, opacity: .2, roughness: .04, metalness: .2, envMapIntensity: 1.6, depthWrite: false }); for (const [x, y, w, h] of [[.1, 1.24, 1.5, 1.5], [1.69, 1.24, 1.48, 1.5], [-1.27, 1.42, .42, 1.14], [-1.27, .44, .42, .66]]) ek(new T.PlaneGeometry(w, h), cam, x, y, -.06, false).renderOrder = 3;
  const yz = ek(new T.PlaneGeometry(1.42, .56), new T.MeshBasicMaterial({ map: camYazi(), transparent: true, depthWrite: false, color: 0xe6e6e6 }), 1.69, 1.62, -.045, false); yz.renderOrder = 4; ek(new T.PlaneGeometry(.29, .58), std({ map: ilan(), side: T.DoubleSide }), -1.27, 1.35, -.04, false);

  /* tabela, tente, mavi direk yazıları */
  const siyah = std({ color: 0x1b1b1d }), tb = ek(new T.BoxGeometry(4.05, 1.08, .2), [siyah, siyah, siyah, siyah, std({ map: tabelaDoku(), emissive: 0xffffff, emissiveMap: tabelaDoku(), emissiveIntensity: .16, roughness: .35 }), siyah], -.12, 3.42, .22); tb.rotation.x = .05;
  const T0 = -3.3, T1 = 3.08, Tm = (T0 + T1) / 2, Tw = T1 - T0, eg = Math.hypot(1.08, .34), ust = ek(new T.BoxGeometry(Tw, .025, eg), std({ color: 0x2c55b4, roughness: .9 }), Tm, 2.68, .62); ust.rotation.x = Math.atan2(.34, 1.08);
  const mv = std({ color: 0x1d3f98, roughness: .9 }), tem = std({ roughness: .9 }); let son = ''; ek(new T.BoxGeometry(Tw, .38, .02), [mv, mv, mv, mv, tem, mv], Tm, 2.3, 1.165); const yan = new Geo; for (const x of [T0, T1]) { const a = yan.v(x, 2.86, .1, 1, 0, 0, 0, 0), b = yan.v(x, 2.5, 1.16, 1, 0, 0, 0, 0), c = yan.v(x, 2.13, 1.16, 1, 0, 0, 0, 0); yan.i.push(a, b, c); } ek(yan.build(), std({ color: 0x1d3f98, side: T.DoubleSide, roughness: .9 }));
  ek(merge([kt(T0, T1, 2.48, 2.53, 1.13, 1.2, '#eceae4'), kt(T0, T1, 2.84, 2.93, .02, .14, '#e4e2dc'), ...[-2.6, 2.4].map(x => [B(.035, .035, 1.1), '#e4e2dc', at(x, 2.52, .6, .22)]), ...[-1.3, 1.5].map(x => kt(x - .03, x + .03, 2.86, 3.0, .02, .22, '#1b1b1d')), kt(.02, .14, 2.72, 2.86, .0, .07, '#dfe0de')]), vc());
  for (const [t, x] of [['BANYO DOLABI', -2.69], ['DUŞAKABİN', 2.69]] as [string, number][]) ek(new T.BoxGeometry(.33, 2.05, .07), [mv, mv, mv, mv, std({ map: dikey(t), roughness: .5 }), mv], x, 1.38, .04);

  /* kaldırımdaki mallar: her biri kendi yerindeki zemine oturur */
  const mal = (x: number, z: number, geo: T.BufferGeometry, m: T.Material, rx = 0, ry = 0, rz = 0) => { const k = new T.Group(), q = new T.Mesh(geo, m); q.castShadow = q.receiveShadow = true; q.rotation.set(rx, ry, rz); k.add(q); g.add(k); mallar.push({ g: k, x, z }); return k; }, bm = vc({ roughness: .6 }), mt = vc({ roughness: .32, metalness: .65 });
  const kova = (c: string, a = .16, b = .12, h = .27): any[] => [[new T.CylinderGeometry(a, b, h, 18, 1, true), c, at(0, h / 2, 0)], [Cy(b, b, .01, 18), c, at(0, .01, 0)], [new T.TorusGeometry(a, .012, 6, 20).rotateX(Math.PI / 2), c, at(0, h, 0)]];
  // uyarı konisi üstünde tanıtım panosu
  { const k = mal(-3, 2.05, merge([[B(.4, .04, .4), '#c9551e', at(0, .02, 0)], [Cy(.13, .17, .2, 18), '#df6420', at(0, .14, 0)], [Cy(.09, .13, .16, 18), '#f2efe8', at(0, .32, 0)], [Cy(.055, .09, .18, 18), '#df6420', at(0, .49, 0)]]), bm); const bey = std({ color: 0xf0efe9 }), p = new T.Mesh(new T.BoxGeometry(.62, .78, .05), [bey, bey, bey, bey, std({ map: pano(), roughness: .5 }), std({ map: pano(), roughness: .5 })]); p.position.set(0, .96, 0); p.castShadow = true; k.add(p); }
  // alüminyum merdiven
  { const l: any[] = []; for (const s of [-1, 1]) for (const [z, e] of [[.17, -.1], [-.17, .1]]) l.push([B(.035, 1.75, .05), '#c3c7c9', at(s * (.2 - .0), .87, z, e)]); for (let i = 1; i < 7; i++) l.push([B(.4, .025, .07), '#d2d5d6', at(0, i * .25, .255 - i * .025)]); l.push([B(.42, .03, .16), '#7f8587', at(0, 1.72, 0)]); mal(-.98, .62, merge(l), mt, 0, .12); }
  // fırçalar yeşil kovada, renkli leğenler
  { const l = kova('#8fce1f', .19, .15, .32); for (const [a, b, c, u, h] of [[-.22, .1, '#d1242c', '#2a62c4', 1.45], [.05, -.05, '#e8e6df', '#2a62c4', 1.6], [.2, .12, '#d1242c', '#efc51f', 1.5], [-.05, .22, '#20202a', '#d2521c', 1.3]] as [number, number, string, string, number][]) { l.push([Cy(.012, .012, h, 8), c, at(a * h * .32, h / 2 + .02, b * h * .3, b * .55, 0, -a * .6)], [B(.3, .09, .07), u, at(a * h * .68, h + .03, b * h * .58, 0, a * 2, 0)]); for (let i = -5; i <= 5; i++) l.push([B(.018, .09, .05), i % 2 ? u : '#f0e9c8', at(a * h * .68 + i * .026, h + .1, b * h * .58)]); } mal(-1.72, .88, merge(l), bm); }
  mal(-1.36, 1.0, merge([...kova('#e4502a', .19, .15, .34), ...kova('#ef7a45', .17, .13, .4)]), bm); mal(-.86, 1.12, merge([...kova('#2f8fd0', .22, .17, .26), [new T.TorusGeometry(.16, .045, 8, 20).rotateX(Math.PI / 2), '#3aa2dd', at(0, .28, 0)], [new T.TorusGeometry(.15, .045, 8, 20).rotateX(Math.PI / 2), '#2c86c6', at(0, .36, 0)]]), bm); mal(-1.02, 1.42, merge(kova('#35b24a', .23, .18, .15)), bm);
  // el arabaları: ikisi galvaniz ve dik yaslı, biri yeşil
  const araba = (tk: string, bo: string): T.BufferGeometry => { const l: any[] = [], gv = new Geo, P = [[-.3, .36, -.36], [.3, .36, -.36], [.3, .36, .3], [-.3, .36, .3], [-.36, .62, -.52], [.36, .62, -.52], [.36, .62, .42], [-.36, .62, .42]], yz = (a, b, c, e, n) => { const v = [a, b, c, e].map(i => gv.v(P[i][0], P[i][1], P[i][2], n[0], n[1], n[2], 0, 0)); gv.q(v[0], v[1], v[2], v[3]); }; yz(0, 1, 2, 3, [0, 1, 0]); yz(0, 1, 5, 4, [0, .3, 1]); yz(2, 3, 7, 6, [0, .3, -1]); yz(1, 2, 6, 5, [-1, .3, 0]); yz(3, 0, 4, 7, [1, .3, 0]); l.push([gv.build(), tk]);
    const boru = (a: T.Vector3, b: T.Vector3, R = .018, c = bo) => { const q = b.clone().sub(a), o = Cy(R, R, q.length(), 9); o.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), q.normalize()), new T.Vector3(1, 1, 1))); l.push([o, c]); }, V = (x: number, y: number, z: number) => new T.Vector3(x, y, z); for (const s of [-1, 1]) { boru(V(s * .07, .2, -.72), V(s * .24, .35, -.3)); boru(V(s * .24, .35, -.3), V(s * .27, .4, .42)); boru(V(s * .27, .4, .42), V(s * .29, .6, .92)); boru(V(s * .29, .6, .86), V(s * .3, .67, 1.03), .024, '#d9481c'); boru(V(s * .25, .37, .2), V(s * .27, .02, .3)); boru(V(s * .27, .02, .3), V(s * .27, .38, .42)); }
    l.push([new T.TorusGeometry(.15, .04, 8, 20).rotateY(Math.PI / 2), '#26262a', at(0, .19, -.74)], [Cy(.1, .1, .05, 14), bo, at(0, .19, -.74, 0, 0, Math.PI / 2)]); return merge(l); };
  { const a = araba('#c8cccd', '#d3d6d7'); mal(-.38, 1.85, a, mt, -1.12, .25); mal(.52, 1.95, a, mt, -1.12, -.2); mal(-.32, .78, araba('#1d6b4a', '#22573f'), bm, 0, 1.75); }
  // tel ruloları
  { const l: any[] = []; for (const [y, z, c] of [[.12, 0, '#4d5356'], [.12, .24, '#5a6063'], [.33, .11, '#6d7376'], [.53, .08, '#878c8e']] as [number, number, string][]) { l.push([Cy(.11, .11, 1.7, 16), c, at(0, y, z, 0, 0, Math.PI / 2)]); for (let i = 0; i < 28; i++) l.push([new T.TorusGeometry(.112, .004, 4, 14).rotateY(Math.PI / 2), '#a9aeb0', at(-.83 + i * .061, y, z)]); } l.push([Cy(.113, .113, .12, 14), '#c9463c', at(.72, .53, .08, 0, 0, Math.PI / 2)]); mal(.95, .34, merge(l), mt); }
  // yaslanmış seramikler
  { const l: any[] = []; for (const [x, w, c] of [[-.42, .36, '#b18a6c'], [.0, .46, '#cfc8bb'], [.42, .42, '#b59a86']] as [number, number, string][]) { l.push([B(w, .52, .025), c, at(x, .26, 0, -.25)]); if (c !== '#cfc8bb') for (let i = 0; i < 9; i++) l.push([B(.05 + r() * .09, .04 + r() * .08, .004), i % 2 ? '#8c6248' : '#d3b79c', at(x + (r() - .5) * w * .72, .1 + r() * .32, .058 - (.0), -.25)]); } mal(2.02, 1.02, merge(l), bm); }
  // yeşil file çuval ve köşedeki siyah plakalar
  { const o = new T.IcosahedronGeometry(1, 4), p = o.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(x * 7 + y * 9) * .07 + Math.cos(z * 8 - y * 5) * .07 + Math.sin(y * 17 + x * 4) * .03; p.setXYZ(i, x * k * .34 * (1.12 - y * .22), .62 + y * k * .6, z * k * .27); } o.computeVertexNormals(); mal(2.5, .52, o, std({ color: 0x1f9c86, roughness: .45, transparent: true, opacity: .93 })); mal(3.02, .3, merge([[B(.05, 1.0, .5), '#26211f', at(0, .5, 0, 0, 0, .12)], [B(.05, .9, .46), '#3a302a', at(.08, .45, .03, 0, 0, .15)]]), bm); }
  return { g, mallar, kutular: [[-1.9, 2.8, .1, 1.2, 1], [-.75, .9, 1.2, 2.2, 1], [-3.25, -2.75, 1.85, 2.25, 1]], x0: SOL - .1, x1: SAG, sag: SAG, derin: y => Math.max(1, Math.min(7, y - 1.4)), yuk: .15, yaya: 2.7, yaz(d) { const S = YAZI.celikbas![0], a = d.tn || S.tn; if (son === a) return; son = a; tem.map?.dispose(); tem.map = tenteDoku(a); tem.needsUpdate = true; } };
}

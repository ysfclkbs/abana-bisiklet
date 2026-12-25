// Şahin kıraathanesinin önü: yeşil beyaz çizgili yuvarlak tente, bordo etek, ahşap doğrama, masa ve sandalyeler.
// Oranlar göz kararıdır. Yerel eksenler: x = caddeden bakınca sol köşeden sağa, y = yukarı, z = caddeye doğru (m).
import * as T from 'three';
import { canvas, tex } from './tex';
import { merge, at, B, Cy } from './esya';
import { OZEL } from './tabela';
import { ikili } from './parca';
import type { Vitrin } from './ozel';
const EN = OZEL.kahve.boy;
/* ortak parçalar */
export const std = (o: any) => new T.MeshStandardMaterial({ roughness: .8, ...o });
export const kt = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => [B(x1 - x0, y1 - y0, z1 - z0), c, at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)];
export const sandalye = (x: number, z: number, a: number, c: string, M = new T.Matrix4()): any[] => { const y = M.clone().multiply(at(x, 0, z, 0, a, 0)), p = (geo: T.BufferGeometry, r_: string, m: T.Matrix4) => [geo, r_, y.clone().multiply(m)]; return [p(B(.4, .05, .4), c, at(0, .45, 0)), p(B(.36, .3, .035), c, at(0, .78, -.2, -.12)), ...[-1, 1].flatMap(s => [p(Cy(.012, .012, .45, 7), '#26221f', at(s * .17, .225, .17, .05)), p(Cy(.012, .012, .94, 7), '#26221f', at(s * .185, .47, -.19, -.06))])]; };
export const masa = (w: number, e: number, c = '#c8b48a'): any[] => [[B(w, .035, e), c, at(0, .74, 0)], [B(w + .01, .02, e + .01), '#6b5638', at(0, .715, 0)], ...[-1, 1].flatMap(a => [-1, 1].map(b => [Cy(.014, .014, .72, 7), '#2b2725', at(a * (w / 2 - .05), .36, b * (e / 2 - .05))]))], cay = (x: number, z: number, y = .76): any[] => [[Cy(.055, .045, .008, 14), '#f1efe8', at(x, y + .004, z)], [Cy(.028, .02, .075, 10), '#a3371a', at(x, y + .045, z)]];
export const camM = () => std({ color: 0x8ea6ad, transparent: true, opacity: .26, roughness: .05, metalness: .2, envMapIntensity: 1.6, depthWrite: false });

export function kahve(): Vitrin {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], vm = std({ vertexColors: true, side: T.DoubleSide });
  const ek = (geo: T.BufferGeometry, m: T.Material | T.Material[], golge = true) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; g.add(q); return q; };

  ikili(g, 'dk_kahve'); // duvar, doğramalar, kapı, çakıllı ayaklar ve tenteler: araclar/blender/dukkan.py
  const PEN: [number, number, number][] = [[.85, 3.75, 3], [4.2, 5.95, 2], [7.5, 11.3, 4]], K0 = 6.02, K1 = 7.02;

  /* içerisi: loş salon, çay ocağı, masalar */
  const ic: any[] = [kt(.17, 11.4, -.02, 0, -6.3, -.1, '#8b7a63'), kt(.17, 11.4, 2.6, 2.62, -6.3, -.1, '#c9c2b2'), kt(.17, 11.4, 0, 2.6, -6.32, -6.3, '#b9ad94'), kt(.17, 11.4, 0, 1.1, -6.3, -6.27, '#6b4a33'), kt(11.4, 11.42, 0, 2.6, -6.3, -.1, '#b0a48c'), kt(8.2, 10.9, 0, 1.05, -5.7, -5.1, '#7b5232'), kt(8.1, 11, 1.05, 1.1, -5.8, -5, '#d8d2c4'), [Cy(.17, .2, .5, 16), '#c9ccd0', at(8.8, 1.35, -5.4)], [Cy(.1, .12, .2, 14), '#c0392b', at(8.8, 1.7, -5.4)], kt(9.5, 10.8, 1.5, 1.54, -6.25, -6, '#8a6636'), kt(1.4, 2.5, 1.35, 2.05, -6.27, -6.22, '#1c2126'), kt(3.6, 4.2, 1.4, 2.1, -6.27, -6.24, '#a51d24')];
  for (let i = 0; i < 8; i++) ic.push([Cy(.035, .028, .09, 10), i % 2 ? '#a3401c' : '#e8e4da', at(9.6 + i * .14, 1.585, -6.12)]); for (const x of [2, 5.2, 8.4]) ic.push(kt(x, x + 1.2, 2.55, 2.59, -2.6, -2.45, '#ffffff'));
  for (const [x, z] of [[1.7, -1.4], [4.6, -1.5], [8.6, -1.4], [2.6, -3.3], [5.8, -3.4], [10.3, -1.8], [1.9, -5]]) { ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#2f6d4a'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const [a, b] of [[-.62, 0], [.62, 0], [0, .62], [0, -.62]]) ic.push(kt(x + a - .19, x + a + .19, .42, .46, z + b - .19, z + b + .19, '#7a2f2a'), kt(x + a - .19 + (a > 0 ? .34 : 0), x + a + .19 - (a < 0 ? .34 : 0), .46, .88, z + b - .19 + (b > 0 ? .34 : 0), z + b + .19 - (b < 0 ? .34 : 0), '#7a2f2a'), kt(x + a - .03, x + a + .03, 0, .42, z + b - .03, z + b + .03, '#2a2420')); }
  ek(merge(ic), new T.MeshBasicMaterial({ vertexColors: true, color: 0x7a7266 }), false);
  // camlar ve yarıya inik storlar
  const cam = camM(); for (const [a, b, y0, y1] of [...PEN.map(p => [p[0], p[1], .97, 2.26]), [K0 + .1, K1 - .1, 1.06, 2.2]]) { const q = ek(new T.PlaneGeometry(b - a, y1 - y0), cam, false); q.position.set((a + b) / 2, (y0 + y1) / 2, -.07); q.renderOrder = 3; }
  ek(merge([[7.58, 8.41, 1.5], [8.49, 9.36, 1.35], [9.44, 10.31, 1.62], [10.39, 11.22, 1.4]].map(([a, b, y]) => kt(a, b, y, 2.24, -.15, -.135, '#d8ccac'))), vm, false);

  const tym = new T.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .9 }), ty = new T.Mesh(new T.PlaneGeometry(6.4, .2), tym); ty.position.set(4.55, 2.26, 1.985); ty.receiveShadow = true; ty.visible = false; g.add(ty); let son = '';

  /* masa ve sandalyeler */
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(), q = new T.Mesh(merge(l), m); q.castShadow = q.receiveShadow = true; k.add(q); g.add(k); mallar.push({ g: k, x, z }); };
  koy(2.45, 1.1, [...masa(1.2, .75), ...cay(-.3, .12), ...cay(.32, -.1), ...cay(.1, .2), ...sandalye(-.85, .02, Math.PI / 2, '#8c2f2c'), ...sandalye(.85, .0, -Math.PI / 2, '#8c2f2c'), ...sandalye(-.25, .62, Math.PI, '#8c2f2c'), ...sandalye(.33, .64, Math.PI + .2, '#8c2f2c')]);
  const ters = (x: number, z: number, a: number, c: string) => sandalye(0, 0, 0, c, at(x, 1.24, z, 0, a, 0).multiply(at(0, 0, 0, Math.PI)));
  koy(4.75, 1.1, [...masa(1.25, .75), ...ters(-.32, .02, .1, '#2a2829'), ...ters(.3, -.03, Math.PI, '#2a2829'), ...sandalye(-.86, 0, Math.PI / 2, '#2a2829'), ...sandalye(.05, .62, Math.PI, '#8c2f2c')]); koy(9.1, 1.05, [...masa(1.25, .75), ...ters(-.3, 0, .2, '#2a2829'), ...ters(.33, 0, Math.PI - .15, '#2a2829'), ...sandalye(-.86, .05, Math.PI / 2, '#8c2f2c')]);
  // duvara dayalı üç sandalye: bunlara oturulur (oturma.ts)
  const oturak: [number, number][] = [[10.1, .27], [10.66, .27], [11.22, .27]]; for (const [x, z] of oturak) koy(x, z, sandalye(0, 0, 0, '#8c2f2c'));
  koy(.5, .42, [[new T.CylinderGeometry(.16, .12, .27, 18, 1, true), '#d3202a', at(0, .135, 0)], [Cy(.12, .12, .01, 18), '#a8161f', at(0, .01, 0)], [new T.TorusGeometry(.16, .012, 6, 20).rotateX(Math.PI / 2), '#e2363f', at(0, .27, 0)]]);
  return { g, mallar, oturak, ocak: [8.8, -5.4], kutular: [[1.4, 3.5, .3, 1.85, 1], [3.7, 5.6, .3, 1.85, 1], [8.1, 9.75, .3, 1.6, 1], [9.9, 11.42, 0, .28, 1]], x0: -.05, x1: EN, sag: null, derin: y => Math.max(1.6, Math.min(3.6, y + .75)), yuk: .215, yaya: 2.2, yaz(d) { const t = d.tn || ''; if (t === son) return; son = t; ty.visible = !!t; tym.map?.dispose(); tym.map = t ? tex(canvas(2048, 64, c => { c.clearRect(0, 0, 2048, 64); c.font = '700 54px "Barlow Condensed","Arial Narrow",Arial'; c.fillStyle = '#0b5a3c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 1024, 34, 2020); }), { rep: false }) : null; tym.needsUpdate = true; } };
}

/* Kıraathanenin yan sokağa bakan kenarı. x = 0 ana cadde köşesi, sola doğru eksi. */
export function kahveyan(): Vitrin {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], vm = std({ vertexColors: true, side: T.DoubleSide }), mt = std({ vertexColors: true, roughness: .4, metalness: .3 }), S0 = -OZEL.kahveyan.boy;
  const ek = (geo: T.BufferGeometry, m: T.Material, golge = true) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; g.add(q); return q; };
  ikili(g, 'dk_kahveyan');
  const cam = camM(); for (const [a, b] of [[-2.88, -.92], [-5.88, -3.27]]) { const q = ek(new T.PlaneGeometry(b - a, 2.0), cam, false); q.position.set((a + b) / 2, 1.2, -.07); q.renderOrder = 3; }
  // camın içindeki çiçek rafı
  { const l: any[] = []; for (const y of [.75, 1.15, 1.55]) { l.push(kt(-1.8, -1.05, y, y + .025, -.62, -.4, '#5a3a22')); for (const x of [-1.65, -1.42, -1.2]) l.push([Cy(.055, .04, .1, 10), '#b5603a', at(x, y + .075, -.5)], [new T.IcosahedronGeometry(.085, 1), '#3f7a3c', at(x, y + .19, -.5)]); } ek(merge(l), new T.MeshBasicMaterial({ vertexColors: true, color: 0x9a948a }), false); }

  /* sokaktakiler */
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(), q = new T.Mesh(merge(l), m); q.castShadow = q.receiveShadow = true; k.add(q); g.add(k); mallar.push({ g: k, x, z }); }, MR = '#7c2a2a';
  const makara = (): any[] => [[Cy(.52, .52, .06, 28), '#a39a88', at(0, .74, 0)], [Cy(.24, .24, .68, 18), '#8a5a38', at(0, .38, 0)], [Cy(.45, .45, .05, 24), '#8f7354', at(0, .03, 0)], ...Array.from({ length: 12 }, (_, i) => [B(.012, .66, .012), '#5f3c24', at(Math.cos(i * .5236) * .24, .38, Math.sin(i * .5236) * .24)])];
  koy(-1.95, .82, [...makara(), ...cay(.12, .15, .77), ...cay(-.2, -.05, .77), ...sandalye(.86, .05, -Math.PI / 2 - .15, MR), ...sandalye(-.84, .2, Math.PI / 2 + .2, MR), ...sandalye(-.3, -.52, .1, MR)]); koy(-4.75, .8, [...makara(), ...cay(0, .2, .77), ...sandalye(.86, .02, -Math.PI / 2, MR), ...sandalye(-.86, 0, Math.PI / 2, MR)]);
  // girilmez levhası
  { const l: any[] = [[Cy(.03, .03, 2.7, 10), '#9aa0a3', at(0, 1.35, 0)], [Cy(.31, .31, .012, 32), '#f4f3ef', at(0, 2.45, .04, Math.PI / 2)], [Cy(.29, .29, .014, 32), '#c8202b', at(0, 2.45, .042, Math.PI / 2)], [B(.42, .09, .01), '#f7f6f2', at(0, 2.45, .05)], [Cy(.31, .31, .008, 32), '#8d9396', at(0, 2.45, .03, Math.PI / 2)]]; koy(-3.35, .85, l, mt); }
  // varil saksı, üst üste lastikler, siyah sandalyeler
  koy(-6.5, .42, [[Cy(.22, .2, .8, 18), '#7b6a55', at(0, .4, 0)], [Cy(.19, .19, .01, 18), '#3a2f26', at(0, .805, 0)]]); koy(-7.05, .36, [kt(-.24, .24, 0, .62, -.2, .22, '#8d8b84'), ...[0, 1, 2, 3].map(i => [new T.TorusGeometry(.2, .085, 9, 22).rotateX(Math.PI / 2), '#232326', at(i % 2 * .02, .71 + i * .15, 0)])]); koy(-7.0, 1.05, [...sandalye(0, 0, Math.PI, '#26262a'), ...sandalye(.03, .1, Math.PI, '#26262a', at(0, .12, 0))]);
  // duvara yakın park etmiş beyaz çocuk bisikleti
  koy(-8.25, .95, bisikletci('#ecebea'), mt);
  return { g, mallar, kutular: [[-2.95, -.9, .1, 1.4, 1], [-5.75, -3.75, .1, 1.35, 1], [-7.4, -6.2, .05, 1.35, 1], [-8.95, -7.6, .75, 1.15, .8]], x0: S0, x1: 2.3, sag: 0, derin: y => Math.max(1.75, Math.min(2.4, y + .6)), yuk: .21, yaya: 2.1 };
}
// park etmiş çocuk bisikleti (x boyunca durur)
export function bisikletci(C: string): any[] {
  const l: any[] = [], V = (x: number, y: number, z = 0) => new T.Vector3(x, y, z), boru = (a: T.Vector3, b: T.Vector3, R = .016, c = C) => { const q = b.clone().sub(a), o = Cy(R, R, q.length(), 8); o.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1), q.normalize()), V(1, 1, 1))); l.push([o, c]); };
    for (const x of [-.42, .42]) { l.push([new T.TorusGeometry(.225, .028, 8, 26), '#26262a', at(x, .25, 0)], [Cy(.03, .03, .07, 10), '#b9bcbe', at(x, .25, 0, Math.PI / 2)]); for (let i = 0; i < 5; i++) l.push([B(.42, .008, .008), '#c9ccce', at(x, .25, 0, 0, 0, i * Math.PI / 5)]); }
    boru(V(.42, .25), V(.0, .28)); boru(V(.42, .25), V(.16, .6)); boru(V(0, .28), V(.18, .68)); boru(V(0, .28), V(-.27, .62)); boru(V(.14, .56), V(-.26, .68)); boru(V(-.42, .25), V(-.24, .82)); boru(V(-.24, .82, -.24), V(-.24, .82, .24), .014, '#26262a'); l.push([B(.22, .05, .12), '#d9d8d4', at(.19, .71, 0)], [Cy(.07, .07, .02, 14), '#3a3a3e', at(0, .28, .05, Math.PI / 2)], [B(.09, .02, .06), '#26262a', at(.1, .2, .1)]); return l;
}

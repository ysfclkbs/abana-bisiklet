// Şahin kıraathanesinin önü: yeşil beyaz çizgili yuvarlak tente, bordo etek, ahşap doğrama, masa ve sandalyeler.
// Oranlar göz kararıdır. Yerel eksenler: x = caddeden bakınca sol köşeden sağa, y = yukarı, z = caddeye doğru (m).
import * as T from 'three';
import { canvas, tex } from './tex';
import { merge, at, B, Cy } from './esya';
import { Geo } from './dunya';
import { rng } from './geo';
import { OZEL } from './tabela';
import type { Vitrin } from './ozel';
const EN = OZEL.kahve.boy, KREM = '#e4d9c0', BORDO = '#874c45', AHSAP = '#5a3a22', U = 2.95, D0 = -.16;
/* ortak parçalar */
export const std = (o: any) => new T.MeshStandardMaterial({ roughness: .8, ...o });
export const kt = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => [B(x1 - x0, y1 - y0, z1 - z0), c, at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)];
export const sandalye = (x: number, z: number, a: number, c: string, M = new T.Matrix4()): any[] => { const y = M.clone().multiply(at(x, 0, z, 0, a, 0)), p = (geo: T.BufferGeometry, r_: string, m: T.Matrix4) => [geo, r_, y.clone().multiply(m)]; return [p(B(.4, .05, .4), c, at(0, .45, 0)), p(B(.36, .3, .035), c, at(0, .78, -.2, -.12)), ...[-1, 1].flatMap(s => [p(Cy(.012, .012, .45, 7), '#26221f', at(s * .17, .225, .17, .05)), p(Cy(.012, .012, .94, 7), '#26221f', at(s * .185, .47, -.19, -.06))])]; };
export const masa = (w: number, e: number, c = '#c8b48a'): any[] => [[B(w, .035, e), c, at(0, .74, 0)], [B(w + .01, .02, e + .01), '#6b5638', at(0, .715, 0)], ...[-1, 1].flatMap(a => [-1, 1].map(b => [Cy(.014, .014, .72, 7), '#2b2725', at(a * (w / 2 - .05), .36, b * (e / 2 - .05))]))], cay = (x: number, z: number, y = .76): any[] => [[Cy(.055, .045, .008, 14), '#f1efe8', at(x, y + .004, z)], [Cy(.028, .02, .075, 10), '#a3371a', at(x, y + .045, z)]];
const cakilM = () => { const r = rng(405), m = tex(canvas(256, 256, c => { c.fillStyle = '#807d76'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { const l = 165 + r() * 85; c.fillStyle = `rgb(${l},${l - 4},${l - 12})`; c.beginPath(); c.ellipse(r() * 256, r() * 256, 2 + r() * 4, 2 + r() * 3, r() * 3, 0, 7); c.fill(); } }), { rep: true }); return std({ map: m, roughness: .95 }); };
let ckm: T.Material | null = null; const ayak = (g: T.Group, a: number, b: number) => { const o = B(b - a, 2.3, .2), u = o.attributes.uv, q = new T.Mesh(o, ckm ||= cakilM()); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (b - a) * 1.6, u.getY(i) * 3.7); q.position.set((a + b) / 2, 1.15, -.08); q.castShadow = q.receiveShadow = true; g.add(q); };
export const camM = () => std({ color: 0x8ea6ad, transparent: true, opacity: .26, roughness: .05, metalness: .2, envMapIntensity: 1.6, depthWrite: false });

export function kahve(): Vitrin {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], vm = std({ vertexColors: true, side: T.DoubleSide }), mt = std({ vertexColors: true, roughness: .45, metalness: .35 });
  const ek = (geo: T.BufferGeometry, m: T.Material | T.Material[], golge = true) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; g.add(q); return q; };

  /* duvar: üstte sıva, altta bordo etek, arada pencereler ve kapı */
  const PEN: [number, number, number][] = [[.85, 3.75, 3], [4.2, 5.95, 2], [7.5, 11.3, 4]], K0 = 6.02, K1 = 7.02, d: any[] = [kt(0, EN, 2.3, U, D0, 0, KREM)];
  for (const [a, b, n] of PEN) { d.push(kt(a, b, 0, .86, D0, 0, BORDO), kt(a - .04, b + .04, .86, .93, D0, .07, '#d9d0bd')); const w = (b - a) / n; for (let i = 0; i <= n; i++) d.push(kt(a + w * i - (i ? .04 : 0), a + w * i + (i < n ? .04 : 0), .93, 2.3, -.12, -.03, AHSAP)); for (const y of [.93, 1.88, 2.23]) d.push(kt(a, b, y, y + .07, -.12, -.03, AHSAP)); }
  d.push(kt(K0, K0 + .08, 0, 2.3, -.12, .01, AHSAP), kt(K1 - .08, K1, 0, 2.3, -.12, .01, AHSAP), kt(K0, K1, 2.2, 2.3, -.12, .01, AHSAP), kt(K0 + .08, K1 - .08, .05, 1.0, -.1, -.05, '#c9a45c'), kt(K0 + .08, K1 - .08, 1.0, 1.08, -.1, -.03, '#a98443'), kt(K0 + .08, K0 + .16, 1.0, 2.2, -.1, -.04, '#8a6636'), kt(K1 - .16, K1 - .08, 1.0, 2.2, -.1, -.04, '#8a6636'), kt(K1 - .24, K1 - .2, .95, 1.2, -.05, 0, '#c9ccd0'), kt(5.95, K0, 0, 2.3, D0, 0, AHSAP));
  d.push(kt(11.3, EN, 0, 2.3, D0, 0, KREM), kt(11.3, EN, 0, .86, -.02, .01, BORDO), [Cy(.05, .05, 2.9, 12), '#eeeae0', at(11.75, 1.45, .09)], kt(K0 - .25, K1 + .25, -.9, -.005, 0, .34, '#c6c1b6'), kt(0, K0 - .25, -1.1, .02, -.05, .012, '#77423c'), kt(K1 + .25, EN, -1.1, .02, -.05, .012, '#77423c')); ek(merge(d), vm);
  // çakıl kaplı ayaklar
  for (const [a, b] of [[0, .85], [3.75, 4.2], [7.02, 7.5]]) ayak(g, a, b);

  /* içerisi: loş salon, çay ocağı, masalar */
  const ic: any[] = [kt(.17, 11.4, -.02, 0, -6.3, -.1, '#8b7a63'), kt(.17, 11.4, 2.6, 2.62, -6.3, -.1, '#c9c2b2'), kt(.17, 11.4, 0, 2.6, -6.32, -6.3, '#b9ad94'), kt(.17, 11.4, 0, 1.1, -6.3, -6.27, '#6b4a33'), kt(11.4, 11.42, 0, 2.6, -6.3, -.1, '#b0a48c'), kt(8.2, 10.9, 0, 1.05, -5.7, -5.1, '#7b5232'), kt(8.1, 11, 1.05, 1.1, -5.8, -5, '#d8d2c4'), [Cy(.17, .2, .5, 16), '#c9ccd0', at(8.8, 1.35, -5.4)], [Cy(.1, .12, .2, 14), '#c0392b', at(8.8, 1.7, -5.4)], kt(9.5, 10.8, 1.5, 1.54, -6.25, -6, '#8a6636'), kt(1.4, 2.5, 1.35, 2.05, -6.27, -6.22, '#1c2126'), kt(3.6, 4.2, 1.4, 2.1, -6.27, -6.24, '#a51d24')];
  for (let i = 0; i < 8; i++) ic.push([Cy(.035, .028, .09, 10), i % 2 ? '#a3401c' : '#e8e4da', at(9.6 + i * .14, 1.585, -6.12)]); for (const x of [2, 5.2, 8.4]) ic.push(kt(x, x + 1.2, 2.55, 2.59, -2.6, -2.45, '#ffffff'));
  for (const [x, z] of [[1.7, -1.4], [4.6, -1.5], [8.6, -1.4], [2.6, -3.3], [5.8, -3.4], [10.3, -1.8], [1.9, -5]]) { ic.push(kt(x - .4, x + .4, .72, .76, z - .4, z + .4, '#2f6d4a'), kt(x - .03, x + .03, 0, .72, z - .03, z + .03, '#3a2c20')); for (const [a, b] of [[-.62, 0], [.62, 0], [0, .62], [0, -.62]]) ic.push(kt(x + a - .19, x + a + .19, .42, .46, z + b - .19, z + b + .19, '#7a2f2a'), kt(x + a - .19 + (a > 0 ? .34 : 0), x + a + .19 - (a < 0 ? .34 : 0), .46, .88, z + b - .19 + (b > 0 ? .34 : 0), z + b + .19 - (b < 0 ? .34 : 0), '#7a2f2a'), kt(x + a - .03, x + a + .03, 0, .42, z + b - .03, z + b + .03, '#2a2420')); }
  ek(merge(ic), new T.MeshBasicMaterial({ vertexColors: true, color: 0x7a7266 }), false);
  // camlar ve yarıya inik storlar
  const cam = camM(); for (const [a, b, y0, y1] of [...PEN.map(p => [p[0], p[1], .97, 2.26]), [K0 + .1, K1 - .1, 1.06, 2.2]]) { const q = ek(new T.PlaneGeometry(b - a, y1 - y0), cam, false); q.position.set((a + b) / 2, (y0 + y1) / 2, -.07); q.renderOrder = 3; }
  ek(merge([[7.58, 8.41, 1.5], [8.49, 9.36, 1.35], [9.44, 10.31, 1.62], [10.39, 11.22, 1.4]].map(([a, b, y]) => kt(a, b, y, 2.24, -.15, -.135, '#d8ccac'))), vm, false);

  /* tente: çeyrek yuvarlak kesit, dikey çizgiler, dalgalı krem etek */
  const YE = [.055, .42, .25], BE = [.86, .86, .8], KR = [.84, .73, .52], tn = new Geo, kes = (y0: number, e: number) => { const l: number[][] = [[.02, y0]]; for (let i = 0; i <= 9; i++) { const a = Math.PI / 2 * (1 - i / 9); l.push([e * .42 + Math.cos(a) * e * .58, y0 - .74 + Math.sin(a) * .7]); } return l; };
  const tente = (x0: number, x1: number, y0: number, e: number, solKapak: boolean, sagKapak: boolean) => {
    const K = kes(y0, e), n = Math.round((x1 - x0) / .17), w = (x1 - x0) / n, alt = K[K.length - 1];
    for (let i = 0; i < n; i++) {
      const c = i % 2 ? BE : YE, a = x0 + i * w, b = a + w; let on: number[] | null = null;
      K.forEach(([z, y], j) => { const p = K[Math.max(0, j - 1)], q = K[Math.min(K.length - 1, j + 1)], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ny = (q[0] - p[0]) / L, nz = (p[1] - q[1]) / L, v = [tn.v(a, y, z, 0, ny, nz, 0, 0, c[0], c[1], c[2]), tn.v(b, y, z, 0, ny, nz, 0, 0, c[0], c[1], c[2])]; if (on) tn.q(on[0], v[0], v[1], on[1]); on = v; });
      for (let k = 0; k < 4; k++) { const f = (t: number) => .27 + .045 * Math.abs(Math.sin((a + w * t - x0) / .34 * Math.PI)), P = (t: number, y: number, s: number) => tn.v(a + w * t, alt[1] - y, alt[0] + .012, 0, .1, 1, 0, 0, KR[0] * s, KR[1] * s, KR[2] * s), t0 = k / 4, t1 = (k + 1) / 4; tn.q(P(t0, 0, 1), P(t0, f(t0), .82), P(t1, f(t1), .82), P(t1, 0, 1)); }
    }
    for (const [x, var_] of [[x0, solKapak], [x1, sagKapak]] as [number, boolean][]) if (var_) { const N = Math.round((K[0][1] - alt[1]) / .11), zy = (y: number) => { for (let j = K.length - 1; j > 0; j--) if (y <= K[j - 1][1]) { const [a, p] = K[j], [b, q] = K[j - 1]; return a + (b - a) * (y - p) / (q - p || 1); } return K[1][0]; }; for (let j = 0; j < N; j++) { const c = j % 2 ? BE : YE, h = (K[0][1] - alt[1]) / N, p = alt[1] + h * j, q = p + h, V = (z: number, y: number) => tn.v(x, y, z, x === x0 ? -1 : 1, 0, 0, 0, 0, c[0], c[1], c[2]); tn.q(V(.02, p), V(zy(p), p), V(zy(q), q), V(.02, q)); } const V = (z: number, y: number, s: number) => tn.v(x, y, z, x === x0 ? -1 : 1, 0, 0, 0, 0, KR[0] * s, KR[1] * s, KR[2] * s); tn.q(V(.02, alt[1], 1), V(.02, alt[1] - .27, .82), V(alt[0], alt[1] - .27, .82), V(alt[0], alt[1], 1)); }
    // dikiş hatları ve taşıyıcı borular
    const b: any[] = []; for (const j of [3, 7, K.length - 1]) b.push([Cy(.012, .012, x1 - x0, 6), '#f2efe6', at((x0 + x1) / 2, K[j][1] + .008, K[j][0] + .01, 0, 0, Math.PI / 2)]); b.push([Cy(.018, .018, x1 - x0, 6), '#8f9496', at((x0 + x1) / 2, alt[1] + .02, alt[0] - .04, 0, 0, Math.PI / 2)]); for (let x = x0 + .3; x < x1; x += 2.9) b.push([Cy(.015, .015, alt[0] - .05, 6), '#8f9496', at(x, alt[1] + .02, alt[0] / 2, Math.PI / 2)]); ek(merge(b), mt, false);
  }; tente(-.2, 9.3, 3.12, 1.95, true, true); tente(9.32, EN - .05, 3.02, 1.75, false, true); ek(tn.build(), std({ vertexColors: true, side: T.DoubleSide, roughness: .92 }));

  const tym = new T.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .9 }), ty = new T.Mesh(new T.PlaneGeometry(6.4, .2), tym); ty.position.set(4.55, 2.26, 1.985); ty.receiveShadow = true; ty.visible = false; g.add(ty); let son = '';

  /* masa ve sandalyeler */
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(), q = new T.Mesh(merge(l), m); q.castShadow = q.receiveShadow = true; k.add(q); g.add(k); mallar.push({ g: k, x, z }); };
  koy(2.45, 1.1, [...masa(1.2, .75), ...cay(-.3, .12), ...cay(.32, -.1), ...cay(.1, .2), ...sandalye(-.85, .02, Math.PI / 2, '#8c2f2c'), ...sandalye(.85, .0, -Math.PI / 2, '#8c2f2c'), ...sandalye(-.25, .62, Math.PI, '#8c2f2c'), ...sandalye(.33, .64, Math.PI + .2, '#8c2f2c')]);
  const ters = (x: number, z: number, a: number, c: string) => sandalye(0, 0, 0, c, at(x, 1.24, z, 0, a, 0).multiply(at(0, 0, 0, Math.PI)));
  koy(4.75, 1.1, [...masa(1.25, .75), ...ters(-.32, .02, .1, '#2a2829'), ...ters(.3, -.03, Math.PI, '#2a2829'), ...sandalye(-.86, 0, Math.PI / 2, '#2a2829'), ...sandalye(.05, .62, Math.PI, '#8c2f2c')]); koy(9.1, 1.05, [...masa(1.25, .75), ...ters(-.3, 0, .2, '#2a2829'), ...ters(.33, 0, Math.PI - .15, '#2a2829'), ...sandalye(-.86, .05, Math.PI / 2, '#8c2f2c')]);
  koy(.5, .42, [[new T.CylinderGeometry(.16, .12, .27, 18, 1, true), '#d3202a', at(0, .135, 0)], [Cy(.12, .12, .01, 18), '#a8161f', at(0, .01, 0)], [new T.TorusGeometry(.16, .012, 6, 20).rotateX(Math.PI / 2), '#e2363f', at(0, .27, 0)]]);
  return { g, mallar, kutular: [[1.4, 3.5, .3, 1.85, 1], [3.7, 5.6, .3, 1.85, 1], [8.1, 9.95, .3, 1.6, 1]], x0: -.05, x1: EN, sag: null, derin: y => Math.max(1.6, Math.min(3.6, y + .75)), yuk: .215, yaya: 2.2, yaz(d) { const t = d.tn || ''; if (t === son) return; son = t; ty.visible = !!t; tym.map?.dispose(); tym.map = t ? tex(canvas(2048, 64, c => { c.clearRect(0, 0, 2048, 64); c.font = '700 54px "Barlow Condensed","Arial Narrow",Arial'; c.fillStyle = '#0b5a3c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 1024, 34, 2020); }), { rep: false }) : null; tym.needsUpdate = true; } };
}

/* Kıraathanenin yan sokağa bakan kenarı. x = 0 ana cadde köşesi, sola doğru eksi. */
export function kahveyan(): Vitrin {
  const g = new T.Group(), mallar: Vitrin['mallar'] = [], vm = std({ vertexColors: true, side: T.DoubleSide }), mt = std({ vertexColors: true, roughness: .4, metalness: .3 }), BY = '#ecebe6', S0 = -OZEL.kahveyan.boy;
  const ek = (geo: T.BufferGeometry, m: T.Material, golge = true) => { const q = new T.Mesh(geo, m); q.castShadow = golge; q.receiveShadow = true; g.add(q); return q; };
  const d: any[] = [kt(-7.5, 0, 2.3, U, D0, 0, KREM), kt(S0, -7.5, 2.6, U, D0, 0, KREM), kt(-7.5, 0, -1.1, .1, D0, .012, '#874c45'), kt(-7.5, -6.25, .1, 2.3, D0, 0, '#ded8ca'), kt(S0, -10.05, -1.1, 2.6, D0, 0, '#c99a55')];
  // beyaz doğramalar: iki cam, sonra kapı ve iki cam
  const F = (x0: number, x1: number, y0: number, y1: number) => d.push(kt(x0, x1, y0, y1, -.12, -.02, BY)); for (const [a, b] of [[-2.95, -.85], [-5.95, -3.2]]) { F(a, b, .1, .2); F(a, b, 2.2, 2.3); F(a, b, 1.88, 1.95); F(a, a + .07, .1, 2.3); F(b - .07, b, .1, 2.3); } F(-1.95, -1.86, .1, 2.3); F(-4.03, -3.94, .1, 2.3); F(-4.98, -4.9, .1, 2.3); F(-3.95, -3.2, .72, .8); d.push(kt(-3.9, -3.86, .95, 1.2, -.02, .03, '#8d9194'), kt(-4.05, -3.15, -.9, -.02, 0, .3, '#c6c1b6'), kt(-6, -.82, .06, .11, D0, .06, '#d9d0bd'));
  // soldaki geçit
  d.push(kt(-10.1, -7.45, -.35, -.3, -2.4, 0, '#a8a197'), kt(-10.05, -7.5, .55, 2.6, -2.42, -2.4, '#e9e4da'), kt(-10.05, -7.5, -.3, .55, -2.42, -2.4, '#d8a79c'), kt(-7.52, -7.5, -.3, 2.6, -2.4, -.01, '#e2dcd0'), kt(-10.05, -10.03, -.3, 2.6, -2.4, -.01, '#e2dcd0'), kt(-10.05, -7.5, 2.58, 2.6, -2.4, 0, '#cfc9bc'), kt(-9.5, -8.85, 1.35, 1.8, -2.4, -2.38, '#b3201f'), kt(S0, -7.5, -1.2, -.35, D0, 0, '#a8a197')); ek(merge(d), vm); ayak(g, -.85, 0); ayak(g, -3.2, -2.95); ayak(g, -6.25, -5.95);
  const cam = camM(); for (const [a, b] of [[-2.88, -.92], [-5.88, -3.27]]) { const q = ek(new T.PlaneGeometry(b - a, 2.0), cam, false); q.position.set((a + b) / 2, 1.2, -.07); q.renderOrder = 3; }
  // camın içindeki çiçek rafı
  { const l: any[] = []; for (const y of [.75, 1.15, 1.55]) { l.push(kt(-1.8, -1.05, y, y + .025, -.62, -.4, '#5a3a22')); for (const x of [-1.65, -1.42, -1.2]) l.push([Cy(.055, .04, .1, 10), '#b5603a', at(x, y + .075, -.5)], [new T.IcosahedronGeometry(.085, 1), '#3f7a3c', at(x, y + .19, -.5)]); } ek(merge(l), new T.MeshBasicMaterial({ vertexColors: true, color: 0x9a948a }), false); }
  // koyu tente, beyaz bar, yeşil dalgalı etek
  { const T0 = -6.3, T1 = -.45, w = T1 - T0, q = ek(B(w, .02, 1.02), std({ color: 0x4a3a2c, roughness: .95 })); q.position.set((T0 + T1) / 2, 2.62, .5); q.rotation.x = .3; ek(merge([kt(T0, T1, 2.43, 2.49, .96, 1.03, '#eceae4'), kt(T0, T1, 2.72, 2.8, 0, .08, '#3a2f26'), ...[-5.6, -1.2].map(x => [B(.03, .03, 1), '#d8d6d0', at(x, 2.55, .5, .28)])]), vm);
    const e = new Geo, n = 140, f = (i: number) => .15 + .04 * Math.abs(Math.sin(i / n * w / .3 * Math.PI)); for (let i = 0; i < n; i++) { const a = T0 + w * i / n, b = T0 + w * (i + 1) / n, V = (x: number, y: number) => e.v(x, y, 1.0, 0, 0, 1, 0, 0, .03, .16, .1); e.q(V(a, 2.44), V(a, 2.44 - f(i)), V(b, 2.44 - f(i + 1)), V(b, 2.44)); } ek(e.build(), vm); }
  // duvardaki kutular ve doğalgaz borusu
  ek(merge([kt(-6.8, -6.42, 1.15, 1.75, 0, .22, '#e3b21c'), kt(-7.35, -7.08, 1.45, 1.9, 0, .16, '#a8a598'), [Cy(.025, .025, 2.6, 8), '#e3b21c', at(-6.36, .9, .06)], [Cy(.025, .025, 1.1, 8), '#e3b21c', at(-6.9, 2.18, .06, 0, 0, Math.PI / 2)], [Cy(.03, .03, 1.2, 8), '#8f9496', at(-7.2, .85, .05)]]), mt);

  /* sokaktakiler */
  const koy = (x: number, z: number, l: any[], m: T.Material = vm) => { const k = new T.Group(), q = new T.Mesh(merge(l), m); q.castShadow = q.receiveShadow = true; k.add(q); g.add(k); mallar.push({ g: k, x, z }); }, MR = '#7c2a2a';
  const makara = (): any[] => [[Cy(.52, .52, .06, 28), '#a39a88', at(0, .74, 0)], [Cy(.24, .24, .68, 18), '#8a5a38', at(0, .38, 0)], [Cy(.45, .45, .05, 24), '#8f7354', at(0, .03, 0)], ...Array.from({ length: 12 }, (_, i) => [B(.012, .66, .012), '#5f3c24', at(Math.cos(i * .5236) * .24, .38, Math.sin(i * .5236) * .24)])];
  koy(-1.95, .82, [...makara(), ...cay(.12, .15, .77), ...cay(-.2, -.05, .77), ...sandalye(.86, .05, -Math.PI / 2 - .15, MR), ...sandalye(-.84, .2, Math.PI / 2 + .2, MR), ...sandalye(-.3, -.52, .1, MR)]); koy(-4.75, .8, [...makara(), ...cay(0, .2, .77), ...sandalye(.86, .02, -Math.PI / 2, MR), ...sandalye(-.86, 0, Math.PI / 2, MR)]);
  // girilmez levhası
  { const l: any[] = [[Cy(.03, .03, 2.7, 10), '#9aa0a3', at(0, 1.35, 0)], [Cy(.31, .31, .012, 32), '#f4f3ef', at(0, 2.45, .04, Math.PI / 2)], [Cy(.29, .29, .014, 32), '#c8202b', at(0, 2.45, .042, Math.PI / 2)], [B(.42, .09, .01), '#f7f6f2', at(0, 2.45, .05)], [Cy(.31, .31, .008, 32), '#8d9396', at(0, 2.45, .03, Math.PI / 2)]]; koy(-2.95, 1.5, l, mt); }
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

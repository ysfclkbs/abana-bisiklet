// Hasan Doğan Meydanı ve çevresi: 2005-2008 fotoğraflarına bakılarak elle modellendi.
import type { Dunya } from './tipler';
import * as T from 'three';
import { Geo } from './dunya';
import { rng, lerp, clamp } from './geo';
import { plazaTextures, textTexture } from './tex';
import { at, flag, flagTexture } from './esya';
import { dizi, orgu, ORTAK2 } from './parca';
import { Guvercinler } from './guvercin';
const yol = z => 14.6 - z * .101;            // Tahsin Coşkan Caddesi ekseni
const ax = z => 34 - (z + 29) * .039;        // park ekseni
const bat = z => yol(z) + 3.65, H = .17;     // meydanın batı kenarı, döşeme yüksekliği
const dog = z => z > -29 ? 43.6 : z > -94 ? 44.6 : lerp(46, 55, clamp((-95 - z) / 85, 0, 1));
const HAV = [ax(-57), -57], CIC = [ax(-81), -81], HEY = [35.4, -16];
const pw = z => Math.abs(z + 81) < 4.5 ? 4.6 : 2.7; // park yolunun yarı genişliği

export function buildMeydan(scene, D: Dunya, U) {
  const G = D.G, grp = new T.Group(), tx = plazaTextures(), r = rng(515); scene.add(grp);
  const y = (x, z) => G.at(x, z), std = (o?: any) => new T.MeshStandardMaterial({ roughness: .8, ...o }), vc = (o?: any) => std({ vertexColors: true, side: T.DoubleSide, ...o });
  const mesh = (g, m, s = true) => { const q = new T.Mesh(g, m); q.castShadow = s; q.receiveShadow = true; grp.add(q); return q; };
  const esya = (ad, x, yy, z, ry = 0, s: any = 1, o = {}) => dizi(grp, ad, [at(x, yy, z, 0, ry, 0, s)], o);
  const solid = (x, z, a, b = a, top = 99, rot = 0) => { const p = []; for (const [u, v] of [[-a, -b], [a, -b], [a, b], [-a, b]]) p.push(x + u * Math.cos(rot) + v * Math.sin(rot), z - u * Math.sin(rot) + v * Math.cos(rot)); D.bSeg.addLine(p, { solid: 1, top }, true); };
  const ring = (x, z, R, top = 99) => { const p = []; for (let i = 0; i < 14; i++) p.push(x + Math.cos(i / 14 * 6.2832) * R, z + Math.sin(i / 14 * 6.2832) * R); D.bSeg.addLine(p, { solid: 1, top }, true); };

  /* döşemeler */
  const strip = (z0, z1, xw, xe, m, s, off = H, st = 1.5) => { const g = new Geo, n = Math.max(1, Math.ceil((z1 - z0) / st)); let pv = null; for (let i = 0; i <= n; i++) { const z = lerp(z0, z1, i / n), a = xw(z), b = xe(z), c = Math.max(1, Math.ceil((xe(z0) - xw(z0)) / 2)), row = []; for (let k = 0; k <= c; k++) { const x = lerp(a, b, k / c); row.push(g.v(x, y(x, z) + off, z, 0, 1, 0, x * s, z * s)); } const sk = [[a, -1], [b, 1]].map(([x, e]) => [g.v(x, y(x, z) + off, z, e, 0, 0, z * s, 0, .8), g.v(x, y(x, z) - .4, z, e, 0, 0, z * s, .3, .6)]); if (pv) { for (let k = 0; k < c; k++) g.q(pv.row[k], row[k], row[k + 1], pv.row[k + 1]); for (const e of [0, 1]) g.q(pv.sk[e][0], pv.sk[e][1], sk[e][1], sk[e][0]); } pv = { row, sk }; } mesh(g.build(), vc({ map: m, roughness: .86 }), false); };
  const disc = (cx, cz, r0, r1, m, s, off = H) => { const g = new Geo, N = 48; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832; for (const R of [r0, r1]) { const x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R; g.v(x, y(x, z) + off, z, 0, 1, 0, x * s, z * s); } if (i) { const k = i * 2; g.q(k - 2, k, k + 1, k - 1); } } mesh(g.build(), vc({ map: m, roughness: .86 }), false); };
  strip(-29, -4.7, bat, dog, tx.kirmizi, .22);
  strip(-50.5, -29, z => ax(z) - pw(z), z => ax(z) + pw(z), tx.kirmizi, .22); strip(-94.5, -63.5, z => ax(z) - pw(z), z => ax(z) + pw(z), tx.kirmizi, .22, H, .75);
  disc(HAV[0], HAV[1], 4.6, 7.4, tx.kirmizi, .22, H + .004); strip(-58.2, -55.8, bat, () => HAV[0] - 7, tx.kirmizi, .22, H - .004); strip(-94, -29, () => 42.9, () => 44.6, tx.gri, .3);
  strip(-181, -94.5, z => z > -132 ? Math.max(bat(z), 22.5) : 22.5, dog, tx.gri, .3); strip(-130, -110, () => 31, () => 41, tx.desen, .16, H + .012);
  D.meydanYol = { mey: 1, k: 'pave', n: 'Hasan Doğan Meydanı', w: 0 };
  D.meydan = (x, z) => { if (z > -4.7 || z < -181 || x < 18 || x > 56) return 0; if (z > -29) return x > bat(z) && x < dog(z) ? H : 0; if (z < -94.5) return x > (z > -132 ? Math.max(bat(z), 22.5) : 22.5) && x < dog(z) ? H : 0; if (x > 42.9 && x < 44.6) return H; if (Math.abs(x - ax(z)) < pw(z) && (z > -50.5 || z < -63.5)) return H; const d = Math.hypot(x - HAV[0], z - HAV[1]); if (d < 7.4) return H; return z < -55.8 && z > -58.2 && x > bat(z) && x < HAV[0] ? H : 0; };
  D.meydanP = [[[bat(-4.7), -4.7], [43.6, -4.7], [43.6, -29], [bat(-29), -29]], [[31.3, -29], [36.7, -29], [39.2, -94.5], [33.8, -94.5]], [[23, -94.5], [46, -94.5], [55, -181], [22.5, -181]]];
  D.durakYer = { 'Atatürk Heykeli': [26.5, -15], 'Hasan Doğan Parkı': [ax(-88), -89.5] };

  /* sarı-mavi bordürler */
  const cb = [], cc = [], SM = [new T.Color('#e9bd2c'), new T.Color('#2a6fae')]; let ci = 0;
  const kerb = pts => { let acc = 0; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / .9)); for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t); cb.push(at(x, y(x, z) + .16, z, 0, Math.atan2(b[0] - a[0], b[1] - a[1]), 0, [1, 1, L / n / .9])); cc.push(SM[ci++ % 2]); } acc += L; } };
  const yan = (s, z0, z1) => { const p = []; for (let z = z0; z >= z1; z -= .75) p.push([ax(z) + s * (pw(z) + .1), z]); return p; };
  for (const s of [-1, 1]) { kerb(yan(s, -29.2, -50)); kerb(yan(s, -64, -93.8)); } kerb([[bat(-29.3) + .2, -29.3], [ax(-29) - 2.8, -29.3]]); kerb([[ax(-29) + 2.8, -29.3], [42.8, -29.3]]); kerb([[25.2, -94.2], [ax(-94) - 2.8, -94.2]]); kerb([[ax(-94) + 2.8, -94.2], [42.8, -94.2]]);
  { const p = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 6.2832; p.push([HAV[0] + Math.cos(a) * 7.55, HAV[1] + Math.sin(a) * 7.55]); } for (let i = 0; i < 30; i++) { const m = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; if (Math.abs(m[0] - ax(m[1])) < 3.1 || (m[0] < HAV[0] && Math.abs(m[1] + 57) < 1.6)) continue; kerb([p[i], p[i + 1]]); } } { const p = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.2832; p.push([CIC[0] + Math.cos(a) * 1.7, CIC[1] + Math.sin(a) * 1.7]); } kerb(p); }
  dizi(grp, 'bordur', cb, { renk: cc, R: 26, golgeUzak: 0 });

  /* havuz */
  const hy = y(HAV[0], HAV[1]) + H; { esya('havuz', HAV[0], hy, HAV[1], 0, 1, { R: 60 }); ring(HAV[0], HAV[1], 4.7); const w = mesh(new T.CircleGeometry(4.28, 48).rotateX(-Math.PI / 2), std({ color: '#5cc6d8', transparent: true, opacity: .55, roughness: .06, metalness: .1 }), false); w.position.set(HAV[0], hy + .46, HAV[1]); }
  { const n = 420, a = new Float32Array(n * 3), b = new Float32Array(n * 2); for (let i = 0; i < n; i++) { b[i * 2] = r(); b[i * 2 + 1] = r(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('s', new T.BufferAttribute(b, 2)); const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.uT }, vertexShader: 'attribute vec2 s;uniform float uT;varying float o;void main(){float t=fract(uT*.75+s.x);float a=s.y*6.283,R=t*(.7+.6*fract(s.y*17.));vec3 p=vec3(cos(a)*R,.95+t*5.2-t*t*5.7,sin(a)*R);o=.75*(1.-t*.6);vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(34./-v.z,1.,6.);gl_Position=projectionMatrix*v;}', fragmentShader: 'varying float o;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.9,.96,1.,o*(1.-d*1.6));\n#include <colorspace_fragment>\n}' })); m.position.set(HAV[0], hy, HAV[1]); m.frustumCulled = false; grp.add(m); }

  /* mavi konak maketi ve çiti */
  { const X = 28.7, Z = -70, l = []; esya('konak', X, y(X, Z) - .02, Z, .06, 1, { R: 42 }); solid(X, Z, 1.95, 1.5);
    for (const [x0, z0, x1, z1] of [[26.2, -72.4, 31.6, -72.4], [31.6, -72.4, 31.6, -67.4], [31.6, -67.4, 26.2, -67.4]]) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L), a = Math.atan2(-(z1 - z0), x1 - x0); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, (i + .5) / n), z = lerp(z0, z1, (i + .5) / n); l.push(at(x, y(x, z), z, 0, a, 0, [L / n, 1, 1])); } } dizi(grp, 'parmaklik', l, { R: 32, golgeUzak: 60 }); }

  /* sütunlu giriş kapısı */
  { const Z = -93.2, X = ax(Z), W = 2.95, y0 = y(X, Z) + H; esya('kapi', X, y0, Z, 0, 1, { R: 60 }); for (const s of [-1, 1]) solid(X + s * W, Z, .46); const pl = (t, dx) => { const q = mesh(new T.BoxGeometry(1.55, .8, .06), [0, 0, 0, 0, 1, 1].map(e => e ? std({ map: textTexture(t, '#d8bd72', '#17130a'), roughness: .5 }) : std({ color: '#8d7a45' }))); q.position.set(X + dx, y0 + 4.58, Z); }; pl(['ABANA', 'BELEDİYESİ'], W); pl(['HASAN DOĞAN', 'MEYDANI'], -W); }
  /* sütun dizileri */
  { const l = [], put = (x, z) => { l.push(at(x, y(x, z) + .1, z)); solid(x, z, .32); }; for (let z = -99; z > -131; z -= 5.2) { put(24.3, z); } for (let z = -99; z > -178; z -= 6) if (z < -128 || z > -99.5) put(dog(z) - .9, z); for (let z = -66; z > -90; z -= 4.6) put(yol(z) - 5.9, z); dizi(grp, 'sutun', l, { R: 45 }); }

  const kapla = (g, k = .3, cev = 0) => { g = g.toNonIndexed(); if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i)); if (b > .7) u.setXY(i, X * k, Z * k); else if (cev) u.setXY(i, u.getX(i) * cev * k, Y * k); else u.setXY(i, (a > c ? Z : X) * k + .3, Y * k); } return g; };
  /* Atatürk Heykeli: gri mermer kaide, kalpaklı üniforma */
  { const [X, Z] = HEY, y0 = y(X, Z) + H, mm = std({ map: tx.mermer, roughness: .32 }), p = mesh(kapla(new T.CylinderGeometry(6, 6, .9, 56), .3, 36), mm); p.position.set(X, y0 - .27, Z); ring(X, Z, 6.05);
    const k = mesh(kapla(orgu('kaide'), .42), std({ map: tx.mermer, roughness: .32, vertexColors: true })); k.position.set(X, y0 + .16, Z); esya('heykel', X, y0 + 2.88, Z, -Math.PI / 2, 1.12, { R: 70 });
    dizi(grp, 'top', [[-4.1, 2.6], [-4.1, -2.6]].map(([a, b]) => at(X + a, y0 + .18, Z + b, 0, -Math.PI / 2)), { R: 45 });
    const ft = flagTexture(); for (const [a, b, h] of [[2.2, -4.7, 11], [3.8, -3.3, 11]]) { const f = flag(U, ft, h); f.position.set(X + a, y0 + .1, Z + b); grp.add(f); } }

  /* gül saksıları, çalılar, zakkumlar */
  const pk = [], GL: Record<string, [T.Matrix4[], T.Color[]]> = { gul: [[], []], gul1: [[], []], zakkum: [[], []] }, GC = ['#c9213c', '#e4567c', '#f2d7dd', '#d8372c', '#f0b9c6', '#f7f1e6'].map(c => new T.Color(c)); const gul = (x, yy, z, R, h = R) => { const ad = R > .9 ? 'zakkum' : r() < .5 ? 'gul' : 'gul1', [R0, H0] = R > .9 ? [1.12, 1.9] : [.42, .72], k = .9 + r() * .2; GL[ad][0].push(at(x, yy, z, 0, r() * 6, 0, [R / R0 * k, h * 1.45 / H0 * k, R / R0 * k])); GL[ad][1].push(GC[Math.floor(r() * 6)]); };
  const sak = (x, z) => { const Y = y(x, z) + H; pk.push(at(x, Y, z)); gul(x, Y + .5, z, .5, .55); solid(x, z, .5, .5, y(x, z) + 1); }; for (const [x, z] of [[21.6, -25.5], [24.6, -27.2], [28.2, -27.6], [38.5, -27.4], [41.6, -26.5], [21.4, -8.2], [25.4, -6.6], [29.2, -6.4], [41, -6.6], [25.5, -96.8], [30, -96.8], [43, -96.8]]) sak(x, z);
  dizi(grp, 'saksi', pk, { R: 35 });
  for (let z = -31; z > -93; z -= 2.1) for (const s of [-1, 1]) { if (Math.abs(z - HAV[1]) < 9) continue; const x = ax(z) + s * (pw(z) + .85); if (r() < .82) gul(x, y(x, z), z + r(), .34 + r() * .2, .42 + r() * .25); } for (let i = 0; i < 20; i++) { const a = i / 20 * 6.28, x = HAV[0] + Math.cos(a) * 8.35, z = HAV[1] + Math.sin(a) * 8.35; if (Math.abs(x - ax(z)) < 3.6 || (x < HAV[0] && Math.abs(z + 57) < 2) || x > 42.5 || x < bat(z) + .7) continue; gul(x, y(x, z), z, .4, .5); }
  for (const [x, z] of [[27, -89.5], [30.8, -87], [42, -88], [27.6, -34], [41.3, -46], [27.5, -79]]) gul(x, y(x, z), z, 1.15, 1.6); for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 1.4, x = CIC[0] + Math.cos(a) * q, z = CIC[1] + Math.sin(a) * q; gul(x, y(x, z) + .15, z, .2, .24); }
  for (const ad in GL) dizi(grp, ad, GL[ad][0], { renk: GL[ad][1], R: ad === 'zakkum' ? 40 : 24, golgeUzak: 70, mat: ORTAK2 });
  // parktaki ahşap heykel ve küçük serviler
  esya('ahsapheykel', CIC[0], y(CIC[0], CIC[1]) + .15, CIC[1]); ring(CIC[0], CIC[1], 1.8);
  { const l = []; for (const [x, z] of [[30.4, -33.5], [39.3, -33.2], [30.9, -46], [39.9, -40], [31.7, -73.5], [32, -86.5], [41.2, -83]]) l.push(at(x, y(x, z), z, 0, r() * 6, 0, .8 + r() * .5)); dizi(grp, 'servi', l, { R: 35, mat: ORTAK2 }); }
  // palmiyeler
  dizi(grp, 'palmiye', [[26.4, -31.6], [41.7, -31.4], [26.9, -51], [42, -65], [41.8, -92]].map(([x, z]) => at(x, y(x, z), z, 0, r() * 6, 0, 1.15)), { R: 40, mat: ORTAK2 });

  /* lambalar: beyaz küre ve üç kollu */
  { const l = []; for (const [x, z] of [[27.2, -25.6], [40.8, -23.6], [22.8, -12], [ax(-38) - 3.6, -38], [ax(-46) + 3.6, -46], [HAV[0] - 7.9, -52.5], [HAV[0] + 7.6, -61.5], [ax(-70) + 3.6, -70], [ax(-76) - 5.4, -76], [ax(-90) + 3.6, -90]]) l.push(at(x, y(x, z), z)); dizi(grp, 'kurelamba', l, { R: 40 });
    const u = []; for (const [x, z] of [[36, -106], [37.5, -136], [39, -166], [28, -100.5]]) { u.push(at(x, y(x, z) + .1, z)); solid(x, z, .15); } dizi(grp, 'uclamba', u, { R: 45 }); }
  /* banklar */
  { const l = []; for (const [z, s] of [[-33.5, 1], [-40.5, -1], [-44, 1], [-67, 1], [-75, 1], [-88.5, -1]]) { const x = ax(z) + s * (pw(z) + .8); l.push(at(x, y(x, z) + .1, z, 0, -s * Math.PI / 2)); } for (let z = -136; z > -176; z -= 8) l.push(at(dog(z) - 2.2, y(dog(z) - 2.2, z) + H, z, 0, -Math.PI / 2)); dizi(grp, 'bankmey', l, { R: 35 }); }

  /* gemiciler anıtı: sekizgen taş kaide ve çapa */
  { const X = 44, Z = -160; esya('gemici', X, y(X, Z) + .1, Z, Math.PI / 8, 1, { R: 55 }); ring(X, Z, 2.3);
    const q = mesh(new T.PlaneGeometry(.62, .4), std({ map: textTexture(['Abana\'da ekmeğini denizcilikten', 'kazanmış gemicilerimizin', 'anısına'], '#f4f3ee', '#8a1c22', 512, 320, 44) }), false); q.position.set(X, y(X, Z) + 2.75, Z + 1.075); }

  /* çay bahçesi: kiremit çatılı çardak, mavi sandalyeler, beyaz şemsiyeler */
  { const X = 9, Z = -152, y0 = y(X, Z); esya('cardak', X, y0, Z, 0, 1, { R: 60 }); for (const a of [-6, -2, 2, 6]) for (const b of [-3, 3]) solid(X + a, Z + b, .15); solid(X - 4.2, Z - 2.25, 1.55, .5, y0 + 1.3);
    const ta = [], sa = [], um = []; const masa = (x, z) => { ta.push(at(x, y(x, z) + .1, z)); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .3; sa.push(at(x + Math.sin(a) * .85, y(x, z) + .1, z + Math.cos(a) * .85, 0, a + Math.PI)); } solid(x, z, .5, .5, y(x, z) + .9); }; for (const a of [-4, -1.3, 1.4, 4.1]) for (const b of [-1.2, 1.4]) if (a > -3 || b > 0) masa(X + a, Z + b); for (const [x, z] of [[6, -143.5], [11, -143], [16, -143.5], [18.4, -150], [18.6, -156.5]]) { masa(x, z); um.push(at(x, y(x, z) + .1, z)); } dizi(grp, 'masa', ta, { R: 30 }); dizi(grp, 'sandalye', sa, { R: 30, golgeUzak: 80 }); dizi(grp, 'bsemsiye', um, { R: 40, mat: ORTAK2 }); }

  /* sahildeki beton kaidelerde üç eski tekne */
  { const l = [], c = [], k = ['#1f6ea6', '#c8341f', '#2a5f97']; k.forEach((q, i) => { const x = 22 + i * 10, z = -196; l.push(at(x, y(x, z), z, 0, Math.PI / 2 + i * .12)); c.push(new T.Color(q)); solid(x, z, 3.1, 1.1, 99, i * .12); }); dizi(grp, 'eskitekne', l, { renk: c, R: 45, mat: ORTAK2 }); }
  /* heykelin çevresindeki güvercinler: yarısı mermer terasta, yarısı döşemede */
  const [hx, hz] = HEY, teras = y(hx, hz) + H + .18; const guv = new Guvercinler(grp, D, hx, hz, (x, z) => Math.hypot(x - hx, z - hz) < 6 ? teras : y(x, z) + H, (x, z) => { const u = x - hx, v = z - hz, R = Math.hypot(u, v); if (R < 6) return R > 2.7 && R < 5.6 && Math.hypot(u + 4.1, v - 2.6) > 1.45 && Math.hypot(u + 4.1, v + 2.6) > 1.45 && Math.hypot(u - 2.2, v + 4.7) > .5; return R > 6.4 && !!D.meydan(x, z) && !D.bSeg.near(x, z, .7); });
  return Object.assign(grp, { guv });
}

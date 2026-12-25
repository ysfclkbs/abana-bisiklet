// Dükkânların önündeki küçük meydan: kilit taşı, sarı-beyaz bordür, taş anıt, çalı ve ağaç adaları, banklar, lambalar.
// Yol ve binalar düzenlenince yeniden kurulur; yolun ya da binanın üstüne düşen eşya konmaz.
import * as T from 'three';
import type { Dunya } from './tipler';
import { Geo } from './dunya';
import { rng, lerp } from './geo';
import { canvas, tex } from './tex';
import { at } from './esya';
import { dizi, ORTAK2 } from './parca';
import { std } from './kahve';
import { KOT, Z0, Z1, meydancikYolu, meydancikta, kenar, doguSinir } from './meydancik-yer';

const tas = (renk: number[][], N: number, derz: string, s: number) => tex(canvas(512, 512, c => { const r = rng(s), w = 512 / N, h = w / 2; c.fillStyle = derz; c.fillRect(0, 0, 512, 512); for (let y = 0; y < N * 2; y++) for (let x = -1; x < N; x++) { const q = renk[Math.floor(r() * renk.length)], k = .86 + r() * .24, X = x * w + (y % 2 ? w / 2 : 0); c.fillStyle = `rgb(${q.map(v => Math.round(v * k)).join()})`; c.fillRect(X + 1.5, y * h + 1.5, w - 3, h - 3); if (X + w > 512) c.fillRect(X - 512 + 1.5, y * h + 1.5, w - 3, h - 3); } }));

export function buildMeydancik(scene: T.Scene, D: Dunya) {
  const grp = new T.Group(); scene.add(grp); let M: Record<string, T.Material> | null = null; const G = D.G;
  const mal = () => M ||= {
    mor: std({ vertexColors: true, side: T.DoubleSide, roughness: .9, map: tas([[128, 104, 104], [118, 96, 98], [136, 112, 108], [112, 94, 98]], 8, '#5b4e4e', 3) }), gri: std({ vertexColors: true, side: T.DoubleSide, roughness: .9, map: tas([[150, 146, 142], [140, 137, 134], [158, 153, 147]], 8, '#6f6b67', 4) }),
    v: std({ vertexColors: true, side: T.DoubleSide }), cim: std({ vertexColors: true, roughness: .95 }),
  };
  const yenile = () => {
    for (const o of grp.children as any[]) { if (!o.geometry.userData.parca) o.geometry.dispose(); o.dispose?.(); } grp.clear(); D.meydancik = undefined; if (D.meydanP) D.meydanP.length = Math.min(D.meydanP.length, 3);
    const yol = meydancikYolu(D); if (!yol) return; const satir: { z: number; a: number; b: number; k: any }[] = [], m = mal();
    for (let i = 0, n = Math.round((44.2 - Z0) / .8); i <= n; i++) { const z = lerp(Z0, 44.2, i / n), k = kenar(yol, z); if (k && doguSinir(z) - k.x > .4) satir.push({ z, a: k.x, b: doguSinir(z), k }); } if (satir.length < 8) return;
    // kuzeyde döşeme ana caddenin kaldırımına kadar uzanır
    const s0 = satir[0], kuzey = (x: number) => { const q = D.roadIdx.near(x, Z0, 12, (a: any) => a.r.w >= 8.5); return q && q.z < Z0 ? Math.min(Z0, Math.max(Z0 - 1.8, q.z + q.ref.r.w / 2 + 1.56)) : Z0; };
    D.meydancik = (x, z) => meydancikta(D, x, z) || z <= Z0 && z > Z0 - 1.8 && x > s0.a && x < s0.b && z > kuzey(x) ? KOT : 0;
    const y = (x: number, z: number) => G.at(x, z) + KOT, ekle = (g: T.BufferGeometry, mt: T.Material, s = true) => { const q = new T.Mesh(g, mt); q.castShadow = s; q.receiveShadow = true; grp.add(q); return q; };
    const kati = (p: number[], top: number) => D.bSeg.addLine(p, { solid: 1, arac: 1, top }, true), dik4 = (x: number, z: number, a: number, b: number, ry: number) => [[-a, -b], [a, -b], [a, b], [-a, b]].flatMap(([u, v]) => [x + u * Math.cos(ry) + v * Math.sin(ry), z - u * Math.sin(ry) + v * Math.cos(ry)]);
    // eşya yalnızca meydanın içine konur
    const bos = (x: number, z: number, R: number) => { if (!meydancikta(D, x, z)) return false; for (let i = 0; i < 8; i++) if (D.bIdx.at(x + Math.cos(i * .785) * R, z + Math.sin(i * .785) * R)) return false; const q = D.roadIdx.near(x, z, 12); return !q || q.d > q.ref.r.w / 2 + R * .5; };

    /* döşeme: yol boyunca gri şerit, gerisi mor-kahve kilit taşı */
    const orta = satir[satir.length >> 1].k, ux = orta.dx, uz = orta.dz, uv = (x: number, z: number): [number, number] => [(x * ux + z * uz) / 2.2, (x * uz - z * ux) / 2.2], SR = 2.3;
    const dos = (l: { z: number; a: number; b: number }[], mt: T.Material) => { const g = new Geo; let on: number[] | null = null; const C = Math.max(1, Math.ceil(Math.max(...l.map(s => s.b - s.a)) / 1.2)); for (const s of l) { const r = []; for (let c = 0; c <= C; c++) { const x = lerp(s.a, s.b, c / C); r.push(g.v(x, y(x, s.z), s.z, 0, 1, 0, ...uv(x, s.z))); } if (on) for (let c = 0; c < C; c++) g.q(on[c], r[c], r[c + 1], on[c + 1]); on = r; } ekle(g.build(), mt, false); };
    dos(satir.map(s => ({ z: s.z, a: s.a, b: Math.min(s.b, s.a + SR / s.k.dz) })), m.gri); dos(satir.map(s => ({ z: s.z, a: Math.min(s.b, s.a + SR / s.k.dz), b: s.b })), m.mor); { const l = []; for (let z = 44.2; z <= Z1 + .01; z += .76) l.push({ z, a: 20.6, b: doguSinir(z) }); dos(l, m.mor); }
    { const g = new Geo, duvar = (p: number[][]) => { for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, V = (q: number[], h: number) => g.v(q[0], y(q[0], q[1]) + h, q[1], nx, 0, nz, 0, 0, .62, .6, .57); g.q(V(a, 0), V(a, -.5), V(b, -.5), V(b, 0)); } }; duvar(satir.map(s => [s.a, s.z])); const u: number[][] = []; for (let i = 0; i <= 6; i++) { const x = lerp(s0.b, s0.a, i / 6); u.push([x, kuzey(x)]); } { const e = new Geo; u.forEach(([x, z], i) => { for (const w of [Z0, lerp(Z0, z, .5), z]) e.v(x, y(x, w), w, 0, 1, 0, ...uv(x, w)); if (i) for (const j of [0, 1]) e.q(i * 3 - 3 + j, i * 3 - 2 + j, i * 3 + 1 + j, i * 3 + j); }); ekle(e.build(), m.mor, false); } duvar(u); duvar([[doguSinir(Z1), Z1], [20.6, Z1]]); ekle(g.build(), m.v, false); }
    // sarı-beyaz bordür; dubaların arasında rampa boşluğu
    const P = (z: number, d: number): [number, number, number] => { const k = kenar(yol, z) || orta; return [k.x + k.dz * d, z - k.dx * d, Math.atan2(k.dx, k.dz)]; };
    { const l: T.Matrix4[] = [], c: T.Color[] = [], R = [new T.Color('#e0a21f'), new T.Color('#e9e7df')]; let i = 0; for (let z = satir[0].z + .6; z < 43.6; z += 1.4 * uz, i++) { if (z > 24.2 && z < 27) continue; const [x, zz, a] = P(z, .065); l.push(at(x, y(x, zz) - .1, zz, 0, a, 0, [1.05, 1, 1.38 / .88])); c.push(R[i % 2]); } dizi(grp, 'bordur', l, { renk: c, R: 26, golgeUzak: 0 }); }
    { const l: T.Matrix4[] = []; for (const z of [24.1, 27.1, 33.5]) { const [x, zz] = P(z, .42); if (!bos(x, zz, .1)) continue; l.push(at(x, y(x, zz) - .02, zz)); kati(dik4(x, zz, .08, .08, 0), y(x, zz) + .8); } dizi(grp, 'duba', l, { R: 30 }); }

    { const X = 16.9, Z = 27.6, ry = .3; if (bos(X, Z, 2.6)) { dizi(grp, 'tasanit', [at(X, y(X, Z), Z, 0, ry)], { R: 55 }); kati(dik4(X, Z, .9, .9, ry), y(X, Z) + 3); } }

    /* yeşil adalar */
    const E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); }, tr: T.Color[] = [], TR = ['#8f4a37', '#7d4132', '#99543f'].map(c => new T.Color(c)), cr: T.Color[] = [], CR = ['#e3c23a', '#d8574a', '#efe9dc', '#c98ab8'].map(c => new T.Color(c)), cim = new Geo, r = rng(414), YOLA = Math.atan2(ux, uz) + Math.PI / 2;
    const yer = (x: number, z: number, ry: number) => (u: number, w: number): [number, number] => [x + u * Math.cos(ry) + w * Math.sin(ry), z - u * Math.sin(ry) + w * Math.cos(ry)];
    // en x derinlik; kenarı tuğla, içi çim
    const ada = (x: number, z: number, a: number, b: number, ry: number, cimli = true) => { if (!bos(x, z, Math.min(a, b))) return null; const q = yer(x, z, ry), nx = Math.max(2, Math.round(a * 2.5)), nz = Math.max(2, Math.round(b * 2.5)); for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const u = lerp(-a, a, i / nx), w = lerp(-b, b, j / nz), [X, Z] = q(u, w), k = .7 + r() * .5, t = cimli ? (r() < .16 ? [.17, .13, .07] : [.105 * k, .15 * k, .05 * k]) : [.12 * k, .09 * k, .06 * k]; cim.v(X, y(X, Z) + .13 + r() * .04, Z, 0, 1, 0, 0, 0, t[0], t[1], t[2]); } const o = cim.p.length / 3 - (nx + 1) * (nz + 1); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = o + j * (nx + 1) + i; cim.q(k, k + nx + 1, k + nx + 2, k + 1); }
      for (const [L, sab, e] of [[a, b, 0], [a, -b, 0], [b, a, 1], [b, -a, 1]]) { const n = Math.max(1, Math.round(L * 2 / .24)); for (let i = 0; i < n; i++) { const s = lerp(-L, L, (i + .5) / n), [X, Z] = e ? q(sab, s) : q(s, sab); koy('tugla', at(X, y(X, Z) + .09, Z, 0, ry + (e ? Math.PI / 2 : 0), 0)); tr.push(TR[Math.floor(r() * 3)]); } }
      if (cimli) for (let i = 0, n = Math.round(a * b * 34); i < n; i++) { const [X, Z] = q((r() * 2 - 1) * (a - .1), (r() * 2 - 1) * (b - .1)); koy('cimtutam', at(X, y(X, Z) + .13, Z, 0, r() * 6, 0, .8 + r() * .7)); } return q; };
    // budanmış alacalı çit: yarım metrelik parçalar
    const cali = (x0: number, z0: number, x1: number, z1: number, w: number, h: number) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / .5)); for (let i = 0; i < n; i++) { const t = (i + .5) / n, X = lerp(x0, x1, t), Z = lerp(z0, z1, t); koy('cit', at(X, y(X, Z), Z, 0, a + (i % 2 ? Math.PI : 0), 0, [w / .36, h / .82, L / n / .5])); } kati(dik4((x0 + x1) / 2, (z0 + z1) / 2, w, L / 2, a), y(x0, z0) + h); };
    const topak = (x: number, z: number, R: number) => koy('topak', at(x, y(x, z) + .08, z, 0, r() * 6, 0, R));
    const dik = (x: number, z: number, s: number) => { koy('ciplak', at(x, y(x, z), z, 0, r() * 6, 0, s)); kati(dik4(x, z, .16, .16, 0), 99); };
    const bank = (x: number, z: number, ry: number) => { if (!bos(x, z, .5)) return; koy('bankkoy', at(x, y(x, z), z, 0, ry)); kati(dik4(x, z, .85, .32, ry), y(x, z) + .9); };
    const kova = (x: number, z: number) => { if (!bos(x, z, .3)) return; const Y = y(x, z); koy('kova', at(x, Y, z)); kati(dik4(x, z, .28, .28, 0), Y + 1); };
    // açık sarı gövdeli, tepesi tabak biçimli lamba
    const lamba = (x: number, z: number) => { if (!bos(x, z, .2)) return; koy('koylamba', at(x, y(x, z), z)); kati(dik4(x, z, .13, .13, 0), 99); };

    // yola yakın, çalıyla çevrili ada (eczanenin önü)
    { const [x, z] = P(14.6, 4.35), a = 2.5, b = 1.35, q = ada(x, z, b, a, YOLA + Math.PI / 2, false); if (q) { const w = .36, h = .82, i = b - w - .06, j = a - w - .06; cali(...q(i, -j - w), ...q(i, j + w), w, h); cali(...q(i - w, -j), ...q(-i - w, -j), w, h); cali(...q(i - w, j), ...q(-i - w, j), w, h); lamba(...q(-.1, 0)); kova(...q(.9, -a - .45)); } }
    // manavın önündeki lamba ile kafenin önündeki ada
    lamba(22.3, 18.9); { const q = ada(20.4, 35.2, 1.25, 2.5, -.05); if (q) { dik(...q(.1, .6), 1.02); topak(...q(-.5, -1.7), .38); topak(...q(.6, -1.9), .3); topak(...q(.4, 1.9), .34); bank(...q(-1.85, .1), -Math.PI / 2 - .05); kova(...q(-1.7, -1.9)); lamba(...q(-.75, 2.1)); } }
    // alçak dükkânların önündeki uzun ada
    { const q = ada(10.6, 38.0, 4.2, 1.15, .02); if (q) { dik(...q(-.9, .1), 1.12); dik(...q(3.0, .1), .9); topak(...q(1.2, .3), .42); topak(...q(-2.6, .4), .36); topak(...q(.3, -.5), .26); topak(...q(-3.6, -.5), .3); lamba(...q(-3.7, .4)); bank(...q(1.4, -1.75), Math.PI + .02); bank(...q(-2.4, -1.75), Math.PI + .02); kova(...q(-.5, -1.65)); for (let i = 0; i < 26; i++) { const [X, Z] = q((r() - .5) * 7.6, (r() - .5) * 1.7); koy('cicek', at(X, y(X, Z) + .13, Z, 0, r() * 6, 0, .85 + r() * .5)); cr.push(CR[Math.floor(r() * 4)]); } } }
    // eğik işaret direği
    { const [x, z] = P(28.6, .7); if (bos(x, z, .1)) { koy('isaretdirek', at(x, y(x, z), z, 0, .6)); kati(dik4(x, z, .06, .06, 0), 99); } }
    const yes = { mat: ORTAK2, R: 24, golgeUzak: 60 }, SEC: Record<string, any> = { tugla: { renk: tr, R: 20, golgeUzak: 0 }, cimtutam: { ...yes, golge: false, son: 70 }, cicek: { ...yes, renk: cr }, cit: yes, topak: yes, ciplak: { R: 45 } }; for (const ad in E) dizi(grp, ad, E[ad], SEC[ad] || { R: 32 }); if (cim.i.length) ekle(cim.build(), m.cim, false);
    if (D.meydanP) D.meydanP.push([...satir.map(s => [s.a, s.z]), ...[...satir].reverse().map(s => [s.b, s.z])]);
  };
  yenile(); return { grp, yenile };
}

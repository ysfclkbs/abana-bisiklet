// İlçe girişindeki simge fıstık çamı, yanındaki iki katlı eski evin cepheleri, yeşil örgü çit, çöp konteynerleri ve çitin arkasındaki toprak otopark.
// Sahibinin fotoğraflarına göre; belediye, marka ve kişi adı yoktur. Modeller: araclar/blender/cam.py ve camev.py; yerler: src/cam-yer.ts
import * as T from 'three';
import type { Dunya } from './tipler';
import type { Vitrin } from './ozel';
import { rng, clamp } from './geo';
import { glb } from './yukle';
import { at } from './esya';
import { dizi, ikili, ORTAK2 } from './parca';
import { doku, dokuMat } from './cephe';
import { KABUK, yaprakMat } from './yaprak';
import { tezgah } from './carsi';
import { ustKur } from './cadde';
import { OZEL } from './tabela';
import { camYer, toprakIci, SARMA, CIPLAK } from './cam-yer';

const O: Record<string, T.BufferGeometry> = {}; let TOPRAK: Awaited<ReturnType<typeof doku>>, hazir: Promise<void> | null = null;
/** Çamın örgüleri ve toprak dokusu */
export const camYukle = () => hazir ||= (async () => { const [g, t] = await Promise.all([glb('cam'), doku('toprak', 8)]); TOPRAK = t; g.scene.traverse((m: any) => { if (!m.isMesh) return; const u = m.geometry.attributes.uv; if (m.name.includes('yaprak')) for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); O[m.name] = m.geometry; }); })();

const az = () => .06;
/** Eski evin caddeye bakan, sac korkuluklu balkonlu yüzü */
export function camev(): Vitrin { const t = tezgah(); ikili(t.g, 'dk_camev', 50, 0, 1, 5.6); const u = ustKur(t.g, 'camev', 1, [['', 5.6]]), cat = ikili(t.g, 'dk_camcati', 70, 0, 1, 5.6); return { ...t.bitir(), ust(k, f, der = 0) { u(k, f); cat.position.y = k * f; cat.scale.z = der / 10.8 || 1; cat.visible = der > 0; }, kutular: [], x0: 0, x1: OZEL.camev.boy, sag: null, derin: az, yuk: .172, yaya: 0 }; }
/** Çama bakan yan yüz */
export function camyan(): Vitrin { const t = tezgah(); ikili(t.g, 'dk_camyan', 50, 0, 1, 5.4); return { ...t.bitir(), ust: ustKur(t.g, 'camyan', 1, [['', 5.4]]), kutular: [], x0: 0, x1: OZEL.camyan.boy, sag: null, derin: az, yuk: .172, yaya: 0 }; }

/** m: küçük meydanın çizimi; düzenleyici onu her yenilediğinde burası da yeniden kurulur */
export function buildCam(m: { grp: T.Object3D; yenile: () => void }, D: Dunya, gun: { uSun: { value: T.Vector3 }; uDir: { value: T.Color } }, uT: { value: number }) {
  const grp = new T.Group(), G = D.G; m.grp.add(grp); const yM = yaprakMat(gun, uT), kM = dokuMat(KABUK[1], { color: new T.Color(.92, .8, .74), vertexColors: true }, 1), sM = dokuMat(KABUK[0], { color: new T.Color(1.2, 1.12, 1), vertexColors: true }, 1), tM = dokuMat(TOPRAK, { vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, 1);
  const agac = (ad: string, x: number, z: number, ry: number, s: number, R: number, gov: T.Material) => { const l = new T.LOD(); for (const [e, u] of [['', 0], ['_u', R]] as [string, number][]) { const k = new T.Group(); for (const [p, mt] of [['yaprak', yM], ['dal', gov]] as [string, T.Material][]) { const q = new T.InstancedMesh(O[`${ad}_${p}${e}`], mt, 1); q.setMatrixAt(0, new T.Matrix4()); q.castShadow = true; q.receiveShadow = p === 'dal'; k.add(q); } l.addLevel(k, u); } l.position.set(x, G.at(x, z), z); l.rotation.y = ry; l.scale.setScalar(s); grp.add(l); };
  const yenile = () => {
    grp.traverse((o: any) => { if (o.userData.toprak) o.geometry.dispose(); o.dispose?.(); }); grp.clear(); const Y = camYer(D); if (!Y) return; const r = rng(911), E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); };
    const kati = (p: number[], top: number, kapali = true) => D.bSeg.addLine(p, { solid: 1, arac: 1, top }, kapali), dik = (x: number, z: number, a: number, b: number, ry: number) => [[-a, -b], [a, -b], [a, b], [-a, b]].flatMap(([u, v]) => [x + u * Math.cos(ry) + v * Math.sin(ry), z - u * Math.sin(ry) + v * Math.cos(ry)]), acik = (x: number, z: number, p: number) => { const q = D.roadIdx.near(x, z, 9, a => a.r.w > 2); return !q || q.d > q.ref.r.w / 2 + p; };
    { const [x, z] = Y.cam; agac('cam', x, z, Y.yon(0), 1, 60, kM); kati(dik(x, z, .46, .46, .4), 99); }
    SARMA.forEach(([u, v, s], i) => { const [x, z] = Y.yer(u, v); if (D.bIdx.at(x, z) || !acik(x, z, 1)) return; agac('sarma', x, z, 1.3 + i * 2.1, s, 42, sM); kati(dik(x, z, .4, .4, 0), 99); });
    CIPLAK.forEach(([u, v, s], i) => { const [x, z] = Y.yer(u, v); if (D.bIdx.at(x, z) || !acik(x, z, 1)) return; koy('ciplak', at(x, G.at(x, z) - .1, z, 0, i * 1.9 + .7, 0, s)); kati(dik(x, z, .16 * s / 1.5, .16 * s / 1.5, 0), 99); });
    // arkadaki çalılık: sarmaşık, böğürtlen ve yapraksız çalılar
    for (let k = 0; k < 46; k++) { const [x, z] = Y.yer(1.8 + r() * 11, -7.5 - r() * 17), o = .7 + r() * .9; if (D.bIdx.at(x, z) || toprakIci(Y, x, z) > -1.1 || !acik(x, z, 2.4) || Math.hypot(x - Y.cam[0], z - Y.cam[1]) < 3) continue; const y = G.at(x, z); k % 3 ? koy('dk_sarmasik', at(x, y, z, 0, r() * 6.3, 0, [o, o * (.8 + r() * .8), o])) : koy('ciplak', at(x, y - .15, z, 0, r() * 6.3, 0, .55 + r() * .4)); }
    // çit: 1 m'lik parçalar eğime uyar; yola düşen parça konmaz
    for (const l of Y.cit) l.forEach((a, i) => { const b = l[i + 1]; if (i === 0 || !b || i % 2 === 0) koy('dk_citdirek', at(a[0], G.at(...a) - .25, a[1])); if (!b) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L)); for (let k = 0; k < n; k++) { const p = [k / n, (k + 1) / n].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), [[x0, z0], [x1, z1]] = p; if (!acik((x0 + x1) / 2, (z0 + z1) / 2, .2)) continue; const y0 = G.at(x0, z0), y1 = G.at(x1, z1), e = 1.015; koy('dk_yesilcit', new T.Matrix4().makeBasis(new T.Vector3((x1 - x0) * e, (y1 - y0) * e, (z1 - z0) * e), new T.Vector3(0, .96 + r() * .08, 0), new T.Vector3(-(z1 - z0) * n / L, 0, (x1 - x0) * n / L)).setPosition((x0 + x1) / 2, (y0 + y1) / 2 - .02, (z0 + z1) / 2)); kati([x0, z0, x1, z1], Math.max(y0, y1) + 1.08, false); if (k && k % 3 === 0) koy('dk_citdirek', at(x0 , y0 - .35, z0)); } });
    for (const [x, z] of Y.direk) { koy('dk_citdirek', at(x, G.at(x, z), z, 0, 0, 0, [1.7, 1, 1.7])); kati(dik(x, z, .08, .08, 0), 99); }
    for (const { p: [x, z], a, acik: ac } of Y.konteyner) { if (!acik(x, z, .7)) continue; const y = D.surface(x, z); koy(ac ? 'dk_konteynera' : 'dk_konteyner', at(x, y, z, 0, a)); kati(dik(x, z, .72, .54, a), y + 1.3); }
    { const [x, z] = Y.yer(15.2, -7.9), a = Y.yon(1.15); koy('dk_traktor', at(x, G.at(x, z) + .02, z, 0, a)); kati(dik(x, z, .95, 1.5, a), G.at(x, z) + 1.4); }
    { // toprak zemin: kenarları saydamlaşarak ota karışır, araçların geçtiği yer koyu
      const X = Y.toprak.map(p => p[0]), Z = Y.toprak.map(p => p[1]), x0 = Math.min(...X), z0 = Math.min(...Z), ad = .5, nx = Math.ceil((Math.max(...X) - x0) / ad), nz = Math.ceil((Math.max(...Z) - z0) / ad), P: number[] = [], N: number[] = [], U: number[] = [], C: number[] = [], I: number[] = [], g = new T.BufferGeometry();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * ad, z = z0 + j * ad, d = toprakIci(Y, x, z, false), dis = toprakIci(Y, x, z), e = .5, k = .78 + .16 * Math.sin(x * .9 + z * .5) * Math.sin(z * 1.3 - x * .4) + r() * .08; P.push(x, G.at(x, z) + .035, z); { const n = new T.Vector3(G.at(x - e, z) - G.at(x + e, z), 2 * e, G.at(x, z - e) - G.at(x, z + e)).normalize(); N.push(n.x, n.y, n.z); } U.push(x / 3, z / 3); C.push(k, k * .93, k * .84, dis > -.3 ? clamp((d + r() * .8 - .5) / 1.5, 0, 1) : 0); }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; if (C[a * 4 + 3] + C[a * 4 + 7] + C[b * 4 + 3] + C[b * 4 + 7] > 0) I.push(a, b, a + 1, a + 1, b, b + 1); }
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 4)); g.setIndex(I); const q = new T.Mesh(g, tM); q.userData.toprak = 1; q.receiveShadow = true; q.renderOrder = 6; grp.add(q);
    }
    const SEC: Record<string, any> = { dk_yesilcit: { mat: ORTAK2, R: 22, golgeUzak: 60 }, ciplak: { R: 45 }, dk_sarmasik: { mat: ORTAK2, R: 24, golgeUzak: 40 }, dk_traktor: { mat: ORTAK2, R: 28 } }; for (const ad in E) dizi(grp, ad, E[ad], SEC[ad] || { mat: ORTAK2, R: 26 });
  };
  const once = m.yenile; m.yenile = () => { once(); yenile(); }; yenile(); return { grp, yenile };
}

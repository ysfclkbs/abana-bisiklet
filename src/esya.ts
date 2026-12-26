// Sokak donanımı, araçlar, tekneler, insanlar, martılar
import type { Dunya } from './tipler';
import * as T from 'three';
import { kavsakta } from './kavsak-yer';
import { oturaklar } from './oturma'; import { girisParklari } from './giris-yer'; import { benzinde, benzinParklari } from './benzin-yer'; import { agzinda, camParklari } from './cam-yer'; import { aptParklari } from './apt-yer';
import { Geo } from './dunya';
import { rng, lerp, clamp, smooth } from './geo';
import { canvas, tex, woodTexture } from './tex';
import { dukkanlari } from './tabela';
import { vitrin, onunde, dolas, type Bolge } from './ozel';
import { parkYeri, torosKur } from './toros'; import { dortZemin, type DortTeker } from './zemin';
import { Arac } from './arac'; import { Garaj } from './garaj';
import { Trafik } from './trafik'; import { Filo, type Oto } from './filo'; import { OTO } from './oto-tur';
import { dizi, diziYerleri, orgu, parcaBak, ORTAK, ORTAK2 } from './parca';
import type { Isik } from './gece';
import { Kalabalik, yayaTuru, type YayaKare } from './kalabalik';
const V = (x, y, z) => new T.Vector3(x, y, z);
// köşe renkli basit örgüleri birleştir
export type Parca = [T.BufferGeometry, T.ColorRepresentation, T.Matrix4?];
export function merge(list: any[]) {
  const P = [], N = [], C = [], I = []; for (const [g0, col, m] of list) { let g = g0.clone(); if (m) g.applyMatrix4(m); const p = g.attributes.position, n = g.attributes.normal, k = P.length / 3, c = new T.Color(col); for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(c.r, c.g, c.b); } if (g.index) for (const i of g.index.array) I.push(i + k); else for (let i = 0; i < p.count; i++) I.push(i + k); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
export const at = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s: number | number[] = 1) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), typeof s === 'number' ? V(s, s, s) : V(s[0], s[1], s[2]));
export const B = (w, h, d) => new T.BoxGeometry(w, h, d), Cy = (a, b, h, n = 10) => new T.CylinderGeometry(a, b, h, n), Sp = (r, a = 14, b = 10) => new T.SphereGeometry(r, a, b);
// kesit listesinden gövde: [{z,y,w,h,(up)}]
export function loft(secs, n = 14, pow = 1, cap = true) {
  const P = [], I = []; secs.forEach(s => { for (let i = 0; i < n; i++) { const a = i / n * 6.28319, c = Math.cos(a), q = Math.sin(a), f = v => Math.sign(v) * Math.pow(Math.abs(v), pow); P.push((s.x || 0) + f(c) * s.w, s.y + f(q) * s.h * (s.c ?? 1), s.z + f(q) * s.h * (s.t ?? 0)); } });
  for (let j = 0; j < secs.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, b, a + n, b, b + n, a + n); }
  if (cap) for (const [j, f] of [[0, 1], [secs.length - 1, 0]]) { const k = P.length / 3, s = secs[j]; P.push(s.x || 0, s.y, s.z); for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; f ? I.push(k, b, a) : I.push(k, a, b); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export function flagTexture() { return tex(canvas(768, 512, c => { const G = 512, X = 40; c.fillStyle = '#e30a17'; c.fillRect(0, 0, 768, 512); c.fillStyle = '#fff'; c.beginPath(); c.arc(.5 * G + X - 40 + 0, 256, .25 * G, 0, 7); c.fill(); c.fillStyle = '#e30a17'; c.beginPath(); c.arc(.5625 * G, 256, .2 * G, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, q = (i % 2 ? .125 * .382 : .125) * G; c.lineTo(.8208 * G + Math.cos(a) * q, 256 + Math.sin(a) * q); } c.fill(); }), { rep: false }); }
export function flag(U, ft, h = 9) {
  const g = new T.Group(); const p = new T.Mesh(orgu('direk'), ORTAK); p.scale.y = h / 9; p.castShadow = true; g.add(p); const m = new T.MeshStandardMaterial({ map: ft, side: T.DoubleSide, roughness: .8 });
  m.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat fx=uv.x;transformed.z+=sin(fx*7.-uT*5.)*.17*fx;transformed.y-=fx*fx*.18+sin(fx*5.-uT*4.)*.04*fx;'); }; const f = new T.Mesh(new T.PlaneGeometry(2.1, 1.4, 20, 6).translate(1.1, h - .8, 0), m); f.castShadow = true; g.add(f); return g;
}

export function buildProps(scene, D: Dunya, U, bld) {
  const G = D.G, r = rng(77), grp = new T.Group(), deg = new T.Group(); let hedef = grp; scene.add(grp); grp.add(deg); const std = (o?: any) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, ...o }), M = new T.Matrix4;
  const inst = (g, mat, arr, col?: any, sh = true, hd = hedef) => { const m = new T.InstancedMesh(g, mat, arr.length); arr.forEach((a, i) => { m.setMatrixAt(i, a); if (col) m.setColorAt(i, col[i]); }); m.castShadow = sh; m.receiveShadow = true; m.computeBoundingSphere(); hd.add(m); return m; };
  const split = (g, mat, arr, col?: any, sh?: boolean) => { const c: Record<string, number[]> = {}; arr.forEach((a, i) => { const k = Math.floor(a.elements[12] / 400) + ',' + Math.floor(a.elements[14] / 400); (c[k] ||= []).push(i); }); for (const l of Object.values(c)) inst(g, mat, l.map(i => arr[i]), col && l.map(i => col[i]), sh); };
  // her karede yer değiştirenler: yakındakiler ayrıntılı, uzaktakiler sade eşle
  const hareketli = (ad: string, renk: T.Color[], R: number, mat: T.Material = ORTAK) => {
    const [y, u] = [ad, ad + '_u'].map(a => { const m = new T.InstancedMesh(orgu(a), mat, renk.length); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(renk.length * 3), 3); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.dizi = 1; grp.add(m); return m; }); let ny = 0, nu = 0;
    return { bas() { ny = nu = 0; }, koy(i: number, M: T.Matrix4, px: number, pz: number) { const e = M.elements, k = Math.hypot(e[12] - px, e[14] - pz) < R, m = k ? y : u, j = k ? ny++ : nu++; m.setMatrixAt(j, M); m.setColorAt(j, renk[i]); return k; }, son() { y.count = ny; u.count = nu; for (const m of [y, u]) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = m.instanceColor!.needsUpdate = true; } } };
  };
  // lambalar
  const lambalar = () => dizi(hedef, 'lamba', D.lamps.filter(l => !onunde(bolge, l[0], l[1], .5) && !benzinde(D, l[0], l[1]) && !kavsakta(D, l[0], l[1])).map(l => at(l[0], G.at(l[0], l[1]), l[1], 0, l[2], 0)), { R: 40, golgeUzak: 200 });
  // park etmiş araçlar
  // park arabasının tekerleri gövdeye bağlıdır: biri basamağın üstünde kalıyorsa araba yana kaydırılıp düz bastığı yere alınır
  const parkZemin = (c: number[], tur: number) => { const o = OTO[tur]; return dortZemin(D, c[0], c[1], c[2], o.iz, o.aks, -o.aks, o.R); }, burul = (g: DortTeker) => Math.abs(g.t[0] - g.t[1] - g.t[2] + g.t[3]) / 4;
  const duzBas = (c: number[], tur: number) => { let en = c, p = 1e9; for (const s of [0, .15, -.15, .3, -.3, .45, -.45, .6, -.6, .8, -.8, 1, -1]) { const q = [c[0] + Math.cos(c[2]) * s, c[1] - Math.sin(c[2]) * s, ...c.slice(2)]; if (s && (D.bIdx.at(q[0], q[1]) || D.bSeg.near(q[0], q[1], 1))) continue; const g = parkZemin(q, tur), u = burul(g) + Math.max(0, g.kenar - .025) + Math.max(0, Math.abs(g.roll) - .06) * .4 + Math.abs(s) * .008; if (u < p) { p = u; en = q; } if (!s && u < .012) break; } return en; };
  const boya = OTO.map(o => o.renk.map(c => new T.Color(c))), renkSec = (tur: number, k: number) => boya[tur][k % boya[tur].length];
  const araclar = () => { const sira = new Map(D.cars.map((c, i) => [c, i + 1])), turu = (c: number[], i: number) => c[4] === 3 ? 4 : c[4] === 2 ? 3 : (c[4] === undefined ? i % 4 === 0 : !!c[4]) ? 2 : c[5] !== undefined ? 0 : (c[3] * 2 + i) % 5 < 2 ? 1 : 0, ham = D.cars.filter(c => !onunde(bolge, c[0], c[1], 2.4) && !agzinda(D, c[0], c[1]) && [arac.yer, arac].every(q => !q || Math.hypot(c[0] - q.x, c[1] - q.z) > 5.5)).concat(bolge.flatMap(b => b.park), girisParklari(D), camParklari(D), benzinParklari(D), aptParklari(D)), cars = ham.map((c, i) => duzBas(c, turu(c, i))); let ek = 600;
  // sürücü kapısı duvara dayanmışsa ve öbür yan açıksa araba ters yöne bakar: hepsine binilebilsin
  const acik = (c: number[], y: number) => [[1.25, .5], [1.6, .2], [1.27, -.4]].every(([a, b]) => { const s = Math.sin(c[2]), k = Math.cos(c[2]), x = c[0] + k * a * y + s * b * y, z = c[1] - s * a * y + k * b * y; return !D.bIdx.at(x, z) && !D.bSeg.near(x, z, .2, (r: any) => (r?.top ?? 99) > D.surface(c[0], c[1]) + .3); }); for (const c of cars) if (!acik(c, 1) && acik(c, -1)) c[2] += Math.PI;
  garaj.kur(cars.map((c, i) => { const tur = turu(ham[i], i); return { no: sira.get(ham[i]) ?? ek++, tur, renk: c[5] !== undefined && tur !== 1 ? new T.Color(c[5]) : renkSec(tur, c[3] + i * 3), x: c[0], z: c[1], h: c[2], tek: i * .7, steer: ((i * 37) % 11 - 5) * .03 }; }).filter(p => !D.bIdx.at(p.x, p.z))); };
  // sokak tabelaları + bina adları (tek atlas)
  const plm = new T.MeshStandardMaterial({ roughness: .45, side: T.DoubleSide }); let atK = null, pos = {};
  const tabelalar = () => {
  const names = [...new Set([...D.signs.map(s => s[3]), ...bld.plates.map(p => p.t)])], RH = 48, rows = Math.ceil(names.length / 2), aw = 1024, ah = Math.max(512, T.MathUtils.ceilPowerOfTwo(rows * RH)), blue = new Set(D.signs.map(s => s[3])), ak = names.map(n => blue.has(n) + n).join('|');
  if (ak !== atK) { atK = ak; pos = {}; plm.map?.dispose(); plm.map = tex(canvas(aw, ah, c => names.forEach((n, i) => { const x = (i % 2) * 512, y = Math.floor(i / 2) * RH; pos[n] = [x / aw, 1 - (y + RH) / ah, .5, RH / ah]; const st = blue.has(n); c.fillStyle = st ? '#1b4fa0' : '#f4f1e9'; c.fillRect(x, y, 512, RH); c.strokeStyle = st ? '#fff' : '#8a1c22'; c.lineWidth = 3; c.strokeRect(x + 4, y + 4, 504, RH - 8); c.fillStyle = st ? '#fff' : '#8a1c22'; c.font = '600 27px "Barlow Condensed","Arial Narrow",Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x + 256, y + RH / 2 + 1, 484); })), { rep: false }); plm.needsUpdate = true; }
  const sg = new Geo, sp = [], board = (g, x, y, z, dx, dz, w, h, uv, nx, nz) => { const v = [g.v(x - dx * w, y - h, z - dz * w, nx, 0, nz, uv[0], uv[1]), g.v(x + dx * w, y - h, z + dz * w, nx, 0, nz, uv[0] + uv[2], uv[1]), g.v(x + dx * w, y + h, z + dz * w, nx, 0, nz, uv[0] + uv[2], uv[1] + uv[3]), g.v(x - dx * w, y + h, z - dz * w, nx, 0, nz, uv[0], uv[1] + uv[3])]; g.q(...v); };
  for (const [x, z, a, n] of D.signs) { const y = G.at(x, z); sp.push(at(x, y, z)); const dx = Math.sin(a), dz = Math.cos(a); for (const s of [1, -1]) board(sg, x + -dz * .04 * s + dx * .0, y + 2.65, z + dx * .04 * s, dx * s, dz * s, 1.0, .1 * 1.0, pos[n], -dz * s, dx * s); }
  for (const p of bld.plates) board(sg, p.mx + p.nx * .09, p.y, p.mz + p.nz * .09, -p.dx, -p.dz, Math.min(p.L * .45, 3.2), Math.min(p.L * .45, 3.2) * .094, pos[p.t], p.nx, p.nz);
  if (sg.i.length) deg.add(new T.Mesh(sg.build(), plm)); dizi(deg, 'tabela', sp, { R: 30, son: 400 }); return board; };
  // dükkân tabelaları ve tenteler: genel tür adları
  const gam = new T.MeshStandardMaterial({ roughness: .5, side: T.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0 }), tem = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: T.DoubleSide }); let gaK = '', tyK = ''; const tym = new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide });
  const dukkanlar = board => {
    const l = bld.shops.flatMap(s => dukkanlari(s).map(d => ({ s, d, k: d.ad + '|' + d.renk }))), ad = [...new Set<string>(l.map(q => q.k))].sort(), SU = 4, sat = T.MathUtils.ceilPowerOfTwo(Math.max(1, Math.ceil(ad.length / SU))), HY = Math.min(128, 4096 / sat), ak = ad.join('\n');
    if (ak !== gaK) { gaK = ak; gam.map?.dispose(); gam.emissiveMap = gam.map = tex(canvas(2048, sat * HY, c => ad.forEach((n, i) => { const x = (i % SU) * 512, y = Math.floor(i / SU) * HY, p = n.lastIndexOf('|'); c.fillStyle = n.slice(p + 1); c.fillRect(x, y, 512, HY); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x, y, 512, HY * .47); const R = new T.Color(n.slice(p + 1)).getHSL({ h: 0, s: 0, l: 0 }, T.SRGBColorSpace); c.fillStyle = R.l > .68 ? '#1c1c1c' : '#fff'; c.font = `700 ${HY * .62}px "Barlow Condensed","Arial Narrow",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n.slice(0, p), x + 256, y + HY * .53, 476); })), { rep: false }); gam.needsUpdate = true; }
    // tente yazıları: tentenin renginde şerit
    const ty = [...new Set<string>(l.filter(q => q.d.tente && q.d.tn).map(q => q.d.tn + '|' + q.d.renk))].sort(), TR = T.MathUtils.ceilPowerOfTwo(Math.max(1, ty.length)), TY = Math.min(96, 4096 / TR), tk = ty.join('\n'), tg = new Geo;
    if (tk !== tyK) { tyK = tk; tym.map?.dispose(); tym.map = ty.length ? tex(canvas(1024, TR * TY, c => ty.forEach((n, i) => { const p = n.lastIndexOf('|'), R = new T.Color(n.slice(p + 1)).getHSL({ h: 0, s: 0, l: 0 }, T.SRGBColorSpace); c.fillStyle = n.slice(p + 1); c.fillRect(0, i * TY, 1024, TY); c.fillStyle = R.l > .68 ? '#1c1c1c' : '#fff'; c.font = `700 ${TY * .7}px "Barlow Condensed","Arial Narrow",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n.slice(0, p), 512, (i + .54) * TY, 990); })), { rep: false }) : null; tym.needsUpdate = true; }
    const gg = new Geo, aw1 = new Geo, no = new Map(ad.map((n, i) => [n, i]));
    for (const { s, d, k } of l) {
      const i = no.get(k)!, { x, z, w } = d; board(gg, x + s.nx * .14, s.y + .2, z + s.nz * .14, -s.dx, -s.dz, w, w * .25, [(i % SU) / SU, 1 - (Math.floor(i / SU) + 1) / sat, 1 / SU, 1 / sat], s.nx, s.nz); if (!d.tente) continue;
      const c = new T.Color(d.renk), e = 1.35, y = s.y - .22, a = [x - s.dx * w, y, z - s.dz * w], b = [x + s.dx * w, y, z + s.dz * w], N = 8; for (let q = 0; q < N; q++) { const t0 = q / N, t1 = (q + 1) / N, cc = q % 2 ? [.9, .88, .82] : [c.r, c.g, c.b], P = (t, d, yy) => [lerp(a[0], b[0], t) + s.nx * d, y + yy, lerp(a[2], b[2], t) + s.nz * d]; const v = [P(t0, .1, 0), P(t1, .1, 0), P(t1, e, -.5), P(t0, e, -.5), P(t1, e, -.72), P(t0, e, -.72)].map(p => aw1.v(p[0], p[1], p[2], s.nx * .4, .9, s.nz * .4, 0, 0, cc[0], cc[1], cc[2])); aw1.q(v[0], v[1], v[2], v[3]); aw1.q(v[3], v[2], v[4], v[5]); }
      if (d.tn) { const j = ty.indexOf(d.tn + '|' + d.renk); board(tg, x + s.nx * (e + .012), y - .65, z + s.nz * (e + .012), -s.dx, -s.dz, w, .16, [0, 1 - (j + 1) / TR, 1, 1 / TR], s.nx, s.nz); }
    }
    if (tg.i.length) deg.add(new T.Mesh(tg.build(), tym)); if (gg.i.length) deg.add(new T.Mesh(gg.build(), gam)); if (aw1.i.length) { const m = new T.Mesh(aw1.build(), tem); m.castShadow = m.receiveShadow = true; deg.add(m); }
  };
  // fotoğrafa göre çizilen vitrinler
  const ozg = new T.Group(); grp.add(ozg); let bolge: Bolge[] = [], ozz: T.Mesh[] = [];
  const ozeller = () => { oturaklar.length = 0; ozg.clear(); for (const m of ozz) m.geometry.dispose(); ozz = []; bolge = []; for (const s of bld.shops) if (s.oz) { const v = vitrin(D, s); ozg.add(v.grp, v.zemin); ozz.push(v.zemin); bolge.push(v.bolge); } };
  const toros = torosKur(scene), arac = new Arac(D, toros);
  let gx = 1e9, gz = 1e9, isikNo = 0;
  // gece yanan durağan ışıklar: sokak lambalarının başları ve dükkân önleri. [yer, güç, erişim, parıltı]
  const LAMBA: Record<string, [number, number, number, number, number, number][]> = { kv_dortlu: [[0, 11, 0, 4.2, 36, 0], ...[1, 3, 5, 7].map(i => [Math.sin(i * Math.PI / 4) * 2.4, 11.4, Math.cos(i * Math.PI / 4) * 2.4, 0, 0, .8] as [number, number, number, number, number, number])], kv_ciftli: [[1.66, 9, 0, 2.2, 25, .85], [-1.66, 9, 0, 2.2, 25, .85]], lamba: [[1.62, 7.02, 0, 2.5, 25, .95]], kurelamba: [[0, 3.62, 0, 1.7, 13, .95]], koylamba: [[0, 4.4, 0, 1.9, 15, .85]], bz_sundurma: [[-3.6, 4.4, 0, 3.2, 15, .5], [3.6, 4.4, 0, 3.2, 15, .5]], bz_market: [[0, 2.6, 1.2, 1.2, 8, 0]], bz_kule: [[0, 4, 1.6, 1.1, 7, 0]], uclamba: [[0, 8.5, 0, 2.8, 30, 0], ...[0, 1, 2].map(i => [Math.sin(i * 2.0944) * 1.45, 8.6, Math.cos(i * 2.0944) * 1.45, 0, 0, .75] as [number, number, number, number, number, number])] };
  const isiklar = (): Isik[] => {
    const l: Isik[] = [], v = new T.Vector3, var_ = new Set<string>(); for (const ad in LAMBA) for (const m of diziYerleri(ad)) for (const [x, y, z, g, R, p] of LAMBA[ad]) { v.set(x, y, z).applyMatrix4(m); l.push({ x: v.x, y: v.y, z: v.z, g, R, p, b: y }); }
    for (const s of bld.shops) { const k = s.x.toFixed(1) + ',' + s.z.toFixed(1); if (!s.genel && !s.oz || var_.has(k)) continue; var_.add(k); const n = Math.max(1, Math.round(s.L / 5)); for (let i = 0; i < n; i++) { const u = ((i + .5) / n - .5) * s.L; l.push({ x: s.x + s.dx * u + s.nx * 1.1, y: s.taban + 2.9, z: s.z + s.dz * u + s.nz * 1.1, g: 1.15, R: 8.5, p: 0, b: 2.9 }); } }
    return l;
  };
  const yenile = () => { isikNo++; gx = 1e9; for (const m of deg.children as any[]) { if (!m.geometry.userData.parca) m.geometry.dispose(); m.dispose?.(); } deg.clear(); hedef = deg; ozeller(); arac.yerles(parkYeri(D, bolge)); lambalar(); araclar(); dukkanlar(tabelalar()); hedef = grp; trafik.kur(arac.yer as { x: number; z: number; h: number } | null); for (const m of ppl) if (!D.roads.includes(m.q)) { const l = walkR.filter(q => D.roads.includes(q)); if (l.length) { m.q = l[ppl.indexOf(m) * 7 % l.length]; m.s = 0; } } };
  // banklar
  dizi(grp, 'bank', D.benches.map(b => at(b[0], G.at(b[0], b[1]) + .02, b[1], 0, b[2], 0)), { R: 26, son: 500 });
  // dalgakıran kayaları
  { const l: T.Matrix4[][] = [[], [], []], c: T.Color[][] = [[], [], []]; D.rocks.forEach((k, i) => { const e = .3 + r() * .24; l[i % 3].push(at(k[0], Math.max(-.5, G.at(k[0], k[1])) + r() * .5, k[1], r() * 3, r() * 6, r() * 3, k[2] * 1.2)); c[i % 3].push(new T.Color(e, e * .97, e * .92)); }); l.forEach((q, i) => dizi(grp, 'kaya' + i, q, { renk: c[i], R: 40, golgeUzak: 120 })); }
  // tekneler: limanda yüzen + sahilde çekili
  const afloat = [], ashore = [], BC = ['#f2f2ee', '#1f5f99', '#c23327', '#2f7f6a', '#e8b23a', '#f2f2ee', '#3b8fbf']; const seaAt = (x, z) => G.at(x, z);
  for (let x = 870; x < 1240; x += 9) for (let z = -330; z < -170; z += 9) { const X = x + r() * 3, Z = z + r() * 3, h = seaAt(X, Z); if (h < -.75 && h > -1.7 && r() < .62) { const e = 6, gx = seaAt(X + e, Z) - seaAt(X - e, Z), gz = seaAt(X, Z + e) - seaAt(X, Z - e); afloat.push([X, Z, Math.atan2(gx, gz) + Math.PI + (r() - .5) * .5]); } }
  const beachZ = (x, h) => { for (let z = 60; z > -420; z -= 1.5) if (G.at(x, z) < h && D.cover[Math.round((z - G.z0) / G.step) * G.nx + Math.round((x - G.x0) / G.step)] === 2) return z; return null; };
  for (const x of [-120, -112, -40, 12, 20, 96, 104, 330, 340, 610, 618, 626]) { const z = beachZ(x, 2.1); if (z != null) ashore.push([x, z, r() * .8 - .4 + Math.PI]); }
  const bc = a => a.map((_, i) => new T.Color(BC[(i * 3 + (i >> 2)) % BC.length]));
  const tekneler = hareketli('tekne', bc(afloat), 60, ORTAK2), as = ashore.map(a => at(a[0], G.at(a[0], a[1]) + .42, a[1], 0, a[2], .1)); if (as.length) { dizi(grp, 'tekne', as, { renk: bc(ashore), R: 45, mat: ORTAK2 }); ashore.forEach(a => D.bSeg.addLine([a[0] - 1.2, a[1] - 3, a[0] + 1.2, a[1] - 3, a[0] + 1.2, a[1] + 3, a[0] - 1.2, a[1] + 3], { solid: 1, top: 9 }, true)); }
  // plaj şemsiyeleri ve şezlonglar
  const um = [], uc = [], lo = []; for (let x = -160; x < 520; x += 6.5) { if (r() < .25) continue; const z = beachZ(x, 1.55); if (z == null) continue; um.push(at(x, G.at(x, z), z, (r() - .5) * .16, r() * 6, 0)); uc.push(new T.Color(['#1f6fa8', '#d8432f', '#f0c53a', '#f2efe6', '#2f8f7a'][Math.floor(x / 60 + 9) % 5])); for (const o of [-1.1, 1.1]) lo.push(at(x + o, G.at(x + o, z) + .02, z, 0, Math.PI + (r() - .5) * .2, 0)); }
  dizi(grp, 'psemsiye', um, { renk: uc, R: 26, son: 600 }); dizi(grp, 'sezlong', lo, { R: 26, son: 450 });
  // mendirek feneri
  { const X = D.fener = [1400, -404]; let best = null; for (let x = 1340; x < 1440; x += 3) for (let z = -430; z < -370; z += 3) if (G.at(x, z) > 1.2 && (!best || x > best[0])) best = [x, z]; if (best) { D.fener = [best[0] - 9, best[1]]; const [a, b] = D.fener, y = G.at(a, b); dizi(grp, 'fener', [at(a, y, b)], { R: 120 }); } }
  // meydan: bayrak ve anıt
  const ft = flagTexture(); const placeFree = (x, z) => { for (let q = 0; q < 26; q += 1.5) for (let a = 0; a < 6.28; a += .5) { const X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q, w = D.roadIdx.near(X, Z, 12); if (!(w && w.d < w.ref.r.w / 2 + 2.6) && !D.bSeg.near(X, Z, 3) && !D.bIdx.at(X, Z)) return [X, Z]; } return [x, z]; };
  for (const n of ['Abana Kaymakamlığı', 'İnönü Anadolu Lisesi', 'Atatürk İlkokulu', 'Abana Limanı']) { const p = D.pois.find(q => q.n === n); if (!p) continue; const [X, Z] = placeFree(p.x + 8, p.z + 8), f = flag(U, ft, 8.5); f.position.set(X, G.at(X, Z), Z); grp.add(f); }

  /* --- hareketli araçlar --- */
  const trafik = new Trafik(D), mv = trafik.l, N = 2 * trafik.adet, otolar: Oto[] = [];
  /* --- insanlar --- */
  const walkR = D.roads.filter(q => /footway|pedestrian|living|residential|tertiary|service/.test(q.c) && q.p.length > 24 && Math.abs(q.p[0]) < 700 && q.p[1] < 200 && G.at(q.p[0], q.p[1]) < 20), NP = 44, ppl = [];
  for (let i = 0; i < NP; i++) { const q = walkR[Math.floor(r() * walkR.length)]; ppl.push({ q, s: r() * q.p.length * 2.4, v: 1 + r() * .5, dir: r() < .5 ? 1 : -1, o: (r() < .5 ? 1 : -1) * (q.w >= 5 ? q.w / 2 + .85 : .5), h: .92 + r() * .16, t: r() * 9, sc: r() < .25, k: [r(), r(), r(), r()] }); }
  // kişi türü ve giysi renkleri: her türün kendi dokusu ya da boyanmış hâli
  const UST = [['#5b6b4a', '#6b4a5c', '#3d4a63', '#8a7a5c', '#4b4b50', null], ['#7a3a3a', '#38506b', '#6f6f74', '#a08a63', null], ['#3a3f4a', '#5a4a3a', '#6b6b66', null], ['#b9c7d6', '#d9d4c6', '#7f9a86', '#a3524a', '#e6e6e2', null], ['#8fa3b8', '#5d7360', '#a98f6a', '#c9c4b6', '#6a3f3f', null], ['#b8322e', '#2d6d4a', '#e0b04a', '#7a7d85', null], ['#e4a13a', '#3f86a8', '#d9d9d6', '#7a5a9a', null]], ALT = [[null], ['#23262b', '#2f3a4a', '#4a4038', null], ['#2a2c30', '#4a4438', '#2f3a4a', null], ['#2a3346', '#54493a', '#6b6b66', null], ['#3a3f4a', '#6b5d45', null], ['#2f4058', '#4d4a42', null], ['#33445e', '#5a5560', null]], sec = (a: (string | null)[], x: number) => { const c = a[Math.floor(x * a.length)]; return c ? new T.Color(c) : null; };
  const kisiler = ppl.map(p => { const [a, b, c] = p.k, t = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6][Math.floor(a * 12)]; if (t > 4) p.v *= .86; p.h = .95 + (p.h - .92) * .7; p.tur = yayaTuru(t) * p.h; return { tip: t, ust: sec(UST[t], b), alt: sec(ALT[t], c) }; }), kalabalik = new Kalabalik(grp, kisiler);
  // sürücüler ve ön yolcular: yayaların yetişkinleri, koltukta
  const filo = (() => { const k = rng(41), biri = () => { const t = Math.floor(k() * 5); return { tip: t, ust: sec(UST[t], k()), alt: sec(ALT[t], k()) }; }, s = Array.from({ length: N }, biri), y = Array.from({ length: N }, () => k() < .4 ? biri() : null); return new Filo(grp, N, [...s, ...y]); })();
  const along = (q, s) => { const p = q.p; let i = 0; for (; i + 3 < p.length; i += 2) { const L = Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]); if (s <= L) return [lerp(p[i], p[i + 2], s / L), lerp(p[i + 1], p[i + 3], s / L), (p[i + 2] - p[i]) / L, (p[i + 3] - p[i + 1]) / L]; s -= L; } return null; }, len = q => q.L ||= (() => { let s = 0; for (let i = 0; i + 3 < q.p.length; i += 2) s += Math.hypot(q.p[i + 2] - q.p[i], q.p[i + 3] - q.p[i + 1]); return s; })();
  // yolun iki ucu arasında gidip gelme: t → [yol üstündeki yer, yön]
  const gidis = (m, t: number, L: number) => { const u = (((m.dir < 0 ? 2 * L - m.s : m.s) + m.v * t) % (2 * L) + 2 * L) % (2 * L); return u < L ? [u, 1] : [2 * L - u, -1]; };
  // insan arabanın yolundan yana çekilir: yalnızca arabanın o anki yerine ve hızına bağlıdır, taraf ilk yaklaşmada seçilir
  const cekil = (p, x: number, z: number): [number, number] => { for (const a of gezen) { const q = cekil1(p, x, z, a); if (q) return q; } p.taraf = 0; return [x, z]; };
  let gezen: Arac[] = []; const cekil1 = (p, x: number, z: number, arac: Arac): [number, number] | null => { const d = arac.toros.durus, dx = x - d.x, dz = z - d.z; if (Math.abs(dx) + Math.abs(dz) > 45) return null; const s = Math.sin(d.h), c = Math.cos(d.h), a = dx * c - dz * s, b = dx * s + dz * c, on = 2.6 + Math.max(0, arac.v) * 1.1, ar = -2.8 + Math.min(0, arac.v) * 1.1, w = smooth(on + 1.5, 2.4, b) * smooth(ar - 1.2, -2.6, b), en = 1.35; if (!w) return null; if (Math.abs(a) > en) return [x, z]; p.taraf ||= a < 0 ? -1 : 1; const e = (p.taraf * en - a) * w; return [x + c * e, z - s * e]; };
  // martılar
  const gl = [], gm = new T.MeshStandardMaterial({ color: 0xf6f6f4, side: T.DoubleSide, roughness: .8 }), wing = new T.BufferGeometry(); wing.setAttribute('position', new T.Float32BufferAttribute([0, 0, .12, 0, 0, -.1, .38, .06, .1, .38, .06, -.08, .8, 0, -.1], 3)); wing.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]); wing.computeVertexNormals(); for (let i = 0; i < 12; i++) { const g = new T.Group(), b = new T.Mesh(Sp(.1, 8, 6).scale(.8, .8, 2.6), gm), a = new T.Mesh(wing, gm), c = new T.Mesh(wing, gm); c.scale.x = -1; g.add(b, a, c); g.scale.setScalar(1.25); grp.add(g); gl.push({ g, a, c, x: -200 + r() * 1300, z: -230 - r() * 160, y: 9 + r() * 16, R: 14 + r() * 30, w: (.18 + r() * .16) * (r() < .5 ? -1 : 1), t: r() * 9 }); }

  const garaj = new Garaj(D, filo, arac, mv, grp); arac.trafik = mv; yenile();
  // uzaktaki araba, lamba ve benzerleri gölge haritasına çizilmez: yakındakiler listenin başına alınır, gölgede yalnızca onlar sayılır
   
  const ayir = (px: number, pz: number) => { gx = px; gz = pz; grp.traverse((m: any) => {
    if (!m.isInstancedMesh || !m.castShadow || m.userData.dizi) return; const a = m.instanceMatrix.array, c = m.instanceColor?.array, n = m.count; let k = 0, d = false;
    for (let i = 0; i < n; i++) { if (Math.abs(a[i * 16 + 12] - px) > 225 || Math.abs(a[i * 16 + 14] - pz) > 225) continue; if (i !== k) { d = true; for (let q = 0; q < 16; q++) { const t = a[k * 16 + q]; a[k * 16 + q] = a[i * 16 + q]; a[i * 16 + q] = t; } if (c) for (let q = 0; q < 3; q++) { const t = c[k * 3 + q]; c[k * 3 + q] = c[i * 3 + q]; c[i * 3 + q] = t; } } k++; }
    if (d) { m.instanceMatrix.needsUpdate = true; if (c) m.instanceColor.needsUpdate = true; } m.onBeforeShadow = () => { m.count = k; }; m.onAfterShadow = () => { m.count = n; };
  }); };
  const Q = new T.Quaternion, E = new T.Euler, S1 = V(1, 1, 1), P0 = V(0, 0, 0), M2 = new T.Matrix4, M3 = new T.Matrix4;
  return {
    grp, trafik, filo, garaj, ppl, toros, arac, yenile, isiklar, get isikNo() { return isikNo; }, gam, gecici: [deg, ozg],
    // bütün konumlar yalnızca t'ye bağlıdır; arabalar oyunda adım adım yürür (a: son iki adımın arasındaki yer), filmde (a: null) onlar da t'den hesaplanır
    update(t: number, px: number, pz: number, a: number | null, kx = px, kz = pz) {
      if (Math.hypot(px - gx, pz - gz) > 25) ayir(px, pz); parcaBak(px, pz); toros.bak(px, pz); garaj.bak(px, pz); gezen = a === null ? [] : garaj.gezen();
      if (a === null) trafik.film(t); else trafik.yerles(a, px, pz);
      mv.forEach((m, i) => { const o = otolar[i] ||= { tur: m.tur, renk: renkSec(m.tur, i * 5 + (i >> 1)), x: 0, y: 0, z: 0, h: 0, pitch: 0, roll: 0, tk: m.tk, tek: 0, steer: 0, fren: 0, no: i }; o.x = m.x; o.y = m.y; o.z = m.z; o.h = m.h; o.pitch = m.pitch; o.roll = m.roll; o.tk = m.tk; o.tek = a === null ? m.s : m.tek; o.steer = m.steer; o.fren = a === null ? 0 : m.fren; }); otolar.length = mv.length; filo.ciz(otolar, t, px, pz, kx, kz);
      // yalnızca yakındaki insanlar çizilir
      const gor: YayaKare[] = []; ppl.forEach((p, no) => { const L = len(p.q), [s0, dir] = gidis(p, t, L), a = along(p.q, s0); if (!a) return; const fx = a[2] * dir, fz = a[3] * dir, x0 = a[0] - a[3] * p.o, z0 = a[1] + a[2] * p.o, dl = dolas(bolge, x0, z0), [x, z] = cekil(p, dl ? dl[0] : x0, dl ? dl[1] : z0), y = dl ? D.surface(x, z) : D.G.at(x, z) + (p.q.w >= 5 ? .16 : .07), far = Math.abs(x - px) + Math.abs(z - pz) > 260; p.x = x; p.z = z; if (far) return; gor.push({ no, x, y, z, h: Math.atan2(fx, fz), boy: p.h, faz: p.v * t / p.tur + p.t }); }); kalabalik.ciz(gor, px, pz, 24);
      for (const g of gl) { const a = t * g.w + g.t; g.g.position.set(g.x + Math.cos(a) * g.R, g.y + Math.sin(a * 2.3) * 1.5, g.z + Math.sin(a) * g.R); g.g.rotation.set(0, -a + (g.w > 0 ? 0 : Math.PI), g.w > 0 ? .35 : -.35); const f = Math.sin(t * 7 + g.t) * .45 * (Math.sin(t * .7 + g.t) > -.2 ? 1 : .1) + .12; g.a.rotation.z = f; g.c.rotation.z = -f; }
      tekneler.bas(); afloat.forEach((a, i) => { M.copy(at(a[0], .1 + Math.sin(t * 1.1 + i) * .05, a[1], Math.sin(t * .9 + i * 2) * .025, a[2], Math.sin(t * 1.2 + i) * .04)); tekneler.koy(i, M, px, pz); }); tekneler.son();
    }
  };
}

// Arazi, yollar, köprüler, deniz, çay, gökyüzü
import type { Dunya, Yol } from './tipler';
import * as T from 'three';
import { Geo, Grid, clamp, lerp } from './geo';
import { araziDuzlu } from './arazi';
import { duzenOku, uclariBagla, uygula, indeks, sabitEkle } from './duzen-veri';
import { acikTas, groundTextures } from './tex';
import { Kaldirim, kaldirimY } from './kaldirim';
import { doku, dokuMat } from './cephe';
import { karele } from './gorus'; import { Yuzey } from './zemin';
import { glb } from './yukle';
import { meydancikta } from './meydancik-yer'; import { benzinKot } from './benzin-yer';
import { cepDuz, girisAlan, girisKot, girisYol, YOLKOT, zeminDuzelt } from './giris-yer';
import { kavsakCizgi, kavsakDolgu, kavsakKot, kavsakYol, kavsakZemin } from './kavsak-yer';

export { Geo };
const CARSI: any = { mey: 1, k: 'pave', n: 'Çarşı', w: 0 }; // küçük meydanın döşemesi
// araclar/veri-kodla.mjs ile yazılan sayılar: düşük baytlar, yüksek baytlar; her biri komşusundan farktır. w: ızgaranın satır boyu, 0: ağaç üçlüleri
const bayt = (m: string) => { const s = atob(m.trim()), o = new Uint8Array(s.length); for (let i = 0; i < o.length; i++) o[i] = s.charCodeAt(i); return o; };
const coz = (b: Uint8Array, w: number) => {
  const n = w ? b.length >> 1 : b.length / 5, m = w ? n : 2 * n, al = (i: number) => { const v = b[i] | b[m + i] << 8; return v >> 1 ^ -(v & 1); };
  if (w) { const a = new Int16Array(n); for (let i = 0; i < n; i++) { const x = i % w; a[i] = al(i) + (i < w ? x ? a[i - 1] : 0 : x ? a[i - 1] + a[i - w] - a[i - w - 1] : a[i - w]); } return a; }
  const a = new Int16Array(3 * n); for (let i = 0; i < n; i++) { a[i * 3] = al(i); a[i * 3 + 1] = al(n + i) + (i ? a[i * 3 - 2] : 0); a[i * 3 + 2] = b[4 * n + i]; } return a;
};
export async function loadData(onp) {
  const files = [['abana.json', 'json'], ['arazi.txt'], ['ortu.txt'], ['uzak.txt'], ['agac.txt']], out: any = {}; let done = 0;
  await Promise.all(files.map(async ([f, j]) => { const r = await fetch('veri/' + f); if (!r.ok) throw new Error(f + ' okunamadı'); out[f] = j ? await r.json() : bayt(await r.text()); onp(++done / files.length); }));
  const D: Dunya = out['abana.json'], fl = (b, s, w) => { const a = coz(b, w), o = new Float32Array(a.length); for (let i = 0; i < a.length; i++) o[i] = a[i] / s; return o; }, g = D.grid, f = D.far;
  D.G = new Grid(g.x0, g.z0, g.step, g.nx, g.nz, fl(out['arazi.txt'], g.scale, g.nx)); D.F = new Grid(f.x0, f.z0, f.step, f.nx, f.nz, fl(out['uzak.txt'], f.scale, f.nx));
  D.cover = out['ortu.txt']; D.trees = coz(out['agac.txt'], 0);
  D.x1 = g.x0 + (g.nx - 1) * g.step; D.z1 = g.z0 + (g.nz - 1) * g.step;
  D.duzen = await duzenOku(); uclariBagla(D, D.duzen); uygula(D, D.duzen); indeks(D); zeminDuzelt(D); kavsakZemin(D); sabitEkle(D);
  // Sürüş yüzeyi (köprü tabliyeleri dahil)
  D.surface = (x, z) => {
    let y = D.G.at(x, z), road = null; const q = D.roadIdx.near(x, z, 9);
    if (q) { const { r, i } = q.ref; if (q.d < r.w / 2 + .2) { road = r; y += .06; if (r.y) { const a = r.y[i / 2], b = r.y[i / 2 + 1]; if (a != null || b != null) { const L = Math.hypot(q.dx, q.dz) || 1, t = Math.hypot(q.x - r.p[i], q.z - r.p[i + 1]) / L, A = a ?? D.G.at(r.p[i], r.p[i + 1]) + .06, B = b ?? D.G.at(r.p[i + 2], r.p[i + 3]) + .06; y = Math.max(y, lerp(A, B, t)); } } } else if (q.d < r.w / 2 + 4) { const k = kaldirimY(D, x, z); if (k != null) y = Math.max(y, k); else { const c = D.kose?.at(x, z); if (c) { road = c; y += .06; } } }
      // yükseklik çizilen yoldan okunur; yukarıdaki hesap yol kurulana kadar ve köprüyü alttaki yoldan ayırmak için
      if (D.yuzey) { const c = D.yuzey.at(x, z, y); y = q.ref.r.y ? c ?? y : Math.max(D.G.at(x, z), c ?? -1e9); } }
    D.lastRoad = q; const m = D.meydan?.(x, z); if (m) { road = D.meydanYol; y = Math.max(y, D.G.at(x, z) + m); } else { const c = D.meydancik?.(x, z) || girisKot(D, x, z) || benzinKot(D, x, z) || kavsakKot(D, x, z); if (c) { road = CARSI; y = Math.max(y, D.G.at(x, z) + c); } } return D.onRoad = road, y;
  };
  return D;
}

/* ---------- Arazi ---------- */
export function buildTerrain(scene, D: Dunya) {
  const { G } = D, { nx, nz, step, x0, z0 } = G, W = new Uint8Array(nx * nz * 4), tx = groundTextures();
  // ağırlıklar: R çimen, G çakıl, B toprak/yerleşim, A kaya (kalan: orman tabanı)
  const M = [[255, 0, 0, 0], [40, 0, 0, 0], [0, 255, 0, 0], [130, 0, 125, 0], [255, 0, 0, 0], [0, 0, 0, 255], [30, 170, 55, 0], [200, 0, 55, 0], [255, 0, 0, 0], [12, 0, 243, 0]];
  const kaya = k => { const i = k % nx, j = Math.floor(k / nx); if (i < 1 || j < 1 || i > nx - 2 || j > nz - 2) return; const s = Math.hypot(G.data[k + 1] - G.data[k - 1], G.data[k + nx] - G.data[k - nx]) / (2 * step); if (s > .75 && D.cover[k] !== 5) W[k * 4 + 3] = Math.max(W[k * 4 + 3], Math.min(230, (s - .75) * 420)); };
  for (let k = 0; k < nx * nz; k++) { const m = M[D.cover[k]]; W.set(m, k * 4); }
  for (let k = 0; k < nx * nz; k++) kaya(k);
  const splat = new T.DataTexture(W, nx, nz, T.RGBAFormat); splat.magFilter = splat.minFilter = T.LinearFilter; splat.needsUpdate = true;
  const mat = new T.MeshStandardMaterial({ roughness: .97, metalness: 0 });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { tS: { value: splat }, t0: { value: tx.forest }, t1: { value: tx.grass }, t2: { value: tx.pebble }, t3: { value: tx.soil }, t4: { value: tx.rock }, uB: { value: new T.Vector4(x0, z0, 1 / (nx * step), 1 / (nz * step)) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; uniform sampler2D tS,t0,t1,t2,t3,t4; uniform vec4 uB;
      vec3 dt(sampler2D t,vec2 p,float s){return mix(texture2D(t,p*s).rgb,texture2D(t,p*s*.173+.37).rgb,.45);}`)
      .replace('#include <map_fragment>', `vec2 p=vW.xz; vec4 w=texture2D(tS,(p-uB.xy+3.)*uB.zw); float r=max(0.,1.-w.r-w.g-w.b-w.a);
      float h=texture2D(t3,p*.031).r-.5; w=clamp(w+vec4(h*.35)*step(.02,w)*step(w,vec4(.98)),0.,1.); float S=w.r+w.g+w.b+w.a+r+.0001;
      vec3 c=(dt(t0,p,.16)*r+dt(t1,p,.21)*w.r+dt(t2,p,.3)*w.g+dt(t3,p,.17)*w.b+dt(t4,p+vW.y,.12)*w.a)/S;
      c*=.82+.36*texture2D(t0,p*.0061).g/.35*.5; float wet=1.-smoothstep(.12,.75,vW.y); c*=mix(1.,.5,wet); diffuseColor.rgb*=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.35,(1.-smoothstep(.12,.55,vW.y)));');
  };
  // parçalara böl, iki ayrıntı düzeyi
  const CS = 60, chunks = [], norm = (i, j) => { const l = G.data[j * nx + Math.max(0, i - 1)], r = G.data[j * nx + Math.min(nx - 1, i + 1)], u = G.data[Math.max(0, j - 1) * nx + i], d = G.data[Math.min(nz - 1, j + 1) * nx + i], X = l - r, Z = u - d, Y = 2 * step, L = Math.hypot(X, Y, Z); return [X / L, Y / L, Z / L]; };
  const doldur = (ci, cj, st) => { const w = CS / st + 1, P = [], N = []; for (let b = -1; b <= w; b++) for (let a = -1; a <= w; a++) { const i = ci * CS + clamp(a, 0, w - 1) * st, j = cj * CS + clamp(b, 0, w - 1) * st, sk = a < 0 || b < 0 || a === w || b === w; P.push(x0 + i * step, G.data[j * nx + i] - (sk ? 5 : 0), z0 + j * step); N.push(...norm(i, j)); } return [P, N]; };
  const make = (ci, cj, st) => {
    const w = CS / st + 1, [P, N] = doldur(ci, cj, st), I = [];
    const W2 = w + 2; for (let b = 0; b < W2 - 1; b++) for (let a = 0; a < W2 - 1; a++) { const k = b * W2 + a; I.push(k, k + W2, k + 1, k + 1, k + W2, k + W2 + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); g.computeBoundingSphere();
    const m = new T.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; return m;
  };
  const grp = new T.Group(); scene.add(grp);
  for (let cj = 0; cj < (nz - 1) / CS; cj++) for (let ci = 0; ci < (nx - 1) / CS; ci++) { const a = make(ci, cj, 1), b = make(ci, cj, 3); grp.add(a, b); chunks.push({ a, b, ci, cj, x: x0 + (ci + .5) * CS * step, z: z0 + (cj + .5) * CS * step }); }
  // uzak dağlar
  const F = D.F, P = [], C = [], I = [];
  for (let j = 0; j < F.nz; j++) for (let i = 0; i < F.nx; i++) { const x = F.x0 + i * F.step, z = F.z0 + j * F.step, h = F.data[j * F.nx + i], inn = x > x0 + 90 && x < D.x1 - 90 && z > z0 + 90 && z < D.z1 - 90, q = .8 + .2 * Math.sin(x * .004 + z * .007) * Math.cos(z * .005); P.push(x, inn ? h - 60 : h - 1.5, z); C.push(.085 * q, .135 * q, .06 * q); }
  for (let j = 0; j < F.nz - 1; j++) for (let i = 0; i < F.nx - 1; i++) { const k = j * F.nx + i; I.push(k, k + F.nx, k + 1, k + 1, k + F.nx, k + F.nx + 1); }
  const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); fg.setAttribute('color', new T.Float32BufferAttribute(C, 3)); fg.setIndex(I); fg.computeVertexNormals();
  const far = new T.Mesh(fg, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 })); grp.add(far);
  // zemin ve gökyüzü en son çizilir: binaların ve yolların örttüğü noktalar boşuna boyanmaz
  grp.traverse(m => { m.renderOrder = 5; });
  // düzenlemede: ks köşelerinin değdiği parçaları yeni yüksekliklerle doldurur
  const yenile = (ks: Iterable<number>, doku = true) => {
    const s = new Set<string>(); for (const k of ks) { const i = k % nx, j = Math.floor(k / nx); for (const a of [i - 1, i + 1]) for (const b of [j - 1, j + 1]) for (const e of [Math.floor(a / CS), Math.ceil(a / CS) - 1]) for (const f of [Math.floor(b / CS), Math.ceil(b / CS) - 1]) s.add(e + '_' + f); if (doku) for (const q of [k, k - 1, k + 1, k - nx, k + nx]) if (D.cover[q] != null) { W.set(M[D.cover[q]], q * 4); kaya(q); } }
    for (const c of chunks) if (s.has(c.ci + '_' + c.cj)) for (const [m, st] of [[c.a, 1], [c.b, 3]] as [T.Mesh, number][]) { const [P, N] = doldur(c.ci, c.cj, st), g = m.geometry; (g.attributes.position.array as Float32Array).set(P); (g.attributes.normal.array as Float32Array).set(N); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; g.computeBoundingSphere(); }
    if (doku) splat.needsUpdate = true;
  };
  return { grp, yenile, update(x, z, R) { for (const c of chunks) { const d = Math.hypot(c.x - x, c.z - z); c.a.visible = d < R; c.b.visible = !c.a.visible; } } };
}

/* ---------- Yollar ---------- */
const PRI = { primary: 9, secondary: 8, tertiary: 7, primary_link: 6, secondary_link: 6, tertiary_link: 6, unclassified: 5, residential: 5, living_street: 4, service: 3, services: 3, pedestrian: 4, track: 2, cycleway: 2, footway: 1, path: 0, steps: 1 };
let YD: Record<string, { map: T.Texture; nr: T.Texture }>, YP: Record<string, T.Mesh>;
/** Yol dokuları ile rögar ve ızgara parçaları */
export async function yolYukle() { const ad = ['asfalt', 'parke', 'beton', 'toprak', 'kaldirim', 'bordur'], [g, ...d] = await Promise.all([glb('yol'), ...ad.map(a => doku(a, 12))]); YD = Object.fromEntries(ad.map((a, i) => [a, d[i]])); YP = Object.fromEntries((g.scene.children as T.Mesh[]).map(m => [m.name, m])); }
/** Fotoğraf dokulu yol malzemesi; geniş lekeler dokunun yinelendiğini gizler */
// Yol, araziye çok yakındır; uzakta titremesin diye derinlikte kameraya doğru biraz öne alınır (kat: üst üste gelenlerin sırası). Pay yakında sıfırdır,
// uzaklığın karesiyle büyür: polygonOffset her uzaklıkta birkaç piksel öne aldığı için tekerlerin ve ayakların altını örtüyordu
// Pay küçük kalmalı: 4,8e-5 iken 60 m ötede 5 metreyi buluyor, tepeden bakınca arabalar yolun altında kayboluyordu. 3e-6 ile titreme artmadı (ölçüldü)
function oneAl<M extends T.Material>(m: M, kat: number, ad: string): M { const e = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { e.call(m, s, r); s.uniforms.uKat = { value: kat * 3e-6 }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uKat;').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z-=uKat*(gl_Position.w-8.);'); }; m.customProgramCacheKey = () => 'one' + ad; return m; }
function yolMat(ad: string, kat: number, leke = .3, o: any = {}) { const m = dokuMat(YD[ad], { vertexColors: true, onBeforeCompile: (s: any) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vYz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYz=position.xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vYz;').replace('#include <map_fragment>', `#include <map_fragment>\n{ float a=texture2D(map,vYz*.011).g, b=texture2D(map,vYz*.047+.4).g, o=max(textureLod(map,vec2(.5),20.).g,.02); diffuseColor.rgb*=clamp(1.+((a+b)*.5/o-1.)*${leke.toFixed(2)},.7,1.3); }`); }, ...o } as any); return oneAl(m, kat, 'yol' + leke); }
/** 1,4 m'de bir değişen sarı-beyaz boyalı bordür: doku, yol boyunca metrenin yarısını izler */
function sariBordur() { const m = yolMat('bordur', 5, .1), e = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { e.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{ float q=fract(vMapUv.x/1.4), w=fwidth(vMapUv.x/1.4)+.004, b=smoothstep(0.,w,q)-smoothstep(.5,.5+w,q); diffuseColor.rgb=mix(vec3(.80,.79,.75),vec3(.78,.42,.03),b)*clamp(diffuseColor.g*2.2,.45,1.15); }'); }; m.customProgramCacheKey = () => 'sariBordur'; return m; }
const SC: Record<string, number> = { asphalt: .3, parke: .42, pave: .4, dirt: .33 };
export function buildRoads(scene, D: Dunya) {
  const M: any = {}, kok = new T.Group(); scene.add(kok);
  const yenile = () => { for (const m of kok.children as T.Mesh[]) { if (m.userData.ortak) (m as T.InstancedMesh).dispose(); else m.geometry.dispose(); } kok.clear(); yolKur(kok, D, M); }; yenile();
  // rögar kapakları ve ızgaralar yalnızca yakında çizilir
  let gx = 1e9, gz = 1e9, kim: any = null; const guncelle = (x: number, z: number) => { const l = kok.children.filter(m => m.userData.yer) as T.InstancedMesh[]; if (kim === l[0] && Math.hypot(x - gx, z - gz) < 8) return; gx = x; gz = z; kim = l[0]; for (const o of l) { let n = 0; for (const m of o.userData.yer as T.Matrix4[]) if (Math.hypot(m.elements[12] - x, m.elements[14] - z) < 75) o.setMatrixAt(n++, m); o.count = n; o.instanceMatrix.needsUpdate = true; } };
  return { grp: kok, yenile, guncelle };
}
function yolKur(grp, D: Dunya, M) {
  const G = D.G, B = { asphalt: new Geo, parke: new Geo, pave: new Geo, dirt: new Geo }, kal = new Kaldirim(D), OFF = new Map<any, number>(), mark = new Geo, conc = new Geo, rail = new Geo;
  const miter = (p, i) => { const n = p.length; let ax = p[i] - p[Math.max(0, i - 2)], az = p[i + 1] - p[Math.max(1, i - 1)], bx = p[Math.min(n - 2, i + 2)] - p[i], bz = p[Math.min(n - 1, i + 3)] - p[i + 1]; let L = Math.hypot(ax, az), M = Math.hypot(bx, bz); if (L < 1e-6) { ax = bx; az = bz; L = M; } if (M < 1e-6) { bx = ax; bz = az; M = L; } ax /= L; az /= L; bx /= M; bz /= M; let tx = ax + bx, tz = az + bz; const Q = Math.hypot(tx, tz) || 1; tx /= Q; tz /= Q; const k = Math.min(1.6, 1 / Math.max(.5, tx * bx + tz * bz)); return [-tz * k, tx * k]; };
  // uç uca gelen iki yol tek yol gibi örülür: ekte ikisi de aynı gönye çizgisini ve ortak genişliği kullanır
  const ekler = new Map<string, { r: Yol; son: number }[]>(), ara = new Set<string>(), ek = (x, z) => x.toFixed(1) + ',' + z.toFixed(1), es = new Map<Yol, ({ r: Yol; son: number } | undefined)[]>();
  for (const r of D.roads) for (let i = 0, n = r.p.length; i < n; i += 2) { const k = ek(r.p[i], r.p[i + 1]); if (i && i < n - 2) ara.add(k); else { const l = ekler.get(k); l ? l.push({ r, son: i ? 1 : 0 }) : ekler.set(k, [{ r, son: i ? 1 : 0 }]); } }
  for (const [k, l] of ekler) { if (l.length !== 2 || ara.has(k) || l[0].r === l[1].r) { if (l.length === 1 || ara.has(k)) ekler.delete(k); continue; } const u = l.map(({ r: { p }, son }) => { const n = p.length, a = son ? n - 2 : 0, b = son ? n - 4 : 2, L = Math.hypot(p[b] - p[a], p[b + 1] - p[a + 1]) || 1; return [(p[b] - p[a]) / L, (p[b + 1] - p[a + 1]) / L]; }); if (u[0][0] * u[1][0] + u[0][1] * u[1][1] > .3) continue; ekler.delete(k); l.forEach((a, i) => { let q = es.get(a.r); if (!q) es.set(a.r, q = []); q[a.son] = l[1 - i]; }); }
  const uDonus: [Yol, number, number][] = [];
  /** Yolun döşemesi */
  const tur = (r: Yol) => { const p = r.p, pr = PRI[r.c], town = i => D.bSeg.near(p[i], p[i + 1], 32); return r.t || (pr >= 6 || r.c === 'unclassified' ? 'asphalt' : r.c === 'track' || r.c === 'path' ? 'dirt' : r.c === 'footway' || r.c === 'pedestrian' || r.c === 'cycleway' || r.c === 'steps' ? 'pave' : (town(Math.floor(p.length / 4) * 2) || town(0)) && G.at(p[0], p[1]) < 26 ? 'parke' : 'asphalt'); };
  // kesişen yolların yüzleri birbirinin içinden yamalı görünmesin: altta kalan (önce döşemesi, sonra eni küçük olan) üsttekinin içinde biraz alçalır
  const SIRA = ['dirt', 'pave', 'parke', 'asphalt'], onem = new Map<Yol, number>(D.roads.map((r, i) => [r, SIRA.indexOf(r.k = tur(r)) * 1e4 + r.w * 100 - i * 1e-3]));
  const ustte = (x: number, z: number, r: Yol, kom: ({ r: Yol } | undefined)[]) => { const o = onem.get(r)!, gec: Yol[] = []; for (let e = 0; e < 3; e++) { const q = D.roadIdx.near(x, z, 6, a => a.r !== r && a.r.w > 2 && a.r !== kom[0]?.r && a.r !== kom[1]?.r && onem.get(a.r)! > o && !a.r.y?.some(v => v != null) && !gec.includes(a.r)); if (!q) return false; if (q.d < q.ref.r.w / 2 - .12) return true; gec.push(q.ref.r); } return false; };
  for (const r of D.roads) {
    // haritada tek yol olarak yazılmış, aynı noktadan keskin U ile geri çıkan iki kol: köşe iki kez yazılır, kollar ayrı örülür
    const o = r.p, U: number[] = []; if (r.w >= 2 && !r.y?.some(v => v != null)) for (let k = 2; k + 3 < o.length; k += 2) { const a = o[k] - o[k - 2], b = o[k + 1] - o[k - 1], c = o[k + 2] - o[k], d = o[k + 3] - o[k + 1]; if ((a * c + b * d) / (Math.hypot(a, b) * Math.hypot(c, d) || 1) < -.7) U.push(k); }
    const kol = (i: number) => U.reduce((n, u) => n + (i >= u ? 1 : 0), 0), kolu = (i: number) => U.reduce((n, u, q) => n + (i >= u + 2 * q + 2 ? 1 : 0), 0); for (const u of U) uDonus.push([r, o[u], o[u + 1]]);
    const p = U.length ? o.flatMap((v, i) => i % 2 ? [] : U.includes(i) ? [v, o[i + 1], v, o[i + 1]] : [v, o[i + 1]]) : o, kom = es.get(r) || [], komP = (e: number) => { const k = kom[e]; if (!k) return []; const q = k.r.p, i = k.son ? q.length - 4 : 2; return [q[i], q[i + 1]]; }, bp = komP(0), pp = kom.length ? [...bp, ...p, ...komP(1)] : p, hwT = i => { const k = i === 0 ? kom[0] : i === p.length - 2 ? kom[1] : undefined; return k ? (r.w + k.r.w) / 4 : r.w / 2; }, town = i => D.bSeg.near(p[i], p[i + 1], 32), isTown = town(Math.floor(p.length / 4) * 2) || town(0), hw = r.w / 2, pr = PRI[r.c];
    const key = r.k!;
    const g = B[key], yer = key === 'asphalt', izli = yer && r.w >= 7, duzlu = i => araziDuzlu(D, p[i], p[i + 1]), ince = p.some((_, i) => i % 2 === 0 && duzlu(i)), cols = Math.max(2, Math.ceil(r.w / (ince ? .9 : 1.8)) + 1), sc = SC[key], off = .045 + pr * .006; let s = 0, prev = null; r.k = key; OFF.set(r, off);
    const Y = i => r.y?.[i / 2] ?? null; const rows = [];
    for (let i = 0; i < p.length; i += 2) {
      if (i) s += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); const [nx, nz] = miter(pp, i + bp.length), yd = Y(i), hw = hwT(i), ko0 = kolu(i) * .004; if (i && kolu(i) !== kolu(i - 2)) prev = null;
      const sira = (X, Z, nx, nz, s, hw) => { const row = []; for (let c = 0; c < cols; c++) { const o = lerp(-hw, hw, c / (cols - 1)), x = X + nx * o, z = Z + nz * o, alt = yd == null && ustte(x, z, r, kom), iz = izli ? 1 - .1 * Math.max(0, 1 - Math.abs(Math.abs(o) - hw * .5) / .9) : 1, uc = c === 0 || c === cols - 1, e = alt || uc && yer && [-.5, .5].some(d => girisYol(D, x + d, z) || girisYol(D, x, z + d) || kavsakYol(D, x + d, z) || kavsakYol(D, x, z + d)) ? 1 : uc ? .8 : iz; row.push(g.v(x, yd != null ? Math.max(yd, G.at(x, z) + off) : G.at(x, z) + off + ko0 - (alt ? .045 : 0), z, 0, 1, 0, (yer ? x : o) * sc, (yer ? z : s) * sc, e)); }
        if (prev) for (let c = 0; c < cols - 1; c++) { const q = [prev[c], prev[c + 1], row[c + 1], row[c]], al = (a: number, b: number, c: number) => { a *= 3; b *= 3; c *= 3; const P = g.p; return (P[b + 2] - P[a + 2]) * (P[c] - P[a]) - (P[b] - P[a]) * (P[c + 2] - P[a + 2]); }; if (al(q[0], q[1], q[2]) >= -1e-6 && al(q[0], q[2], q[3]) >= -1e-6) g.q(q[0], q[1], q[2], q[3]); else for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) al(q[a], q[b], q[c]) > 0 ? g.i.push(q[a], q[b], q[c]) : g.i.push(q[a], q[c], q[b]); /* keskin dönüşte ters dönen üçgen yukarı baksın */ } prev = row; };
      // zemini düzeltilmiş yerde sırt ve çukurlar yolu delmesin diye araya sıra eklenir
      if (i && yd == null && Y(i - 2) == null && (duzlu(i) || duzlu(i - 2))) { const [a, b, s0] = rows[rows.length - 1], n = Math.max(1, Math.ceil((s - s0) / .8)); for (let q = 1; q < n; q++) { const t = q / n; sira(lerp(p[i - 2], p[i], t), lerp(p[i - 1], p[i + 1], t), lerp(a, nx, t), lerp(b, nz, t), lerp(s0, s, t), lerp(rows[rows.length - 1][4], hw, t)); } }
      sira(p[i], p[i + 1], nx, nz, s, hw); rows.push([nx, nz, s, yd, hw]);
    }
    // çizgiler
    const giris = r.c === 'unclassified' && r.w >= 7; /* geniş giriş yolu: orta kesik çizgi ve kenar çizgileri */ if (pr >= 8 || giris || (pr === 7 && !isTown)) {
      const free = []; for (let i = 0; i < p.length; i += 2) { const q = D.roadIdx.near(p[i], p[i + 1], 12, a => a.r !== r && a.r.w >= 4.5 && (a.r.n !== r.n || !r.n || Math.abs(a.r.w - r.w) > .1)); const u = U.length ? D.roadIdx.near(p[i], p[i + 1], 12, a => a.r === r && kol(a.i) !== kolu(i)) : null; free.push((!q || q.d > q.ref.r.w / 2 + hw * .75) && (!u || u.d > hw * 1.75) && !kavsakCizgi(D, p[i], p[i + 1])); } const strip = (o, w, a, b) => { for (let i = 0; i + 3 < p.length; i += 2) { if (!free[i / 2] || !free[i / 2 + 1]) continue; const R = rows[i / 2], Q = rows[i / 2 + 1]; if (Q[2] < a || R[2] > b) continue; const pt = (S, k, oo) => { const x = p[k] + S[0] * oo, z = p[k + 1] + S[1] * oo; return [x, (S[3] ?? G.at(x, z) + off) + .012, z]; }; const L = Q[2] - R[2] || 1, t0 = clamp((a - R[2]) / L, 0, 1), t1 = clamp((b - R[2]) / L, 0, 1), A = pt(R, i, o - w), Bb = pt(R, i, o + w), C = pt(Q, i + 2, o + w), E = pt(Q, i + 2, o - w), mix = (m, n, t) => m.map((v, k) => lerp(v, n[k], t)); const v = [mix(A, E, t0), mix(Bb, C, t0), mix(Bb, C, t1), mix(A, E, t1)].map(q => mark.v(q[0], q[1], q[2], 0, 1, 0, 0, 0)); mark.q(v[0], v[1], v[2], v[3]); } };
      for (let a = 4; a < s - 4; a += 9) strip(0, .07, a, a + 4); if (pr >= 8 || giris) { strip(hw - .35, .06, 0, s); strip(-hw + .35, .06, 0, s); }
    }
    if (pr >= 4 && r.w >= 5) {
      const ko = kom.map(k => k?.r); kal.yol(r, rows, off, town, ko, p, U.length ? (x, z, i) => D.roadIdx.near(x, z, 9, a => a.r === r && kol(a.i) !== kolu(i * 2)) : undefined); let on: number[] | null = null;
      if (!U.length) kal.acik(r, rows, k => { if (!k) { on = null; return; } const [x, z, nx, nz, en] = k, d = [0, 1, 2, 3, 4].map(c => lerp(-.08, en + .08, c / 4)).map(o => { const X = x + nx * o, Z = z + nz * o; return g.v(X, G.at(X, Z) + off - .006, Z, 0, 1, 0, X * sc, Z * sc, 1); }); if (on) { const a = on[1] * 3, b = d[1] * 3, duz = (g.p[b] - g.p[a]) * nz - (g.p[b + 2] - g.p[a + 2]) * nx > 0; for (let c = 0; c < 4; c++) duz ? g.q(on[c], on[c + 1], d[c + 1], d[c]) : g.q(on[c], d[c], d[c + 1], on[c + 1]); } on = d; });
    }
    // köprü gövdesi ve korkuluk
    if (r.y) for (let i = 0; i + 3 < p.length; i += 2) { const y0 = Y(i), y1 = Y(i + 2); if (y0 == null || y1 == null) continue; for (const sd of [-1, 1]) {
      const A = rows[i / 2], C = rows[i / 2 + 1], o = hw + .35, x0 = p[i] + A[0] * sd * o, z0 = p[i + 1] + A[1] * sd * o, x1 = p[i + 2] + C[0] * sd * o, z1 = p[i + 3] + C[1] * sd * o, xi = p[i] + A[0] * sd * (hw - .1), zi = p[i + 1] + A[1] * sd * (hw - .1), xj = p[i + 2] + C[0] * sd * (hw - .1), zj = p[i + 3] + C[1] * sd * (hw - .1), nx = A[0] * sd, nz = A[1] * sd;
      const Q = (g, v, n, c) => { const k = v.map(q => g.v(q[0], q[1], q[2], n[0], n[1], n[2], 0, 0, c)); g.q(...k); g.i.push(k[0], k[2], k[1], k[0], k[3], k[2]); };
      Q(conc, [[x0, y0 - 1, z0], [x1, y1 - 1, z1], [x1, y1 + .25, z1], [x0, y0 + .25, z0]], [nx, 0, nz], .8); Q(conc, [[x0, y0 + .25, z0], [x1, y1 + .25, z1], [xj, y1 + .25, zj], [xi, y0 + .25, zi]], [0, 1, 0], .95); Q(conc, [[xi, y0 - .1, zi], [xj, y1 - .1, zj], [xj, y1 + .25, zj], [xi, y0 + .25, zi]], [-nx, 0, -nz], .8);
      for (const h of [.62, 1.0]) Q(rail, [[x0, y0 + h, z0], [x1, y1 + h, z1], [x1, y1 + h + .06, z1], [x0, y0 + h + .06, z0]], [nx, 0, nz], 1); Q(rail, [[x0 - A[1] * .04, y0 + .2, z0 + A[0] * .04], [x0 + A[1] * .04, y0 + .2, z0 - A[0] * .04], [x0 + A[1] * .04, y0 + 1.06, z0 - A[0] * .04], [x0 - A[1] * .04, y0 + 1.06, z0 + A[0] * .04]], [nx, 0, nz], 1);
      if (sd > 0) { const X = p[i] - A[0] * o, Z = p[i + 1] - A[1] * o, X2 = p[i + 2] - C[0] * o, Z2 = p[i + 3] - C[1] * o; Q(conc, [[x0, y0 - 1, z0], [x1, y1 - 1, z1], [X2, y1 - 1, Z2], [X, y0 - 1, Z]], [0, -1, 0], .4); if (i % 6 === 0) for (const k of [-.3, .3]) for (const w of [-1, 1]) Q(conc, [[p[i] + A[0] * hw * k * 2.4 - A[1] * .5 * w, y0 - 6, p[i + 1] + A[1] * hw * k * 2.4 + A[0] * .5 * w], [p[i] + A[0] * hw * k * 2.4 + A[1] * .5 * w, y0 - 6, p[i + 1] + A[1] * hw * k * 2.4 - A[0] * .5 * w], [p[i] + A[0] * hw * k * 2.4 + A[1] * .5 * w, y0 - .9, p[i + 1] + A[1] * hw * k * 2.4 - A[0] * .5 * w], [p[i] + A[0] * hw * k * 2.4 - A[1] * .5 * w, y0 - .9, p[i + 1] + A[1] * hw * k * 2.4 + A[0] * .5 * w]], [A[0], 0, A[1]], .7); }
    } }
  }
  // üç ve daha çok yolun ucu birleşince ya da iki uç keskin açıyla değince aradaki kamayı yuvarlak bir göbek doldurur
  const gobek = (r: Yol, X: number, Z: number) => { const g = B[r.k!], sc = SC[r.k!], off = OFF.get(r)! - .004, R = r.w / 2, v = (x, z, c) => g.v(x, D.G.at(x, z) + off, z, 0, 1, 0, x * sc, z * sc, c), C = v(X, Z, 1), id: number[][] = []; for (let e = 0; e < 20; e++) { const t = e / 20 * Math.PI * 2, c = Math.cos(t), q = Math.sin(t); id.push([v(X + c * R / 2, Z + q * R / 2, 1), v(X + c * R, Z + q * R, .85)]); } id.forEach((q, e) => { const w = id[(e + 1) % 20]; g.i.push(C, w[0], q[0]); g.q(q[0], w[0], w[1], q[1]); }); };
  for (const l of ekler.values()) { const a = l.reduce((a, b) => b.r.w > a.r.w ? b : a), p = a.r.p, i = a.son ? p.length - 2 : 0; if (a.r.y?.[i / 2] != null || a.r.w < 2) continue; gobek(a.r, p[i], p[i + 1]); }
  for (const u of uDonus) gobek(...u);
  // köşe binanın önü ve duvarı izleyen kaldırımla yol arası yola katılır: aynı asfalt; dış ucu yolun altına iner
  const alan = girisAlan(D); for (const s of alan.serit) kal.serit(s.l, YOLKOT);
  const cep = alan.cep; for (const a of [alan.yol, ...alan.serit.map(s => s.yol), cep?.otopark, alan.onk?.yol]) { const g = B.asphalt, sc = SC.asphalt; let on: number[] | null = null; a?.ic.forEach((p, i) => { const q = a.dis[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, r = [0, .25, .5, .75, 1, 2].map(t => { const x = t > 1 ? q[0] + ux * 1.1 : lerp(p[0], q[0], t), z = t > 1 ? q[1] + uz * 1.1 : lerp(p[1], q[1], t); return g.v(x, t <= 1 && cep && a === cep.otopark ? cepDuz(D, cep, i, lerp(cep.l[i].kal, cep.l[i].en, t)) : G.at(x, z) + (t > 1 ? .01 : YOLKOT), z, 0, 1, 0, x * sc, z * sc, 1); }); if (on) for (let c = 0; c < 5; c++) for (const [A, C, E] of [[on[c], r[c], r[c + 1]], [on[c], r[c + 1], on[c + 1]]]) { const P = g.p, k = (P[C * 3 + 2] - P[A * 3 + 2]) * (P[E * 3] - P[A * 3]) - (P[C * 3] - P[A * 3]) * (P[E * 3 + 2] - P[A * 3 + 2]); if (Math.abs(k) > 1e-5) k > 0 ? g.i.push(A, C, E) : g.i.push(A, E, C); } on = r; }); }
  kavsakDolgu(D, B.asphalt, SC.asphalt);
  kal.bagla();
  // köşe dönüşlerinde kaldırımın geri çekildiği yeri yolun kendi yüzü doldurur
  for (const [l, [px, pz], r] of kal.kose) { const g = B[r.k!], sc = SC[r.k!], off = OFF.get(r)!, v = (x, z, y, c) => g.v(x, y - .006, z, 0, 1, 0, x * sc, z * sc, c), n = l.length - 1, h = l[n >> 1], cl = Math.hypot(px - h.x, pz - h.z) || 1, cx = px + (px - h.x) / cl * .5, cz = pz + (pz - h.z) / cl * .5, uc = (k, e) => v(k.x - k.nx * .5, k.z - k.nz * .5, Math.max(k.y - .01, D.G.at(k.x - k.nx * .5, k.z - k.nz * .5) + off), e), C = v(cx, cz, Math.max(D.G.at(cx, cz) + off, (l[0].y + l[n].y) / 2 - .03), .95), id = [uc(l[0], .9), ...l.map(k => v(k.x + k.nx * .02, k.z + k.nz * .02, k.y, .8)), uc(l[n], .9)]; for (let i = 0; i + 1 < id.length; i++) { const P = g.p, a = id[i] * 3, b = id[i + 1] * 3; (P[a] - cx) * (P[b + 2] - cz) - (P[a + 2] - cz) * (P[b] - cx) < 0 ? g.i.push(C, id[i], id[i + 1]) : g.i.push(C, id[i + 1], id[i]); } }
  const yuz: Geo[] = [], add = (ad: string, g: Geo, mal: () => T.Material, golge = false) => { if (!g.i.length) return; if (/^(dirt|pave|parke|asfalt|bordurs?|kaldirims?|oluk)$/.test(ad)) yuz.push(g); for (const k of karele(g.build())) { const m = new T.Mesh(k, M[ad] ||= mal()); m.receiveShadow = true; m.castShadow = golge; m.matrixAutoUpdate = false; grp.add(m); } }, cy = { side: T.DoubleSide };
  add('dirt', B.dirt, () => yolMat('toprak', 2, .3, cy)); add('pave', B.pave, () => yolMat('beton', 2, .3, cy)); add('parke', B.parke, () => yolMat('parke', 3, .3, cy)); add('asfalt', B.asphalt, () => yolMat('asfalt', 4, .45, cy));
  add('cizgi', mark, () => { const m = new T.MeshStandardMaterial({ color: 0xe9e8e0, roughness: .75, vertexColors: true, ...cy }); m.onBeforeCompile = s => { s.uniforms.tA = { value: YD.asfalt.map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vYz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYz=position.xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vYz; uniform sampler2D tA;').replace('#include <map_fragment>', 'float as=texture2D(tA,vYz*.31).g, ag=texture2D(tA,vYz*.021).g; if(as+ag*.6>.36) discard; diffuseColor.rgb*=1.08-as*1.4;'); }; return oneAl(m, 7, 'cizgi'); });
  for (const [ad, [bo, ta, ol]] of kal.kur(r => r.k === 'asphalt')) { const s = ad.endsWith('s'); add(s ? 'bordurs' : 'bordur', bo, () => s ? sariBordur() : yolMat('bordur', 5, .1)); add(s ? 'kaldirims' : 'kaldirim', ta, () => s ? oneAl(new T.MeshStandardMaterial({ map: acikTas(), vertexColors: true, roughness: .92 }), 5, 'acik') : yolMat('kaldirim', 5, .15)); add('oluk', ol, () => yolMat('bordur', 6, .15)); }
  add('beton', conc, () => new T.MeshStandardMaterial({ vertexColors: true, color: 0xbfb9ad, roughness: .92, ...cy }), true); add('korkuluk', rail, () => new T.MeshStandardMaterial({ vertexColors: true, color: 0x2f6f9f, metalness: .4, roughness: .5, ...cy }), true);
  (D.yuzey ||= new Yuzey).kur(yuz);
  // rögar kapakları yolun içinde, yağmur ızgaraları bordür dibinde
  const yer: Record<string, T.Matrix4[]> = { rogar: [], izgara: [] }, koy = (ad, x, y, z, nx, nz) => { const e = .6, up = new T.Vector3(D.G.at(x - e, z) - D.G.at(x + e, z), 2 * e, D.G.at(x, z - e) - D.G.at(x, z + e)).normalize(), f = new T.Vector3(nx, 0, nz).addScaledVector(up, -(nx * up.x + nz * up.z)).normalize(), s = up.clone().cross(f); yer[ad].push(new T.Matrix4().makeBasis(s, up, f).setPosition(x, y, z)); };
  kal.yerler((x, y, z, nx, nz, w, r, no) => { if (r.k === 'dirt') return; if (no % 2) koy('izgara', x - nx * .17, y + .02, z - nz * .17, nx, nz); else { const X = x - nx * w * .3, Z = z - nz * w * .3; koy('rogar', X, D.G.at(X, Z) + OFF.get(r)! + .008, Z, nx, nz); } });
  for (const ad in yer) if (yer[ad].length) { const o = new T.InstancedMesh(YP[ad].geometry, M.demir ||= oneAl(new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .5 }), 8, 'demir'), yer[ad].length); o.receiveShadow = true; o.userData.ortak = 1; o.userData.yer = yer[ad]; o.frustumCulled = false; o.count = 0; o.instanceMatrix.setUsage(T.DynamicDrawUsage); grp.add(o); }
}

/* ---------- Gökyüzü ---------- */
export const SKY = `
  uniform vec3 uSun,uZen,uHor,uSunC,uCld; uniform float uT,uCov;
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=vn(p)*a;p=p*2.03+7.1;a*=.5;}return s;}
  vec3 sky(vec3 d,float cl){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-exp(-h*3.4));float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,6.)*.10+pow(s,60.)*.22)*(1.-h*.4);
    if(cl>0.&&d.y>.015){vec2 p=d.xz/(d.y+.12)*1.15+vec2(uT*.006,0.);float n=fb(p),m=fb(p+uSun.xz*.22);float k=smoothstep(uCov,uCov+.28,n);vec3 cc=mix(uCld*.62,uCld,clamp(.55+(n-m)*3.2,0.,1.));c=mix(c,cc,k*smoothstep(.015,.2,d.y)*.92);}
    return c;}`;
export function buildSky(scene, U) {
  const m = new T.Mesh(new T.SphereGeometry(11000, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: SKY + 'varying vec3 d;uniform float uGece;void main(){vec3 n=normalize(d);vec3 c=sky(n,1.);if(uGece>0.&&n.y>0.){vec3 q=n*150.,i=floor(q);float h=hs(i.xy+i.z*17.3);if(h>.965){vec3 o=.5+.4*(vec3(hs(i.xy+3.1),hs(i.yz+5.7),hs(i.zx+9.2))-.5);float b=fract(h*7919.),r=length(q-normalize(i+o)*150.),bl=1.-smoothstep(uCov-.05,uCov+.2,fb(n.xz/(n.y+.12)*1.15+vec2(uT*.006,0.)));c+=uGece*mix(vec3(.7,.82,1.),vec3(1.,.9,.75),fract(h*991.))*(.16+b*b*b*2.6)*(.85+.15*sin(uT*2.+h*9e4))*smoothstep(.34,.04,r)*smoothstep(.02,.25,n.y)*bl;}}float s=dot(n,uSun);c+=uSunC*smoothstep(.99955,.9998,s)*18.;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
  m.renderOrder = 6; m.frustumCulled = false; scene.add(m); return m;
}

/* ---------- Deniz ve çay ---------- */
export function buildWater(scene, D: Dunya, U) {
  const { G } = D, b = new Uint8Array(G.nx * G.nz); for (let k = 0; k < b.length; k++) b[k] = clamp((G.data[k] + 4) / 6 * 255, 0, 255);
  const ht = new T.DataTexture(b, G.nx, G.nz, T.RedFormat); ht.magFilter = ht.minFilter = T.LinearFilter; ht.unpackAlignment = 1; ht.needsUpdate = true;
  const uni = { ...U, uH: { value: ht }, uB: { value: new T.Vector4(G.x0, G.z0, 1 / (G.nx * G.step), 1 / (G.nz * G.step)) }, uFogC: { value: new T.Color }, uFogD: { value: 0 } };
  const mk = riv => new T.ShaderMaterial({ transparent: true, depthWrite: !riv, uniforms: { ...uni, uR: { value: riv ? 1 : 0 } },
    vertexShader: `varying vec3 w;varying vec2 vU;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: SKY + `varying vec3 w;varying vec2 vU;uniform sampler2D uH;uniform vec4 uB;uniform vec3 uFogC;uniform float uFogD,uR;
    float wv(vec2 p,float t){float s=0.;s+=sin(dot(p,vec2(.21,.93))*.42+t*1.1)*.5;s+=sin(dot(p,vec2(-.4,.8))*.9+t*1.6)*.22;s+=(vn(p*.55+vec2(t*.35,-t*.5))-.5)*.7;s+=(vn(p*1.7-vec2(t*.6,t*.3))-.5)*.32;s+=(vn(p*4.6+vec2(t*.9,-t))-.5)*.11;return s;}
    void main(){vec3 V=cameraPosition-w;float ds=length(V);V/=ds;float t=uT;vec2 p=w.xz;if(uR>.5)p=vec2(vU.x*3.,vU.y*1.2-t*1.9);
      float e=.12+ds*.0025,a=wv(p,t),k=mix(1.,.12,smoothstep(60.,1600.,ds))*(uR>.5?.32:.42);vec3 N=normalize(vec3(-(wv(p+vec2(e,0.),t)-a)/e*k,1.,-(wv(p+vec2(0.,e),t)-a)/e*k));
      vec2 q=(w.xz-uB.xy+3.)*uB.zw;float dep=3.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)dep=w.y-(texture2D(uH,q).r*6.-4.);if(uR>.5)dep=max(.12,.9-abs(vU.x)*.8);
      float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y)+.02;vec3 rf=sky(normalize(R),0.);
      vec3 dc=uZen*vec3(.10,.26,.34)+vec3(.004,.028,.04),sc=uHor*vec3(.24,.42,.38);vec3 c=mix(sc,dc,1.-exp(-max(dep,0.)*.75));if(uR>.5)c=uHor*vec3(.24,.30,.22);
      c=mix(c,rf,clamp(F,0.,1.)*.85);vec3 Hh=normalize(V+uSun);c+=uSunC*pow(max(dot(N,Hh),0.),420.)*5.*step(0.,uSun.y);
      float fo=0.;if(uR<.5&&dep<1.1){float br=sin(dep*7.5+t*1.15+vn(w.xz*.09)*7.),n=vn(w.xz*1.6+t*.25)*.6+vn(w.xz*5.)*.4;fo=smoothstep(.45,.95,br)*smoothstep(1.05,.25,dep)*smoothstep(.25,.6,n);fo=max(fo,smoothstep(.17,.03,dep)*smoothstep(.3,.55,n));}
      if(uR>.5)fo=smoothstep(.66,.85,vn(vec2(vU.x*9.,vU.y*1.4-t*2.2))*.7+vn(vec2(vU.x*22.,vU.y*4.-t*3.))*.4)*.55;
      c=mix(c,(uSunC*.42+uHor*.55),fo*.9);float al=uR>.5?mix(.35,.86,smoothstep(.1,.5,dep)):mix(.25,1.,smoothstep(0.,1.1,dep));al=max(al,fo);
      c=mix(c,uFogC,1.-exp(-ds*ds*uFogD*uFogD));gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const sea = new T.Mesh(new T.PlaneGeometry(24000, 14000).rotateX(-Math.PI / 2), mk(false)); sea.position.set(0, .04, -6300); sea.renderOrder = 1; scene.add(sea);
  const g = new Geo, R = D.river; let s = 0, pv; R.forEach((r, i) => { const a = R[Math.max(0, i - 2)], c = R[Math.min(R.length - 1, i + 2)], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz) || 1; if (i) s += Math.hypot(r[0] - R[i - 1][0], r[1] - R[i - 1][1]); const now = [-1, 1].map(o => g.v(r[0] - dz / L * o * 15, r[2] + .05, r[1] + dx / L * o * 15, 0, 1, 0, o, s * .4)); if (pv) g.i.push(pv[0], pv[1], now[0], pv[1], now[1], now[0]); pv = now; });
  const rm = mk(true); rm.side = T.DoubleSide; const riv = new T.Mesh(g.build(), rm); riv.renderOrder = 2; riv.frustumCulled = false; scene.add(riv);
  return { sea, riv, uni, yenile(ks: Iterable<number>) { for (const k of ks) b[k] = clamp((G.data[k] + 4) / 6 * 255, 0, 255); ht.needsUpdate = true; } };
}

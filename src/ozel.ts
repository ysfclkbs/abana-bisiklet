// Özel vitrinleri duvardaki yerine koyar; önlerindeki zemini, malların oturduğu yüksekliği ve çarpışmayı hesaplar
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Geo } from './dunya';
import { canvas, tex } from './tex';
import { clamp } from './geo';
import { kaldirimY } from './kaldirim';
import { cepY, girisYol } from './giris-yer';
import { celikbas } from './celikbas';
import { kahve, kahveyan } from './kahve';
import { carsi, sira, yorganci } from './carsi';
import { bufe, yufka, karsi } from './cadde';
import { hali, sari, yan, arka } from './apartman';
import { belsol, belara, belsag, belyan, belek } from './belediye';
import { uzun } from './uzunsira';
import { balik, balikkose, balikyan } from './balikci';
import { muze, muzeyan, eski, kizil, kizilyan, sadirvan, revak, alcak, kose } from './eskievler';
import { dizi, gri, uzunbas, bes, insaat } from './dizi';
import { besyan, besek, turuncu, kiremit } from './karsisira';
import { sirt, ucyan, uc } from './arkasira';
import { boz, beyazapt, koseapt, koseyan, balkonlu } from './apt';
import { sagir } from './arsa';
import { camev, camyan } from './cam';
import type { Dunya, DukkanKaydi } from './tipler';
import { ocak, oturaklar } from './oturma';
import { ozelKaydi, yazisi, type Duvar, type OzelTur } from './tabela';
// Yerel eksenler: x = caddeden bakınca sağ, y = yukarı (0 = dükkân zemini), z = caddeye doğru
/** önünde duran araç: x'i, rengi (esya.ts renk sırası), ticari mi, ters yöne mi bakar */
export interface Park { x: number; renk: number; ticari?: boolean; ters?: boolean; /** kesin renk (0xrrggbb); kum beji türe uygulanmaz */ boya?: number; }
export interface Vitrin { g: T.Group; mallar: { g: T.Object3D; x: number; z: number }[]; kutular: number[][]; x0: number; x1: number; sag: number | null; derin: (yolaKadar: number) => number; yuk: number; yaya: number; park?: Park[]; /** oturulabilen sandalyeler */ oturak?: [number, number][]; /** içerideki çay ocağı */ ocak?: [number, number]; /** duvardan ayrı duran yapı: ortasının x, z'si ve yarı eni; yeri duvarla kaldırım arasında aranır */ orta?: [number, number, number]; yaz?: (d: DukkanKaydi, oku: (q: number) => string) => void; ust?: (kat: number, fh: number, der?: number) => void; }
const KUR: Record<OzelTur, () => Vitrin> = { camev, camyan, sagir, celikbas, kahve, kahveyan, carsi, sira, yorganci, bufe, yufka, karsi, hali, sari, yan, arka, belsol, belara, belsag, belyan, belek, uzun, balik, balikkose, balikyan, muze, muzeyan, eski, kizil, kizilyan, alcak, kose, sadirvan, revak, dizi, gri, uzunbas, bes, insaat, besyan, besek, turuncu, kiremit, sirt, ucyan, uc, boz, beyazapt, koseapt, koseyan, balkonlu }, hazir: Partial<Record<OzelTur, Vitrin>> = {}; let beton: T.Material | null = null;
const betonM = () => beton ||= new T.MeshStandardMaterial({ map: tex(canvas(256, 256, c => { c.fillStyle = '#b9b5ab'; c.fillRect(0, 0, 256, 256); let h = 9; const r = () => (h = Math.imul(h, 48271) & 0x7fffffff) / 0x7fffffff; for (let i = 0; i < 2600; i++) { const l = 150 + r() * 70; c.fillStyle = `rgba(${l},${l - 3},${l - 10},.35)`; const s = 1 + r() * 5; c.fillRect(r() * 256, r() * 256, s, s); } c.strokeStyle = 'rgba(80,76,68,.5)'; c.lineWidth = 2; c.strokeRect(0, 0, 256, 256); })), roughness: .93, side: T.DoubleSide });

/** Aynı malzemeyi paylaşan cam yüzleri tek parçada toplar: cephe başına tek çizim */
function camlar(v: Vitrin) {
  const M = new Map<T.Material, T.Mesh[]>(); for (const o of v.g.children as T.Mesh[]) { const m = o.material as T.MeshStandardMaterial; if (!o.isMesh || Array.isArray(m) || !m.transparent || m.depthWrite || m.map || o.children.length || o.castShadow || !o.visible) continue; const l = M.get(m); l ? l.push(o) : M.set(m, [o]); }
  for (const [m, l] of M) { if (l.length < 2) continue; const g = mergeGeometries(l.map(o => { o.updateMatrix(); return o.geometry.clone().applyMatrix4(o.matrix); })); if (!g) continue; const q = new T.Mesh(g, m); q.renderOrder = l[0].renderOrder; q.receiveShadow = l[0].receiveShadow; for (const o of l) { v.g.remove(o); o.geometry.dispose(); } v.g.add(q); } return v;
}
export interface Bolge { s: Duvar; boy: number; u0: number; yaya: number; on: number; park: number[][]; }
/** Duvarla önündeki kaldırım (yoksa yol) arasında yer arar: duvarın yola bakan bölümünün ortası, aralık darsa yapı küçülür. x duvarın sonundan başına doğru, z duvardan dışarı */
function sigdir(D: Dunya, s: Duvar, [vx, vz, R]: [number, number, number]) {
  const dolu = (x: number, z: number) => { const q = D.roadIdx.near(x, z, 8, a => a.r.w > 2); return !!q && q.d < q.ref.r.w / 2 || kaldirimY(D, x, z) != null || !!D.bIdx.at(x, z); };
  const ara = (x: number) => { for (let z = .4; z < 12; z += .1) for (let e = -R; e <= R + .01; e += R / 5) { const u = s.L - x - e; if (dolu(s.ax + s.dx * u + s.nx * z, s.az + s.dz * u + s.nz * z)) return z; } return 0; };
  let l: [number, number][] = [], en = l, dar: [number, number] | null = null; for (let x = Math.min(R + .1, s.L / 2); x <= Math.max(s.L - R - .1, s.L / 2) + .01; x += .3) { const g = ara(x); if (g && (!dar || g > dar[1])) dar = [x, g]; if (g - .7 >= R * 1.5) { l.push([x, g]); if (l.length > en.length) en = l; } else l = []; }
  const k = en.length ? [en[en.length >> 1][0], Math.min(...en.slice(Math.max(0, (en.length >> 1) - 1), (en.length >> 1) + 2).map(q => q[1]))] : dar; if (!k) return { x: Math.min(vx, s.L / 2), z: vz, o: 1 };
  return { x: k[0], z: Math.min(vz, k[1] / 2), o: Math.max(.5, Math.min(1, (k[1] - .7) / 2 / R)) };
}
export function vitrin(D: Dunya, s: Duvar): { grp: T.Group; zemin: T.Mesh; bolge: Bolge } {
  const v = hazir[s.oz!.tur] ||= camlar(KUR[s.oz!.tur]()), X = [-s.dx, -s.dz], u = v.sag ?? s.L, yr = v.orta && sigdir(D, s, v.orta), o = yr ? yr.o : 1, en = s.oz!.o ?? 1, kx = yr ? yr.x - v.orta![0] * o : 0, kz = yr ? yr.z - v.orta![1] * o : 0, ox = s.ax + s.dx * (u - kx) + s.nx * kz, oz = s.az + s.dz * (u - kx) + s.nz * kz, dun = (x: number, z: number): [number, number] => [ox + (X[0] * x * en + s.nx * z) * o, oz + (X[1] * x * en + s.nz * z) * o];
  v.yaz?.(ozelKaydi(s), q => yazisi(s, q)); v.ust?.(s.kat, s.fh, s.der); v.g.matrixAutoUpdate = false; v.g.matrix.makeBasis(new T.Vector3(X[0], 0, X[1]), new T.Vector3(0, 1, 0), new T.Vector3(s.nx, 0, s.nz)).scale(new T.Vector3(o * en, 1, o)).setPosition(ox, s.taban, oz); v.g.matrixWorldNeedsUpdate = true;
  const [mx, mz] = dun((v.x0 + v.x1) / 2, 0), q = D.roadIdx.near(mx + s.nx * 2, mz + s.nz * 2, 22, a => a.r.w >= 4.5), der = v.derin(q ? (q.x - mx) * s.nx + (q.z - mz) * s.nz - q.ref.r.w / 2 : 4), yer = (x: number, z: number) => { const [a, b] = dun(x, z); return cepY(D, a, b) ?? D.G.at(a, b) + v.yuk; };
  for (const k of v.mallar) k.g.position.set(k.x, yer(k.x, k.z) - s.taban, k.z);
  if (v.ocak) { const [a, b] = dun(...v.ocak); ocak.x = a; ocak.z = b; }
  if (v.oturak) oturaklar.splice(0, 9, ...v.oturak.map(([x, z]) => { const [a, b] = dun(x, z); return { x: a, y: yer(x, z), z: b, h: Math.atan2(s.nx, s.nz) }; }));
  const g = new Geo, nx = Math.ceil((v.x1 - v.x0) / .5), nz = Math.max(3, Math.ceil(der / .5)), boy = v.x1 - v.x0, sinir = Array.from({ length: nx + 1 }, (_, i) => { const x = v.x0 + boy * i / nx; for (let z = .3; z < der; z += .1) { const [a, b] = dun(x, z), q = D.roadIdx.near(a, b, 8, r => r.r.w > 2); if (q && q.d < q.ref.r.w / 2 + .05 || girisYol(D, a, b)) return z - .1; } return der; }); for (let j = 0; j <= nz + 1; j++) for (let i = 0; i <= nx; i++) { const x = v.x0 + boy * i / nx, z = sinir[i] * Math.min(j, nz) / nz, [a, b] = dun(x, z), dik = j > nz; g.v(a, yer(x, z) - (dik ? .3 : 0), b, 0, 1, 0, x / 1.6, (z + (dik ? .3 : 0)) / 1.6); } for (let j = 0; j <= nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; g.q(a, a + nx + 1, a + nx + 2, a + 1); }
  const zemin = new T.Mesh(g.build(), betonM()); zemin.receiveShadow = true;
  for (const [x0, x1, z0, z1, h] of v.kutular) D.bSeg.addLine([dun(x0, z0), dun(x1, z0), dun(x1, z1), dun(x0, z1)].flat(), { solid: 1, arac: 1, top: s.taban + h }, true);
  // araçlar kaldırıma hafifçe çıkar: geçen trafik değmez
  const park = (v.park || []).flatMap(a => { const [x, z] = dun(a.x, 0), y = D.roadIdx.near(x + s.nx * 2, z + s.nz * 2, 22, q => q.r.w >= 4.5); if (!y) return []; const h = Math.atan2(y.dx, y.dz), e = y.ref.r.w / 2 - .28, d = Math.hypot(x - y.x, z - y.z) || 1; return [[y.x + (x - y.x) / d * e, y.z + (z - y.z) / d * e, h + (a.ters ? Math.PI : 0), a.renk, a.ticari ? 1 : 0, ...(a.boya === undefined ? [] : [a.boya])]]; });
  return { grp: v.g, zemin, bolge: { park, s, u0: yr ? s.L - yr.x - v.orta![2] : s.oz!.u0, boy: yr ? v.orta![2] * 2 : s.oz!.u1 - s.oz!.u0, on: Math.min(6.5, q ? (q.x - mx) * s.nx + (q.z - mz) * s.nz : 6.5), yaya: Math.max(v.yaya, der < v.yaya ? der + .4 : 0) } };
}
const uv = (b: Bolge, x: number, z: number) => { const dx = x - b.s.ax, dz = z - b.s.az; return [dx * b.s.dx + dz * b.s.dz - b.u0, dx * b.s.nx + dz * b.s.nz]; };
// vitrinin önünde park etmiş araba ya da lamba durmasın
export const onunde = (l: Bolge[], x: number, z: number, pay = 1) => l.some(b => { const [u, v] = uv(b, x, z); return u > -pay && u < b.boy + pay && v > -1 && v < b.on; });
// kaldırımdan geçen insan masaların ve malların önünden dolaşır; yalnızca konuma bağlıdır
export function dolas(l: Bolge[], x: number, z: number): [number, number] | null { for (const b of l) { const [u, v] = uv(b, x, z); if (v < 0 || v > b.yaya || u < -4 || u > b.boy + 4) continue; const k = clamp(Math.min(u + 4, b.boy + 4 - u) / 3, 0, 1), d = (b.yaya - v) * k * k * (3 - 2 * k); return [x + b.s.nx * d, z + b.s.nz * d]; } return null; }

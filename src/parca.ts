// Blender'da üretilen eşyalar (araclar/blender/{esya,araba,meydan,...}.py): yükleme, ortak malzeme ve yakın/uzak eşlerle çok sayıda çizim.
// Bütün eşyalar tek malzemeyi kullanır. Köşe renginin 4. kanalı: dörtte birlik dilim türü (yalıtkan, metal, boyanabilir, boyanabilir metal), dilim içindeki yer pürüzü verir.
import * as T from 'three';
import { glb } from './yukle';
const G: Record<string, T.BufferGeometry> = {}; const soz: Record<string, Promise<void>> = {};
/** model/<ad>.glb içindeki örgüleri adlarıyla kaydeder */
export const parcaYukle = (...ad: string[]) => Promise.all(ad.map(a => soz[a] ||= glb(a).then(g => { g.scene.updateMatrixWorld(true); g.scene.traverse(o => { if (o instanceof T.Mesh) { G[o.name] = o.geometry; o.geometry.userData.parca = 1; o.geometry.userData.yer = o.getWorldPosition(new T.Vector3); } }); })));
export const orgu = (ad: string) => G[ad] || (() => { throw Error('Model parçası yok: ' + ad); })();
export const orguVar = (ad: string) => !!G[ad];

export function ortakMat(o: T.MeshStandardMaterialParameters = {}, ek?: (s: T.WebGLProgramParametersWithUniforms) => void, ad = '') {
  const m = new T.MeshStandardMaterial({ vertexColors: true, ...o });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPm;').replace('#include <color_vertex>', `
#ifdef USE_COLOR_ALPHA
  { float k = color.a * 4.; float d = min(3., floor(k)); vPm = vec2(clamp((k - d - .04) / .92, .03, 1.), mod(d, 2.)); vColor = vec4(color.rgb, 1.);
  #ifdef USE_INSTANCING_COLOR
    if (d > 1.5) vColor.rgb *= instanceColor.rgb;
  #endif
  }
#else
  vPm = vec2(.8, 0.);
  #include <color_vertex>
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vPm;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * vPm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = step(.5, vPm.y) * .8;');
    ek?.(s);
  };
  m.roughness = 1; m.customProgramCacheKey = () => 'parca' + ad; return m;
}
export const ORTAK = ortakMat(), ORTAK2 = ortakMat({ side: T.DoubleSide });

/** Yer başına bir eşya: yakındakiler ayrıntılı, uzaktakiler sade eşle (…_u) ve 400 m'lik karelerde çizilir. Seçim yalnızca bakanın bulunduğu 8 m'lik kareye bağlıdır. */
export interface DiziSecenek { renk?: T.Color[]; R?: number; son?: number; golge?: boolean; mat?: T.Material; golgeUzak?: number; }
class Dizi {
  yakin: T.InstancedMesh; uzak: { m: T.InstancedMesh; i: number[] }[] = []; private x: Float32Array; private z: Float32Array; private imza = '';
  constructor(readonly ust: T.Object3D, readonly ad: string, readonly l: T.Matrix4[], readonly o: DiziSecenek) {
    const { renk, golge = true, mat = ORTAK } = o, g = orgu(ad), u = orguVar(ad + '_u') ? orgu(ad + '_u') : g;
    const kur = (g: T.BufferGeometry, n: number) => { const m = new T.InstancedMesh(g, mat, n); if (renk) m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.castShadow = golge; m.receiveShadow = true; m.userData.dizi = this; m.count = 0; ust.add(m); return m; };
    this.x = Float32Array.from(l, a => a.elements[12]); this.z = Float32Array.from(l, a => a.elements[14]); this.yakin = kur(g, l.length);
    const K = new Map<string, number[]>(); l.forEach((_, i) => { const k = Math.floor(this.x[i] / 400) + ',' + Math.floor(this.z[i] / 400); let q = K.get(k); if (!q) K.set(k, q = []); q.push(i); });
    for (const i of K.values()) { const m = kur(u, i.length); i.forEach((n, j) => m.setMatrixAt(j, l[n])); m.count = i.length; m.computeBoundingSphere(); this.uzak.push({ m, i }); }
  }
  private koy(m: T.InstancedMesh, l: number[]) { l.forEach((n, j) => { m.setMatrixAt(j, this.l[n]); if (this.o.renk) m.setColorAt(j, this.o.renk[n]); }); m.count = l.length; m.visible = l.length > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  bak(px: number, pz: number, carpan: number) {
    const R = (this.o.R ?? 45) * carpan, son = this.o.son ?? 1e9, GU = this.o.golgeUzak ?? 160, d = (i: number) => Math.max(Math.abs(this.x[i] - px), Math.abs(this.z[i] - pz)), y: number[] = [], uz = this.uzak.map(({ i }) => { const a: number[] = [], b: number[] = []; for (const n of i) { const q = d(n); if (q < R) y.push(n); else if (q < GU) a.push(n); else if (q < son) b.push(n); } return [a, b]; });
    const s = y.join() + '|' + uz.map(([a, b]) => a.join() + ';' + b.length).join('|'); if (s === this.imza) return; this.imza = s;
    this.koy(this.yakin, y); if (y.length) this.yakin.computeBoundingSphere(); this.uzak.forEach(({ m }, k) => { const [a, b] = uz[k], n = a.length + b.length; this.koy(m, a.concat(b)); m.onBeforeShadow = () => { m.count = a.length; }; m.onAfterShadow = () => { m.count = n; }; });
  }
}
const diziler = new Set<Dizi>(); let kx = 1e9, kz = 1e9, kc = 1;
export function dizi(ust: T.Object3D, ad: string, l: T.Matrix4[], o: DiziSecenek = {}) { if (!l.length) return; const d = new Dizi(ust, ad, l, o); diziler.add(d); kx = 1e9; return d; }
/** Sahnede duran, bu addaki eşyaların yerleri */
export const diziYerleri = (ad: string) => [...diziler].filter(d => d.ad === ad && d.yakin.parent).flatMap(d => d.l);
/** Yakın çizim uzaklığının çarpanı: görüntü kalitesine göre */
export const parcaCarpan = () => kc;
export const parcaAyrinti = (c: number) => { if (c !== kc) { kc = c; kx = 1e9; } };
export function parcaBak(px: number, pz: number) { const x = Math.round(px / 8), z = Math.round(pz / 8); if (x === kx && z === kz) return; kx = x; kz = z; for (const d of diziler) if (d.yakin.parent) d.bak(x * 8, z * 8, kc); else diziler.delete(d); }
/** Tek yerdeki eşya */
export function tek(ust: T.Object3D, ad: string, x: number, y: number, z: number, ry = 0, s = 1, mat: T.Material = ORTAK) { const m = new T.Mesh(orgu(ad), mat); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; ust.add(m); return m; }
/** Güneşe eğik duran düz duvarlar kendi üstüne ince çizgi gölge düşürmesin diye derinlik eğime göre geri itilir */
const DERIN = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); DERIN.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace(/#if DEPTH_PACKING == 3200\s+gl_FragColor/, 'fragCoordZ += min(2.2 * fwidth(fragCoordZ), .0012);\n$&'); };
/** Tek yerdeki büyük parça: R metreden uzakta sade eşi (…_u) çizilir. x: uzaklığın ölçüldüğü yer (parçanın ortası) */
export function ikili(ust: T.Object3D, ad: string, R = 45, y = 0, sy = 1, x = 0) { const l = new T.LOD(); for (const [a, u] of [[ad, 0], [ad + '_u', R]] as [string, number][]) { const m = new T.Mesh(orgu(a), ORTAK2); m.customDepthMaterial = DERIN; m.castShadow = m.receiveShadow = true; m.position.x = -x; l.addLevel(m, u); } l.position.set(x, y, 0); l.scale.y = sy; ust.add(l); return l; }

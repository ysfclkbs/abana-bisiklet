import type { Dunya } from './tipler';
// Beyaz station wagon: oyunda tek adet. Çelikbaş Dekorasyon'un önünde bekler, oyuncu binip sürer (fizik ve binme: arac.ts).
// Model araclar/blender/toros.py ile üretilir. Parçaları ayrıdır (kapi_{on,arka}_{sol,sag}, teker_{on,arka}_{sol,sag}, direksiyon):
// kapılar menteşesinden (y; sol eksi, sağ artı açar), tekerler göbeğinden (x), direksiyon kendi z ekseninde döner.
import * as T from 'three';
import { glb } from './yukle';
import { canvas, tex } from './tex';
import type { Bolge } from './ozel';
import { dortZemin } from './zemin';
/** Ölçüler (m), arabanın kendi eksenlerinde: x>0 sol, z>0 ön; dingiller z=±AKS */
const AKS = 1.22, IZ = .675, EN = .84, ONU = 2.12, ARKASI = -2.36, TEKER = .287;
/** Bir arabanın kapısı (sol yan): menteşesi x, z; r, y: dış kolun menteşeye uzaklığı ve yüksekliği; dis: binecek kişinin durduğu yerin Toros'takine göre kayması [yana, ileri]; kay: açılınca bu kadar geriye kayan sürgülü kapı */
export interface KapiOlcu { x: number; z: number; r: number; y: number; dis: [number, number]; kay?: number; }
/** Binilen arabanın ölçüleri. dy, dz: sürücü köşesinin, dzr: arka sıranın Toros'unkine göre kayması */
export interface Olcu { aks: number; iz: number; R: number; en: number; onu: number; arkasi: number; dy: number; dz: number; dzr: number; kapi: [KapiOlcu, KapiOlcu]; far?: [number, number, number]; stop?: [number, number, number]; /** yüksek aracın boyu; yazılmazsa 1.45 */ boy?: number; /** koltuk sayısı; yazılmazsa 4 */ yer?: number; }
export const TOROS: Olcu = { aks: AKS, iz: IZ, R: TEKER, en: EN, onu: ONU, arkasi: ARKASI, dy: 0, dz: 0, dzr: 0, kapi: [{ x: .808, z: .785, r: .82, y: .8, dis: [0, 0] }, { x: .808, z: -.145, r: .73, y: .8, dis: [0, 0] }] };
const UZAK = 45;
/** Direksiyonun tam dönüşü: teker açısının katı */
export const DUMEN = 4;
let model: T.Group | null = null;
/** Modeli yükler; torosKur'dan önce bir kez beklenir. */
export async function torosYukle() {
  if (model) return; model = (await glb('toros')).scene;
  model.traverse(o => { if (!(o instanceof T.Mesh)) return; const m = o.material as T.MeshStandardMaterial, cam = m.name === 'cam'; o.castShadow = m.name === 'boya' || /^teker/.test(o.name) || /^teker/.test(o.parent?.name || ''); /* iç mekân ve ince parçalar gövdenin gölgesinde kalır */ o.receiveShadow = !cam; if (cam) { m.depthWrite = false; o.renderOrder = 2; } });
}
/** Çizilen duruş. pitch: burun yukarı +, roll: sol yan yukarı +; burun, yat: gövdenin yaylar üstünde oynaması; kapi: dört kapının açıklığı 0–1, koltuk sırasıyla (sol ön, sağ ön, sol arka, sağ arka); tek: aynı sırayla tekerlerin gövdeye göre yukarı aşağı oynaması */
export interface Durus { x: number; y: number; z: number; h: number; pitch: number; roll: number; steer: number; teker: number; burun: number; yat: number; kapi: number[]; tek: number[]; fren: boolean; }
/** Dört tekerin bastığı zemin */
export const zemin = (D: Dunya, x: number, z: number, h: number, o: Olcu) => dortZemin(D, x, z, h, o.iz, o.aks, -o.aks, o.R);
/** Arabanın dört köşesi, dünya eksenlerinde düz dizi */
export const koseler = (x: number, z: number, h: number, o: Olcu) => { const s = Math.sin(h), c = Math.cos(h); return [[-o.en, o.arkasi], [o.en, o.arkasi], [o.en, o.onu], [-o.en, o.onu]].flatMap(([a, b]) => [x + c * a + s * b, z - s * a + c * b]); };
export const ACIKLIK = 1.15; // kapının en çok açıldığı açı
/** Binilebilen arabanın çizimi: Toros ya da filodaki araçlardan biri (filo.ts) */
export interface Toros { olcu: Olcu; kok: T.Group; kabin: T.Group; durus: Durus; ciz(d?: Durus): void; bak(px: number, pz: number): void; goster(g: boolean): void; }
export function torosKur(ust: T.Object3D): Toros {
  if (!model) throw Error('torosYukle beklenmeden torosKur çağrıldı');
  // kabin: tekerler dışındaki her şey, yaylar üstünde oynar; sürücü de buraya konur
  const kok = new T.Group(), yakin = new T.Group(), kabin = new T.Group(), m = model.clone(true), uzak = m.getObjectByName('toros_u')!, al = (a: string) => m.getObjectByName(a)!;
  const teker = ['on_sol', 'on_sag', 'arka_sol', 'arka_sag'].map(a => al('teker_' + a)), dumen = al('direksiyon'), dumen0 = dumen.quaternion.clone(), kapi = ['on_sol', 'on_sag', 'arka_sol', 'arka_sag'].map(a => al('kapi_' + a)), ql = new T.Quaternion, Z = new T.Vector3(0, 0, 1);
  for (const o of [...m.children]) if (o !== uzak) (teker.includes(o) ? yakin : kabin).add(o); yakin.add(kabin); uzak.visible = false;
  let stop!: T.MeshStandardMaterial; kabin.traverse(o => { if (o instanceof T.Mesh && (o.material as T.Material).name === 'kirmizi') { o.material = stop ||= (o.material as T.MeshStandardMaterial).clone(); stop.emissive.set('#ff1a0c'); stop.emissiveIntensity = 0; } });
  // altındaki temas gölgesi
  const ge = canvas(64, 128, c => { c.fillStyle = '#000'; c.fillRect(0, 0, 64, 128); c.filter = 'blur(7px)'; c.fillStyle = '#fff'; c.fillRect(13, 13, 38, 102); }), gm = new T.MeshBasicMaterial({ color: 0, alphaMap: tex(ge, { rep: false }), transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), golge = new T.Mesh(new T.PlaneGeometry(2.3, 5.2).rotateX(-Math.PI / 2).translate(0, .008, (ONU + ARKASI) / 2), gm);
  kok.add(yakin, uzak, golge); kok.rotation.order = 'YXZ'; for (const t of teker) t.rotation.order = 'YXZ'; ust.add(kok);
  const tekY = teker.map(k => k.position.y), t: Toros = {
    olcu: TOROS, kok, kabin, durus: { x: 1e9, y: 0, z: 1e9, h: 0, pitch: 0, roll: 0, steer: 0, teker: 0, burun: 0, yat: 0, kapi: [0, 0, 0, 0], tek: [0, 0, 0, 0], fren: false },
    ciz(d = t.durus) {
      t.durus = d; kok.position.set(d.x, d.y, d.z); kok.rotation.set(-d.pitch, d.h, d.roll); kabin.rotation.set(d.burun, 0, d.yat);
      teker.forEach((k, i) => { k.rotation.set(d.teker, i < 2 ? d.steer : 0, 0); k.position.y = tekY[i] + d.tek[i]; }); dumen.quaternion.copy(dumen0).multiply(ql.setFromAxisAngle(Z, -d.steer * DUMEN)); kapi.forEach((k, i) => { k.rotation.y = (i % 2 ? 1 : -1) * d.kapi[i] * ACIKLIK; }); stop.emissiveIntensity = d.fren ? 1.6 : 0; kok.updateMatrixWorld(true);
    },
    bak(px, pz) { const k = Math.hypot(px - t.durus.x, pz - t.durus.z) < UZAK; yakin.visible = k; uzak.visible = !k; },
    goster(g) { kok.visible = g; },
  };
  return t;
}
/** Vitrinin önünde, yolun dükkân tarafındaki kenarına yanaşan park yeri; sağ yanı kaldırıma bakar. Vitrin yoksa null. */
export function parkYeri(D: Dunya, l: Bolge[]) {
  const b = l.find(q => q.s.oz?.tur === 'celikbas'); if (!b) return null;
  const { s } = b, u = b.u0 + b.boy / 2, mx = s.ax + s.dx * u, mz = s.az + s.dz * u, q = D.roadIdx.near(mx + s.nx * 2, mz + s.nz * 2, 22, a => a.r.w >= 4.5); let fx = -s.nz, fz = s.nx, v = 4.5;
  if (q) { const k = q.dx * fx + q.dz * fz < 0 ? -1 : 1, L = Math.hypot(q.dx, q.dz) || 1; if (Math.abs(q.dx * fx + q.dz * fz) / L > .7) { fx = q.dx * k / L; fz = q.dz * k / L; } v = (q.x - mx) * s.nx + (q.z - mz) * s.nz - q.ref.r.w / 2 + EN + .12; }
  const orta = (ONU + ARKASI) / 2; return { x: mx + s.nx * v - fx * orta, z: mz + s.nz * v - fz * orta, h: Math.atan2(fx, fz) };
}

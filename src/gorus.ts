// Kameranın baktığı yöne göre eleme: arkada kalan küçük parçalar ekran kartına hiç gönderilmez.
import * as T from 'three';
const DILIM = Math.PI / 12, d = new T.Vector3;
export class Gorus {
  /** Yön bu kadar dilimde bir değişir; listeler yalnızca anahtar değişince yeniden kurulur */
  anahtar = ''; private x = 0; private z = 1; private kos = -1; private X = 0; private Z = 0;
  guncelle(cam: T.PerspectiveCamera) {
    cam.getWorldDirection(d); this.X = cam.position.x; this.Z = cam.position.z; const yat = Math.hypot(d.x, d.z);
    // dik bakışta (kuşbakışı) eleme yapılmaz
    if (yat < .72) { this.kos = -1; this.anahtar = 'hep'; return; }
    const a = Math.round(Math.atan2(d.x, d.z) / DILIM), yari = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect / yat), g = Math.ceil((yari + DILIM / 2 + .14) / .1) * .1; this.x = Math.sin(a * DILIM); this.z = Math.cos(a * DILIM); this.kos = g >= Math.PI ? -1 : Math.cos(g); this.anahtar = a + '|' + g.toFixed(1);
  }
  /** Nokta görüş açısında ya da kameraya r metreden yakın mı */
  gor(x: number, z: number, r: number) { const a = x - this.X, b = z - this.Z, u = Math.hypot(a, b); return u < r || a * this.x + b * this.z >= u * this.kos; }
}
export const gorus = new Gorus;
/** Büyük bir örgüyü karelere böler (köşeler ortak, yalnız dizinler ayrılır); böylece görünmeyen kareler çizilmez */
export function karele(g: T.BufferGeometry, boy = 320): T.BufferGeometry[] {
  const ix = g.index!.array, p = g.attributes.position.array, K = new Map<string, number[]>(); for (let i = 0; i < ix.length; i += 3) { const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, k = Math.floor((p[a] + p[b] + p[c]) / 3 / boy) + ',' + Math.floor((p[a + 2] + p[b + 2] + p[c + 2]) / 3 / boy); let l = K.get(k); if (!l) K.set(k, l = []); l.push(ix[i], ix[i + 1], ix[i + 2]); }
  if (K.size < 2) return [g]; const kutu = new T.Box3, v = new T.Vector3;
  return [...K.values()].map(l => { const o = new T.BufferGeometry; for (const ad in g.attributes) o.setAttribute(ad, g.attributes[ad]); o.setIndex(l); kutu.makeEmpty(); for (const i of l) kutu.expandByPoint(v.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])); o.boundingBox = kutu.clone(); o.boundingSphere = kutu.getBoundingSphere(new T.Sphere); return o; });
}

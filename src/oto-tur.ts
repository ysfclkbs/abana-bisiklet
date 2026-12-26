// Trafikteki ve park yerindeki araçlar (araclar/blender/oto.py). Ölçüler metre, aracın kendi eksenlerinde: x>0 sol, z>0 ön, z=0 iki dingilin ortası.
import type { Olcu } from './toros';
export interface OtoTur extends Olcu {
  ad: string; jant: 'alasim' | 'kapak';
  /** farın ve stopun yeri: yana, yukarı, ileri */ far: [number, number, number]; stop: [number, number, number]; renk: string[];
}
export const OTO: OtoTur[] = [
  { ad: 'golf', aks: 1.318, iz: .768, R: .316, en: .9, onu: 2.176, arkasi: -2.106, dy: .035, dz: -.05, dzr: -.09, kapi: [{ x: .869, z: .798, r: .93, y: .815, dis: [.06, -.1] }, { x: .87, z: -.292, r: .7, y: .84, dis: [.06, -.2] }], jant: 'alasim', far: [.6, .67, 2.08], stop: [.66, .86, -2.04], renk: ['#f1f1ee', '#9aa0a4', '#3a3f45', '#23518c', '#a3202a', '#c9cccd', '#1b1d20', '#5c6f7d'] },
  { ad: 'clio', aks: 1.2945, iz: .753, R: .31, en: .883, onu: 2.158, arkasi: -1.931, dy: .025, dz: -.07, dzr: -.1, kapi: [{ x: .845, z: .78, r: .9, y: .83, dis: [.04, -.07] }, { x: .842, z: -.282, r: .7, y: 1.1, dis: [.04, -.05] }], jant: 'alasim', far: [.6, .72, 2.05], stop: [.66, .83, -1.86], renk: ['#b9a582'] },
  { ad: 'doblo', aks: 1.378, iz: .76, R: .317, en: .922, onu: 2.254, arkasi: -2.16, dy: .16, dz: .12, dzr: -.075, kapi: [{ x: .882, z: .862, r: 1.04, y: .91, dis: [.05, -.18] }, { x: .885, z: -.342, r: .13, y: .92, dis: [.08, .35], kay: .84 }], jant: 'kapak', far: [.62, .8, 2.14], stop: [.82, 1.1, -2.1], renk: ['#f4f4f2', '#eeeeec', '#c9cccd', '#f4f4f2', '#25344f', '#7f1d22'] },
  // uzun, yüksek tavanlı yolcu minibüsü: yalnız park yerinde durur, trafiğe çıkmaz
  { ad: 'minibus', aks: 1.875, iz: .865, R: .35, en: 1.01, onu: 2.92, arkasi: -3.1, boy: 2.5, dy: .38, dz: 1, dzr: .75, kapi: [{ x: .975, z: 1.48, r: .78, y: 1.135, dis: [.14, -.18] }, { x: .98, z: .538, r: .13, y: 1.14, dis: [.16, .37], kay: .88 }], jant: 'kapak', far: [.78, .93, 2.78], stop: [.93, 1.2, -3.03], renk: ['#f4f4f2', '#eeeeec'] },
  // tek sıra kabinli, açık kasalı kamyonet: iki kişilik, arka kapısı yok (ikinci kapı ölçüsü kullanılmaz); yalnız park yerinde durur
  { ad: 'kamyonet', aks: 1.55, iz: .8, R: .335, en: .98, onu: 2.42, arkasi: -2.83, boy: 2, yer: 2, dy: .28, dz: .42, dzr: .42, kapi: [{ x: .916, z: 1.15, r: 1.05, y: 1.025, dis: [.085, -.2] }, { x: .916, z: 1.15, r: 1.05, y: 1.025, dis: [.085, -.2] }], jant: 'kapak', far: [.72, .85, 2.3], stop: [.835, .725, -2.8], renk: ['#f4f4f2'] },
];
/** Trafikteki arabanın türü */
export const otoTuru = (no: number) => [0, 2, 1, 0, 0, 2, 1, 2][(no * 3 + (no >> 1)) % 8];

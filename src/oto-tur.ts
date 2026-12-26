// Trafikteki ve park yerindeki üç araç (araclar/blender/oto.py). Ölçüler metre, aracın kendi eksenlerinde: x>0 sol, z>0 ön, z=0 iki dingilin ortası.
export interface OtoTur {
  ad: string; /** dingiller z=±aks */ aks: number; /** yarım iz genişliği */ iz: number; /** teker yarıçapı */ R: number; /** sürücü köşesinin Toros'unkine göre kayması */ dy: number; dz: number; jant: 'alasim' | 'kapak';
  /** farın ve stopun yeri: yana, yukarı, ileri */ far: [number, number, number]; stop: [number, number, number]; renk: string[];
}
export const OTO: OtoTur[] = [
  { ad: 'golf', aks: 1.318, iz: .768, R: .316, dy: .035, dz: -.05, jant: 'alasim', far: [.6, .67, 2.08], stop: [.66, .86, -2.04], renk: ['#f1f1ee', '#9aa0a4', '#3a3f45', '#23518c', '#a3202a', '#c9cccd', '#1b1d20', '#5c6f7d'] },
  { ad: 'clio', aks: 1.2945, iz: .753, R: .31, dy: .025, dz: -.07, jant: 'alasim', far: [.6, .72, 2.05], stop: [.66, .83, -1.86], renk: ['#b9a582'] },
  { ad: 'doblo', aks: 1.378, iz: .76, R: .317, dy: .16, dz: .12, jant: 'kapak', far: [.62, .8, 2.14], stop: [.82, 1.1, -2.1], renk: ['#f4f4f2', '#eeeeec', '#c9cccd', '#f4f4f2', '#25344f', '#7f1d22'] },
];
/** Trafikteki arabanın türü */
export const otoTuru = (no: number) => [0, 2, 1, 0, 0, 2, 1, 2][(no * 3 + (no >> 1)) % 8];

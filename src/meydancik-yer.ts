// Dükkânların önündeki küçük meydanın sınırı. Yanından geçen yol (n16) ile iki binanın ön duvarı arasında kalan alandır.
import type { Dunya, Yol } from './tipler';
import { aptAlani } from './apt-yer'; import { giriste } from './giris-yer'; import { benzinde } from './benzin-yer';
export const KOT = .17, Z0 = 8.7, Z1 = 48; // döşeme yüksekliği, kuzey ve güney ucu
const YOL = 'n16', BINA = ['n22', 'n13'];
export const meydancikYolu = (D: Dunya): Yol | null => BINA.every(k => D.blds.some(b => b.key === k)) ? D.roads.find(r => r.key === YOL) || null : null;
// yolun meydana bakan kenarı: verilen z'deki x ve oradaki birim yön (yol boyunca, güneye)
export function kenar(r: Yol, z: number): { x: number; dx: number; dz: number } | null {
  const p = r.p; for (let i = 0; i + 3 < p.length; i += 2) { const a = p[i + 1], b = p[i + 3]; if ((z - a) * (z - b) > 0 || a === b) continue; const t = (z - a) / (b - a), L = Math.hypot(p[i + 2] - p[i], b - a), s = b > a ? 1 : -1, dx = (p[i + 2] - p[i]) / L * s, dz = Math.abs(b - a) / L; return dz < .3 ? null : { x: p[i] + (p[i + 2] - p[i]) * t + r.w / 2 / dz, dx, dz }; } return null;
}
// bina duvarlarının biraz içi
export const doguSinir = (z: number) => z < 31 ? 26.3 - (z - 9.81) * .0655 : 24.45 - (z - 30.6) * .051;
/** Kaldırımın yerini tutan döşenmiş alan: küçük meydan ya da ilçe girişindeki alanlar */
export const meydancikta = (D: Dunya, x: number, z: number) => kucukMeydanda(D, x, z) || giriste(D, x, z) || aptAlani(D, x, z) || benzinde(D, x, z);
export function kucukMeydanda(D: Dunya, x: number, z: number) {
  if (z < Z0 || z > Z1 || x > 27 || x < -8) return false; const r = meydancikYolu(D); if (!r) return false;
  if (z > 44.3) return x > 20.6 && x < doguSinir(z); const k = kenar(r, z); return !!k && x > k.x && x < doguSinir(z);
}

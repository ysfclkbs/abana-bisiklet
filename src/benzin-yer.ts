// Kavşağın yanındaki akaryakıt istasyonunun yeri. Yol kenarlarına ve komşu binalara göre hesaplanır; yol ya da bina düzenlenince alan kendiliğinden uyar, sığmazsa ya da yol silinirse istasyon kurulmaz.
// Yerel ölçü: a cadde boyunca doğuya, b caddenin kenarından içeri (metre).
import type { Dunya, Yol } from './tipler';
type N2 = [number, number];
/** kapali: çitli yol kenarı (kaldırım önünde kalır); arka: alt kenarı yolda değil, çitli sınırda biter */
export interface Sutun { a: number; b0: number; b1: number; kapali: boolean; arka: boolean; }
export interface Benzin { yer(a: number, b: number): N2; u: N2; n: N2; l: Sutun[]; /** arka köşenin a değeri, batı bölümünün derinliği */ aW: number; bW: number; /** çitle çevrili sınırlar */ cit: N2[][]; /** fiyat kulesinin adası: orta çizginin iki ucu ve yarı eni */ ada: { p: N2; q: N2; r: number }; H: number | null; k: number[]; }
const CADDE = '-592.8_155.1_-140.2_93.5_200', X0 = -216, Z0 = 128;
/** ilk ve en son sütun, tabanın b'si, arka sınır, komşu binaya pay, çitli yerde yol kenarından içerisi */
const BAS = -23, SON = 30, B = 8, ARKA = 26, PAY = 1.4, ICERI = 2.36;
/** caddeye çıkış ağzı ve köşedeki çitin bittiği yer */
export const AGIZ: N2 = [-13.4, -7.4], KOSE = 15;
const YUZ = .066;
const yolda = (D: Dunya, x: number, z: number) => { const gec: Yol[] = []; for (let e = 0; e < 4; e++) { const q = D.roadIdx.near(x, z, 6, a => a.r.w > 2 && !gec.includes(a.r)); if (!q) return false; if (q.d < q.ref.r.w / 2) return true; gec.push(q.ref.r); } return false; };
const uzak = (D: Dunya, [x, z]: N2, [dx, dz]: N2, en: number) => { let a = 0; for (let s = .2; s <= en; s += .2) { if (yolda(D, x + dx * s, z + dz * s)) { let b = s; for (let i = 0; i < 5; i++) { const m = (a + b) / 2; yolda(D, x + dx * m, z + dz * m) ? b = m : a = m; } return a; } a = s; } return en; };

function kur(D: Dunya): Benzin | null {
  const r = D.roads.find(r => r.key === CADDE); if (!r) return null; let d = 1e9, P: N2 = [0, 0], u: N2 = [1, 0];
  for (let i = 0; i + 3 < r.p.length; i += 2) { const x = r.p[i], z = r.p[i + 1], dx = r.p[i + 2] - x, dz = r.p[i + 3] - z, L = Math.hypot(dx, dz) || 1, t = Math.min(1, Math.max(0, ((X0 - x) * dx + (Z0 - z) * dz) / L / L)), e = Math.hypot(x + dx * t - X0, z + dz * t - Z0); if (e < d) { d = e; P = [x + dx * t, z + dz * t]; u = dx > 0 ? [dx / L, dz / L] : [-dx / L, -dz / L]; } }
  const n: N2 = [-u[1], u[0]], w = r.w / 2; if (d > 30 || d < w || (X0 - P[0]) * n[0] + (Z0 - P[1]) * n[1] < 0) return null;
  const yer = (a: number, b: number): N2 => [P[0] + u[0] * a + n[0] * (w + b), P[1] + u[1] * a + n[1] * (w + b)], ters: N2 = [-n[0], -n[1]], ev = D.blds.filter(q => { for (let i = 0; i < q.p.length; i += 2) if (Math.hypot(q.p[i] - X0, q.p[i + 1] - Z0) < 60) return true; return false; });
  /** komşu binaların duvarına PAY'dan yakın mı */
  const dar = (a: number, b: number) => { const [x, z] = yer(a, b); return !!D.bIdx.at(x, z) || ev.some(({ p }) => { for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], t = Math.min(1, Math.max(0, ((x - p[i]) * dx + (z - p[i + 1]) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - p[i] - dx * t, z - p[i + 1] - dz * t) < PAY) return true; } return false; }); };
  const bos = (a: number, b: number) => { for (let q = 2; q <= b; q += .4) if (dar(a, q)) return false; return !dar(a, b); };
  let bas = BAS, bW = ARKA, aW = KOSE; while (bas < AGIZ[0] - 7 && !bos(bas, B + 1.4)) bas += .25; while (aW > bas && bos(aW - .1, ARKA)) aW -= .1; for (let a = bas; a < aW; a += .25) while (bW > B && !bos(a, bW)) bW -= .1; if (bW < 10.3 || aW > -7 || !bos(bas, bW)) return null;
  const S = new Set<number>([bas, aW - .01, aW, AGIZ[0], AGIZ[0] + .01, AGIZ[1] - .01, AGIZ[1], KOSE, KOSE + .01]); for (let a = Math.ceil(bas * 2) / 2; a < SON; a += a < 12 ? .5 : a < 18 ? .25 : .1) if (![...S].some(q => Math.abs(q - a) < .08)) S.add(a);
  const l: Sutun[] = []; for (const a of [...S].sort((a, b) => a - b)) {
    const t = B + Math.max(0, a - KOSE) * 1.4; if (yolda(D, ...yer(a, t))) break; const kapali = a <= AGIZ[0] || a >= AGIZ[1] && a <= KOSE, son = a < aW ? bW : ARKA, e = uzak(D, yer(a, t), n, son - t), b0 = t - uzak(D, yer(a, t), ters, 20) + (kapali ? ICERI : 0); l.push({ a, b0, b1: t + e, kapali, arka: e > son - t - .01 });
  }
  const s = l[l.length - 1]; if (!s || s.a < KOSE + 3 || s.a > SON - 1) return null;
  const kuzey = (f: (q: Sutun) => boolean) => l.filter(q => q.kapali && f(q)).map(q => yer(q.a, q.b0 + .06)), dogu = l.filter(q => q.arka && q.a >= aW), I = .06;
  const cit = [[...kuzey(q => q.a <= AGIZ[0])].reverse().concat([yer(bas + I, l[0].b0 + I), yer(bas + I, bW - I), yer(aW + I, bW - I), yer(aW + I, ARKA - I), yer(dogu[dogu.length - 1].a, ARKA - I)]), kuzey(q => q.a >= AGIZ[1])];
  const kiyi = (b: number): N2 => { const p = yer(4, b), e = uzak(D, p, u, 30); return [p[0] + u[0] * (e - 2.1), p[1] + u[1] * (e - 2.1)]; }, ada = { p: kiyi(14.9), q: kiyi(19.6), r: 1.4 };
  const k = l.flatMap(q => [yer(q.a, q.b0), yer(q.a, q.b1)]); return { yer, u, n, l, aW, bW, cit, ada, H: null, k: [Math.min(...k.map(p => p[0])), Math.min(...k.map(p => p[1])), Math.max(...k.map(p => p[0])), Math.max(...k.map(p => p[1]))] };
}
let hazir: { idx: any; q: Benzin | null } | null = null;
/** Yol dizini her kurulduğunda bir kez hesaplanır */
export const benzinAl = (D: Dunya) => { if (hazir?.idx !== D.roadIdx) hazir = { idx: D.roadIdx, q: kur(D) }; return hazir.q; };
const disi = (x: number, z: number) => x < -262 || x > -178 || z < 100 || z > 162;
/** (x,z)'nin sınırlara uzaklığı; alanın dışındaysa null. pay: açık ağızlarda yolun içine sayılan yer */
const bak = (g: Benzin, x: number, z: number, pay = 0) => {
  if (x < g.k[0] - pay || z < g.k[1] - pay || x > g.k[2] + pay || z > g.k[3] + pay) return null; const [ox, oz] = g.yer(0, 0), l = g.l, sag = l[l.length - 1].a, A = (x - ox) * g.u[0] + (z - oz) * g.u[1], a = A < sag + pay ? Math.min(A, sag) : A, b = (x - ox) * g.n[0] + (z - oz) * g.n[1]; if (a < l[0].a || a > sag) return null;
  let i = 0, j = l.length - 1; while (j - i > 1) { const m = (i + j) >> 1; l[m].a <= a ? i = m : j = m; } const p = l[i], q = l[j], t = (a - p.a) / (q.a - p.a || 1), b0 = p.b0 + (q.b0 - p.b0) * t, b1 = p.b1 + (q.b1 - p.b1) * t; const kapali = p.kapali && q.kapali, arka = p.arka && q.arka; return b < b0 - (kapali ? 0 : pay) || b > b1 + (arka ? 0 : pay) ? null : { b0: b - b0, b1: b1 - b, kapali, arka };
};
/** Kendi zemini olan, kaldırım, ot ve ağaç konmayan yer */
export const benzinde = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return false; const g = benzinAl(D); return !!g && !!bak(g, x, z, .5); };
/** Beton yüzün arazi üstündeki yüksekliği: çukur yerler caddenin düzeyine dolar, açık ağızlarda yolla birleşir */
export const benzinKot = (D: Dunya, x: number, z: number) => {
  if (disi(x, z)) return 0; const g = benzinAl(D), s = g && bak(g, x, z); if (!g || !s) return 0; if (g.H == null) { const p = g.yer(0, .2); g.H = D.G.at(p[0], p[1]); }
  return YUZ + Math.min(Math.max(0, g.H - D.G.at(x, z)), Math.min(s.kapali ? 9 : s.b0, s.arka ? 9 : s.b1) * .07);
};
/** İstasyonda duran araçlar: [x, z, yön, renk, 0 otomobil / 1 ticari, kesin renk] (giris-yer.ts girisParklari ile aynı biçim) */
export const benzinParklari = (D: Dunya): number[][] => { const g = benzinAl(D); if (!g) return []; const h = Math.atan2(-g.u[0], -g.u[1]), c = (a: number, b: number, ry: number, ...o: number[]) => [...g.yer(a, b), ry, ...o]; return [c(-4.4, 13.7, h, 1, 0, 0xd9a21a), c(-7.1, 21.6, Math.atan2(-g.n[0], -g.n[1]), 2, 0, 0xe9e8e4)]; };

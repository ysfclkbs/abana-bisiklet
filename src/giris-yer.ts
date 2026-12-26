// İlçe girişindeki döşenmiş alanların sınırı: müze binasının yanındaki taksi alanı ve karşısındaki köşe binanın çevresi.
// Yollara, binalara ve istinat duvarına göre hesaplanır; biri düzenlenince alan kendiliğinden ona uyar.
import type { Bina, Dunya, Yol } from './tipler';
import { KOT } from './meydancik-yer';
import { tabanBul } from './taban';
type N2 = [number, number];
/** ic: bina ya da duvar kenarı, dis: karşısındaki yol kenarı (aynı sırada) */
export interface Alan { ic: N2[]; dis: N2[]; x0: number; x1: number; z0: number; z1: number; }
export interface Giris { taksi?: Alan; /** köşe binanın iki yan duvarı boyunca dar kaldırım */ kose: Alan[]; /** köşe binanın önünde yola katılan, yolla aynı düzeyde asfalt yer */ yol?: Alan; /** istinat duvarının arkasındaki üst yol */ teras?: Alan; /** duvarı izleyen kaldırımlar */ serit: Serit[]; /** iki apartmanın önü: dükkân kaldırımı ve otopark cebi */ cep?: Cep; /** köşedeki üçgen beton arsa */ arsa?: Alan; /** ilçe girişindeki köşe kaldırımı */ gir?: Alan; /** eski evlerin önündeki düz kaldırım ve önünde yola katılan yer */ onk?: { kaldirim: Alan; yol: Alan }; }
/** Yolun kenarını değil dükkânların duvarını izleyen kaldırım. l: bordürün yeri, duvara doğru yön ve genişlik; yol: bordürle eski yol kenarı arasında yola katılan yer; tum: duvardan yola kadar bütün alan */
export interface Serit { l: { x: number; z: number; nx: number; nz: number; w: number }[]; yol: Alan; tum: Alan; }
/** Bina, sırayla duvarları (köşe dizisindeki yeri) ve ilk duvarda başlangıç, son duvarda bitiş metresi (eksi: duvarın sonundan) */
const SERIT: { bina: string; kenar: number[]; t0: number; t1: number }[] = [{ bina: '1.1_59.2', kenar: [8, 10, 12], t0: -4, t1: 6.5 }, { bina: 'n25', kenar: [6], t0: 37, t1: 51 }];
/** Dükkân kaldırımı. s: apartman duvarı boyunca metre, en: duvardan yola, kal: bordürün duvardan uzaklığı, yw/yd: duvar dibinde ve yol kenarında otoparkın yüksekliği (kaldırım BORD kadar yukarıdadır) */
export interface Sutun { s: number; en: number; kal: number; yw: number; yd: number; }
export interface Cep { l: Sutun[]; o: N2; u: N2; n: N2; /** apartman duvarının başı ve sonu */ L: number; oto: [number, number]; kaldirim: Alan; otopark: Alan; tum: Alan; }
export const ARSA = { bina: '-57.6_50.1', i: 0, t0: -1.8 };
/** eski evlerin önü: x aralığı, ışınların başladığı z ve kaldırımın eni; köşe kaldırımının sokak boyu */
const ONX = [-159, -121.7], ONZ = 78, ONEN = 2.6, GIRBOY = 15.5;
const CEP: { bina: string; i: number }[] = [{ bina: '-107.7_61.1', i: 8 }, { bina: '-57.6_50.1', i: 2 }];
/** dükkân önündeki kaldırımın eni, cebin iki ucundan kalan yer, verev bordürün boyu, bordür yüksekliği */
const DUKKAN = 2.1, CEP0 = 7, CEP1 = 5.6, VEREV = 2.6;
export const BORD = .14;
const MUZE = 'n7', KOSE = 'n24', DUVAR = 'n53', BOY = 38, TERAS = 4.6, YAYA = 1.5, YEL = 28;
/** Yola katılan yerin arazi üstündeki yüksekliği (yolun yüzüyle bir) */
export const YOLKOT = .068;
/** (x,z) bir yolun yüzünde mi */
const yolda = (D: Dunya, x: number, z: number) => { const gec: Yol[] = []; for (let e = 0; e < 4; e++) { const q = D.roadIdx.near(x, z, 6, a => a.r.w > 2 && !gec.includes(a.r)); if (!q) return false; if (q.d < q.ref.r.w / 2) return true; gec.push(q.ref.r); } return false; };
/** (x,z)'den (dx,dz) yönünde ilk yola uzaklık */
const uzak = (D: Dunya, x: number, z: number, dx: number, dz: number, en: number) => { let a = 0; for (let s = .2; s <= en; s += .2) { if (yolda(D, x + dx * s, z + dz * s)) { let b = s; for (let i = 0; i < 5; i++) { const m = (a + b) / 2; yolda(D, x + dx * m, z + dz * m) ? b = m : a = m; } return a; } a = s; } return en; };
const yap = (ic: N2[], dis: N2[]): Alan | undefined => { if (ic.length < 3) return; const l = [...ic, ...dis]; return { ic, dis, x0: Math.min(...l.map(p => p[0])), x1: Math.max(...l.map(p => p[0])), z0: Math.min(...l.map(p => p[1])), z1: Math.max(...l.map(p => p[1])) }; };
const duvarZ = (k: number[], x: number) => { for (let i = 0; i + 3 < k.length; i += 2) if ((x - k[i]) * (x - k[i + 2]) <= 0 && k[i] !== k[i + 2]) return k[i + 1] + (k[i + 3] - k[i + 1]) * (x - k[i]) / (k[i + 2] - k[i]); return null; };
function seritKur(D: Dunya, { bina, kenar, t0, t1 }: typeof SERIT[0]): Serit | undefined {
  const p = D.blds.find(b => b.key === bina)?.p; if (!p || p.length <= Math.max(...kenar)) return; const n = p.length, ic: N2[] = [], y: N2[] = []; let on: number | null = null;
  kenar.forEach((i, k) => {
    const ax = p[i], az = p[i + 1], dx = p[(i + 2) % n] - ax, dz = p[(i + 3) % n] - az, L = Math.hypot(dx, dz) || 1, ny: N2 = [dz / L * D.yon, -dx / L * D.yon], h = Math.atan2(ny[1], ny[0]), kes = (t: number) => Math.min(L, Math.max(0, t < 0 ? L + t : t)), a = k ? 0 : kes(t0), e = k === kenar.length - 1 ? kes(t1) : L, N = Math.max(1, Math.ceil((e - a) / .5));
    if (on != null) { let f = h - on; f -= Math.round(f / 2 / Math.PI) * 2 * Math.PI; const m = Math.ceil(Math.abs(f) / .12); for (let q = 1; q < m; q++) { ic.push([ax, az]); y.push([Math.cos(on + f * q / m), Math.sin(on + f * q / m)]); } }
    for (let q = 0; q <= N; q++) { const t = (a + (e - a) * q / N) / L; ic.push([ax + dx * t, az + dz * t]); y.push(ny); } on = h;
  });
  // bordür iki uçta eski yerindedir, arada duvara koşut (ya da düz çizgide) ilerler; hiçbir yerde yola taşmaz
  const d = ic.map((q, i) => uzak(D, q[0], q[1], y[i][0], y[i][1], 14)), M = d.length - 1, git = (i: number, u: number): N2 => [ic[i][0] + y[i][0] * u, ic[i][1] + y[i][1] * u], boy = [0]; for (let i = 1; i <= M; i++) boy.push(boy[i - 1] + Math.hypot(ic[i][0] - ic[i - 1][0], ic[i][1] - ic[i - 1][1]) + Math.hypot(y[i][0] - y[i - 1][0], y[i][1] - y[i - 1][1]));
  const e = d.map((v, i) => Math.min(v, d[0] + (d[M] - d[0]) * boy[i] / boy[M])), kir = e.map((v, i) => git(i, v)), yol = yap(kir, d.map((v, i) => git(i, v))), tum = yap(ic, d.map((v, i) => git(i, v)));
  return yol && tum && { l: kir.map(([x, z], i) => ({ x, z, nx: -y[i][0], nz: -y[i][1], w: Math.max(.5, Math.min(1.5, e[i] - .04)) })), yol, tum };
}
/** Duvarın dıştan bakınca başlangıcı, yönü, dışı ve boyu */
export function duvarAl(D: Dunya, bina: string, i: number) { const b = D.blds.find(b => b.key === bina), p = b?.p; if (!b || !p || p.length <= i) return null; const j = (i + 2) % p.length, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], L = Math.hypot(dx, dz) || 1; return { b, a: [p[i], p[i + 1]] as N2, e: [p[j], p[j + 1]] as N2, u: [dx / L, dz / L] as N2, n: [dz / L * D.yon!, -dx / L * D.yon!] as N2, L }; }
function cepKur(D: Dunya): Cep | undefined {
  const [B, A] = CEP.map(c => duvarAl(D, c.bina, c.i)); if (!A || !B) return; const o = B.e, son = A.a, L = Math.hypot(son[0] - o[0], son[1] - o[1]), u: N2 = [(son[0] - o[0]) / L, (son[1] - o[1]) / L], n: N2 = u[0] * A.n[1] - u[1] * A.n[0] > 0 ? [-u[1], u[0]] : [u[1], -u[0]];
  if (L > 90 || u[0] * -A.u[0] + u[1] * -A.u[1] < .99 || u[0] * -B.u[0] + u[1] * -B.u[1] < .99) return; const lb = B.L, tb = tabanBul(D, B.b) - .02, ta = tabanBul(D, A.b) - .02;
  // duvar çizgisi: iki binanın yüzü, uçlarda kendi doğrultusunda uzar
  const w = (s: number): N2 => { const d = s < lb ? B : A, x = o[0] + u[0] * s, z = o[1] + u[1] * s, m = -((x - d.a[0]) * d.n[0] + (z - d.a[1]) * d.n[1]) / (n[0] * d.n[0] + n[1] * d.n[1]); return [x + n[0] * m, z + n[1] * m]; };
  let s0 = 0, s1 = L; while (s0 > -5 && !yolda(D, ...w(s0 - .1))) s0 -= .1; while (s1 < L + 16 && !yolda(D, ...w(s1 + .1))) s1 += .1;
  const c0 = CEP0, c1 = L - CEP1, S = new Set<number>([s0, 0, c0, c0 + VEREV, lb, c1 - VEREV, c1, L, s1]); for (let s = Math.ceil(s0 * 2) / 2; s < s1; s += .5) if (![...S].some(q => Math.abs(q - s) < .12)) S.add(s);
  const l: Sutun[] = [], ic: N2[] = [], dis: N2[] = [], ara: N2[] = [], g = (p: N2) => D.G.at(p[0], p[1]) + YOLKOT;
  for (const s of [...S].sort((a, b) => a - b)) {
    const p = w(s), en = Math.max(.05, uzak(D, p[0], p[1], n[0], n[1], 14)), q: N2 = [p[0] + n[0] * en, p[1] + n[1] * en], v = Math.min(Math.max(0, (s - c0) / VEREV), Math.max(0, (c1 - s) / VEREV), 1), kal = en + (Math.min(en, DUKKAN) - en) * v;
    const f = (a: number, b: number, t: number) => a + (b - a) * t, duz = s <= 0 ? f(tb - BORD, g(w(s0)) - BORD * .6, s / (s0 || 1)) : s < lb - 9 ? tb - BORD : s < lb ? f(tb, ta, (s - lb + 9) / 9) - BORD : s <= L ? ta - BORD : f(ta - BORD, g(w(s1)), (s - L) / (s1 - L || 1));
    l.push({ s, en, kal, yw: duz, yd: g(q) - (s < 0 ? BORD * .6 * s / (s0 || 1) : 0) }); ic.push(p); dis.push(q); ara.push([p[0] + n[0] * kal, p[1] + n[1] * kal]);
  }
  const kaldirim = yap(ic, ara), otopark = yap(ara, dis), tum = yap(ic, dis); return kaldirim && otopark && tum && { l, o, u, n, L, oto: [c0 + VEREV, c1 - VEREV], kaldirim, otopark, tum };
}
/** Duvarın önünden karşısındaki yola kadar bütün yer */
function arsaKur(D: Dunya): Alan | undefined {
  const d = duvarAl(D, ARSA.bina, ARSA.i); if (!d || d.L > 30) return; const ic: N2[] = [], dis: N2[] = [], N = Math.ceil((d.L - ARSA.t0) / .5); for (let i = 0; i <= N; i++) { const t = ARSA.t0 + (d.L - ARSA.t0) * i / N, p: N2 = [d.a[0] + d.u[0] * t, d.a[1] + d.u[1] * t]; if (yolda(D, p[0], p[1])) continue; const en = uzak(D, p[0] + d.n[0] * .05, p[1] + d.n[1] * .05, d.n[0], d.n[1], 26) + .05; ic.push(p); dis.push([p[0] + d.n[0] * en, p[1] + d.n[1] * en]); } return yap(ic, dis);
}
/** i. sütunda duvardan d metre ötede otopark düzleminin yüksekliği (kaldırım BORD kadar yukarıdadır) */
export const cepDuz = (D: Dunya, c: Cep, i: number, d: number) => { const q = c.l[i], p = c.tum.ic[i]; return Math.max(q.yw + (q.yd - q.yw) * Math.min(1, d / q.en), D.G.at(p[0] + c.n[0] * d, p[1] + c.n[1] * d) + .03); };
/** Beton duvarın ucundan sokağa dönen köşe: iç kenar düz iner, ışınlar sokaktan caddeye döner */
function girKur(D: Dunya): Alan | undefined {
  const c = D.citler?.find(c => c.key === DUVAR); if (!c) return; const X = c.kp[0] - .1, Z = c.kp[1] + .1, q = D.roadIdx.near(X - 5, Z + GIRBOY, 14, a => a.r.w > 2); if (!q || X > -120) return; const L = Math.hypot(q.dx, q.dz) || 1, y = Math.sign((X - q.x) * -q.dz + (Z + GIRBOY - q.z) * q.dx) || 1, e = q.ref.r.w / 2 + 2.2, x0 = q.x - q.dz / L * y * e, z0 = q.z + q.dx / L * y * e, ic: N2[] = [], dis: N2[] = [], N = 34;
  for (let i = 0; i <= N; i++) { const t = i / N, x = x0 + (X - x0) * t, z = z0 + (Z - z0) * t, a = Math.PI + Math.PI / 2 * Math.min(1, Math.max(0, (t - .5) / .5)), dx = Math.cos(a), dz = Math.sin(a), en = uzak(D, x, z, dx, dz, 9); if (en >= 8.9) return; ic.push([x, z]); dis.push([x + dx * en, z + dz * en]); } return yap(ic, dis);
}
/** Eski evlerin önü: yolun dişli kenarı yerine yumuşak bir bordür çizgisi */
function onKur(D: Dunya): Giris['onk'] {
  const [x0, x1] = ONX, N = Math.round((x1 - x0) / .6), k: number[] = []; for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N, z = ONZ; k.push(z + uzak(D, x, z, 0, 1, 16)); if (k[i] > z + 15.9 || k[i] < z + .3) return; }
  const R = 15, y = k.map((v, i) => { const a = Math.max(0, i - R), b = Math.min(N, i + R), r = Math.min(i - a, b - i); let s = 0; for (let q = i - r; q <= i + r; q++) s += k[q]; return Math.min(v, s / (2 * r + 1)); }), X = (i: number) => x0 + (x1 - x0) * i / N;
  const en = y.map((v, i) => { let w = 0; while (w < ONEN && !D.bIdx.at(X(i), v - w - .1)) w += .1; return Math.max(.4, w); }), ic = y.map((v, i): N2 => [X(i), v - en[i]]), kir = y.map((v, i): N2 => [X(i), v]), kaldirim = yap(ic, kir), yol = yap(kir, k.map((v, i): N2 => [X(i), v])); return kaldirim && yol && { kaldirim, yol };
}
/** (x,z) dükkân kaldırımı ya da otoparktaysa yüzünün yüksekliği */
export function cepY(D: Dunya, x: number, z: number, c = girisAlan(D).cep): number | null {
  if (!c || !icinde(c.tum, x, z)) return null; const { l, o, u } = c, s = (x - o[0]) * u[0] + (z - o[1]) * u[1]; let i = 0, j = l.length - 1; while (j - i > 1) { const m = i + j >> 1; l[m].s > s ? j = m : i = m; }
  const a = l[i], b = l[j], t = Math.min(1, Math.max(0, (s - a.s) / (b.s - a.s || 1))), f = (k: 'en' | 'kal' | 'yw' | 'yd') => a[k] + (b[k] - a[k]) * t, P = c.tum.ic[i], Q = c.tum.ic[j], wx = P[0] + (Q[0] - P[0]) * t, wz = P[1] + (Q[1] - P[1]) * t, d = (x - wx) * c.n[0] + (z - wz) * c.n[1], en = f('en'), v = Math.min(1, Math.max(0, d / en));
  return Math.max(f('yw') + (f('yd') - f('yw')) * v, D.G.at(x, z) + .03) + (d <= f('kal') ? BORD : 0);
}
/** Beton duvarın arkasındaki yamaç yoldan hemen sonra dikleşir */
function yamacDik(D: Dunya) {
  const c = D.citler?.find(c => c.key === DUVAR), { G } = D, H = G.data as Float32Array; if (!c || c.kp[0] > -120) return; const f = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, yeni: [number, number][] = [];
  for (let j = Math.ceil((95 - G.z0) / G.step); G.z0 + j * G.step < 190; j++) for (let i = Math.ceil((-142 - G.x0) / G.step); G.x0 + i * G.step < -100; i++) {
    const x = G.x0 + i * G.step, z = G.z0 + j * G.step, w = duvarZ(c.kp, x), q = D.roadIdx.near(x, z, 90, a => a.r.w > 2), d = Math.min(w == null ? 99 : z - w - 1, q ? q.d - q.ref.r.w / 2 - 3 : 99); if (d <= 0 || w == null && z < c.kp[1]) continue;
    // yolun hemen yanındaki köşeler yolla bir düzeye iner, arkadakiler yükselir: yamaç yolu kaldırmaz
    const sol = 1 - f(-114, -101, x), k = j * G.nx + i, y = d < 5.5 && q ? Math.min(0, G.at(q.x, q.z) + .25 - H[k]) : (1.4 + Math.min(4, (d - 5.5) * .5)) * (1 - f(28, 75, d)); yeni.push([k, y * sol]);
  }
  for (const [k, e] of yeni) { H[k] += e; if (D.araziAsil) D.araziAsil[k] += e; }
}
/** Yükleme sırasında bir kez: apartmanların önündeki sırt, döşemenin altına iner. Binaların tabanı eski yerinde kalır */
export function zeminDuzelt(D: Dunya) {
  yamacDik(D);
  const c = girisAlan(D).cep; if (!c) return; for (const { bina } of CEP) { const b = D.blds.find(b => b.key === bina); if (b) b.sabitT = tabanBul(D, b); }
  const { G } = D, H = G.data as Float32Array, ilk = new Map<number, number>(); for (let tur = 0; tur < 12; tur++) for (let i = 0; i < c.l.length; i++) { const q = c.l[i], p = c.tum.ic[i]; for (let v = 0; v <= .9; v += .1) { const x = p[0] + c.n[0] * q.en * v, z = p[1] + c.n[1] * q.en * v, f = G.at(x, z) - (q.yw + (q.yd - q.yw) * v - .02); if (f <= 0) continue; const a = Math.round((x - G.x0) / G.step), b = Math.round((z - G.z0) / G.step), k = b * G.nx + a; if (!ilk.has(k)) ilk.set(k, H[k]); H[k] -= f * .6; } }
  if (D.araziAsil) for (const [k, y] of ilk) D.araziAsil[k] += H[k] - y; son = null;
}
function kur(D: Dunya): Giris {
  const g: Giris = { kose: [], serit: SERIT.map(s => seritKur(D, s)).filter(s => !!s), cep: cepKur(D), arsa: arsaKur(D), gir: girKur(D), onk: onKur(D) }, m = D.blds.find(b => b.key === MUZE), b = D.blds.find(b => b.key === KOSE), c = D.citler?.find(c => c.key === DUVAR);
  if (m && c && m.p.length === 8) {
    const [wx, wz, ex, ez, , , bx] = m.p, ic: N2[] = [], d: number[] = [], ek = (x: number, z: number) => { ic.push([x, z]); d.push(uzak(D, x, z - .1, 0, -1, 26)); }, X0 = wx - BOY; for (let x = X0; x < wx - .3; x += .8) { const z = duvarZ(c.kp, x); if (z != null) ek(x, z - .15); }
    const z = duvarZ(c.kp, Math.min(wx, bx) - .03); if (z != null && ic.length) { ek(Math.min(wx, bx) - .03, z - .15); const n = Math.ceil((ex - wx) / .8); for (let i = 0; i <= n; i++) ek(wx + (ex - wx) * i / n, wz + (ez - wz) * i / n); g.taksi = yap(ic, ic.map((p, i) => [p[0], p[1] - d[i]])); }
    const A: N2[] = [], B: N2[] = []; for (let x = X0; x <= Math.min(wx, bx) + .01; x += 2) { const z = duvarZ(c.kp, x); if (z != null) { A.push([x, z]); B.push([x, z + TERAS]); } } { const x = Math.min(wx, bx) - .02, z = duvarZ(c.kp, x); if (z != null) { A.push([x, z]); B.push([x, z + TERAS]); } } g.teras = yap(A, B);
  }
  if (b && b.p.length === 8) { // i2, i0 ve i6 duvarlarının önü: köşelerde yelpaze gibi döner
    const p = b.p, K: N2[] = [[p[4], p[5]], [p[2], p[3]], [p[0], p[1]], [p[6], p[7]]], ic: N2[] = [], y: N2[] = [], son: number[] = [], kenarda: number[] = []; let on: number | null = null;
    for (let i = 0; i < 3; i++) { const [a, e] = [K[i], K[i + 1]], L = Math.hypot(e[0] - a[0], e[1] - a[1]), nx = (a[1] - e[1]) / L, nz = (e[0] - a[0]) / L, h = Math.atan2(nz, nx); if (on != null) { let f = h - on; if (f > Math.PI) f -= 2 * Math.PI; if (f < -Math.PI) f += 2 * Math.PI; for (let q = 1; q < YEL; q++) { ic.push([a[0], a[1]]); y.push([Math.cos(on + f * q / YEL), Math.sin(on + f * q / YEL)]); kenarda.push(0); } } const n = Math.max(2, Math.round(L / .7)); for (let q = 0; q <= n; q++) { ic.push([a[0] + (e[0] - a[0]) * q / n, a[1] + (e[1] - a[1]) * q / n]); y.push([nx, nz]); kenarda.push([1, 0, 2][i]); } on = h; }
    ic.forEach((q, i) => son.push(uzak(D, q[0], q[1], y[i][0], y[i][1], 13))); const git = (i: number, d: number): N2 => [ic[i][0] + y[i][0] * d, ic[i][1] + y[i][1] * d], en = son.map((d, i) => kenarda[i] ? Math.min(d, YAYA) : 0);
    for (const k of [1, 2]) { const l = ic.map((_, i) => i).filter(i => kenarda[i] === k), a = yap(l.map(i => ic[i]), l.map(i => git(i, en[i]))); if (a) g.kose.push(a); } g.yol = yap(ic.map((_, i) => git(i, en[i])), ic.map((_, i) => git(i, son[i])));
  } return g;
}
let son: { idx: any; g: Giris } | null = null;
/** Alanlar yol dizini her kurulduğunda bir kez hesaplanır */
export const girisAlan = (D: Dunya): Giris => { if (son?.idx !== D.roadIdx) { son = { idx: D.roadIdx, g: { kose: [], serit: [] } }; son.g = kur(D); } return son.g; };
const icinde = (a: Alan | undefined, x: number, z: number) => { if (!a || x < a.x0 || x > a.x1 || z < a.z0 || z > a.z1) return false; let v = false; const n = a.ic.length, N = 2 * n, P = (i: number) => i < n ? a.ic[i] : a.dis[N - 1 - i]; for (let i = 0, j = N - 1; i < N; j = i++) { const p = P(i), q = P(j); if (p[1] > z !== q[1] > z && x < (q[0] - p[0]) * (z - p[1]) / (q[1] - p[1]) + p[0]) v = !v; } return v; };
const yolYeri = (g: Giris, x: number, z: number) => icinde(g.yol, x, z) || g.serit.some(s => icinde(s.yol, x, z)) || icinde(g.cep?.otopark, x, z) || icinde(g.onk?.yol, x, z), kosede = (g: Giris, x: number, z: number) => g.kose.some(a => icinde(a, x, z)) || icinde(g.gir, x, z) || icinde(g.onk?.kaldirim, x, z), disi = (x: number, z: number) => x < -160 || x > 30 || z < 30 || z > 120;
/** Yola katılan yerde mi: köşe binanın önü ya da duvarı izleyen kaldırımla yol arası */
export const girisYol = (D: Dunya, x: number, z: number) => !disi(x, z) && yolYeri(girisAlan(D), x, z);
/** Döşenmiş alanda mı; ust: duvarın arkasındaki üst yol da sayılır (ağaçlar için) */
export const giriste = (D: Dunya, x: number, z: number, ust = false) => { if (x < -160 || x > 30 || z < 30 || z > 120 && !ust) return false; const g = girisAlan(D); return icinde(g.taksi, x, z) || kosede(g, x, z) || icinde(g.yol, x, z) || g.serit.some(s => icinde(s.tum, x, z)) || icinde(g.cep?.tum, x, z) || icinde(g.arsa, x, z) || ust && icinde(g.teras, x, z); };
export const girisKot = (D: Dunya, x: number, z: number) => { if (disi(x, z)) return 0; const g = girisAlan(D), c = g.cep && cepY(D, x, z, g.cep); if (c != null) return c - D.G.at(x, z); return icinde(g.arsa, x, z) ? YOLKOT : icinde(g.taksi, x, z) || kosede(g, x, z) ? KOT : yolYeri(g, x, z) ? YOLKOT : 0; };
/** Alanlarda duran araçlar: [x, z, yön, renk, 0 otomobil / 1 ticari / 2 minibüs, kesin renk] */
export function girisParklari(D: Dunya): number[][] {
  const g = girisAlan(D), l: number[][] = [], SARI = 0xf2b90c, m = D.blds.find(b => b.key === MUZE);
  if (g.taksi && m) { const wx = m.p[0], wz = m.p[1], k = (g.taksi.ic as N2[]).filter(p => p[0] < wx - .02), z = (x: number) => k.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a)[1]; l.push([wx - 4.1, wz + 4.6, Math.PI - .25, 5, 0, SARI], [wx - 10.6, z(wx - 10.6) - 3.4, Math.PI + .3, 5, 0, SARI], [wx - 16.2, z(wx - 16.2) - 3.1, Math.PI - .04, 5, 0, SARI], [wx - 23, z(wx - 23) - 1.7, -Math.PI / 2 - .05, 5, 1, SARI]); }
  const b = D.blds.find(b => b.key === KOSE); if (g.yol && b) { const p = b.p, L = Math.hypot(p[2] - p[0], p[3] - p[1]), dx = (p[2] - p[0]) / L, dz = (p[3] - p[1]) / L, nx = dz, nz = -dx, h = Math.atan2(dx, dz); for (const [u, v, a] of MINI) { const q: N2 = [p[0] + dx * u + nx * v, p[1] + dz * u + nz * v]; l.push([q[0], q[1], h + a, 0, 2]); } }
  // apartmanların önündeki cep: burnu dükkânlara dönük, verev duran araçlar; köşeye yakın minibüs yola koşut
  if (g.cep) { const { l: k, o, u, n, oto: [a, e] } = g.cep, yan = (s: number, v: number): N2 => { let i = 0; while (i + 1 < k.length && k[i + 1].s < s) i++; const p = g.cep!.tum.ic[i], q = k[i], d = q.kal + (q.en - q.kal) * v; return [p[0] + u[0] * (s - q.s) + n[0] * d, p[1] + u[1] * (s - q.s) + n[1] * d]; }; for (const [s, tur, renk, boya] of CEPTE) { if (s > e - a - 1.5) continue; const [x, z] = yan(a + s, .5), f = .74; l.push([x, z, Math.atan2(-n[0] * Math.cos(f) - u[0] * Math.sin(f), -n[1] * Math.cos(f) - u[1] * Math.sin(f)), renk, tur, boya]); } const [x, z] = yan(e - 1.6, .42); l.push([x, z, Math.atan2(-u[0], -u[1]), 0, 2, 0x9a9c9d]); }
  if (g.arsa) { const d = duvarAl(D, ARSA.bina, ARSA.i); if (d) for (const [x, v, a, tur, boya] of ARSADA) l.push([d.e[0] - d.u[0] * x + d.n[0] * v, d.e[1] - d.u[1] * x + d.n[1] * v, Math.atan2(d.n[0], d.n[1]) + a, 0, tur, boya]); }
  return l;
}
/** cebin başından uzaklık, 0 otomobil / 1 ticari, renk sırası, kesin renk */
const CEPTE: number[][] = [[2, 1, 0, 0xe9e9e6], [5.7, 1, 0, 0x6d5f55], [9.4, 0, 0, 0x1c1d20], [13.1, 0, 0, 0xeceae6], [18.6, 0, 0, 0x27364f], [22.3, 0, 0, 0xb9bcbe]];
/** duvarın solundan uzaklık, duvardan uzaklık, dönüş, tür (3: kamyonet), renk */
const ARSADA: number[][] = [[6.05, 6.6, 0, 3, 0xf1f1ee]];
/** Köşe binanın önünde yan yana, burnu yola dönük iki minibüs: duvarın başından uzaklık, duvardan uzaklık, dönüş */
const MINI: [number, number, number][] = [[5.2, 3.55, Math.PI / 2 + .03], [8.55, 3.6, Math.PI / 2 - .02]];

/** Fotoğraflardaki sarı-beyaz bordürlü, gri taşlı kaldırımların bulunduğu cadde kesimi */
export const sariKaldirim = (x: number, z: number) => x > -235 && x < -48 && z > 70 && z < 128;

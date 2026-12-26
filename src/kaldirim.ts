// Kaldırımlar: pahlı bordür taşı, taş döşeme ve arka kenar taşı tek kesit olarak yol boyunca süpürülür.
// Kavşakta karşılıklı uçlar yuvarlak köşeyle birleşir; birleşecek ucu olmayan kaldırım rampayla yola iner.
import type { Dunya, Yol } from './tipler';
import { Geo, SegIndex, PolyIndex, clamp, lerp } from './geo';
import { sariKaldirim } from './giris-yer';
import { dosenmis as meydancikta } from './kavsak-yer';
// uç, döşenmiş bir alana dayanıyorsa rampa konmaz: ikisi aynı yükseklikte birleşir
/** Kesit: x,z bordürün yola bakan alt kenarı, nx,nz yoldan dışarı, y yol kenarı, yo dış kenar yüksekliği, s yol boyunca metre, w genişlik, h 0-1 yükseklik payı */
interface Kesit { x: number; z: number; nx: number; nz: number; y: number; yo: number; s: number; w: number; h: number; }
interface Uc { k: Kesit; tx: number; tz: number; yon: number; r: Yol; hat: Kesit[]; bas: boolean; bagli?: boolean; }
type Satir = [number, number, number, number | null, number];
const H = .14, RAMPA = 1.1, GENIS = [1.5, 1.15, .85], KARE = 220;

export class Kaldirim {
  private hat: { l: Kesit[]; r: Yol; sd: number; bag: [boolean, boolean] }[] = []; private uc: Uc[] = []; kose: [Kesit[], number[], Yol][] = [];
  private cit = new SegIndex(40);
  constructor(private D: Dunya) { D.kaldirim = new SegIndex(40); D.kose = new PolyIndex(40); for (const c of D.citler || []) this.cit.addLine(c.kp, c); }
  /** İki yolun arasındaki dar şeritte (refüj) çit ya da çalı varsa kaldırım yalnızca onun boyunca sürer: (x,z) çitin ucunu geçtiyse şeridin eni, geçmediyse 0 */
  private refujDisi(x: number, z: number, nx: number, nz: number, r: Yol, kom: (Yol | undefined)[]) {
    // aradan çapraz geçen ya da ucu araya giren yollar atlanır, karşıdaki koşut yol aranır
    const gec: Yol[] = []; let q: any; for (let e = 0; e < 4; e++) { q = this.D.roadIdx.near(x + nx * 1.5, z + nz * 1.5, 9, a => a.r !== r && a.r.w > 2 && a.r !== kom[0] && a.r !== kom[1] && !gec.includes(a.r)); if (!q) return 0; if (Math.abs(q.dx * nx + q.dz * nz) / (Math.hypot(q.dx, q.dz) || 1) <= .3 && Math.abs((q.x - x) * nz - (q.z - z) * nx) < 1) break; gec.push(q.ref.r); q = null; } if (!q) return 0;
    const en = (q.x - x) * nx + (q.z - z) * nz - q.ref.r.w / 2; if (en < .3 || en > 6) return 0; const mx = x + nx * en / 2, mz = z + nz * en / 2, c = this.cit.near(mx, mz, 40, () => true); if (!c) return 0;
    const ex = c.x - mx, ez = c.z - mz; return Math.abs(ex * nx + ez * nz) < en / 2 + .3 && Math.abs(ez * nx - ex * nz) > .4 ? en : 0;
  }
  /** (x,z) r dışında bir yolun yüzünde mi (yol uçları düz biter, ucun ötesi sayılmaz) */
  private yolda(x: number, z: number, r: Yol) {
    const gec: Yol[] = [r]; for (let e = 0; e < 4; e++) { const q = this.D.roadIdx.near(x, z, 6, a => a.r.w > 2 && !gec.includes(a.r)); if (!q) return false; if (q.d < q.ref.r.w / 2 - .05 && Math.abs((x - q.x) * q.dx + (z - q.z) * q.dz) / (Math.hypot(q.dx, q.dz) || 1) < .15) return true; gec.push(q.ref.r); } return false;
  }
  /** (x,z) yol kenarından karşıdaki ilk yola uzaklık; yalnızca çitin ucuyla aynı hizada ve ucundan en çok 12 m ötede, değilse 0 */
  private acikEn(x: number, z: number, nx: number, nz: number, r: Yol) {
    let en = 0; for (let o = .1; o < 6 && !en; o += .2) { if (this.yolda(x + nx * o, z + nz * o, r)) { if (o < .2) return 0; en = o; } } if (!en) return 0;
    const mx = x + nx * en / 2, mz = z + nz * en / 2, c = this.cit.near(mx, mz, 14, () => true); if (!c) return 0; const k = c.ref.kp as number[], n = k.length, son = Math.hypot(k[0] - mx, k[1] - mz) > Math.hypot(k[n - 2] - mx, k[n - 1] - mz), a = son ? n - 2 : 0, b = son ? n - 4 : 2, L = Math.hypot(k[a] - k[b], k[a + 1] - k[b + 1]) || 1, ux = (k[a] - k[b]) / L, uz = (k[a + 1] - k[b + 1]) / L, dx = mx - k[a], dz = mz - k[a + 1], boy = dx * ux + dz * uz;
    return Math.abs(ux * nx + uz * nz) < .3 && boy > -1.5 && boy < 12 && Math.abs(dx * uz - dz * ux) < en / 2 + .6 ? en : 0;
  }
  /** Refüjün çitten sonra açık kalan zemini: her yol kendi yanından karşıdaki yola kadar yüzünü sürdürür (doku yere bağlı olduğundan üst üste gelen iki yüz ayırt edilmez). ver: yol boyunca art arda gelen [x, z, nx, nz, en]; dizi bitince null */
  acik(r: Yol, rows: Satir[], ver: (k: number[] | null) => void) {
    const p = r.p; let l: number[][] = [];
    // iki uçta 1,2 m pay: komşu yolun başladığı yerde ince bir aralık kalmasın
    const bitir = () => { if (l.length > 1) { const uz = (a: number[], b: number[]) => { const L = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [a[0] + (a[0] - b[0]) / L * 1.2, a[1] + (a[1] - b[1]) / L * 1.2, a[2], a[3], a[4]]; }, n = l.length; for (const k of [uz(l[0], l[1]), ...l, uz(l[n - 1], l[n - 2])]) ver(k); ver(null); } l = []; };
    for (const sd of [-1, 1]) { for (let i = 0; i + 1 < rows.length; i++) {
      const A = rows[i], B = rows[i + 1], b = B[2] - A[2]; if (A[3] != null || B[3] != null || !this.cit.near((p[i * 2] + p[i * 2 + 2]) / 2, (p[i * 2 + 1] + p[i * 2 + 3]) / 2, 20 + b / 2, () => true)) { bitir(); continue; }
      const N = Math.max(1, Math.ceil(b / .5)); for (let e = 0; e < N; e++) {
        const f = e / N, mx = lerp(A[0], B[0], f) * sd, mz = lerp(A[1], B[1], f) * sd, L = Math.hypot(mx, mz) || 1, nx = mx / L, nz = mz / L, hw = lerp(A[4], B[4], f), x = lerp(p[i * 2], p[i * 2 + 2], f) + mx * hw, z = lerp(p[i * 2 + 1], p[i * 2 + 3], f) + mz * hw, en = meydancikta(this.D, x + nx * .3, z + nz * .3) ? 0 : this.acikEn(x, z, nx, nz, r);
        if (en) l.push([x, z, nx, nz, en]); else bitir();
      }
    } bitir(); }
  }

  /** r yolunun iki yanına kaldırım arar. p: U dönüşünde köşesi iki kez yazılmış yol, eskol: yolun öbür koluna uzaklık. rows: köşe başına [nx, nz, s, köprü yüksekliği, yarı genişlik], kom: uçlarına eklenen yollar, off: yol yüzünün zeminden yüksekliği */
  yol(r: Yol, rows: Satir[], off: number, town: (i: number) => any, kom: (Yol | undefined)[], p: number[] = r.p, eskol?: (x: number, z: number, i: number) => { d: number } | null) {
    const { D } = this, n = rows.length;
    for (const sd of [-1, 1]) {
      // keskin dönüşün iç yanında kenar geriye katlanır: o parça çizilmez, iki kol köşede birleşir
      const geri = (i: number) => { if (i < 0 || i > n - 2) return false; const A = rows[i], B = rows[i + 1], dx = p[i * 2 + 2] - p[i * 2], dz = p[i * 2 + 3] - p[i * 2 + 1]; if (Math.abs(dx) + Math.abs(dz) < 1e-6) return true; return (dx + (B[0] * B[4] - A[0] * A[4]) * sd) * dx + (dz + (B[1] * B[4] - A[1] * A[4]) * sd) * dz < 0; };
      // t: köşe sırası (kesirli). Yer uygun değilse null
      const kesit = (t: number): Kesit | null => {
        const i = Math.min(n - 2, Math.floor(t)), f = t - i, A = rows[i], B = rows[i + 1], hw = lerp(A[4], B[4], f); if (A[3] != null || B[3] != null || geri(i) || f === 0 && geri(i - 1) || f === 1 && geri(i + 1)) return null;
        const X = lerp(p[i * 2], p[i * 2 + 2], f), Z = lerp(p[i * 2 + 1], p[i * 2 + 3], f), mx = lerp(A[0], B[0], f) * sd, mz = lerp(A[1], B[1], f) * sd, L = Math.hypot(mx, mz) || 1, nx = mx / L, nz = mz / L, x = X + mx * hw, z = Z + mz * hw;
        const kd = D.roadIdx.near(x, z, hw, a => a.r === r); if (kd && kd.d < hw - .08) return null; // kenar yolun öbür kolunun üstüne taşıyor
        const ek = eskol?.(x + nx * .75, z + nz * .75, i); if (ek && ek.d < r.w / 2 + 1.75) return null;
        const q = D.roadIdx.near(x + nx * .75, z + nz * .75, 9, a => a.r !== r && a.r.w > 2 && a.r !== kom[0] && a.r !== kom[1]); if (q) { const c = Math.abs(q.dx * nx + q.dz * nz) / (Math.hypot(q.dx, q.dz) || 1); if (q.d < q.ref.r.w / 2 + (c < .4 ? .85 : 1.75)) return null; }
        if (meydancikta(D, x + nx * .75, z + nz * .75) || this.refujDisi(x, z, nx, nz, r, kom)) return null; const w = GENIS.find(w => !D.bIdx.at(x + nx * w, z + nz * w) && !D.bIdx.at(x + nx * w * .5, z + nz * w * .5)); if (!w) return null;
        const g = (k: number) => { const u = rows[k]; return D.G.at(p[k * 2] + u[0] * sd * u[4], p[k * 2 + 1] + u[1] * sd * u[4]) + off; }, y = lerp(g(i), g(i + 1), f); return { x, z, nx, nz, y, yo: this.dis(x, z, nx, nz, w, y), s: lerp(A[2], B[2], f), w, h: 1 };
      };
      let l: Kesit[] = [], t0 = 0; const bitir = () => { if (l.length > 1 && l[l.length - 1].s - l[0].s > 1.2) this.ekle(l, r, sd); l = []; }, var_ = (i: number) => town(i * 2) && D.G.at(p[i * 2], p[i * 2 + 1]) < 40;
      const sinir = (a: number, b: number) => { const ince = [a, b].some(t => geri(t) || geri(t - 1)) || a > 1 && geri(a - 2) || geri(a + 1) ? 8 : 4; let k = kesit(a)!; for (let q = 0; q < ince; q++) { const m = (a + b) / 2, e = kesit(m); if (e) { a = m; k = e; } else b = m; } return k; }; // a uygun, b değil
      for (let i = 0; i < n; i++) { const k = var_(i) ? kesit(i) : null; if (k) { if (!l.length && i && var_(i - 1)) { const e = sinir(i, i - 1); if (k.s - e.s > .15) l.push(e); } l.push(k); } else if (l.length) { if (var_(i)) { const e = sinir(t0, i); if (e.s - l[l.length - 1].s > .15) l.push(e); } bitir(); } t0 = i; } bitir();
    }
  }
  private dis(x: number, z: number, nx: number, nz: number, w: number, y: number) { return Math.max(y + H + .015, this.D.G.at(x + nx * w, z + nz * w) + .1, this.D.G.at(x + nx * w * .5, z + nz * w * .5) * 2 + .12 - y - H); }
  private ekle(l: Kesit[], r: Yol, sd: number) {
    const e = { l, r, sd, bag: [false, false] as [boolean, boolean] }; this.hat.push(e);
    for (const bas of [true, false]) { const k = bas ? l[0] : l[l.length - 1], o = bas ? l[1] : l[l.length - 2], L = Math.hypot(k.x - o.x, k.z - o.z) || 1, tx = (k.x - o.x) / L, tz = (k.z - o.z) / L; this.uc.push({ k, tx, tz, yon: Math.sign(tx * k.nz - tz * k.nx), r, hat: l, bas }); }
  }
  /** Yol kenarını değil dükkân duvarını izleyen kaldırım (giris-yer.ts); uçları bagla ile yol boyundakilere eklenir */
  serit(l: { x: number; z: number; nx: number; nz: number; w: number }[], off: number) {
    const m = l[l.length >> 1], q = this.D.roadIdx.near(m.x, m.z, 20, a => a.r.k === 'asphalt') || this.D.roadIdx.near(m.x, m.z, 20, a => a.r.w > 2); if (!q) return; let s = 0; const k = l.map((a, i): Kesit => { if (i) s += Math.hypot(a.x - l[i - 1].x, a.z - l[i - 1].z); const y = this.D.G.at(a.x, a.z) + off; return { ...a, y, yo: this.dis(a.x, a.z, a.nx, a.nz, a.w, y), s, h: 1 }; }); this.ekle(k, q.ref.r, 0);
  }
  /** Uçları köşelerde birleştirir, kalan uçlara rampa koyar */
  bagla() {
    const { D, uc } = this, iz = new Map<string, number[]>(), C = 10; uc.forEach((u, i) => { const k = Math.floor(u.k.x / C) + ',' + Math.floor(u.k.z / C); let l = iz.get(k); if (!l) iz.set(k, l = []); l.push(i); }); const aday: [number, number, number][] = [];
    uc.forEach((a, i) => { const X = Math.floor(a.k.x / C), Z = Math.floor(a.k.z / C); for (let e = -1; e < 2; e++) for (let f = -1; f < 2; f++) for (const j of iz.get((X + e) + ',' + (Z + f)) || []) { if (j <= i) continue; const b = uc[j]; if (b.hat === a.hat) continue; const dx = b.k.x - a.k.x, dz = b.k.z - a.k.z, d = Math.hypot(dx, dz); if (d > 9 || a.yon !== -b.yon) continue; if (d > .4 && (a.tx * dx + a.tz * dz < .1 * d || -(b.tx * dx + b.tz * dz) < .1 * d)) continue; aday.push([d, i, j]); } });
    aday.sort((a, b) => a[0] - b[0]); const ek: typeof this.hat = [];
    for (const [d, i, j] of aday) {
      const a = uc[i], b = uc[j]; if (a.bagli || b.bagli) continue; const c = a.tx * b.tz - a.tz * b.tx, dx = b.k.x - a.k.x, dz = b.k.z - a.k.z; let px = (a.k.x + b.k.x) / 2, pz = (a.k.z + b.k.z) / 2, dolgu = false;
      if (Math.abs(c) > .2) { const m = (dx * b.tz - dz * b.tx) / c, q = (dx * a.tz - dz * a.tx) / c; if (m < -.3 || q < -.3 || m > 9 || q > 9) continue; px = a.k.x + a.tx * m; pz = a.k.z + a.tz * m; dolgu = m > .2 && q > .2; }
      const cn = a.k.nx * b.k.nx + a.k.nz * b.k.nz; if (d < .5 && cn < .9 && cn > -.9) { // keskin dönüşün iç köşesi: iki kol açıortayda gönyeli birleşir
        const x = (a.k.x + b.k.x) / 2, z = (a.k.z + b.k.z) / 2, L = Math.hypot(a.k.nx + b.k.nx, a.k.nz + b.k.nz), nx = (a.k.nx + b.k.nx) / L, nz = (a.k.nz + b.k.nz) / L, w0 = Math.min(a.k.w, b.k.w), w = w0 / Math.max(.5, Math.sqrt((1 + cn) / 2)), y = (a.k.y + b.k.y) / 2, yo = this.dis(x, z, nx, nz, w, y);
        for (const u of [a, b]) { const l = u.hat, y1 = u.bas ? 1 : -2; while (l.length > 2) { const k = l.at(y1)!; if ((k.x - x) * -u.tx + (k.z - z) * -u.tz > w0 * 1.1) break; l.splice(u.bas ? 1 : l.length - 2, 1); } Object.assign(u.k, { x, z, nx, nz, y, yo, w }); u.bagli = true; } continue;
      }
      const N = Math.max(1, Math.min(7, Math.round(d / .6))), l: Kesit[] = []; let ok = true;
      for (let e = 0; e <= N && ok; e++) {
        const t = e / N, u = 1 - t, x = u * u * a.k.x + 2 * u * t * px + t * t * b.k.x, z = u * u * a.k.z + 2 * u * t * pz + t * t * b.k.z; let ux = u * (px - a.k.x) + t * (b.k.x - px), uz = u * (pz - a.k.z) + t * (b.k.z - pz); const L = Math.hypot(ux, uz) || 1; ux /= L; uz /= L; const nx = -uz * a.yon, nz = ux * a.yon, w = lerp(a.k.w, b.k.w, t), y = lerp(a.k.y, b.k.y, t);
        if (e && e < N) { const q = D.roadIdx.near(x + nx * .3, z + nz * .3, 8); if ((q && q.d < q.ref.r.w / 2 + .05) || D.bIdx.at(x + nx * w * .8, z + nz * w * .8) || meydancikta(D, x + nx * .5, z + nz * .5)) ok = false; }
        l.push({ x, z, nx, nz, y, yo: this.dis(x, z, nx, nz, w, y), s: a.k.s + d * t * (a.bas ? -1 : 1), w, h: 1 });
      }
      if (!ok) continue; a.bagli = b.bagli = true; if (d < .05) { b.k.x = a.k.x; b.k.z = a.k.z; b.k.yo = a.k.yo = Math.max(a.k.yo, b.k.yo); b.k.w = a.k.w = Math.min(a.k.w, b.k.w); continue; } a.bagli = b.bagli = true; Object.assign(l[0], { nx: a.k.nx, nz: a.k.nz, yo: a.k.yo }); Object.assign(l[N], { nx: b.k.nx, nz: b.k.nz, yo: b.k.yo }); ek.push({ l, r: a.r, sd: 0, bag: [true, true] }); if (dolgu) { const S = ['dirt', 'pave', 'parke', 'asphalt']; this.kose.push([l, [px, pz], S.indexOf(a.r.k!) <= S.indexOf(b.r.k!) ? a.r : b.r]); };
    }
    for (const u of uc) { const e = this.hat.find(h => h.l === u.hat)!; if (u.bagli) e.bag[u.bas ? 0 : 1] = true; }
    for (const e of this.hat) for (const y of [0, 1]) if (!e.bag[y]) { // rampa
      const l = e.l, son = y ? l.length - 1 : 0, ad = y ? -1 : 1, s0 = l[son].s; { const k = l[son], o = l[son + ad], L = Math.hypot(k.x - o.x, k.z - o.z) || 1; if (meydancikta(D, k.x + k.nx * .75 + (k.x - o.x) / L * .9, k.z + k.nz * .75 + (k.z - o.z) / L * .9)) continue; } let i = son + ad; const pay = Math.min(RAMPA, Math.abs(l[l.length - 1].s - l[0].s) * .45); while (l[i + ad] && Math.abs(l[i].s - s0) < pay) { l[i].h = Math.min(l[i].h, Math.abs(l[i].s - s0) / pay); i += ad; }
      const A = l[i - ad], B = l[i], t = (pay - Math.abs(A.s - s0)) / (Math.abs(B.s - A.s) || 1); l[son].h = 0; if (t > .02 && t < .98) { const k = {} as any; for (const q in A) k[q] = lerp((A as any)[q], (B as any)[q], t); k.h = 1; l.splice(y ? i + 1 : i, 0, k); }
    }
    this.hat.push(...ek);
  }
  /** Kaldırım boyunca aralıklı yerler: rögar (çift) ve ızgara (tek) */
  yerler(f: (x: number, y: number, z: number, nx: number, nz: number, yolW: number, r: Yol, no: number) => void) { let no = 0; for (const { l, r, sd } of this.hat) { if (!sd) continue; let son = l[0].s - 14 + (no * 7) % 11; for (const k of l) if (k.h === 1 && k.s - son > 27) { son = k.s; f(k.x, k.y, k.z, k.nx, k.nz, r.w, r, no++); } } }
  /** Bordür ve döşeme örgülerini kare kare biriktirir; yürüme yüksekliği için dizine yazar */
  kur(oluklu: (r: Yol) => boolean) {
    const { D } = this, M = new Map<string, [Geo, Geo, Geo]>(), sari = (r: Yol, x: number, z: number) => r.k === 'asphalt' && sariKaldirim(x, z) ? 's' : ''; for (const { l, r } of this.hat) {
      const ters = l.length > 1 && (l[1].x - l[0].x) * l[0].nz - (l[1].z - l[0].z) * l[0].nx > 0, su = oluklu(r); let pv: number[][] | null = null, pk = '';
      l.forEach((k, i) => {
        const o = l[i + 1], ana = o ? Math.floor((k.x + o.x) / 2 / KARE) + ',' + Math.floor((k.z + o.z) / 2 / KARE) + sari(r, (k.x + o.x) / 2, (k.z + o.z) / 2) : pk; if (o) D.kaldirim!.add(k.x + k.nx * k.w / 2, k.z + k.nz * k.w / 2, o.x + o.nx * o.w / 2, o.z + o.nz * o.w / 2, { a: k, b: o });
        const yaz = (ad: string) => {
          let g = M.get(ad); if (!g) M.set(ad, g = [new Geo, new Geo, new Geo]); const [bo, ta, ol] = g, h = .012 + (H - .012) * k.h, yo = lerp(Math.max(k.y + .03, Math.min(k.yo, D.G.at(k.x + k.nx * k.w, k.z + k.nz * k.w) + .1)), k.yo, k.h), u = k.s / 2, { nx, nz } = k;
          const P = (g: Geo, o: number, y: number, a: number, b: number, U: number, V: number, c: number) => g.v(k.x + nx * o, y, k.z + nz * o, -nx * a, b, -nz * a, U, V, c), T0 = k.y + h, ic = .16, dk = k.w - .09, sr = Math.max(3, Math.round((dk - ic) / .2)) / 10, ey = (o: number) => lerp(T0, yo, (o - ic) / (k.w - ic)), yy = Math.hypot(yo - T0, k.w) || 1, eg = (yo - T0) / yy;
          return [[P(bo, 0, k.y - .012, .98, .2, u, .02, .62), P(bo, .014, k.y + h * .72, .93, .37, u, .4, .95), P(bo, .04, T0, .4, .92, u, .5, 1.05), P(bo, .15, T0 + .002, 0, 1, u, .9, 1.02), P(bo, ic, T0 - .008, 0, 1, u, .95, .6)],
            [P(ta, ic, T0 - .006, eg, k.w / yy, u, 0, .78), P(ta, ic + .1, ey(ic + .1) - .003, eg, k.w / yy, u, sr * .5 * .1 / (dk - ic) * 2, 1), P(ta, dk, ey(dk) - .004, eg, k.w / yy, u, sr, .9)],
            [P(bo, dk, ey(dk) - .006, 0, 1, u, .5, .6), P(bo, dk + .01, ey(dk) + .004, 0, 1, u, .55, .92), P(bo, k.w, yo + .004, 0, 1, u, .85, .92)],
            [P(bo, k.w, yo + .004, -1, .1, u, .3, .8), P(bo, k.w, Math.min(yo, D.G.at(k.x + nx * k.w, k.z + nz * k.w)) - .35, -1, 0, u, 1.2, .55)],
            su ? [P(ol, -.24, k.y + .016 + clamp(D.G.at(k.x - nx * .24, k.z - nz * .24) - D.G.at(k.x, k.z), -.08, .08), 0, 1, u, .1, .66), P(ol, .01, k.y + .012, 0, 1, u, .9, .5)] : []];
        };
        const bas = (ad: string, a: number[][], b: number[][]) => { const g = M.get(ad)!; a.forEach((s, y) => { const G = y === 1 ? g[1] : y === 4 ? g[2] : g[0]; for (let e = 0; e + 1 < s.length; e++) ters ? G.q(s[e], s[e + 1], b[y][e + 1], b[y][e]) : G.q(s[e], b[y][e], b[y][e + 1], s[e + 1]); }); };
        if (pv) { const s = yaz(pk); bas(pk, pv, s); pv = ana === pk ? s : o ? yaz(ana) : null; } else if (o) pv = yaz(ana); pk = ana;
      });
    }
    for (const [l, [px, pz], r] of this.kose) D.kose!.add([px, pz, ...l.flatMap(k => [k.x, k.z])], r);
    return M;
  }
}
/** Yolların hemen yanındaki çitler: biri değişince refüjdeki kaldırım da değişir */
export const yolCitleri = (D: Dunya) => D.citler.filter(c => [0, c.kp.length - 2].every(i => { const q = D.roadIdx.near(c.kp[i], c.kp[i + 1], 9, a => a.r.w > 2); return !!q && q.d < q.ref.r.w / 2 + 3; })).map(c => c.kp.join()).join('|');
/** (x,z) kaldırımdaysa yürüme yüzünün yüksekliği */
export function kaldirimY(D: Dunya, x: number, z: number) {
  const q = D.kaldirim?.near(x, z, .95); if (!q) return null; const { a, b } = q.ref as { a: Kesit; b: Kesit }, L = q.dx * q.dx + q.dz * q.dz || 1e-9, t = clamp(((x - q.x) * q.dx + (z - q.z) * q.dz) / L + Math.hypot(q.x - a.x - a.nx * a.w / 2, q.z - a.z - a.nz * a.w / 2) / Math.sqrt(L), 0, 1), w = lerp(a.w, b.w, t), nx = lerp(a.nx, b.nx, t), nz = lerp(a.nz, b.nz, t), o = (x - q.x) * nx + (z - q.z) * nz + w / 2; if (o < -.02 || o > w + .05 || q.d > w / 2 + .06) return null;
  const h = lerp(a.h, b.h, t), y = lerp(a.y, b.y, t) + .012 + (H - .012) * h; return lerp(y, Math.max(y, lerp(a.yo, b.yo, t) - (1 - h) * H), clamp(o / w, 0, 1));
}

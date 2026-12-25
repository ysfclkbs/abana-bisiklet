// Gerçek OSM taban çizgilerinden binalar, çatılar, camiler
import type { AltKat, Dunya } from './tipler';
import * as T from 'three';
import { Geo } from './dunya';
import { rng, lerp, polyArea } from './geo';
import { catiKur, ucgenle } from './cati';
import { hatilFacade } from './tex';
import { CepheGeo, SadeGeo, YakinParca, cepheMat, cepheDerin, sadeMat, sadeDerin, doku, dokuMat, EN, KATMAN, TIP, type Parca } from './cephe';
import { ozelBul, OZEL, type Duvar } from './tabela';
const hex = h => { const c = new T.Color(h); return [c.r, c.g, c.b]; };
const WALLS = ['#f3efe4', '#efe6d0', '#f0dcc0', '#e9cfae', '#f2e3b8', '#e8ddd0', '#dfe5e3', '#eccdb8', '#f6f4ee', '#d9e2d2', '#f4e9d6', '#e6d3c4'].map(hex);
const WOODT = [[1, 1, 1], [1.25, 1.05, .9], [.85, .85, .88], [1.5, 1.35, 1.15]];

// en küçük alanlı yönlü dikdörtgen
export function obb(p) {
  let best = null;
  for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], L = Math.hypot(dx, dz); if (L < .5) continue; const ux = dx / L, uz = dz / L; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let k = 0; k < p.length; k += 2) { const u = p[k] * ux + p[k + 1] * uz, v = -p[k] * uz + p[k + 1] * ux; a = Math.min(a, u); b = Math.max(b, u); c = Math.min(c, v); d = Math.max(d, v); } const A = (b - a) * (d - c); if (!best || A < best.A) best = { A, ux, uz, a, b, c, d }; }
  let { ux, uz, a, b, c, d } = best; const mu = (a + b) / 2, mv = (c + d) / 2; let w = (b - a) / 2, h = (d - c) / 2; const cx = mu * ux - mv * uz, cz = mu * uz + mv * ux; if (h > w) { [w, h] = [h, w];[ux, uz] = [-uz, ux]; } return { cx, cz, ux, uz, w, h, A: best.A };
}

type N3 = [number, number, number];
const HUC = 400, orta = p => { let x = 0, z = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; z += p[i + 1]; } return [x * 2 / p.length, z * 2 / p.length]; };
export const hucre = b => { const [x, z] = orta(b.p); return Math.floor(x / HUC) + ',' + Math.floor(z / HUC); };
// Binalar 400 m'lik hücrelerde tutulur; düzenlemede yalnızca değişen hücre yeniden kurulur
export async function buildBuildings(scene, D: Dunya) {
  const F = { hatil: hatilFacade() }, kir = await doku('kiremit'), roofT = dokuMat(kir, { vertexColors: true }, 1), ozel = { cep: cepheMat(), cepD: cepheDerin(), sade: sadeMat(), sadeD: sadeDerin() }, yakin = new YakinParca, M: Record<string, T.MeshStandardMaterial> = {}, mat = (k: string, o?: any) => M[k] ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, ...o }), kok = new T.Group(), H = new Map(); scene.add(kok); kok.add(yakin.grp);
  const yenile = keys => { const L = new Map([...keys].map(k => [k, []])); for (const b of D.blds) L.get(hucre(b))?.push(b); for (const [k, l] of L) { const e = H.get(k); if (e) { kok.remove(e.grp); e.grp.traverse(m => m.geometry && m.geometry.dispose()); H.delete(k); yakin.koy(k, null); } if (l.length) { const h = hucreKur(D, l, F, roofT, mat, ozel); yakin.koy(k, h.parca); H.set(k, h); kok.add(h.grp); } } };
  yenile(new Set(D.blds.map(hucre)));
  return { grp: kok, yenile, yakin, get shops() { return [...H.values()].flatMap(h => h.shops); }, get plates() { return [...H.values()].flatMap(h => h.plates); } };
}

function hucreKur(D: Dunya, blds, F, roofT, mal, ozel) {
  const G: Record<string, Geo> = {}; const cep = new CepheGeo, sade = new SadeGeo, parca: Parca[] = []; for (const k of ['hatil', 'plain', 'stone', 'roof', 'dome', 'trim', 'metal']) G[k] = new Geo;
  const solar = [], shops: Duvar[] = [], plates = [];
  const quad = (g, a, b, c, d, n, uv, k0, k1 = k0) => { const v = [g.v(...a, ...n, uv[0], uv[1], ...k0), g.v(...b, ...n, uv[2], uv[1], ...k0), g.v(...c, ...n, uv[2], uv[3], ...k1), g.v(...d, ...n, uv[0], uv[3], ...k1)]; g.q(v[0], v[3], v[2], v[1]); };
  const box = (g, cx, y0, cz, ux, uz, w, d, h, col) => { const P = (a, b, y) => [cx + ux * a - uz * b, y, cz + uz * a + ux * b], s = [[-w, -d, w, -d, uz, -ux], [w, -d, w, d, ux, uz], [w, d, -w, d, -uz, ux], [-w, d, -w, -d, -ux, -uz]]; for (const [a, b, c, e, nx, nz] of s) quad(g, P(a, b, y0), P(c, e, y0), P(c, e, y0 + h), P(a, b, y0 + h), [nx, 0, nz], [0, 0, 1, 1], col); quad(g, P(-w, -d, y0 + h), P(w, -d, y0 + h), P(w, d, y0 + h), P(-w, d, y0 + h), [0, 1, 0], [0, 0, 1, 1], col); quad(g, P(w, -d, y0), P(-w, -d, y0), P(-w, d, y0), P(w, d, y0), [0, -1, 0], [0, 0, 1, 1], col.map(v => v * .6)); };
  const mulc = (c, k) => c.map(v => v * k), tb0 = (b, base) => Math.max(b.lo, Math.min(base, b.lo + 6));
  // yarım boru: a'dan c'ye, 5 yüzlü; mahya kiremidi ve yağmur oluğu bundan çıkar
  const boru = (a, c, R, ac0, ac1, n, col) => { const d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L = Math.hypot(...d as N3) || 1, sx = -d[2] / (Math.hypot(d[0], d[2]) || 1), sz = d[0] / (Math.hypot(d[0], d[2]) || 1), id = []; for (let i = 0; i <= n; i++) { const t = ac0 + (ac1 - ac0) * i / n, x = Math.cos(t), y = Math.sin(t); for (const q of [a, c]) id.push(G.trim.v(q[0] + sx * x * R, q[1] + y * R, q[2] + sz * x * R, sx * x, y, sz * x, 0, 0, col[0], col[1], col[2])); } for (let i = 0; i < n; i++) G.trim.q(id[i * 2], id[i * 2 + 1], id[i * 2 + 3], id[i * 2 + 2]); };
  const mahya = (a, c, sh) => boru(a, c, .13, -.25, Math.PI + .25, 4, [.40 * sh[0], .125 * sh[1], .062 * sh[2]]);
  const oluk = (Q, y, yer, s, p) => { const c = s % 2 ? [.72, .72, .7] : [.3, .2, .15], n = Q.length; Q.forEach((q, i) => { const e = Q[(i + 1) % n], t = [q[0], y - .03, q[2]], u = [e[0], y - .03, e[2]]; boru(t, u, .075, Math.PI, Math.PI * 2, 3, c); }); for (const i of [s % n, (s + (n >> 1)) % n]) { const q = Q[i]; let v = [0, 0], en = 1e9; for (let k = 0; k < p.length; k += 2) { const u = Math.hypot(p[k] - q[0], p[k + 1] - q[2]); if (u < en) { en = u; v = [p[k], p[k + 1]]; } } if (en > 1.6) continue; const d = Math.hypot(q[0] - v[0], q[2] - v[1]) || 1, x = v[0] + (q[0] - v[0]) / d * .075, z = v[1] + (q[2] - v[1]) / d * .075; boru([q[0], y - .06, q[2]], [x, y - .5, z], .04, 0, Math.PI * 2, 4, c); box(G.trim, x, yer, z, 1, 0, .045, .045, Math.max(.5, y - yer - .48), c); } };
  const baca = (x, y, z, ux, uz, h) => { box(G.plain, x, y, z, ux, uz, .28, .34, h, [.5, .19, .11]); const r = Math.atan2(uz, ux); parca.push({ ad: 'baca', x, y: y + h - .75, z, r: -r, sx: 1, sy: 1, sz: 1, p: 0 }); sade.mx = x; sade.mz = z; box(sade as any, x, y + h, z, ux, uz, .36, .42, .1, [.7, .68, .64]); box(sade as any, x, y + h + .3, z, ux, uz, .38, .44, .06, [.7, .68, .64]); };


  for (const b of blds) {
    const r = rng(b.s + 1), p = b.p, n = p.length, k = b.k, fh = b.h || (k === 'cami' ? 3.6 : k === 'resmi' ? 3.4 : k === 'hamam' ? 4.4 : 2.95), fr = [0, 0, 0, -1]; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, L = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]), nx = (p[j + 1] - p[i + 1]) / (L || 1), nz = -(p[j] - p[i]) / (L || 1), mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2, q = L > 3 && D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5); if (q && (q.x - mx) * nx + (q.z - mz) * nz > 0 && L / (q.d + 4) > fr[0]) { fr[0] = L / (q.d + 4); fr[1] = D.G.at(mx + nx * .4, mz + nz * .4); fr[2] = 1; fr[3] = i; } } const base = (fr[2] ? Math.min(Math.max(fr[1], b.lo), b.lo + 3.2) : b.b) + .18 + (b.zy || 0), top = base + b.f * fh, tint = b.c ? hex(b.c) : k === 'ahsap' ? WOODT[Math.floor(r() * 4)] : k === 'abanaevi' ? [1, 1, 1] : k === 'cami' ? hex('#f1ede2') : k === 'hamam' ? hex('#c9b899') : k === 'resmi' ? WALLS[[0, 1, 8][Math.floor(r() * 3)]] : WALLS[Math.floor(r() * WALLS.length)];
    const hatil = b.m === 'hatil', kat0 = k === 'ahsap' ? KATMAN.ahsap : k === 'abanaevi' ? KATMAN.boyali : k === 'hamam' ? KATMAN.tas : b.s % 3 ? KATMAN.siva : KATMAN.eskisiva, eskiEv = k === 'ahsap' || k === 'abanaevi', des = b.s % 4, cer = b.s % 20 < 8 ? TIP.ahsap : TIP.pvc2, balTur = ['demir', 'parapet', 'boru', 'demir', 'parapet'][b.s % 5];
    // duvarın bir gözüne sığan pencere
    const pencere = (i: number, B: number, f: number) => { let t: number = eskiEv ? k === 'ahsap' ? TIP.eski : TIP.eskimavi : k === 'resmi' || k === 'ticari' ? TIP.resmi : k === 'hamam' ? 0 : k === 'cami' ? f ? 0 : TIP.kemer : b.f >= 3 ? [[1, 2, 1, 3], [2, 1, 1, 3], [1, 1, 3, 1], [2, 1, 2, 1]][des][i % 4] : cer; if (f === 0 && (t === TIP.pvc2 || t === TIP.pvc3) && b.s % 3 === 0) t = TIP.demirli; if (t === TIP.eski && B < EN[t]) t = TIP.ahsap; if (B < EN[t]) t = B < EN[TIP.pvc2] ? B < EN[TIP.banyo] ? 0 : TIP.banyo : TIP.pvc2; return t; }; b.top = top; b.taban = base;
    const o = obb(p), rect = b.a / o.A > .8 && b.a < 700, eski = (rect || b.m === 'ahsap' || (b.f === 1 && b.d)) && (k !== 'cami' || b.m === 'ahsap') && k !== 'hamam' && (b.f < 5 || r() < .7), kirma = b.ct !== 0 && k !== 'hamam' && (k !== 'cami' || b.m === 'ahsap'), hip = kirma && (rect || eski), cok = kirma && !hip ? catiKur(p, .45) : null, par = hip || cok ? 0 : .7, tA = Math.floor(r() * 4), tB = Math.floor(r() * 4), accent = r() < .3 ? WALLS[Math.floor(r() * WALLS.length)] : tint;
    let bestF = null;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, ax = p[i], az = p[i + 1], bx = p[j], bz = p[j + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .05) continue; const nx = dz / L, nz = -dx / L, N = [nx, 0, nz], mx = (ax + bx) / 2, mz = (az + bz) / 2;
      const rq = D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5), face = rq && ((rq.x - mx) * nx + (rq.z - mz) * nz) > 0 && rq.d < 20; if (face && L > 3 && (!bestF || L > bestF.L)) bestF = { L, mx, mz, nx, nz, dx: dx / L, dz: dz / L, d: rq.d };
      const party = !!D.bIdx.at(mx + nx * .9, mz + nz * .9), bays = Math.max(1, Math.round(L / 3.1)), blank = L < 1.9 || party || (k === 'ev' && !face && L < 7 && r() < .3);
      // en alt kat: temel duvarı yüksekse kendiliğinden pencereli bodrum olur; tür elle de seçilir
      const yer = D.G.at(mx + nx * .5, mz + nz * .5), acikta = base - yer, tip: AltKat | undefined = b.dv?.[i] || (party ? undefined : b.ak), oz = ozelBul(b, i, L), bod = acikta < 1.9 || L < 1.9 || oz ? 0 : tip ? Math.floor((acikta - 1.9) / fh) + 1 : acikta >= 2.1 && !party && k !== 'cami' && k !== 'hamam' ? 1 : 0;
      const X = dx / L, Z = dz / L, yon = Math.atan2(nx, nz), Pu = (u, y) => [ax + X * u, y, az + Z * u];
      /** Duvarın [ua,ub] arasını örer. t: caddeden bakınca soldan sağa göz türleri; yo: parçaların bastığı yükseklik */
      const orgu = (ua: number, ub: number, y0: number, y1: number, t: number[], o: { kat?: number; c?: number[]; alt?: number; yo?: number; no?: number; sy?: number } = {}) => {
        if (ub - ua < .02 || y1 - y0 < .02) return; if (!t.length) t = [0]; const nb = t.length, B0 = (ub - ua) / nb, vit = t.some(q => q >= TIP.vitrin && q <= TIP.kepenk), sx = vit ? Math.min(1.75, Math.max(.45, (B0 - .14) / 2.94)) : 1, yo = o.yo ?? y0, sy = o.sy ?? Math.min(1.35, Math.max(.74, (y1 - yo) / 2.95)), B = B0 / sx, c = o.c || tint, k0 = mulc(c, o.alt ?? .97), kat = o.kat ?? kat0, to = (b.s + i + (o.no || 0) * 3) % 4096;
        for (let q = 0; q < nb; q += 4) {
          const m = Math.min(4, nb - q), pk = t.slice(q, q + m).reduce((s, v, j) => s + v * 16 ** j, 0), h = ub - q * B0, l = h - m * B0, th = (to + q) % 4096, W = m * B, v = [[l, y0, W], [h, y0, 0], [h, y1, 0], [l, y1, W]].map(([u, y, s], j) => { const P = Pu(u, y), id = cep.v(P[0], P[1], P[2], nx, 0, nz, s, (y - yo) / sy, ...(j < 2 ? k0 : c) as [number, number, number]); cep.cep.push(B, pk, th, kat); cep.esx.push(sx); return id; }); cep.q(v[0], v[3], v[2], v[1]);
          for (let j = 0; j < m; j++) if (t[q + j]) { const P = Pu(h - (j + .5) * B0, yo); parca.push({ ad: 't' + t[q + j], x: P[0], y: yo, z: P[2], r: yon, sx, sy, sz: 1, p: (j * 5 + th) % 4 }); }
        }
      };
      const goz = (W: number) => Math.max(1, Math.round(W / 3.1)), dizi = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, i) => f(i)), pen = (W: number, f: number) => { const n = goz(W); return W < 1.1 ? [0] : dizi(n, i => pencere(i, W / n, f)); };
      const dukkan = (W: number, kapi: boolean) => { const n = Math.max(1, Math.round(W / 3.6)); return dizi(n, i => kapi && n > 2 && i === n - 1 ? 0 : n === 1 ? TIP.dukkankapi : (b.s + i * 7) % 13 === 0 ? TIP.kepenk : i % 2 ? TIP.vitrin : TIP.dukkankapi); };
      /** Kapılı duvar: kapı uk'da (varsayılan orta), zemin yüksekse önünde basamak */
      const kapili = (y0: number, y1: number, t: number, uk: number, w: number, no: number, o: any = {}) => {
        const a = Math.max(0, uk - w / 2), e = Math.min(L, uk + w / 2), kx = ax + X * uk, kz = az + Z * uk, yz = D.G.at(kx + nx * .5, kz + nz * .5), ky = Math.min(Math.max(y0, yz + .02), y1 - 2.2), sy = Math.min(1.2, (y1 - ky) / 2.75); orgu(0, a, y0, y1, pen(a, no), { ...o, no }); orgu(e, L, y0, y1, pen(L - e, no), { ...o, no: no + 1 }); orgu(a, e, y0, y1, [t], { ...o, yo: ky, sy, no });
        const bs = ky - yz; if (bs > .12) { const ad = Math.max(1, Math.ceil(bs / .18)); for (let m = 0; m < ad; m++) box(G.stone, kx + nx * (.15 + (ad - m) * .15), yz - .4, kz + nz * (.15 + (ad - m) * .15), X, Z, w / 2 - .1, (ad - m) * .15 + .1, .4 + bs * (m + 1) / ad, [.66, .64, .6]); }
      };
      const hat = (y0, y1, sat) => quad(G.hatil, Pu(0, y0), Pu(L, y0), Pu(L, y1), Pu(0, y1), N, [tA / 4, sat / 4, (tA + bays) / 4, sat / 4 + .25], mulc(tint, .85), tint);
      const altKat = (q: AltKat, y0, no) => {
        const y1 = y0 + fh; if (hatil && (q === 'pencere' || q === 'kapi')) return hat(y0, y1, no % 4); if (q === 'dukkan') return orgu(0, L, y0, y1, dukkan(L, false), { no, kat: 0 }); if (q === 'tas') return orgu(0, L, y0, y1, [0], { kat: KATMAN.tas, c: [.44, .42, .385] }); if (q === 'duz') return orgu(0, L, y0, y1, [0], { no });
        if (q === 'kapi' && L >= 1.7) return kapili(y0, y1, b.f >= 3 && L > 3 && k === 'ev' ? TIP.giris : TIP.kapi, L / 2, Math.min(L, b.f >= 3 && L > 3 && k === 'ev' ? 2.8 : 1.9), no); orgu(0, L, y0, y1, pen(L, no), { no });
      };
      const tb = base - bod * fh; for (let m = 1; m <= bod; m++) altKat(m === bod ? tip || 'pencere' : 'pencere', base - m * fh, 0);
      if (tb > b.lo - 1.2) orgu(0, L, b.lo - 1.2, tb, [0], { kat: KATMAN.tas, c: [.36, .345, .32], alt: .7 });
      for (let f = 0; f < b.f; f++) {
        const y0 = base + f * fh, y1 = y0 + fh, sh = b.d && f === 0 && face && L > 3.2, c = f === 0 && b.f > 2 && !sh ? accent : tint, alt = f === 0 ? .82 : .97;
        if (f === 0 && tip && !oz && L > .8) { altKat(bod ? 'pencere' : tip, y0, 0); continue; }
        // özel vitrinin yeri duvarda boş bırakılır (açıklık 2,95 m yüksek)
        if (oz && f === 0) { for (const [u, w] of [[0, oz.u0], [oz.u1, L]]) if (w - u > .05) orgu(u, w, y0, y1, blank || w - u < 1.9 ? [0] : sh ? dukkan(w - u, false) : pen(w - u, 0), { c, alt }); if (fh > 2.96) orgu(oz.u0, oz.u1, y0 + 2.95, y1, [0], { c }); continue; }
        if (oz && OZEL[oz.tur].ust) { orgu(0, L, y0, y1, [0]); continue; }
        if (hatil) { hat(y0, y1, (tB + f) % 4); continue; }
        // caddeye bakan ana duvarda giriş kapısı
        const ana = f === 0 && i === fr[3] && !party && k !== 'cami' && k !== 'hamam' && L > 3.4, kt = b.f >= 3 && k === 'ev' || k === 'resmi' ? TIP.giris : TIP.kapi, kw = kt === TIP.giris ? 2.8 : 1.9;
        if (sh) { const t = dukkan(L, ana && b.f > 1); if (t[t.length - 1] === 0) { const B = L / t.length; orgu(B, L, y0, y1, t.slice(0, -1), { c: tint, alt, kat: 0 }); const e = Math.min(B, kw); orgu(e, B, y0, y1, [0], { c: tint, alt }); orgu(0, e, y0, y1, [B < 2.6 ? TIP.kapi : TIP.giris], { c: tint, alt, sy: Math.min(1.2, fh / 2.9) }); } else orgu(0, L, y0, y1, t, { c: tint, alt, kat: 0 }); continue; }
        if (ana) { const n = goz(L), uk = Math.min(L - kw / 2 - .1, Math.max(kw / 2 + .1, (Math.floor(n / 2) + .5) * L / n)); kapili(y0, y1, kt, uk, kw, 0, { c, alt }); continue; }
        const turler = blank ? [0] : pen(L, f), B = L / turler.length; let bi = -1, bW = 0;
        if (k === 'ev' && b.f >= 3 && f > 0 && !blank && L > 5.5 && (face || (b.s >> 3) % 4 === 0) && !party) { bi = b.s % turler.length; const uc = L - (bi + .5) * B; bW = Math.min(3.2 + (b.s % 3) * .9, 2 * Math.min(uc, L - uc) - .3); const cx = ax + X * uc + nx * .6, cz = az + Z * uc + nz * .6; if (bW < 2.3 || B < EN[TIP.balkon] || D.bIdx.at(cx + nx * .7, cz + nz * .7)) bi = -1; else turler[bi] = TIP.balkon; }
        orgu(0, L, y0, y1, turler, { c, alt, no: f });
        if (f && !blank && k === 'ev' && B > 2.4) { const q = (b.s * 7 + f * 13 + i * 5) % 29; if (q < 4 && (bi < 0 || Math.abs(bi - .5) > 1.6)) { const u = L - B, P = Pu(u, 0); if (turler.length > 1) parca.push({ ad: 'klima', x: P[0], y: y0 + .75, z: P[2], r: yon, sx: 1, sy: 1, sz: 1, p: 0 }); } }
        if (eskiEv) { for (const u of [.09, L - .09]) { const P = Pu(u, 0); box(G.trim, P[0] + nx * .01, y0, P[2] + nz * .01, X, Z, .09, .035, fh, k === 'ahsap' ? [.13, .085, .055] : [.88, .87, .82]); } box(G.trim, mx + nx * .01, y1 - .14, mz + nz * .01, X, Z, L / 2, .045, .14, k === 'ahsap' ? [.13, .085, .055] : [.88, .87, .82]); }
        else if (k === 'ev' && b.f > 2 && b.s % 4 === 1 && f) box(G.trim, mx, y0 - .1, mz, X, Z, L / 2, .04, .14, mulc(tint, .9));
        // balkon
        if (bi >= 0) {
          const uc = L - (bi + .5) * B, W = bW / 2, P = Pu(uc, 0), x = P[0], z = P[2], cx = x + nx * .6, cz = z + nz * .6, ta = bW > 4.3 ? 5 : 3, sx = bW / (ta === 5 ? 5.2 : 3.4), ek = (ad: string, u: number, y: number, d: number, r = 0) => { const q = Pu(uc + u, 0); parca.push({ ad, x: q[0] + nx * d, y, z: q[2] + nz * d, r: yon + r, sx: 1, sy: 1, sz: 1, p: 0 }); };
          parca.push({ ad: `bal_${balTur}_${ta}`, x, y: y0 + .02, z, r: yon, sx, sy: 1, sz: 1, p: 0, c: balTur === 'parapet' ? tint : undefined }); sade.mx = x; sade.mz = z; const g = sade as any, me = [.72, .73, .72];
          box(g, cx, y0 - .15, cz, X, Z, W, .6, .16, [.8, .78, .73]); if (balTur === 'parapet') { box(g, cx + nx * .54, y0, cz + nz * .54, X, Z, W, .06, .9, tint); for (const e of [-1, 1]) box(g, cx + X * (W - .06) * e, y0, cz + Z * (W - .06) * e, X, Z, .06, .54, .9, tint); }
          else { for (const h of balTur === 'boru' ? [.3, .66, .99] : [.1, .99]) { box(g, cx + nx * .57, y0 + h, cz + nz * .57, X, Z, W, .02, .04, me); for (const e of [-1, 1]) box(g, cx + X * W * e, y0 + h, cz + Z * W * e, X, Z, .02, .58, .04, me); } const n = balTur === 'boru' ? 4 : 8; for (let q = 0; q <= n; q++) box(g, cx + nx * .57 + X * W * (q / n * 2 - 1), y0, cz + nz * .57 + Z * W * (q / n * 2 - 1), X, Z, .02, .02, 1, me); }
          const q = (b.s * 11 + f * 17 + i * 3) % 24; if (q < 5) ek('saksi', (q % 3 - 1) * W * .55, y0 + (balTur === 'parapet' ? .93 : .02), balTur === 'parapet' ? 1.14 : 1.02); else if (q < 9) ek('camasir', 0, y0 + .02, .75); else if (q < 13) ek('canak', W * .7, y0 + 1.02, 1.16, .5);
        }
      }
      if (par) { orgu(0, L, top, top + par, [0]); quad(G.plain, [bx, top, bz], [ax, top, az], [ax, top + par, az], [bx, top + par, bz], [-nx, 0, -nz], [0, 0, L / 4, .2], mulc(tint, .8)); }
      const elle = tip === 'dukkan' && !oz && L > 1.9 && !hatil, genel = elle || !!b.d && !!face && !party && L > 3.2 && (!tip || !!oz), yt = elle ? tb : base; if (genel || oz) shops.push({ x: mx, z: mz, ax, az, nx, nz, dx: dx / L, dz: dz / L, L, y: yt + Math.min(2.3, fh - .62), taban: yt, s: b.s + i, i, key: b.key!, ds: b.ds || {}, genel, oz, kat: b.f, fh });
    }
    // çatı
    if (hip) {
      const { cx, cz, ux, uz } = o, e = .45, w = o.w + e, h = o.h + e, rh = Math.min(3.4, h * (k === 'ahsap' || b.f < 3 ? .56 : .48)), y = top - .02, rl = w - h, P = (a, c, yy) => [cx + ux * a - uz * c, yy, cz + uz * a + ux * c], s = Math.hypot(h, rh), ny = h / s, nq = rh / s, t = .34, sh = [.86 + r() * .28, .86 + r() * .2, .86 + r() * .18]; b.ry = y + rh;
      const V = (a, c, yy, n, u, v) => { const q = P(a, c, yy); return G.roof.v(q[0], q[1], q[2], ux * n[0] - uz * n[2], n[1], uz * n[0] + ux * n[2], u * t, v * t, ...sh); };
      for (const q of [-1, 1]) { const N = [0, ny, q * nq], a = V(-w, q * h, y, N, -w, 0), c = V(w, q * h, y, N, w, 0), d = V(rl, 0, y + rh, N, rl, s), f = V(-rl, 0, y + rh, N, -rl, s); q > 0 ? G.roof.q(a, c, d, f) : G.roof.q(c, a, f, d); const M = [q * nq, ny, 0], g = V(q * w, -h, y, M, -h, 0), i = V(q * w, h, y, M, h, 0), j = V(q * rl, 0, y + rh, M, 0, s); q > 0 ? G.roof.i.push(i, g, j) : G.roof.i.push(g, i, j); }
      { const Q = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, c]) => P(a, c, y)), R0 = P(-rl, 0, y + rh), R1 = P(rl, 0, y + rh); if (rl > .3) mahya(R0, R1, sh); for (const [a, c] of [[Q[0], R0], [Q[3], R0], [Q[1], R1], [Q[2], R1]]) mahya(a, c, sh); oluk(Q, y, tb0(b, base), b.s, p); }
      box(G.trim, cx, y - .16, cz, ux, uz, w, h, .16, k === 'ahsap' ? [.3, .24, .18] : k === 'abanaevi' ? [.95, .94, .9] : [.86, .83, .77]);
      if (b.a > 40 && r() < .8) { const a = (r() - .5) * w, c = (r() < .5 ? -1 : 1) * h * .42; const q = P(a, c, y + rh * .4); baca(q[0], q[1], q[2], ux, uz, rh * .6 + .9); }
      if (k === 'ev' && b.a > 60 && r() < .38) { const a = Math.atan2(ux, uz), sg = (uz * 0 + (ux) >= 0 ? 1 : -1), c = sg * h * .5, q = P((r() - .5) * rl, c, y + rh * .5 + .15); solar.push([q[0], q[1], q[2]]); }
    } else if (cok) { // girintili ve köşeli binalar
      const y = top - .02, eg = Math.min(.5, 3.8 / (cok.tepe + .45)), sl = Math.hypot(1, eg), sh = [.86 + r() * .28, .86 + r() * .2, .86 + r() * .18], Yt = q => y + (q + .45) * eg; b.ry = Yt(cok.tepe);
      const uc = (g, A, B, C, N, uv, c) => { const nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nz = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]), v = [A, B, C].map(P => g.v(P[0], P[1], P[2], N[0], N[1], N[2], ...uv(P), c[0], c[1], c[2])); nx * N[0] + ny * N[1] + nz * N[2] >= 0 ? g.i.push(v[0], v[1], v[2]) : g.i.push(v[0], v[2], v[1]); };
      for (const q of cok.parca) { const N = [-q.e.nx * eg / sl, 1 / sl, -q.e.nz * eg / sl], uv = P => [(P[0] * q.e.ux + P[2] * q.e.uz) * .34, (P[1] - y) / eg * sl * .34], [A, B, C, E] = [[q.a, q.t0], [q.b, q.t0], [q.c, q.t1], [q.d, q.t1]].map(([w, t]: any) => [w[0], Yt(t), w[1]]); uc(G.roof, A, B, C, N, uv, sh); uc(G.roof, A, C, E, N, uv, sh); }
      for (const q of cok.kapak) for (const t of ucgenle(q.p)) uc(G.roof, ...(t.map(i => [q.p[i][0], Yt(q.t), q.p[i][1]]) as [any, any, any]), [0, 1, 0], P => [P[0] * .34, P[2] * .34], sh);
      const sc = k === 'ahsap' ? [.3, .24, .18] : k === 'abanaevi' ? [.95, .94, .9] : [.86, .83, .77], dz = cok.dis; dz.forEach((A, i) => { const B = dz[(i + 1) % dz.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; quad(G.trim, [A[0], y - .16, A[1]], [B[0], y - .16, B[1]], [B[0], y, B[1]], [A[0], y, A[1]], [(B[1] - A[1]) / L, 0, -(B[0] - A[0]) / L], [0, 0, 1, 1], sc); }); for (const t of ucgenle(dz)) uc(G.trim, ...(t.map(i => [dz[i][0], y - .16, dz[i][1]]) as [any, any, any]), [0, -1, 0], () => [0, 0], sc.map(v => v * .6));
      if (b.a > 40) { let u = null; for (const q of cok.parca) if (q.t0 < -.4) { const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1]); if (!u || L > u.L) u = { L, q }; } const { a, b: c, e } = u.q, ic = Math.min(1.6, cok.tepe * .5), X = (a[0] + c[0]) / 2 + e.nx * (ic + .45), Z = (a[1] + c[1]) / 2 + e.nz * (ic + .45), yy = Yt(ic); baca(X, yy - .5, Z, e.ux, e.uz, 1.7); oluk(cok.dis.map(q => [q[0], y, q[1]]), y, tb0(b, base), b.s, p); }
    } else if (k === 'hamam' || k === 'cami' || true) {
      const sh = new T.Shape(); for (let i = 0; i < n; i += 2) sh.lineTo(p[i], p[i + 1]); const tri = T.ShapeUtils.triangulateShape(sh.getPoints().slice(0, n / 2), []), id = []; for (let i = 0; i < n; i += 2) id.push(G.trim.v(p[i], top + (k === 'cami' || k === 'hamam' ? par * .6 : .05), p[i + 1], 0, 1, 0, 0, 0, .56, .54, .5)); for (const t of tri) G.trim.i.push(id[t[0]], id[t[2]], id[t[1]]);
      if (k === 'ev' && r() < .7) solar.push([o.cx, top + .1, o.cz]);
    }
    const dome = (x, y, z, R, sq = 1, c = [.50, .55, .58]) => { const N = 28, M = 9, id = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, e = j / M * 1.5708, cx = Math.cos(a) * Math.cos(e), cy = Math.sin(e), cz = Math.sin(a) * Math.cos(e), sd = i % 2 ? .93 : 1; id.push(G.dome.v(x + cx * R, y + cy * R * sq, z + cz * R, cx, cy, cz, 0, 0, c[0] * sd, c[1] * sd, c[2] * sd)); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; G.dome.q(id[a], id[a + N + 1], id[a + N + 2], id[a + 1]); } cyl(G.metal, x, y + R * sq, z, .05, .05, 1.2, 6, [1, .8, .35]); };
    const cyl = (g, x, y, z, r0, r1, h, N, c) => { const id = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, cx = Math.cos(a), cz = Math.sin(a), s = (r0 - r1) / h; id.push(g.v(x + cx * r0, y, z + cz * r0, cx, s, cz, i / N * 2, 0, ...c), g.v(x + cx * r1, y + h, z + cz * r1, cx, s, cz, i / N * 2, h / 3, ...c)); } for (let i = 0; i < N; i++) g.q(id[i * 2], id[i * 2 + 1], id[i * 2 + 3], id[i * 2 + 2]); };
    const minare = (q, s, hh, ser = 1, r0 = 1) => { // gövde, şerefe(ler), külah
      const yb = D.G.at(q[0], q[1]) - .5; cyl(G.plain, q[0], yb, q[1], 1.55, 1.55, 7, 8, s); cyl(G.plain, q[0], yb + 7, q[1], 1.5, r0, 1.6, 16, s); let yy = yb + 8.6, rr = r0; const seg = hh * .52 / ser;
      for (let i = 0; i < ser; i++) { cyl(G.plain, q[0], yy, q[1], rr, rr * .93, i ? 5 : seg, 16, s); yy += i ? 5 : seg; rr *= .93; cyl(G.plain, q[0], yy, q[1], rr, 1.7, .9, 16, s); cyl(G.trim, q[0], yy + .9, q[1], 1.72, 1.72, .95, 16, mulc(s, 1.05)); const c0 = G.trim.v(q[0], yy + .95, q[1], 0, 1, 0, 0, 0, .8), id = []; for (let a = 0; a <= 16; a++) { const e = a / 16 * 6.2832; id.push(G.trim.v(q[0] + Math.cos(e) * 1.7, yy + .95, q[1] + Math.sin(e) * 1.7, 0, 1, 0, 0, 0, .8)); } for (let a = 0; a < 16; a++) G.trim.i.push(c0, id[a + 1], id[a]); yy += .9; }
      cyl(G.plain, q[0], yy, q[1], rr * .9, rr * .86, 4.6, 16, s); cyl(G.dome, q[0], yy + 4.6, q[1], 1.02, .02, 5.4, 16, [.6, .64, .67]); cyl(G.metal, q[0], yy + 10, q[1], .06, .04, 1.3, 6, [1, .8, .35]); b.ry = yy + 11;
    };
    if (b.m === 'sahil') { // Sahil Yeni Cami: geniş kasnaklı kubbe, yarım kubbeler, çift şerefeli minare
      const s = tint, L = [.70, .73, .76], R = 6.9, P = (a, c) => [o.cx + o.ux * a - o.uz * c, o.cz + o.uz * a + o.ux * c], y = top + .1; box(G.trim, o.cx, top + .28, o.cz, o.ux, o.uz, o.w + .35, o.h + .35, .28, [.62, .6, .58]);
      cyl(G.dome, o.cx, y, o.cz, R + 1, R + .5, 1.9, 40, L); cyl(G.plain, o.cx, y + 1.9, o.cz, R, R, 2.6, 40, s); cyl(G.trim, o.cx, y + 4.4, o.cz, R + .25, R + .25, .25, 40, mulc(L, .8)); dome(o.cx, y + 4.6, o.cz, R + .1, .52, L);
      for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * 6.2832, x = o.cx + Math.cos(a) * (R + .02), z = o.cz + Math.sin(a) * (R + .02); box(G.trim, x, y + 2.3, z, -Math.sin(a), Math.cos(a), .52, .06, 1.75, hex('#a5563f')); box(G.trim, x + Math.cos(a) * .05, y + 2.4, z + Math.sin(a) * .05, -Math.sin(a), Math.cos(a), .4, .06, 1.5, hex('#e8e2d6')); for (const e of [-.2, 0, .2]) box(G.trim, x + Math.cos(a) * .1 - Math.sin(a) * e, y + 2.5, z + Math.sin(a) * .1 + Math.cos(a) * e, -Math.sin(a), Math.cos(a), .05, .05, 1.3, [.12, .15, .18]); }
      for (const [a, c] of [[1, 0], [-1, 0]]) { const q = P(a * 7.6, c); dome(q[0], y - .1, q[1], 3.5, .8, L); } for (const a of [-1, 1]) for (const c of [-1, 1]) { const q = P(a * (o.w - 1.9), c * (o.h - 1.9)); dome(q[0], y, q[1], 1.6, .75, L); }
      let q = null; for (const a of [-1, 1]) for (const c of [-1, 1]) { const w = P(a * (o.w - .2), c * (o.h + 1.2)); if (!q || w[0] + w[1] < q[0] + q[1]) q = w; } minare(q, hex('#d8cec4'), 25, 2, 1.12);
    } else if (b.m === 'ahsap') { // Hacı Ahmet Camii: kiremit çatı, ahşap minare
      const s = hex('#5a2f22'), q = [o.cx + o.ux * (o.w - 2) - o.uz * (o.h - 2), o.cz + o.uz * (o.w - 2) + o.ux * (o.h - 2)]; cyl(G.trim, q[0], top - 1, q[1], 1, .95, 6.5, 10, s); cyl(G.trim, q[0], top + 5.5, q[1], .95, 1.55, .5, 10, s); cyl(G.trim, q[0], top + 6, q[1], 1.55, 1.55, .9, 10, mulc(s, 1.2)); cyl(G.trim, q[0], top + 6, q[1], .75, .72, 3, 10, s); cyl(G.dome, q[0], top + 9, q[1], 1.1, .03, 3.4, 12, [.5, .55, .58]); b.ry = top + 12;
    } else if (k === 'cami') {
      const R = Math.min(o.h * .82, 9), y = top + .3; cyl(G.plain, o.cx, y - .4, o.cz, R * 1.04, R * 1.04, 1.7, 28, tint); dome(o.cx, y + 1.3, o.cz, R, .78); const P = (a, c) => [o.cx + o.ux * a - o.uz * c, o.cz + o.uz * a + o.ux * c];
      if (o.w > 6 && o.h > 5) for (const a of [-1, 1]) for (const c of [-1, 1]) { const q = P(a * (o.w - 1.5), c * (o.h - 1.5)); if (D.bIdx.at(q[0], q[1]) === b) dome(q[0], top + .3, q[1], 1.15, .8); }
      const q = P(o.w + .4, o.h + .4), s = hex('#ece7da'), hh = 24 + (b.s % 5), yb = D.G.at(q[0], q[1]) - .5; cyl(G.plain, q[0], yb, q[1], 1.55, 1.55, 6, 8, s); cyl(G.plain, q[0], yb + 6, q[1], 1.5, 1.0, 1.6, 16, s); cyl(G.plain, q[0], yb + 7.6, q[1], 1, .92, hh * .52, 16, s);
      let yy = yb + 7.6 + hh * .52; cyl(G.plain, q[0], yy, q[1], .95, 1.7, .9, 16, s); cyl(G.trim, q[0], yy + .9, q[1], 1.72, 1.72, .95, 16, mulc(s, .95)); { const id = []; const c0 = G.trim.v(q[0], yy + .95, q[1], 0, 1, 0, 0, 0, .8); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.2832; id.push(G.trim.v(q[0] + Math.cos(a) * 1.7, yy + .95, q[1] + Math.sin(a) * 1.7, 0, 1, 0, 0, 0, .8)); } for (let i = 0; i < 16; i++) G.trim.i.push(c0, id[i + 1], id[i]); }
      cyl(G.plain, q[0], yy + .9, q[1], .82, .8, 4.6, 16, s); cyl(G.dome, q[0], yy + 5.5, q[1], 1.02, .02, 5.2, 16, [.5, .55, .58]); cyl(G.metal, q[0], yy + 10.6, q[1], .06, .04, 1.3, 6, [1, .8, .35]); b.ry = yy + 11;
    }
    if (k === 'hamam') { const m = Math.max(1, Math.round(o.w / o.h)); for (let i = 0; i < m; i++) { const a = (i + .5) / m * 2 * o.w - o.w; dome(o.cx + o.ux * a, top + .2, o.cz + o.uz * a, o.h * .7, .7, [.6, .56, .5]); } }
    if (b.n && bestF && !/^\d/.test(b.n)) plates.push({ ...bestF, y: base + Math.min(b.f, 2) * fh - .15, t: b.n });
  }
  const grp = new T.Group();
  const add = (k, o) => { const g = G[k]; if (!g.i.length) return; const m = new T.Mesh(g.build(), mal(k, o)); m.castShadow = m.receiveShadow = true; grp.add(m); return m; };
  // güneş enerjisi (güneye bakar): yakında ayrıntılı parça, uzakta sade örgü
  for (const [x, y, z] of solar) { parca.push({ ad: 'gunes', x, y, z, r: 0, sx: 1, sy: 1, sz: 1, p: 0 }); sade.mx = x; sade.mz = z; const g = sade as any, k = [.012, .016, .03]; quad(g, [x - 1.03, y + .1, z + .75], [x + 1.03, y + .1, z + .75], [x + 1.03, y + 1.4, z - .42], [x - 1.03, y + 1.4, z - .42], [0, .67, .74], [0, 0, 1, 1], k); quad(g, [x + 1.03, y + .1, z + .73], [x - 1.03, y + .1, z + .73], [x - 1.03, y + 1.4, z - .44], [x + 1.03, y + 1.4, z - .44], [0, -.67, -.74], [0, 0, 1, 1], [.2, .2, .2]); box(g, x, y + 1.37, z - .62, 1, 0, 1.06, .24, .48, [.66, .67, .67]); }
  add('hatil', { map: F.hatil.map, roughnessMap: F.hatil.mr, metalnessMap: F.hatil.mr, metalness: 1, bumpMap: F.hatil.bump, bumpScale: 1.6, envMapIntensity: 1 });
  for (const [g, m, dr] of [[cep, ozel.cep, ozel.cepD], [sade, ozel.sade, ozel.sadeD]] as [Geo, T.Material, T.Material][]) if (g.i.length) { const o = new T.Mesh(g.build(), m); o.customDepthMaterial = dr; o.castShadow = o.receiveShadow = true; grp.add(o); }
  if (G.roof.i.length) { const o = new T.Mesh(G.roof.build(), roofT); o.castShadow = o.receiveShadow = true; grp.add(o); }
  add('plain', { roughness: .93 }); add('stone', { roughness: .95 }); add('dome', { roughness: .45, metalness: .55 }); add('trim', { roughness: .85 }); const mt = add('metal', { roughness: .4, metalness: .7 }); if (mt) mt.castShadow = false; // ince korkuluklar gölge haritasında zaten seçilmiyor
  return { grp, shops, plates, parca };
}

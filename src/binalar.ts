// Gerçek OSM taban çizgilerinden binalar, çatılar, camiler
import type { AltKat, Dunya } from './tipler';
import * as T from 'three';
import { Geo } from './dunya';
import { rng, lerp, polyArea } from './geo';
import { catiKur, ucgenle } from './cati';
import { facades, roofTexture } from './tex';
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
export function buildBuildings(scene, D: Dunya) {
  const F = facades(), roofT = roofTexture(), M: Record<string, T.MeshStandardMaterial> = {}, mat = (k: string, o?: any) => M[k] ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, ...o }), kok = new T.Group(), H = new Map(); scene.add(kok);
  const yenile = keys => { const L = new Map([...keys].map(k => [k, []])); for (const b of D.blds) L.get(hucre(b))?.push(b); for (const [k, l] of L) { const e = H.get(k); if (e) { kok.remove(e.grp); e.grp.traverse(m => m.geometry && m.geometry.dispose()); H.delete(k); } if (l.length) { const h = hucreKur(D, l, F, roofT, mat); H.set(k, h); kok.add(h.grp); } } };
  yenile(new Set(D.blds.map(hucre)));
  return { grp: kok, yenile, get shops() { return [...H.values()].flatMap(h => h.shops); }, get plates() { return [...H.values()].flatMap(h => h.plates); } };
}

function hucreKur(D: Dunya, blds, F, roofT, mal) {
  const G: Record<string, Geo> = {}; for (const k of ['apt', 'house', 'wood', 'blue', 'shop', 'official', 'hatil', 'mosque', 'plain', 'stone', 'roof', 'dome', 'trim', 'metal']) G[k] = new Geo;
  const chim = [], solar = [], dish = [], awn = [], shops: Duvar[] = [], plates = [];
  const quad = (g, a, b, c, d, n, uv, k0, k1 = k0) => { const v = [g.v(...a, ...n, uv[0], uv[1], ...k0), g.v(...b, ...n, uv[2], uv[1], ...k0), g.v(...c, ...n, uv[2], uv[3], ...k1), g.v(...d, ...n, uv[0], uv[3], ...k1)]; g.q(v[0], v[3], v[2], v[1]); };
  const box = (g, cx, y0, cz, ux, uz, w, d, h, col) => { const P = (a, b, y) => [cx + ux * a - uz * b, y, cz + uz * a + ux * b], s = [[-w, -d, w, -d, uz, -ux], [w, -d, w, d, ux, uz], [w, d, -w, d, -uz, ux], [-w, d, -w, -d, -ux, -uz]]; for (const [a, b, c, e, nx, nz] of s) quad(g, P(a, b, y0), P(c, e, y0), P(c, e, y0 + h), P(a, b, y0 + h), [nx, 0, nz], [0, 0, 1, 1], col); quad(g, P(-w, -d, y0 + h), P(w, -d, y0 + h), P(w, d, y0 + h), P(-w, d, y0 + h), [0, 1, 0], [0, 0, 1, 1], col); quad(g, P(w, -d, y0), P(-w, -d, y0), P(-w, d, y0), P(w, d, y0), [0, -1, 0], [0, 0, 1, 1], col.map(v => v * .6)); };
  const mulc = (c, k) => c.map(v => v * k);

  for (const b of blds) {
    const r = rng(b.s + 1), p = b.p, n = p.length, k = b.k, fh = b.h || (k === 'cami' ? 3.6 : k === 'resmi' ? 3.4 : k === 'hamam' ? 4.4 : 2.95), fr = [0, 0, 0]; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, L = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]), nx = (p[j + 1] - p[i + 1]) / (L || 1), nz = -(p[j] - p[i]) / (L || 1), mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2, q = L > 3 && D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5); if (q && (q.x - mx) * nx + (q.z - mz) * nz > 0 && L / (q.d + 4) > fr[0]) { fr[0] = L / (q.d + 4); fr[1] = D.G.at(mx + nx * .4, mz + nz * .4); fr[2] = 1; } } const base = (fr[2] ? Math.min(Math.max(fr[1], b.lo), b.lo + 3.2) : b.b) + .18 + (b.zy || 0), top = base + b.f * fh, tint = b.c ? hex(b.c) : k === 'ahsap' ? WOODT[Math.floor(r() * 4)] : k === 'abanaevi' ? [1, 1, 1] : k === 'cami' ? hex('#f1ede2') : k === 'hamam' ? hex('#c9b899') : k === 'resmi' ? WALLS[[0, 1, 8][Math.floor(r() * 3)]] : WALLS[Math.floor(r() * WALLS.length)];
    const mat = b.m === 'hatil' ? 'hatil' : k === 'ahsap' ? 'wood' : k === 'abanaevi' ? 'blue' : k === 'cami' ? 'mosque' : k === 'resmi' || k === 'ticari' ? 'official' : k === 'hamam' ? 'stone' : b.f >= 3 ? 'apt' : 'house'; b.top = top; b.taban = base;
    const o = obb(p), rect = b.a / o.A > .8 && b.a < 700, eski = (rect || b.m === 'ahsap' || (b.f === 1 && b.d)) && (k !== 'cami' || b.m === 'ahsap') && k !== 'hamam' && (b.f < 5 || r() < .7), kirma = b.ct !== 0 && k !== 'hamam' && (k !== 'cami' || b.m === 'ahsap'), hip = kirma && (rect || eski), cok = kirma && !hip ? catiKur(p, .45) : null, par = hip || cok ? 0 : .7, tA = Math.floor(r() * 4), tB = Math.floor(r() * 4), accent = r() < .3 ? WALLS[Math.floor(r() * WALLS.length)] : tint;
    let bestF = null;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, ax = p[i], az = p[i + 1], bx = p[j], bz = p[j + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .05) continue; const nx = dz / L, nz = -dx / L, N = [nx, 0, nz], mx = (ax + bx) / 2, mz = (az + bz) / 2;
      const rq = D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5), face = rq && ((rq.x - mx) * nx + (rq.z - mz) * nz) > 0 && rq.d < 20; if (face && L > 3 && (!bestF || L > bestF.L)) bestF = { L, mx, mz, nx, nz, dx: dx / L, dz: dz / L, d: rq.d };
      const party = !!D.bIdx.at(mx + nx * .9, mz + nz * .9), bays = Math.max(1, Math.round(L / 3.1)), blank = L < 1.9 || party || (k === 'ev' && !face && L < 7 && r() < .3);
      // en alt kat: temel duvarı yüksekse kendiliğinden pencereli bodrum olur; tür elle de seçilir
      const yer = D.G.at(mx + nx * .5, mz + nz * .5), acikta = base - yer, tip: AltKat | undefined = b.dv?.[i] || (party ? undefined : b.ak), oz = ozelBul(b, i, L), bod = acikta < 1.9 || L < 1.9 || oz ? 0 : tip ? Math.floor((acikta - 1.9) / fh) + 1 : acikta >= 2.1 && !party && k !== 'cami' && k !== 'hamam' ? 1 : 0;
      const Pu = (u, y) => [ax + dx / L * u, y, az + dz / L * u], dilim = (h, u, w, y0, y1, nb, c, sat) => quad(h, Pu(u, y0), Pu(w, y0), Pu(w, y1), Pu(u, y1), N, h === G.plain || h === G.stone ? [0, 0, (w - u) / 4, .75] : [tA / 4, sat / 4, tA / 4 + nb / 4, sat / 4 + .25], mulc(c, .72), c);
      const altKat = (q: AltKat, y0, sat) => {
        const y1 = y0 + fh, pg = (u, w) => { const kor = w - u < 1.5; dilim(kor ? G.plain : G[mat], u, w, y0, y1, Math.max(1, Math.round((w - u) / 3.1)), tint, sat); };
        if (q === 'dukkan') { dilim(G.shop, 0, L, y0, y1, Math.max(1, Math.round(L / 3.6)), [1, 1, 1], sat); return; } if (q === 'tas' || q === 'duz') { dilim(q === 'tas' ? G.stone : G.plain, 0, L, y0, y1, 1, q === 'tas' ? [.62, .6, .55] : tint, sat); return; } if (q === 'pencere' || L < 1.5) { pg(0, L); return; }
        // kapı duvarın ortasında, iki yanı pencereli
        const a = Math.max(0, L / 2 - .95), e = Math.min(L, L / 2 + .95); if (a > .05) { pg(0, a); pg(e, L); } dilim(G.plain, a, e, y0, y1, 1, tint, sat); const kx = mx + nx * .03, kz = mz + nz * .03, X = dx / L, Z = dz / L, ky = Math.max(y0, yer + .02), kh = Math.min(2.15, y1 - ky - .1);
        box(G.trim, kx, ky, kz, X, Z, .62, .06, kh + .1, [.88, .86, .8]); box(G.trim, kx + nx * .03, ky, kz + nz * .03, X, Z, .52, .06, kh, [.3, .17, .09]); for (const s of [.18, .62]) box(G.trim, kx + nx * .05, ky + kh * s, kz + nz * .05, X, Z, .36, .06, kh * .26, [.38, .23, .13]); box(G.metal, kx + nx * .1 + X * .4, ky + kh * .47, kz + nz * .1 + Z * .4, X, Z, .03, .05, .14, [.85, .75, .45]);
        const bs = ky - yer; if (bs > .12) { const ad = Math.max(1, Math.ceil(bs / .19)); for (let m = 0; m < ad; m++) box(G.stone, mx + nx * (.15 + (ad - m) * .15), yer - .4, mz + nz * (.15 + (ad - m) * .15), X, Z, .8, (ad - m) * .15 + .1, .4 + bs * (m + 1) / ad, [.66, .64, .6]); }
      };
      const tb = base - bod * fh; for (let m = 1; m <= bod; m++) altKat(m === bod ? tip || 'pencere' : 'pencere', base - m * fh, (tB + 4 - m) % 4);
      if (tb > b.lo - 1.2) quad(G.stone, [ax, b.lo - 1.2, az], [bx, b.lo - 1.2, bz], [bx, tb, bz], [ax, tb, az], N, [0, 0, L / 3, (tb - b.lo + 1.2) / 3], [.42, .4, .37], [.62, .6, .55]);
      for (let f = 0; f < b.f; f++) {
        const y0 = base + f * fh, y1 = y0 + fh, sh = b.d && f === 0 && face && L > 3.2, g = G[sh ? 'shop' : blank ? (k === 'ahsap' || k === 'abanaevi' || k === 'hamam' ? mat : 'plain') : mat], c = sh ? [1, 1, 1] : f === 0 && b.f > 2 && !sh ? accent : tint, u0 = tA / 4 + (f % 2) * 0, vv = k === 'cami' ? (f ? 0 : 1) + 2 * (tB % 2) : (tB + f) % 4, nb = sh ? Math.max(1, Math.round(L / 3.6)) : bays;
        if (f === 0 && tip && !oz && L > .8) { altKat(bod ? 'pencere' : tip, y0, k === 'cami' ? 1 : vv); continue; }
        // özel vitrinin yeri duvarda boş bırakılır (açıklık 2,95 m yüksek)
        if (oz && f === 0) { const P = (u, y) => [ax + dx / L * u, y, az + dz / L * u], dd = (h, u, w, y, n) => quad(h, P(u, y), P(w, y), P(w, y1), P(u, y1), N, h === G.plain ? [0, 0, (w - u) / 4, .75] : [u0, vv / 4, u0 + n / 4, vv / 4 + .25], mulc(c, y > y0 ? 1 : .66), c); for (const [u, w] of [[0, oz.u0], [oz.u1, L]]) if (w - u > .05) dd(blank || w - u < 1.9 ? G.plain : g, u, w, y0, Math.max(1, Math.round((w - u) / (sh ? 3.6 : 3.1)))); if (fh > 2.96) dd(G.plain, oz.u0, oz.u1, y0 + 2.95, 1); continue; }
        if (oz && OZEL[oz.tur].ust) { dilim(G.plain, 0, L, y0, y1, 1, tint, 0); continue; }
        quad(g, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], N, blank ? (g === G.plain ? [0, 0, L / 4, .75] : [u0, vv / 4, u0 + .03, vv / 4 + .25]) : [u0, vv / 4, u0 + nb / 4, vv / 4 + .25], mulc(c, f === 0 ? .66 : .97), c);
        // balkon
        if (k === 'ev' && b.f >= 3 && f > 0 && !blank && L > 5.5 && (face || r() < .25) && !party) { const W = Math.min(L / 2 - .5, 1.6 + (b.s % 3) * .7), off = (b.s % 2 ? 1 : -1) * Math.max(0, L / 2 - W - .6), cx = mx + dx / L * off + nx * .6, cz = mz + dz / L * off + nz * .6; if (!D.bIdx.at(cx + nx * .7, cz + nz * .7)) { box(G.trim, cx, y0 - .14, cz, dx / L, dz / L, W, .6, .16, mulc(tint, .92)); const rk = b.s % 5 < 2; if (rk) { box(G.plain, cx + nx * .57, y0, cz + nz * .57, dx / L, dz / L, W, .05, .85, tint); for (const e of [-1, 1]) box(G.plain, cx + dx / L * (W - .05) * e, y0, cz + dz / L * (W - .05) * e, dx / L, dz / L, .05, .6, .85, tint); } else { for (const h of [.3, .6, .92]) box(G.metal, cx + nx * .57, y0 + h, cz + nz * .57, dx / L, dz / L, W, .02, .045, [.8, .8, .8]); for (let q = -W; q <= W + .01; q += W / 4) box(G.metal, cx + nx * .57 + dx / L * q, y0, cz + nz * .57 + dz / L * q, dx / L, dz / L, .018, .018, .95, [.8, .8, .8]); for (const e of [-1, 1]) for (const h of [.3, .6, .92]) box(G.metal, cx + dx / L * W * e, y0 + h, cz + dz / L * W * e, dx / L, dz / L, .02, .58, .045, [.8, .8, .8]); } if (r() < .12) dish.push([cx + nx * .75, y0 + 1.1, cz + nz * .75, Math.PI * .85]); } }
      }
      if (par) { quad(G.plain, [ax, top, az], [bx, top, bz], [bx, top + par, bz], [ax, top + par, az], N, [0, 0, L / 4, .2], tint); quad(G.plain, [bx, top, bz], [ax, top, az], [ax, top + par, az], [bx, top + par, bz], [-nx, 0, -nz], [0, 0, L / 4, .2], mulc(tint, .8)); }
      const elle = tip === 'dukkan' && !oz && L > 1.9, genel = elle || !!b.d && !!face && !party && L > 3.2 && (!tip || !!oz), yt = elle ? tb : base; if (genel || oz) shops.push({ x: mx, z: mz, ax, az, nx, nz, dx: dx / L, dz: dz / L, L, y: yt + 2.18, taban: yt, s: b.s + i, i, key: b.key!, ds: b.ds || {}, genel, oz, kat: b.f, fh });
    }
    // çatı
    if (hip) {
      const { cx, cz, ux, uz } = o, e = .45, w = o.w + e, h = o.h + e, rh = Math.min(3.4, h * (k === 'ahsap' || b.f < 3 ? .56 : .48)), y = top - .02, rl = w - h, P = (a, c, yy) => [cx + ux * a - uz * c, yy, cz + uz * a + ux * c], s = Math.hypot(h, rh), ny = h / s, nq = rh / s, t = .34, sh = [.86 + r() * .28, .86 + r() * .2, .86 + r() * .18]; b.ry = y + rh;
      const V = (a, c, yy, n, u, v) => { const q = P(a, c, yy); return G.roof.v(q[0], q[1], q[2], ux * n[0] - uz * n[2], n[1], uz * n[0] + ux * n[2], u * t, v * t, ...sh); };
      for (const q of [-1, 1]) { const N = [0, ny, q * nq], a = V(-w, q * h, y, N, -w, 0), c = V(w, q * h, y, N, w, 0), d = V(rl, 0, y + rh, N, rl, s), f = V(-rl, 0, y + rh, N, -rl, s); q > 0 ? G.roof.q(a, c, d, f) : G.roof.q(c, a, f, d); const M = [q * nq, ny, 0], g = V(q * w, -h, y, M, -h, 0), i = V(q * w, h, y, M, h, 0), j = V(q * rl, 0, y + rh, M, 0, s); q > 0 ? G.roof.i.push(i, g, j) : G.roof.i.push(g, i, j); }
      box(G.trim, cx, y - .16, cz, ux, uz, w, h, .16, k === 'ahsap' ? [.3, .24, .18] : k === 'abanaevi' ? [.95, .94, .9] : [.86, .83, .77]);
      if (b.a > 40 && r() < .8) { const a = (r() - .5) * w, c = (r() < .5 ? -1 : 1) * h * .42; const q = P(a, c, y + rh * .4); box(G.plain, q[0], q[1], q[2], ux, uz, .28, .34, rh * .6 + .9, [.72, .5, .42]); box(G.trim, q[0], q[1] + rh * .6 + .9, q[2], ux, uz, .36, .42, .1, [.7, .68, .64]); }
      if (k === 'ev' && b.a > 60 && r() < .38) { const a = Math.atan2(ux, uz), sg = (uz * 0 + (ux) >= 0 ? 1 : -1), c = sg * h * .5, q = P((r() - .5) * rl, c, y + rh * .5 + .15); solar.push([q[0], q[1], q[2]]); }
    } else if (cok) { // girintili ve köşeli binalar
      const y = top - .02, eg = Math.min(.5, 3.8 / (cok.tepe + .45)), sl = Math.hypot(1, eg), sh = [.86 + r() * .28, .86 + r() * .2, .86 + r() * .18], Yt = q => y + (q + .45) * eg; b.ry = Yt(cok.tepe);
      const uc = (g, A, B, C, N, uv, c) => { const nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nz = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]), v = [A, B, C].map(P => g.v(P[0], P[1], P[2], N[0], N[1], N[2], ...uv(P), c[0], c[1], c[2])); nx * N[0] + ny * N[1] + nz * N[2] >= 0 ? g.i.push(v[0], v[1], v[2]) : g.i.push(v[0], v[2], v[1]); };
      for (const q of cok.parca) { const N = [-q.e.nx * eg / sl, 1 / sl, -q.e.nz * eg / sl], uv = P => [(P[0] * q.e.ux + P[2] * q.e.uz) * .34, (P[1] - y) / eg * sl * .34], [A, B, C, E] = [[q.a, q.t0], [q.b, q.t0], [q.c, q.t1], [q.d, q.t1]].map(([w, t]: any) => [w[0], Yt(t), w[1]]); uc(G.roof, A, B, C, N, uv, sh); uc(G.roof, A, C, E, N, uv, sh); }
      for (const q of cok.kapak) for (const t of ucgenle(q.p)) uc(G.roof, ...(t.map(i => [q.p[i][0], Yt(q.t), q.p[i][1]]) as [any, any, any]), [0, 1, 0], P => [P[0] * .34, P[2] * .34], sh);
      const sc = k === 'ahsap' ? [.3, .24, .18] : k === 'abanaevi' ? [.95, .94, .9] : [.86, .83, .77], dz = cok.dis; dz.forEach((A, i) => { const B = dz[(i + 1) % dz.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; quad(G.trim, [A[0], y - .16, A[1]], [B[0], y - .16, B[1]], [B[0], y, B[1]], [A[0], y, A[1]], [(B[1] - A[1]) / L, 0, -(B[0] - A[0]) / L], [0, 0, 1, 1], sc); }); for (const t of ucgenle(dz)) uc(G.trim, ...(t.map(i => [dz[i][0], y - .16, dz[i][1]]) as [any, any, any]), [0, -1, 0], () => [0, 0], sc.map(v => v * .6));
      if (b.a > 40) { let u = null; for (const q of cok.parca) if (q.t0 < -.4) { const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1]); if (!u || L > u.L) u = { L, q }; } const { a, b: c, e } = u.q, ic = Math.min(1.6, cok.tepe * .5), X = (a[0] + c[0]) / 2 + e.nx * (ic + .45), Z = (a[1] + c[1]) / 2 + e.nz * (ic + .45), yy = Yt(ic); box(G.plain, X, yy - .5, Z, e.ux, e.uz, .28, .34, 1.7, [.72, .5, .42]); box(G.trim, X, yy + 1.2, Z, e.ux, e.uz, .36, .42, .1, [.7, .68, .64]); }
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
  for (const k of ['apt', 'house', 'wood', 'blue', 'shop', 'official', 'hatil', 'mosque']) add(k, { map: F[k].map, roughnessMap: F[k].mr, metalnessMap: F[k].mr, metalness: 1, bumpMap: F[k].bump, bumpScale: 1.6, envMapIntensity: 1 });
  add('plain', { roughness: .93 }); add('stone', { roughness: .95 }); add('roof', { map: roofT, roughness: .85 }); add('dome', { roughness: .45, metalness: .55 }); add('trim', { roughness: .85 }); const mt = add('metal', { roughness: .4, metalness: .7 }); if (mt) mt.castShadow = false; // ince korkuluklar gölge haritasında zaten seçilmiyor
  // güneş enerjisi: iki panel + depo (güneye bakar)
  if (solar.length) {
    const g = new Geo; const S = .72; for (const s of [-.52, .52]) { const a = g.v(s - .48, 0, .9, 0, S, S, 0, 0, .05, .07, .13), b = g.v(s + .48, 0, .9, 0, S, S, 1, 0, .05, .07, .13), c = g.v(s + .48, 1.25, -.3, 0, S, S, 1, 1, .08, .11, .2), d = g.v(s - .48, 1.25, -.3, 0, S, S, 0, 1, .08, .11, .2); g.q(a, b, c, d); } const N = 12, id = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, y = Math.cos(a), z = Math.sin(a); id.push(g.v(-.95, 1.5 + y * .27, -.45 + z * .27, 0, y, z, 0, 0, .82), g.v(.95, 1.5 + y * .27, -.45 + z * .27, 0, y, z, 0, 0, .82)); } for (let i = 0; i < N; i++) g.q(id[i * 2], id[i * 2 + 2], id[i * 2 + 3], id[i * 2 + 1]); for (const x of [-.95, .95]) { const v = [g.v(x - .03, 0, -.45, 0, 0, 1, 0, 0, .5), g.v(x + .03, 0, -.45, 0, 0, 1, 0, 0, .5), g.v(x + .03, 1.4, -.45, 0, 0, 1, 0, 0, .5), g.v(x - .03, 1.4, -.45, 0, 0, 1, 0, 0, .5)]; g.q(v[0], v[1], v[2], v[3]); }
    const m = new T.InstancedMesh(g.build(), mal('solar', { roughness: .25, metalness: .5, side: T.DoubleSide }), solar.length), M = new T.Matrix4; solar.forEach((s, i) => m.setMatrixAt(i, M.makeTranslation(s[0], s[1], s[2]))); m.castShadow = true; grp.add(m); m.computeBoundingSphere();
  }
  if (dish.length) { const g = new T.SphereGeometry(.62, 16, 5, 0, 6.29, 0, .55).rotateX(-Math.PI / 2 + .5).translate(0, -.2, .5), m = new T.InstancedMesh(g, mal('dish', { vertexColors: false, color: 0xd8d8d4, roughness: .5, side: T.DoubleSide }), dish.length), M = new T.Matrix4; dish.forEach((s, i) => m.setMatrixAt(i, M.makeRotationY(s[3]).setPosition(s[0], s[1], s[2]))); grp.add(m); m.computeBoundingSphere(); }
  return { grp, shops, plates };
}

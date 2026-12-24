// Gerçek OSM taban çizgilerinden binalar, çatılar, camiler
import * as T from 'three';
import { Geo } from './dunya.js';
import { rng, lerp, polyArea } from './geo.js';
import { facades, roofTexture } from './tex.js';
const hex = h => { const c = new T.Color(h); return [c.r, c.g, c.b]; };
const WALLS = ['#f3efe4', '#efe6d0', '#f0dcc0', '#e9cfae', '#f2e3b8', '#e8ddd0', '#dfe5e3', '#eccdb8', '#f6f4ee', '#d9e2d2', '#f4e9d6', '#e6d3c4'].map(hex);
const WOODT = [[1, 1, 1], [1.25, 1.05, .9], [.85, .85, .88], [1.5, 1.35, 1.15]];

// en küçük alanlı yönlü dikdörtgen
function obb(p) {
  let best = null;
  for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, dx = p[j] - p[i], dz = p[j + 1] - p[i + 1], L = Math.hypot(dx, dz); if (L < .5) continue; const ux = dx / L, uz = dz / L; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let k = 0; k < p.length; k += 2) { const u = p[k] * ux + p[k + 1] * uz, v = -p[k] * uz + p[k + 1] * ux; a = Math.min(a, u); b = Math.max(b, u); c = Math.min(c, v); d = Math.max(d, v); } const A = (b - a) * (d - c); if (!best || A < best.A) best = { A, ux, uz, a, b, c, d }; }
  let { ux, uz, a, b, c, d } = best; const mu = (a + b) / 2, mv = (c + d) / 2; let w = (b - a) / 2, h = (d - c) / 2; const cx = mu * ux - mv * uz, cz = mu * uz + mv * ux; if (h > w) { [w, h] = [h, w];[ux, uz] = [-uz, ux]; } return { cx, cz, ux, uz, w, h, A: best.A };
}

export function buildBuildings(scene, D) {
  const F = facades(), G = {}; for (const k of ['apt', 'house', 'wood', 'blue', 'shop', 'official', 'mosque', 'plain', 'stone', 'roof', 'dome', 'trim', 'metal']) G[k] = new Geo;
  const chim = [], solar = [], dish = [], awn = [], shops = [], plates = [];
  const quad = (g, a, b, c, d, n, uv, k0, k1 = k0) => { const v = [g.v(...a, ...n, uv[0], uv[1], ...k0), g.v(...b, ...n, uv[2], uv[1], ...k0), g.v(...c, ...n, uv[2], uv[3], ...k1), g.v(...d, ...n, uv[0], uv[3], ...k1)]; g.q(v[0], v[3], v[2], v[1]); };
  const box = (g, cx, y0, cz, ux, uz, w, d, h, col) => { const P = (a, b, y) => [cx + ux * a - uz * b, y, cz + uz * a + ux * b], s = [[-w, -d, w, -d, uz, -ux], [w, -d, w, d, ux, uz], [w, d, -w, d, -uz, ux], [-w, d, -w, -d, -ux, -uz]]; for (const [a, b, c, e, nx, nz] of s) quad(g, P(a, b, y0), P(c, e, y0), P(c, e, y0 + h), P(a, b, y0 + h), [nx, 0, nz], [0, 0, 1, 1], col); quad(g, P(-w, -d, y0 + h), P(w, -d, y0 + h), P(w, d, y0 + h), P(-w, d, y0 + h), [0, 1, 0], [0, 0, 1, 1], col); quad(g, P(w, -d, y0), P(-w, -d, y0), P(-w, d, y0), P(w, d, y0), [0, -1, 0], [0, 0, 1, 1], col.map(v => v * .6)); };
  const mulc = (c, k) => c.map(v => v * k);

  for (const b of D.blds) {
    const r = rng(b.s + 1), p = b.p, n = p.length, k = b.k, fh = k === 'cami' ? 3.6 : k === 'resmi' ? 3.4 : k === 'hamam' ? 4.4 : 2.95, fr = [0, 0, 0]; for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, L = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]), nx = (p[j + 1] - p[i + 1]) / (L || 1), nz = -(p[j] - p[i]) / (L || 1), mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2, q = L > 3 && D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5); if (q && (q.x - mx) * nx + (q.z - mz) * nz > 0 && L / (q.d + 4) > fr[0]) { fr[0] = L / (q.d + 4); fr[1] = D.G.at(mx + nx * .4, mz + nz * .4); fr[2] = 1; } } const base = (fr[2] ? Math.min(Math.max(fr[1], b.lo), b.lo + 3.2) : b.b) + .18, top = base + b.f * fh, tint = k === 'ahsap' ? WOODT[Math.floor(r() * 4)] : k === 'abanaevi' ? [1, 1, 1] : k === 'cami' ? hex('#f1ede2') : k === 'hamam' ? hex('#c9b899') : k === 'resmi' ? WALLS[[0, 1, 8][Math.floor(r() * 3)]] : WALLS[Math.floor(r() * WALLS.length)];
    const mat = k === 'ahsap' ? 'wood' : k === 'abanaevi' ? 'blue' : k === 'cami' ? 'mosque' : k === 'resmi' || k === 'ticari' ? 'official' : k === 'hamam' ? 'stone' : b.f >= 3 ? 'apt' : 'house'; b.top = top;
    const o = obb(p), rect = b.a / o.A > .8 && b.a < 700, hip = rect && k !== 'cami' && k !== 'hamam' && (b.f < 5 || r() < .7), par = hip ? 0 : .7, tA = Math.floor(r() * 4), tB = Math.floor(r() * 4), accent = r() < .3 ? WALLS[Math.floor(r() * WALLS.length)] : tint;
    let bestF = null;
    for (let i = 0; i < n; i += 2) {
      const j = (i + 2) % n, ax = p[i], az = p[i + 1], bx = p[j], bz = p[j + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .05) continue; const nx = dz / L, nz = -dx / L, N = [nx, 0, nz], mx = (ax + bx) / 2, mz = (az + bz) / 2;
      const rq = D.roadIdx.near(mx + nx * 2, mz + nz * 2, 22, a => a.r.w >= 4.5), face = rq && ((rq.x - mx) * nx + (rq.z - mz) * nz) > 0 && rq.d < 20; if (face && L > 3 && (!bestF || L > bestF.L)) bestF = { L, mx, mz, nx, nz, dx: dx / L, dz: dz / L, d: rq.d };
      const party = !!D.bIdx.at(mx + nx * .9, mz + nz * .9), bays = Math.max(1, Math.round(L / 3.1)), blank = L < 1.9 || party || (k === 'ev' && !face && L < 7 && r() < .3);
      quad(G.stone, [ax, b.lo - 1.2, az], [bx, b.lo - 1.2, bz], [bx, base, bz], [ax, base, az], N, [0, 0, L / 3, (base - b.lo + 1.2) / 3], [.42, .4, .37], [.62, .6, .55]);
      for (let f = 0; f < b.f; f++) {
        const y0 = base + f * fh, y1 = y0 + fh, sh = b.d && f === 0 && face && L > 3.2, g = G[sh ? 'shop' : blank ? (k === 'ahsap' || k === 'abanaevi' || k === 'hamam' ? mat : 'plain') : mat], c = sh ? [1, 1, 1] : f === 0 && b.f > 2 && !sh ? accent : tint, u0 = tA / 4 + (f % 2) * 0, vv = k === 'cami' ? (f ? 0 : 1) + 2 * (tB % 2) : (tB + f) % 4, nb = sh ? Math.max(1, Math.round(L / 3.6)) : bays;
        const sx = blank && g !== G.plain ? .02 : 0; quad(g, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], N, blank ? (g === G.plain ? [0, 0, L / 4, .75] : [u0, vv / 4, u0 + .03, vv / 4 + .25]) : [u0, vv / 4, u0 + nb / 4, vv / 4 + .25], mulc(c, f === 0 ? .66 : .97), c);
        // balkon
        if (k === 'ev' && b.f >= 3 && f > 0 && !blank && L > 5.5 && (face || r() < .25) && !party) { const W = Math.min(L / 2 - .5, 1.6 + (b.s % 3) * .7), off = (b.s % 2 ? 1 : -1) * Math.max(0, L / 2 - W - .6), cx = mx + dx / L * off + nx * .6, cz = mz + dz / L * off + nz * .6; if (!D.bIdx.at(cx + nx * .7, cz + nz * .7)) { box(G.trim, cx, y0 - .14, cz, dx / L, dz / L, W, .6, .16, mulc(tint, .92)); const rk = b.s % 5 < 2; if (rk) { box(G.plain, cx + nx * .57, y0, cz + nz * .57, dx / L, dz / L, W, .05, .85, tint); for (const e of [-1, 1]) box(G.plain, cx + dx / L * (W - .05) * e, y0, cz + dz / L * (W - .05) * e, dx / L, dz / L, .05, .6, .85, tint); } else { for (const h of [.3, .6, .92]) box(G.metal, cx + nx * .57, y0 + h, cz + nz * .57, dx / L, dz / L, W, .02, .045, [.8, .8, .8]); for (let q = -W; q <= W + .01; q += W / 4) box(G.metal, cx + nx * .57 + dx / L * q, y0, cz + nz * .57 + dz / L * q, dx / L, dz / L, .018, .018, .95, [.8, .8, .8]); for (const e of [-1, 1]) for (const h of [.3, .6, .92]) box(G.metal, cx + dx / L * W * e, y0 + h, cz + dz / L * W * e, dx / L, dz / L, .02, .58, .045, [.8, .8, .8]); } if (r() < .12) dish.push([cx + nx * .75, y0 + 1.1, cz + nz * .75, Math.PI * .85]); } }
      }
      if (par) { quad(G.plain, [ax, top, az], [bx, top, bz], [bx, top + par, bz], [ax, top + par, az], N, [0, 0, L / 4, .2], tint); quad(G.plain, [bx, top, bz], [ax, top, az], [ax, top + par, az], [bx, top + par, bz], [-nx, 0, -nz], [0, 0, L / 4, .2], mulc(tint, .8)); }
      if (b.d && face && L > 3.2) shops.push({ x: mx, z: mz, nx, nz, dx: dx / L, dz: dz / L, L, y: base + 2.35, s: b.s + i });
    }
    // çatı
    if (hip) {
      const { cx, cz, ux, uz } = o, e = .45, w = o.w + e, h = o.h + e, rh = Math.min(3.4, h * (k === 'ahsap' || b.f < 3 ? .56 : .48)), y = top - .02, rl = w - h, P = (a, c, yy) => [cx + ux * a - uz * c, yy, cz + uz * a + ux * c], s = Math.hypot(h, rh), ny = h / s, nq = rh / s, t = .34, sh = [.86 + r() * .28, .86 + r() * .2, .86 + r() * .18]; b.ry = y + rh;
      const V = (a, c, yy, n, u, v) => { const q = P(a, c, yy); return G.roof.v(...q, ux * n[0] - uz * n[2], n[1], uz * n[0] + ux * n[2], u * t, v * t, ...sh); };
      for (const q of [-1, 1]) { const N = [0, ny, q * nq], a = V(-w, q * h, y, N, -w, 0), c = V(w, q * h, y, N, w, 0), d = V(rl, 0, y + rh, N, rl, s), f = V(-rl, 0, y + rh, N, -rl, s); q > 0 ? G.roof.q(a, c, d, f) : G.roof.q(c, a, f, d); const M = [q * nq, ny, 0], g = V(q * w, -h, y, M, -h, 0), i = V(q * w, h, y, M, h, 0), j = V(q * rl, 0, y + rh, M, 0, s); q > 0 ? G.roof.i.push(i, g, j) : G.roof.i.push(g, i, j); }
      box(G.trim, cx, y - .16, cz, ux, uz, w, h, .16, k === 'ahsap' ? [.3, .24, .18] : k === 'abanaevi' ? [.95, .94, .9] : [.86, .83, .77]);
      if (b.a > 40 && r() < .8) { const a = (r() - .5) * w, c = (r() < .5 ? -1 : 1) * h * .42; const q = P(a, c, y + rh * .4); box(G.plain, q[0], q[1], q[2], ux, uz, .28, .34, rh * .6 + .9, [.72, .5, .42]); box(G.trim, q[0], q[1] + rh * .6 + .9, q[2], ux, uz, .36, .42, .1, [.7, .68, .64]); }
      if (k === 'ev' && b.a > 60 && r() < .38) { const a = Math.atan2(ux, uz), sg = (uz * 0 + (ux) >= 0 ? 1 : -1), c = sg * h * .5, q = P((r() - .5) * rl, c, y + rh * .5 + .15); solar.push([q[0], q[1], q[2]]); }
    } else if (k === 'hamam' || k === 'cami' || true) {
      const sh = new T.Shape(); for (let i = 0; i < n; i += 2) sh.lineTo(p[i], p[i + 1]); const tri = T.ShapeUtils.triangulateShape(sh.getPoints().slice(0, n / 2), []), id = []; for (let i = 0; i < n; i += 2) id.push(G.trim.v(p[i], top + (k === 'cami' || k === 'hamam' ? par * .6 : .05), p[i + 1], 0, 1, 0, 0, 0, .56, .54, .5)); for (const t of tri) G.trim.i.push(id[t[0]], id[t[2]], id[t[1]]);
      if (k === 'ev' && r() < .7) solar.push([o.cx, top + .1, o.cz]);
    }
    const dome = (x, y, z, R, sq = 1, c = [.50, .55, .58]) => { const N = 28, M = 9, id = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, e = j / M * 1.5708, cx = Math.cos(a) * Math.cos(e), cy = Math.sin(e), cz = Math.sin(a) * Math.cos(e), sd = i % 2 ? .93 : 1; id.push(G.dome.v(x + cx * R, y + cy * R * sq, z + cz * R, cx, cy, cz, 0, 0, c[0] * sd, c[1] * sd, c[2] * sd)); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; G.dome.q(id[a], id[a + N + 1], id[a + N + 2], id[a + 1]); } cyl(G.metal, x, y + R * sq, z, .05, .05, 1.2, 6, [1, .8, .35]); };
    const cyl = (g, x, y, z, r0, r1, h, N, c) => { const id = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, cx = Math.cos(a), cz = Math.sin(a), s = (r0 - r1) / h; id.push(g.v(x + cx * r0, y, z + cz * r0, cx, s, cz, i / N * 2, 0, ...c), g.v(x + cx * r1, y + h, z + cz * r1, cx, s, cz, i / N * 2, h / 3, ...c)); } for (let i = 0; i < N; i++) g.q(id[i * 2], id[i * 2 + 1], id[i * 2 + 3], id[i * 2 + 2]); };
    if (k === 'cami') {
      const R = Math.min(o.h * .82, 9), y = top + .3; cyl(G.plain, o.cx, y - .4, o.cz, R * 1.04, R * 1.04, 1.7, 28, tint); dome(o.cx, y + 1.3, o.cz, R, .78); const P = (a, c) => [o.cx + o.ux * a - o.uz * c, o.cz + o.uz * a + o.ux * c];
      if (o.w > 6 && o.h > 5) for (const a of [-1, 1]) for (const c of [-1, 1]) { const q = P(a * (o.w - 1.5), c * (o.h - 1.5)); if (D.bIdx.at(q[0], q[1]) === b) dome(q[0], top + .3, q[1], 1.15, .8); }
      const q = P(o.w + .4, o.h + .4), s = hex('#ece7da'), hh = 24 + (b.s % 5), yb = D.G.at(q[0], q[1]) - .5; cyl(G.plain, q[0], yb, q[1], 1.55, 1.55, 6, 8, s); cyl(G.plain, q[0], yb + 6, q[1], 1.5, 1.0, 1.6, 16, s); cyl(G.plain, q[0], yb + 7.6, q[1], 1, .92, hh * .52, 16, s);
      let yy = yb + 7.6 + hh * .52; cyl(G.plain, q[0], yy, q[1], .95, 1.7, .9, 16, s); cyl(G.trim, q[0], yy + .9, q[1], 1.72, 1.72, .95, 16, mulc(s, .95)); { const id = []; const c0 = G.trim.v(q[0], yy + .95, q[1], 0, 1, 0, 0, 0, .8); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.2832; id.push(G.trim.v(q[0] + Math.cos(a) * 1.7, yy + .95, q[1] + Math.sin(a) * 1.7, 0, 1, 0, 0, 0, .8)); } for (let i = 0; i < 16; i++) G.trim.i.push(c0, id[i + 1], id[i]); }
      cyl(G.plain, q[0], yy + .9, q[1], .82, .8, 4.6, 16, s); cyl(G.dome, q[0], yy + 5.5, q[1], 1.02, .02, 5.2, 16, [.5, .55, .58]); cyl(G.metal, q[0], yy + 10.6, q[1], .06, .04, 1.3, 6, [1, .8, .35]); b.ry = yy + 11;
    }
    if (k === 'hamam') { const m = Math.max(1, Math.round(o.w / o.h)); for (let i = 0; i < m; i++) { const a = (i + .5) / m * 2 * o.w - o.w; dome(o.cx + o.ux * a, top + .2, o.cz + o.uz * a, o.h * .7, .7, [.6, .56, .5]); } }
    if (b.n && bestF && !/^\d/.test(b.n)) plates.push({ ...bestF, y: base + Math.min(b.f, 2) * fh - .15, t: b.n });
  }
  const grp = new T.Group(); scene.add(grp);
  const add = (k, o) => { const g = G[k]; if (!g.i.length) return; const m = new T.Mesh(g.build(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, ...o })); m.castShadow = m.receiveShadow = true; grp.add(m); return m; };
  for (const k of ['apt', 'house', 'wood', 'blue', 'shop', 'official', 'mosque']) add(k, { map: F[k].map, roughnessMap: F[k].mr, metalnessMap: F[k].mr, metalness: 1, bumpMap: F[k].bump, bumpScale: 1.6, envMapIntensity: 1 });
  add('plain', { roughness: .93 }); add('stone', { roughness: .95 }); add('roof', { map: roofTexture(), roughness: .85 }); add('dome', { roughness: .45, metalness: .55 }); add('trim', { roughness: .85 }); add('metal', { roughness: .4, metalness: .7 });
  // güneş enerjisi: iki panel + depo (güneye bakar)
  if (solar.length) {
    const g = new Geo; const S = .72; for (const s of [-.52, .52]) { const a = g.v(s - .48, 0, .9, 0, S, S, 0, 0, .05, .07, .13), b = g.v(s + .48, 0, .9, 0, S, S, 1, 0, .05, .07, .13), c = g.v(s + .48, 1.25, -.3, 0, S, S, 1, 1, .08, .11, .2), d = g.v(s - .48, 1.25, -.3, 0, S, S, 0, 1, .08, .11, .2); g.q(a, b, c, d); } const N = 12, id = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, y = Math.cos(a), z = Math.sin(a); id.push(g.v(-.95, 1.5 + y * .27, -.45 + z * .27, 0, y, z, 0, 0, .82), g.v(.95, 1.5 + y * .27, -.45 + z * .27, 0, y, z, 0, 0, .82)); } for (let i = 0; i < N; i++) g.q(id[i * 2], id[i * 2 + 2], id[i * 2 + 3], id[i * 2 + 1]); for (const x of [-.95, .95]) { const v = [g.v(x - .03, 0, -.45, 0, 0, 1, 0, 0, .5), g.v(x + .03, 0, -.45, 0, 0, 1, 0, 0, .5), g.v(x + .03, 1.4, -.45, 0, 0, 1, 0, 0, .5), g.v(x - .03, 1.4, -.45, 0, 0, 1, 0, 0, .5)]; g.q(...v); }
    const m = new T.InstancedMesh(g.build(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .25, metalness: .5, side: T.DoubleSide }), solar.length), M = new T.Matrix4; solar.forEach((s, i) => m.setMatrixAt(i, M.makeTranslation(s[0], s[1], s[2]))); m.castShadow = true; grp.add(m); m.computeBoundingSphere();
  }
  if (dish.length) { const g = new T.SphereGeometry(.62, 16, 5, 0, 6.29, 0, .55).rotateX(-Math.PI / 2 + .5).translate(0, -.2, .5), m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: 0xd8d8d4, roughness: .5, side: T.DoubleSide }), dish.length), M = new T.Matrix4; dish.forEach((s, i) => m.setMatrixAt(i, M.makeRotationY(s[3]).setPosition(s[0], s[1], s[2]))); grp.add(m); m.computeBoundingSphere(); }
  return { grp, shops, plates };
}

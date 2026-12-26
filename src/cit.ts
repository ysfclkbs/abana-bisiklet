// Çitler: düzenleme modunda çizilen ahşap çit, demir korkuluk, tel örgü, taş duvar ve çalı
import * as T from 'three';
import { Geo, rng } from './geo';
import { canvas, tex } from './tex';
import { doku, dokuMat } from './cephe';
import { YAPRAK, kumeUV, yaprakMat } from './yaprak';
import type { CitTur, Dunya } from './tipler';
export const CIT: Record<CitTur, { ad: string; h: number; r: string }> = { ahsap: { ad: 'Ahşap çit', h: 1.1, r: '#a9784a' }, demir: { ad: 'Demir korkuluk', h: 1.4, r: '#2b3033' }, tel: { ad: 'Tel örgü', h: 1.8, r: '#8f999c' }, duvar: { ad: 'Bahçe duvarı', h: 1.2, r: '#cbbfa8' }, cali: { ad: 'Çalı', h: 1.1, r: '#4f7d38' } };
/** Fotoğrafa göre beton perde duvar olarak çizilen duvarlar (kullanıcı renk seçmediyse) */
export const PERDE = ['n53'];
type P3 = [number, number, number];
let DOKU: Record<string, { map: T.Texture; nr: T.Texture }>;
export async function citYukle() { const ad = ['tahta', 'tasduvar', 'beton'], d = await Promise.all(ad.map(a => doku(a))); DOKU = Object.fromEntries(ad.map((a, i) => [a, d[i]])); }
// A'dan B'ye uzanan dikdörtgen kesitli çubuk: w yatay, h dikey yarı kalınlık. uv metre cinsindendir; du dokunun kaydırması
function cubuk(g: Geo, A: P3, B: P3, w: number, h: number, c: number[], uc = true, du = 0, yatik = true) {
  const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L, k = (P: P3, a: number, b: number): P3 => [P[0] + nx * w * a, P[1] + h * b, P[2] + nz * w * a];
  const yuz = (p: P3[], n: P3, en: number, boy: number, s = 1) => { const u = [[0, 0], [boy, 0], [boy, en], [0, en]], v = p.map((q, i) => { const [a, b] = u[i]; return g.v(q[0], q[1], q[2], n[0], n[1], n[2], (yatik === (g.dik ?? false) ? b : a) + du, (yatik === (g.dik ?? false) ? a : b) + du * .37, c[0] * s, c[1] * s, c[2] * s); }); g.q(v[0], v[1], v[2], v[3]); };
  yuz([k(A, 1, -1), k(B, 1, -1), k(B, 1, 1), k(A, 1, 1)], [nx, 0, nz], h * 2, L); yuz([k(B, -1, -1), k(A, -1, -1), k(A, -1, 1), k(B, -1, 1)], [-nx, 0, -nz], h * 2, L); yuz([k(A, 1, 1), k(B, 1, 1), k(B, -1, 1), k(A, -1, 1)], [0, 1, 0], w * 2, L); yuz([k(A, -1, -1), k(B, -1, -1), k(B, 1, -1), k(A, 1, -1)], [0, -1, 0], w * 2, L, .6);
  if (uc) { yuz([k(A, -1, -1), k(A, 1, -1), k(A, 1, 1), k(A, -1, 1)], [-dx / L, 0, -dz / L], h * 2, w * 2); yuz([k(B, 1, -1), k(B, -1, -1), k(B, -1, 1), k(B, 1, 1)], [dx / L, 0, dz / L], h * 2, w * 2); }
}
const dikme = (g: Geo, x: number, y0: number, y1: number, z: number, ux: number, uz: number, e: number, w: number, c: number[], du = 0) => cubuk(g, [x - ux * e, (y0 + y1) / 2, z - uz * e], [x + ux * e, (y0 + y1) / 2, z + uz * e], w, (y1 - y0) / 2, c, true, du, false);
// dörtgen tabandan sivri uca: direk başlığı, mızrak ucu, sivri tahta
function sivri(g: Geo, x: number, y: number, z: number, ux: number, uz: number, e: number, w: number, h: number, c: number[], ue = 0) { const P = (a: number, b: number, q: number): P3 => [x + ux * a - uz * b, y + q, z + uz * a + ux * b], T_: [P3, P3, P3, P3][] = [[P(-e, w, 0), P(e, w, 0), P(ue, ue ? w : 0, h), P(-ue, ue ? w : 0, h)], [P(e, -w, 0), P(-e, -w, 0), P(-ue, ue ? -w : 0, h), P(ue, ue ? -w : 0, h)], [P(e, w, 0), P(e, -w, 0), P(ue, ue ? -w : 0, h), P(ue, ue ? w : 0, h)], [P(-e, -w, 0), P(-e, w, 0), P(-ue, ue ? w : 0, h), P(-ue, ue ? -w : 0, h)]]; for (const t of T_) { const a = t[0], b = t[1], d = t[2], X = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], Y = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]], L = Math.hypot(...n as P3) || 1, v = t.map((q, i) => g.v(q[0], q[1], q[2], n[0] / L, n[1] / L, n[2] / L, i & 1 ? .1 : 0, i > 1 ? .1 : 0, c[0], c[1], c[2])); g.q(v[0], v[1], v[2], v[3]); } }
// yuvarlak boru
function boru(g: Geo, A: P3, B: P3, r: number, c: number[], n = 7) { const d = new T.Vector3(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), w = d.clone().cross(u), id: number[] = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, x = u.x * Math.cos(a) + w.x * Math.sin(a), y = u.y * Math.cos(a) + w.y * Math.sin(a), z = u.z * Math.cos(a) + w.z * Math.sin(a); for (const P of [A, B]) id.push(g.v(P[0] + x * r, P[1] + y * r, P[2] + z * r, x, y, z, 0, 0, c[0], c[1], c[2])); } for (let i = 0; i < n; i++) g.q(id[i * 2], id[i * 2 + 2], id[i * 2 + 3], id[i * 2 + 1]); }
/** Dokuyu ortalamasına böler: parçanın kendi rengi aynen görünür, doku yalnız ton katar */
function boyali(ad: string, s: number, o: T.MeshStandardMaterialParameters = {}) { const d = DOKU[ad], map = d.map.clone(), nr = d.nr.clone(); map.repeat.set(s, s); nr.repeat.set(s, s); const m = dokuMat({ map, nr }, { vertexColors: true, onBeforeCompile: (q: any) => { q.fragmentShader = q.fragmentShader.replace('#include <map_fragment>', '{ vec3 o=max(textureLod(map,vec2(.5),20.).rgb,vec3(.02)); diffuseColor.rgb*=mix(vec3(1.),texture2D(map,vMapUv).rgb/o,.85); }'); }, ...o } as any); m.customProgramCacheKey = () => 'cit'; return m; }

/** Kalıp izli, akıntı lekeli beton; dokunun bir yinelenmesi 6 m en, 3 m boydur */
let perde: T.Material | null = null;
export const perdeMat = () => perde ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: .93, map: tex(canvas(1024, 512, c => {
  const r = rng(909); c.fillStyle = '#b4b0a5'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 5200; i++) { const l = 140 + r() * 70, s = 1 + r() * 7; c.fillStyle = `rgba(${l},${l - 3},${l - 10},.22)`; c.fillRect(r() * 1024, r() * 512, s * 2, s); }
  for (let i = 0; i < 8; i++) { const l = 166 + r() * 24; c.fillStyle = `rgba(${l},${l - 2},${l - 9},.4)`; c.fillRect(i * 128, 0, 128, 512); c.fillStyle = 'rgba(84,80,72,.5)'; c.fillRect(i * 128, 0, 2, 512); } c.fillStyle = 'rgba(84,80,72,.4)'; c.fillRect(0, 250, 1024, 2);
  for (let i = 0; i < 90; i++) { const x = r() * 1024, h = 40 + r() * 330, w = 2 + r() * 12, g = c.createLinearGradient(0, 0, 0, h), k = r() < .3 ? '92,74,56' : '74,76,68'; g.addColorStop(0, `rgba(${k},.36)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x, 0, w, h); } { const g = c.createLinearGradient(0, 512, 0, 400); g.addColorStop(0, 'rgba(66,70,52,.5)'); g.addColorStop(1, 'rgba(66,70,52,0)'); c.fillStyle = g; c.fillRect(0, 400, 1024, 112); }
  for (let i = 0; i < 8; i++) for (const y of [70, 190, 320, 440]) { c.fillStyle = '#5d5a53'; c.beginPath(); c.arc(i * 128 + 64, y, 4, 0, 7); c.fill(); }
})) });
/** A-B arasında, yA/yB tabanından H yüksekliğe beton perde: iki yüz, üst ve uç. s0: duvar boyunca başlangıç metresi */
export function perdeDuvar(g: Geo, A: P3, B: P3, H: number, s0: number, w = .15, alt = .5) {
  const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w, v = (P: P3, k: number, y: number, n: P3, u: number, t: number) => g.v(P[0] + nx * k, P[1] + y, P[2] + nz * k, n[0], n[1], n[2], u / 6, t / 3, 1, 1, 1), N: P3 = [nx / w, 0, nz / w], M: P3 = [-nx / w, 0, -nz / w], s1 = s0 + L;
  g.q(v(A, 1, -alt, N, s0, -alt), v(B, 1, -alt, N, s1, -alt), v(B, 1, H, N, s1, H), v(A, 1, H, N, s0, H)); g.q(v(B, -1, -alt, M, s1, -alt), v(A, -1, -alt, M, s0, -alt), v(A, -1, H, M, s0, H), v(B, -1, H, M, s1, H)); g.q(v(A, 1, H, [0, 1, 0], s0, 1.2), v(B, 1, H, [0, 1, 0], s1, 1.2), v(B, -1, H, [0, 1, 0], s1, 1.3), v(A, -1, H, [0, 1, 0], s0, 1.3));
  for (const [P, k] of [[A, -1], [B, 1]] as [P3, number][]) { const n: P3 = [dx / L * k, 0, dz / L * k], a = v(P, -k, -alt, n, 0, -alt), b = v(P, k, -alt, n, .3, -alt), c = v(P, k, H, n, .3, H), d = v(P, -k, H, n, 0, H); g.q(a, d, c, b); }
}

export function buildCitler(scene: T.Scene, D: Dunya, gun: { uSun: { value: T.Vector3 }; uDir: { value: T.Color } }) {
  const grp = new T.Group(); scene.add(grp); const M: Record<string, T.Material> = {}, MAL: Record<string, () => T.Material> = {
    tahta: () => boyali('tahta', .9), tas: () => boyali('tasduvar', .55), beton: () => boyali('beton', .5), perde: perdeMat, demir: () => new T.MeshStandardMaterial({ vertexColors: true, roughness: .48, metalness: .35 }), govde: () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), yaprak: () => yaprakMat(gun),
    // baklava örgülü tel: iki yönde bükülen, birbirinin üstünden geçen teller
    ag: () => { const S = 256, m = new T.MeshStandardMaterial({ vertexColors: true, map: tex(canvas(S, S, c => { c.clearRect(0, 0, S, S); c.lineCap = 'round'; for (const [r, w] of [['#6d7678', 9], ['#dfe5e6', 5]] as [string, number][]) { c.strokeStyle = r; c.lineWidth = w; for (let i = -S; i <= S; i += S / 2) for (const s of [0, 1]) { c.beginPath(); c.moveTo(s ? i + S : i, 0); c.lineTo(s ? i : i + S, S); c.stroke(); } } })), alphaTest: .3, side: T.DoubleSide, roughness: .45, metalness: .5 }); m.map!.anisotropy = 8; return m; },
  };
  const yenile = () => {
    for (const o of grp.children as T.Mesh[]) o.geometry.dispose(); grp.clear(); const G: Record<string, Geo> = {}; for (const k in MAL) G[k] = new Geo; G.tahta.dik = true; const Y = (x: number, z: number) => D.surface(x, z);
    for (const c of D.citler) {
      const t = CIT[c.t] ? c.t : 'ahsap', H = c.h || CIT[t].h, q = new T.Color(c.r || CIT[t].r), R = [q.r, q.g, q.b], ton = (v: number) => R.map(e => Math.min(1, e * v)), koyu = ton(.75), r = rng(c.kp.length * 7 + Math.round(Math.abs(c.kp[0]) * 10)), k = c.kp, kapali = k.length > 6 && Math.hypot(k[0] - k[k.length - 2], k[1] - k[k.length - 1]) < .05; let tepe = -1e9;
      for (let i = 0; i + 3 < k.length; i += 2) {
        const dx = k[i + 2] - k[i], dz = k[i + 3] - k[i + 1], L = Math.hypot(dx, dz); if (L < .1) continue; const ux = dx / L, uz = dz / L, n = Math.max(1, Math.round(L / (t === 'cali' ? .5 : t === 'duvar' ? 3 : t === 'tel' ? 2.5 : 2)));
        for (let j = 0; j < n; j++) {
          const s0 = L * j / n, s1 = L * (j + 1) / n, ax = k[i] + ux * s0, az = k[i + 1] + uz * s0, bx = k[i] + ux * s1, bz = k[i + 1] + uz * s1, ay = Y(ax, az), by = Y(bx, bz), W = s1 - s0; tepe = Math.max(tepe, ay + H, by + H); const A = (y: number): P3 => [ax, ay + y, az], B = (y: number): P3 => [bx, by + y, bz], ara = (f: number, y: number, o = 0): P3 => [ax + (bx - ax) * f - uz * o, ay + (by - ay) * f + y, az + (bz - az) * f + ux * o];
          const son = !kapali && i + 5 > k.length && j === n - 1, uclar = son ? [A(0), B(0)] : [A(0)], du = s0 + i * 3.7;
          if (t === 'duvar' && !c.r && PERDE.includes(c.key)) perdeDuvar(G.perde, A(0), B(0), H, du);
          else if (t === 'duvar') { // taş örgü, iki yana taşan harpuşta ve başlıklı babalar
            const y0 = -.4; cubuk(G.tas, A((H - .06 + y0) / 2), B((H - .06 + y0) / 2), .12, (H - .06 - y0) / 2, R, true, du); cubuk(G.beton, A(H - .035), B(H - .035), .175, .03, ton(1.1), true, du); cubuk(G.beton, A(H + .005), B(H + .005), .13, .018, ton(1.15), true, du);
            for (const [x, y, z] of uclar) { dikme(G.tas, x, y + y0, y + H + .1, z, ux, uz, .19, .19, ton(.96), du); dikme(G.beton, x, y + H + .1, y + H + .16, z, ux, uz, .235, .235, ton(1.12), du); sivri(G.beton, x, y + H + .16, z, ux, uz, .22, .22, .09, ton(1.15)); }
          } else if (t === 'cali') { // budanmış çalı: içi koyu dal örgüsü, dışı yaprak kümeleri
            const w = .25 + r() * .05, h = H * (.93 + r() * .07); cubuk(G.govde, A(h * .52), B(h * .52), w * .72, h * .4, ton(.22)); const yn = Math.max(3, Math.round(H / .3)), T3 = [R[0] / .078, R[1] / .205, R[2] / .04].map(v => Math.min(2.2, v) * .9);
            const yap = (P: P3, nr: P3, b: number, l: number) => { const a = r() * 6.283, N = new T.Vector3(...nr).normalize(), eg = new T.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.1).add(N).normalize(), u = new T.Vector3(Math.cos(a), Math.sin(a) * .6 + .5, Math.sin(a)).cross(eg).normalize(), v = eg.clone().cross(u), [u0, v0, u1, v1] = kumeUV(r() < .6 ? 3 : 0, r() < .5 ? 0 : 1); const id = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, o]) => G.yaprak.v(P[0] + (u.x * p + v.x * o) * b, P[1] + (u.y * p + v.y * o) * b, P[2] + (u.z * p + v.z * o) * b, N.x, N.y + .25, N.z, p < 0 ? u0 : u1, o < 0 ? v0 : v1, T3[0] * l, T3[1] * l, T3[2] * l)); G.yaprak.q(id[0], id[1], id[2], id[3]); };
            for (const yan of [-1, 1]) for (let e = 0; e < yn; e++) for (let m = 0; m < 3; m++) { const yh = .1 + (e + r() * .8) / yn * (h - .15); yap(ara((m + r()) / 3, yh, yan * w * (.85 + r() * .3)), [-uz * yan, .35, ux * yan], .21 + r() * .06, (.55 + .45 * yh / H) * (.85 + r() * .25)); }
            for (let m = 0; m < 5; m++) yap(ara((m + r()) / 5, h - .03 + r() * .04, (r() - .5) * w * 1.7), [(r() - .5) * .5, 1, (r() - .5) * .5], .22 + r() * .06, .95 + r() * .2);
            if (!j && !i || son) for (let m = 0; m < 5; m++) yap(ara(son ? 1 : 0, .15 + r() * (h - .2), (r() - .5) * w * 1.6), [son ? ux : -ux, .2, son ? uz : -uz], .22, .8);
          } else if (t === 'ahsap') { // başlıklı direk, iki kuşak, sivri uçlu tahtalar
            for (const [x, y, z] of uclar) { dikme(G.tahta, x, y - .3, y + H + .08, z, ux, uz, .05, .05, koyu, r() * 9); sivri(G.tahta, x, y + H + .08, z, ux, uz, .064, .064, .05, koyu); }
            for (const y of [H * .24, H * .76]) cubuk(G.tahta, A(y), B(y), .019, .042, koyu, false, du + y); const pn = Math.max(1, Math.round(W / .155));
            for (let e = 0; e < pn; e++) { const f = (e + .5) / pn, [x, y, z] = ara(f, 0, .031), l = ton(.86 + r() * .26), ys = H - .07 - r() * .025; if (Math.min(f, 1 - f) * W < .03) continue; dikme(G.tahta, x, y + .05, y + ys, z, ux, uz, .058, .011, l, r() * 9); sivri(G.tahta, x, y + ys, z, ux, uz, .058, .011, .07, l, .006); }
          } else if (t === 'demir') { // topuzlu direk, üç yatay lama, mızrak uçlu çubuklar
            for (const [x, y, z] of uclar) { dikme(G.demir, x, y - .3, y + H + .06, z, ux, uz, .03, .03, R); dikme(G.demir, x, y - .02, y + .03, z, ux, uz, .06, .06, koyu); dikme(G.demir, x, y + H + .06, y + H + .075, z, ux, uz, .042, .042, R); sivri(G.demir, x, y + H + .075, z, ux, uz, .034, .034, .07, R); }
            for (const y of [.12, H - .28, H - .14]) cubuk(G.demir, A(y), B(y), .007, .019, R, false); const pn = Math.max(1, Math.round(W / .125));
            for (let e = 1; e < pn; e++) { const [x, y, z] = ara(e / pn, 0), uz_ = e % 2 ? 0 : -.05; dikme(G.demir, x, y + .06, y + H - .05 + uz_, z, ux, uz, .008, .008, R); sivri(G.demir, x, y + H - .05 + uz_, z, ux, uz, .019, .009, .085, R); dikme(G.demir, x, y + H - .068 + uz_, y + H - .05 + uz_, z, ux, uz, .016, .012, R); }
          } else { // boru direk, üst boru, gergi telleri ve baklava tel
            for (const [x, y, z] of uclar) { boru(G.demir, [x, y - .3, z], [x, y + H + .05, z], .027, koyu); sivri(G.demir, x, y + H + .05, z, ux, uz, .031, .031, .02, koyu); }
            boru(G.demir, A(H), B(H), .019, R); for (const y of [.06, H * .5]) boru(G.demir, A(y), B(y), .004, R, 4); if (!j) boru(G.demir, ara(0, H * .82), ara(Math.min(1, 1.1 / W), .02), .016, koyu); if (j === n - 1) boru(G.demir, ara(1, H * .82), ara(Math.max(0, 1 - 1.1 / W), .02), .016, koyu);
            const v = (P: P3, u: number, w: number) => G.ag.v(P[0], P[1], P[2], -uz, 0, ux, u, w, Math.min(1, R[0] * 1.9), Math.min(1, R[1] * 1.9), Math.min(1, R[2] * 1.9)), a = 5.5; G.ag.q(v(A(.04), s0 * a, 0), v(B(.04), s1 * a, 0), v(B(H), s1 * a, H * a), v(A(H), s0 * a, H * a));
          }
        }
      }
      D.bSeg.addLine(k, { solid: 1, arac: 1, top: tepe });
    }
    for (const ad in G) if (G[ad].i.length) { const o = new T.Mesh(G[ad].build(), M[ad] ||= MAL[ad]()); o.castShadow = o.receiveShadow = true; grp.add(o); }
  };
  yenile(); return { grp, yenile };
}

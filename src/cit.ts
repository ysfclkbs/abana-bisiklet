// Çitler: düzenleme modunda çizilen ahşap çit, demir korkuluk, tel örgü, duvar ve çalı
import * as T from 'three';
import { Geo } from './dunya';
import { canvas, leafTexture, tex } from './tex';
import { rng } from './geo';
import type { CitTur, Dunya } from './tipler';
export const CIT: Record<CitTur, { ad: string; h: number; r: string }> = { ahsap: { ad: 'Ahşap çit', h: 1.1, r: '#a9784a' }, demir: { ad: 'Demir korkuluk', h: 1.4, r: '#2b3033' }, tel: { ad: 'Tel örgü', h: 1.8, r: '#8f999c' }, duvar: { ad: 'Bahçe duvarı', h: 1.2, r: '#cbbfa8' }, cali: { ad: 'Çalı', h: 1.1, r: '#4f7d38' } };
type P3 = [number, number, number];
// A'dan B'ye uzanan dikdörtgen kesitli çubuk: w yatay, h dikey yarı kalınlık
function cubuk(g: Geo, A: P3, B: P3, w: number, h: number, c: number[], uc = true) {
  const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L, k = (P: P3, a: number, b: number): P3 => [P[0] + nx * w * a, P[1] + h * b, P[2] + nz * w * a];
  const yuz = (p: P3[], n: P3, s = 1) => { const v = p.map(q => g.v(q[0], q[1], q[2], n[0], n[1], n[2], 0, 0, c[0] * s, c[1] * s, c[2] * s)); g.q(v[0], v[1], v[2], v[3]); };
  yuz([k(A, 1, -1), k(B, 1, -1), k(B, 1, 1), k(A, 1, 1)], [nx, 0, nz]); yuz([k(B, -1, -1), k(A, -1, -1), k(A, -1, 1), k(B, -1, 1)], [-nx, 0, -nz]); yuz([k(A, 1, 1), k(B, 1, 1), k(B, -1, 1), k(A, -1, 1)], [0, 1, 0]); yuz([k(A, -1, -1), k(B, -1, -1), k(B, 1, -1), k(A, 1, -1)], [0, -1, 0], .6);
  if (uc) { yuz([k(A, -1, -1), k(A, 1, -1), k(A, 1, 1), k(A, -1, 1)], [-dx / L, 0, -dz / L]); yuz([k(B, 1, -1), k(B, -1, -1), k(B, -1, 1), k(B, 1, 1)], [dx / L, 0, dz / L]); }
}
const dikme = (g: Geo, x: number, y0: number, y1: number, z: number, ux: number, uz: number, e: number, w: number, c: number[]) => cubuk(g, [x - ux * e, (y0 + y1) / 2, z - uz * e], [x + ux * e, (y0 + y1) / 2, z + uz * e], w, (y1 - y0) / 2, c);

export function buildCitler(scene: T.Scene, D: Dunya) {
  const grp = new T.Group(); scene.add(grp); const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: T.DoubleSide }); let ag: T.MeshStandardMaterial | null = null, yp: T.MeshStandardMaterial | null = null;
  const agM = () => ag ||= new T.MeshStandardMaterial({ map: tex(canvas(128, 128, c => { c.clearRect(0, 0, 128, 128); c.strokeStyle = '#c3cacc'; c.lineWidth = 5; for (let i = -128; i <= 128; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 128, 128); c.moveTo(i + 128, 0); c.lineTo(i, 128); c.stroke(); } })), alphaTest: .35, side: T.DoubleSide, roughness: .5, metalness: .4 });
  const yenile = () => {
    for (const o of grp.children as T.Mesh[]) o.geometry.dispose(); grp.clear(); const g = new Geo, tg = new Geo, yg = new Geo, Y = (x: number, z: number) => D.surface(x, z);
    for (const c of D.citler) {
      const t = CIT[c.t] ? c.t : 'ahsap', H = c.h || CIT[t].h, q = new T.Color(c.r || CIT[t].r), R = [q.r, q.g, q.b], koyu = R.map(v => v * .75), r = rng(c.kp.length * 7 + Math.round(Math.abs(c.kp[0]) * 10)), k = c.kp; let tepe = -1e9;
      for (let i = 0; i + 3 < k.length; i += 2) {
        const dx = k[i + 2] - k[i], dz = k[i + 3] - k[i + 1], L = Math.hypot(dx, dz); if (L < .1) continue; const ux = dx / L, uz = dz / L, n = Math.max(1, Math.round(L / (t === 'cali' ? .5 : 2)));
        for (let j = 0; j < n; j++) {
          const s0 = L * j / n, s1 = L * (j + 1) / n, ax = k[i] + ux * s0, az = k[i + 1] + uz * s0, bx = k[i] + ux * s1, bz = k[i + 1] + uz * s1, ay = Y(ax, az), by = Y(bx, bz), W = s1 - s0; tepe = Math.max(tepe, ay + H, by + H); const A = (y: number): P3 => [ax, ay + y, az], B = (y: number): P3 => [bx, by + y, bz], son = i + 5 > k.length && j === n - 1;
          if (t === 'duvar') { const ort = (H - .4) / 2; cubuk(g, A(ort), B(ort), .11, (H + .4) / 2, R, true); cubuk(g, A(H + .04), B(H + .04), .16, .045, R.map(v => Math.min(1, v * 1.12))); }
          else if (t === 'cali') { const w = .27 + r() * .07, h = H * (.94 + r() * .1), s = .8 + r() * .35; cubuk(g, A(h / 2 - .1), B(h / 2 - .1), w, h / 2 + .1, R.map(v => v * s * .55)); for (let e = 0; e < 16; e++) { // yaprak kümeleri: yanlara ve üste, yüzeye hafif eğik
              const f = r(), yan = e % 3 - 1, d = yan ? yan * w : (r() - .5) * w * 1.6, yh = yan ? .1 + r() * (H - .12) : H, x = ax + (bx - ax) * f - uz * d, z = az + (bz - az) * f + ux * d, y = ay + (by - ay) * f + yh, a = r() * 6.28, c = .2 + r() * .1, l = (.75 + r() * .5) * (.6 + .4 * yh / H), n: P3 = yan ? [-uz * yan, .35, ux * yan] : [0, 1, 0], eg = (r() - .5) * .9;
              const p1: P3 = yan ? [ux * Math.cos(a) - uz * eg * Math.sin(a), Math.sin(a), uz * Math.cos(a) + ux * eg * Math.sin(a)] : [Math.cos(a), eg, Math.sin(a)], p2: P3 = yan ? [-ux * Math.sin(a) - uz * eg * Math.cos(a), Math.cos(a), -uz * Math.sin(a) + ux * eg * Math.cos(a)] : [-Math.sin(a), eg, Math.cos(a)], t3 = [R[0] / .078, R[1] / .205, R[2] / .04].map(v => Math.min(2.5, v) * l);
              const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, o]) => yg.v(x + (p1[0] * i + p2[0] * o) * c, y + (p1[1] * i + p2[1] * o) * c, z + (p1[2] * i + p2[2] * o) * c, n[0], n[1], n[2], (i + 1) / 2, (o + 1) / 2, t3[0], t3[1], t3[2])); yg.q(v[0], v[1], v[2], v[3]); } }
          else {
            const dk = t === 'ahsap' ? .05 : .03; for (const [x, y, z] of son ? [A(0), B(0)] : [A(0)]) { dikme(g, x, y - .3, y + H + (t === 'ahsap' ? .06 : .04), z, ux, uz, dk, dk, koyu); if (t === 'demir') dikme(g, x, y + H + .04, y + H + .1, z, ux, uz, .045, .045, R); }
            if (t === 'tel') { cubuk(g, A(H), B(H), .018, .018, R, false); const v = (P: P3, u: number, w: number) => tg.v(P[0], P[1], P[2], -uz, 0, ux, u, w, R[0] * 1.6, R[1] * 1.6, R[2] * 1.6); tg.q(v(A(.04), s0 * 2.5, 0), v(B(.04), s1 * 2.5, 0), v(B(H), s1 * 2.5, H * 2.5), v(A(H), s0 * 2.5, H * 2.5)); }
            else { const ah = t === 'ahsap'; for (const y of ah ? [H * .28, H * .76] : [.12, H - .08]) cubuk(g, A(y), B(y), ah ? .018 : .014, ah ? .045 : .018, koyu, false); const pn = Math.max(1, Math.round(W / (ah ? .17 : .13))); for (let e = 0; e < pn; e++) { const f = (e + .5) / pn, x = ax + (bx - ax) * f, z = az + (bz - az) * f, y = ay + (by - ay) * f, l = ah ? .9 + r() * .2 : 1, o = ah ? .03 : 0; dikme(g, x - uz * o, y + (ah ? .06 : .1), y + H - (ah ? r() * .03 : .02), z + ux * o, ux, uz, ah ? .055 : .009, ah ? .011 : .009, R.map(v => v * l)); } }
          }
        }
      }
      D.bSeg.addLine(k, { solid: 1, arac: 1, top: tepe });
    }
    for (const [q, mt] of [[g, m], [tg, tg.i.length ? agM() : m], [yg, yg.i.length ? yp ||= new T.MeshStandardMaterial({ map: leafTexture(0), alphaTest: .4, vertexColors: true, side: T.DoubleSide, roughness: .9 }) : m]] as [Geo, T.Material][]) if (q.i.length) { const o = new T.Mesh(q.build(), mt); o.castShadow = o.receiveShadow = true; grp.add(o); }
  };
  yenile(); return { grp, yenile };
}

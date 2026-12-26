// İlçe girişi: müze binasının yanındaki taksi alanı (kilit taşı şerit, beton zemin, duvar üstünde lambalar, arkada üst yol ve sarmaşıklı yamaç)
// ile karşısındaki köşe binanın çevresi (önü yola katılan asfalttır, yüzünü src/dunya.ts örer). Sınırları src/giris-yer.ts hesaplar; yol, bina ya da duvar düzenlenince yeniden kurulur.
import * as T from 'three';
import type { Dunya } from './tipler';
import { Geo, lerp, rng } from './geo';
import { at, flag, flagTexture } from './esya';
import { dizi, ORTAK2 } from './parca';
import { std } from './kahve';
import { acikTas, canvas, kilitTasi, tex } from './tex';
import { perdeDuvar, perdeMat } from './cit';
import { KOT } from './meydancik-yer';
import { BORD, cepDuz, girisAlan, YOLKOT, type Alan } from './giris-yer';
import { arsaKoy, girisKoy } from './arsa';
type N2 = [number, number];

/** Lastik izli, yamalı eski beton; bir yinelenmesi 6 m */
const zeminDoku = (renk = '#a19d95', ek = 0) => tex(canvas(512, 512, c => {
  const r = rng(616); c.fillStyle = renk; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 7000; i++) { const l = 120 + ek + r() * 72, s = 1 + r() * 5; c.fillStyle = `rgba(${l},${l - 3},${l - 9},.2)`; c.fillRect(r() * 512, r() * 512, s * 1.6, s); }
  for (let i = 0; i < 16; i++) { const x = r() * 512, y = r() * 512, R = 18 + r() * 60, k = r() < .6 ? '62,60,56' : '196,192,182'; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); g.addColorStop(0, `rgba(${k},.2)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x + ox - R, y + oy - R, R * 2, R * 2); } }
  c.strokeStyle = 'rgba(74,71,66,.55)'; c.lineWidth = 2; c.strokeRect(1, 1, 510, 510); c.lineWidth = 1.2; for (let i = 0; i < 5; i++) { let x = r() * 512, y = r() * 512; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 9; j++) c.lineTo(x += (r() - .5) * 60, y += r() * 34); c.stroke(); }
}));
const taksiDoku = () => tex(canvas(512, 160, c => { c.fillStyle = '#f2bd18'; c.fillRect(0, 0, 512, 160); c.fillStyle = '#17181a'; for (let i = 0; i < 32; i++) for (const [y, k] of [[0, 0], [16, 1], [128, 0], [144, 1]]) if (i % 2 === k) c.fillRect(i * 16, y, 16, 16); c.font = '900 92px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAKSİ', 256, 84); }), { rep: false });

export function buildGiris(ust: T.Group, D: Dunya, U: any) {
  const grp = new T.Group(); ust.add(grp); const G = D.G; let M: Record<string, T.Material> | null = null, bay: T.Texture[] | null = null;
  const mal = () => M ||= { tas: std({ vertexColors: true, side: T.DoubleSide, roughness: .9, map: kilitTasi([[150, 146, 142], [140, 137, 134], [158, 153, 147]], 8, '#6f6b67', 4) }), tasAcik: std({ vertexColors: true, side: T.DoubleSide, roughness: .92, map: acikTas() }), beton: std({ vertexColors: true, side: T.DoubleSide, roughness: .93, map: zeminDoku('#b4afa5', 18) }), zemin: std({ vertexColors: true, side: T.DoubleSide, roughness: .93, map: zeminDoku() }), v: std({ vertexColors: true, side: T.DoubleSide }), taksi: std({ map: taksiDoku(), roughness: .5 }) };
  const bayrak = () => bay ||= [flagTexture(), tex(canvas(4, 4, c => { c.fillStyle = '#f4f3ef'; c.fillRect(0, 0, 4, 4); }))];
  const yenile = () => {
    grp.traverse((o: any) => { if (o.geometry && !o.geometry.userData.parca) o.geometry.dispose(); o.dispose?.(); }); grp.clear();
    const { taksi, kose, yol, teras, cep, arsa, gir, onk } = girisAlan(D); if (!taksi && !yol && !cep && !arsa) return;
    const m = mal(), y = (x: number, z: number) => G.at(x, z) + KOT, ekle = (g: Geo, mt: T.Material, s = false) => { if (!g.i.length) return; const q = new T.Mesh(g.build(), mt); q.castShadow = s; q.receiveShadow = true; grp.add(q); };
    const kati = (p: number[], top: number, kapali = true) => D.bSeg.addLine(p, { solid: 1, arac: 1, top }, kapali), kare = (x: number, z: number, a: number, b = a) => [x - a, z - b, x + a, z - b, x + a, z + b, x - a, z + b];
    const E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); }, br: T.Color[] = [], BR = ['#e0a21f', '#e9e7df'].map(c => new T.Color(c));
    /** yukarı bakan dörtgen; köşe sırası hangi yönde olursa olsun yüzü üste döner */
    const yatay = (g: Geo, a: number, b: number, c: number, d: number) => { const p = g.p, X = (i: number) => p[i * 3], Z = (i: number) => p[i * 3 + 2]; (Z(c) - Z(a)) * (X(d) - X(b)) - (X(c) - X(a)) * (Z(d) - Z(b)) > 0 ? g.q(a, b, c, d) : g.q(a, d, c, b); };
    /** Alanın iç kenardan dış kenara t0..t1 arasını döşer (t değerleri sütuna göre değişebilir) */
    const dose = (a: Alan, t0: (L: number) => number, t1: (L: number) => number, olcek: number, C: number, Y = (x: number, z: number, _i: number, _t: number) => y(x, z)) => { const g = new Geo; let on: number[] | null = null; a.ic.forEach((p, i) => { const q = a.dis[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-3, r: number[] = []; for (let c = 0; c <= C; c++) { const t = lerp(t0(L), t1(L), c / C), x = lerp(p[0], q[0], t), z = lerp(p[1], q[1], t); r.push(g.v(x, Y(x, z, i, t), z, 0, 1, 0, x / olcek, z / olcek)); } if (on) for (let c = 0; c < C; c++) yatay(g, on[c], r[c], r[c + 1], on[c + 1]); on = r; }); return g; };
    /** Dış kenarın dik yüzü ve sarı-beyaz bordür */
    const kenarla = (a: Alan) => {
      const g = new Geo, yuz = (p: N2, q: N2) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .02) return; const nx = -(q[1] - p[1]) / L, nz = (q[0] - p[0]) / L, V = (s: N2, h: number) => g.v(s[0], y(s[0], s[1]) + h, s[1], nx, 0, nz, 0, 0, .62, .6, .57); g.q(V(p, 0), V(p, -.5), V(q, -.5), V(q, 0)); }, n = a.dis.length; for (let i = 0; i + 1 < n; i++) yuz(a.dis[i], a.dis[i + 1]); yuz(a.ic[0], a.dis[0]); yuz(a.dis[n - 1], a.ic[n - 1]); ekle(g, m.v);
      let kal = .7, i = 0; for (let k = 0; k + 1 < n; k++) { const [p, q] = [a.dis[k], a.dis[k + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .02) continue; const o = a.ic[k], ix = o[0] - p[0], iz = o[1] - p[1], I = Math.hypot(ix, iz) || 1; for (; kal < L; kal += 1.4, i++) { const t = kal / L, x = lerp(p[0], q[0], t) + ix / I * .065, z = lerp(p[1], q[1], t) + iz / I * .065; koy('bordur', at(x, y(p[0], p[1]) + (y(q[0], q[1]) - y(p[0], p[1])) * t - .1, z, -Math.atan2(y(q[0], q[1]) - y(p[0], p[1]), L), Math.atan2(q[0] - p[0], q[1] - p[1]), 0, [1.05, 1, 1.38 / .88])); br.push(BR[i % 2]); } kal -= L; }
    };
    /** Dış kenarda x'e en yakın yerin d metre içi */
    const kiyi = (a: Alan, i: number, d: number): N2 => { const p = a.dis[i], o = a.ic[i], L = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1; return [p[0] + (o[0] - p[0]) / L * d, p[1] + (o[1] - p[1]) / L * d]; };

    if (taksi) {
      const SR = 3, bol = (L: number) => Math.max(0, 1 - SR / L); ekle(dose(taksi, () => 0, bol, 6, 6), m.zemin); ekle(dose(taksi, bol, () => 1, 2.2, 3), m.tas); kenarla(taksi);
      const b = D.blds.find(b => b.key === 'n7')!, wx = b.p[0], sut = (x: number) => { let k = 0; taksi.ic.forEach((p, i) => { if (Math.abs(p[0] - x) < Math.abs(taksi.ic[k][0] - x) && p[0] < wx) k = i; }); return k; }, duvar = (x: number) => taksi.ic[sut(x)];
      { const x = wx - 3.3, z = duvar(x)[1]; koy('dk_yigin', at(x, y(x, z), z, 0, Math.PI)); kati([x - 2.7, z - .6, x + 1.3, z - .6], y(x, z) + .9, false); }
      for (const d of [8.4, 11.6]) { const x = wx - d, z = duvar(x)[1] - .55, f = flag(U, bayrak()[d < 10 ? 0 : 1], 8.5); f.position.set(x, y(x, z), z); grp.add(f); kati(kare(x, z, .08), 99); }
      { const [x, z] = kiyi(taksi, sut(wx - 1.7), 1.1); koy('dk_pano', at(x, y(x, z), z, 0, Math.PI)); kati(kare(x, z, .48, .3), y(x, z) + 1.3); }
      for (const [d, k] of [[.95, 2.1], [3.3, 1.2]]) { const [x, z] = kiyi(taksi, sut(wx - d), k); koy('dk_beton', at(x, y(x, z), z, 0, d)); kati(kare(x, z, .55), y(x, z) + 1.2); }
      for (let d = 5.2; d < 19; d += 2.3) { const [x, z] = kiyi(taksi, sut(wx - d), .42); koy('dk_dikduba', at(x, y(x, z), z)); }
    }
    for (const a of [gir, onk?.kaldirim]) if (a) { ekle(dose(a, () => 0, () => 1, 2.2, 4), m.tasAcik); kenarla(a); }
    for (const a of kose) { ekle(dose(a, () => 0, () => 1, 2.2, 2), m.tas); kenarla(a); }
    if (yol) {
      if (kose[0]) { const [x, z] = kiyi(kose[0], kose[0].ic.length - 1, .4); koy('dk_parkyasak', at(x, y(x, z), z, 0, Math.atan2(x - kose[0].ic[0][0], z - kose[0].ic[0][1]))); kati(kare(x, z, .06), 99); }
      const p = D.blds.find(b => b.key === 'n24')!.p, L = Math.hypot(p[2] - p[0], p[3] - p[1]), dx = (p[2] - p[0]) / L, dz = (p[3] - p[1]) / L; for (const [u, v] of [[1.6, .9], [9.9, 1.1]]) { const x = p[0] + dx * u + dz * v, z = p[1] + dz * u - dx * v; koy('dk_duba', at(x, G.at(x, z) + YOLKOT, z)); }
    }
    if (cep) { // dükkânların önü: kilit taşı kaldırım, sarı-beyaz bordür; köşenin arsaya bakan yanı istinat yüzü ve demir korkuluk
      const a = cep.kaldirim, n = a.ic.length, ust = (i: number, t: number) => cepDuz(D, cep, i, cep.l[i].kal * t) + BORD, g = new Geo; ekle(dose(a, () => 0, () => 1, 2.2, 5, (_x, _z, i, t) => ust(i, t)), m.tasAcik);
      const yuz = (p: N2, yp: number, q: N2, yq: number, h: number) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .02) return; const nx = -(q[1] - p[1]) / L, nz = (q[0] - p[0]) / L, V = (s: N2, y: number) => g.v(s[0], y, s[1], nx, 0, nz, 0, 0, .56, .55, .52); g.q(V(p, yp), V(p, yp - h), V(q, yq - h), V(q, yq)); };
      for (let i = 0; i + 1 < n; i++) { yuz(a.dis[i], ust(i, 1), a.dis[i + 1], ust(i + 1, 1), .5); yuz(a.ic[i + 1], ust(i + 1, 0), a.ic[i], ust(i, 0), 1.9); } yuz(a.ic[0], ust(0, 0), a.dis[0], ust(0, 1), .6); yuz(a.dis[n - 1], ust(n - 1, 1), a.ic[n - 1], ust(n - 1, 0), .6); ekle(g, m.v);
      const boyu = (l: N2[], Y: (i: number) => number, adim: number, bas: number, son: number, f: (p: T.Vector3, u: T.Vector3) => void) => { let kal = adim / 2; for (let k = bas; k < son; k++) { const p = new T.Vector3(l[k][0], Y(k), l[k][1]), v = new T.Vector3(l[k + 1][0], Y(k + 1), l[k + 1][1]).sub(p), L = v.length(); if (L < .02) continue; v.divideScalar(L); for (; kal < L; kal += adim) f(p.clone().addScaledVector(v, kal), v); kal -= L; } };
      const cerceve = (p: T.Vector3, u: T.Vector3, sx = 1, sz = 1) => { const yan = new T.Vector3(u.z, 0, -u.x).normalize(), yuk = u.clone().cross(yan); return new T.Matrix4().makeBasis(yan.multiplyScalar(sx), yuk, u.clone().multiplyScalar(sz)).setPosition(p); };
      let k = 0; boyu(a.dis, i => ust(i, 1), 1.4, 0, n - 1, (p, u) => { p.y -= .15; p.x -= cep.n[0] * .07; p.z -= cep.n[1] * .07; koy('bordur', cerceve(p, u, 1.05, 1.38 / .88)); br.push(BR[k++ % 2]); });
      const s0 = cep.l.findIndex(q => q.s >= cep.L), dus = (i: number) => ust(i, 0) - G.at(a.ic[i][0], a.ic[i][1]); let s1 = s0; while (s1 + 1 < n && dus(s1) > .42) s1++; if (s1 > s0 + 1) { boyu(a.ic, i => ust(i, 0), 1.25, s0, s1, (p, u) => { p.x += cep.n[0] * .08; p.z += cep.n[1] * .08; koy('dk_rampademir', cerceve(p, u)); }); kati(a.ic.slice(s0, s1 + 1).flat(), ust(s0, 0) + 1, false); }
    }
    if (gir) girisKoy(grp, D, gir, koy, kati);
    if (arsa) { const uz = (L: number) => (L + .8) / L; ekle(dose(arsa, () => 0, uz, 6, 34, (x, z, _i, t) => G.at(x, z) + (t > 1 ? .01 : YOLKOT)), m.beton); arsaKoy(grp, D, koy, kati); }
    if (teras && taksi) {
      const c = D.citler.find(c => c.key === 'n53')!, H = c.h || 2.2, A = teras.ic, B = teras.dis, n = A.length, yT = A.map(p => D.surface(p[0], p[1]) + H - .15), g = new Geo, p2 = new Geo; let s = 0;
      // üst yol, arkasındaki daha yüksek duvar ve iki ucun kapağı
      const YK = B.map(([x, z], i) => Math.max(1.9, G.at(x, z + .4) + .35 - yT[i])), yk = Math.max(...YK); A.forEach((p, i) => { const q = B[i], v = [[p, 0], [q, 1]].map(([w]) => g.v((w as N2)[0], yT[i], (w as N2)[1], 0, 1, 0, (w as N2)[0] / 6, (w as N2)[1] / 6, .72, .72, .73)); if (i) yatay(g, v[0] - 2, v[0], v[1], v[1] - 2); });
      for (let i = 0; i + 1 < n; i++) { const L = Math.hypot(B[i + 1][0] - B[i][0], B[i + 1][1] - B[i][1]); perdeDuvar(p2, [B[i][0], yT[i], B[i][1]], [B[i + 1][0], yT[i + 1], B[i + 1][1]], yk, s, .15, 1.5); s += L; } perdeDuvar(p2, [A[0][0], yT[0], A[0][1]], [B[0][0], yT[0], B[0][1]], .5, 0, .15, H + .5);
      ekle(g, m.zemin); if (p2.i.length) ekle(p2, perdeMat(), true); kati([...A.flat(), ...[...B].reverse().flat()], Math.max(...yT) + yk);
      const uz = A[n - 1][0], aci = Math.atan2(-(A[n - 1][1] - A[0][1]), A[n - 1][0] - A[0][0]), ara = (x: number): [number, number] => { let i = 0; while (i + 2 < n && A[i + 1][0] < x) i++; const t = Math.min(1, Math.max(0, (x - A[i][0]) / (A[i + 1][0] - A[i][0] || 1))); return [lerp(A[i][1], A[i + 1][1], t), lerp(yT[i], yT[i + 1], t)]; };
      for (let x = uz - 3.5; x > A[0][0] + 1; x -= 6.5) { const [z, h] = ara(x); koy('dk_duvarlamba', at(x, h + .15, z, 0, Math.PI + aci)); }
      { const x = uz - 7.2, [z, h] = ara(x), q = new T.Mesh(new T.PlaneGeometry(1.9, .6), m.taksi); q.position.set(x, h - H + 2.1, z - .175); q.rotation.y = Math.PI + aci; q.receiveShadow = true; grp.add(q); }
      // sarmaşıklı yamaç ve çıplak çınar
      const r = rng(733), Y0 = new T.Vector3(0, 1, 0), N = new T.Vector3, Q = new T.Quaternion, R = new T.Quaternion; for (let k = 0; k < 460; k++) { const x = lerp(A[0][0] - 6, uz + 14, r()), z = ara(Math.min(uz, Math.max(A[0][0], x)))[0] + 5.3 + r() * r() * 30, o = 1.4 + r() * 1.7; if (D.bIdx.at(x, z) || D.roadIdx.near(x, z, 12)?.d! < 6) continue; const e = .8; N.set(G.at(x - e, z) - G.at(x + e, z), 2 * e, G.at(x, z - e) - G.at(x, z + e)).normalize(); Q.setFromUnitVectors(Y0, N).multiply(R.setFromAxisAngle(Y0, r() * 6.28)); koy('dk_sarmasik', new T.Matrix4().compose(new T.Vector3(x, G.at(x, z) + .04, z), Q, new T.Vector3(o, o * (.6 + r() * .4), o))); }
      { const x = uz - 11, z = ara(x)[0] + 8.5; koy('ciplak', at(x, G.at(x, z) - .1, z, 0, 1.3, 0, 2)); kati(kare(x, z, .3), 99); }
    }
    const SEC: Record<string, any> = { bordur: { renk: br, R: 26, golgeUzak: 0 }, dk_sarmasik: { mat: ORTAK2, R: 26, golgeUzak: 45 }, ciplak: { R: 60 }, dk_mazgal: { R: 45, golge: false }, dk_beton: { mat: ORTAK2, R: 30 }, dk_yigin: { mat: ORTAK2, R: 30 } }; for (const ad in E) dizi(grp, ad, E[ad], SEC[ad] || { mat: ORTAK2, R: 32 });
    if (D.meydanP) for (const a of [taksi, ...kose, cep?.kaldirim, arsa, gir, onk?.kaldirim]) if (a) D.meydanP.push([...a.ic, ...[...a.dis].reverse()]);
  };
  yenile(); return { grp, yenile };
}

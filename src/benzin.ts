// Kavşağın yanındaki akaryakıt istasyonu: beton zemin, sundurma ve pompa adaları, fiyat kulesi, market, kafe, camlı kulübe, sedir ve kırmızı demir çit. Sahibinin fotoğrafına göre; firma adı, logo ve marka yoktur.
// Modeller: araclar/blender/benzin.py. Yer: src/benzin-yer.ts
import * as T from 'three';
import type { Dunya } from './tipler';
import { Geo, lerp, rng } from './geo';
import { at } from './esya';
import { dizi, orguVar, ORTAK2 } from './parca';
import { camM, std } from './kahve';
import { canvas, tex } from './tex';
import { GECE } from './gece';
import { AGIZ, benzinAl, benzinKot } from './benzin-yer';
type N2 = [number, number]; type C = CanvasRenderingContext2D;

/** Lastik izli açık gri beton; bir yinelenmesi 7 m, derzleri 3,5 m */
const zeminDoku = () => tex(canvas(512, 512, (c: C) => {
  const r = rng(733); c.fillStyle = '#b9b7b1'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 6500; i++) { const l = 142 + r() * 70, s = 1 + r() * 4; c.fillStyle = `rgba(${l},${l - 2},${l - 7},.2)`; c.fillRect(r() * 512, r() * 512, s * 1.6, s); }
  for (let i = 0; i < 18; i++) { const x = r() * 512, y = r() * 512, R = 16 + r() * 60, k = r() < .55 ? '78,76,72' : '212,209,201'; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); g.addColorStop(0, `rgba(${k},.17)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x + ox - R, y + oy - R, R * 2, R * 2); } }
  c.strokeStyle = 'rgba(92,89,84,.6)'; c.lineWidth = 1.6; c.strokeRect(1, 1, 510, 510); c.beginPath(); c.moveTo(256, 0); c.lineTo(256, 512); c.moveTo(0, 256); c.lineTo(512, 256); c.stroke();
}));
const Y1 = '"Barlow Condensed","Arial Narrow",Arial', KRM = '#c4161f', yaz = (c: C, s: string, x: number, y: number, boy: number, en: number, renk: string, hiza: CanvasTextAlign = 'center') => { c.fillStyle = renk; c.textAlign = hiza; c.textBaseline = 'middle'; c.font = `700 ${boy}px ${Y1}`; c.fillText(s, x, y, en); };
const yazi = (s: string, zemin: string, renk: string, boy: number) => (c: C, w: number, h: number) => { c.fillStyle = zemin; c.fillRect(0, 0, w, h); yaz(c, s, w / 2, h * .54, boy, w * .94, renk); };
/** Tabelalar: çözünürlük ve çizim */
const YUZ: Record<string, [number, number, (c: C, w: number, h: number) => void]> = {
  kule: [372, 1460, (c, w, h) => {
    c.fillStyle = KRM; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f3ef'; c.beginPath(); c.moveTo(0, 560); c.quadraticCurveTo(30, 400, w, 330); c.lineTo(w, 424); c.quadraticCurveTo(110, 470, 82, 610); c.lineTo(82, 1010); c.lineTo(0, 1010); c.fill();
    c.fillStyle = '#fff'; c.fillRect(134, 70, 82, 120); c.fillRect(122, 184, 106, 14); c.fillStyle = KRM; c.fillRect(148, 86, 54, 38); c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); c.moveTo(216, 130); c.lineTo(236, 130); c.lineTo(236, 172); c.lineTo(256, 172); c.lineTo(256, 108); c.lineTo(234, 82); c.stroke();
    yaz(c, 'AKARYAKIT', w / 2, 262, 82, w * .86, '#fff'); [['BENZİN', '62.51'], ['MOTORİN', '66.72'], ['OTOGAZ', '31.05']].forEach(([a, b], i) => { const y = 560 + i * 150; yaz(c, a, 100, y, 34, 200, '#fff', 'left'); c.fillStyle = '#2a0508'; c.fillRect(100, y + 22, 250, 92); yaz(c, b, 338, y + 71, 92, 226, '#fff5ea', 'right'); });
    [['MARKET', '#f4f3ef', KRM], ['KAFE', '#1f7a43', '#fff'], ['HAVA · SU', '#f4f3ef', '#1f4f8c']].forEach(([a, z, r], i) => { const y = 1050 + i * 128; c.fillStyle = z; c.fillRect(22, y, w - 44, 112); yaz(c, a, w / 2, y + 60, 74, w * .78, r); });
  }],
  alin: [640, 80, yazi('AKARYAKIT', KRM, '#fff', 84)], market: [512, 128, yazi('MARKET', KRM, '#fff', 132)], kafe: [512, 96, yazi('KAFE', '#3a281b', '#f1e2bd', 92)],
};
const M: Record<string, T.Material> = {}, mal = (ad: string) => M[ad] ||= (() => { const map = tex(canvas(YUZ[ad][0], YUZ[ad][1], (c: C) => YUZ[ad][2](c, YUZ[ad][0], YUZ[ad][1])), { rep: false }); return std({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0, roughness: .5 }); })();
/** Işıklı tabela: gece kendi yanar */
const isikli = (q: T.Mesh) => { q.onBeforeRender = () => { (q.material as T.MeshStandardMaterial).emissiveIntensity = GECE.uGece.value * .55; }; return q; };

/** m.yenile çağrıldıkça (düzenleyici) istasyon da yeniden kurulur */
export function buildBenzin(m: { grp: T.Object3D; yenile: () => void }, D: Dunya) {
  const grp = new T.Group(); m.grp.add(grp); let zm: T.Material | null = null, vm: T.Material | null = null;
  const yenile = () => {
    grp.traverse((o: any) => { if (o.geometry && !o.geometry.userData.parca) o.geometry.dispose(); o.dispose?.(); }); grp.clear(); const g = benzinAl(D); if (!g) return;
    const { yer, u, n } = g, Y = (x: number, z: number) => D.G.at(x, z) + (benzinKot(D, x, z) || .066), E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); };
    const ekle = (q: Geo, mt: T.Material) => { if (!q.i.length) return; const s = new T.Mesh(q.build(), mt); s.receiveShadow = true; grp.add(s); }, kati = (p: number[], top: number, kapali = true) => D.bSeg.addLine(p, { solid: 1, arac: 1, top }, kapali);
    /** f yönüne bakan, önü (x,z)'de duran dikdörtgen: sol, sağ, arka, ön */
    const dik = ([x, z]: N2, [fx, fz]: N2, x0: number, x1: number, z0: number, z1: number) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].flatMap(([p, q]) => [x + fz * p + fx * q, z - fx * p + fz * q]), aci = (f: N2) => Math.atan2(f[0], f[1]), N: N2 = [-n[0], -n[1]];
    zm ||= std({ vertexColors: true, side: T.DoubleSide, roughness: .92, map: zeminDoku() }); vm ||= std({ vertexColors: true, side: T.DoubleSide });

    // beton zemin: açık ağızlarda yolun altına uzanır
    { const q = new Geo, SAT = 32; let on: number[] | null = null; for (const s of g.l) { const r: number[] = [], v = (b: number, h?: number) => { const [x, z] = yer(s.a, b); r.push(q.v(x, h === undefined ? Y(x, z) : D.G.at(x, z) + h, z, 0, 1, 0, (x * u[0] + z * u[1]) / 7, (x * n[0] + z * n[1]) / 7)); }; v(s.b0 - (s.kapali ? .001 : .7), s.kapali ? undefined : .01); for (let c = 0; c <= SAT; c++) v(lerp(s.b0 + .002, s.b1 - .002, c / SAT)); v(s.b1 + (s.arka ? .001 : .7), s.arka ? undefined : .01); if (on) for (let c = 0; c < r.length - 1; c++) q.q(on[c], on[c + 1], r[c + 1], r[c]); on = r; } ekle(q, zm); }
    // çit ve altındaki beton yüz
    { const q = new Geo; for (const l of g.cit) {
      const p = l.map(([x, z]) => new T.Vector3(x, Y(x, z), z)); let ust = -1e9; for (const a of p) ust = Math.max(ust, a.y); kati(l.flat(), ust + 1, false);
      for (let i = 0; i + 1 < p.length; i++) { const L = p[i].distanceTo(p[i + 1]), k = Math.max(1, Math.ceil(L)); for (let c = 0; c < k; c++) { const [a, b] = [c, c + 1].map(t => p[i].clone().lerp(p[i + 1], t / k)), nx = -(b.z - a.z) / L * k, nz = (b.x - a.x) / L * k, v = (s: T.Vector3, h: number | null) => q.v(s.x, h == null ? D.G.at(s.x, s.z) - .35 : Y(s.x, s.z) + h, s.z, nx, 0, nz, 0, 0, .62, .61, .58); q.q(v(a, .1), v(a, null), v(b, null), v(b, .1)); } }
      // 2 m'lik panolar çizginin boyuna eşit bölünür; direkler hep diktir
      const kose = [0]; for (let i = 1; i + 1 < p.length; i++) { const a = p[i].clone().sub(p[i - 1]).normalize(), b = p[i + 1].clone().sub(p[i]).normalize(); if (a.dot(b) < .8) kose.push(i); } kose.push(p.length - 1);
      for (let e = 0; e + 1 < kose.length; e++) { const s = p.slice(kose[e], kose[e + 1] + 1), boy = [0]; for (let i = 1; i < s.length; i++) boy.push(boy[i - 1] + s[i].distanceTo(s[i - 1])); const L = boy[boy.length - 1], k = Math.max(1, Math.round(L / 2)), nok = (t: number) => { let i = 0; while (i + 2 < s.length && boy[i + 1] < t) i++; const o = s[i].clone().lerp(s[i + 1], (t - boy[i]) / (boy[i + 1] - boy[i] || 1)); o.y = Y(o.x, o.z) + .1; return o; }; for (let c = 0; c < k; c++) { const a = nok(L * c / k), b = nok(L * (c + 1) / k), z = b.clone().sub(a), x = new T.Vector3(z.z, 0, -z.x).normalize(); koy('bz_cit', new T.Matrix4().makeBasis(x, new T.Vector3(0, 1, 0), z.multiplyScalar(.5)).setPosition(a.add(b).multiplyScalar(.5))); } }
    } ekle(q, vm); }

    /** Yapıyı ayak izindeki en yüksek zemine oturtur; f: baktığı yön, kutu: sol, sağ, arka, ön */
    const yapi = (ad: string, p: N2, f: N2, k: [number, number, number, number], h: number, yuz: [string, number, number, number, number, number, number?][] = [], cam: number[][] = [], carp = true) => {
      let y = -1e9; const d = dik(p, f, ...k); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { const x = lerp(lerp(d[0], d[2], i / 4), lerp(d[6], d[4], i / 4), j / 4), z = lerp(lerp(d[1], d[3], i / 4), lerp(d[7], d[5], i / 4), j / 4); y = Math.max(y, Y(x, z)); } const mt = at(p[0], y, p[1], 0, aci(f)); koy(ad, mt); if (carp) kati(d, y + h);
      const ek = (geo: T.BufferGeometry, ma: T.Material, r = 0) => { const q = new T.Mesh(geo.applyMatrix4(mt), ma); if (!r) isikli(q); q.receiveShadow = true; q.renderOrder = r; grp.add(q); };
      for (const [k, x0, x1, y0, y1, z, ry = 0] of yuz) ek(new T.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, z).rotateY(ry), mal(k)); for (const [x0, x1, y0, y1, z] of cam) ek(new T.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, z), camM(), 3); return y;
    };
    const S: N2 = [-1, 9]; yapi('bz_sundurma', yer(...S), n, [-3.9, 3.9, -2.7, 2.7], 5.5, [['alin', -6.9, -3.3, 4.83, 5.28, 5.068], ['alin', -6.9, -3.3, 4.83, 5.28, 5.068, Math.PI], ['alin', -4.5, -.9, 4.83, 5.28, 7.568, Math.PI / 2], ['alin', -4.5, -.9, 4.83, 5.28, 7.568, -Math.PI / 2]], [], false);
    for (const x of [-3.6, 3.6]) for (const z of [-2.5, 2.5]) { const p = yer(S[0] + x, S[1] + z), y = Y(...p); koy('bz_ada', at(p[0], y, p[1], 0, aci(n))); kati(dik(p, n, -1.9, 1.9, -.55, .55), y + 2); }
    const bM = Math.min(g.bW - 3.95, Math.max(g.l[0].b0 + 3.9, 6.6)); yapi('bz_market', yer(AGIZ[0] - .9, bM), u, [-3.75, 3.75, -7.05, .5], 4, [['market', -1.9, 1.9, 2.72, 3.67, .124]], [[-3.5, 3.5, .5, 2.4, .012]]);
    yapi('bz_kafe', yer(-2.3, 20.9), N, [-2.85, 2.85, -4.45, .05], 3.4, [['kafe', -1.17, 1.17, 2.52, 2.93, .084]]);
    yapi('bz_kulube', yer(5, 23.7), N, [-1.95, 1.95, -1.55, 0], 2.5);

    // fiyat kulesi: beyaz bordürlü çimli ada
    { const { p, q, r } = g.ada, L = Math.hypot(q[0] - p[0], q[1] - p[1]), t: N2 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], cevre = (R: number): N2[] => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2 + Math.PI / 28, c = Math.cos(a), s = Math.sin(a), m = s > 0 ? q : p; return [m[0] + (t[0] * s - t[1] * c) * R, m[1] + (t[1] * s + t[0] * c) * R]; }), y0 = Math.max(...cevre(r).map(e => Y(...e))) + .14, o = new Geo, R = rng(41), dis = cevre(r), ic = cevre(r - .17), or: N2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const v = ([x, z]: N2, y: number, nx: number, ny: number, nz: number, c: number[]) => o.v(x, y, z, nx, ny, nz, 0, 0, c[0], c[1], c[2]), BY = [.86, .85, .82]; dis.forEach((a, i) => { const j = (i + 1) % 28, b = dis[j], nx = (a[0] - or[0]) / L, nz = (a[1] - or[1]) / L; o.q(v(a, y0, nx, 0, nz, BY), v(a, y0 - .5, nx, 0, nz, BY), v(b, y0 - .5, nx, 0, nz, BY), v(b, y0, nx, 0, nz, BY)); o.q(v(a, y0, 0, 1, 0, BY), v(b, y0, 0, 1, 0, BY), v(ic[j], y0, 0, 1, 0, BY), v(ic[i], y0, 0, 1, 0, BY)); const cm = () => { const k = .8 + R() * .4; return [.2 * k, .32 * k, .1 * k]; }, m = o.v(or[0], y0 + .09, or[1], 0, 1, 0, 0, 0, .21, .33, .11); o.i.push(m, v(ic[i], y0 - .02, 0, 1, 0, cm()), v(ic[j], y0 - .02, 0, 1, 0, cm())); }); ekle(o, vm); kati(dis.flat(), y0);
      const f: N2 = [-t[0], -t[1]], mt = at(or[0], y0, or[1], 0, aci(f)); koy('bz_kule', mt); kati(dik(or, f, -1, 1, -.3, .3), y0 + 7.6); for (const ry of [0, Math.PI]) { const s = new T.Mesh(new T.PlaneGeometry(1.86, 7.3).translate(0, 3.93, .176).rotateY(ry).applyMatrix4(mt), mal('kule')); grp.add(isikli(s)); }
      const C = [[1.9, .35], [-1.7, -.5], [-2.3, .4], [2.4, -.3]]; for (const [s, c] of C) { const x = or[0] + t[0] * s - t[1] * c, z = or[1] + t[1] * s + t[0] * c; koy('cimtutam', at(x, y0, z, 0, s * 3)); }
      { const s: N2 = [p[0] - u[0] * 2, p[1] - u[1] * 2], y = Y(...s); koy('bz_ok', at(s[0], y, s[1], 0, aci(f) + Math.PI)); kati(dik(s, f, -.3, .3, -.08, .08), y + 1.2); }
      if (orguVar('dk_konteyner')) { const [x, z] = [or[0] - g.u[0] * 2.8 + t[0] * 1.6, or[1] - g.u[1] * 2.8 + t[1] * 1.6]; koy('dk_konteyner', at(x, Y(x, z), z, 0, aci(t) + Math.PI / 2)); kati(dik([x, z], t, -.7, .7, -.7, .7), Y(x, z) + 1.3); }
    }
    // yön levhaları: köşedeki çitin ucu ve caddeye çıkış
    const levha = (a: number, b: number, ry: number) => { const p = yer(a, b), y = Y(...p); koy('bz_ok', at(p[0], y, p[1], 0, ry)); kati(dik(p, n, -.25, .25, -.25, .25), y + 1.2); }, son = g.l.filter(q => q.kapali).pop()!; levha(son.a - .1, son.b0 + .55, aci(n)); levha(AGIZ[1] + .5, g.l.find(q => q.kapali && q.a >= AGIZ[1])!.b0 + .55, aci(N));
    for (let i = 0; i < 6; i++) { const p = yer(AGIZ[0] + .75, bM - 3.6 + i * 1.44); koy('bz_duba', at(p[0], Y(...p), p[1])); }
    // sedir köşede, palmiye kafenin yanında
    { const a = 13.4, s = g.l.reduce((q, c) => Math.abs(c.a - a) < Math.abs(q.a - a) ? c : q), p = yer(a, s.b0 + 1.3), y = Y(...p); koy('bz_sedir', at(p[0], y, p[1], 0, .7)); kati(dik(p, n, -.4, .4, -.4, .4), 99); }
    { const p = yer(1.9, 24.4), y = Y(...p); koy('palmiye', at(p[0], y - .05, p[1], 0, 1.1)); kati(dik(p, n, -.25, .25, -.25, .25), 99); }
    const UZ: Record<string, number> = { bz_sundurma: 70, bz_kule: 60, bz_market: 45, bz_kafe: 45, bz_kulube: 40, bz_sedir: 60, palmiye: 40, bz_cit: 34 }; for (const ad in E) if (orguVar(ad)) dizi(grp, ad, E[ad], { R: UZ[ad] ?? 30, mat: ORTAK2 });
  };
  const once = m.yenile; m.yenile = () => { once(); yenile(); }; yenile(); return { grp, yenile };
}

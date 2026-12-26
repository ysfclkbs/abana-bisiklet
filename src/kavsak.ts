// İnönü Caddesi kavşağı: bordürlü çim adalar, uzun refüj, dört ve çift kollu lambalar, köprülü yön levhaları, yolla birleşen kaldırımlar.
// Sınırlarını src/kavsak-yer.ts yol çizgilerinden hesaplar; parçaları araclar/blender/kavsak.py kurar. Yollar düzenlenince yeniden kurulur.
import * as T from 'three';
import type { Dunya } from './tipler';
import { Geo, lerp, rng } from './geo';
import { at } from './esya';
import { dizi, ortakMat, ORTAK2 } from './parca';
import { std } from './kahve';
import { canvas, kilitTasi, tex } from './tex';
import { KOT } from './meydancik-yer';
import { icinde, kavsakAl, kavsakta, tumsek, type Ada, type N2, type Sutun } from './kavsak-yer';

// ---------- levha yüzleri: hepsi tek dokuda ----------
type Ciz = (c: CanvasRenderingContext2D, w: number, h: number) => void;
const MAVI = '#0b4fb4', BEYAZ = '#f4f6f7';
/** Uzakta yolun yüzü kameraya doğru öne alınır (dunya.ts oneAl); adalar altında kalmasın diye aynı payla biraz daha öne gelir */
const oneAl = (s: { vertexShader: string }) => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z-=1.8e-5*max(gl_Position.w-8.,0.);'); };
const one = <X extends T.Material>(m: X): X => { m.onBeforeCompile = oneAl; m.customProgramCacheKey = () => 'kavsakOne'; return m; };
/** ok: 'u' yukarı, 's' sağa, 'k' önce yukarı sonra sola kıvrılan; (x, y) ortası, b boyu */
const okCiz = (c: CanvasRenderingContext2D, ok: string, x: number, y: number, b: number) => {
  c.save(); c.translate(x, y); if (ok === 's') c.rotate(Math.PI / 2); c.strokeStyle = c.fillStyle = BEYAZ; c.lineWidth = b * .17; c.lineJoin = 'miter'; c.beginPath();
  if (ok === 'k') { c.moveTo(b * .3, b * .5); c.lineTo(b * .3, b * .1); c.quadraticCurveTo(b * .3, -b * .2, 0, -b * .2); c.lineTo(-b * .1, -b * .2); c.stroke(); c.beginPath(); c.moveTo(-b * .5, -b * .2); c.lineTo(-b * .08, -b * .5); c.lineTo(-b * .08, b * .1); }
  else { c.moveTo(0, b * .5); c.lineTo(0, -b * .1); c.stroke(); c.beginPath(); c.moveTo(0, -b * .55); c.lineTo(b * .32, -b * .06); c.lineTo(-b * .32, -b * .06); } c.closePath(); c.fill(); c.restore();
};
const cerceve = (c: CanvasRenderingContext2D, w: number, h: number, k: number) => { c.fillStyle = MAVI; c.fillRect(0, 0, w, h); c.strokeStyle = BEYAZ; c.lineWidth = k; c.beginPath(); c.roundRect(k * 1.3, k * 1.3, w - k * 2.6, h - k * 2.6, k * 2.4); c.stroke(); };
const yazi = (c: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, en: number) => { c.fillStyle = BEYAZ; c.font = `700 ${px}px Arial, sans-serif`; (c as any).letterSpacing = px * .07 + 'px'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(s, x, y, en); };
/** Köprülü büyük levha: iki satır yazı, ok sağda ya da altta */
const buyukLevha = (l: string[], ok: string, alt: boolean): Ciz => (c, w, h) => { cerceve(c, w, h, h * .02); const px = h * .17; l.forEach((s, i) => yazi(c, s, w * .1, h * (alt ? .23 : .34) + i * h * .27, px, w * (alt ? .82 : .62))); alt ? okCiz(c, ok, w * .62, h * .8, h * .24) : okCiz(c, ok, w * .82, h * .48, h * .36); };
/** Ucu ok biçiminde beyaz şeritli küçük levha */
const okLevha = (l: string[], sag: boolean): Ciz => (c, w, h) => { cerceve(c, w, h, h * .035); const u = Math.min(h * .5, w * .22), a = h * .12; c.strokeStyle = BEYAZ; c.lineWidth = h * .09; c.lineJoin = 'miter'; c.beginPath(); const x = (d: number) => sag ? w - d : d; c.moveTo(x(u + h * .06), a); c.lineTo(x(h * .12), h / 2); c.lineTo(x(u + h * .06), h - a); c.stroke(); const px = h / l.length * .56, x0 = sag ? w * .07 : u + h * .2; l.forEach((s, i) => yazi(c, s, x0, h * .1 + h * .8 * (i + .5) / l.length, px, w - u - h * .34)); };
const daire: Ciz = (c, w, h) => { c.fillStyle = BEYAZ; c.fillRect(0, 0, w, h); c.fillStyle = MAVI; c.beginPath(); c.arc(w / 2, h / 2, w * .465, 0, 7); c.fill(); okCiz(c, 'k', w * .44, h * .5, h * .5); okCiz(c, 'u', w * .67, h * .43, h * .52); };
const sevron: Ciz = (c, w, h) => { c.fillStyle = '#16171a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4a511'; c.lineWidth = h * .13; c.lineJoin = 'miter'; for (const y of [.06, .36, .66]) { c.beginPath(); c.moveTo(-w * .1, h * (y + .33)); c.lineTo(w / 2, h * (y + .08)); c.lineTo(w * 1.1, h * (y + .33)); c.stroke(); } };
const dur: Ciz = (c, w, h) => { c.fillStyle = BEYAZ; c.fillRect(0, 0, w, h); c.fillStyle = '#c1121c'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; c.lineTo(w / 2 + Math.cos(a) * w * .47, h / 2 + Math.sin(a) * h * .47); } c.fill(); c.fillStyle = BEYAZ; c.font = `900 ${h * .33}px Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DUR', w / 2, h * .515); };
/** Parçaların üstündeki yüzler; ölçüler Blender'daki gövdelerle birdir. k: çokgen köşe sayısı (kutusu x0..x1, y0..y1) */
interface Yuz { r: [number, number, number, number]; z: number; f: Ciz; k?: number; px?: number; }
const YUZ: Record<string, Yuz[]> = {
  kv_kopru1: [{ r: [-4.75, -1.65, 5.45, 7.5], z: .134, f: buyukLevha(['Bozkurt', 'Kastamonu'], 'k', true) }, { r: [1.75, 5.35, 5.5, 7.85], z: .134, f: buyukLevha(['İnebolu', 'Bartın'], 'u', false) }],
  kv_kopru2: [{ r: [-3.9, -1.3, 5.45, 7.3], z: .134, f: buyukLevha(['Çatalzeytin', 'Sinop'], 'u', true) }, { r: [1.5, 4.7, 5.45, 7.3], z: .134, f: buyukLevha(['Bozkurt', 'Kastamonu'], 's', true) }],
  kv_kopru3: [{ r: [-4, -1.35, 5.4, 7.45], z: .134, f: buyukLevha(['İnebolu', 'Bartın'], 'k', true) }, { r: [1.5, 5.15, 5.35, 7.95], z: .134, f: buyukLevha(['Çatalzeytin', 'Sinop'], 's', true) }],
  kv_yonler: [{ r: [-.78, .78, 2.62, 3.18], z: .054, f: okLevha(['İnebolu', 'Bartın'], true), px: 260 }, { r: [-1.05, .95, 1.98, 2.55], z: .054, f: okLevha(['Bozkurt', 'Kastamonu'], false), px: 260 }, { r: [-1.34, -.62, 1.2, 1.92], z: .054, f: daire, k: 24, px: 220 }, { r: [.2, .8, .92, 1.88], z: .054, f: sevron, px: 170 }],
  kv_alcak: [{ r: [-1, 1, 1.5, 2.66], z: .054, f: okLevha(['Çatalzeytin', 'Türkeli', 'Sinop'], true), px: 200 }],
  kv_inebolu: [{ r: [-.66, .66, 2.08, 2.42], z: .054, f: okLevha(['İnebolu'], false), px: 260 }], kv_dur: [{ r: [-.4, .4, 1.8, 2.6], z: .054, f: dur, k: 8, px: 220 }],
};
const EN = 1536;
function atlas() {
  const l = Object.values(YUZ).flat().map(y => ({ y, w: Math.round((y.r[1] - y.r[0]) * (y.px || 130)), h: Math.round((y.r[3] - y.r[2]) * (y.px || 130)), x: 0, v: 0 })).sort((a, b) => b.h - a.h); let x = 0, v = 0, s = 0; for (const a of l) { if (x + a.w + 4 > EN) { x = 0; v += s + 4; s = 0; } a.x = x; a.v = v; x += a.w + 4; s = Math.max(s, a.h); } const H = v + s;
  return { yer: new Map(l.map(a => [a.y, [a.x / EN, (a.x + a.w) / EN, 1 - (a.v + a.h) / H, 1 - a.v / H]])), t: tex(canvas(EN, H, c => { for (const a of l) { c.save(); c.beginPath(); c.rect(a.x, a.v, a.w, a.h); c.clip(); c.translate(a.x, a.v); a.y.f(c, a.w, a.h); c.restore(); } }), { rep: false }) };
}

export function kavsakla<X extends { grp: T.Object3D; yenile(): void }>(mey: X, D: Dunya): X {
  const grp = new T.Group(), G = D.G; mey.grp.add(grp); let M: Record<string, T.Material> | null = null, A: ReturnType<typeof atlas> | null = null; A = atlas();
  const mal = () => M ||= { tas: std({ vertexColors: true, side: T.DoubleSide, roughness: .92, map: kilitTasi([[186, 181, 174], [174, 170, 164], [194, 188, 180]], 8, '#8f8a83', 4) }), v: std({ vertexColors: true, side: T.DoubleSide }), cim: one(std({ vertexColors: true, side: T.DoubleSide, roughness: .95 })), bordur: ortakMat({}, oneAl, 'kavsak'), cizgi: std({ color: 0xd9dad6, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), levha: std({ map: A!.t, roughness: .45 }) };
  const yenile = () => {
    grp.traverse((o: any) => { if (o.geometry && !o.geometry.userData.parca) o.geometry.dispose(); o.dispose?.(); }); grp.clear(); const q = kavsakAl(D); if (!q) return;
    const m = mal(), r = rng(4711), y = (x: number, z: number) => G.at(x, z) + KOT, E: Record<string, T.Matrix4[]> = {}, koy = (ad: string, a: T.Matrix4) => { (E[ad] ||= []).push(a); }, br: T.Color[] = [], BR = ['#e0a21f', '#e9e7df'].map(c => new T.Color(c));
    const ekle = (g: Geo, mt: T.Material, golge = false) => { if (!g.i.length) return; const a = new T.Mesh(g.build(), mt); a.receiveShadow = true; a.castShadow = golge; grp.add(a); }, kati = (x: number, z: number, a: number) => D.bSeg.addLine([x - a, z - a, x + a, z - a, x + a, z + a, x - a, z + a], { solid: 1, arac: 1, top: 99 }, true);
    const yuz = new Geo, dikY = new Geo, cim = new Geo, tas = new Geo;
    const uc = (g: Geo, a: number, b: number, c: number) => { const P = g.p, X = (i: number) => P[i * 3], Z = (i: number) => P[i * 3 + 2]; (Z(b) - Z(a)) * (X(c) - X(a)) - (X(b) - X(a)) * (Z(c) - Z(a)) > 0 ? g.i.push(a, b, c) : g.i.push(a, c, b); };
    /** Bordür çizgisi: ic yönü (içeri) verilen sırada eşit boyda taşlar ve altlarında dik yüz */
    const bordurle = (p: N2[], kapali: boolean, icYon: (i: number) => N2, adim: number, beyaz: boolean, acik = 0) => { // acik: kapalı çizginin sonunda taşsız kalan boy
      const l = kapali ? [...p, p[0]] : p, s = [0]; for (let i = 1; i < l.length; i++) s.push(s[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); const L = s[s.length - 1] - acik, n = Math.max(1, Math.round(L / adim)), e = L / n, renkBoy = Math.max(1, Math.round(1.4 / e)); let k = 0; const yer = (t: number) => { while (k + 2 < l.length && s[k + 1] < t) k++; while (k && s[k] > t) k--; const u = Math.min(1, (t - s[k]) / (s[k + 1] - s[k] || 1)); return [lerp(l[k][0], l[k + 1][0], u), lerp(l[k][1], l[k + 1][1], u), k]; };
      for (let i = 0; i < n; i++) { const a = yer(i * e), b = yer((i + 1) * e), o = yer((i + .5) * e), ic = icYon(o[2]), x = (a[0] + b[0]) / 2 + ic[0] * .085, z = (a[1] + b[1]) / 2 + ic[1] * .085, ya = y(a[0], a[1]), yb = y(b[0], b[1]); koy('bordur', at(x, (ya + yb) / 2 - .1, z, -Math.atan2(yb - ya, e), Math.atan2(b[0] - a[0], b[1] - a[1]), 0, [1.05, 1, e / .885 * .985])); br.push(BR[beyaz ? 1 : (i / renkBoy | 0) % 2]); }
      for (let i = 0; i + 1 < l.length; i++) { const a = l[i], b = l[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < .02) continue; const nx = (b[1] - a[1]) / d, nz = -(b[0] - a[0]) / d, V = (s: N2, h: number) => dikY.v(s[0], y(s[0], s[1]) + h, s[1], nx, 0, nz, 0, 0, .62, .6, .57); dikY.q(V(a, 0), V(a, -.4), V(b, -.4), V(b, 0)); }
    };
    const yon = (p: N2[]) => { let a = 0; p.forEach((q, i) => { const s = p[(i + 1) % p.length]; a += q[0] * s[1] - s[0] * q[1]; }); const k = Math.sign(a) || 1; return (i: number): N2 => { const q = p[i % p.length], s = p[(i + 1) % p.length], L = Math.hypot(s[0] - q[0], s[1] - q[1]) || 1; return [-(s[1] - q[1]) / L * k, (s[0] - q[0]) / L * k]; }; };
    const ot = (x: number, z: number, h: number) => { const k = .82 + .3 * Math.sin(x * .9 + 1.3 * Math.sin(z * .7)) * Math.sin(z * 1.1) + (r() - .5) * .16, b = Math.max(0, Math.sin(x * .37 + z * .53) - .72) * 1.6; return cim.v(x, y(x, z) + h, z, 0, 1, 0, 0, 0, (.115 + b * .1) * k, (.155 + b * .03) * k, .05 * k); };
    // ---------- adalar ----------
    for (const a of q.ada) {
      const ic = yon(a.p); bordurle(a.p, true, ic, a.ad === 'yuvarlak' ? .72 : .7, a.beyaz, a.tas ? a.kol![0].h * 2 : 0); D.meydanP?.push(a.p); let alan = 0; a.p.forEach((p, i) => { const s = a.p[(i + 1) % a.p.length]; alan += (p[0] * s[1] - s[0] * p[1]) / 2; });
      if (a.tas) { let on: number[] | null = null; for (const k of a.kol!) { const s = [-1, -.33, .33, 1].map(u => { const x = k.m[0] + k.n[0] * k.h * u, z = k.m[1] + k.n[1] * k.h * u; return tas.v(x, y(x, z), z, 0, 1, 0, x / 2.2, z / 2.2); }); if (on) for (let c = 0; c < 3; c++) { uc(tas, on[c], s[c], s[c + 1]); uc(tas, on[c], s[c + 1], on[c + 1]); } on = s; } continue; }
      if (a.kol) { let on: number[] | null = null; for (const k of a.kol) { const s: number[] = []; for (let c = 0; c <= 4; c++) { const u = c / 2 - 1, e = Math.max(.05, k.h - .1) * u; s.push(ot(k.m[0] + k.n[0] * e, k.m[1] + k.n[1] * e, .02 + a.h * (1 - u * u))); } if (on) for (let c = 0; c < 4; c++) { uc(cim, on[c], s[c], s[c + 1]); uc(cim, on[c], s[c + 1], on[c + 1]); } on = s; } }
      else { // yarım metrelik kareler; dışarıda kalan köşeler bordürün altına çekilir
        const N = new Map<string, number>(), kose = (i: number, j: number) => { const k = i + ',' + j; let v = N.get(k); if (v !== undefined) return v; let x = i * .5, z = j * .5; if (!icinde(a.p, a.k, x, z)) { let d = 1e9, X = x, Z = z; a.p.forEach((p, e) => { const s = a.p[(e + 1) % a.p.length], dx = s[0] - p[0], dz = s[1] - p[1], t = Math.min(1, Math.max(0, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1))), f = Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t); if (f < d) { const n = ic(e); d = f; X = p[0] + dx * t + n[0] * .08; Z = p[1] + dz * t + n[1] * .08; } }); x = X; z = Z; } N.set(k, v = ot(x, z, tumsek(a, x, z))); return v; };
        for (let i = Math.floor(a.k[0] * 2); i <= a.k[2] * 2; i++) for (let j = Math.floor(a.k[1] * 2); j <= a.k[3] * 2; j++) { const l = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]]; if (!l.some(([x, z]) => icinde(a.p, a.k, x * .5, z * .5))) continue; const [A, B, C, E] = l.map(([x, z]) => kose(x, z)); uc(cim, A, B, C); uc(cim, A, C, E); }
      }
      for (let i = 0, n = Math.min(420, Math.abs(alan) * 1.5); i < n; i++) { let x, z; if (a.kol) { const k = a.kol[r() * a.kol.length | 0], e = (r() * 2 - 1) * (k.h - .28); x = k.m[0] + k.n[0] * e + (r() - .5) * .4; z = k.m[1] + k.n[1] * e; } else { x = lerp(a.k[0], a.k[2], r()); z = lerp(a.k[1], a.k[3], r()); } if (!icinde(a.p, a.k, x, z)) continue; koy('cimtutam', at(x, y(x, z) + tumsek(a, x, z) - .01, z, 0, r() * 6, 0, .7 + r() * .6)); }
    }
    // ---------- kaldırımlar ----------
    for (const a of q.yaya) {
      bordurle(a.dis, false, i => { const p = a.dis[i], o = a.ic[i], L = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1; return [(o[0] - p[0]) / L, (o[1] - p[1]) / L]; }, 1.4, false); D.meydanP?.push([...a.dis, ...[...a.ic].reverse()]);
      let on: number[] | null = null; a.dis.forEach((p, i) => { const o = a.ic[i], s: number[] = []; for (let c = 0; c <= 3; c++) { const x = lerp(p[0], o[0], c / 3), z = lerp(p[1], o[1], c / 3); s.push(tas.v(x, y(x, z), z, 0, 1, 0, x / 2.2, z / 2.2)); } if (on) for (let c = 0; c < 3; c++) { uc(tas, on[c], s[c], s[c + 1]); uc(tas, on[c], s[c + 1], on[c + 1]); } on = s; });
      const n = a.dis.length - 1, V = (s: N2, h: number) => dikY.v(s[0], y(s[0], s[1]) + h, s[1], 0, 0, 1, 0, 0, .62, .6, .57), kapa = (p: N2, s: N2) => dikY.q(V(p, 0), V(p, -.4), V(s, -.4), V(s, 0)); kapa(a.dis[0], a.ic[0]); kapa(a.ic[n], a.dis[n]); for (let i = 0; i < n; i++) kapa(a.ic[i + 1], a.ic[i]);
      if (a.ici) { const { p, k } = a.ici, N = new Map<string, number>(), kose = (i: number, j: number) => { const s = i + ',' + j; let v = N.get(s); if (v === undefined) { let x = i, z = j; if (!icinde(p, k, i, j)) { let d = 1e9; for (let e = 0; e + 1 < p.length; e++) { const [A, B] = [p[e], p[e + 1]], dx = B[0] - A[0], dz = B[1] - A[1], t = Math.min(1, Math.max(0, ((i - A[0]) * dx + (j - A[1]) * dz) / (dx * dx + dz * dz || 1))), f = Math.hypot(i - A[0] - dx * t, j - A[1] - dz * t); if (f < d) { d = f; x = A[0] + dx * t; z = A[1] + dz * t; } } } N.set(s, v = tas.v(x, y(x, z), z, 0, 1, 0, x / 2.2, z / 2.2)); } return v; };
        for (let i = Math.floor(k[0]); i < k[2]; i++) for (let j = Math.floor(k[1]); j < k[3]; j++) { const l = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]]; if (!l.some(([x, z]) => icinde(p, k, x, z)) || l.every(([x, z]) => !!D.bIdx.at(x, z) || !icinde(p, k, x, z))) continue; const [A, B, C, E] = l.map(([x, z]) => kose(x, z)); uc(tas, A, B, C); uc(tas, A, C, E); } D.meydanP?.push(p); }
    }
    // ---------- eşyalar ----------
    const ada = (ad: Ada['ad']) => q.ada.find(a => a.ad === ad), kot = (x: number, z: number) => { const a = q.ada.find(a => icinde(a.p, a.k, x, z)); return y(x, z) + (a ? tumsek(a, x, z) : 0); };
    /** Parçayı dikey koyar, varsa levha yüzlerini takar. aci: ön yüzün baktığı yön, kat: çarpışma yarı eni */
    const dik = (ad: string, x: number, z: number, aci: number, kat = 0, s = 1) => {
      const a = at(x, kot(x, z), z, 0, aci, 0, s); koy(ad, a); if (kat) kati(x, z, kat); const v = new T.Vector3, nx = Math.sin(aci), nz = Math.cos(aci);
      for (const f of YUZ[ad] || []) { const [u0, u1, v0, v1] = A!.yer.get(f)!, [x0, x1, y0, y1] = f.r, K = f.k ? Array.from({ length: f.k }, (_, i) => { const t = (f.k === 8 ? Math.PI / 8 : 0) + i / f.k! * 2 * Math.PI; return [.5 + Math.cos(t) / 2, .5 + Math.sin(t) / 2]; }) : [[0, 0], [1, 0], [1, 1], [0, 1]], ilk = K.map(([p, q]) => { v.set(lerp(x0, x1, p), lerp(y0, y1, q), f.z).applyMatrix4(a); return yuz.v(v.x, v.y, v.z, nx, 0, nz, lerp(u0, u1, p), lerp(v0, v1, q)); }); for (let i = 1; i + 1 < ilk.length; i++) yuz.i.push(ilk[0], ilk[i], ilk[i + 1]); }
    };
    const bak = (a: N2, b: N2) => Math.atan2(b[0] - a[0], b[1] - a[1]);
    { const a = ada('yuvarlak'); if (a) { dik('kv_dortlu', a.o[0], a.o[1], .35, .16); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6 + .2; dik('kv_cali', a.o[0] + Math.cos(t) * 1.45, a.o[1] + Math.sin(t) * 1.45, i * 2.1, 0, .72 + r() * .14); } } }
    /** Uzun adada baştan s metre ötedeki sütun */
    const boyunca = (k: Sutun[]) => { const s = [0]; for (let i = 1; i < k.length; i++) s.push(s[i - 1] + Math.hypot(k[i].m[0] - k[i - 1].m[0], k[i].m[1] - k[i - 1].m[1])); return { L: s[s.length - 1], al: (t: number, e = 0) => { let i = 0; while (i + 1 < k.length && s[i] < t) i++; const c = k[i]; return { x: c.m[0] + c.n[0] * e, z: c.m[1] + c.n[1] * e, h: c.h, n: c.n }; } }; };
    { const k = ada('bati')?.kol; if (k) { // batı refüjü: burunda köprülü levha ve kamera direği, sonra çift kollu lambalarla budanmış ağaçlar
      const { L, al } = boyunca(k), a = k[Math.min(k.length - 1, 12)].m, b = k[0].m, h = bak(a, b), g = (s: number, e: number) => { const p = al(s, e); return [p.x, p.z] as N2; };
      dik('kv_kopru1', ...g(4.4, 0), h, .2); dik('kv_yonler', ...g(3.7, 0), h, .3); dik('kv_kamera', ...g(2.1, .55), h, .12); const lam: number[] = []; for (let s = 16; s < L - 2; s += 28) { const p = al(s); dik('kv_ciftli', p.x, p.z, Math.atan2(-p.n[1], p.n[0]), .12); lam.push(s); }
      for (let s = 8.5, i = 0; s < L - 1.5; s += 5.2 + r() * 1.6, i++) { const p = al(s, (r() - .5) * .3); if (lam.some(q => Math.abs(q - s) < 1.6)) continue; i % 3 === 2 ? dik('kv_cali', p.x, p.z, r() * 6, 0, .8 + r() * .35) : dik(p.h > .62 && i % 3 ? 'kv_agaccik' : 'kv_fidan', p.x, p.z, r() * 6, .06, .85 + r() * .25); }
    } }
    { const k = ada('dogu')?.kol; if (k) { // doğu adası: levhalar güneye bakar, ardında fidan sırası
      const { L, al } = boyunca(k), p = al(4.4), h = Math.atan2(p.n[0], p.n[1]), o = al(2.5, .45); dik('kv_kopru3', p.x, p.z, h, .2); dik('kv_alcak', o.x, o.z, h - .12, 0); for (const u of [-.62, .62]) kati(o.x + Math.cos(h) * u, o.z - Math.sin(h) * u, .05);
      for (let s = 7.5, i = 0; s < L - 1; s += 1.5, i++) { const c = al(s, (r() - .5) * .4); i % 3 === 0 ? dik('kv_fidan', c.x, c.z, r() * 6, .04, .95 + r() * .3) : dik('kv_cali', c.x, c.z, r() * 6, 0, .5 + r() * .25); }
      let e = 1; while (e < 14 && q.f(p.x - p.n[0] * e, p.z - p.n[1] * e) < .55) e += .1; if (e < 14) dik('kv_inebolu', p.x - p.n[0] * e, p.z - p.n[1] * e, h, .06); // karşı kaldırımdaki küçük ok
    } }
    { const a = ada('kucuk'), k = ada('bati')?.kol; if (a && k) { const h = bak(k[0].m, k[Math.min(k.length - 1, 12)].m); dik('kv_kopru2', ...a.o, h, .2); for (const [u, v, ad] of [[-2.2, .5, 'kv_agaccik'], [1.6, .9, 'kv_cali'], [-1, -1.2, 'kv_cali'], [2.6, -.4, 'kv_fidan']] as [number, number, string][]) { const x = a.o[0] + Math.sin(h) * u + Math.cos(h) * v, z = a.o[1] + Math.cos(h) * u - Math.sin(h) * v; if (icinde(a.p, a.k, x, z) && a.p.every(p => Math.hypot(p[0] - x, p[1] - z) > .6)) dik(ad, x, z, r() * 6, ad === 'kv_cali' ? 0 : .06, .9 + r() * .2); } } }
    { const a = ada('buyuk'); if (a) { // uzun ada: güney gidişi boyunca doğudan batıya ağaç, çalı ve lamba sırası
      const S = q.cizgi[1], l: { x: number; z: number; n: N2 }[] = []; for (let i = S.length - 1; i > 0; i--) { const A = S[i], B = S[i - 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: N2 = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], s = Math.sign(-u[1] * (a.o[0] - A[0]) + u[0] * (a.o[1] - A[1])) || 1, n: N2 = [-u[1] * s, u[0] * s]; for (let t = 0; t < L; t += .25) { const p: N2 = [A[0] + u[0] * t, A[1] + u[1] * t]; let e = 2; while (e < 9 && q.f(p[0] + n[0] * e, p[1] + n[1] * e) < 1.5) e += .1; const x = p[0] + n[0] * e, z = p[1] + n[1] * e; if (e < 7 && icinde(a.p, a.k, x, z) && q.f(x, z) > 1.05) l.push({ x, z, n }); } }
      const yol = (t: number, e = 0) => { const c = l[Math.min(l.length - 1, Math.round(t * (l.length - 1)))]; return { x: c.x + c.n[0] * e, z: c.z + c.n[1] * e, n: c.n }; }; if (l.length > 12) {
        for (const [t, ad, e] of [[.03, 'kv_cali', 0], [.12, 'kv_cali', .3], [.2, 'kv_fidan', .5], [.27, 'kv_fidan', .1], [.35, 'kv_cali', .7], [.43, 'kv_agaccik', .4], [.55, 'kv_agaccik', .1], [.61, 'kv_cali', .5], [.76, 'kv_agaccik', .2], [.86, 'kv_cali', .3]] as [number, string, number][]) { const p = yol(t, e); if (q.f(p.x, p.z) > .7) dik(ad, p.x, p.z, r() * 6, ad === 'kv_cali' ? 0 : .06, .95 + r() * .2); }
        { const o = yol(.45, 1), F = a.p.reduce((b, p) => Math.hypot(p[0] - o.x, p[1] - o.z) > Math.hypot(b[0] - o.x, b[1] - o.z) ? p : b); for (const [t, ad] of [[.3, 'kv_cali'], [.42, 'kv_agaccik'], [.52, 'kv_cali'], [.63, 'kv_agaccik'], [.75, 'kv_fidan'], [.86, 'kv_cali']] as [number, string][]) { const x = lerp(o.x, F[0], t), z = lerp(o.z, F[1], t); if (icinde(a.p, a.k, x, z) && q.f(x, z) > .7) dik(ad, x, z, r() * 6, ad === 'kv_cali' ? 0 : .06, .9 + r() * .2); } }
        { const p = yol(.68, -.45); koy('lamba', at(p.x, kot(p.x, p.z), p.z, 0, Math.atan2(p.n[1], -p.n[0]), 0)); kati(p.x, p.z, .12); }
        { const p = yol(.985, 0); dik('kv_dur', p.x, p.z, Math.atan2(p.n[0], p.n[1]), .05); }
        // dönüş yolunun doğu kolunun iki yanında karşılıklı iki levha
        const p = yol(.04), h = Math.atan2(-p.n[0], -p.n[1]); for (const [f, ust] of [[(x: number, z: number) => icinde(a.p, a.k, x, z), 0], [(x: number, z: number) => kavsakta(D, x, z) && q.yaya.some(y => y.ad === 'burun' && icinde([...y.dis, ...[...y.ic].reverse()], y.k, x, z)), 1]] as [(x: number, z: number) => boolean, number][]) { let en: N2 | null = null, d = 1e9; const s = p.n; for (let u = -22; u < 12; u += .3) for (let v = 1.5; v < 16; v += .3) { const x = p.x + s[0] * v - s[1] * u, z = p.z + s[1] * v + s[0] * u; if (!f(x, z)) continue; const g = q.f(x, z); if (g < .55 || g > .95) continue; const w = ust ? Math.abs(v - 9) + Math.abs(u) * .15 : Math.abs(v - 5) + Math.abs(u) * .15; if (w < d) { d = w; en = [x, z]; } } if (en) dik('kv_dur', en[0], en[1], h, .05); }
      } } }
    // ---------- kesik orta çizgiler ----------
    { const g = new Geo; for (const l of q.cizgi) { let kal = 0, cizili = true; for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i], l[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .01) continue; const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let t = 0; while (t < L) { const e = Math.min(L, t + (cizili ? 2.2 : 3.4) - kal); if (cizili) for (let s = t; s < e - .01; s += .75) { const f = Math.min(e, s + .75), V = (d: number, w: number) => { const x = a[0] + u[0] * d - u[1] * w, z = a[1] + u[1] * d + u[0] * w; return g.v(x, G.at(x, z) + .108, z, 0, 1, 0, 0, 0); }; g.q(V(s, -.06), V(s, .06), V(f, .06), V(f, -.06)); } kal += e - t; if (kal >= (cizili ? 2.2 : 3.4) - .001) { cizili = !cizili; kal = 0; } t = e; } } } for (let i = 0; i < g.i.length; i += 3) { const [a, b, c] = [g.i[i], g.i[i + 1], g.i[i + 2]], P = g.p; if ((P[b * 3 + 2] - P[a * 3 + 2]) * (P[c * 3] - P[a * 3]) - (P[b * 3] - P[a * 3]) * (P[c * 3 + 2] - P[a * 3 + 2]) < 0) { g.i[i + 1] = c; g.i[i + 2] = b; } } ekle(g, m.cizgi); }
    ekle(cim, m.cim); ekle(tas, m.tas); ekle(dikY, m.v); ekle(yuz, m.levha);
    const yes = { mat: ORTAK2, R: 26, golgeUzak: 60 }, SEC: Record<string, any> = { bordur: { renk: br, R: 26, golgeUzak: 0, mat: m.bordur }, cimtutam: { ...yes, R: 22, golge: false, son: 60 }, kv_cali: yes, kv_fidan: yes, kv_agaccik: { ...yes, golgeUzak: 90 }, lamba: { R: 40, golgeUzak: 200 } }; for (const ad in E) dizi(grp, ad, E[ad], SEC[ad] || { mat: ORTAK2, R: 40, golgeUzak: 160 });
  };
  const eski = mey.yenile; mey.yenile = () => { eski(); yenile(); }; yenile(); return mey;
}

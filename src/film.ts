// 10 saniyelik tanıtım filmi. Her şey yalnızca t'nin (saniye) fonksiyonudur; önceki kareye bağlı hiçbir durum tutulmaz.
import * as T from 'three';
import { clamp, lerp, smooth } from './geo';
import type { Dunya } from './tipler';

export const SURE = 10;
export interface Poz { x: number; y: number; z: number; h: number; v: number; pitch: number; lean: number; steer: number; crank: number; wheel: number; effort: number; pedaling: boolean; dur: number; }
type N3 = [number, number, number];
interface Plan { a: number; b: number; yol: [number, number][]; kam: { t: number; p: N3; b: N3; f: number }[]; }

// a–b: planın filmdeki aralığı; kam: plan içi 0–1 anahtar kareler, y değerleri zeminden yükseklik
const PLANLAR: Plan[] = [
  { a: 0, b: 3.4, yol: [[39.6, -121], [39.3, -112], [38.2, -103], [36.9, -94], [37.9, -87]], kam: [{ t: 0, p: [43, 2.4, -127], b: [38, 1.6, -108], f: 48 }, { t: 1, p: [37.6, 1.9, -102.5], b: [37.2, 1.8, -88], f: 54 }] },
  { a: 3.4, b: 6.8, yol: [[40.2, -61], [41.1, -56.6], [39.5, -52.6], [36.8, -50], [34.9, -46.8]], kam: [{ t: 0, p: [33.4, 1.9, -44.6], b: [37.4, 1.1, -57], f: 46 }, { t: 1, p: [32.9, 1.7, -42.4], b: [35.8, 1.2, -52], f: 50 }] },
  { a: 6.8, b: 10, yol: [[34.2, -36], [33.4, -30], [30.6, -24], [27.6, -17], [26.2, -10.5]], kam: [{ t: 0, p: [24.2, 1.9, -9.2], b: [33.4, 2.8, -24], f: 54 }, { t: .5, p: [24, 3.9, -5], b: [32.8, 3.8, -20], f: 56 }, { t: 1, p: [24.5, 9, 1.5], b: [35, 4.4, -22], f: 58 }] },
];

export function filmKur(D: Dunya) {
  const pl = PLANLAR.map(p => { const c = new T.CatmullRomCurve3(p.yol.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 400; return { ...p, c, L: c.getLength() }; });
  const hangi = (t: number) => pl.find(p => t < p.b) || pl[pl.length - 1], g = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), fark = (p: number, q: number) => Math.atan2(Math.sin(p - q), Math.cos(p - q));
  const yon = (c: T.CatmullRomCurve3, u: number) => { c.getTangentAt(clamp(u, 0, 1), g); return Math.atan2(g.x, g.z); };
  // bisikletin t anındaki durumu
  const poz = (t: number): Poz => {
    const p = hangi(t), u = clamp((t - p.a) / (p.b - p.a), 0, 1), v = p.L / (p.b - p.a), e = .45 / p.L, k = p.c.getPointAt(u), h = yon(p.c, u), yaw = fark(yon(p.c, u + e), yon(p.c, u - e)) / (2 * e * p.L), s = u * p.L + p.a * 5;
    const y = D.surface(k.x, k.z), q = .54, pitch = Math.atan2(D.surface(k.x + Math.sin(h) * q, k.z + Math.cos(h) * q) - D.surface(k.x - Math.sin(h) * q, k.z - Math.cos(h) * q), 2 * q);
    return { x: k.x, y, z: k.z, h, v, pitch, lean: clamp(Math.atan(v * v * yaw / 9.81), -.5, .5), steer: clamp(Math.atan(yaw * 1.08), -.5, .5), crank: s / .35 / 2.5, wheel: s / .35, effort: 1, pedaling: true, dur: 0 };
  };
  const kamera = (t: number, cam: T.PerspectiveCamera) => {
    const p = hangi(t), u = clamp((t - p.a) / (p.b - p.a), 0, 1); let i = 0; while (i < p.kam.length - 2 && u > p.kam[i + 1].t) i++; const m = p.kam[i], n = p.kam[i + 1], w = smooth(0, 1, (u - m.t) / (n.t - m.t)) * .6 + (u - m.t) / (n.t - m.t) * .4;
    const nok = (v: T.Vector3, q: N3, r: N3) => v.set(lerp(q[0], r[0], w), lerp(q[1] + D.G.at(q[0], q[2]), r[1] + D.G.at(r[0], r[2]), w), lerp(q[2], r[2], w)); nok(a, m.p, n.p); nok(b, m.b, n.b);
    // kadraj bisikleti izler
    const o = poz(t); b.lerp(g.set(o.x, o.y + 1.2, o.z), .45); cam.position.copy(a); cam.up.set(0, 1, 0); cam.fov = lerp(m.f, n.f, w); cam.updateProjectionMatrix(); cam.lookAt(b);
  };
  // güneş film boyunca hafifçe döner
  const gunes = (t: number, out: T.Vector3) => { const e = .40 + t * .012, y = lerp(.70, .78, t / SURE); return out.set(Math.sin(e + .35) * .6, y, Math.cos(e + .35) * .6).normalize(); };
  return { poz, kamera, gunes };
}

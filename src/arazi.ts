// Arazi düzeltmeleri: özgün yükseklik ızgarasının (6 m) üstüne eklenen farklar. Kayıt: { "i_j": metre }
import * as T from 'three';
import type { Dunya } from './tipler';
export type Fircalar = 'yukselt' | 'alcalt' | 'duzle' | 'yumusat' | 'ilk';
export interface Fark { ks: number[]; kutu: number[]; at(x: number, z: number): number; }
const EN = 60; // özgün araziden en çok bu kadar (m) uzaklaşılır

const asil = (D: Dunya): Float32Array => (D.araziAsil ||= Float32Array.from(D.G.data));
// Kayıtlı farkları ızgaraya yazar; son uygulamadan bu yana değişenleri döndürür
export function araziUygula(D: Dunya, a: Record<string, number>): Fark | null {
  const { G } = D, son = D.araziSon ||= new Map(), yeni = new Map<number, number>(); if (!son.size && !Object.keys(a).length) return null;
  const A = asil(D); for (const k in a) { const [i, j] = k.split('_').map(Number); if (i < G.nx && j < G.nz) yeni.set(j * G.nx + i, a[k]); }
  const f = new Map<number, number>(); for (const k of new Set([...son.keys(), ...yeni.keys()])) { const d = yeni.get(k) || 0, e = son.get(k) || 0; G.data[k] = A[k] + d; if (d !== e) f.set(k, d - e); }
  D.araziSon = yeni; if (!f.size) return null; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const k of f.keys()) { const x = G.x0 + k % G.nx * G.step, z = G.z0 + Math.floor(k / G.nx) * G.step; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return { ks: [...f.keys()], kutu: [x0 - G.step, z0 - G.step, x1 + G.step, z1 + G.step], at: (x, z) => araDeger(D, f, x, z) };
}
// Grid.at ile aynı üçgenleme
function araDeger(D: Dunya, m: Map<number, number>, x: number, z: number) {
  const { G } = D, u = (x - G.x0) / G.step, v = (z - G.z0) / G.step, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, k = j * G.nx + i, q = (n: number) => m.get(n) || 0, a = q(k), b = q(k + 1), c = q(k + G.nx), d = q(k + G.nx + 1);
  return f + g <= 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g);
}
// bu noktanın zemini düzeltilmiş mi
export function araziDuzlu(D: Dunya, x: number, z: number) { const m = D.araziSon; if (!m?.size) return false; const { G } = D, k = Math.floor((z - G.z0) / G.step) * G.nx + Math.floor((x - G.x0) / G.step); return m.has(k) || m.has(k + 1) || m.has(k + G.nx) || m.has(k + G.nx + 1); }

// Fırçanın bir anlık etkisi: yalnızca ızgarayı değiştirir, dokunduğu köşeleri kume'ye ekler
export function firca(D: Dunya, t: Fircalar, x: number, z: number, R: number, hiz: number, hedef: number, dt: number, kume: Set<number>) {
  const { G } = D, H = G.data as Float32Array, A = asil(D), i0 = Math.max(1, Math.ceil((x - R - G.x0) / G.step)), i1 = Math.min(G.nx - 2, Math.floor((x + R - G.x0) / G.step)), j0 = Math.max(1, Math.ceil((z - R - G.z0) / G.step)), j1 = Math.min(G.nz - 2, Math.floor((z + R - G.z0) / G.step)), yaz: [number, number][] = [];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const d = Math.hypot(G.x0 + i * G.step - x, G.z0 + j * G.step - z) / R; if (d >= 1) continue; const w = (1 - d * d) ** 2, k = j * G.nx + i, h = H[k], cek = (q: number, s: number) => h + (q - h) * (1 - Math.exp(-w * dt * s));
    const y = t === 'yukselt' ? h + hiz * dt * w : t === 'alcalt' ? h - hiz * dt * w : t === 'duzle' ? cek(hedef, hiz * 1.6) : t === 'ilk' ? cek(A[k], hiz * 1.6) : cek((H[k - 1] + H[k + 1] + H[k - G.nx] + H[k + G.nx]) / 6 + (H[k - G.nx - 1] + H[k - G.nx + 1] + H[k + G.nx - 1] + H[k + G.nx + 1]) / 12, hiz * 2.5);
    yaz.push([k, Math.min(A[k] + EN, Math.max(A[k] - EN, y))]);
  }
  for (const [k, y] of yaz) { H[k] = y; kume.add(k); }
}
// Fırça bırakılınca değişen köşeleri kayda geçirir; kayıt değişmediyse false
export function fircaYaz(D: Dunya, a: Record<string, number>, kume: Set<number>) {
  const { G } = D, A = asil(D); let v = false; for (const k of kume) { const ad = k % G.nx + '_' + Math.floor(k / G.nx), d = Math.round((G.data[k] - A[k]) * 100) / 100, e = a[ad] || 0; if (Math.abs(d) < .015) { if (e) { delete a[ad]; v = true; } } else if (d !== e) { a[ad] = d; v = true; } G.data[k] = A[k] + (a[ad] || 0); } return v;
}
// Bir kez yerleştirilmiş eşyayı (bank, kaya, meydan döşemesi...) değişen zeminle birlikte kaydırır
export function kaydir(kok: T.Object3D, f: Fark, atla: T.Object3D[] = []) {
  const [x0, z0, x1, z1] = f.kutu, ic = (x: number, z: number) => x > x0 && x < x1 && z > z0 && z < z1, gor = new Set<T.BufferGeometry>();
  const gez = (o: any) => {
    if (atla.includes(o)) return;
    if (o.isInstancedMesh) { const m = o.instanceMatrix.array; let d = false; for (let i = 0; i < o.count; i++) { const q = i * 16; if (ic(m[q + 12], m[q + 14])) { m[q + 13] += f.at(m[q + 12], m[q + 14]); d = true; } } if (d) { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); } return; }
    if (o.position.x || o.position.z) { if (ic(o.position.x, o.position.z)) o.position.y += f.at(o.position.x, o.position.z); return; }
    if (o.isMesh && !gor.has(o.geometry)) { gor.add(o.geometry); const p = o.geometry.attributes.position; let d = false; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (ic(x, z)) { p.setY(i, p.getY(i) + f.at(x, z)); d = true; } } if (d) { p.needsUpdate = true; o.geometry.computeBoundingSphere(); } }
    for (const c of o.children) gez(c);
  }; gez(kok);
}

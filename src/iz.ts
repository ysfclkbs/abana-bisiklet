// Anahtar noktalardan geçen yumuşak yol: binme ve inme hareketleri bununla tanımlanır
import * as T from 'three';
import { clamp } from './geo';
export type Yol = [number, number, number, number][]; // [an, x, y, z]
/** ilk: verilirse yolun başlangıç noktası yerine geçer */
export function izle(y: Yol, u: number, ilk?: T.Vector3) {
  const V = (a: number, b: number, c: number) => new T.Vector3(a, b, c); let i = 0; while (i < y.length - 2 && u > y[i + 1][0]) i++; const n = (k: number) => { const q = y[clamp(k, 0, y.length - 1)]; return k <= 0 && ilk ? ilk : V(q[1], q[2], q[3]); }, a = y[i], b = y[i + 1], w = clamp((u - a[0]) / (b[0] - a[0]), 0, 1), h = b[0] - a[0];
  const eg = (k: number) => k <= 0 || k >= y.length - 1 ? V(0, 0, 0) : n(k + 1).sub(n(k - 1)).divideScalar(y[k + 1][0] - y[k - 1][0]).multiplyScalar(h), A = n(i).clone(), B = n(i + 1).clone(), w2 = w * w, w3 = w2 * w;
  return A.multiplyScalar(2 * w3 - 3 * w2 + 1).addScaledVector(eg(i), w3 - 2 * w2 + w).addScaledVector(B, 3 * w2 - 2 * w3).addScaledVector(eg(i + 1), w3 - w2);
}

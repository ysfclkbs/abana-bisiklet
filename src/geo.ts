// Ortak geometri yardımcıları (hem hazırlık aracı hem oyun kullanır).
import * as T from 'three';
// Yerel eksenler: x = doğu (m), z = güney (m), y = yükseklik (m).
export const LAT0 = 41.9785, LON0 = 34.0075;
const rad = LAT0 * Math.PI / 180, e2 = 0.00669438, a = 6378137;
const N = a / Math.sqrt(1 - e2 * Math.sin(rad) ** 2);
export const M_LON = N * Math.cos(rad) * Math.PI / 180;
export const M_LAT = a * (1 - e2) / Math.pow(1 - e2 * Math.sin(rad) ** 2, 1.5) * Math.PI / 180;
export const toX = lon => (lon - LON0) * M_LON;
export const toZ = lat => (LAT0 - lat) * M_LAT;
export const toLon = x => LON0 + x / M_LON;
export const toLat = z => LAT0 - z / M_LAT;

export const clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
export const lerp = (p, q, t) => p + (q - p) * t;
export const smooth = (lo, hi, v) => { const t = clamp((v - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t); };

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// p = düz dizi [x0,z0,x1,z1,...]
export function inPoly(p, x, z) {
  let r = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    const zi = p[i + 1], zj = p[j + 1];
    if ((zi > z) !== (zj > z) && x < (p[j] - p[i]) * (z - zi) / (zj - zi) + p[i]) r = !r;
  }
  return r;
}
export function polyArea(p) {
  let s = 0;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) s += p[j] * p[i + 1] - p[i] * p[j + 1];
  return s / 2;
}

// Çizgi parçaları için uzamsal ızgara: en yakın parça sorgusu.
export class SegIndex {
  c: number; m: Map<number, number[]>; s: [number, number, number, number, any][];
  constructor(cell = 40) { this.c = cell; this.m = new Map(); this.s = []; }
  add(x1, z1, x2, z2, ref) {
    const id = this.s.push([x1, z1, x2, z2, ref]) - 1, c = this.c;
    for (let i = Math.floor(Math.min(x1, x2) / c); i <= Math.floor(Math.max(x1, x2) / c); i++)
      for (let j = Math.floor(Math.min(z1, z2) / c); j <= Math.floor(Math.max(z1, z2) / c); j++) {
        const k = i * 100003 + j; let l = this.m.get(k); if (!l) this.m.set(k, l = []); l.push(id);
      }
  }
  addLine(p: number[], ref?: any, closed = false) {
    for (let i = 0; i + 3 < p.length; i += 2) this.add(p[i], p[i + 1], p[i + 2], p[i + 3], ref);
    if (closed) this.add(p[p.length - 2], p[p.length - 1], p[0], p[1], ref);
  }
  /** Bu ref ile eklenmiş parçaları kaldırır */
  cikar(ref: any) { const k = new Set<number>(); this.s.forEach((q, i) => { if (q[4] === ref) k.add(i); }); if (k.size) for (const l of this.m.values()) for (let i = l.length; i--;) if (k.has(l[i])) l.splice(i, 1); }
  // R yarıçapındaki en yakın parça: {d,x,z,ref,dx,dz} ya da null. test(ref) false ise atlanır.
  near(x: number, z: number, R: number, test?: (ref: any) => boolean): { d: number; x: number; z: number; ref: any; dx: number; dz: number } | null {
    const c = this.c; let best = R * R, out = null;
    for (let i = Math.floor((x - R) / c); i <= Math.floor((x + R) / c); i++)
      for (let j = Math.floor((z - R) / c); j <= Math.floor((z + R) / c); j++) {
        const l = this.m.get(i * 100003 + j); if (!l) continue;
        for (const id of l) {
          const s = this.s[id]; if (test && !test(s[4])) continue;
          const dx = s[2] - s[0], dz = s[3] - s[1], L = dx * dx + dz * dz || 1e-9;
          const t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / L, 0, 1), px = s[0] + dx * t, pz = s[1] + dz * t;
          const d = (x - px) ** 2 + (z - pz) ** 2;
          if (d < best) { best = d; out = { d: 0, x: px, z: pz, ref: s[4], dx, dz }; }
        }
      }
    if (out) out.d = Math.sqrt(best);
    return out;
  }
}

// Çokgenler için ızgara: noktayı içeren / yakınındaki çokgenler
export class PolyIndex {
  c: number; m: Map<number, { p: number[]; ref: any }[]>;
  constructor(cell = 40) { this.c = cell; this.m = new Map(); }
  add(p, ref) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); }
    const o = { p, ref };
    for (let i = Math.floor(a / this.c); i <= Math.floor(c / this.c); i++) for (let j = Math.floor(b / this.c); j <= Math.floor(d / this.c); j++) {
      const k = i * 100003 + j; let l = this.m.get(k); if (!l) this.m.set(k, l = []); l.push(o);
    }
  }
  at(x, z) {
    const l = this.m.get(Math.floor(x / this.c) * 100003 + Math.floor(z / this.c));
    if (l) for (const o of l) if (inPoly(o.p, x, z)) return o.ref;
    return null;
  }
}

// Düzenli yükseklik ızgarası; üçgen enterpolasyonu arazi örgüsüyle birebir aynıdır.
export class Grid {
  x0: number; z0: number; step: number; nx: number; nz: number; data: Float32Array | number[];
  constructor(x0, z0, step, nx, nz, data) { Object.assign(this, { x0, z0, step, nx, nz, data }); }
  at(x, z) {
    const u = clamp((x - this.x0) / this.step, 0, this.nx - 1.001), v = clamp((z - this.z0) / this.step, 0, this.nz - 1.001);
    const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * this.nx + i, D = this.data;
    const a = D[k], b = D[k + 1], c = D[k + this.nx], d = D[k + this.nx + 1];
    return f + g <= 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g);
  }
}

// Üçgen biriktirici
export class Geo {
  p: number[]; n: number[]; u: number[]; c: number[]; i: number[]; dik?: boolean; // dik: damarı dokuda dikey olan malzeme
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, v, r = 1, g = r, b = r) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(r, g, b); return this.p.length / 3 - 1; }
  q(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  build() {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g;
  }
}

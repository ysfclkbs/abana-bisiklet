// Oyunun ortak veri tipleri
import type { Grid, SegIndex, PolyIndex } from './geo';
export type Cizgi = number[]; // düz dizi: [x0, z0, x1, z1, ...] metre
export interface Bina { key?: string; p: Cizgi; lo: number; b: number; f: number; k: string; a: number; s: number; n?: string; d?: number; c?: string; m?: string; h?: number; top?: number; taban?: number; ry?: number; ds?: Record<string, DukkanKaydi>; oz?: number; }
export interface Yol { key?: string; n: string; c: string; w: number; p: Cizgi; y?: (number | null)[]; t?: string; k?: string; sw?: number[][]; L?: number; mey?: number; }
export interface Yer { n: string; x: number; z: number; k: string; }
export interface DukkanKaydi { ad?: string; r?: string; t?: number; tn?: string; } // tabela yazısı, rengi, tente var mı, tente yazısı
export interface BinaKaydi { sil?: number; p?: Cizgi; f?: number; k?: string; d?: number; c?: string; n?: string; h?: number; ds?: Record<string, DukkanKaydi>; oz?: number; }
export interface YolKaydi { sil?: number; kp?: Cizgi; n?: string; w?: number; c?: string; t?: string; }
export interface Duzen { v: number; b: Record<string, BinaKaydi>; y: Record<string, YolKaydi>; }
export interface Dunya {
  grid: any; far: any; G: Grid; F: Grid; cover: Uint8Array; trees: Int16Array; x1: number; z1: number;
  roads: Yol[]; blds: Bina[]; river: number[][]; lamps: number[][]; cars: number[][]; signs: [number, number, number, string][]; benches: number[][]; rocks: number[][]; pois: Yer[]; parks: Cizgi[]; coast: Cizgi; harbor: Cizgi;
  roadIdx: SegIndex; bIdx: PolyIndex; bSeg: SegIndex; surface(x: number, z: number): number; onRoad: Yol | null; lastRoad: any;
  meydan?(x: number, z: number): number; meydanYol?: any; meydanP?: number[][][]; durakYer?: Record<string, number[]>; fener?: number[];
  duzen: Duzen; asil?: any; sabit?: any[]; degisen?: any; yon?: number;
}

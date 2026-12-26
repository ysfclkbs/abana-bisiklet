// Yoldaki ve park yerindeki araçlar. Her tür üç ayrıntıda çizilir: yakında içi ve ayrıntısı tam, orta uzaklıkta sadeleşmiş ama içi görünen, uzakta koyu camlı sade eş.
// Trafikteki arabaların sürücüsü (kiminin ön yolcusu) vardır; ön tekerler, direksiyon ve sürücünün elleri aynı dönüş açısına bağlıdır. Tür başına en çok dört çizim yapılır.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { OTO, type OtoTur } from './oto-tur';
import { orgu, orguVar, ortakMat, parcaCarpan } from './parca';
import { gorus } from './gorus';
import { DUMEN, type Durus, type Toros } from './toros';
import { kapiHareketi } from './arac';
import { Kalabalik, SURUCU, YOLCU, type YayaKare, type YayaKimlik } from './kalabalik';
export interface Oto { tur: number; renk: T.Color; x: number; y: number; z: number; h: number; pitch: number; roll: number; /** tekerlerin gövdeye göre oynaması, dönüşü (m) ve ön tekerlerin açısı (sola +) */ tk: number[]; tek: number; steer: number; fren: number; /** sürücülü arabanın sırası; park hâlinde -1 */ no: number; }
const YAKIN = 15, ORTA = 46, GOLGE = 80, NY = 24, NO = 72, NU = 640, DON = 1.15 /* ellerin direksiyonla birlikte döndüğü en büyük açı */, BOY = .95, EGIM = .5;

// fren lambası: 'd.1' kodlu yüzey (araclar/blender/oto.py) iFren ile parlar
const mat = ortakMat({ envMapIntensity: 1.15 }, s => {
  s.vertexShader = 'attribute float iFren; varying float vFren;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vFren = abs(color.a * 4. - .132) < .02 ? iFren : 0.;');
  s.fragmentShader = 'varying float vFren;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.7, .07, .03) * vFren;');
}, 'filo'), cam = new T.MeshStandardMaterial({ vertexColors: true, transparent: true, depthWrite: false, roughness: .04, metalness: 0, envMapIntensity: 1.3 });

/** Kapalı kapılarıyla tek örgü: gövde ve menteşesindeki dört kapı */
const birlestir = (t: OtoTur, ek: string) => { const l: T.BufferGeometry[] = []; for (const p of ['govde', 'kapi_on_sol', 'kapi_on_sag', 'kapi_arka_sol', 'kapi_arka_sag']) { if (!orguVar(`${t.ad}_${p}${ek}`)) continue; const q = orgu(`${t.ad}_${p}${ek}`), { x, y, z } = q.userData.yer as T.Vector3; l.push(q.clone().translate(x, y, z)); } const g = mergeGeometries(l)!; l.forEach(q => q.dispose()); return g; };
const golgeli = (m: T.InstancedMesh) => m.userData as { ciz: number; golge: number };

const KAPILAR = ['on_sol', 'on_sag', 'arka_sol', 'arka_sag'], ayri = (g0: T.BufferGeometry) => { const g = new T.BufferGeometry; g.setIndex(g0.index); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); return g; };
interface Gorsel extends Toros { tur: number; renk(c: T.Color): void; }
export class Filo {
  private bosta: Gorsel[] = [];
  /** Kapıları açılan, binilebilen araba. Aynı örgü ve malzemeyle, tek örnekli çizilir: toplu çizimden buna geçerken görüntü değişmez */
  gorsel(tur: number, renk: T.Color, ust: T.Object3D): Toros {
    const b = this.bosta.findIndex(g => g.tur === tur); if (b >= 0) { const g = this.bosta.splice(b, 1)[0]; g.renk(renk); g.goster(true); return g; }
    const tr = OTO[tur], renkli: T.InstancedMesh[] = [], isik: T.InstancedBufferAttribute[] = [], birim = new T.Matrix4, tekli = (g0: T.BufferGeometry, m: T.Material, boyali: boolean) => {
      const g = ayri(g0); if (m === mat) { const f = new T.InstancedBufferAttribute(new Float32Array(1), 1); g.setAttribute('iFren', f); isik.push(f); } const q = new T.InstancedMesh(g, m, 1); q.setMatrixAt(0, birim); if (boyali) { q.instanceColor = new T.InstancedBufferAttribute(new Float32Array(3), 3); renkli.push(q); } q.frustumCulled = false; q.receiveShadow = m !== cam; if (m === cam) q.renderOrder = 2; return q;
    };
    const kok = new T.Group, yakin = new T.Group, kabin = new T.Group, kapi = KAPILAR.map(() => new T.Group), yer = kapi.map((_, i) => orguVar(`${tr.ad}_kapi_${KAPILAR[i]}`) ? orgu(`${tr.ad}_kapi_${KAPILAR[i]}`).userData.yer as T.Vector3 : new T.Vector3 /* kamyonetin arka kapısı yok */);
    for (const [e, m] of [['', mat], ['_cam', cam]] as [string, T.Material][]) { kabin.add(tekli(orgu(`${tr.ad}_govde${e}`), m, !e)); KAPILAR.forEach((k, i) => { if (orguVar(`${tr.ad}_kapi_${k}${e}`)) kapi[i].add(tekli(orgu(`${tr.ad}_kapi_${k}${e}`), m, !e)); }); }
    const golge = tekli(orgu(tr.ad + '_o'), mat, true); golge.castShadow = true; golge.onBeforeShadow = () => { golge.count = 1; }; golge.onAfterShadow = () => { golge.count = 0; }; golge.count = 0;
    const dumen = tekli(orgu('direksiyon'), mat, false), egim = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), EGIM), Z = new T.Vector3(0, 0, 1), dq = new T.Quaternion; dumen.position.set(.36, .895 + tr.dy, .36 + tr.dz);
    const teker = [0, 1, 2, 3].map(w => { const m = tekli(orgu('teker_' + tr.jant), mat, false); m.castShadow = true; m.rotation.order = 'YXZ'; m.scale.setScalar(tr.R / .316); m.position.set((w % 2 ? -1 : 1) * tr.iz, tr.R, w < 2 ? tr.aks : -tr.aks); return m; });
    const uzak = tekli(this.u[tur].geometry, mat, true); uzak.castShadow = true; uzak.visible = false; kabin.add(...kapi, dumen, golge); yakin.add(kabin, ...teker); kok.add(yakin, uzak); kok.rotation.order = 'YXZ'; ust.add(kok);
    const t: Gorsel = {
      tur, olcu: tr, kok, kabin, durus: { x: 1e9, y: 0, z: 1e9, h: 0, pitch: 0, roll: 0, steer: 0, teker: 0, burun: 0, yat: 0, kapi: [0, 0, 0, 0], tek: [0, 0, 0, 0], fren: false },
      renk(c) { for (const q of renkli) { q.setColorAt(0, c); q.instanceColor!.needsUpdate = true; } },
      ciz(d: Durus = t.durus) {
        t.durus = d; kok.position.set(d.x, d.y, d.z); kok.rotation.set(-d.pitch, d.h, d.roll); kabin.rotation.set(d.burun, 0, d.yat);
        teker.forEach((k, i) => { const s = i % 2 ? -1 : 1; k.rotation.set(d.teker * s, (s > 0 ? 0 : Math.PI) + (i < 2 ? d.steer : 0), 0); k.position.y = tr.R + d.tek[i]; }); dumen.quaternion.copy(egim).multiply(dq.setFromAxisAngle(Z, -d.steer * DUMEN));
        kapi.forEach((k, i) => { const s = i % 2 ? -1 : 1, h = kapiHareketi(tr.kapi[i >> 1], d.kapi[i]), y = yer[i]; k.position.set(y.x + s * h.yan, y.y, y.z - h.geri); k.rotation.y = -s * h.don; }); const f = d.fren ? 1 : 0; for (const q of isik) if (q.getX(0) !== f) { q.setX(0, f); q.needsUpdate = true; } kok.updateMatrixWorld(true);
      },
      bak(px, pz) { const k = Math.hypot(px - t.durus.x, pz - t.durus.z) < ORTA; yakin.visible = k; uzak.visible = !k; },
      goster(g) { kok.visible = g; },
    };
    t.renk(renk); return t;
  }
  birak(t: Toros) { t.goster(false); this.bosta.push(t as Gorsel); }
  private y: T.InstancedMesh[]; private o: T.InstancedMesh[]; private c: T.InstancedMesh[]; private u: T.InstancedMesh[]; private tk: Record<string, [T.InstancedMesh, T.InstancedMesh]> = {}; private d: T.InstancedMesh; private kisi: Kalabalik; private park: { a: Oto; M: T.Matrix4 }[] = [];
  private M = new T.Matrix4; private M2 = new T.Matrix4; private M3 = new T.Matrix4; private q = new T.Quaternion; private e = new T.Euler(0, 0, 0, 'YXZ'); private v = new T.Vector3; private s = new T.Vector3(1, 1, 1);
  /** adet: sürücülü araba sayısı; kim: önce sürücüler, sonra aynı sırayla ön yolcular (yoksa null) */
  constructor(ust: T.Object3D, private adet: number, private kim: (YayaKimlik | null)[]) {
    const kur = (g0: T.BufferGeometry, n: number, m: T.Material, renkli: boolean) => {
      const g = new T.BufferGeometry; g.setIndex(g0.index); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); if (m === mat) { const f = new T.InstancedBufferAttribute(new Float32Array(n), 1); f.setUsage(T.DynamicDrawUsage); g.setAttribute('iFren', f); }
      const q = new T.InstancedMesh(g, m, n); q.instanceMatrix.setUsage(T.DynamicDrawUsage); if (renkli) q.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); q.count = 0; q.frustumCulled = false; q.receiveShadow = m !== cam; q.castShadow = false; q.userData = { dizi: this, ciz: 0, golge: 0 }; ust.add(q); return q;
    };
    // gölgeyi yakındakiler için de orta eş düşürür: listesinin sonunda duran yakın arabalar yalnızca gölge haritasında sayılır
    const golge = (q: T.InstancedMesh) => { q.castShadow = true; const s = golgeli(q); q.onBeforeShadow = () => { q.count = s.golge; }; q.onAfterShadow = () => { q.count = s.ciz; }; return q; };
    this.y = OTO.map(t => kur(birlestir(t, ''), NY, mat, true)); this.c = OTO.map(t => { const m = kur(birlestir(t, '_cam'), NY + NO, cam, false); m.renderOrder = 2; return m; }); this.o = OTO.map(t => golge(kur(orgu(t.ad + '_o'), NO + NY, mat, true)));
    // uzak eşin tekerleri gövdeye bağlıdır
    this.u = OTO.map(t => { const w = [t.aks, -t.aks].flatMap(z => [1, -1].map(s => { const g = orgu(`teker_${t.jant}_u`).clone(), k = t.R / .316; return g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(s * t.iz, t.R, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), s > 0 ? 0 : Math.PI), new T.Vector3(k, k, k))); })); return golge(kur(mergeGeometries([orgu(t.ad + '_u').clone(), ...w])!, NU, mat, true)); });
    for (const j of new Set(OTO.map(t => t.jant))) { const l = ['', '_o'].map((e, i) => kur(orgu(`teker_${j}${e}`), 4 * OTO.length * (i ? NO : NY), mat, false)) as [T.InstancedMesh, T.InstancedMesh]; for (const m of l) golge(m); this.tk[j] = l; } this.d = kur(orgu('direksiyon'), OTO.length * (NO + NY), mat, false);
    this.kisi = new Kalabalik(ust, kim.map(k => k || { tip: 0, ust: null, alt: null }), true);
  }
  parkKur(l: Oto[]) { this.park = l.map(a => ({ a, M: this.yer(a, new T.Matrix4) })); }
  private yer(a: Oto, M: T.Matrix4) { return M.compose(this.v.set(a.x, a.y, a.z), this.q.setFromEuler(this.e.set(-a.pitch, a.h, a.roll)), this.s.set(1, 1, 1)); }
  /** t: saniye (yolcuların bakışı); px, pz: oyuncunun yeri; kx, kz: kameranın yeri */
  ciz(l: Oto[], t: number, px: number, pz: number, kx: number, kz: number) {
    const k = parcaCarpan(), R1 = YAKIN * (.4 + .6 * k), R2 = ORTA * (.4 + .6 * k), Y: [Oto, T.Matrix4][][] = OTO.map(() => []), O: typeof Y = OTO.map(() => []), G: typeof Y = OTO.map(() => []), U: typeof Y = OTO.map(() => []);
    // park sıraları kalabalıktır ve içi boştur: ayrıntılı eşlere daha yakında geçerler
    const koy = (a: Oto, M: T.Matrix4) => { const d = Math.hypot(a.x - kx, a.z - kz), p = Math.hypot(a.x - px, a.z - pz), gor = gorus.gor(a.x, a.z, 4), i = a.tur, yk = a.no < 0 ? .6 : 1; if (!gor && p > GOLGE || d > 2600) return; if (d < R1 * yk && gor && Y[i].length < NY) Y[i].push([a, M]); else if (d < R2 * yk && O[i].length < NO) (gor ? O : G)[i].push([a, M]); else if (gor || p < GOLGE) U[i].push([a, M]); };
    for (const a of l) koy(a, this.yer(a, new T.Matrix4)); for (const { a, M } of this.park) koy(a, M);
    const kisi: YayaKare[] = [], ns: Record<string, [number, number]> = {}; for (const j in this.tk) ns[j] = [0, 0]; let nd = 0;
    OTO.forEach((tr, i) => {
      this.yaz(this.y[i], Y[i], Y[i].length); const go = [...O[i], ...Y[i], ...G[i]].slice(0, NO + NY); this.yaz(this.o[i], go, O[i].length, go.length); this.yaz(this.c[i], [...Y[i], ...O[i]], Y[i].length + O[i].length);
      const ug = U[i].filter(([a]) => Math.hypot(a.x - px, a.z - pz) < GOLGE), uz = U[i].filter(([a]) => Math.hypot(a.x - px, a.z - pz) >= GOLGE), ul = [...ug, ...uz].slice(0, NU); this.yaz(this.u[i], ul, ul.length, ug.length);
      for (const [n, L] of [[0, Y[i]], [1, O[i]]] as [0 | 1, typeof Y[0]][]) for (const [a, M] of L) {
        const m = this.tk[tr.jant][n], b = tr.R / .316; for (let w = 0; w < 4; w++) { const s = w % 2 ? -1 : 1, on = w < 2; this.M2.compose(this.v.set(s * tr.iz, tr.R + a.tk[w], on ? tr.aks : -tr.aks), this.q.setFromEuler(this.e.set(a.tek / tr.R * s, (s > 0 ? 0 : Math.PI) + (on ? a.steer : 0), 0)), this.s.set(b, b, b)); m.setMatrixAt(ns[tr.jant][n]++, this.M3.multiplyMatrices(M, this.M2)); }
        // direksiyon kendi ekseninde (z), kolonun eğimiyle
        const dum = -a.steer * DUMEN; this.M2.makeRotationX(EGIM).multiply(this.M3.makeRotationZ(dum)).setPosition(.36, .895 + tr.dy, .36 + tr.dz); this.d.setMatrixAt(nd++, this.M3.multiplyMatrices(M, this.M2)); if (a.no < 0) continue;
        const kM = new T.Matrix4().makeScale(BOY, BOY, BOY).setPosition(0, tr.dy, tr.dz).premultiply(M), ek = (no: number, satir: number, kare: number) => kisi.push({ no, x: a.x, y: a.y, z: a.z, h: 0, boy: 1, faz: 0, M: kM, satir, kare });
        ek(a.no, SURUCU, (Math.min(DON, Math.max(-DON, dum)) / DON + 1) * 15.5); if (this.kim[this.adet + a.no]) ek(this.adet + a.no, YOLCU, (((t * .06 + a.no * .37) % 1) + 1) % 1 * 32);
      }
    });
    for (const j in this.tk) this.tk[j].forEach((m, n) => { const s = golgeli(m); s.ciz = s.golge = m.count = ns[j][n]; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; }); this.d.count = nd; this.d.visible = nd > 0; this.d.instanceMatrix.needsUpdate = true; this.kisi.ciz(kisi, kx, kz, 11 * k);
  }
  private yaz(m: T.InstancedMesh, l: [Oto, T.Matrix4][], ciz: number, golge = ciz) {
    const f = m.geometry.attributes.iFren as T.InstancedBufferAttribute | undefined; l.forEach(([a, M], i) => { m.setMatrixAt(i, M); if (m.instanceColor) m.setColorAt(i, a.renk); f?.setX(i, a.fren); }); const s = golgeli(m); s.ciz = m.count = ciz; s.golge = golge; m.visible = l.length > 0; if (!l.length) return; for (const b of [m.instanceMatrix, m.instanceColor, f]) if (b) { b.clearUpdateRanges(); b.addUpdateRange(0, l.length * b.itemSize); b.needsUpdate = true; }
  }
}

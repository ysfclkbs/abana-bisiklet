import { ARKA_D, BIS_R, ON_D, bisZemin } from './zemin';
import type { Dunya } from './tipler';
// Bisiklet + sürücü modeli ve sürüş fiziği
// Bisiklet araclar/blender/bisiklet.py ile üretilir (public/model); buradaki ölçüler o dosyayla aynıdır. Sürücü: insan.ts
import * as T from 'three';
import { glb } from './yukle';
import { insanKur, insanYukle, YAN, type Surus } from './insan';
import { YANI } from './yaya';
import { izle, type Yol } from './iz';
import { clamp, lerp, smooth } from './geo';
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const WR = BIS_R, ZR = ARKA_D, ZF = ON_D, BB = V(0, .29, -.02), CR = .17, TILT = -.32, GIDON = V(0, .9, .35);
// oturma: kalça eklemlerinin ortası; durunca selenin önüne iner, bir ayak yerde
const OTUR = V(0, 1.035, -.215), DUR = V(.05, .86, .03);
// gidon düzken el: bilek yeri, parmak yönü, avuç içi yönü (x>0 eli; öbürü aynalanır)
const EL = [V(.311, 1.151, .172), V(-.42, -.52, .62), V(-.5, -.75, -.3)];

// inerken izlenen yol: [an, x, y, z]. Sol ayak yere basar; kalça sağa açılır, bükülü sağ bacak yana kalkıp selenin arkasından dolanır,
// kalça geri dönerken ayak bisikletin yanına iner. K_BILEK ve K_DIZ: havadaki sağ bacağın bileği ve dizi; K_DON: kalçanın dönüşü (sağa, yana, öne)
const K_KALCA: Yol = [[0, .05, .86, .03], [.24, .09, .92, .02], [.37, .15, .965, -.04], [.5, .27, .97, -.13], [.62, .36, .935, -.19], [.75, .42, .885, -.19], [.88, .45, .88, -.16], [1, .45, .895, -.15]];
const K_SOL: Yol = [[0, .3, .004, .16], [.08, .38, .05, .1], [.17, .46, .004, .02], [.66, .46, .004, .02], [.84, .584, .004, -.03], [1, .584, .004, -.036]];
const K_BILEK: Yol = [[.1, -.2, .42, -.12], [.25, -.35, .52, -.36], [.37, -.3, .93, -.62], [.5, .13, .97, -.79], [.62, .37, .72, -.85], [.74, .35, .36, -.66], [.86, .3, .11, -.18], [1, .31, .1, -.11]];
const K_DIZ: Yol = [[.1, -.2, .8, .25], [.25, -.37, .82, -.02], [.37, -.27, 1.0, -.27], [.5, .0, 1.05, -.52], [.62, .2, .9, -.62], [.74, .3, .55, -.34], [.86, .3, .5, .1], [1, .33, .5, .1]];
const K_DON: Yol = [[0, 0, 0, 0], [.1, -.08, 0, 0], [.25, -.42, -.18, .1], [.37, -.85, -.36, .2], [.5, -1.05, -.36, .3], [.62, -.85, -.2, .28], [.75, -.4, -.05, .12], [.9, -.08, 0, 0], [1, 0, 0, 0]];

let bis: T.Object3D | null = null;
/** Modelleri yükler; buildBike'tan önce bir kez beklenir. */
export async function bisikletYukle() {
  if (bis) return; const [g] = await Promise.all([glb('bisiklet'), insanYukle()]);
  g.scene.traverse(o => { if (o instanceof T.Mesh) o.castShadow = true; }); bis = g.scene;
}

export function buildBike(scene: T.Object3D) {
  if (!bis) throw Error('bisikletYukle beklenmeden buildBike çağrıldı'); const model = bis;
  const root = new T.Group(), lean = new T.Group(), man = new T.Group(); root.rotation.order = 'YXZ'; scene.add(root); root.add(lean); lean.add(man);
  const yakin: T.Object3D[] = [], uzak: T.Object3D[] = [];
  // parçanın yakın ve uzak örgüsünü gruba koyar
  const koy = (hedef: T.Object3D, ad: string) => { for (const [ek, l] of [['', yakin], ['_u', uzak]] as const) { const o = model.getObjectByName(ad + ek)!.clone(); l.push(o); hedef.add(o); } return hedef; };
  const grup = (ust: T.Object3D, p: T.Vector3) => { const g = new T.Group(); g.position.copy(p); ust.add(g); return g; };

  koy(lean, 'govde');
  const rw = koy(grup(lean, V(0, WR, ZR)), 'teker'), crank = koy(grup(lean, BB), 'aynakol'), pedals = YAN.map(s => { const g = koy(grup(lean, V(0, 0, 0)), 'pedal'); g.scale.x = s; return g; });
  // gidon grubu eğik direksiyon ekseninde döner; model bisiklet eksenlerinde çizildiği için ters dönüşümle konur
  const outer = grup(lean, GIDON), fork = new T.Group(), duz = new T.Group(); outer.rotation.x = TILT; outer.add(fork); fork.add(duz); outer.updateMatrix();
  const st0 = outer.matrix.clone().invert(); st0.decompose(duz.position, duz.quaternion, duz.scale); koy(duz, 'gidon'); const fw = koy(grup(duz, V(0, WR, ZF)), 'teker');

  /* ---- sürücü ---- */
  const kisi = insanKur(), head = kisi.kafa, shirt = kisi.gomlek, ayakta = new T.Group(); man.add(kisi.kok); scene.add(ayakta);
  const ayrinti = (y: boolean) => { for (const o of yakin) o.visible = y; for (const o of uzak) o.visible = !y; kisi.ayrinti(y); }; ayrinti(true);
  const goster = (g: boolean) => { root.visible = ayakta.visible = g; };

  const st = new T.Matrix4, yq = new T.Quaternion, zq = new T.Quaternion, mq = new T.Matrix4; let inis = 0, tOnce = 0; // inis: 0 selede, 1 ayağı yerde
  /** u: 0 bisiklette … 1 bisikletin yanında ayakta (arası iniş hareketi); u<0 bisiklet boş. dy: yanındaki yerin bisiklete göre yüksekliği */
  function pose(a: number, steer: number, wheelA: number, effort: number, t: number, stand: boolean, u = 0, dy = 0) {
    { const d = t - tOnce, h = stand ? 1 : 0; inis = d < 0 || d > .5 ? h : clamp(inis + d / .35 * (h * 2 - 1), 0, 1); tOnce = t; } // zaman atlarsa doğrudan son duruma geçer
    if (u > 0) inis = Math.max(inis, smooth(0, .3, u)); const k = inis * inis * (3 - 2 * inis);
    // pedala basarken gövde hafifçe yana ve aşağı yukarı oynar
    const bob = Math.sin(a * 2) * .004 * effort, sway = Math.sin(a) * .012 * effort;
    rw.rotation.x = fw.rotation.x = wheelA; crank.rotation.x = a; fork.rotation.y = steer; fork.updateMatrix(); st.multiplyMatrices(outer.matrix, fork.matrix).multiply(st0);
    const s: Surus = { kalca: OTUR.clone().lerp(DUR, k).add(V(sway, bob, 0)), egim: lerp(.3 + .05 * effort, .16, k), sag: -sway * 2.2 + .04 * k, bakis: clamp(steer * 1.1, -.55, .55) + Math.sin(t * .37) * .05, bas: .06 + Math.sin(t * .7) * .015, el: [], taban: [] };
    YAN.forEach((y, i) => {
      const ph = a + (y < 0 ? 0 : Math.PI), py = BB.y + Math.cos(ph) * CR, pz = BB.z + Math.sin(ph) * CR; pedals[i].position.set(y * .135, py, pz); const egim = .24 - .14 * Math.sin(ph), kk = y > 0 ? k : 0; pedals[i].rotation.x = egim * .8 * (u < 0 ? 0 : 1);
      s.taban.push({ p: V(y * .138, py + .016, pz).lerp(V(.3, .004, .16), kk), egim: lerp(egim, 0, kk), acik: lerp(-.12, .1, kk) });
      const [w, d, av] = EL.map(q => V(q.x * y, q.y, q.z)); s.el.push([w.applyMatrix4(st), d.transformDirection(st), av.transformDirection(st)]);
    });
    if (u < 0) return; if (kisi.kok.parent !== man) man.add(kisi.kok); const kok = kisi.kok; kok.scale.setScalar(1); kok.position.set(0, 0, 0); kok.quaternion.identity();
    if (u > 0) {
      // sürücü, yatık ve eğimli bisikletten dik duruşa geçer: bisikletin eğikliği kademeli geri alınır
      const e = smooth(.1, .9, u), sagU = smooth(.12, .5, u) * (1 - smooth(.62, .95, u)); mq.makeRotationX(root.rotation.x).multiply(st.makeRotationZ(lean.rotation.z)).invert(); yq.setFromRotationMatrix(mq); kok.quaternion.slerp(yq, e); kok.position.set(0, dy, 0).applyQuaternion(yq).multiplyScalar(e); zq.copy(kok.quaternion).invert();
      for (const el of s.el) { el[0].sub(kok.position).applyQuaternion(zq); el[1].applyQuaternion(zq); el[2].applyQuaternion(zq); }
      s.kalca.lerp(izle(K_KALCA, u), smooth(0, .12, u)); s.egim = lerp(s.egim, .5, sagU); s.sag = lerp(s.sag, -.14, sagU); s.bas = lerp(s.bas, .3, sagU); s.bakis = lerp(s.bakis, .1, smooth(0, .3, u));
      const sag = s.taban[0], sol = s.taban[1], kd = izle(K_DON, u); sol.p.lerp(izle(K_SOL, u), smooth(0, .08, u)); sol.acik = lerp(sol.acik, .12, smooth(.05, .3, u)); sol.egim = .4 * smooth(.2, .36, u) * (1 - smooth(.56, .72, u));
      if (u > .5) { sag.p.set(.276, .004, .024); sag.egim = 0; sag.acik = .2; } // ayak havadayken basacağı yer değişir
      s.kalcaDon = { don: kd.x, yat: kd.y, one: kd.z }; s.savur = { w: smooth(.1, .24, u) * (1 - smooth(.76, .9, u)), bilek: izle(K_BILEK, u), diz: izle(K_DIZ, u) };
    }
    kisi.surus(s);
    if (u > 0) { const g = smooth(.72, 1, u), sagK = smooth(.4, .74, u), solK = smooth(.68, .97, u), ba = smooth(.84, 1, u), kol = /^(kopru|ustkol|onkol|el|p\d\d)_(\d)/, bac = /^(uyluk|baldir|ayak|uc)_/; kisi.karistir(t, ad => { const q = kol.exec(ad); return q ? (q[2] === '0' ? sagK : solK) : bac.test(ad) ? ba : g; }, V(YANI.x, 0, YANI.z)); }
  }
  /** Sürücüyü yaya olarak çizer; bisiklet ayrı durur (pose u<0) */
  function yuru(x: number, y: number, z: number, h: number, v: number, faz: number, t: number) { const k = kisi.kok; if (k.parent !== ayakta) ayakta.add(k); k.scale.setScalar(1); k.quaternion.identity(); k.position.set(0, 0, 0); ayakta.position.set(x, y, z); ayakta.rotation.y = h; kisi.hareket(v, faz, t); }
  pose(0, 0, 0, 0, 0, false);
  return { root, lean, man, head, pose, yuru, goster, fork, WR, shirt, ayrinti, kisi };
}

export class Ride {
  D: Dunya; trees: any; x = 0; z = 0; y = 0; h = 0; v = 0; steer = 0; lean = 0; pitch = 0; egim = 0 /* hıza etki eden, yumuşatılmış eğim */; crank = 0; wheel = 0; dist = 0; effort = 0; vy = 0; bump = 0; hitT = 0; park = false; pedaling = false; onRoad: any = null; near: any = null;
  constructor(D: Dunya, trees: any) { this.D = D; this.trees = trees; }
  place(x: number, z: number, h?: number) { this.x = x; this.z = z; if (h != null) this.h = h; this.v = 0; this.steer = 0; this.park = true; const g = bisZemin(this.D, x, z, this.h); this.y = g.y; this.pitch = this.egim = g.pitch; }
  // en yakın araç yoluna oturt
  toRoad(x, z) { let q = null; for (const R of [15, 40, 90, 200, 500]) if (q = this.D.roadIdx.near(x, z, R, a => a.r.w >= 4.5)) break; if (!q) return false; const h = Math.atan2(q.dx, q.dz); this.place(q.x, q.z, Math.cos(h - this.h) < 0 ? h + Math.PI : h); return true; }
  blocked(x, z) { const { D } = this; if (D.bIdx.at(x, z)) return true; const q = D.bSeg.near(x, z, .42); return !!q && (q.ref.top ?? 99) > this.y; }
  step(dt, inp) {
    const D = this.D; const onRoad = D.surface(this.x, this.z) !== null && D.onRoad, dirt = onRoad && onRoad.k === 'dirt', ev: any = {};
    const go = clamp(inp.go, 0, 1), br = clamp(inp.brake, 0, 1), sp = inp.sprint ? 1 : 0, top = (sp ? 12.5 : 8.3); this.egim = lerp(this.egim, this.pitch, 1 - Math.exp(-dt * 9));
    let a = 0; const eff = go * (sp ? 1.5 : 1); if (go) a += Math.min(3.2, (sp ? 26 : 16) / Math.max(1.8, this.v)) * go * clamp((top + 3 - this.v) / 3, 0, 1);
    a -= 9.81 * Math.sin(this.egim) * (go && this.egim > 0 ? .5 : .85); a -= .08 + .0135 * this.v * this.v * .9 + (onRoad ? dirt ? .22 : 0 : .7 + this.v * .13); if (this.v < 0) a += .6; if (br && this.v > 0) a -= br * 7.5;
    let v = this.v + a * dt; if (this.v >= 0 && v < 0 && !inp.back) v = 0; if (inp.back && this.v <= .3) v = lerp(this.v, -1.6, dt * 3); else if (this.v < 0) v = Math.min(0, this.v + 3 * dt); if (go && v < 1.6 && this.egim > 0) v = lerp(this.v, 1.9, dt * 2); this.v = clamp(v, -1.8, 19);
    if (go || inp.back) this.park = false; else if (br && Math.abs(this.v) < .15) this.park = true; if (this.park) this.v = 0;
    const mx = .62 / (1 + Math.max(0, this.v) * .14), tgt = inp.steer * mx; this.steer = lerp(this.steer, tgt, 1 - Math.exp(-dt * (Math.abs(tgt) > Math.abs(this.steer) ? 6.5 : 9))); const yaw = this.v * Math.tan(this.steer) / 1.08; this.h += yaw * dt;
    const lt = clamp(Math.atan(this.v * yaw / 9.81) * 1.05, -.6, .6); this.lean = lerp(this.lean, lt, 1 - Math.exp(-dt * 7));
    let nx = this.x + Math.sin(this.h) * this.v * dt, nz = this.z + Math.cos(this.h) * this.v * dt; const f = this.v >= 0 ? .62 : -.5, px = Math.sin(this.h) * f, pz = Math.cos(this.h) * f;
    const wet = (x, z) => D.surface(x, z) < .28, out = (x, z) => x < D.grid.x0 + 45 || x > D.x1 - 45 || z > D.z1 - 45 || z < D.grid.z0 + 45;
    if (out(nx + px, nz + pz)) { ev.edge = true; this.v *= .2; nx = this.x; nz = this.z; }
    else if (wet(nx + px, nz + pz)) { ev.sea = true; this.v = 0; nx = this.x - Math.sin(this.h) * .02; nz = this.z - Math.cos(this.h) * .02; }
    else if (this.blocked(nx + px, nz + pz)) { // duvar boyunca kay
      const w = D.bSeg.near(nx + px, nz + pz, 1.6), L = w ? Math.hypot(w.dx, w.dz) || 1 : 1; let ok = false; if (w && Math.abs(this.v) > .4) { const ux = w.dx / L, uz = w.dz / L, al = Math.sin(this.h) * ux + Math.cos(this.h) * uz; if (Math.abs(al) > .55) { const sg = Math.sign(al), tx = this.x + ux * sg * this.v * dt * .8, tz = this.z + uz * sg * this.v * dt * .8, qx = tx - w.x, qz = tz - w.z, ql = Math.hypot(qx, qz) || 1; nx = tx + qx / ql * .03; nz = tz + qz / ql * .03; if (!this.blocked(nx, nz)) { ok = true; const wd = Math.atan2(ux * sg, uz * sg); this.h += Math.atan2(Math.sin(wd - this.h), Math.cos(wd - this.h)) * Math.min(1, dt * 6); this.v *= 1 - dt * 1.5; } } }
      if (!ok) { if (this.v > 2) { ev.hit = this.v; this.hitT = .5; } this.v = this.v > 0 ? -Math.min(1.2, this.v * .25) : 0; nx = this.x; nz = this.z; if (go && w) { let ux = w.dx / L, uz = w.dz / L; const al = Math.sin(this.h) * ux + Math.cos(this.h) * uz; if (al < 0) { ux = -ux; uz = -uz; } const wd = Math.atan2(ux, uz); this.h += Math.sign(Math.atan2(Math.sin(wd - this.h), Math.cos(wd - this.h)) || 1) * dt * 1.8; } } } // sıkışınca engel boyunca döner
    else if (this.trees) { const i = this.trees.hit(nx + px, nz + pz); if (i >= 0 && !onRoad) { if (this.v > 2) ev.hit = this.v; this.v = -Math.min(1, Math.abs(this.v) * .25); nx = this.x; nz = this.z; } }
    const m = Math.hypot(nx - this.x, nz - this.z); this.dist += m; this.x = nx; this.z = nz; D.surface(nx, nz); this.onRoad = D.onRoad; this.near = D.lastRoad;
    // iki teker de yüzeyin üstünde kalır: yükselince hemen çıkar, alçalınca çabucak iner
    const g = bisZemin(D, nx, nz, this.h); this.pitch = lerp(this.pitch, g.pitch, 1 - Math.exp(-dt * 45)); const t = Math.tan(this.pitch), y = Math.max(g.on - ON_D * t, g.arka - ARKA_D * t); this.y = Math.max(y, lerp(this.y, y, 1 - Math.exp(-dt * 60)));
    this.wheel += this.v * dt / .35; this.effort = lerp(this.effort, eff, 1 - Math.exp(-dt * 5)); this.pedaling = go > 0 && this.v >= 0; if (this.pedaling) this.crank += clamp(this.v / .35 / 2.5, 2.2, 9.5) * dt; ev.rough = onRoad ? (onRoad.k === 'parke' ? .5 : dirt ? .8 : .08) : 1; return ev;
  }
}

import type { Dunya } from './tipler';
// Bisiklet + sürücü modeli ve sürüş fiziği
import * as T from 'three';
import { clamp, lerp } from './geo';
import { merge, at, B, Cy, Sp, loft } from './esya';
const V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
const between = (a, b, r0, r1 = r0, n = 10) => { const d = b.clone().sub(a), g = Cy(r1, r0, d.length(), n); g.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(UP, d.normalize()), V(1, 1, 1))); return g; };
const WR = .35, ZR = -.46, ZF = .62, BB = V(0, .29, -.02), CR = .17, TILT = -.32;

export function buildBike(scene) {
  const root = new T.Group(), lean = new T.Group(); root.add(lean); scene.add(root); root.rotation.order = 'YXZ';
  const vc = o => new T.MeshStandardMaterial({ vertexColors: true, ...o }), paint = vc({ roughness: .25, metalness: .35 }), chrome = vc({ roughness: .22, metalness: .9 }), matte = vc({ roughness: .8, side: T.DoubleSide }), RED = '#c9242c', STEEL = '#c8ccd0', BLK = '#17181a', LEA = '#7b4526';
  const add = (p, g, m) => { const q = new T.Mesh(g, m); q.castShadow = true; p.add(q); return q; };
  // kadro
  const seatT = V(0, .84, -.2), headB = V(0, .74, .4), headT = V(0, .9, .35), rear = V(0, WR, ZR);
  add(lean, merge([[between(BB, seatT, .017), RED], [between(BB, headB, .021), RED], [between(V(0, .78, -.17), headT, .017), RED], [between(headB, headT, .024), RED], ...[-1, 1].flatMap(s => [[between(V(s * .03, .29, -.04), V(s * .06, WR, ZR), .011), RED], [between(V(s * .02, .8, -.185), V(s * .06, WR, ZR), .009), RED]])]), paint);
  // çamurluklar
  const fender = (z, a0, a1) => { const g = new T.TorusGeometry(WR + .035, .03, 5, 26, a1 - a0); g.scale(1, 1, .9); g.rotateZ(a0); g.rotateY(-Math.PI / 2); g.translate(0, WR, z); return g; };
  add(lean, merge([[fender(ZR, .75, 3.25), RED]]), paint);
  add(lean, merge([[between(seatT, V(0, .95, -.235), .013), STEEL], ...[-1, 1].flatMap(s => [[between(V(s * .075, .76, -.72), V(s * .075, .76, -.24), .007, .007, 6), STEEL], [between(V(s * .065, WR, ZR), V(s * .075, .76, -.62), .005, .005, 6), STEEL]]), ...[-.7, -.58, -.46, -.34].map(z => [between(V(-.075, .76, z), V(.075, .76, z), .005, .005, 6), STEEL])]), chrome);
  add(lean, merge([[loft([{ z: -.36, y: .975, w: .085, h: .03 }, { z: -.29, y: .98, w: .1, h: .035 }, { z: -.2, y: .975, w: .06, h: .03 }, { z: -.07, y: .97, w: .022, h: .022 }], 12), LEA], [B(.07, .05, .03), '#e01818', at(0, .7, -.76)], [B(.34, .0, .0), BLK]]), matte);
  // tekerlek
  const wheel = () => { const g = new T.Group(), sp = []; for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832, b = a + (i % 2 ? .5 : -.5), s = i % 4 < 2 ? .028 : -.028; sp.push([between(V(s, Math.sin(b) * .022, Math.cos(b) * .022), V(0, Math.sin(a) * .315, Math.cos(a) * .315), .0016, .0016, 4), STEEL]); } const t = (R, q, c, s = 40) => [new T.TorusGeometry(R, q, 10, s).rotateY(Math.PI / 2), c]; const w = add(g, merge([t(WR - .02, .021, '#1a1a1b'), [new T.TorusGeometry(WR - .02, .0145, 6, 40).rotateY(Math.PI / 2).scale(1.55, 1, 1), '#c9a679']]), matte); add(g, merge([t(.314, .011, STEEL), [Cy(.018, .018, .09, 12), STEEL, at(0, 0, 0, 0, 0, Math.PI / 2)], [Cy(.03, .03, .008, 12), STEEL, at(.03, 0, 0, 0, 0, Math.PI / 2)], [Cy(.03, .03, .008, 12), STEEL, at(-.03, 0, 0, 0, 0, Math.PI / 2)], ...sp]), chrome); add(g, merge([[B(.012, .045, .02), '#ff8a00', at(0, .2, 0)], [B(.012, .045, .02), '#ff8a00', at(0, -.2, 0)]]), matte); return g; };
  const rw = wheel(); rw.position.set(0, WR, ZR); lean.add(rw);
  // aynakol
  const crank = new T.Group(); crank.position.copy(BB); lean.add(crank); const spokes5 = [0, 1, 2, 3, 4].map(i => [B(.006, .1, .016), STEEL, new T.Matrix4().makeRotationX(i * 1.2566).multiply(at(-.052, .05, 0))]);
  add(crank, merge([[new T.TorusGeometry(.092, .006, 6, 36).rotateY(Math.PI / 2).translate(-.052, 0, 0), STEEL], ...spokes5, [B(.014, CR, .024), STEEL, at(-.085, CR / 2, 0)], [B(.014, CR, .024), STEEL, at(.085, -CR / 2, 0)], [Cy(.016, .016, .18, 10), STEEL, at(0, 0, 0, 0, 0, Math.PI / 2)]]), chrome);
  const pedals = [-1, 1].map(s => { const g = new T.Group(); add(g, merge([[B(.09, .022, .085), BLK], [B(.02, .024, .012), '#ff8a00', at(0, 0, -.043)]]), matte); lean.add(g); return g; });
  add(lean, merge([[between(V(-.052, .29 + .09, -.02), V(-.052, WR + .036, ZR), .0045, .0045, 5), '#55585c'], [between(V(-.052, .29 - .09, -.02), V(-.052, WR - .036, ZR), .0045, .0045, 5), '#55585c'], [new T.TorusGeometry(.036, .006, 6, 18).rotateY(Math.PI / 2).translate(-.052, WR, ZR), STEEL]]), chrome);
  // gidon grubu
  const piv = headT.clone(), outer = new T.Group(), fork = new T.Group(); outer.position.copy(piv); outer.rotation.x = TILT; outer.add(fork); lean.add(outer);
  const inv = new T.Matrix4().makeRotationX(-TILT).multiply(new T.Matrix4().makeTranslation(-piv.x, -piv.y, -piv.z)), L = (x, y, z) => V(x, y, z).applyMatrix4(inv), GR = s => V(s * .29, 1.09, .2);
  const F = g => g.applyMatrix4(inv);
  add(fork, merge([...[-1, 1].flatMap(s => [[between(L(s * .035, .73, .405), L(s * .052, WR, ZF), .013, .009), RED]]), [between(L(-.05, .735, .405), L(.05, .735, .405), .014), RED], [F(fender(ZF, .55, 2.5)), RED]]), paint);
  add(fork, merge([[between(L(0, .88, .355), L(0, 1.06, .3), .012), STEEL], ...[-1, 1].flatMap(s => [[between(L(0, 1.05, .32), L(s * .17, 1.085, .36), .0115), STEEL], [between(L(s * .17, 1.085, .36), L(s * .25, 1.09, .27), .0115), STEEL], [between(L(s * .25, 1.09, .27), L(s * .3, 1.09, .17), .0115), STEEL], [between(L(s * .2, 1.07, .36), L(s * .27, 1.06, .25), .004, .004, 5), STEEL]]), [Sp(.028, 12, 8).scale(1, .7, 1), STEEL, at(...L(.12, 1.1, .33).toArray())], [Sp(.045, 14, 10).scale(1, 1, .8), STEEL, at(...L(0, .92, .47).toArray())]]), chrome);
  add(fork, merge([...[-1, 1].map(s => [between(L(s * .262, 1.09, .25), L(s * .305, 1.09, .16), .0165), LEA]), [Cy(.036, .036, .01, 14), '#fffbe0', new T.Matrix4().makeTranslation(...L(0, .918, .508).toArray()).multiply(at(0, 0, 0, Math.PI / 2 - TILT))]]), matte);
  // hasır sepet + simit
  const bk = [], by = .84, bz = .62; for (let j = 0; j < 7; j++) { const y = by + j * .032, k = 1 + j * .035, p = [[-.15 * k, -.1 * k], [.15 * k, -.1 * k], [.15 * k, .1 * k], [-.15 * k, .1 * k]]; for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4]; bk.push([between(L(a[0], y, bz + a[1]), L(b[0], y, bz + b[1]), j === 6 ? .012 : .0105, undefined, 6), j % 2 ? '#a9773f' : '#bf8d50']); } } bk.push([F(B(.29, .012, .19).translate(0, by, bz)), '#a9773f']); for (const [x, z, y] of [[-.05, 0, .19], [.07, .02, .2], [.01, -.03, .225]]) bk.push([F(new T.TorusGeometry(.055, .02, 8, 18).rotateX(1.3 + x * 4).translate(x, by + y, bz + z)), '#b06a24']); add(fork, merge(bk), matte);
  const fw = wheel(); fw.position.copy(L(0, WR, ZF)); const fwT = new T.Group(); fwT.rotation.x = -TILT; fwT.position.copy(fw.position); fw.position.set(0, 0, 0); fwT.add(fw); fork.add(fwT);

  /* ---- sürücü ---- */
  const man = new T.Group(); lean.add(man); const skin = new T.MeshStandardMaterial({ color: '#d9a27c', roughness: .6 }), shirt = new T.MeshStandardMaterial({ color: '#f1ede2', roughness: .85 }), shorts = new T.MeshStandardMaterial({ color: '#27405e', roughness: .9 }), sock = new T.MeshStandardMaterial({ color: '#f4f4f2', roughness: .9 });
  const HIP = V(0, 1.035, -.24), CH = V(0, 1.44, .0), NK = V(0, 1.56, .055), HD = V(0, 1.695, .1);
  const ring = (c, w, d, tl) => ({ z: c.z, y: c.y, w, h: d, c: -Math.sin(tl), t: Math.cos(tl) }); const tl = .5;
  const torso = loft([ring(V(0, .985, -.26), .13, .1, .3), ring(V(0, 1.06, -.235), .16, .118, .4), ring(V(0, 1.17, -.18), .148, .105, tl), ring(V(0, 1.3, -.105), .172, .115, tl), ring(V(0, 1.42, -.035), .188, .115, tl), ring(V(0, 1.5, .015), .15, .085, tl), ring(V(0, 1.545, .04), .066, .062, tl)].reverse(), 20); add(man, torso, shirt).material.side = T.DoubleSide;
  add(man, loft([ring(V(0, .95, -.26), .1, .09, .2), ring(V(0, 1.0, -.262), .165, .125, .25), ring(V(0, 1.075, -.232), .166, .124, .4)].reverse(), 18), shorts).material.side = T.DoubleSide;
  // sırt çantası
  add(man, merge([[loft([{ z: -.36, y: 1.16, w: .1, h: .02, c: 1, t: .5 }, { z: -.345, y: 1.16, w: .125, h: .05, c: 1, t: .5 }, { z: -.29, y: 1.32, w: .145, h: .16, c: 1, t: .5 }, { z: -.23, y: 1.36, w: .145, h: .17, c: 1, t: .5 }, { z: -.14, y: 1.38, w: .12, h: .15, c: 1, t: .5 }], 18, .7), '#e0952b'], [loft([{ z: -.385, y: 1.215, w: .07, h: .03, c: 1, t: .5 }, { z: -.36, y: 1.22, w: .1, h: .065, c: 1, t: .5 }, { z: -.28, y: 1.26, w: .1, h: .07, c: 1, t: .5 }], 16, .7), '#b87218'], ...[-1, 1].map(s => [between(V(s * .1, 1.19, -.13), V(s * .12, 1.5, .03), .014, .014, 6), '#7a4a10']), [new T.TorusGeometry(.03, .007, 6, 12), '#7a4a10', at(0, 1.53, -.16)]]), matte);
  const head = new T.Group(); head.position.copy(HD); man.add(head); add(man, between(V(0, 1.51, .02), V(0, 1.63, .075), .056, .05, 12), skin);
  add(head, merge([[Sp(.1, 24, 18), '#fff', at(0, 0, 0, 0, 0, 0, [.8, 1.16, .98])], [Sp(.07, 16, 12), '#fff', at(0, -.055, .03, 0, 0, 0, [.82, .8, .9])], [Sp(.016, 10, 8), '#fff', at(0, -.012, .1, 0, 0, 0, [.9, 1.3, 1.1])], ...[-1, 1].map(s => [Sp(.024, 10, 8), '#fff', at(s * .08, -.005, -.005, 0, 0, 0, [.4, 1.1, .8])])]), skin);
  add(head, merge([...[-1, 1].flatMap(s => [[Sp(.013, 10, 8), '#fff', at(s * .032, .015, .083)], [Sp(.0075, 8, 6), '#2b1c10', at(s * .032, .015, .0925)], [B(.034, .007, .01), '#2a1b10', at(s * .032, .04, .09, 0, 0, s * -.12)], [B(.006, .075, .012), BLK, at(s * .078, -.04, .02, .25)]]), [B(.04, .006, .006), '#8d4a3c', at(0, -.062, .089)], [new T.SphereGeometry(.1, 20, 12, 0, 6.29, 0, 1.9), '#2a1b10', at(0, .005, -.012, -.5, 0, 0, [.84, 1.16, 1])]]), matte);
  add(head, merge([[new T.SphereGeometry(.122, 28, 14, 0, 6.29, 0, 1.5), '#f3f3f0', at(0, .032, -.01, -.1, 0, 0, [.88, .98, 1.18])], [new T.TorusGeometry(.12, .008, 6, 30).rotateX(Math.PI / 2), RED, at(0, .038, -.01, -.1, 0, 0, [.88, 1, 1.18])], ...[-.055, 0, .055].map(x => [B(.016, .012, .17), '#2a2d31', at(x, .15 - Math.abs(x) * .55, -.02, -.1 + 0, 0, -x * 5)]), [B(.12, .01, .05), '#2a2d31', at(0, .055, .135, .25)]]), vc({ roughness: .35 }));
  // uzuvlar: birim silindirler her karede gerilir
  const unit = (a, b) => new T.CylinderGeometry(b, a, 1, 12).translate(0, .5, 0), limb = (r0, r1, m) => { const g = add(man, unit(r0, r1), m), j = add(man, Sp(r1 * 1.03, 12, 10), m); g.frustumCulled = j.frustumCulled = false; return { g, j }; }, dv = V(0, 0, 0), put = (l, a, b) => { dv.subVectors(b, a); const n = dv.length(); l.g.position.copy(a); l.g.scale.set(1, n, 1); l.g.quaternion.setFromUnitVectors(UP, dv.multiplyScalar(1 / n)); l.j.position.copy(b); };
  const legs = [-1, 1].map(s => ({ s, th: limb(.083, .062, shorts), tk: limb(.058, .049, skin), sh: limb(.052, .034, skin), so: limb(.038, .036, sock), shoe: (() => { const g = new T.Group(); add(g, merge([[loft([{ z: -.075, y: .035, w: .03, h: .035 }, { z: -.03, y: .045, w: .036, h: .045 }, { z: .06, y: .03, w: .043, h: .032 }, { z: .13, y: .02, w: .034, h: .02 }, { z: .155, y: .014, w: .012, h: .01 }], 12), '#d2302f'], [B(.074, .018, .225), '#f6f6f4', at(0, -.004, .035)]]), matte); man.add(g); return g; })() }));
  const arms = [-1, 1].map(s => ({ s, sl: limb(.056, .05, shirt), up: limb(.041, .037, skin), lo: limb(.037, .027, skin), hand: add(man, merge([[Sp(.036, 12, 9), '#fff', at(0, 0, 0, 0, 0, 0, [.8, .72, 1.2])], [Cy(.011, .011, .05, 6), '#fff', at(s * -.02, -.014, .022, .5)]]), skin) }));
  for (const s of [-1, 1]) add(man, Sp(.062, 14, 10).translate(s * .162, 1.465, -.005), shirt);
  const ik = (a, b, l1, l2, pole) => { const d = V(0, 0, 0).subVectors(b, a), n = Math.min(d.length(), l1 + l2 - .002); d.normalize(); const c = (l1 * l1 + n * n - l2 * l2) / (2 * l1 * n), h = l1 * Math.sqrt(Math.max(0, 1 - c * c)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); return a.clone().addScaledVector(d, c * l1).addScaledVector(p, h); };
  const st = new T.Matrix4;
  function pose(a, steer, wheelA, effort, t, stand) {
    rw.rotation.x = fw.rotation.x = wheelA; crank.rotation.x = a; fork.rotation.y = steer; const bob = Math.sin(a * 2) * .008 * effort, sway = Math.sin(a) * .018 * effort; man.position.set(sway, bob, 0);
    legs.forEach((l, i) => { const ph = a + (l.s < 0 ? 0 : Math.PI), P = V(l.s * .13, BB.y + Math.cos(ph) * CR, BB.z + Math.sin(ph) * CR); pedals[i].position.set(l.s * .135, P.y, P.z); const tip = .22 * Math.sin(ph - .6) - .05; if (stand && l.s > 0) P.set(.3, .02, .02); const ank = V(l.s * (stand && l.s > 0 ? .3 : .125) - sway, P.y + .1 - bob, P.z - .085), hip = V(l.s * .085, HIP.y - .03, HIP.z + .01), kn = ik(hip, ank, .455, .455, V(l.s * .12, .25, 1)); const mid = hip.clone().lerp(kn, .62); put(l.th, hip, mid); put(l.tk, mid, kn); const s2 = kn.clone().lerp(ank, .72); put(l.sh, kn, s2); put(l.so, s2, ank); l.shoe.position.set(ank.x, ank.y - .078, ank.z + .02); l.shoe.rotation.x = stand && l.s > 0 ? 0 : tip; });
    outer.updateMatrix(); fork.updateMatrix(); st.multiplyMatrices(outer.matrix, fork.matrix);
    arms.forEach(l => { const h = L(l.s * .283, 1.115, .205).applyMatrix4(st); h.x -= sway; h.y -= bob; const sh = V(l.s * .172, 1.462, -.004), el = ik(sh, h.clone().add(V(0, .01, -.03)), .285, .27, V(l.s * .32, -.8, -.35)); const m = sh.clone().lerp(el, .55); put(l.sl, sh, m); put(l.up, m, el); put(l.lo, el, h.clone().add(V(0, .008, -.03))); l.hand.position.copy(h); l.hand.rotation.set(.25, steer - l.s * .3, 0); });
    head.rotation.set(.02 + Math.sin(t * .7) * .015, clamp(steer * 1.6, -.6, .6), 0);
  }
  const blob = null; pose(0, 0, 0, 0, 0, false);
  return { root, lean, man, head, pose, fork, WR, shirt };
}

export class Ride {
  D: Dunya; trees: any; x = 0; z = 0; y = 0; h = 0; v = 0; steer = 0; lean = 0; pitch = 0; crank = 0; wheel = 0; dist = 0; effort = 0; vy = 0; bump = 0; hitT = 0; park = false; pedaling = false; onRoad: any = null; near: any = null;
  constructor(D: Dunya, trees: any) { this.D = D; this.trees = trees; }
  place(x: number, z: number, h?: number) { this.x = x; this.z = z; if (h != null) this.h = h; this.v = 0; this.steer = 0; this.park = true; this.y = this.D.surface(x, z); this.pitch = this.slope(); }
  slope() { const e = .54, fx = Math.sin(this.h), fz = Math.cos(this.h); return Math.atan2(this.D.surface(this.x + fx * e, this.z + fz * e) - this.D.surface(this.x - fx * e, this.z - fz * e), 2 * e); }
  // en yakın araç yoluna oturt
  toRoad(x, z) { let q = null; for (const R of [15, 40, 90, 200, 500]) if (q = this.D.roadIdx.near(x, z, R, a => a.r.w >= 4.5)) break; if (!q) return false; const h = Math.atan2(q.dx, q.dz); this.place(q.x, q.z, Math.cos(h - this.h) < 0 ? h + Math.PI : h); return true; }
  blocked(x, z) { const { D } = this; if (D.bIdx.at(x, z)) return true; const q = D.bSeg.near(x, z, .42); return !!q && (q.ref.top ?? 99) > this.y; }
  step(dt, inp) {
    const D = this.D; const onRoad = D.surface(this.x, this.z) !== null && D.onRoad, dirt = onRoad && onRoad.k === 'dirt', ev: any = {};
    const go = clamp(inp.go, 0, 1), br = clamp(inp.brake, 0, 1), sp = inp.sprint ? 1 : 0, top = (sp ? 12.5 : 8.3), sl = this.slope(); this.pitch = lerp(this.pitch, sl, 1 - Math.exp(-dt * 9));
    let a = 0; const eff = go * (sp ? 1.5 : 1); if (go) a += Math.min(3.2, (sp ? 26 : 16) / Math.max(1.8, this.v)) * go * clamp((top + 3 - this.v) / 3, 0, 1);
    a -= 9.81 * Math.sin(this.pitch) * (go && this.pitch > 0 ? .5 : .85); a -= .08 + .0135 * this.v * this.v * .9 + (onRoad ? dirt ? .22 : 0 : .7 + this.v * .13); if (this.v < 0) a += .6; if (br && this.v > 0) a -= br * 7.5;
    let v = this.v + a * dt; if (this.v >= 0 && v < 0 && !inp.back) v = 0; if (inp.back && this.v <= .3) v = lerp(this.v, -1.6, dt * 3); else if (this.v < 0) v = Math.min(0, this.v + 3 * dt); if (go && v < 1.6 && this.pitch > 0) v = lerp(this.v, 1.9, dt * 2); this.v = clamp(v, -1.8, 19);
    if (go || inp.back) this.park = false; else if (br && Math.abs(this.v) < .15) this.park = true; if (this.park) this.v = 0;
    const mx = .62 / (1 + Math.max(0, this.v) * .19), tgt = inp.steer * mx; this.steer = lerp(this.steer, tgt, 1 - Math.exp(-dt * (Math.abs(tgt) > Math.abs(this.steer) ? 5 : 8))); const yaw = this.v * Math.tan(this.steer) / 1.08; this.h += yaw * dt;
    const lt = clamp(Math.atan(this.v * yaw / 9.81) * 1.05, -.6, .6); this.lean = lerp(this.lean, lt, 1 - Math.exp(-dt * 7));
    let nx = this.x + Math.sin(this.h) * this.v * dt, nz = this.z + Math.cos(this.h) * this.v * dt; const f = this.v >= 0 ? .62 : -.5, px = Math.sin(this.h) * f, pz = Math.cos(this.h) * f;
    const wet = (x, z) => D.surface(x, z) < .28, out = (x, z) => x < D.grid.x0 + 45 || x > D.x1 - 45 || z > D.z1 - 45 || z < D.grid.z0 + 45;
    if (out(nx + px, nz + pz)) { ev.edge = true; this.v *= .2; nx = this.x; nz = this.z; }
    else if (wet(nx + px, nz + pz)) { ev.sea = true; this.v = 0; nx = this.x - Math.sin(this.h) * .02; nz = this.z - Math.cos(this.h) * .02; }
    else if (this.blocked(nx + px, nz + pz)) { // duvar boyunca kay
      const w = D.bSeg.near(nx + px, nz + pz, 1.6), L = w ? Math.hypot(w.dx, w.dz) || 1 : 1; let ok = false; if (w && Math.abs(this.v) > .4) { const ux = w.dx / L, uz = w.dz / L, al = Math.sin(this.h) * ux + Math.cos(this.h) * uz; if (Math.abs(al) > .55) { const sg = Math.sign(al), tx = this.x + ux * sg * this.v * dt * .8, tz = this.z + uz * sg * this.v * dt * .8, qx = tx - w.x, qz = tz - w.z, ql = Math.hypot(qx, qz) || 1; nx = tx + qx / ql * .03; nz = tz + qz / ql * .03; if (!this.blocked(nx, nz)) { ok = true; const wd = Math.atan2(ux * sg, uz * sg); this.h += Math.atan2(Math.sin(wd - this.h), Math.cos(wd - this.h)) * Math.min(1, dt * 6); this.v *= 1 - dt * 1.5; } } }
      if (!ok) { if (this.v > 2) { ev.hit = this.v; this.hitT = .5; } this.v = this.v > 0 ? -Math.min(1.2, this.v * .25) : 0; nx = this.x; nz = this.z; if (go && w) { let ux = w.dx / L, uz = w.dz / L; const al = Math.sin(this.h) * ux + Math.cos(this.h) * uz; if (al < 0) { ux = -ux; uz = -uz; } const wd = Math.atan2(ux, uz); this.h += Math.sign(Math.atan2(Math.sin(wd - this.h), Math.cos(wd - this.h)) || 1) * dt * 1.8; } } } // sıkışınca engel boyunca döner
    else if (this.trees) { const i = this.trees.hit(nx + px, nz + pz); if (i >= 0 && !onRoad) { if (this.v > 2) ev.hit = this.v; this.v = -Math.min(1, Math.abs(this.v) * .25); nx = this.x; nz = this.z; } }
    const m = Math.hypot(nx - this.x, nz - this.z); this.dist += m; this.x = nx; this.z = nz; const g = D.surface(nx, nz); this.onRoad = D.onRoad; this.near = D.lastRoad; this.y = lerp(this.y, g, 1 - Math.exp(-dt * 22)); if (Math.abs(this.y - g) > .5) this.y = g;
    this.wheel += this.v * dt / .35; this.effort = lerp(this.effort, eff, 1 - Math.exp(-dt * 5)); this.pedaling = go > 0 && this.v >= 0; if (this.pedaling) this.crank += clamp(this.v / .35 / 2.5, 2.2, 9.5) * dt; ev.rough = onRoad ? (onRoad.k === 'parke' ? .5 : dirt ? .8 : .08) : 1; return ev;
  }
}

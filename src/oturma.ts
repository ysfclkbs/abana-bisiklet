// Kıraathanenin duvarına dayalı sandalyelere oturma ve sigara içme. Duruş yalnızca u, t ve sigaranın süresine bağlıdır.
// Eksenler sandalyenindir: başlangıç oturağın altında yerde, z sokağa doğru, x>0 oturanın solu.
import * as T from 'three';
import { clamp, lerp, smooth } from './geo';
import { izle, type Yol } from './iz';
import { ORTAK, orgu } from './parca';
import type { Insan, Surus } from './insan';
export interface Oturak { x: number; y: number; z: number; h: number; }
/** Vitrinler kurulurken doldurulur (ozel.ts) */
export const oturaklar: Oturak[] = [];
/** kıraathanenin içindeki çay ocağı: çay sesi buradan gelir (ozel.ts doldurur) */
export const ocak = { x: 0, z: 0 };
/** oturma süresi (sn) ve ayakta durulan yerin sandalyeye uzaklığı (m) */
export const OTURMA = 1.3, ONUNDE = .34;
export const onu = (o: Oturak) => ({ x: o.x + Math.sin(o.h) * ONUNDE, z: o.z + Math.cos(o.h) * ONUNDE, h: o.h });
/* sigaranın akışı (sn): cepten çıkarma, yakma, TUR'luk nefesler, atma */
const BAS = 4.6, TUR = 7.5, DINLEN = 3.6; export const NEFES = 5, ATMA = BAS + TUR * NEFES, SON = ATMA + 1.6;
/** Bu anda sigarayı atmaya geçilebilir mi (el dizde) */
export const elDizde = (s: number) => s >= BAS && (s >= ATMA || (s - BAS) % TUR < DINLEN);
/** çakmağın çakıldığı an */
export const CAKIS = 2.4;

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z); type El = [T.Vector3, T.Vector3, T.Vector3];
const tut = (p: T.Vector3, d: T.Vector3, a: T.Vector3): El => { d.normalize(); a.addScaledVector(d, -a.dot(d)).normalize(); return [p.clone().addScaledVector(d, -.085).addScaledVector(a, -.03), d, a]; };
const elKar = (a: El, b: El, k: number): El => { const d = a[1].clone().lerp(b[1], k).normalize(), n = a[2].clone().lerp(b[2], k); n.addScaledVector(d, -n.dot(d)).normalize(); return [a[0].clone().lerp(b[0], k), d, n]; };
const KALCA: Yol = [[0, 0, .895, ONUNDE], [.2, 0, .86, .27], [.45, 0, .74, .13], [.75, 0, .585, -.02], [1, 0, .555, -.045]];
const GOVDE: Yol = [[0, .04, 0, 0], [.35, .5, 0, 0], [.65, .55, 0, 0], [1, -.05, 0, 0]];
const GEVSEK = [[.1, .15, .2], [.22, .3, .2], [.26, .34, .24], [.3, .4, .28], [.34, .45, .3]], TUTAN = [[.15, .3, .35], [.28, .34, .16], [.22, .3, .16], [.75, .85, .5], [.85, .95, .5]], YUMRUK = [[.05, .15, .2], [.8, 1, .6], [.9, 1.05, .65], [.95, 1.05, .65], [1, 1.05, .65]];
const kar = (a: number[][], b: number[][], k: number) => a.map((l, i) => l.map((q, j) => lerp(q, b[i][j], k)));
const diz = (y: number) => tut(V(y * .12, .642, .24), V(-y * .06, -.12, 1), V(0, -1, -.05)), yanda = (y: number) => tut(V(y * .27, .74, ONUNDE), V(0, -1, .1), V(-y, 0, 0)), cep = (y: number) => tut(V(y * .2, .63, .06), V(-y * .15, -.55, .5), V(-y, -.1, 0));
const dinlen = () => tut(V(-.16, .66, .37), V(.3, -.2, .95), V(.9, -.3, -.2)), agizda = () => tut(V(-.04, 1.16, .16), V(.62, .72, -.05), V(.1, 0, -1)), at_ = () => tut(V(-.36, .5, .16), V(-.1, -.8, .45), V(.9, -.1, 0));
/** kâğıdın kalan payı: yan = içilen süre */
const kalan = (yan: number) => lerp(1, .16, clamp((yan - 2.9) / (ATMA - 2.9), 0, 1));

/** s: sigaranın süresi (yoksa <0), yan: yanma süresi. Sigara nesnesi verilmezse yalnız oturur */
export function oturCiz(kisi: Insan, u: number, t: number, s = -1, yan = s, sig: Sigara | null = null) {
  const g = izle(GOVDE, u), ot = smooth(.8, 1, u), ic = s >= 0 && s < SON && !!sig, n = s >= BAS && s < ATMA ? (s - BAS) % TUR : -1, son = s - ATMA;
  // elin ağızda olma payı: önce yakarken, sonra her nefeste
  const agiz = !ic ? 0 : s < BAS ? smooth(.9, 1.8, s) * (1 - smooth(3.7, 4.5, s)) : n >= 0 ? smooth(DINLEN, 4.5, n) * (1 - smooth(5.7, 6.6, n)) : 0, sol = !ic ? 0 : smooth(1.4, 2.25, s) * (1 - smooth(3.4, 4, s)), cek = !ic ? 0 : s < BAS ? smooth(2.7, 3.1, s) * (1 - smooth(3.5, 3.8, s)) : n >= 0 ? smooth(4.5, 4.9, n) * (1 - smooth(5.4, 5.75, n)) : 0;
  const ufle = !ic ? -1 : s < BAS ? s - 4.1 : n < 0 ? (son > 0 && son < 1.4 ? son + TUR - 6.1 : -1) : n < 1.4 && s > BAS + TUR ? n + TUR - 6.1 : n - 6.1, u1 = ufle > 0 ? smooth(0, .3, ufle) * (1 - smooth(1.1, 1.6, ufle)) : 0;
  const nf = Math.sin(t * 1.6) * .008, q: Surus = { kalca: izle(KALCA, u), egim: g.x + nf * ot + cek * -.02, sag: Math.sin(t * .31) * .012 * ot, bakis: ot * (1 - Math.max(agiz, sol)) * (Math.sin(t * .23) * .42 + Math.sin(t * .57 + 1) * .12), bas: lerp(.3 * smooth(.1, .4, u) * (1 - smooth(.6, .95, u)), .04 + agiz * .06 - u1 * .16, ot), el: [], taban: [], parmak: [] };
  // ayaklar ayakta bastığı yerde kalır, sol ayak oturunca biraz öne kayar
  const ay = smooth(.75, 1, u); q.taban.push({ p: V(-.12, .004, .455), egim: 0, acik: .1 }, { p: V(.12 + ay * .05, .004, .455 + ay * .07), egim: 0, acik: .12 + ay * .08 });
  const ko = smooth(.1, .75, u); let r = elKar(yanda(-1), diz(-1), ko), l = elKar(yanda(1), diz(1), ko), pr = GEVSEK, pl = GEVSEK;
  if (ic) {
    const al = smooth(0, .75, s), b = son > 0 ? smooth(0, .6, son) * (1 - smooth(1, 1.6, son)) : 0;
    r = elKar(r, cep(-1), al * (1 - smooth(.95, 1.5, s))); if (s > .9) r = elKar(r, dinlen(), smooth(1, 1.7, s) * (son > 0 ? 1 - smooth(1, 1.6, son) : 1)); r = elKar(r, agizda(), agiz); r = elKar(r, at_(), b); pr = kar(GEVSEK, TUTAN, smooth(.5, .9, s) * (son > 0 ? 1 - smooth(.65, .9, son) : 1));
    l = elKar(l, cep(1), al * (1 - smooth(4.3, 5, s))); pl = kar(GEVSEK, YUMRUK, smooth(.5, .9, s) * (1 - smooth(4.2, 4.7, s)));
  }
  q.el.push(r, l); q.parmak!.push(pr, pl); kisi.surus(q);
  if (ic) {
    // filtre dudağa, çakmak ucun altına gelsin diye bilek, ilk duruştaki farka göre kaydırılır
    const A = kisi.agiz(), uc = A.p.clone().addScaledVector(A.d, .0745 + .008); let ikinci = false;
    if (agiz > 0) { const f = sig!.elde(kisi, r).p; r[0].addScaledVector(A.p.clone().addScaledVector(A.d, -.007).sub(f), agiz); ikinci = true; }
    if (sol > 0) { const c = tut(uc.clone().add(V(.004, -.05, 0)), V(-.86, .3, -.25), V(-.25, .1, -.95)); q.el[1] = l = elKar(l, c, sol); ikinci = true; }
    if (ikinci) kisi.surus(q);
    sig!.ciz(kisi, r, l, { s, son, kor: Math.max(cek, .22) * smooth(2.7, 3, s), kalan: kalan(yan), ufle, t, cakmak: s > .85 && s < 4.35, alev: smooth(CAKIS, CAKIS + .08, s) * (1 - smooth(3.3, 3.4, s)), var: s > .85 });
  } else sig?.gizle();
  if (u < .5) { const w = 1 - smooth(0, .4, u), ba = 1 - smooth(0, .1, u); kisi.karistir(t, ad => /^(uyluk|baldir|ayak|uc)_/.test(ad) ? ba : w, V(0, 0, ONUNDE)); }
}

/* ---- sigara, çakmak ve duman ---- */
const Z = V(0, 0, 1), KD = 14, UD = 34, N = KD + UD; // duman tanecikleri: korun ipliği, üflenen
const sac = (i: number) => { const a = Math.sin(i * 127.1 + 3.7) * 43758.5453; return a - Math.floor(a); };
export class Sigara {
  readonly grp = new T.Group(); private sg = new T.Group(); private kagit: T.Mesh; private kor: T.Mesh; private kul: T.Mesh; private korM = new T.MeshStandardMaterial({ color: 0x1c0a05, emissive: 0xff4a12, roughness: 1 }); private cak: T.Mesh; private alev: T.Mesh; private duman: T.Points; private dus: { p: T.Vector3; q: T.Quaternion } | null = null;
  constructor() {
    const m = (ad: string, mat: T.Material = ORTAK, ust: T.Object3D = this.sg) => { const o = new T.Mesh(orgu(ad), mat); o.castShadow = true; ust.add(o); return o; };
    m('sig_filtre'); this.kagit = m('sig_kagit'); this.kagit.position.z = .024; this.kor = m('sig_kor', this.korM); this.kul = m('sig_kul'); this.cak = m('cakmak', ORTAK, this.grp);
    const ag = new T.LatheGeometry([[0, 0], [.0028, .002], [.0042, .007], [.0034, .014], [.0014, .022], [0, .028]].map(([a, b]) => new T.Vector2(a, b)), 10); this.alev = new T.Mesh(ag, new T.MeshBasicMaterial({ color: new T.Color(2.6, 1.35, .35), transparent: true, opacity: .9, depthWrite: false })); this.alev.position.x = .0062; this.cak.add(this.alev);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('ek', new T.BufferAttribute(new Float32Array(N * 2), 2));
    this.duman = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uB: { value: 1 } }, vertexShader: 'attribute vec2 ek;varying float o;uniform float uB;void main(){o=ek.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=ek.x*uB*projectionMatrix[1][1]/max(.1,-p.z);}', fragmentShader: 'varying float o;void main(){float r=length(gl_PointCoord-.5)*2.;float a=o*pow(max(0.,1.-r),1.6);if(a<.003)discard;gl_FragColor=vec4(vec3(.74,.77,.8),a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.duman.frustumCulled = false; this.duman.renderOrder = 5;
    this.duman.onBeforeRender = r => { (this.duman.material as T.ShaderMaterial).uniforms.uB.value = r.getDrawingBufferSize(new T.Vector2).y * .5; };
    this.grp.add(this.sg, this.duman); this.grp.visible = false;
  }
  gizle() { this.grp.visible = false; this.dus = null; }
  sok() { this.grp.removeFromParent(); }
  /** iki parmak arasındaki filtre ucu ve sigaranın yönü */
  elde(kisi: Insan, el: El) { const P = kisi.P, p = P.p12_0.clone().add(P.p22_0).multiplyScalar(.5), d = el[2].clone().negate(); return { p: p.addScaledVector(d, -.017), d }; }
  ciz(kisi: Insan, r: El, l: El, o: { s: number; son: number; kor: number; kalan: number; ufle: number; t: number; cakmak: boolean; alev: number; var: boolean }) {
    const ust = kisi.kok.parent!; if (this.grp.parent !== ust) ust.add(this.grp); this.grp.visible = true;
    const E = this.elde(kisi, r), L = .058 * o.kalan; this.sg.visible = o.var; this.kagit.scale.z = o.kalan; this.kor.position.z = .024 + L; this.kul.position.z = .0245 + L; this.kul.visible = o.kor > 0; this.kor.visible = o.kor > 0; this.korM.emissiveIntensity = o.kor * 3.2;
    if (o.son > .7) { // parmaktan kayıp yere düşer
      if (!this.dus) this.dus = { p: E.p.clone(), q: new T.Quaternion().setFromUnitVectors(Z, E.d) }; const d = o.son - .7, y0 = this.dus.p.y; this.sg.position.copy(this.dus.p); this.sg.position.y = Math.max(.005, y0 - 4.9 * d * d); this.sg.quaternion.copy(this.dus.q).slerp(new T.Quaternion().setFromUnitVectors(Z, V(-.7, 0, .7)), clamp(d / .3, 0, 1));
    } else { this.dus = null; this.sg.position.copy(E.p); this.sg.quaternion.setFromUnitVectors(Z, E.d); }
    this.cak.visible = o.cakmak; if (o.cakmak) { this.cak.position.copy(l[0]).addScaledVector(l[1], .085).addScaledVector(l[2], .03); this.cak.position.y += .036; this.cak.rotation.set(0, -.4, 0); this.alev.visible = o.alev > .01; this.alev.scale.set(1, o.alev * (1 + Math.sin(o.t * 31) * .1 + Math.sin(o.t * 47) * .07), 1); }
    // duman: her taneciğin yaşı süreden bulunur
    const A = kisi.agiz(), uc = V(0, 0, .03 + L).applyQuaternion(this.sg.quaternion).add(this.sg.position), p = this.duman.geometry.attributes.position as T.BufferAttribute, k = this.duman.geometry.attributes.ek as T.BufferAttribute;
    for (let i = 0; i < KD; i++) { const y = (o.t * .42 + i / KD) % 1, w = y * y; p.setXYZ(i, uc.x + Math.sin(o.t * 1.3 + y * 7) * .035 * w + w * .05, uc.y + y * .42, uc.z + Math.cos(o.t * 1.1 + y * 6) * .03 * w + w * .04); k.setXY(i, .012 + y * .075, o.kor > 0 ? .3 * smooth(0, .08, y) * (1 - y) ** 1.4 : 0); }
    for (let i = 0; i < UD; i++) { const y = o.ufle - i / UD * 1.15, j = KD + i; if (y <= 0 || y > 2.4) { k.setXY(j, 0, 0); continue; } const f = .62 * (1 - Math.exp(-y * 1.7)), a = (sac(i) - .5) * .5, b = (sac(i + 50) - .5) * .4; p.setXYZ(j, A.p.x + A.d.x * f + a * f + y * y * .03, A.p.y - .004 + (A.d.y - .12) * f + b * f + y * y * .07, A.p.z + .012 + A.d.z * f); k.setXY(j, .03 + y * .17, .24 * smooth(0, .1, y) * (1 - y / 2.4) ** 1.5); }
    p.needsUpdate = k.needsUpdate = true;
  }
}

// İnsan modeli: tek iskelet hem yürür, hem koşar, hem bisiklete biner.
// Model araclar/blender/surucu.py ile üretilir (kaynak: Microsoft Rocketbox, MIT; public/lisans/rocketbox-LICENSE.txt).
// Kemik adlarındaki son ek: _0 x<0 tarafı, _1 x>0 tarafı. Karakter z+ yönüne bakar, ayakları y=0'dadır.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as iskeletliKopya } from 'three/addons/utils/SkeletonUtils.js';
import { clamp, lerp } from './geo';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0);
export const YAN = [-1, 1] as const;
// hareket kayıtlarının bir turu (iki adım): süre sn, yol m
const YURU = { sure: 32 / 30, yol: 1.496 }, KOS = { sure: 23 / 30, yol: 2.357 }, vY = YURU.yol / YURU.sure, vK = KOS.yol / KOS.sure;
/** v hızında bir turda alınan yol; çağıran, fazı faz += v*dt/turBoyu(v) diye ilerletir, ayaklar kaymaz. */
export const turBoyu = (v: number) => { v = Math.abs(v); return v <= vY ? YURU.yol * lerp(.55, 1, v / vY) : lerp(YURU.yol, KOS.yol, clamp((v - vY) / (vK - vY), 0, 1)) * Math.max(1, Math.sqrt(v / vK)); };

interface Hazir { sahne: T.Object3D; klip: T.AnimationClip[]; q: Record<string, T.Quaternion>; p: Record<string, T.Vector3>; ust: Record<string, string>; sira: string[]; }
let hazir: Hazir | null = null;
/** Modeli yükler; insanKur'dan önce bir kez beklenir. */
export async function insanYukle() {
  if (hazir) return; const g = await new GLTFLoader().loadAsync('model/surucu.glb'), s = g.scene; s.updateMatrixWorld(true);
  const h: Hazir = { sahne: s, klip: g.animations, q: {}, p: {}, ust: {}, sira: [] };
  s.traverse(o => {
    if ((o as T.Bone).isBone) { h.q[o.name] = o.getWorldQuaternion(new T.Quaternion); h.p[o.name] = o.getWorldPosition(V()); if ((o.parent as T.Bone).isBone) h.ust[o.name] = o.parent!.name; h.sira.push(o.name); }
    if (o instanceof T.SkinnedMesh) {
      o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; const m = o.material as T.MeshStandardMaterial; for (const t of [m.map, m.normalMap]) if (t) t.anisotropy = 8;
      if (m.name === 'sac') { m.transparent = false; m.alphaTest = .3; m.alphaToCoverage = true; /* tuvalin saydamlığına dokunma, yoksa kenarlardan sayfa görünür */ m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.ZeroFactor; m.blendSrcAlpha = T.ZeroFactor; m.blendDstAlpha = T.OneFactor; m.depthWrite = true; m.side = T.DoubleSide; o.receiveShadow = false; }
    }
  });
  hazir = h;
}

/* ---- eklem hesabı ---- */
// a'dan b'ye uzanan iki parçalı uzvun ortadaki eklemi; pole: eklemin baktığı yön
function ik(a: T.Vector3, b: T.Vector3, l1: number, l2: number, pole: T.Vector3) {
  const d = b.clone().sub(a), n = Math.min(d.length(), (l1 + l2) * .9995); d.normalize(); const c = (l1 * l1 + n * n - l2 * l2) / (2 * l1 * n), h = l1 * Math.sqrt(Math.max(0, 1 - c * c));
  return a.clone().addScaledVector(d, c * l1).addScaledVector(pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), h);
}
const _m = new T.Matrix4, _x = V(), _z = V();
// y ekseni d yönünde, x ekseni n'ye en yakın dönüş
const taban = (d: T.Vector3, n: T.Vector3, q = new T.Quaternion) => { const y = d.clone().normalize(); _x.copy(n).addScaledVector(y, -n.dot(y)).normalize(); _z.crossVectors(_x, y); return q.setFromRotationMatrix(_m.makeBasis(_x, y, _z)); };
const ters = (q: T.Quaternion) => q.clone().invert(), carp = (...l: T.Quaternion[]) => l.reduce((a, b) => a.multiply(b), new T.Quaternion), eks = (e: T.Vector3, a: number) => new T.Quaternion().setFromAxisAngle(e, a);

/** Bisiklet üstünde duruşun bir karelik girdisi (bisiklet eksenlerinde). El: [bilek yeri, parmak yönü, avuç içi yönü]. */
export interface Surus { kalca: T.Vector3; egim: number; sag: number; bakis: number; bas: number; kalcaDon?: { don: number; yat: number; one: number }; savur?: { w: number; bilek: T.Vector3; diz: T.Vector3 }; el: [T.Vector3, T.Vector3, T.Vector3][]; taban: { p: T.Vector3; egim: number; acik: number; /** dizin yukarı bakışı */ diz?: number }[]; /** parmakların bükülmesi (el başına 5x3 açı); verilmezse gidonu kavrar */ parmak?: number[][][]; }

export function insanKur() {
  if (!hazir) throw Error('insanYukle beklenmeden insanKur çağrıldı'); const H = hazir, kok = iskeletliKopya(H.sahne), al = (ad: string) => kok.getObjectByName(ad)!;
  const K: Record<string, T.Object3D> = Object.fromEntries(H.sira.map(a => [a, al(a)])), yer0 = Object.fromEntries(H.sira.map(a => [a, K[a].position.clone()])), don0 = Object.fromEntries(H.sira.map(a => [a, K[a].quaternion.clone()]));
  const kafa = new T.Group(); kok.add(kafa); const yakin = [al('surucu'), al('kafa')], uzak = [al('surucu_u'), al('kafa_u')]; kafa.add(yakin[1], uzak[1]);
  // tişörtün rengi kişiye özel
  let gomlek!: T.MeshStandardMaterial; kok.traverse(o => { if (o instanceof T.Mesh && (o.material as T.Material).name === 'gomlek') o.material = gomlek ||= (o.material as T.MeshStandardMaterial).clone(); });
  const ayrinti = (y: boolean) => { for (const o of yakin) o.visible = y; for (const o of uzak) o.visible = !y; }; ayrinti(true);

  /* ---- yürüme ve koşma ---- */
  // kayıtlar görünmeyen düz bir kopyaya oynatılır, oradan kemiklere aktarılır: bisiklet duruşuyla karışmaz
  const golge = new T.Group(), G: Record<string, T.Object3D> = {}; for (const ad of H.sira) { const o = G[ad] = new T.Object3D(); o.name = ad; o.position.copy(yer0[ad]); o.quaternion.copy(don0[ad]); golge.add(o); }
  const mix = new T.AnimationMixer(golge), [dur, yuru, kos] = ['dur', 'yuru', 'kos'].map(ad => { const a = mix.clipAction(T.AnimationClip.findByName(H.klip, ad)); a.play(); return a; });
  /** v: hız (m/sn), faz: tur sayısı (bkz. turBoyu), t: saniye. Duruş yalnızca bu üçüne bağlıdır. */
  function oynat(v: number, faz: number, t: number) {
    v = Math.abs(v); const w = clamp(v / .7, 0, 1), k = clamp((v - vY * 1.15) / (vK * .8 - vY * 1.15), 0, 1), u = ((faz % 1) + 1) % 1, kk = k * k * (3 - 2 * k);
    dur.setEffectiveWeight(1 - w); yuru.setEffectiveWeight(w * (1 - kk)); kos.setEffectiveWeight(w * kk);
    // setTime(1) her hareketi kendi timeScale'i kadar ilerletir: istenen an doğrudan verilir
    dur.timeScale = t % dur.getClip().duration; yuru.timeScale = u * yuru.getClip().duration; kos.timeScale = u * kos.getClip().duration; mix.setTime(1);
  }
  function hareket(v: number, faz: number, t: number) { oynat(v, faz, t); for (const ad of H.sira) { K[ad].quaternion.copy(G[ad].quaternion); K[ad].position.copy(yer0[ad]); } K.kalca.position.copy(G.kalca.position); }
  /** surus() ile kurulan duruşu ayakta duruşa karıştırır. w(kemik): 0 bisiklet, 1 ayakta; yer: ayakta durulan yer */
  function karistir(t: number, w: (ad: string) => number, yer: T.Vector3) { oynat(0, 0, t); for (const ad of H.sira) K[ad].quaternion.slerp(G[ad].quaternion, w(ad)); K.kalca.position.lerp(G.kalca.position.clone().add(yer), w('kalca')); }

  /* ---- bisiklet üstünde ---- */
  const Q: Record<string, T.Quaternion> = {}, P: Record<string, T.Vector3> = {};
  // kemiğe model eksenlerinde dönüş verir; üstleri önceden verilmiş olmalı
  const koy = (ad: string, q: T.Quaternion) => { const u = H.ust[ad], b = K[ad]; if (u) { b.quaternion.copy(ters(Q[u]).multiply(q)); b.position.copy(yer0[ad]); P[ad] = yer0[ad].clone().applyQuaternion(Q[u]).add(P[u]); } else b.quaternion.copy(q); Q[ad] = q; };
  const yerel = (ad: string, ek: T.Quaternion) => koy(ad, carp(Q[H.ust[ad]], don0[ad], ek));
  const uzv = (a: string, b: string, c: string) => { const A = H.p[a], B = H.p[b], C = H.p[c], n = B.clone().sub(A).cross(C.clone().sub(B)).normalize(); return { l1: A.distanceTo(B), l2: B.distanceTo(C), n, qa: ters(taban(B.clone().sub(A), n)).multiply(H.q[a]), qb: ters(taban(C.clone().sub(B), n)).multiply(H.q[b]) }; };
  const bacak = [0, 1].map(i => uzv('uyluk_' + i, 'baldir_' + i, 'ayak_' + i)), kol = [0, 1].map(i => uzv('ustkol_' + i, 'onkol_' + i, 'el_' + i));
  // elin dinlenmedeki takımı: parmak yönü ve avuç içi
  const el0 = [0, 1].map(i => { const w = H.p['el_' + i], d = H.p['p20_' + i].clone().sub(w), yan = H.p['p10_' + i].clone().sub(H.p['p40_' + i]), avuc = d.clone().cross(yan).multiplyScalar(i ? 1 : -1).normalize(); return ters(taban(d, avuc)).multiply(H.q['el_' + i]); });
  const uc0 = [0, 1].map(i => H.p['uc_' + i].clone().sub(H.p['ayak_' + i]));
  const kalcaOrta = H.p.kalca.clone().sub(H.p.uyluk_0.clone().add(H.p.uyluk_1).multiplyScalar(.5));
  function surus(s: Surus) {
    // gövde: kalçadan boyuna doğru artan eğim, baş yola bakar
    // kalcaDon: kalçanın bele göre dönmesi (don: sağa/sola, yat: yana, one: öne); omurga boyunca göğse doğru söner
    const kd = s.kalcaDon, e = s.egim, g = (a: number, k: number) => carp(eks(Y, (kd?.don || 0) * k), eks(V(0, 0, 1), s.sag + (kd?.yat || 0) * k), eks(X, a + (kd?.one || 0) * k));
    const q0 = g(e * .45 - .12, 1); P.kalca = kalcaOrta.clone().applyQuaternion(q0).add(s.kalca); K.kalca.position.copy(P.kalca); koy('kalca', q0.multiply(H.q.kalca));
    ([['omurga0', .7, .72], ['omurga1', 1.05, .42], ['omurga2', 1.3, .2]] as const).forEach(([ad, k, w]) => koy(ad, g(e * k, w).multiply(H.q[ad])));
    koy('boyun', carp(eks(Y, s.bakis * .4), eks(X, e * .75 + s.bas * .3)).multiply(H.q.boyun)); koy('bas', carp(eks(Y, s.bakis), eks(X, s.bas)).multiply(H.q.bas));
    YAN.forEach((y, i) => {
      // bacak
      koy('uyluk_' + i, H.q['uyluk_' + i]); const t = s.taban[i], qa = carp(eks(Y, t.acik * y), eks(X, t.egim)), dizY = V(y * (.1 + t.acik * .6), t.diz ?? .25, 1);
      const bilek = uc0[i].clone().applyQuaternion(qa).negate().add(t.p), kal = P['uyluk_' + i], B = bacak[i], sv = i ? 0 : s.savur?.w || 0;
      // havada dolanan sağ bacak: bilek ve dizin geçeceği yerler verilir, ayak baldırın devamı gibi durur
      if (sv) { bilek.lerp(s.savur!.bilek, sv); dizY.normalize().lerp(s.savur!.diz.clone().sub(kal.clone().add(bilek).multiplyScalar(.5)).normalize(), sv); }
      const diz = ik(kal, bilek, B.l1, B.l2, dizY);
      let n = diz.clone().sub(kal).cross(bilek.clone().sub(diz)).normalize(); koy('uyluk_' + i, taban(diz.clone().sub(kal), n).multiply(B.qa)); koy('baldir_' + i, taban(bilek.clone().sub(diz), n).multiply(B.qb)); qa.multiply(H.q['ayak_' + i]); if (sv) qa.slerp(taban(bilek.clone().sub(diz), n).multiply(B.qb).multiply(ters(H.q['baldir_' + i])).multiply(eks(X, .3)).multiply(H.q['ayak_' + i]), sv); koy('ayak_' + i, qa); yerel('uc_' + i, new T.Quaternion);
      // kol: omuz biraz öne ve aşağı
      koy('kopru_' + i, carp(eks(Y, -y * .16), eks(X, e * 1.2)).multiply(H.q['kopru_' + i])); koy('ustkol_' + i, H.q['ustkol_' + i]);
      const [w, d, a] = s.el[i], om = P['ustkol_' + i], C = kol[i], dir = ik(om, w, C.l1, C.l2, V(y * .45, -.7, -.6)); n = dir.clone().sub(om).cross(w.clone().sub(dir)).normalize();
      koy('ustkol_' + i, taban(dir.clone().sub(om), n).multiply(C.qa)); const qo = taban(w.clone().sub(dir), n).multiply(C.qb), qe = taban(d, a).multiply(el0[i]);
      // bileğin burulmasının yarısını önkol üstlenir
      const eksen = w.clone().sub(dir).normalize(), f = qe.clone().multiply(ters(carp(qo, don0['el_' + i]))); if (f.w < 0) f.set(-f.x, -f.y, -f.z, -f.w); const b = 2 * Math.atan2(f.x * eksen.x + f.y * eksen.y + f.z * eksen.z, f.w);
      koy('onkol_' + i, eks(eksen, b * .5).multiply(qo)); koy('el_' + i, qe); 
      for (let p = 0; p < 5; p++) for (let k = 0; k < 3; k++) yerel(`p${p}${k}_${i}`, s.parmak ? eks(BZ, s.parmak[i][p][k]) : PARMAK[p][k]);
    });
  }
  /** surus() ile kurulan duruşta dudakların arası ve yüzün baktığı yön */
  const AGIZ = V(0, .035, .1); const agiz = () => { const q = Q.bas.clone().multiply(ters(H.q.bas)); return { p: AGIZ.clone().applyQuaternion(q).add(P.bas), d: V(0, -.1, 1).normalize().applyQuaternion(q) }; };
  return { kok, kafa, gomlek, ayrinti, hareket, surus, karistir, agiz, K, P };
}
export type Insan = ReturnType<typeof insanKur>;
// gidonu kavrayan parmakların bükülmesi (kemiğin kendi ekseninde)
const BZ = V(0, 0, 1), PARMAK = [[.1, .25, .35], [.75, .95, .6], [.85, 1, .65], [.9, 1.05, .65], [.95, 1.05, .65]].map(l => l.map(a => eks(BZ, a)));

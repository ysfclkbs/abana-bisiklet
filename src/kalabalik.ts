// Sokaktaki yayalar: yedi kişi, tek doku. İskelet hareketi 32 karelik bir dokudan okunup gölgelendiricide uygulanır; her kişi türü tek çizimdir.
// Modeller araclar/blender/yaya.py ile üretilir (kaynak: Microsoft Rocketbox, MIT; public/lisans/rocketbox-LICENSE.txt).
import * as T from 'three';
import { glb } from './yukle';
const KARE = 32, KEMIK = 22, KISI = 7, OTURAN = 10;
/** Dokudaki sürücü ve ön yolcu satırlarının başı: kişi türü eklenir (0–4). Sürücünün karesi direksiyon açısıdır (araclar/blender/trafik_surucu.py) */
export const SURUCU = KISI, YOLCU = KISI + 5;
let G: Record<string, T.BufferGeometry> = {}, doku: T.Texture, kem: T.DataTexture, tur: Float32Array, soz: Promise<void> | null = null;
export const kalabalikYukle = () => soz ||= Promise.all([glb('yaya'), fetch('model/yaya.bin').then(r => { if (!r.ok) throw Error('yaya.bin ' + r.status); return r.arrayBuffer(); }), fetch('model/surucu.bin').then(r => { if (!r.ok) throw Error('surucu.bin ' + r.status); return r.arrayBuffer(); })]).then(([g, b, o]) => {
  g.scene.traverse(o => { if (o instanceof T.Mesh) { const q = o.geometry; q.setAttribute('aG', q.attributes.color); q.deleteAttribute('color'); if (!q.attributes._kemik) throw Error('yaya kemik verisi yok'); G[o.name] = q; doku = (o.material as T.MeshStandardMaterial).map!; } });
  const n = KISI * KARE * KEMIK * 12; tur = new Float32Array(b.slice(n * 2)); const V = new Uint16Array(n + OTURAN * KARE * KEMIK * 12); V.set(new Uint16Array(b, 0, n)); V.set(new Uint16Array(o), n); kem = new T.DataTexture(V, KEMIK * 3, (KISI + OTURAN) * KARE, T.RGBAFormat, T.HalfFloatType); kem.needsUpdate = true;
});
/** no türündeki kişinin bir yürüyüş turunda (iki adım) aldığı yol, m */
export const yayaTuru = (no: number) => tur[no];
const BAS = `attribute vec3 _kemik; attribute vec2 iKare; uniform highp sampler2D uKem; mat4 KM;
vec4 kemS(int b, float k) { float f = floor(k), a = k - f; int y0 = int(iKare.x) * ${KARE} + int(mod(f, ${KARE}.)), y1 = int(iKare.x) * ${KARE} + int(mod(f + 1., ${KARE}.)); return mix(texelFetch(uKem, ivec2(b, y0), 0), texelFetch(uKem, ivec2(b, y1), 0), a); }
mat4 kemik(float b) { int i = int(b + .5) * 3; vec4 x = kemS(i, iKare.y), y = kemS(i + 1, iKare.y), z = kemS(i + 2, iKare.y); return transpose(mat4(x, y, z, vec4(0., 0., 0., 1.))); }
`;
const iskelet = (s: T.WebGLProgramParametersWithUniforms) => { s.uniforms.uKem = { value: kem }; s.vertexShader = BAS + s.vertexShader.replace('void main() {', 'void main() {\n KM = kemik(_kemik.x) * _kemik.z; if (_kemik.z < .995) KM += kemik(_kemik.y) * (1. - _kemik.z);').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = normalize(mat3(KM) * objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed = (KM * vec4(position, 1.)).xyz;'); };

export interface YayaKare { no: number; x: number; y: number; z: number; h: number; boy: number; faz: number; /** arabada oturan: yeri, dokudaki satırı ve karesi */ M?: T.Matrix4; satir?: number; kare?: number; }
/** tip: kişi türü; ust/alt: giysi rengi, null ise dokudaki renk */
export interface YayaKimlik { tip: number; ust: T.Color | null; alt: T.Color | null; }
export class Kalabalik {
  private l: { m: T.InstancedMesh; k: T.InstancedBufferAttribute; u: T.InstancedBufferAttribute; a: T.InstancedBufferAttribute; n: number }[] = []; private M = new T.Matrix4(); private Y = new T.Vector3(0, 1, 0); private q = new T.Quaternion(); private p = new T.Vector3(); private s = new T.Vector3();
  constructor(grp: T.Object3D, readonly kim: YayaKimlik[], oturan = false) {
    doku.anisotropy = 8; const mat = new T.MeshStandardMaterial({ map: doku, roughness: .82, alphaTest: .38, side: T.DoubleSide }), golge = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
    mat.onBeforeCompile = s => { iskelet(s); s.vertexShader = 'attribute vec4 aG, iUst, iAlt; varying vec4 vB; varying float vO;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vB = aG.g > .5 ? iAlt : iUst; vB.a *= aG.r; vO = aG.b;'); s.fragmentShader = 'varying vec4 vB; varying float vO;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n { float L = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722)) / max(.02, pow(vO, 2.2)); diffuseColor.rgb = mix(diffuseColor.rgb, vB.rgb * clamp(.25 + .75 * L, .1, 1.7), vB.a); }'); }; mat.customProgramCacheKey = () => 'yaya';
    golge.onBeforeCompile = iskelet; golge.customProgramCacheKey = () => 'yayaG';
    for (let t = 0; t < KISI; t++) for (const e of ['', '_u']) { const n = Math.max(1, kim.filter(k => k.tip === t).length), g = G[`yaya${t}${e}`].clone(), y = (s: number) => { const a = new T.InstancedBufferAttribute(new Float32Array(n * s), s); a.setUsage(T.DynamicDrawUsage); return a; }, k = y(2), u = y(4), a = y(4); g.setAttribute('iKare', k); g.setAttribute('iUst', u); g.setAttribute('iAlt', a); const m = new T.InstancedMesh(g, mat, n); m.customDepthMaterial = golge; m.castShadow = !oturan; m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.userData.dizi = 1; grp.add(m); this.l.push({ m, k, u, a, n: 0 }); }
  }
  /** faz: yürüyüş turu sayısı. Duruş yalnızca verilen değerlere bağlıdır. */
  ciz(yayalar: YayaKare[], px: number, pz: number, R: number) {
    for (const q of this.l) q.n = 0;
    for (const y of yayalar) { const k = this.kim[y.no], q = this.l[k.tip * 2 + (Math.hypot(y.x - px, y.z - pz) < R ? 0 : 1)], i = q.n++; if (y.M) { q.m.setMatrixAt(i, y.M); q.k.setXY(i, y.satir! + k.tip, y.kare!); } else { this.M.compose(this.p.set(y.x, y.y, y.z), this.q.setFromAxisAngle(this.Y, y.h), this.s.setScalar(y.boy)); q.m.setMatrixAt(i, this.M); q.k.setXY(i, k.tip, (y.faz - Math.floor(y.faz)) * KARE); } const u = k.ust, a = k.alt; q.u.setXYZW(i, u?.r ?? 0, u?.g ?? 0, u?.b ?? 0, u ? .9 : 0); q.a.setXYZW(i, a?.r ?? 0, a?.g ?? 0, a?.b ?? 0, a ? .9 : 0); }
    for (const q of this.l) { q.m.count = q.n; q.m.visible = q.n > 0; if (q.n) { q.m.instanceMatrix.needsUpdate = q.k.needsUpdate = q.u.needsUpdate = q.a.needsUpdate = true; } }
  }
}

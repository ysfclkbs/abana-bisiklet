// Bina cepheleri: duvar yüzeyi (sıva, ahşap, taş) ile araclar/blender/ev.py'nin ürettiği pencere, kapı, vitrin ve balkon parçaları.
// Kameraya yakın gözlerde duvar gerçekten delinir ve parça oraya konur; uzakta aynı parçanın atlastaki görüntüsü çizilir.
import * as T from 'three';
import { glb } from './yukle';
import { Geo } from './geo';
import { gorus } from './gorus';
import { GECE } from './gece';
// Sıra ev.py'dekiyle aynıdır (atlas gözü = tür-1). 0: boş
export const TIP = { bos: 0, pvc2: 1, pvc3: 2, banyo: 3, ahsap: 4, balkon: 5, eski: 6, eskimavi: 7, resmi: 8, demirli: 9, kapi: 10, giris: 11, vitrin: 12, dukkankapi: 13, kepenk: 14, kemer: 15 } as const;
// türün gözde kapladığı en az genişlik (m)
export const EN = [0, 1.62, 2.12, .9, 1.5, 2.2, 2.2, 2.2, 2.5, 1.55, 1.7, 2.6, 0, 0, 0, 1.6];
export const KATMAN = { siva: 0, eskisiva: 1, ahsap: 2, boyali: 3, tas: 4 } as const;
/** Gözün penceresi gece yanıyor mu; gölgelendiricideki `yanik` ile aynı hesap */
export const yanik = (tohum: number, goz: number, tip: number) => { const k = (tohum * 13 + goz * 37) % 100; return tip >= 12 && tip <= 14 ? k < 80 ? 4 : 0 : k < 36 ? 1 + k % 3 : 0; };
const YANIK = `vec3 yanikRenk(float k){ return k<.5?vec3(0.):k<1.5?vec3(1.,.52,.20):k<2.5?vec3(1.,.66,.33):k<3.5?vec3(.80,.80,.72):vec3(1.,.80,.56)*.8; }\n`;
const ADIM = 8; // yakındaki parçalar kamera bu kadar metre gidince yeniden seçilir
/** Yakındaki parça: ad (türlerde 't1'...), yer, yön, ölçek, perde (0-3), renk */
export interface Parca { ad: string; x: number; y: number; z: number; r: number; sx: number; sy: number; sz: number; p: number; c?: number[]; /** gece ışığı: 0 yanmıyor, 1–3 ev, 4 dükkân */ isik?: number; }

/** Duvar örgüsü: uv = gözün kendi metresi, cep = göz genişliği, 4 gözün türü (16'lık basamaklar), perde tohumu, duvar dokusu; esx = yatay gerilme */
export class CepheGeo extends Geo { cep: number[] = []; build() { const g = super.build(); g.setAttribute('cep', new T.Float32BufferAttribute(this.cep, 4).setUsage(T.StaticDrawUsage)); g.deleteAttribute('uv'); const n = this.p.length / 3, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = this.u[i * 2]; a[i * 3 + 1] = this.u[i * 2 + 1]; a[i * 3 + 2] = this.esx[i]; } g.setAttribute('goz', new T.BufferAttribute(a, 3)); return g; } esx: number[] = []; }
/** Yaklaşınca yerini ayrıntılı parçaya bırakan sade biçimler; mer = parçanın yatay yeri */
export class SadeGeo extends Geo { mer: number[] = []; mx = 0; mz = 0; v(...a: [any, any, any, any, any, any, any, any, any?, any?, any?]) { this.mer.push(this.mx, this.mz); return super.v(...a); } build() { const g = super.build(); g.setAttribute('mer', new T.Float32BufferAttribute(this.mer, 2)); return g; } }

const U = { uYer: { value: new T.Vector2(1e9, 1e9) }, uYak: { value: 0 }, uDelik: { value: Array.from({ length: 16 }, () => new T.Vector4()) }, tRenk: { value: null as any }, tNr: { value: null as any }, tDuvar: { value: null as any }, tDuvarN: { value: null as any } };
const VS = 'attribute vec4 cep; attribute vec3 goz; varying vec4 vCep; varying vec3 vGoz; varying vec3 vYer; varying vec3 vDis;\n', VS1 = '\nvCep=cep; vGoz=goz; vYer=position; vDis=normal;';
const FS = `varying vec4 vCep; varying vec3 vGoz; varying vec3 vYer; varying vec3 vDis; uniform vec2 uYer; uniform float uYak; uniform vec4 uDelik[16];
int gTip; float gLx; float gI; vec2 gT;
void gozBul(){ gT=normalize(vec2(vDis.z,-vDis.x)); gI=clamp(floor(vGoz.x/vCep.x),0.,3.); gLx=vGoz.x-(gI+.5)*vCep.x; float k=gI<.5?1.:gI<1.5?16.:gI<2.5?256.:4096.; gTip=int(mod(floor(floor(vCep.y+.5)/k),16.)+.5);
 if(gTip>0){ vec2 m=vYer.xz-gT*gLx*vGoz.z; vec4 d=uDelik[gTip]; if(distance(m,uYer)<uYak&&gLx>d.x&&gLx<d.y&&vGoz.y>d.z&&vGoz.y<d.w) discard; } }
`;
const FS2 = YANIK + `float yanik(){ float k=mod(floor(vCep.z+.5)*13.+gI*37.,100.); return gTip>=12&&gTip<=14?(k<79.5?4.:0.):(k<35.5?1.+mod(k,3.):0.); }
uniform sampler2D tRenk; uniform sampler2D tNr; uniform sampler2DArray tDuvar; uniform sampler2DArray tDuvarN; vec3 gN; float gPuruz; float gCam;
vec3 cephe(vec3 boya){ float kat=floor(vCep.w+.5); float ol=kat<1.5?.42:kat<2.5?.5:kat<3.5?.5:.45; vec2 q=vec2(vGoz.x*vGoz.z+vCep.z*.37,vYer.y)*ol; vec3 r=boya*texture(tDuvar,vec3(q,kat)).rgb; vec3 n=texture(tDuvarN,vec3(q,kat)).rgb; gPuruz=n.b; gN=vec3(n.xy*2.-1.,0.); gCam=0.;
 if(kat<1.5){ float b=texture(tDuvar,vec3(q*.11+.3,1.)).g; r*=mix(1.,b*1.05,.35); gN.xy*=.7; }
 vec2 dx=dFdx(vec2(vGoz.x,vGoz.y))/24., dy=dFdy(vec2(vGoz.x,vGoz.y))/24.; float bu=max(length(dx),length(dy))*2048.; float ks=min(1.,14./max(bu,1e-4)); dx*=ks; dy*=ks;
 if(gTip>0&&abs(gLx)<1.49&&vGoz.y>-.09&&vGoz.y<2.89){ float v=mod(gI*5.+floor(vCep.z+.5),4.); float g=float((gTip-1)*4)+floor(v+.5); vec2 a=(vec2(mod(g,8.),floor(g/8.))+vec2(gLx/3.+.5,(vGoz.y+.1)/3.))/8.; vec4 c=textureGrad(tRenk,a,dx,dy); vec3 p=textureGrad(tNr,a,dx,dy).rgb; float m=clamp(p.b*2.,0.,1.); gCam=clamp(p.b*2.-1.,0.,1.); r=mix(r,c.rgb,m); gN=mix(gN,vec3(p.xy*2.-1.,0.),m); gPuruz=mix(mix(gPuruz,.6,m),.08,gCam); }
 return r; }
`;
const bagla = (s: any) => { for (const k in U) s.uniforms[k] = (U as any)[k]; };
export function cepheMat() {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 }); m.onBeforeCompile = s => {
    bagla(s); s.vertexShader = VS + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>' + VS1);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FS + FS2).replace('#include <map_fragment>', 'gozBul();').replace('#include <color_fragment>', 'diffuseColor.rgb=cephe(vColor);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gPuruz;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gCam*.55;').replace('#include <emissivemap_fragment>', 'if(uGece>0.&&gTip>0) totalEmissiveRadiance+=uGece*gCam*.42*yanikRenk(yanik());')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(gT.x,0.,gT.y,0.)).xyz*gN.x+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*gN.y);');
  }; return m;
}
export function cepheDerin() { const m = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); m.onBeforeCompile = s => { bagla(s); s.vertexShader = VS + s.vertexShader.replace('#include <begin_vertex>', '#include <beginnormal_vertex>\n#include <begin_vertex>\nvCep=cep; vGoz=goz; vYer=position; vDis=objectNormal;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FS).replace('#include <map_fragment>', 'gozBul();'); }; return m; }
const sadeV = (s: any) => { bagla(s); s.vertexShader = 'attribute vec2 mer; uniform vec2 uYer; uniform float uYak;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nif(distance(mer,uYer)<uYak) transformed=vec3(mer.x,-900.,mer.y);'); };
export const sadeMat = () => { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 }); m.onBeforeCompile = sadeV; return m; };
export const sadeDerin = () => { const m = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); m.onBeforeCompile = sadeV; return m; };

const PARCA: Record<string, T.BufferGeometry> = {}, DELIK: { cam: number[][]; delik: number[]; perde: boolean }[] = [];
const resim = (y: string) => new T.TextureLoader().loadAsync('doku/' + y + '.webp');
/** Fotoğraf dokusu çifti: renk ve normal+pürüz */
export async function doku(ad: string, ani = 8) { const [a, b] = await Promise.all([resim(ad + '_renk'), resim(ad + '_nr')]); a.colorSpace = T.SRGBColorSpace; for (const t of [a, b]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = ani; } return { map: a, nr: b }; }
/** nr dokusunun B kanalını pürüz, R ve G'sini normal olarak kullanır */
export function dokuMat(d: { map: T.Texture; nr: T.Texture }, o: T.MeshStandardMaterialParameters = {}, nk = 1) { const m = new T.MeshStandardMaterial({ map: d.map, normalMap: d.nr, roughnessMap: d.nr, roughness: 1, normalScale: new T.Vector2(nk, nk), ...o }); nrYama(m); return m; }
export function nrYama(m: T.MeshStandardMaterial) { const e = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { e.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*texture2D(roughnessMap,vRoughnessMapUv).b;').replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace(/texture2D\( normalMap, vNormalMapUv \)\.xyz \* 2\.0 - 1\.0;/g, 'vec3(texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0, 0.0); mapN.z = sqrt(max(.05, 1.0 - dot(mapN.xy, mapN.xy)));')); }; }
let hazir = false;
export async function cepheYukle() {
  if (hazir) return; const [g, c, n, dr, dn] = await Promise.all([glb('ev'), resim('cephe_renk'), resim('cephe_nr'), resim('duvar_renk'), resim('duvar_nr')]);
  for (const o of g.scene.children as T.Mesh[]) { const y = o.geometry; PARCA[o.name] = y; const t = /^t(\d+)_/.exec(o.name); if (t) { const i = +t[1], u = o.userData as any; PARCA['t' + i] = y; const cam = []; for (let k = 0; k < (u.cam?.length || 0); k += 4) cam.push(u.cam.slice(k, k + 4)); DELIK[i] = { delik: u.delik, cam, perde: !!u.perde }; U.uDelik.value[i].fromArray(u.delik); } }
  c.colorSpace = T.SRGBColorSpace; for (const t of [c, n]) { t.anisotropy = 4; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; } U.tRenk.value = c; U.tNr.value = n;
  const dizi = (t: T.Texture, srgb: boolean) => { const i = t.image as HTMLImageElement, w = i.width, k = i.height / w, cv = document.createElement('canvas'); cv.width = w; cv.height = i.height; const x = cv.getContext('2d', { willReadFrequently: true })!; x.drawImage(i, 0, 0); const p = new Uint32Array(x.getImageData(0, 0, w, i.height).data.buffer), q = new Uint32Array(p.length); for (let y = 0; y < i.height; y++) q.set(p.subarray(y * w, y * w + w), (i.height - 1 - y) * w); const d = new T.DataArrayTexture(new Uint8Array(q.buffer), w, w, k); if (srgb) d.colorSpace = T.SRGBColorSpace; d.wrapS = d.wrapT = T.RepeatWrapping; d.minFilter = T.LinearMipmapLinearFilter; d.magFilter = T.LinearFilter; d.generateMipmaps = true; d.anisotropy = 8; d.needsUpdate = true; t.dispose(); return d; };
  U.tDuvar.value = dizi(dr, true); U.tDuvarN.value = dizi(dn, false); hazir = true;
}

const GOLGELI = /^(bal_|klima|canak|baca|gunes|camasir)/, KOVA = 32;
/** Kameranın çevresindeki parçaları örneklenmiş örgülerle çizer. Seçim yalnızca kameranın yerine bağlıdır. */
export class YakinParca {
  grp = new T.Group(); uzaklik = 60; private mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62 }); private cift = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: T.DoubleSide }); private cam = new T.MeshStandardMaterial({ color: 0x9fb4bd, roughness: .04, metalness: 0, transparent: true, opacity: .3, depthWrite: false, envMapIntensity: 1.6 });
  private m: Record<string, T.InstancedMesh> = {};
  // camın örnek rengi: kırmızı 2'den büyükse o pencere gece yanar (2 + ışık türü)
  constructor() { this.cam.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + YANIK).replace('#include <color_fragment>', 'vec3 yn=vColor.r>1.5&&uGece>0.?yanikRenk(floor(vColor.r-1.5)):vec3(0.); if(yn.r>0.) diffuseColor.a=vColor.r>5.5?.34:.8; totalEmissiveRadiance+=yn*(vColor.r>5.5?.9:.42)*uGece;'); }; }
  private kova = new Map<string, Map<string, Parca[]>>(); private son = ''; private camG = new T.PlaneGeometry(1, 1);
  /** hücrenin parçalarını değiştirir; null: siler */
  koy(h: string, l: Parca[] | null) { for (const [k, e] of this.kova) { e.delete(h); if (!e.size) this.kova.delete(k); } for (const p of l || []) { const k = Math.floor(p.x / KOVA) + ',' + Math.floor(p.z / KOVA); let e = this.kova.get(k); if (!e) this.kova.set(k, e = new Map); let q = e.get(h); if (!q) e.set(h, q = []); q.push(p); } this.son = ''; }
  private orgu(ad: string, n: number) { let m = this.m[ad]; if (m && m.instanceMatrix.count >= n) return m; if (m) { this.grp.remove(m); m.dispose(); } const c = ad === 'cam'; m = this.m[ad] = new T.InstancedMesh(c ? this.camG : PARCA[ad], c ? this.cam : /^(t\d|perde|canak)/.test(ad) ? this.cift : this.mat, Math.ceil(n * 1.4) + 16); m.frustumCulled = false; m.receiveShadow = !c; m.castShadow = GOLGELI.test(ad); if (c) m.renderOrder = 3; m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.setColorAt(0, new T.Color(1, 1, 1)); this.grp.add(m); return m; }
  // görüş açısının dışında kalanlar çizilmez; gölge düşüren parçalar her yönde kalır
  private hep: Record<string, number[]> = {}; private sonYon = '';
  update(cx: number, cz: number) {
    const y = gorus.anahtar + ',' + Math.round(cx / 3) + ',' + Math.round(cz / 3); if (this.topla(cx, cz) || this.sonYon !== y) { this.sonYon = y; this.doldur(); }
  }
  private topla(cx: number, cz: number) {
    const ax = Math.round(cx / ADIM) * ADIM, az = Math.round(cz / ADIM) * ADIM, R = this.uzaklik, an = ax + ',' + az + ',' + R; if (an === this.son) return false; this.son = an; U.uYer.value.set(ax, az); U.uYak.value = R;
    const L: Record<string, number[]> = {}, ekle = (ad: string, x: number, y: number, z: number, r: number, sx: number, sy: number, sz: number, c?: number[]) => { (L[ad] ||= []).push(x, y, z, r, sx, sy, sz, c ? c[0] : 1, c ? c[1] : 1, c ? c[2] : 1); };
    for (let i = Math.floor((ax - R) / KOVA); i <= Math.floor((ax + R) / KOVA); i++) for (let j = Math.floor((az - R) / KOVA); j <= Math.floor((az + R) / KOVA); j++) { const e = this.kova.get(i + ',' + j); if (e) for (const l of e.values()) for (const p of l) {
      if (Math.hypot(p.x - ax, p.z - az) >= R) continue; ekle(p.ad, p.x, p.y, p.z, p.r, p.sx, p.sy, p.sz, p.c); if (p.ad[0] !== 't') continue; const yk = p.isik ? [p.isik + 2, 1, 1] : undefined, d = DELIK[+p.ad.slice(1)], s = Math.sin(p.r), k = Math.cos(p.r), yer = (ad: string, x0: number, x1: number, y0: number, y1: number, z: number, c?: number[]) => { const m = (x0 + x1) / 2 * p.sx; ekle(ad, p.x + k * m + s * z, p.y + y0 * p.sy, p.z - s * m + k * z, p.r, (x1 - x0) * p.sx, (y1 - y0) * p.sy, 1, c); };
      for (const [a, b, c, e2] of d.cam) yer('cam', a, b, c, e2, -.1, yk); if (d.perde && p.p) { const [a, b, c, e2] = d.delik, t = PERT[(Math.abs(Math.round(p.x * 7 + p.z * 3 + p.y * 5))) % PERT.length]; for (const [x0, x1] of p.ad === 't6' || p.ad === 't7' ? [[a, -.16], [.16, b]] : [[a, b]]) yer('perde' + p.p, x0, x1, c, e2, 0, t); }
    } }
    this.hep = L; return true;
  }
  private doldur() {
    const L = this.hep; for (const ad in this.m) if (!L[ad]) this.m[ad].count = 0;
    for (const ad in L) { const h = L[ad]; let l = h; if (!GOLGELI.test(ad)) { l = []; for (let i = 0; i < h.length; i += 10) if (gorus.gor(h[i], h[i + 2], 16)) for (let k = 0; k < 10; k++) l.push(h[i + k]); } const n = l.length / 10, m = this.orgu(ad, h.length / 10), a = m.instanceMatrix.array as Float32Array, c = m.instanceColor!.array as Float32Array; for (let i = 0; i < n; i++) { const q = i * 10, s = Math.sin(l[q + 3]), k = Math.cos(l[q + 3]), o = i * 16, sx = l[q + 4], sy = l[q + 5], sz = l[q + 6]; a[o] = k * sx; a[o + 1] = 0; a[o + 2] = -s * sx; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = s * sz; a[o + 9] = 0; a[o + 10] = k * sz; a[o + 11] = 0; a[o + 12] = l[q]; a[o + 13] = l[q + 1]; a[o + 14] = l[q + 2]; a[o + 15] = 1; c[i * 3] = l[q + 7]; c[i * 3 + 1] = l[q + 8]; c[i * 3 + 2] = l[q + 9]; } if (ad === 'cam') for (let i = 0; i < n; i++) a[i * 16 + 13] += l[i * 10 + 5] / 2; m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; }
  }
}
const PERT = [[1, 1, 1], [1, .96, .88], [.92, .95, 1], [1, .9, .82], [.86, .92, .86], [1, 1, .97], [.95, .85, .8]];

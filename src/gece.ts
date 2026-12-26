// Gece: sokak lambaları, dükkân ışıkları, farlar ve parıltılar. Three'nin kendi ışıkları kullanılmaz: her lamba bütün yüzeylerin maliyetini artırırdı.
// Durağan ışıklar oyuncunun çevresinde yürüyen küçük bir ışık haritasında toplanır (doku başına: ışığın geliş yönü × gücü, kaynağın yüksekliği); yüzey bunu tek okumada alır.
// Gündüz uGece 0'dır ve gölgelendirici bu kısma hiç girmez. main.ts'te malzeme üreten her dosyadan önce içe aktarılmalıdır.
import * as T from 'three';
const BOY = 256, ADIM = 1.25, YARI = BOY * ADIM / 2 /* haritanın yarı boyu, m */, KAYMA = 25, FAR = 4;
const veri = new Uint16Array(BOY * BOY * 4), harita = new T.DataTexture(veri, BOY, BOY, T.RGBAFormat, T.HalfFloatType); harita.magFilter = harita.minFilter = T.LinearFilter; harita.needsUpdate = true;
const dizi4 = () => Array.from({ length: FAR }, () => new T.Vector4());
export const GECE = { uGece: { value: 0 }, tLamba: { value: harita }, uLamba: { value: new T.Vector3(0, 0, 1 / (BOY * ADIM)) }, uFar: { value: dizi4() }, uFarY: { value: dizi4() } };
/** Dünya yerine ve yüzey normaline göre gece ışığı; köşe gölgelendiricisinde de çalışır */
export const GECE_GLSL = `
uniform float uGece; uniform sampler2D tLamba; uniform vec3 uLamba;
vec3 lambaIsik(vec3 w, vec3 n){ vec2 q=(w.xz-uLamba.xy)*uLamba.z; vec2 k2=min(q,1.-q); float k=min(k2.x,k2.y); if(k<=0.) return vec3(0.); vec4 t=texture2D(tLamba,q);
 return vec3(1.,.72,.42)*uGece*smoothstep(0.,.1,k)*(1.-smoothstep(t.w-.5,t.w+1.3,w.y))*(max(dot(n,t.xyz),0.)+.16*length(t.xyz)); }
`;
const FAR_GLSL = GECE_GLSL + `
uniform vec4 uFar[${FAR}]; uniform vec4 uFarY[${FAR}];
vec3 geceIsik(vec3 w, vec3 n){ vec3 E=lambaIsik(w,n);
 for(int i=0;i<${FAR};i++){ vec4 f=uFar[i]; if(f.w<=0.) break; vec3 d=w-f.xyz; float r=length(d); vec4 y=uFarY[i]; if(r>=y.w) continue; d/=max(r,.01); float s=smoothstep(.84,.985,dot(d,y.xyz)), u=1.-r/y.w; E+=vec3(1.,.9,.72)*(uGece*f.w*s*u*u*(max(dot(n,-d),0.)*.9+.1)); }
 return E; }
`;
const EK = `
#if defined( RE_IndirectDiffuse )
if(uGece>0.) reflectedLight.directDiffuse+=geceIsik(cameraPosition+(vec4(geometryPosition,0.)*viewMatrix).xyz,normalize((vec4(geometryNormal,0.)*viewMatrix).xyz))*BRDF_Lambert(material.diffuseColor);
#endif
`;
{
  const C = T.ShaderChunk as Record<string, string>; C.lights_pars_begin += FAR_GLSL; C.lights_fragment_end += EK;
  // ışık alan her malzeme ortak değerleri kendiliğinden alır; malzemenin kendi yaması ve program anahtarı olduğu gibi kalır
  type F = T.Material['onBeforeCompile']; const P = T.Material.prototype as any, ilk: F = P.onBeforeCompile, sar = (f: F): F => { const g: F & { asil?: F } = function (this: T.Material, s, r) { Object.assign(s.uniforms, GECE); f.call(this, s, r); }; g.toString = () => f.toString(); return g; }, bos = sar(ilk);
  Object.defineProperty(P, 'onBeforeCompile', { configurable: true, get() { return this.__obc || bos; }, set(f: F) { Object.defineProperty(this, '__obc', { value: sar(f), configurable: true, enumerable: false, writable: true }); } });
}

/** Durağan ışık: yer, aydınlatma gücü, erişim, parıltı boyu (0: yalnız aydınlatır) */
export interface Isik { x: number; y: number; z: number; g: number; R: number; p: number; /** zeminden yüksekliği */ b: number; }
/** Araç: h yönü, araba mı bisiklet mi, fren 0–1 */
export interface Farli { x: number; y: number; z: number; h: number; araba: boolean; fren: number; egim?: number; /** farının ve stopunun yeri; yoksa Toros'unki */ tur?: { far: number[]; stop: number[] }; }

export class Gece {
  /** yolu aydınlatan en çok far sayısı (kaliteye göre); parıltılar bundan etkilenmez */
  farSay = 4; grp = new T.Group(); private l: Isik[] = []; private hx = 1e9; private hz = 1e9; private F = new Float32Array(BOY * BOY * 4); private en = new Float32Array(BOY * BOY); private dur: T.Mesh | null = null; private har: T.Mesh; private a = new Float32Array(320 * 4); private c = new Float32Array(320 * 4); private y = new Float32Array(320 * 2);
  private mat: T.ShaderMaterial;
  constructor(scene: T.Scene, sis: { value: number }) {
    // parıltı: kameraya dönük kare; uzakta küçülüp kaybolmaz, yönlü olanlar (far, stop) arkadan görünmez
    this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uS: sis }, vertexShader: `attribute vec4 a,c;attribute vec2 y;uniform float uS;varying vec2 q;varying vec3 r;
      void main(){q=position.xy;vec3 d=cameraPosition-a.xyz;float u=length(d);d/=max(u,.01);float k=y.x==0.&&y.y==0.?1.:smoothstep(-.05,.7,dot(normalize(d.xz+1e-5),y));float b=max(a.w,u*.0045);r=c.rgb*k*exp(-u*u*uS*uS*.5)*mix(1.,.55,smoothstep(150.,1500.,u));vec4 v=viewMatrix*vec4(a.xyz+d*min(.35,u*.3),1.);v.xy+=position.xy*b*step(.004,k);gl_Position=projectionMatrix*v;}`,
      fragmentShader: `varying vec2 q;varying vec3 r;void main(){float d=dot(q,q);if(d>1.)discard;float s=1.-d;gl_FragColor=vec4(r*(exp(-d*26.)*1.1+exp(-d*5.)*.32*s),1.);}` });
    this.har = this.orgu(this.a, this.c, this.y, 0, true); this.grp.visible = false; scene.add(this.grp);
  }
  private orgu(a: Float32Array, c: Float32Array, y: Float32Array, n: number, d = false) { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, v, b] of [['a', a, 4], ['c', c, 4], ['y', y, 2]] as [string, Float32Array, number][]) { const t = new T.InstancedBufferAttribute(v, b); if (d) t.setUsage(T.DynamicDrawUsage); g.setAttribute(k, t); } g.instanceCount = n; const m = new T.Mesh(g, this.mat); m.frustumCulled = false; m.renderOrder = 8; this.grp.add(m); return m; }
  get acik() { return GECE.uGece.value > 0; }
  sec(v: boolean) { GECE.uGece.value = v ? 1 : 0; this.grp.visible = v; }
  /** durağan ışıkların listesi değişti */
  kur(l: Isik[]) { this.l = l; this.hx = 1e9; if (this.dur) { this.dur.removeFromParent(); this.dur.geometry.dispose(); } const p = l.filter(i => i.p), n = p.length, a = new Float32Array(n * 4), c = new Float32Array(n * 4); p.forEach((i, k) => { a.set([i.x, i.y, i.z, i.p], k * 4); c.set([1, .80, .52, 1], k * 4); }); this.dur = this.orgu(a, c, new Float32Array(n * 2), n); }
  /** ışık haritasını oyuncunun çevresine taşır */
  private tasi(x: number, z: number) {
    const cx = Math.round(x / KAYMA) * KAYMA, cz = Math.round(z / KAYMA) * KAYMA; if (cx === this.hx && cz === this.hz) return; this.hx = cx; this.hz = cz; const x0 = cx - YARI, z0 = cz - YARI, F = this.F, en = this.en, H = T.DataUtils.toHalfFloat; F.fill(0); en.fill(0); veri.fill(0);
    for (const s of this.l) {
      if (!s.g || Math.abs(s.x - cx) > YARI + s.R || Math.abs(s.z - cz) > YARI + s.R) continue; const i0 = Math.max(0, Math.ceil((s.x - s.R - x0) / ADIM - .5)), i1 = Math.min(BOY - 1, Math.floor((s.x + s.R - x0) / ADIM - .5)), j0 = Math.max(0, Math.ceil((s.z - s.R - z0) / ADIM - .5)), j1 = Math.min(BOY - 1, Math.floor((s.z + s.R - z0) / ADIM - .5)), h = s.g, R2 = s.R * s.R, B = s.b, b2 = B * B;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = s.x - x0 - (i + .5) * ADIM, dz = s.z - z0 - (j + .5) * ADIM, d2 = dx * dx + dz * dz; if (d2 >= R2) continue; const w = 1 - d2 / R2, E = h * b2 / (d2 + b2) * w * w, r = E / Math.sqrt(d2 + b2), k = j * BOY + i, q = k * 4; F[q] += dx * r; F[q + 1] += B * r; F[q + 2] += dz * r; if (E > en[k]) { en[k] = E; F[q + 3] = s.y; } }
    }
    // kaynağın yüksekliği sınırlarda sıfıra karışmasın diye ışıksız komşulara da taşınır
    for (let k = 0; k < en.length; k++) if (en[k]) for (const d of [-1, 1, -BOY, BOY]) { const m = k + d; if (m >= 0 && m < en.length && !en[m] && !F[m * 4 + 3]) F[m * 4 + 3] = F[k * 4 + 3]; }
    for (let q = 0; q < F.length; q++) if (F[q]) veri[q] = H(F[q]); harita.needsUpdate = true; GECE.uLamba.value.set(x0, z0, 1 / (BOY * ADIM));
  }
  /** far: uzaklığa göre sıralanıp en yakınları yolu aydınlatır, hepsinin parıltısı çizilir; ek: yanıp sönen ışıklar */
  ciz(x: number, z: number, far: Farli[], ek: { x: number; y: number; z: number; p: number; g: number }[]) {
    if (!this.acik) return; this.tasi(x, z); let n = 0; const A = this.a, C = this.c, Y = this.y, koy = (px: number, py: number, pz: number, p: number, r: number, g: number, b: number, yx = 0, yz = 0) => { if (n >= 320) return; A.set([px, py, pz, p], n * 4); C.set([r, g, b, 1], n * 4); Y[n * 2] = yx; Y[n * 2 + 1] = yz; n++; };
    const u = (f: Farli) => (f.x - x) ** 2 + (f.z - z) ** 2, l = far.filter(f => u(f) < 1e6).sort((a, b) => u(a) - u(b)), yak = l.slice(0, this.farSay);
    for (let i = 0; i < FAR; i++) { const f = yak[i], U = GECE.uFar.value[i], V = GECE.uFarY.value[i]; if (!f || u(f) > 6400) { U.w = 0; continue; } const s = Math.sin(f.h), k = Math.cos(f.h), o = f.araba ? 2.1 : .75, e = (f.egim || 0) - (f.araba ? .075 : .13), c = Math.cos(e); U.set(f.x + s * o, f.y + (f.araba ? .68 : .92), f.z + k * o, f.araba ? 9 : 5); V.set(s * c, Math.sin(e), k * c, f.araba ? 42 : 24); }
    for (const f of l) {
      const s = Math.sin(f.h), k = Math.cos(f.h);
      if (f.araba) { const [a, b, c] = f.tur?.far || [.6, .66, 2.16], [d, e, g] = f.tur?.stop || [.63, .74, -2.16]; for (const y of [-1, 1]) { koy(f.x + s * c + k * a * y, f.y + b, f.z + k * c - s * a * y, .55, 1, .93, .78, s, k); koy(f.x + s * g + k * d * y, f.y + e, f.z + k * g - s * d * y, .3 + f.fren * .22, .9 + f.fren * .1, .05, .03, -s, -k); } }
      else { koy(f.x + s * .62, f.y + .98, f.z + k * .62, .3, 1, .95, .85, s, k); koy(f.x - s * .72, f.y + .72, f.z - k * .72, .13, 1, .06, .04, -s, -k); }
    }
    for (const e of ek) if (e.g > .01) koy(e.x, e.y, e.z, e.p, e.g, e.g * .9, e.g * .7);
    const g = this.har.geometry as T.InstancedBufferGeometry; g.instanceCount = n; this.har.visible = n > 0; for (const k of ['a', 'c', 'y']) { const t = g.attributes[k] as T.BufferAttribute; t.clearUpdateRanges(); t.addUpdateRange(0, n * t.itemSize); t.needsUpdate = true; }
  }
}

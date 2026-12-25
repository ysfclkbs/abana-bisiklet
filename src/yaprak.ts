// Yaprak kümesi dokusu ve malzemesi (araclar/blender/agac.py). Ağaçlar ve çalı çitler ortak kullanır.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { doku } from './cephe';
/** Kümelerin dokudaki yeri: 4 satır tür, 2 sütun çeşit */
export const kumeUV = (tur: number, cesit: number): [number, number, number, number] => [cesit / 2 + .005, tur / 4 + .003, cesit / 2 + .495, tur / 4 + .247];
export let YAPRAK: T.DataTexture, KABUK: { map: T.Texture; nr: T.Texture }[] = []; const ORGU: Record<string, T.BufferGeometry> = {};
export const agacOrgu = (ad: string) => ORGU[ad];
let hazir: Promise<void> | null = null;
export const agacYukle = () => hazir ||= (async () => {
  const L = new T.ImageLoader(), [g, a, b, k0, k1] = await Promise.all([new GLTFLoader().loadAsync('model/agac.glb'), L.loadAsync('doku/yaprak_renk.jpg'), L.loadAsync('doku/yaprak_nr.jpg'), doku('kabuk', 4), doku('kabukcam', 4)]);
  for (const m of g.scene.children as T.Mesh[]) { const u = m.geometry.attributes.uv; if (u && m.name.startsWith('yaprak')) for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); ORGU[m.name] = m.geometry; } /* glTF'nin v ekseni terstir */ KABUK = [k0, k1];
  const w = a.width, h = a.height, al = (i: HTMLImageElement) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true })!; x.translate(0, h); x.scale(1, -1); x.drawImage(i, 0, 0); return x.getImageData(0, 0, w, h).data; };
  const R = al(a), N = al(b), D = new Uint8Array(w * h * 4); for (let i = 0; i < D.length; i += 4) { D[i] = R[i]; D[i + 1] = R[i + 1]; D[i + 2] = R[i + 2]; D[i + 3] = N[i + 2]; }
  // küçültülmüş katlarda kaplanan alan korunur: yoksa yapraklar uzaklaştıkça erir
  const ESIK = 102, say = (d: Uint8Array, k: number) => { let s = 0; for (let i = 3; i < d.length; i += 4) if (d[i] * k > ESIK) s++; return s / (d.length / 4); }, hedef = say(D, 1), mip = [{ data: D, width: w, height: h }]; let d = D, W = w, H = h;
  while (W > 1 || H > 1) { const u = Math.max(1, W >> 1), v = Math.max(1, H >> 1), q = new Uint8Array(u * v * 4), sx = W > 1 ? 1 : 0, sy = H > 1 ? 1 : 0; for (let y = 0; y < v; y++) for (let x = 0; x < u; x++) { const p = [(y * 2 * W + x * 2) * 4, (y * 2 * W + x * 2 + sx) * 4, ((y * 2 + sy) * W + x * 2) * 4, ((y * 2 + sy) * W + x * 2 + sx) * 4], o = (y * u + x) * 4; let t = 0; for (const e of p) t += d[e + 3] + 1; for (let c = 0; c < 3; c++) { let s = 0; for (const e of p) s += d[e + c] * (d[e + 3] + 1); q[o + c] = s / t; } q[o + 3] = (t - 4) / 4; }
    d = q; W = u; H = v; const m = new Uint8Array(q); if (W > 4) { let a = 1, b = 4; for (let i = 0; i < 8; i++) { const k = (a + b) / 2; say(q, k) < hedef ? a = k : b = k; } for (let i = 3; i < m.length; i += 4) m[i] = Math.min(255, m[i] * a); } mip.push({ data: m, width: W, height: H }); }
  YAPRAK = new T.DataTexture(D, w, h, T.RGBAFormat); YAPRAK.mipmaps = mip as any; YAPRAK.generateMipmaps = false; YAPRAK.colorSpace = T.SRGBColorSpace; YAPRAK.minFilter = T.LinearMipmapLinearFilter; YAPRAK.magFilter = T.LinearFilter; YAPRAK.anisotropy = 4; YAPRAK.needsUpdate = true;
})();
/** Yaprak malzemesi: taç normali korunur, güneş arkadayken yaprak ışığı geçirir. u verilirse rüzgârla sallanır */
export function yaprakMat(gun: { uSun: { value: T.Vector3 }; uDir: { value: T.Color } }, uT?: { value: number }) {
  const m = new T.MeshLambertMaterial({ map: YAPRAK, alphaTest: .4, side: T.DoubleSide, vertexColors: true, alphaToCoverage: true });
  m.onBeforeCompile = s => {
    s.uniforms.uSun = gun.uSun; s.uniforms.uDir = gun.uDir; if (uT) { s.uniforms.uT = uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wq=uT*1.7+instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;transformed.x+=sin(wq+position.y)*.018*position.y;transformed.z+=cos(wq*.8+position.x*2.)*.012*position.y;'); }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSun,uDir;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n{ vec3 sv=(viewMatrix*vec4(uSun,0.)).xyz; float a=vColor.r*vColor.r, ar=max(0.,-dot(normal,sv)), kr=pow(max(0.,dot(-normalize(vViewPosition),sv)),5.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.55)*uDir*a*(.05+.18*ar+.4*kr)*RECIPROCAL_PI*3.; }');
  }; m.customProgramCacheKey = () => 'yaprak' + !!uT; return m;
}

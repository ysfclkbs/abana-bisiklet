// Model dosyalarını okur (EXT_meshopt_compression ile küçültülmüş; bkz. araclar/sikistir.mjs)
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), KARE = Uint16Array.from({ length: 256 }, (_, i) => Math.round((i / 255) ** 2 * 65535));
export const glb = async (ad: string) => {
  const g = await L.loadAsync(`model/${ad}.glb`); if (!g.asset.extras?.renkKok) return g;
  // köşe rengi dosyada karekök olarak durur: koyu tonlar 8 bitte basamaklanmaz
  const S = new Set<T.BufferGeometry>; g.scene.traverse(o => { if (o instanceof T.Mesh) S.add(o.geometry); });
  for (const q of S) { const a = q.attributes.color as T.BufferAttribute; if (!a || !(a.array instanceof Uint8Array)) continue; const b = a.array, c = new Uint16Array(b.length); for (let i = 0; i < b.length; i += 4) { c[i] = KARE[b[i]]; c[i + 1] = KARE[b[i + 1]]; c[i + 2] = KARE[b[i + 2]]; c[i + 3] = b[i + 3] * 257; } q.setAttribute('color', new T.BufferAttribute(c, 4, true)); }
  return g;
};

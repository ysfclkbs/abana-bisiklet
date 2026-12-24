// Google bağlantıları. Hiçbir Google verisi indirilmez/saklanmaz; hepsi canlı ve isteğe bağlıdır.
//  - Street View bağlantısı (anahtarsız, resmî Maps URL'si)
//  - Street View penceresi (Maps Embed API, kullanıcının kendi anahtarı)
//  - Photorealistic 3D Tiles (Map Tiles API, kullanıcının kendi anahtarı)
import type { Dunya } from './tipler';
import * as T from 'three';
import { toLat, toLon, LAT0, LON0 } from './geo';
const deg = h => ((180 - h * 180 / Math.PI) % 360 + 360) % 360; // h: 0 = güney (+z)
export const heading = deg;
export const svUrl = (x, z, h) => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${toLat(z).toFixed(6)},${toLon(x).toFixed(6)}&heading=${deg(h).toFixed(0)}`;
export const svEmbed = (key, x, z, h) => `https://www.google.com/maps/embed/v1/streetview?key=${encodeURIComponent(key)}&location=${toLat(z).toFixed(6)},${toLon(x).toFixed(6)}&heading=${deg(h).toFixed(0)}&pitch=0&fov=85&language=tr`;

export class Google3D {
  tiles: any = null; ok = false; off = 0; next = 0; session = false; grp?: T.Group; ray: T.Raycaster; scene: T.Scene; cam: T.PerspectiveCamera; ren: T.WebGLRenderer; D: Dunya;
  constructor(scene, cam, ren, D) { Object.assign(this, { scene, cam, ren, D, off: 0 }); this.ray = new T.Raycaster(); this.next = 0; }
  async open(key, onerr) {
    const L = await import('./google-karo'); const t = this.tiles = new L.TilesRenderer(); this.session = false;
    t.registerPlugin(new L.GoogleCloudAuthPlugin({ apiToken: key, autoRefreshToken: true })); const dr = new L.DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/'); t.registerPlugin(new L.GLTFExtensionsPlugin({ dracoLoader: dr })); t.registerPlugin(new L.TilesFadePlugin());
    t.registerPlugin(new L.ReorientationPlugin({ lat: LAT0 * Math.PI / 180, lon: LON0 * Math.PI / 180, height: 0, recenter: true }));
    t.addEventListener('load-error', e => { if (!this.ok) onerr?.(e); }); t.addEventListener('load-model', () => { this.ok = true; }); t.errorTarget = 14; t.setCamera(this.cam); t.setResolutionFromRenderer(this.cam, this.ren);
    // eklenti +x = batı, +z = kuzey verir; oyunda +x = doğu, +z = güney
    this.grp = new T.Group(); this.grp.rotation.y = Math.PI; this.grp.add(t.group); this.scene.add(this.grp); this.off = 0;
  }
  close() { if (this.tiles) { this.scene.remove(this.grp); this.tiles.dispose(); this.tiles = null; this.ok = false; } }
  update(x, y, z, time) {
    const t = this.tiles; if (!t) return ''; this.cam.updateMatrixWorld(); t.setResolutionFromRenderer(this.cam, this.ren); t.update();
    if (this.ok && time > this.next) { this.next = time + .4; this.ray.set(new T.Vector3(x, 900, z), new T.Vector3(0, -1, 0)); this.ray.far = 2000; (this.ray as any).firstHitOnly = true; const h = this.ray.intersectObject(this.grp, true)[0]; if (h) { const d = y - .04 - h.point.y; this.off = Math.abs(d) > 4 ? this.off + d : this.off + d * .35; } }
    this.grp.position.y = this.off; const a = []; t.getAttributions(a); return a.filter(q => q.type === 'string').map(q => q.value).filter(Boolean).join('; ');
  }
}

// bak.mjs'nin kurduğu denetim sahnesi: aynı anda birkaç poz ve açı
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
export function kur(B: any, I: any) {
  const ren = new T.WebGLRenderer({ antialias: true }); ren.setSize(1700, 1000); ren.outputColorSpace = T.SRGBColorSpace; ren.toneMapping = T.ACESFilmicToneMapping; ren.shadowMap.enabled = true; document.body.append(ren.domElement); ren.setScissorTest(true);
  const sc = new T.Scene; sc.background = new T.Color('#a9bccb'); sc.environment = new T.PMREMGenerator(ren).fromScene(new RoomEnvironment, .04).texture; sc.environmentIntensity = .55;
  const g = new T.DirectionalLight('#fff3e0', 2.6); g.position.set(3, 5, 3); g.castShadow = true; g.shadow.mapSize.set(2048, 2048); Object.assign(g.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); g.shadow.normalBias = .01; sc.add(g);
  const y = new T.Mesh(new T.PlaneGeometry(30, 30), new T.MeshStandardMaterial({ color: '#8a8c8c', roughness: .95 })); y.rotation.x = -Math.PI / 2; y.receiveShadow = true; sc.add(y);
  const bis = B.buildBike(sc), ad = I.insanKur(); sc.add(ad.kok); const cam = new T.PerspectiveCamera(30, 1, .05, 60);
  const goz = (i: number, n: number, m: number, p: number[], h: number[], f = 30) => { const w = 1700 / n, y = 1000 / m; cam.fov = f; cam.aspect = w / y; cam.updateProjectionMatrix(); cam.position.fromArray(p); cam.lookAt(h[0], h[1], h[2]); ren.setViewport(i % n * w, 1000 - (Math.floor(i / n) + 1) * y, w, y); ren.setScissor(i % n * w, 1000 - (Math.floor(i / n) + 1) * y, w, y); ren.render(sc, cam); };
  return (tur: string) => {
    bis.root.visible = tur !== 'yuru'; ad.kok.visible = tur === 'yuru'; const poz = (a: number, d: number, dur = false) => { for (let i = 0; i < 8; i++) bis.pose(a, d, a * 2, 1, 1 + i * .1, dur); bis.lean.rotation.z = dur ? -.07 : 0; };
    if (tur === 'sur') { const Y = [0, .95, 0]; poz(0, 0); goz(0, 3, 2, [-4.6, 1.3, .1], Y); poz(1.57, 0); goz(1, 3, 2, [4.2, 1.6, 2.2], Y); poz(.8, .35); goz(2, 3, 2, [1.6, 1.7, 4.3], Y); poz(2.4, 0); goz(3, 3, 2, [-1.6, 1.9, -4.3], Y); poz(4, -.35); goz(4, 3, 2, [-3, 1.5, 3.4], Y); poz(0, .15, true); goz(5, 3, 2, [3, 1.4, 3.4], Y); }
    if (tur === 'yakin') { poz(.6, 0); goz(0, 3, 2, [.9, 1.75, 1.2], [.02, 1.6, .05], 24); goz(1, 3, 2, [.95, 1.45, .85], [.28, 1.11, .2], 18); goz(2, 3, 2, [.1, 1.3, .9], [.28, 1.11, .2], 18); goz(3, 3, 2, [0, 1.75, 1.6], [0, 1.68, .1], 14); goz(4, 3, 2, [-.9, 1.8, -.5], [0, 1.68, .1], 18); goz(5, 3, 2, [.5, 2.1, -1.3], [0, 1.5, .1], 24); }
    if (tur === 'yuru') { [[0, 0], [1.2, .1], [1.4, .35], [1.4, .6], [2.2, .1], [3.1, .1], [3.1, .4], [4.5, .75]].forEach(([v, f], i) => { ad.hareket(v, f, .5); goz(i, 4, 2, i % 2 ? [-3.4, 1.4, 2] : [2.6, 1.5, 3], [0, .95, 0], 32); }); }
    if (tur === 'in' || tur === 'in2') { bis.ayrinti(true); [.16, .24, .31, .38, .44, .5, .57, .65, .74, .84].forEach((u, i) => { bis.lean.rotation.z = -.07; bis.pose(.9, .1, 0, 0, 3, true, Math.min(u, 1)); if (u > 1) { const p = [.45, 0, -.15]; bis.pose(.9, .1, 0, 0, 3, true, -1); bis.yuru(p[0], p[1], p[2], 0, 0, 0, 3); } goz(i, 5, 2, tur === 'in' ? [3.4, 1.5, -2.6] : [-2.4, 1.5, -3.3], [0, .85, -.3], 27); }); }
  };
}

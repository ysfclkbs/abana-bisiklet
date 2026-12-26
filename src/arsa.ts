// Köşedeki üçgen beton arsa: camlı oltacı, sokak boyunca uzun kabin, çilingir kulübesi, yön levhaları ve arsaya bakan sağır duvar.
// Sahibinin fotoğraflarına göre; işletme ve kişi adı, telefon ve yol numarası yoktur. Modeller: araclar/blender/arsa.py. Yer, duvarın sol ucundan ölçülür: x sağa, z yola doğru.
import * as T from 'three';
import type { Dunya } from './tipler';
import type { Vitrin } from './ozel';
import { OZEL } from './tabela';
import { ikili } from './parca';
import { tezgah } from './carsi';
import { ustKur } from './cadde';
import { std, camM } from './kahve';
import { canvas, tex } from './tex';
import { at } from './esya';
import { rng } from './geo';
import { KOT } from './meydancik-yer';
import { type Alan, ARSA, BORD, YOLKOT, cepDuz, duvarAl, girisAlan } from './giris-yer';
type C = CanvasRenderingContext2D;

export function sagir(): Vitrin {
  const t = tezgah(); ikili(t.g, 'dk_sagir', 45, 0, 1, 5.4);
  return { ...t.bitir(), ust: ustKur(t.g, 'sagir', 2, [['', 5.4]]), kutular: [], x0: 0, x1: OZEL.sagir.boy, sag: null, derin: () => .06, yuk: YOLKOT, yaya: 0 };
}

const Y1 = '"Barlow Condensed","Arial Narrow",Arial', yaz = (c: C, s: string, x: number, y: number, boy: number, en: number, renk: string, hiza: CanvasTextAlign = 'center', kalin = 700) => { c.fillStyle = renk; c.textAlign = hiza; c.textBaseline = 'middle'; c.font = `${kalin} ${boy}px ${Y1}`; c.fillText(s, x, y, en); };
export const ok = (c: C, x: number, y: number, b: number, aci: number, renk = '#fff') => { c.save(); c.translate(x, y); c.rotate(aci); c.fillStyle = renk; c.beginPath(); for (const [a, e] of [[0, -.5], [.34, -.1], [.12, -.1], [.12, .5], [-.12, .5], [-.12, -.1], [-.34, -.1]]) c.lineTo(a * b, e * b); c.fill(); c.restore(); };
const YUZ: Record<string, [number, number, (c: C, w: number, h: number) => void]> = {
  olta: [640, 130, (c, w, h) => {
    c.fillStyle = '#f4f3ee'; c.fillRect(0, 0, w, h); yaz(c, 'OLTACI', w * .4, h * .38, 74, w * .5, '#1d4f9c'); yaz(c, 'BALIKÇILIK MALZ. · ARICILIK MALZ.', w * .42, h * .8, 32, w * .76, '#b3202c', 'center', 600);
    // olta atan adam ve balık
    c.strokeStyle = '#23272c'; c.fillStyle = '#23272c'; c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); c.arc(w * .85, h * .22, 9, 0, 7); c.fill(); c.beginPath(); c.moveTo(w * .85, h * .36); c.lineTo(w * .852, h * .62); c.lineTo(w * .835, h * .92); c.moveTo(w * .852, h * .62); c.lineTo(w * .872, h * .92); c.moveTo(w * .85, h * .42); c.lineTo(w * .885, h * .48); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(w * .875, h * .54); c.quadraticCurveTo(w * .92, h * .1, w * .975, h * .12); c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.moveTo(w * .975, h * .12); c.lineTo(w * .97, h * .7); c.stroke();
    c.fillStyle = '#3d86b8'; c.beginPath(); c.ellipse(w * .955, h * .78, 17, 8, .2, 0, 7); c.fill(); c.beginPath(); c.moveTo(w * .934, h * .74); c.lineTo(w * .915, h * .66); c.lineTo(w * .917, h * .84); c.fill();
  }],
  seyahat: [640, 220, (c, w, h) => { c.fillStyle = '#f6f6f3'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1f5fb0'; c.lineWidth = 15; c.beginPath(); c.arc(h * .5, h * .5, h * .31, .5, 5.9); c.stroke(); c.strokeStyle = '#d8432f'; c.lineWidth = 9; c.beginPath(); c.moveTo(h * .3, h * .56); c.quadraticCurveTo(h * .5, h * .3, h * .82, h * .46); c.stroke(); yaz(c, 'SEYAHAT', w * .63, h * .38, 112, w * .62, '#1f3f7d'); yaz(c, 'HER GÜN İSTANBUL', w * .63, h * .8, 48, w * .6, '#c4242c'); }],
  anahtar: [400, 44, (c, w, h) => { c.fillStyle = '#17181a'; c.fillRect(0, 0, w, h); yaz(c, 'TEKNİK BİLEME', w / 2, h * .56, 38, w * .9, '#f2f1ec'); }],
  cilingir: [300, 76, (c, w, h) => { c.fillStyle = '#1f7a43'; c.fillRect(0, 0, w, h); yaz(c, 'ÇİLİNGİR', w / 2, h * .55, 66, w * .9, '#fbf6d8'); }],
  yon: [580, 730, (c, w, h) => { c.fillStyle = '#1a55b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 9; c.strokeRect(12, 12, w - 24, h - 24); yaz(c, 'İnebolu', w * .36, h * .2, 92, w * .5, '#fff', 'center', 600); yaz(c, 'Bartın', w * .36, h * .33, 92, w * .5, '#fff', 'center', 600); yaz(c, 'Bozkurt', w * .07, h * .68, 92, w * .5, '#fff', 'left', 600); yaz(c, 'Kastamonu', w * .07, h * .81, 92, w * .58, '#fff', 'left', 600); c.fillStyle = '#fff'; c.fillRect(w * .82, h * .24, w * .05, h * .68); c.beginPath(); c.moveTo(w * .845, h * .12); c.lineTo(w * .92, h * .26); c.lineTo(w * .77, h * .26); c.fill(); c.fillRect(w * .7, h * .5, w * .13, h * .035); c.beginPath(); c.moveTo(w * .62, h * .517); c.lineTo(w * .71, h * .465); c.lineTo(w * .71, h * .57); c.fill(); }],
  tek: [300, 96, (c, w, h) => { c.fillStyle = '#1a55b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 4; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#fff'; c.beginPath(); for (const [x, y] of [[.05, .5], [.2, .16], [.2, .34], [.95, .34], [.95, .66], [.2, .66], [.2, .84]]) c.lineTo(w * x, h * y); c.fill(); yaz(c, 'TEK YÖN', w * .58, h * .52, 34, w * .6, '#1a55b8'); }],
  // ilçe girişindeki yön tabelası: kullanıcının isteğiyle yazılar aslındaki gibidir; armanın yerinde yalın bir çiçek vardır
  bel: [512, 1100, (c, w, h) => {
    c.fillStyle = '#f5f5f1'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f5fa8'; c.beginPath(); c.arc(w / 2, 92, 66, 0, 7); c.fill(); c.fillStyle = '#f5f5f1'; c.beginPath(); c.arc(w / 2, 92, 52, 0, 7); c.fill(); c.fillStyle = '#3f8a4a'; c.fillRect(w / 2 - 4, 92, 8, 38); c.fillStyle = '#c9303a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w / 2 + Math.cos(i * 1.047) * 13, 82 + Math.sin(i * 1.047) * 13, 10, 0, 7); c.fill(); } c.fillStyle = '#f0c53a'; c.beginPath(); c.arc(w / 2, 82, 7, 0, 7); c.fill();
    yaz(c, 'ABANA BELEDİYESİ', w / 2, 204, 62, w * .9, '#17407c');
    ['HASTANE', 'BAĞLIK MAHALLESİ', 'ÇAYIRCIK MAHALLESİ', 'KENT ORMANI', 'TOKİ KONUTLARI', 'ŞEHİR MERKEZİ', 'HACI VELİ MAHALLESİ', 'ABANA KÖYLERİ', 'ÇATALZEYTİN'].forEach((s, i) => {
      const y = 245 + i * 95, b = 78; c.fillStyle = '#8f9599'; c.fillRect(0, y - 1, w, 95); c.fillStyle = '#f7f7f4'; c.fillRect(0, y + 6, w, b); c.fillStyle = '#1a55b8'; c.fillRect(0, y + 6, 84, b); if (i < 5) { c.strokeStyle = '#fff'; c.lineWidth = 11; c.beginPath(); c.moveTo(28, y + 72); c.lineTo(28, y + 42); c.quadraticCurveTo(28, y + 30, 40, y + 30); c.lineTo(52, y + 30); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(74, y + 30); c.lineTo(50, y + 13); c.lineTo(50, y + 47); c.fill(); } else ok(c, 42, y + 45, 62, 0); yaz(c, s, 98, y + 47, 56, w - 112, '#17407c', 'left', 600);
    });
  }],
};
const M: Record<string, T.Material> = {}, mal = (ad: string) => M[ad] ||= std({ map: tex(canvas(YUZ[ad][0], YUZ[ad][1], c => YUZ[ad][2](c, YUZ[ad][0], YUZ[ad][1])), { rep: false }), roughness: .5 });

type Koy = (ad: string, m: T.Matrix4) => void; type Kati = (p: number[], top: number, kapali?: boolean) => void;
export function arsaKoy(grp: T.Group, D: Dunya, koy: Koy, kati: Kati) {
  const d = duvarAl(D, ARSA.bina, ARSA.i); if (!d) return; const ry = Math.atan2(d.n[0], d.n[1]), yer = (x: number, z: number): [number, number] => [d.e[0] - d.u[0] * x + d.n[0] * z, d.e[1] - d.u[1] * x + d.n[1] * z];
  /** Yapı, tabanının altındaki en yüksek zemine oturur; duvarları çarpar. x: sol kenarı, z: önü, en ve boy metre */
  const yapi = (ad: string, x: number, z: number, en: number, boy: number, h: number, yuz: [string, number, number, number, number, number][] = [], cam: number[][] = []) => {
    let y = -1e9; for (let a = 0; a <= 1; a += .25) for (let b = 0; b <= 1; b += .1) { const [p, q] = yer(x + en * a, z - boy * b); y = Math.max(y, D.G.at(p, q) + YOLKOT); } const [X, Z] = yer(x, z), m = at(X, y, Z, 0, ry); koy(ad, m); kati([yer(x, z), yer(x + en, z), yer(x + en, z - boy), yer(x, z - boy)].flat(), y + h);
    const ek = (g: T.BufferGeometry, mt: T.Material, r = 0) => { const q = new T.Mesh(g, mt); q.applyMatrix4(m); q.receiveShadow = true; q.renderOrder = r; grp.add(q); };
    for (const [k, x0, x1, y0, y1, z0] of yuz) ek(new T.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, z0), mal(k)); for (const [x0, x1, y0, y1, z0] of cam) ek(new T.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, z0), camM(), 3); return y;
  };
  yapi('dk_oltaci', .45, 9.2, 4.2, 5, 2.6, [['olta', .18, 3.32, 2.71, 3.3, -1.895]], [[.05, 4.15, .48, 2.13, -.025]]);
  yapi('dk_kabin', 7.95, 12.1, 2.7, 9.5, 2.8, [['seyahat', -.12, 2.92, 2.75, 3.75, .106]]);
  yapi('dk_cilingir', 2.1, 1.85, 2.4, 1.6, 2.4, [['anahtar', .1, 2.3, 2.03, 2.27, .034], ['cilingir', .17, 1.38, .51, .81, .024]]);
  const kare = (x: number, z: number, r: number) => [x - r, z - r, x + r, z - r, x + r, z + r, x - r, z + r];
  { const [x, z] = yer(7.45, 9.8); koy('dk_duba', at(x, D.G.at(x, z) + YOLKOT, z)); }
  { const [x, z] = yer(10.95, 13.4), y = D.G.at(x, z) + YOLKOT, m = at(x, y, z, 0, ry - .35), q = new T.Mesh(new T.PlaneGeometry(.98, .3).translate(0, 2.46, .052), mal('tek')); koy('dk_tekyon', m); q.applyMatrix4(m); grp.add(q); kati(kare(x, z, .05), 99); }
  // dükkân kaldırımının ucundaki büyük yön levhası ve cebin ağzındaki park yasağı
  const c = girisAlan(D).cep; if (!c) return; const dik = (s: number, oran: number) => { let i = c.l.findIndex(q => q.s >= s); if (i < 0) i = c.l.length - 1; const q = c.l[i], p = c.tum.ic[i], v = q.kal * oran; return { x: p[0] + c.n[0] * v, z: p[1] + c.n[1] * v, y: cepDuz(D, c, i, v) + BORD }; };
  { const p = dik(c.L + 4.6, .42), m = at(p.x, p.y, p.z, 0, Math.atan2(c.u[0] + c.n[0] * .45, c.u[1] + c.n[1] * .45)), q = new T.Mesh(new T.PlaneGeometry(2.88, 3.63).translate(0, 4.175, .032), mal('yon')); koy('dk_yonlevha', m); q.applyMatrix4(m); grp.add(q); kati(kare(p.x, p.z, .12), 99); }
  { const p = dik(c.oto[1] + 3.6, .93); koy('dk_parkyasak', at(p.x, p.y, p.z, 0, Math.atan2(c.u[0], c.u[1]))); kati(kare(p.x, p.z, .05), 99); }
}

/** İlçe girişi: köşedeki belediye yön tabelası, park yasağı, elektrik dolabı, caddeyi enine kesen mazgal ve duvarın arkasındaki ağaçlı, sarmaşıklı dik yamaç */
export function girisKoy(grp: T.Group, D: Dunya, a: Alan, koy: Koy, kati: Kati) {
  const n = a.ic.length, G = D.G, kare = (x: number, z: number, r: number) => [x - r, z - r, x + r, z - r, x + r, z + r, x - r, z + r], nok = (t: number, o: number) => { const i = Math.round(t * (n - 1)), [p, q] = [a.ic[i], a.dis[i]], x = p[0] + (q[0] - p[0]) * o, z = p[1] + (q[1] - p[1]) * o; return { x, z, y: G.at(x, z) + KOT }; };
  { const p = nok(.6, .6), m = at(p.x, p.y, p.z, 0, -Math.PI / 2 - .3), q = new T.Mesh(new T.PlaneGeometry(1.1, 2.36).translate(0, 1.62, .034), mal('bel')); koy('dk_beltabela', m); q.applyMatrix4(m); q.receiveShadow = true; grp.add(q); for (const e of [-.5, .5]) kati(kare(p.x + Math.sin(.3) * e, p.z + Math.cos(.3) * e, .05), 99); }
  { const p = nok(.74, .88); koy('dk_parkyasak', at(p.x, p.y, p.z, 0, -Math.PI / 2)); kati(kare(p.x, p.z, .05), 99); }
  { const p = nok(.86, .3); koy('dk_dolap', at(p.x, p.y, p.z, 0, -Math.PI / 2)); kati(kare(p.x, p.z, .3), p.y + 1.4); }
  // mazgal: caddeyi bordürden refüje kadar keser
  { const [X] = a.dis[n - 1], q = D.roadIdx.near(X, a.dis[n - 1][1], 12, r => r.r.w >= 7); if (q) { const L = Math.hypot(q.dx, q.dz) || 1, ux = q.dx / L, uz = q.dz / L, h = Math.atan2(-uz, ux), W = q.ref.r.w, N = Math.round(W - .3); for (let i = 0; i < N; i++) { const o = (i + .5) / N * (W - .3) - (W - .3) / 2, x = q.x - uz * o, z = q.z + ux * o; koy('dk_mazgal', at(x, D.surface(x, z) + .004, z, 0, h + Math.PI / 2, 0, [(W - .3) / N, 1, 1])); } } }
  const c = D.citler.find(c => c.key === 'n53'), r = rng(911), Y = new T.Vector3(0, 1, 0), N = new T.Vector3, Q = new T.Quaternion, R = new T.Quaternion; if (!c) return; const x0 = c.kp[0], z0 = c.kp[1];
  const bos = (x: number, z: number, pay: number) => { const q = D.roadIdx.near(x, z, 14, a => a.r.w > 2); return !D.bIdx.at(x, z) && (!q || q.d > q.ref.r.w / 2 + pay); };
  for (let k = 0; k < 210; k++) { const x = x0 - 2 + r() * 30, z = z0 + 2.5 + r() * 30, o = 1.1 + r() * 1.5, e = .8; if (!bos(x, z, 6)) continue; N.set(G.at(x - e, z) - G.at(x + e, z), 2 * e, G.at(x, z - e) - G.at(x, z + e)).normalize(); Q.setFromUnitVectors(Y, N).multiply(R.setFromAxisAngle(Y, r() * 6.28)); koy('dk_sarmasik', new T.Matrix4().compose(new T.Vector3(x, G.at(x, z) + .03, z), Q, new T.Vector3(o, o * (.5 + r() * .5), o))); }
  for (let k = 0; k < 22; k++) { const x = x0 + r() * 29, z = z0 + 5 + r() * 20; if (!bos(x, z, 5)) continue; koy('ciplak', at(x, G.at(x, z) - .15, z, 0, r() * 6.28, 0, 1.7 + r() * .9)); kati(kare(x, z, .25), 99); }
  for (const [dx, dz, b] of [[3, 7, 0], [5.5, 9.5, .3], [1.2, 13, -.5]]) { const x = x0 + dx, z = z0 + dz; if (bos(x, z, 4)) koy('dk_eskiduvar', at(x, G.at(x, z) - 1.05, z, 0, Math.atan2(G.at(x - 1, z) - G.at(x + 1, z), G.at(x, z - 1) - G.at(x, z + 1)) + b * .3, 0, [1.7, 1.15, 1.1])); }
}

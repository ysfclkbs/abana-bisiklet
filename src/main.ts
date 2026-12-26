import './stil.css';
import { GECE, Gece, type Farli } from './gece';
import * as T from 'three';
import { clamp, lerp, smooth } from './geo';
import { loadData, buildTerrain, buildRoads, yolYukle, buildSky, buildWater } from './dunya';
import { buildBuildings } from './binalar';
import { cepheYukle } from './cephe';
import { buildTrees, buildGrass } from './doga';
import { buildProps, at, merge, Cy } from './esya';
import { bisikletYukle, buildBike, Ride } from './bisiklet';
import { torosYukle } from './toros';
import { atildiBak, Yonetim } from './yonetim'; import { FotoGonder } from './foto';
import { Yaya } from './yaya';
import { alkisAni, JEST } from './insan';
import { gorus } from './gorus';
import { BINME, INME, YOLCU, aractaCiz, araDurus, gozYeri, kapiAcik, kapiYeri, sofor, type Arac } from './arac';
import { buildMeydan } from './meydan';
import { kalabalikYukle } from './kalabalik';
import { parcaYukle, parcaAyrinti } from './parca';
import { OTO } from './oto-tur';
import { cubukKur } from './cubuk';
import { buildMeydancik } from './meydancik';
import { kavsakla } from './kavsak';
import { buildCam, camYukle } from './cam';
import { buildApt, aptYukle } from './apt'; import { aptZemin } from './apt-yer';
import { buildBenzin } from './benzin';
import { Arayuz, drawMap } from './arayuz';
import { Ses, model as sesModeli, zemin as sesZemini } from './ses';
import { SegIndex } from './geo';
import type { TrafikSesi } from './ses-alan';
import { Google3D } from './google';
import { setAniso } from './tex';
import type { Engel } from './trafik';
import { Cozunurluk } from './cozunurluk';
import { OtoKalite, cihazTahmini, type Duzey } from './oto-kalite';
import { Duzenleyici } from './duzenleyici';
import { agacTest, taslak, yerel } from './duzen-veri';
import { buildCitler, citYukle } from './cit';
import { agacYukle } from './yaprak';
import { Cevrimici, adTemizle } from './cevrimici';
import { filmKur, SURE } from './film';
import { ATMA, CAKIS, elDizde, ocak, onu, oturaklar, oturCiz, OTURMA, Sigara, SON } from './oturma';
import type { Poz } from './film';
type N3 = [number, number, number];
declare global { interface Window { DURATION: number; renderAt: (t: number) => void; __oyun: any; __kam: any; } }
window.DURATION = SURE;
// telefonda düğmelere ve haritaya basılı tutunca tarayıcının menüsü (indir, paylaş) açılmasın; yazı kutusu, sohbet ve bağlantılarda kalır
addEventListener('contextmenu', e => { if (!(e.target as Element).closest?.('input,textarea,select,a[href],#sliste,.govde p')) e.preventDefault(); });
const $ = (i: string): any => document.getElementById(i), kal = (k: string, v?: any): any => { try { return v === undefined ? localStorage.getItem('abana.' + k) : v === null ? localStorage.removeItem('abana.' + k) : localStorage.setItem('abana.' + k, v); } catch { return null; } };
const nefes = () => new Promise(r => setTimeout(r, 0)), adim = async (p: number, m?: string) => { $('cubuk').firstChild.style.width = p + '%'; if (m) $('yukm').textContent = m; await nefes(); };

/* Duraklar: konumlar OSM'den gelir */
const DURAK = [
  ['Atatürk Heykeli', 'Meydanın çarşı tarafındaki gri mermer kaideli heykel.'], ['Hasan Doğan Parkı', 'Sütunlu kapısı ve havuzuyla ilçe meydanı.'], ['Sahil Yeni Cami', 'Sahile bir sokak mesafede.'], ['Abana Tarihi Hamamı', 'Çarşının üst yanındaki tarihi hamam.'],
  ['Abana Evi', 'Yamaçtaki ahşap konak.'], ['Harmason Köprüsü', 'Ezine Çayı üzerindeki ana geçiş.'], ['Harmason Camii', '1846 yapımı cami.'], ['Harmason Plajı', 'Çayın batısındaki uzun çakıl sahil.'],
  ['Abana Plajı', 'Dalgakıranların arasındaki ilçe plajı.'], ['Abana Limanı', 'Balıkçı tekneleri ve mendirek.'], ['Abana Kent Ormanı', 'Tepeden denize bakan orman.'], ['Hacıveli Plajı', 'Doğudaki sakin koy.'],
];
const SAAT: Record<string, { sun: N3; sc: N3; si: number; zen: N3; hor: N3; cld: N3; amb: number; fog: number; ex: number; cov: number; /** yerden yansıyan ışığın çarpanı */ zem?: number }> = {
  Sabah: { sun: [.86, .34, .30], sc: [1, .80, .58], si: 3.3, zen: [.16, .34, .62], hor: [.74, .76, .76], cld: [1.08, .98, .90], amb: .62, fog: .00023, ex: .80, cov: .50 },
  Öğle: { sun: [.42, .80, .46], sc: [1, .95, .86], si: 3.9, zen: [.10, .29, .66], hor: [.60, .75, .87], cld: [1.12, 1.12, 1.13], amb: .72, fog: .00016, ex: .74, cov: .52 },
  'Gün batımı': { sun: [-.90, .13, -.36], sc: [1, .50, .22], si: 3.6, zen: [.16, .23, .47], hor: [.98, .58, .36], cld: [1.2, .72, .52], amb: .60, fog: .00026, ex: 1.0, cov: .46 },
  Gece: { sun: [-.34, .56, -.66], sc: [.075, .115, .205], si: 2.9, zen: [.006, .011, .030], hor: [.026, .038, .070], cld: [.040, .050, .078], amb: 2.1, fog: .00020, ex: 1.12, cov: .56, zem: .05 },
};

async function kur() {
  // ad yükleme sürerken yazılabilir; Enter'a erken basılırsa oyun hazır olunca kendiliğinden başlar
  let erken = false; $('ad').value = kal('ad') || 'Bisikletli ' + (100 + Math.floor(Math.random() * 900)); $('ad').onkeydown = (e: KeyboardEvent) => { if (e.key !== 'Enter') return; if ($('hazir').hidden) { erken = true; $('ad').blur(); $('yukm').textContent = 'Hazır olunca başlayacak'; } else $('basla').click(); };
  let ren; try { ren = new T.WebGLRenderer({ canvas: $('sahne'), antialias: true, powerPreference: 'high-performance' }); } catch { $('yukm').textContent = 'Bu tarayıcıda WebGL açılamadı. Güncel bir Chrome, Edge veya Firefox dene; donanım hızlandırma da açık olmalı.'; return; }
  ren.outputColorSpace = T.SRGBColorSpace; ren.toneMapping = T.ACESFilmicToneMapping; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; setAniso(Math.min(8, ren.capabilities.getMaxAnisotropy()));
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(62, 1, .12, 16000), U = { uSun: { value: new T.Vector3(0, 1, 0) }, uZen: { value: new T.Color }, uHor: { value: new T.Color }, uSunC: { value: new T.Color }, uCld: { value: new T.Color }, uT: { value: 0 }, uCov: { value: .5 }, uGece: GECE.uGece };
  // ışık
  const hem = new T.HemisphereLight(0xffffff, 0x5a6042, 1), sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.bias = -.00012; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 40, far: 380 }); scene.add(hem, sun, sun.target); const sis = scene.fog = new T.FogExp2(0xffffff, .0002);
  const sky = buildSky(scene, U), pm = new T.PMREMGenerator(ren), es = new T.Scene(), ed = new T.Mesh(sky.geometry, sky.material); es.add(ed); let env = null, saat = 'Öğle'; const gece = new Gece(scene, { get value() { return sis.density; } }); let geceNo = -1;
  // kalite
  const KAL: Record<Duzey, { pr: number; sh: number; R: number; den: number; vis: number; ot: boolean; ev: number; ani: number; gt: T.ShadowMapType; ag: number; gy: number }> = { [-1]: { pr: .7, sh: 1024, R: 170, den: .35, vis: 1400, ot: false, ev: 20, ani: 1, gt: T.PCFShadowMap, ag: 0, gy: 34 }, 0: { pr: .8, sh: 1024, R: 260, den: .55, vis: 2200, ot: false, ev: 36, ani: 2, gt: T.PCFShadowMap, ag: 20, gy: 42 }, 1: { pr: 1, sh: 2048, R: 480, den: 1, vis: 4200, ot: true, ev: 58, ani: 4, gt: T.PCFShadowMap, ag: 26, gy: 52 }, 2: { pr: 1.75, sh: 4096, R: 900, den: 1, vis: 9000, ot: true, ev: 85, ani: 8, gt: T.PCFSoftShadowMap, ag: 34, gy: 70 } };
  const kart = (() => { const g = ren.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'), ad = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); return ((/\((Samsung Xclipse[^)]*)\)/.exec(ad) || /ANGLE \([^,]+, ([^,(]+(?:\(TM\)[^,(]*)?)/.exec(ad))?.[1] || ad).replace(/\s*(Direct3D|OpenGL).*/, '').trim(); })(); $('kart').textContent = 'Ekran kartı: ' + kart;
  // kayıtlı seçim yoksa otomatik; otomatikte en son oturan düzeyden başlar
  const tah = cihazTahmini(kart), sec = kal('kalite2'), otoK = kal('otoduzey2'); let oto = sec == null || sec === 'oto', q = (oto ? otoK == null ? tah.bas : Math.min(+otoK, tah.tavan) : +sec) as Duzey, otk = new OtoKalite(q, tah.tavan); const coz = new Cozunurluk;
  // gök, güneş, sis ve yansıma; ek: deniz, ağaç ve çimen kendi ışık değerlerini buradan alır (dünya kurulduktan sonra bağlanır)
  let isikEk: (s: typeof SAAT[string], sk: T.Color, fc: T.Color) => void = () => 0;
  function saatSec(n) {
    saat = n; const s = SAAT[n]; gece.sec(n === 'Gece'); U.uSun.value.set(...s.sun).normalize(); U.uZen.value.setRGB(...s.zen); U.uHor.value.setRGB(...s.hor); U.uSunC.value.setRGB(...s.sc); U.uCld.value.setRGB(...s.cld); U.uCov.value = s.cov; sun.color.setRGB(...s.sc); sun.intensity = s.si; const sk = new T.Color().setRGB(...s.zen).lerp(U.uHor.value, .78); hem.color.copy(sk); hem.groundColor.setRGB(.42, .40, .30).multiplyScalar(s.zem ?? 1); hem.intensity = s.amb * 1.5; ren.toneMappingExposure = s.ex;
    const fc = U.uHor.value.clone().multiplyScalar(.97); sis.color.copy(fc); sis.density = s.fog; isikEk(s, sk, fc);
    env?.dispose(); env = pm.fromScene(es, 0, 1, 20000); scene.environment = env.texture; scene.environmentIntensity = s.amb * .62; $('bsaat').textContent = n;
  }
  // gölge türü ve doku süzmesi gölgelendiricilerin içine yazılır: sonradan değişip hepsi yeniden derlenmesin diye baştan bilinir
  { const k = KAL[oto && !tah.guclu ? Math.min(q, 1) as Duzey : q]; ren.shadowMap.type = k.gt; setAniso(Math.min(k.ani, ren.capabilities.getMaxAnisotropy())); } saatSec('Öğle');
  // dosyaların hepsi baştan, aynı anda iner; aşağıdaki aşamalar yalnız kendi gereğini bekler
  const iner = <X>(p: Promise<X>) => { p.catch(() => 0); return p; }, I = { yol: iner(yolYukle()), bina: iner(Promise.all([cepheYukle(), parcaYukle('yapi')])), agac: iner(Promise.all([agacYukle(), citYukle(), parcaYukle('doga')])), esya: iner(Promise.all([torosYukle(), kalabalikYukle(), camYukle(), aptYukle(), parcaYukle('esya', 'tekne', 'meydan', 'guvercin', 'dukkan', 'cadde', 'merkez', 'sokak', 'dizi', 'karsisira', 'arkasira', 'camev', 'arsa', 'benzin', 'apt', 'giris', 'kavsak', 'sigara', 'oto_golf', 'oto_clio', 'oto_doblo', 'oto_minibus', 'oto_kamyonet', 'oto_ortak')])), bis: iner(bisikletYukle()), yazi: iner(Promise.race([Promise.all([document.fonts?.load?.('600 27px "Barlow Condensed"'), document.fonts?.load?.('700 27px "Barlow Condensed"')]).then(() => 0, () => 0), new Promise(r => setTimeout(r, 1200))])) };
  // kurulan parçanın gölgelendiricileri hemen derlenmeye başlar: sonraki aşama kurulurken ekran kartı sürücüsü arka planda çalışır
  const derle = (...o: T.Object3D[]) => { for (const a of o) ren.compile(a, cam, scene); };
  await adim(4, 'Sokaklar yükleniyor'); const D = await loadData(p => { $('cubuk').firstChild.style.width = 4 + p * 26 + '%'; }); aptZemin(D);
  await adim(34, 'Arazi kuruluyor'); const arazi = buildTerrain(scene, D), su = buildWater(scene, D, U); derle(arazi.grp, sky, su.sea, su.riv);
  await adim(48, 'Yollar döşeniyor'); await I.yol; const yollar = buildRoads(scene, D); derle(yollar.grp);
  await adim(60, 'Binalar örülüyor'); await I.bina; const bina = await buildBuildings(scene, D); cam.position.set(12, 5, 31); cam.updateMatrixWorld(); gorus.guncelle(cam); bina.yakin.uzaklik = KAL[q].ev; bina.yakin.update(12, 31); derle(bina.grp, bina.yakin.grp);
  await adim(72, 'Ağaçlar dikiliyor'); await I.agac; const agac = buildTrees(scene, D, ren, U), ot = buildGrass(scene, D, U); if (D.degisen) agac.maske(D.degisen.kutu, agacTest(D)); derle(agac.grp, ot.m);
  await adim(86, 'Sahil hazırlanıyor'); await Promise.all([I.esya, I.yazi]); const meydan = buildMeydan(scene, D, U), esya = buildProps(scene, D, U, bina), citler = buildCitler(scene, D, { uSun: U.uSun, uDir: agac.light.uDir }), meydancik = kavsakla(buildMeydancik(scene, D, U), D); buildCam(meydancik, D, { uSun: U.uSun, uDir: agac.light.uDir }, U.uT); buildApt(meydancik, D); buildBenzin(meydancik, D); derle(meydan, esya.grp, esya.toros.kok, citler.grp, meydancik.grp);
  await I.bis;
  const bis = buildBike(scene), sur = new Ride(D, agac), yaya = new Yaya(D, agac), torosA = esya.arac, garaj = esya.garaj; torosA.agac = agac;
  // arac: içinde ya da kapısında olunan araba; yoksa Toros. toros: onun çizimi
  let arac: Arac = torosA, toros = esya.toros;
  // oyuncunun hâli: bin: sürüyor, in: iniyor, yaya: yürüyor, yak: binmek için bisiklete gidiyor, cik: biniyor
  // Toros: tgit: kapısına yürüyor, tbin: biniyor, toros: arabayı sürüyor, tin: iniyor. ag: 0 kapının yanında … 1 koltukta
  // F: in / bin
  let hal: 'bin' | 'in' | 'yaya' | 'yak' | 'cik' | 'tgit' | 'tbin' | 'toros' | 'tin' | 'ogit' | 'otur' = 'bin', gec = 0, ag = 0, inecek = false, yakT = 0, koltuk = 0 /* Toros'taki yeri: 0 sürücü, 1–3 yolcu (bkz. arac.ts KAPI) */; const surucu = () => hal === 'toros' && !koltuk, yayan = () => hal === 'yaya' || hal === 'yak' || hal === 'tgit' || hal === 'ogit' || hal === 'otur', arabada = () => hal === 'tbin' || hal === 'toros' || hal === 'tin', kisiYer = () => hal === 'bin' ? sur : hal === 'toros' ? arac : yaya;
  // ogit: sandalyeye yürüyor, otur: sandalyede. ou: 0 önünde ayakta … 1 oturuyor; sg: sigaranın süresi (-1: yok), yan: yanma süresi; cayBek: yeniden çay söylemeye kalan süre
  let sira = 0, ou = 0, kalkiyor = false, sg = -1, yan = 0, atilacak = false, cayBek = 0; const sigara = new Sigara();
  const ses = new Ses(), goog = new Google3D(scene, cam, ren, D);
  ses.harita(D, SegIndex, ocak);
  const boyut = () => { const w = innerWidth, h = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, KAL[q].pr) * coz.pr); ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  // doku süzme ve gölge yumuşaklığı piksel başına pahalıdır: kaliteye göre seçilir
  function dokuKalite(ani: number, gt: T.ShadowMapType) {
    const en = Math.min(ani, ren.capabilities.getMaxAnisotropy()), M = new Set<any>, X = new Set<T.Texture>; setAniso(en); scene.traverse((o: any) => { if (o.material) for (const m of [o.material].flat()) M.add(m); });
    for (const m of M) for (const k in m) { const t = m[k]; if (t?.isTexture && !t.isRenderTargetTexture) X.add(t); } for (const t of X) { const a = t.userData.ani ??= t.anisotropy, y = Math.min(a, en); if (a > 1 && t.anisotropy !== y) { t.anisotropy = y; if (t.version) t.needsUpdate = true; } }
    if (ren.shadowMap.type !== gt) { ren.shadowMap.type = gt; for (const m of M) m.needsUpdate = true; }
  }
  /** canli: oyun sürerken otomatik geçiş. Doku ve gölge türü bütün gölgelendiricileri yeniden derletip oyunu saniyelerce dondurduğu için o an değişmez, sonraki açılışta uygulanır */
  function kaliteSec(n: Duzey, canli = false) { q = n; gece.farSay = [1, 2, 3, 4][n + 1]; if (!canli) { const k = KAL[oto && !tah.guclu ? Math.min(n, 1) as Duzey : n]; dokuKalite(k.ani, k.gt); } agac.ayrinti = KAL[n].ag; parcaAyrinti(n === 2 ? 1 : n === 1 ? .8 : n ? .45 : .6); agac.tazele(); coz.sifirla(); sun.shadow.mapSize.set(KAL[n].sh, KAL[n].sh); { const y = KAL[n].gy; Object.assign(sun.shadow.camera, { left: -y, right: y, top: y, bottom: -y }).updateProjectionMatrix(); } sun.shadow.map?.dispose(); sun.shadow.map = null; agac.density = KAL[n].den; ot.m.visible = KAL[n].ot && !goog.tiles; for (const b of $('kalite').children) b.classList.toggle('sec', b.dataset.q === (oto ? 'oto' : String(n))); boyut(); }
  function kaliteDugme(v: string) { oto = v === 'oto'; kal('kalite2', v); if (oto) { otk = new OtoKalite(tah.bas, tah.tavan); kaliteSec(otk.duzey); } else kaliteSec(+v as Duzey); }
  let boyBekle = false, donuyor = false; // boyut değişince tuval silinir: oyun dönerken yalnızca çizimden hemen önce değiştirilir, yoksa bir kare boyunca sayfanın mavi zemini görünür
  addEventListener('resize', () => { if (donuyor) boyBekle = true; else boyut(); });

  // duraklar
  const stops: any[] = []; for (const [n, a] of DURAK) { let p: { x: number; z: number } | undefined = D.pois.find(o => o.n === n); if (!p) { const r = D.roads.find(r => r.n === n); if (r) { const k = r.y ? r.y.map((v, i) => v == null ? -1 : i).filter(i => i >= 0) : [r.p.length >> 2], i = k[k.length >> 1]; p = { x: r.p[i * 2], z: r.p[i * 2 + 1] }; } } if (!p) continue; if (D.durakYer[n]) { stops.push({ n, a, x: D.durakYer[n][0], z: D.durakYer[n][1], w: 5 }); continue; } let w = null; for (const R of [30, 90, 250, 700]) if (w = D.roadIdx.near(p.x, p.z, R, r => r.r.w >= 2.2)) break; stops.push({ n, a, x: w ? w.x : p.x, z: w ? w.z : p.z, dx: w?.dx, dz: w?.dz, w: w?.ref.r.w || 5 }); }
  const once = new Set((kal('durak') || '').split('|')); stops.forEach(s => s.ok = once.has(s.n));
  const halkaM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uT: U.uT, uGece: GECE.uGece }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float uT,uGece;void main(){float a=(1.-uGece*.6)*pow(1.-u.y,2.)*(.55+.25*sin(uT*3.+u.y*9.));gl_FragColor=vec4(.95,.08,.10,a);\n#include <colorspace_fragment>\n}' }), halkaG = new T.CylinderGeometry(3, 3, 3.4, 40, 1, true).translate(0, 1.7, 0); stops.forEach(s => { const m = s.m = new T.Mesh(halkaG, halkaM); m.position.set(s.x, D.surface(s.x, s.z), s.z); m.renderOrder = 3; m.visible = !s.ok; scene.add(m); });
  const ui = new Arayuz(D, stops); const siradaki = () => { let b = null, bd = 1e12; for (const s of stops) if (!s.ok) { const o = kisiYer(), d = (s.x - o.x) ** 2 + (s.z - o.z) ** 2; if (d < bd) { bd = d; b = s; } } ui.hedef = b; ui.liste(); };

  const cev = new Cevrimici(scene, D, arac, garaj); ui.kisiler = () => cev.noktalar; ui.bisiklet = () => hal === 'bin' ? null : sur; ui.araba = () => torosA.var && !(arabada() && arac === torosA) ? torosA : null; const aracSec = (a: Arac) => { if (a === arac) return; arac = cev.arac = a; toros = a.toros; onceA = gorA = alA(); }, ADI = () => arac.no ? 'Araba' : 'Toros';

  /* girdi */
  const K: Record<string, number> = {}, KM: Record<string, string> = { KeyW: 'git', ArrowUp: 'git', KeyS: 'fren', ArrowDown: 'fren', KeyA: 'sol', ArrowLeft: 'sol', KeyD: 'sag', ArrowRight: 'sag', Space: 'el', ShiftLeft: 'hiz', ShiftRight: 'hiz' };
  let film = false, elle = false; // elle: denemelerde kareler dışarıdan yürütülür
  const duz = new Duzenleyici({ D, cam, cv: $('sahne'), scene, bina, yollar, esya, citler, arazi, su, meydan, meydancik, agac, sonra: () => { sur.near = null; }, bitti: git => { $('hud').hidden = false; if (surucu()) { if (git) arac.toRoad(git[0], git[1]); else if (arac.degiyor()) arac.toRoad(arac.x, arac.z); git = null; } else if (git || hal !== 'toros' && !yaya.uygun(yaya.x, yaya.z)) bindir(); for (const s of stops) { s.m.visible = !s.ok; s.m.position.y = D.surface(s.x, s.z); } ot.update(kisiYer().x, 0, kisiYer().z, true); ui.map = drawMap(D); if (git) sur.toRoad(git[0], git[1]); else if (sur.blocked(sur.x, sur.z)) sur.toRoad(sur.x, sur.z); else sur.place(sur.x, sur.z, sur.h); kamera(1, true); fareAyar(); } });
  const duzAc = () => { if (!yerel) return; if (acik()) kapat(); if (goog.tiles) { goog.close(); gorun(); } for (const k in K) K[k] = 0; $('hud').hidden = true; $('bildirim').classList.remove('ac'); for (const s of stops) s.m.visible = false; duz.ac(kisiYer().x, kisiYer().z, kisiYer().h); fareAyar(); };
  let oyun = false, km = 0, oy = 0, op = 0, ot0 = 9, mesaj = 0; const KAM = ['Arkadan', 'Yandan', 'Gözünden', 'Kuşbakışı'];
  const acik = () => !$('harita').hidden || !$('menu').hidden || !$('yonetim').hidden || !$('foto').hidden, kapat = () => { $('harita').hidden = $('menu').hidden = $('yonetim').hidden = $('foto').hidden = true; fareAyar(); }, haritaAc = () => { if (!$('harita').hidden) return kapat(); kapat(); $('harita').hidden = false; fareAyar(); ui.ac(kisiYer()); }, menuAc = () => { if (acik()) return kapat(); $('menu').hidden = false; fareAyar(); ui.liste(); };
  const kam = () => { km = (km + 1) % KAM.length; oy = op = 0; ui.toast(KAM[km], '', 900); }, sesD = () => { ses.set(!ses.on); $('bses').textContent = ses.on ? 'Ses açık' : 'Ses kapalı'; }, saatD = () => { const k = Object.keys(SAAT); saatSec(k[(k.indexOf(saat) + 1) % k.length]); };
  $('gk').hidden = !yerel;
  const g3dAc = async () => {
    const d = $('gdurum'); if (goog.tiles) { goog.close(); d.textContent = 'Google 3D kapatıldı.'; } else { const k = kal('anahtar'); if (!yerel || !k) { ui.toast('Google 3D için anahtar gerekli', 'Menüdeki Google anahtarı bölümünden ekleyebilirsin.'); return; } d.textContent = 'Google 3D bağlanıyor'; try { await goog.open(k, () => { goog.close(); gorun(); d.textContent = 'Google 3D açılamadı. Anahtarın Map Tiles API yetkisini ve faturalandırmasını kontrol et.'; ui.toast('Google 3D açılamadı', 'Anahtarı ve Map Tiles API yetkisini kontrol et. Oyun kendi haritasıyla sürüyor.'); }); } catch (e) { goog.close(); d.textContent = 'Google 3D yüklenemedi: ' + e.message; } } gorun();
  };
  function gorun() { const g = !!(goog.tiles && goog.ok); for (const o of [arazi.grp, yollar.grp, su.sea, su.riv, agac.grp, esya.grp, citler.grp, meydan, meydancik.grp]) o.visible = !g; bina.grp.visible = !g || $('osmb').checked; ot.m.visible = !g && KAL[q].ot; $('g3d').textContent = goog.tiles ? "Google 3D'yi kapat" : "Google 3D'yi aç"; $('gatif').textContent = ''; }
  $('kaydet').onclick = () => { const v = $('anahtar').value.trim(); if (!v) return; kal('anahtar', v); $('anahtar').value = ''; $('gdurum').textContent = 'Anahtar kaydedildi.'; }; $('sil').onclick = () => { kal('anahtar', null); goog.close(); gorun(); $('gdurum').textContent = 'Anahtar silindi.'; }; $('g3d').onclick = g3dAc; $('osmb').onchange = gorun;
  // en yakın yola koyar: arabadaysa arabayla, değilse bisikletle
  const isinla = (x: number, z: number) => { if (!D.roadIdx.near(x, z, 500, a => a.r.w >= 4.5)) return false; if (surucu()) arac.toRoad(x, z); else { bindir(); sur.toRoad(x, z); } inecek = false; kamera(1, true); return true; };
  const yola = () => { if (arabada() && koltuk) { ui.toast('Yolcusun', ADI() + ' durunca F ile inebilirsin.', 2200); return; } const o = kisiYer(); isinla(o.x, o.z); };
  /* bisikletten inme ve binme */
  function bindir() { if (hal !== 'bin') sur.dist = kisiYer().dist; if (arabada()) { arac.kapi[koltuk] = 0; if (!koltuk) arac.park(); } koltuk = 0; hal = 'bin'; gec = ag = 0; inecek = false; } // doğrudan sele üstü (ışınlanma, film)
  const BIN_UZAK = 2.4, uzaklik = () => Math.hypot(yaya.x - sur.x, yaya.z - sur.z);
  function inmeyeBasla() {
    inecek = false; const q = Yaya.yani(sur); if (!yaya.uygun(q.x, q.z)) { ui.toast('Burada inecek yer yok', 'Biraz ilerleyip yeniden dene.', 2200); return; }
    yaya.koy(q.x, q.z, sur.h); yaya.dist = sur.dist; yaya.bak = ch; sur.v = 0; sur.park = true; sur.pedaling = false; fareDon = false; hal = 'in';
  }
  /* Toros'a binme ve inme */
  const TOROS_UZAK = 1.4, torosYakin = () => { const u = arac.uzaklik(yaya.x, yaya.z); return u < TOROS_UZAK && (uzaklik() > BIN_UZAK || u < uzaklik() - .5 /* bisikletin yarı boyu: ikisi de yakınsa dibinde durduğuna biner */); };
  function arabadanIn() {
    inecek = false; const acilir = (n: number) => { const q = arac.kapida(n); return yaya.uygun(q.x, q.z) && arac.kapiBos(n); };
    // yolcunun kapısı bir duvara dayanmışsa boş koltuklardan birinin kapısından iner
    const k = [koltuk, ...(koltuk ? [3, 2, 1].filter(n => n !== koltuk && !cev.dolu(n)) : [])].find(acilir); if (k == null) { ui.toast('Kapı burada açılmıyor', koltuk ? ADI() + ' biraz ilerleyince yeniden dene.' : 'Sol yanında biraz boşluk bırakıp yeniden dene.', 2400); return; }
    koltuk = k; const q = arac.kapida(k); yaya.koy(q.x, q.z, arac.h); yaya.dist = arac.dist; yaya.bak = ch; if (!koltuk) arac.park(); fareDon = false; hal = 'tin'; ag = 1;
  }
  // u: binme hareketinin yeni anı; kapı sesleri açılıp kapandığı anda çalar
  function kapiAn(u: number) { const o = ag; ag = clamp(u, 0, 1); arac.kapi[koltuk] = kapiAcik(ag); const gecti = (n: number) => (o < n) !== (ag < n); if (gecti(.1)) ses.kapiSes(ag > o, sesModeli(arac.o), koltuk >= 2); if (gecti(.915)) ses.kapiSes(ag < o, sesModeli(arac.o), koltuk >= 2); }
  // boş koltuk: direksiyon boşsa orası, doluysa en yakın yolcu kapısı; -1: araba dolu
  function koltukSec() { if (!cev.dolu(0)) return 0; const l = [1, 2, 3].filter(k => k < (arac.o.yer ?? 4) && !cev.dolu(k)); if (!l.length) return -1; const u = (k: number) => { const q = arac.kapida(k); return Math.hypot(q.x - yaya.x, q.z - yaya.z) + (arac.kapiBos(k) ? 0 : 99); }; return l.reduce((a, b) => u(b) < u(a) ? b : a); }
  const gidiyor = () => Math.abs(arac.v) > .4;
  // zil ve korna: çevredeki oyuncular da duyar
  const cal = () => { if (!arabada() && hal !== 'bin') return; /* zil bisikletin üstündeyken çalar */ arabada() ? ses.korna(undefined, sesModeli(arac.o)) : ses.zil(); if (zilT <= -.25) zilT = .35; };
  const jestTus = (n: number) => {
    if (acik() || duz.acik || jk || arabada()) return; if (hal === 'otur') { ui.toast('Önce ayağa kalk', '', 1800); return; }
    if (hal !== 'bin' && hal !== 'yaya') return; if (n === 2 && hal === 'bin' && Math.abs(sur.v) > .4) { ui.toast('Alkış için dur', 'İki elin gidonda.', 1800); return; }
    jk = n; js = 0; if (n === 3 && hal === 'yaya') fareDon = true; // gösterirken baktığı yana döner
  };
  // ifade: başın üstünde belirir, arabada kullanılmaz
  const emojiTus = (n: number) => { if (acik() || duz.acik || arabada() || emoBek > 0) return; cev.emoji(n); emoN = n; emoBek = 1.2; };
  const fTus = () => {
    if (acik() || duz.acik) return; if (hal === 'bin' || hal === 'toros') { inecek = !inecek; if (inecek && koltuk && gidiyor()) ui.toast(ADI() + ' durunca ineceksin', '', 2000); return; }
    if (hal === 'tgit') { hal = 'yaya'; return; } if (hal === 'yaya' && torosYakin()) { const k = koltukSec(); if (k < 0) ui.toast(ADI() + ' dolu', (arac.o.yer ? 'İki' : 'Dört') + ' koltukta da biri var.', 2400); else if (k && gidiyor()) ui.toast(ADI() + ' gidiyor', 'Durunca yanına gelip binebilirsin.', 2400); else { koltuk = k; void ses.hazirla(sesModeli(arac.o)); hal = 'tgit'; yakT = 0; } return; }
    if (hal === 'ogit') { hal = 'yaya'; return; } if (hal === 'otur') { if (ou >= 1) { kalkiyor = true; if (sg >= 0 && sg < ATMA) atilacak = true; } return; }
    if (hal === 'yaya' && oturakYakin() >= 0) { sira = oturakYakin(); hal = 'ogit'; yakT = 0; return; }
    if (hal === 'yaya') { const u = uzaklik(); if (u < BIN_UZAK) { hal = 'yak'; yakT = 0; } else ui.toast('Bisikletin ' + Math.round(u) + ' m uzakta', 'Haritada kırmızı bisiklet simgesiyle görünüyor. R ile bisikletinle birlikte yola dönebilirsin.', 3200); } else if (hal === 'yak') hal = 'yaya';
  };
  $('ipucu').onclick = () => { fTus(); $('ipucu').blur(); }; $('bsig').onclick = () => { sigaraTus(); $('bsig').blur(); }; $('bcay').onclick = () => { cayTus(); $('bcay').blur(); };
  // el hareketleri: 👋 düğmesi seçenekleri açar
  const hAc = (a: boolean) => { $('hareket').classList.toggle('ac', a); $('bhar').setAttribute('aria-expanded', String(a)); }; $('bhar').onclick = () => { hAc(!$('hareket').classList.contains('ac')); $('bhar').blur(); }; for (const b of $('hsec').children) b.onclick = () => { b.dataset.e ? emojiTus(+b.dataset.e) : jestTus(+b.dataset.j); hAc(false); b.blur(); };
  // başka yere dokununca seçenekler kapanır; arabada el hareketi düğmesi hiç görünmez
  addEventListener('pointerdown', e => { if (!(e.target as Element).closest?.('#hareket')) hAc(false); }, true); let harHal = ''; const harBak = () => { const h = arabada() ? 'araba' : hal === 'otur' ? 'oturan' : ''; if (h === harHal) return; harHal = h; $('hareket').classList.toggle('araba', h === 'araba'); $('hareket').classList.toggle('oturan', h === 'oturan'); if (h) hAc(false); };
  $('bzil').onclick = () => { cal(); $('bzil').blur(); };
  addEventListener('keydown', (e: any) => { if (film || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (duz.acik) return duz.tusBas(e); if (KM[e.code]) { K[KM[e.code]] = 1; if (oyun) e.preventDefault(); if (e.target.tagName === 'BUTTON' && oyun) e.target.blur(); return; } if (e.repeat || !oyun || e.ctrlKey || e.metaKey) return; if (e.key === 'Enter' && !acik() && !/BUTTON|A/.test(e.target.tagName) && (document.body.classList.remove('sade'), cev.odak())) { e.preventDefault(); for (const k in K) K[k] = 0; return; } const f = { KeyC: kam, KeyM: haritaAc, KeyT: saatD, KeyN: sesD, KeyB: cal, Digit3: () => jestTus(1), Digit4: () => jestTus(2), Digit5: () => jestTus(3), Digit6: () => emojiTus(1), Digit7: () => emojiTus(2), Digit8: () => emojiTus(3), Digit9: () => emojiTus(4), Digit0: () => emojiTus(5), KeyR: yola, KeyF: fTus, Digit1: sigaraTus, Digit2: cayTus, KeyG: g3dAc, KeyE: duzAc, KeyH: () => document.body.classList.toggle('sade'), Escape: menuAc }[e.code]; f?.(); }); addEventListener('keyup', e => { duz.tusBirak(e); if (KM[e.code]) K[KM[e.code]] = 0; }); addEventListener('blur', () => { duz.odakGitti(); cubuk.birak(); for (const k in K) K[k] = 0; });
  const cubuk = cubukKur($('yurut'));
  for (const b of $('dokun').querySelectorAll('button')) { b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); K[b.dataset.k] = 1; }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => K[b.dataset.k] = 0; }
  // bilgisayarda fare: oyun başlayınca imleç kilitlenir, düğmeye basmadan bakış döner. Esc imleci bırakır, sahneye tıklayınca yeniden kilitlenir; menü, harita ve düzenleyici açıkken imleç serbesttir
  // şimdilik kapalı (kullanıcının isteği): true yapılınca yeniden çalışır. Kapalıyken basılı tutup sürüklemek yalnız bakışı döndürür
  const FARE_BAKIS: boolean = false, fareVar = FARE_BAKIS && matchMedia('(hover:hover) and (pointer:fine)').matches, fareKilit = () => document.pointerLockElement === $('sahne'); let fareIste = false, fareDon = false;
  function fareAyar() { const serbest = acik() || duz.acik; if (serbest) { if (fareKilit()) document.exitPointerLock(); } else if (fareVar && fareIste && oyun && !film && !fareKilit()) try { ($('sahne').requestPointerLock() as any)?.catch?.(() => 0); } catch { /* kilit verilmezse basılı tutup sürüklemek çalışır */ } }
  document.addEventListener('pointerlockchange', () => { if (fareKilit()) { if (acik() || duz.acik) document.exitPointerLock(); } else if (!acik() && !duz.acik) fareIste = false; });
  /** sag, asagi: bakışın dönüşü (radyan). Yürürken fare karakterin yönünü çevirir; araçtayken yalnız bakış döner ve kendiliğinden öne gelir */
  function bak(sag: number, asagi: number, fare: boolean) {
    ot0 = 0; op = clamp(op + asagi, -.5, 1.1); if (fare && yayan()) { const d = oy - sag; oy = 0; yaya.bak += d; onceY.bak += d; gorY.bak += d; fareDon = true; } else { oy -= sag; oy = Math.atan2(Math.sin(oy), Math.cos(oy)); }
  }
  const cv = $('sahne'); let sr = null; cv.oncontextmenu = e => e.preventDefault(); cv.onpointerdown = e => { $('syaz').blur(); if (duz.acik) return duz.bas(e); if (e.pointerType === 'mouse' && fareVar && oyun) { if (fareKilit()) return; fareIste = true; fareAyar(); } sr = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch { /* imleç bu arada kilitlendi */ } }; cv.onpointermove = e => { if (duz.acik) return duz.surukle(e); if (fareKilit()) return bak(clamp(e.movementX, -200, 200) * .0025, clamp(e.movementY, -200, 200) * .002, true); if (!sr) return; bak((e.clientX - sr[0]) * .005, (e.clientY - sr[1]) * .004, fareVar && e.pointerType === 'mouse'); sr = [e.clientX, e.clientY]; }; cv.onpointerup = e => { if (duz.acik) duz.birak(e); sr = null; }; cv.onpointercancel = e => { if (duz.acik) duz.birak(e, true); sr = null; }; let zoom = 1; cv.addEventListener('wheel', e => { e.preventDefault(); if (duz.acik) return duz.teker(e); zoom = clamp(zoom * Math.exp(e.deltaY * .001), .55, 3); }, { passive: false });
  // düzenleme yalnızca bilgisayardaki oyunda; sitede eskiden yapılmış düzenlemeler silinmez, menüden indirilebilir
  $('bduzen').hidden = $('eyardim').hidden = !yerel; const eskiD = yerel ? null : taslak(); $('eskid').hidden = !eskiD; $('eskib').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([eskiD!], { type: 'application/json' })); a.download = 'duzen.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('bduzen').onclick = () => duzAc(); $('bkam').onclick = kam; $('bsaat').onclick = saatD; $('bses').onclick = sesD; $('bmenu').onclick = menuAc; $('mini').onclick = haritaAc; document.querySelectorAll<HTMLElement>('[data-kapat]').forEach(b => b.onclick = kapat); $('kalite').onclick = (e: any) => { if (e.target.dataset.q) kaliteDugme(e.target.dataset.q); };
  $('duraklar').onclick = (e: any) => { const i = e.target.dataset.i; if (i == null) return; ui.hedef = stops[i]; ui.liste(); kapat(); ui.toast(stops[i].n, 'Hedef olarak seçildi.', 2200); };
  let bs = null; const bc = $('buyuk'); bc.onpointerdown = e => { bs = { x: e.clientX, y: e.clientY, m: 0 }; bc.setPointerCapture(e.pointerId); }; bc.onpointermove = e => { if (!bs) return; const d = bc.width / bc.clientWidth, dx = e.clientX - bs.x, dy = e.clientY - bs.y; bs.m += Math.abs(dx) + Math.abs(dy); if (bs.m > 6) { ui.view.x += dx * d; ui.view.y += dy * d; } bs.x = e.clientX; bs.y = e.clientY; ui.buyuk(kisiYer()); }; bc.onpointerup = e => { if (bs && bs.m <= 6) { const [x, z] = ui.dunya(e); if (isinla(x, z)) kapat(); else ui.toast('Burada yol yok', 'Kıyıya veya bir sokağa daha yakın bir yer seç.'); } bs = null; }; bc.addEventListener('wheel', e => { e.preventDefault(); const v = ui.view, b = bc.getBoundingClientRect(), d = bc.width / b.width, X = (e.clientX - b.left) * d, Y = (e.clientY - b.top) * d, k = clamp(v.k * Math.exp(-e.deltaY * .0012), bc.width / ui.map.c.width, 9); v.x = X - (X - v.x) * k / v.k; v.y = Y - (Y - v.y) * k / v.k; v.k = k; ui.buyuk(kisiYer()); }, { passive: false });

  /* kamera */
  const cp = new T.Vector3, cl = new T.Vector3, w1 = new T.Vector3, w2 = new T.Vector3; let ch = 0, fov = 62;
  // sabit adımlı benzetim: önceki ve şimdiki konum arasında ara değer çizilir
  const ADIM = 1 / 60, ALAN = ['x', 'y', 'z', 'v', 'pitch', 'lean', 'steer', 'crank', 'wheel', 'effort'] as const, al = (): Poz => ({ x: sur.x, y: sur.y, z: sur.z, h: sur.h, v: sur.v, pitch: sur.pitch, lean: sur.lean, steer: sur.steer, crank: sur.crank, wheel: sur.wheel, effort: sur.effort, pedaling: sur.pedaling, dur }); let dur = 0, once_: Poz = al(), gor: Poz = al(), adimNo = 0, birikim = 0;
  const alY = () => ({ x: yaya.x, y: yaya.y, z: yaya.z, h: yaya.h, v: yaya.v, adimV: yaya.adimV, faz: yaya.faz, bak: yaya.bak, gec, ou, sg }); let onceY = alY(), gorY = alY();
  const alA = () => ({ ...arac.durus(), v: arac.v, gaz: arac.gaz, vitT: arac.vitT, ag }); let onceA = alA(), gorA = alA();
  // çizilen oyuncu: bisikletteyken bisiklet, yürürken yaya, inip binerken ikisinin arası
  const ben = (): Poz & { yaya: boolean; arac: boolean; koltuk?: number; no?: number; ix?: number; iz?: number; bx: number; bz: number; bh: number; otur?: number; cay?: boolean; jest?: number; emo?: number; zil?: boolean } => { const o = ben0(); if (zilT > 0) o.zil = true; if (jk && js < .5) o.jest = jk; if (emoBek > .7) o.emo = emoN; return o; }, ben0 = (): ReturnType<typeof ben> => {
    if (arabada()) { const e = smooth(.2, .75, gorA.ag), a = gorA, y = gorY; return { ...gor, x: lerp(y.x, a.x, e), y: lerp(y.y, a.y, e), z: lerp(y.z, a.z, e), h: a.h, v: hal === 'toros' ? a.v : 0, pitch: a.pitch, lean: 0, steer: a.steer, pedaling: false, yaya: hal === 'tin' || koltuk > 0, arac: hal !== 'tin' && !koltuk, koltuk: hal === 'tin' ? 0 : koltuk, no: arac.no, ...(hal === 'tin' ? { ix: yaya.x, iz: yaya.z } : { ix: a.x, iz: a.z }), bx: gor.x, bz: gor.z, bh: gor.h }; }
    const e = hal === 'bin' ? 0 : yayan() ? 1 : smooth(0, 1, gorY.gec), g = gor, y = gorY, o: ReturnType<typeof ben> = { ...g, yaya: hal === 'in' || yayan(), arac: false, bx: g.x, bz: g.z, bh: g.h }; if (!e) return o;
    o.x = lerp(g.x, y.x, e); o.y = lerp(g.y, y.y, e); o.z = lerp(g.z, y.z, e); if (yayan()) { o.h = y.h; o.v = y.v; o.pitch = o.lean = o.steer = 0; } if (hal === 'otur' && !(kalkiyor && sg < 0)) o.otur = (sira + 1) / 10 + (sg >= 0 && sg < ATMA ? .5 : 0); if (cayBek > 27) o.cay = true; return o;
  };
  // el hareketi: jk türü (insan.ts JEST), js süresi; zilT: ötekilere giden zil izinin kalan süresi
  let jk = 0, js = 0, zilT = -1, emoN = 0, emoBek = 0;
  const esitle = () => { once_ = al(); gor = al(); onceY = gorY = alY(); onceA = gorA = alA(); }, araDeger = (a: number) => { const s = al(), o = { ...s }; for (const k of ALAN) o[k] = lerp(once_[k], s[k], a); o.h = once_.h + Math.atan2(Math.sin(s.h - once_.h), Math.cos(s.h - once_.h)) * a; gor = o; const y = alY(), n = { ...y }; for (const k of ['x', 'y', 'z', 'v', 'adimV', 'gec'] as const) n[k] = lerp(onceY[k], y[k], a); for (const k of ['h', 'bak'] as const) n[k] = onceY[k] + Math.atan2(Math.sin(y[k] - onceY[k]), Math.cos(y[k] - onceY[k])) * a; n.ou = lerp(onceY.ou, y.ou, a); n.sg = Math.abs(y.sg - onceY.sg) > .1 || onceY.sg < 0 ? y.sg : lerp(onceY.sg, y.sg, a); n.faz = y.faz < onceY.faz ? y.faz : lerp(onceY.faz, y.faz, a); gorY = n; const c = alA(); gorA = { ...araDurus(onceA, c, a) as typeof c, v: lerp(onceA.v, c.v, a), gaz: lerp(onceA.gaz, c.gaz, a), vitT: c.vitT, ag: lerp(onceA.ag, c.ag, a) }; };
  // arabadayken: arkadan, yandan, sürücü gözünden, kuşbakışı. Binip inerken yaya kamerasından buna geçer
  function arabaKam(dt: number, snap: boolean) {
    const s = ben(), e = smooth(.15, .85, gorA.ag), v = Math.abs(s.v); ot0 += dt; if (ot0 > 1.6 && v > 1 && !koltuk) { oy *= Math.exp(-dt * 2.5); op *= Math.exp(-dt * 2.5); } /* yolcu dilediği yana bakar */ ch = snap ? s.h : hal === 'tin' ? ch : ch + Math.atan2(Math.sin(s.h - ch), Math.cos(s.h - ch)) * (1 - Math.exp(-dt * (hal === 'toros' ? 3.2 : 1.6))); if (hal === 'tin') yaya.bak = gorY.bak = ch; let F = 60 + v * .55; bis.head.visible = true;
    if (km === 2) {
      toros.ciz(gorA); const [gx, gy, gz] = gozYeri(arac.o, koltuk), ic = toros.kabin.localToWorld(w1.set(gx, gy, gz)), a = oy + (koltuk ? 0 : s.steer * .35 * e); w2.set(gx + Math.sin(a) * 10, gy - 1.1 - op * 8, gz + Math.cos(a) * 10); toros.kabin.localToWorld(w2); if (e < 1) { ic.lerp(cl.set(gorY.x, gorY.y + 1.69, gorY.z), 1 - e); w2.lerp(cl.set(gorY.x + Math.sin(ch + oy) * 10, gorY.y + .1, gorY.z + Math.cos(ch + oy) * 10), 1 - e); }
      cp.copy(ic); cl.copy(w2); cam.up.set(0, 1, 0).applyQuaternion(toros.kabin.getWorldQuaternion(new T.Quaternion)).lerp(new T.Vector3(0, 1, 0), 1 - e).normalize(); F = 70; bis.head.visible = false;
    } else {
      const yk = ((arac.o.boy || 1.45) - 1.45) * e, /* yüksek arabada kamera geriler ve yükselir */ R = (km === 3 ? 30 : (km === 1 ? 5.6 : lerp(3.5, 5.7 + v * .09, e)) + yk * 2) * zoom, a = ch + oy + (km === 1 ? 1.75 : Math.PI), el = (km === 3 ? .78 : km === 1 ? .14 : .25) + op, hy = km === 3 ? 0 : 1.12 + yk * .6; w1.set(s.x + Math.sin(a) * Math.cos(el) * R, s.y + hy + Math.sin(el) * R, s.z + Math.cos(a) * Math.cos(el) * R);
      for (let i = 1; i <= 8; i++) { const t = i / 8, x = lerp(s.x, w1.x, t), z = lerp(s.z, w1.z, t), y = lerp(s.y + 1.5, w1.y, t), b = D.bIdx.at(x, z); if (b && y < (b.ry || b.top) + .2) { const k = Math.max(.3, (i - 1.3) / 8); w1.set(lerp(s.x, w1.x, k), lerp(s.y + 1.9, w1.y, k) + .35, lerp(s.z, w1.z, k)); break; } }
      w1.y = Math.max(w1.y, D.G.at(w1.x, w1.z) + .45, .6); const il = km ? 0 : (1.4 + v * .1) * e; w2.set(s.x + Math.sin(s.h) * il, s.y + lerp(1.32, 1.1, e) + yk * .5 + (km ? 0 : Math.sin(s.pitch) * 1.2 * e), s.z + Math.cos(s.h) * il); if (snap) { cp.copy(w1); cl.copy(w2); } else { cp.lerp(w1, 1 - Math.exp(-dt * lerp(5, 11, e))); cl.lerp(w2, 1 - Math.exp(-dt * lerp(6, 14, e))); } cam.up.set(0, 1, 0);
    }
    cam.position.copy(cp); cam.lookAt(cl); fov = lerp(fov, F, 1 - Math.exp(-dt * 3)); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
  /* sandalyede: kamera sokak tarafında kalır, oturanın önünde yarım daire içinde döner */
  function oturKam(dt: number, snap: boolean) {
    const o = oturaklar[sira], e = smooth(0, 1, gorY.ou), ic = km === 2, don = ic ? 0 : Math.PI, r = Math.atan2(Math.sin(ch + oy - o.h - don), Math.cos(ch + oy - o.h - don)), S = ic ? 1.5 : 1.25; ch = gorY.bak; ot0 += dt; if (ou < 1 && !kalkiyor && ot0 > .5) oy += ((ic ? 0 : .4) - r) * (1 - Math.exp(-dt * 3)); /* oturunca masaların kapatmadığı yana geçer */ oy += (clamp(r, -S, S) - r) * (snap ? 1 : 1 - Math.exp(-dt * 5)); op = clamp(op, -.35, .9); bis.head.visible = !ic; bis.man.visible = true;
    const a = ch + oy + don, x = lerp(gorY.x, o.x, e), z = lerp(gorY.z, o.z, e), y = lerp(gorY.y, o.y, e), dar = cam.aspect < 1 ? 1.25 : 1, R = (km === 3 ? 12 : km === 1 ? 1.35 : 2.7) * dar * clamp(zoom, .6, 2), el = (km === 3 ? .7 : .1) + op; let F = 52;
    if (ic) { const b = ch + oy; w1.set(x + Math.sin(o.h) * lerp(.1, .06, e), y + lerp(1.69, 1.27, e), z + Math.cos(o.h) * lerp(.1, .06, e)); w2.set(w1.x + Math.sin(b) * 10, w1.y - 1.6 - op * 8, w1.z + Math.cos(b) * 10); F = 74; }
    else { const hy = km === 1 ? 1.12 : .92; w1.set(x + Math.sin(a) * Math.cos(el) * R, y + hy + Math.sin(el) * R, z + Math.cos(a) * Math.cos(el) * R); w1.y = Math.max(w1.y, D.G.at(w1.x, w1.z) + .35); w2.set(x, y + lerp(1.25, hy, e), z); }
    const k = snap ? 1 : 1 - Math.exp(-dt * (ic ? 14 : 7)); cp.lerp(w1, k); cl.lerp(w2, k); cam.position.copy(cp); cam.up.set(0, 1, 0); cam.lookAt(cl); fov = lerp(fov, F, 1 - Math.exp(-dt * 3)); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
  function kamera(dt: number, snap = false) {
    if (snap) esitle(); if (arabada()) return arabaKam(dt, snap); if (hal === 'otur') return oturKam(dt, snap); const s = ben(), yu = hal !== 'bin', e = yu ? yayan() ? 1 : smooth(0, 1, gorY.gec) : 0, v = Math.abs(s.v); ot0 += dt; if (!yu && ot0 > 1.6 && v > 1) { oy *= Math.exp(-dt * 2.5); op *= Math.exp(-dt * 2.5); } const dh = Math.atan2(Math.sin(s.h - ch), Math.cos(s.h - ch)); ch = yu ? gorY.bak : snap ? s.h : ch + dh * (1 - Math.exp(-dt * 3.4)); let F = 60 + v * .75 * (1 - e * .4); bis.head.visible = true; bis.man.visible = true;
    if (km === 2) { const h = yu ? ch + oy * e : s.h, a = yu ? ch + oy : h + oy; w1.set(s.x + Math.sin(h) * .12, s.y + lerp(1.72, 1.69, e), s.z + Math.cos(h) * .12); w1.x += Math.cos(h) * -Math.sin(s.lean) * 1.6; w1.z += -Math.sin(h) * -Math.sin(s.lean) * 1.6; w2.set(w1.x + Math.sin(a + s.steer * .5) * 10, w1.y - 2.3 - op * 8 + Math.sin(s.pitch) * 9, w1.z + Math.cos(a + s.steer * .5) * 10); cp.copy(w1); cl.copy(w2); F = 74; bis.head.visible = false; }
    else {
      const R = (km === 3 ? 26 : km === 1 ? 4.0 : lerp(4.1 + v * .11, 3.5 + v * .12, e)) * zoom, a = ch + oy + (km === 1 ? 1.75 : Math.PI), el = (km === 3 ? .78 : km === 1 ? .16 : .27) + op, hy = km === 3 ? 0 : 1.12;
      w1.set(s.x + Math.sin(a) * Math.cos(el) * R, s.y + hy + Math.sin(el) * R, s.z + Math.cos(a) * Math.cos(el) * R);
      for (let i = 1; i <= 8; i++) { const t = i / 8, x = lerp(s.x, w1.x, t), z = lerp(s.z, w1.z, t), y = lerp(s.y + 1.3, w1.y, t), b = D.bIdx.at(x, z); if (b && y < (b.ry || b.top) + .2) { const k = Math.max(.24, (i - 1.3) / 8); w1.set(lerp(s.x, w1.x, k), lerp(s.y + 1.6, w1.y, k) + .35, lerp(s.z, w1.z, k)); break; } }
      w1.y = Math.max(w1.y, D.G.at(w1.x, w1.z) + .45, .6); const il = km ? 0 : (1.6 + v * .12) * (1 - e), hh = yu ? sur.h : s.h; w2.set(s.x + Math.sin(hh) * il, s.y + lerp(1.18, 1.32, e) + (km ? 0 : Math.sin(s.pitch) * 1.2 * (1 - e)), s.z + Math.cos(hh) * il); if (snap) { cp.copy(w1); cl.copy(w2); } else { cp.lerp(w1, 1 - Math.exp(-dt * 9)); cl.lerp(w2, 1 - Math.exp(-dt * 12)); }
    }
    cam.position.copy(cp); cam.up.set(km === 2 ? -Math.cos(s.h) * Math.sin(s.lean) * .6 : 0, 1, km === 2 ? Math.sin(s.h) * Math.sin(s.lean) * .6 : 0); cam.lookAt(cl); fov = lerp(fov, F, 1 - Math.exp(-dt * 3)); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }

  /* oyunun bir adımı: 1/60 saniye. Durum yalnızca adım sayısına ve girdilere bağlıdır */
  const inp = { go: 0, brake: 0, steer: 0, sprint: 0, back: 0 };
  let onceGit = false, ipM = '';
  // alttaki F düğmesi: durunca in, bisikletin yanında bin
  // yakındaki boş sandalye; -1: yok
  const oturakYakin = () => { let e = -1, d = 1.15; oturaklar.forEach((o, i) => { const q = onu(o), u = Math.hypot(yaya.x - q.x, yaya.z - q.z); if (u < d && Math.abs(yaya.y - o.y) < 1 && !cev.oturan(i)) { d = u; e = i; } }); return e; };
  let oturM = ''; function oturDugme() {
    const a = hal === 'otur' && ou >= 1 && !kalkiyor, c = Math.ceil(cayBek), icer = sg >= 0 && sg < SON, m = a ? [icer, atilacak || sg >= ATMA, c].join() : '-'; document.body.classList.toggle('oturan', hal === 'otur'); if (m === oturM) return; oturM = m; $('otur').hidden = !a; if (!a) return;
    $('bsig').lastChild.textContent = icer ? 'Sigarayı at' : 'Sigara yak'; $('bsig').disabled = icer && (atilacak || sg >= ATMA); $('bcay').lastChild.textContent = c ? `Çay söyle (${c})` : 'Çay söyle'; $('bcay').disabled = c > 0;
  }
  const sigaraTus = () => { if (hal !== 'otur' || ou < 1 || kalkiyor) return; if (sg < 0 || sg >= SON) { sg = yan = 0; atilacak = false; } else atilacak = true; }, cayTus = () => { if (hal !== 'otur' || ou < 1 || kalkiyor || cayBek > 0) return; cayBek = 30; cayCal(); };
  // çay sesi içerideki ocaktan gelir: uzaklığı ve yönü kameraya göredir; öteki oyuncular söyleyince de çalar. Biri söyleyince herkes 5 sn bekler; ikisi aynı anda bastıysa yalnız ilki çalar
  let cayS = -1e9; const cayCal = () => { const n = performance.now(); if (!oturaklar.length || n - cayS < 3500) return; cayS = n; ses.caySoyle(() => { const e = cam.matrixWorld.elements, x = ocak.x - cam.position.x, z = ocak.z - cam.position.z, d = Math.hypot(x, z); return { d, yan: (x * e[0] + z * e[2]) / Math.max(3, d), oturan: hal === 'otur' }; }); };
  // öteki oyuncuların zili, kornası ve alkışı geldiği yönden duyulur
  // yakından geçen arabalar ve başkasının sürdüğü Toros: saniyede on kez uzaklık, yön ve hız
  const TOROS_SES = 1000; let dural = false; const trafikSes = () => {
    const e = cam.matrixWorld.elements, l: TrafikSesi[] = [], ek = (no: number, x: number, z: number, v: number, model: TrafikSesi['model']) => { const a = x - cam.position.x, b = z - cam.position.z, d = Math.hypot(a, b); if (d < 60) l.push({ no, d, model, yan: (a * e[0] + b * e[2]) / Math.max(3, d), v }); };
    for (const m of esya.trafik.l) ek(m.no, m.x, m.z, m.v, sesModeli(OTO[m.tur])); for (const a of cev.surulen()) if (a !== arac || hal !== 'toros') ek(TOROS_SES + a.no, a.x, a.z, Math.abs(a.v), sesModeli(a.o)); ses.trafik(l, 6 * ADIM);
  };
  cev.duyur = (tur, yer) => { const y = () => { const q = yer(), e = cam.matrixWorld.elements, x = q.x - cam.position.x, z = q.z - cam.position.z, d = Math.hypot(x, z); return { d, yan: (x * e[0] + z * e[2]) / Math.max(3, d) }; }; ses[tur](y); };
  cev.cay = () => { cayBek = Math.max(cayBek, 5); cayCal(); };
  function ipucu() { const m = hal === 'bin' ? inecek ? 'Duruyor' : dur > .5 ? 'Bisikletten in' : '' : hal === 'toros' ? inecek ? koltuk ? 'Durunca ineceksin' : 'Duruyor' : dur > .4 ? 'Arabadan in' : '' : hal === 'yaya' ? torosYakin() ? cev.dolu(0) && gidiyor() || koltukSec() < 0 ? '' : 'Arabaya bin' : oturakYakin() >= 0 ? 'Otur' : uzaklik() < BIN_UZAK ? 'Bisiklete bin' : '' : hal === 'otur' ? kalkiyor || ou < 1 ? '' : 'Kalk' : ''; oturDugme(); document.body.classList.toggle('arac', arabada()); document.body.classList.toggle('yolcu', arabada() && koltuk > 0); if (m === ipM) return; ipM = m; $('ipucu').hidden = !m; if (m) $('ipucuy').textContent = m; document.body.classList.toggle('yaya', hal !== 'bin' && !arabada()); }
  // arabaların önünde duracağı ya da yanından geçeceği kişiler ve Toros
  function engeller() {
    const l: Engel[] = cev.engeller().concat(garaj.engeller()); if (!oyun || arabada()) return l;
    if (hal !== 'bin') l.push({ x: yaya.x, z: yaya.z, h: yaya.h, yari: .3, en: .3, vx: Math.sin(yaya.h) * yaya.v, vz: Math.cos(yaya.h) * yaya.v }); l.push({ x: sur.x, z: sur.z, h: sur.h, yari: .9, en: .35, vx: Math.sin(sur.h) * sur.v, vz: Math.cos(sur.h) * sur.v }); return l;
  }
  function adimAt() {
    adimNo++; once_ = al(); onceY = alY(); onceA = alA(); if (!duz.acik) { const k = kisiYer(); esya.trafik.adim(ADIM, engeller(), elle ? null : cev.saat, k.x, k.z); } if (oyun && adimNo % 6 === 0) trafikSes(); if (oyun && dural !== (acik() || duz.acik) && (dural = !dural)) ses.dur(); if (!oyun || acik() || duz.acik) return; const dt = ADIM; ses.gece = gece.acik; emoBek = Math.max(0, emoBek - dt); harBak();
    zilT = Math.max(-1, zilT - dt); if (jk) { const s0 = js; js += dt; if (jk === 2 && alkisAni(s0, js)) ses.alkis(); if (js >= JEST[jk].sure || hal !== 'bin' && hal !== 'yaya' || jk === 2 && hal === 'bin' && Math.abs(sur.v) > 1) { if (jk === 3) fareDon = false; jk = 0; } }
    cayBek = Math.max(0, cayBek - dt); inp.go = K.git ? 1 : 0; inp.brake = K.fren || K.el ? 1 : 0; inp.back = K.fren && !K.git ? 1 : 0; inp.sprint = K.hiz ? 1 : 0; inp.steer = lerp(inp.steer, (K.sol ? 1 : 0) - (K.sag ? 1 : 0), 1 - Math.exp(-dt * 10));
    let ev: any = {}; const o = kisiYer(); if (hal === 'yaya') aracSec(garaj.enYakin(yaya.x, yaya.z, TOROS_UZAK, arac) || torosA); else if (hal === 'bin' || hal === 'otur') aracSec(torosA); // yanında durduğu araba
    if (!surucu() && arac.var && !arac.uzakta) arac.dinlen(dt); garaj.adim(dt, arac, a => cev.tutulan(a), [o, ...cev.noktalar], no => cev.ortak(no));
    // aynı koltuğa aynı anda iki kişi bindiyse biri çekilir: yolcu boş koltuğa geçer, yoksa ya da direksiyondaysa kapının yanında kalır
    if (hal === 'tbin' || hal === 'toros' && koltuk) { const b = cev.onceki(koltuk); if (b) { arac.kapi[koltuk] = 0; const k = koltuk ? [1, 2, 3].find(n => n < (arac.o.yer ?? 4) && !cev.dolu(n)) : null; if (k) koltuk = k; else { const q = arac.kapida(koltuk); yaya.koy(q.x, q.z, arac.h); hal = 'yaya'; ag = 0; ui.toast('Koltuk kapıldı', b.ad + ' senden önce bindi.', 2400); } } }
    if (hal === 'bin') {
      // hızlıyken F'ye basılırsa önce frenle durur; pedala basmak vazgeçirir
      if (inecek) { if (K.git && Math.abs(sur.v) > .6 && inp.go && !onceGit) inecek = false; else { inp.go = inp.back = inp.sprint = 0; inp.brake = 1; } } onceGit = !!K.git;
      ev = sur.step(dt, inp); dur = Math.abs(sur.v) < .15 ? dur + dt : 0; if (inecek && Math.abs(sur.v) < .15) inmeyeBasla();
    } else if (hal === 'toros' && koltuk) {
      D.surface(arac.x, arac.z); arac.onRoad = D.onRoad; arac.near = D.lastRoad; dur = Math.abs(arac.v) < .15 ? dur + dt : 0; if (inecek && dur > .2) arabadanIn();
    } else if (hal === 'toros') {
      // kapıda yolcu varsa kalkmaz
      const yo = Math.abs(arac.v) < .6 && cev.kapida(); if (yo) { if ((K.git || K.fren) && mesaj < 0) { mesaj = 3; ui.toast(yo.ad + ' kapıda', 'Kapı kapanınca yola çıkabilirsin.', 2000); } inp.go = 0; }
      if (inecek) { if (K.git && Math.abs(arac.v) > .6 && !onceGit) inecek = false; else { inp.go = 0; inp.brake = arac.v > .1 ? 1 : 0; } } onceGit = !!K.git; ev = arac.step(dt, { git: inp.go, fren: yo ? 0 : inecek ? inp.brake : K.fren ? 1 : 0, el: K.el || yo || inecek && arac.v <= .1 ? 1 : 0, steer: inp.steer, hizli: inp.sprint }, sur); dur = Math.abs(arac.v) < .15 ? dur + dt : 0; if (inecek && Math.abs(arac.v) < .12) arabadanIn();
    } else {
      dur += dt; sur.steer = lerp(sur.steer, 0, 1 - Math.exp(-dt * 3)); sur.lean = lerp(sur.lean, 0, 1 - Math.exp(-dt * 6));
      if (hal === 'in') { gec = Math.min(1, gec + dt / 1.35); if (gec >= 1) { hal = 'yaya'; if (matchMedia('(pointer:coarse)').matches && !kal('yurutipucu')) { kal('yurutipucu', '1'); ui.toast('Çubukla yürü', 'Hafif it yürü, sonuna kadar it koş.', 4500); } } }
      else if (hal === 'cik') { gec = Math.max(0, gec - dt / 1.15); if (gec <= 0) { bindir(); dur = 1; } }
      else if (hal === 'yaya') ev = cubuk.sol || cubuk.ileri ? yaya.step(dt, cubuk.sol, cubuk.ileri, cubuk.kos, oy, sur) : yaya.step(dt, (K.sol ? 1 : 0) - (K.sag ? 1 : 0), (K.git ? 1 : 0) - (K.fren ? 1 : 0), !!K.hiz, oy, sur, fareDon);
      else if (hal === 'tgit') { yakT += dt; if (cev.dolu(koltuk) || koltuk && !cev.dolu(0)) koltuk = koltukSec(); const vardi = koltuk >= 0 && yaya.yanas(dt, arac, kapiYeri(arac.o, koltuk)); if (koltuk < 0 || koltuk && gidiyor() || yakT > 9) { hal = 'yaya'; koltuk = 0; } else if (vardi) { if (arac.kapiBos(koltuk)) { yaya.v = 0; hal = 'tbin'; ag = 0; } else { hal = 'yaya'; ui.toast('Kapı açılmıyor', (arac.no ? 'Arabanın ' : 'Toros’un ') + (koltuk % 2 ? 'sağ' : 'sol') + ' yanı kapalı. R ile yola dönebilirsin.', 2600); } } }
      else if (hal === 'tbin') { kapiAn(ag + dt / BINME); if (ag >= 1) { hal = 'toros'; if (!koltuk) { arac.dist = yaya.dist; arac.kalk(); ses.mars(sesModeli(arac.o)); } inecek = false; dur = 0; onceGit = !!K.git; } }
      else if (hal === 'tin') { kapiAn(ag - dt / INME); if (ag <= 0) { hal = 'yaya'; koltuk = 0; } }
      else if (hal === 'ogit') { yakT += dt; if (cev.oturan(sira) || yakT > 7) { hal = 'yaya'; ui.toast(yakT > 7 ? 'Sandalyeye ulaşılamıyor' : 'Sandalye kapıldı', 'Başka bir sandalyeyi dene.', 2200); } else if (yaya.git(dt, onu(oturaklar[sira]))) { yaya.v = yaya.adimV = 0; hal = 'otur'; ou = 0; kalkiyor = atilacak = false; sg = -1; fareDon = false; } }
      else if (hal === 'otur') {
        if (sg >= 0) { const s0 = sg; sg += dt; if (sg < ATMA) yan = sg; if (s0 < CAKIS && sg >= CAKIS) ses.cakmak(); if (atilacak && sg < ATMA && elDizde(sg)) { sg = ATMA; atilacak = false; } if (sg >= SON) { sg = -1; atilacak = false; } }
        const o = oturaklar[sira], b = cev.oturan(sira, true); if (!o || b) { hal = 'yaya'; ou = 0; sg = -1; if (b) ui.toast('Sandalye kapıldı', b.ad + ' senden önce oturdu.', 2400); }
        else if (!kalkiyor) ou = Math.min(1, ou + dt / OTURMA); else if (sg < 0) { ou = Math.max(0, ou - dt / OTURMA); if (!ou) { hal = 'yaya'; yaya.bak = ch; yaya.h = o.h; } }
      }
      else { yakT += dt; if (yaya.yaklas(dt, sur) || yakT > 5) { const q = Yaya.yani(sur); if (yakT > 5) yaya.koy(q.x, q.z, sur.h); yaya.v = 0; hal = 'cik'; gec = 1; } }
      if (ev.adim) ses.adim(yaya.v, sesZemini(yaya.onRoad, yaya.near ? yaya.near.d - yaya.near.ref.r.w * .5 : Infinity));
    }
    // arabanın içinden geçilmez: oyuncu en yakın yanından dışarıda kalır
    if (hal === 'bin' || hal === 'yaya') { const c = esya.trafik.it(o.x, o.z, hal === 'bin' ? .4 : .28), x = c && o.x + c[0], z = c && o.z + c[1]; if (c && (hal === 'bin' ? !sur.blocked(x, z) : yaya.uygun(x, z))) { o.x = x; o.z = z; if (hal === 'bin') { if (Math.abs(sur.v) + c[2] > 3 && sur.hitT <= 0) { ev.hit = 3; sur.hitT = .6; } sur.v *= .9; } } sur.hitT = Math.max(0, sur.hitT - dt); }
    if (meydan.guv.adim(dt, o.x, o.z)) ses.kanat(Math.hypot(o.x - meydan.guv.X, o.z - meydan.guv.Z));
    mesaj -= dt; if (ev.hit) ses.carp(ev.hit, hal === 'toros', sesZemini(hal === 'toros' ? arac.onRoad : sur.onRoad)); if (mesaj < 0) { if (ev.sea) { mesaj = 5; hal === 'toros' ? ui.toast('Karadeniz’e arabayla girilmez', 'Geri gitmek için S, yola dönmek için R.', 2600) : hal === 'bin' ? ui.toast('Karadeniz’e bisikletle girilmez', 'Geri dönmek için S, yola dönmek için R.', 2600) : ui.toast('Su burada derinleşiyor', 'Kıyıdan yürümeye devam et.', 2600); } else if (ev.edge) { mesaj = 5; ui.toast('Haritanın sonu', 'Yol oyunda buraya kadar. R ile yola dönebilirsin.', 2600); } }
    const bn = hal === 'bin', ta = hal === 'toros';
    const sesYol = ta ? arac.onRoad : bn ? sur.onRoad : yaya.onRoad, mat = sesZemini(sesYol);
    const sag = cam.matrixWorld.elements;
    ses.kare(dt, {
      x: o.x, z: o.z, sagX: sag[0], sagZ: sag[2], surus: ta, bisiklet: bn, ic: ta && km === 2,
      v: ta ? arac.v : bn ? sur.v : yaya.v, pedaling: bn && sur.pedaling,
      crank: sur.crank, effort: sur.effort, egim: sur.egim, fren: ta ? arac.frende : !!inp.brake,
      model: sesModeli(arac.o), devir: arac.devir, gaz: arac.gaz, vites: arac.vites,
      kayma: ta && ev.kayma ? Math.min(1, Math.max(.32, Math.abs(arac.kayma) * 3, K.el ? .72 : 0)) : 0,
      zemin: mat, rough: mat === 'tas' ? .5 : ev.rough ?? (mat === 'asfalt' ? .08 : .8)
    });
    ui.hud(bn ? sur : ta ? arac : { x: yaya.x, y: yaya.y, z: yaya.z, v: yaya.v, dist: yaya.dist, pitch: 0, near: yaya.near, onRoad: yaya.onRoad, h: yaya.bak + oy }, dt); ipucu();
    for (const s of stops) if (!s.ok && Math.hypot(s.x - o.x, s.z - o.z) < 7) { s.ok = true; s.m.visible = false; kal('durak', stops.filter(q => q.ok).map(q => q.n).join('|')); ses.bul(); const left = stops.filter(q => !q.ok).length; siradaki(); ui.toast(s.n, left ? s.a : 'Son durak buydu. Abana turunu tamamladın!', left ? 5200 : 9000); }
  }
  /* t anındaki sahneyi çizer; p: bisiklet. Kamera önceden kurulmuş olmalı */
  const kapida = () => { const q = arac.kapida(koltuk); return { x: q.x, y: D.surface(q.x, q.z), z: q.z }; };
  // gece: farı yananlar ve mendirek fenerinin çift çakışı
  const farlar = (p: Poz): Farli[] => { const l = cev.farlar(); for (const m of esya.trafik.l) l.push({ x: m.x, y: m.y, z: m.z, h: m.h, araba: true, fren: m.fren, egim: m.pitch, tur: OTO[m.tur] }); if (hal === 'bin') l.push({ x: p.x, y: p.y, z: p.z, h: p.h, araba: false, fren: 0, egim: p.pitch }); if (arac.var && (arabada() || arac.uzakta)) l.push({ x: gorA.x, y: gorA.y, z: gorA.z, h: gorA.h, araba: true, fren: gorA.v > .5 && !gorA.gaz ? .6 : 0, egim: gorA.pitch, tur: arac.no ? arac.o as any : undefined }); return l; };
  const fener = (t: number) => { const f = D.fener; if (!f) return []; const u = t % 6, g = Math.exp(-(((u - 1) / .16) ** 2)) + Math.exp(-(((u - 1.8) / .16) ** 2)); return [{ x: f[0], y: D.G.at(f[0], f[1]) + 7.1, z: f[1], p: 3.2, g: g * 1.4 }]; };
  const sr3 = new T.Vector3, sx = new T.Vector3, sy = new T.Vector3;
  function ciz(t: number, p: Poz, zorla = false) {
    const y = gorY, yu = !zorla && yayan(), ar = !zorla && arabada(), u = zorla || hal === 'bin' ? 0 : yu || ar ? -1 : y.gec, og = zorla ? p : ben();
    U.uT.value = t; const stand = p.dur > .4; bis.root.position.set(p.x, p.y, p.z); bis.root.rotation.set(-p.pitch, p.h, 0); bis.lean.rotation.z = -p.lean + (stand ? -.07 : 0); bis.pose(p.crank, p.steer, p.wheel, p.pedaling ? p.effort : 0, t, stand, u, y.y - p.y); if (yu) bis.yuru(y.x, y.y, y.z, y.h, Math.max(y.v, y.adimV), y.faz, t);
    if (!zorla && hal === 'otur' && oturaklar[sira]) { const o = oturaklar[sira]; bis.yuru(o.x, lerp(y.y, o.y, smooth(0, .4, y.ou)), o.z, o.h, 0, 0, t); oturCiz(bis.kisi, y.ou, t, y.sg, yan, sigara); } else sigara.gizle(); if (!zorla && jk && (hal === 'bin' || hal === 'yaya')) bis.kisi.jest(jk, js + birikim);
    if (!zorla && !arac.uzakta) toros.ciz(gorA); if (ar) aractaCiz(bis.kisi, toros, gorA.ag, t, koltuk ? YOLCU : sofor(gorA, gorA.vitT, gorA.gaz), hal === 'toros' ? null : koltuk ? kapida() : y, koltuk);
    if (window.__kam && !zorla) window.__kam(cam);
    // gölge ışığı oyuncuyu izler (doku adımına oturtulur)
    const o = duz.acik ? duz.hedef : og, S = U.uSun.value, tx = 2 * KAL[q].gy / sun.shadow.mapSize.x; sx.set(S.z, 0, -S.x).normalize(); sy.crossVectors(S, sx).normalize(); const fw = cam.getWorldDirection(sr3), il = duz.acik ? 0 : KAL[q].gy * .486; let X = o.x + fw.x * il, Y = o.y, Z = o.z + fw.z * il; const pa = X * sx.x + Y * sx.y + Z * sx.z, pb = X * sy.x + Y * sy.y + Z * sy.z, da = Math.round(pa / tx) * tx - pa, db = Math.round(pb / tx) * tx - pb; X += sx.x * da + sy.x * db; Y += sx.y * da + sy.y * db; Z += sx.z * da + sy.z * db; sun.target.position.set(X, Y, Z); sun.position.set(X + S.x * 220, Y + S.y * 220, Z + S.z * 220);
    sky.position.copy(cam.position); const c = cam.position; gorus.guncelle(cam); yollar.guncelle(c.x, c.z); arazi.update(c.x, c.z, KAL[q].R); agac.update(c.x, c.y, c.z, KAL[q].vis, zorla); if (ot.m.visible) ot.update(o.x, o.y, o.z, zorla); esya.update(t, o.x, o.z, zorla ? null : clamp(birikim / ADIM, 0, 1), c.x, c.z); meydan.guv.ciz(c, clamp(birikim / ADIM, 0, 1), zorla ? t : null); bina.yakin.uzaklik = KAL[q].ev; bina.yakin.update(c.x, c.z);
    if (gece.acik) { if (geceNo !== esya.isikNo) { geceNo = esya.isikNo; gece.kur(esya.isiklar()); } gece.ciz(o.x, o.z, zorla ? [] : farlar(p), fener(t)); }
    if (goog.tiles) { const a = goog.update(og.x, og.y, og.z, t); if (goog.ok && $('gatif').textContent === '') gorun(); if (goog.ok) $('gatif').textContent = 'Zemin: Google Maps' + (a ? ' | ' + a : '') + (bina.grp.visible ? ' · Binalar: OpenStreetMap' : ''); }
    ren.render(scene, cam); // gölge her kare yenilenir: kare atlanırsa hareketli karakter kendi eski gölgesinin içinden geçer ve titrer
  }
  /* oyun karesi: geçen süre yalnızca kaç sabit adım atılacağını belirler */
  let son = performance.now(), tSon = 0, fpsT = 0, fpsN = 0;
  function oyunKaresi() {
    araDeger(birikim / ADIM); const t = Math.max(tSon, (adimNo - 1) * ADIM + birikim), dt = t - tSon; tSon = t;
    if (oyun) { cev.sofor = arabada() && !koltuk; cev.icimde = arabada(); cev.ilerle(t, dt, ben()); if (cev.icimde && arac.uzakta) gorA = { ...alA(), ag: gorA.ag }; } // başkası sürerken araba her karede ilerler
    if (duz.acik) duz.kamera(dt, cam); else if (oyun) kamera(dt); else { const a = 2.5 + Math.sin(t * .05) * .35, R = 7.2; cam.position.set(gor.x + Math.sin(gor.h + a) * R, gor.y + 1.75, gor.z + Math.cos(gor.h + a) * R); cam.up.set(0, 1, 0); cam.lookAt(gor.x, gor.y + 1.25, gor.z); }
    if (oyun) cev.ciz(t, ben(), cam, !duz.acik && !acik(), km !== 2); ciz(t, gor);
  }
  let agirKare = 0;
  // sağ üstte kare hızı (yarım saniyelik ortalama) ve ping; menüden kapatılır
  let gosN = 0, gosT = 0, pingT = 0, fpsAcik = kal('fps') !== '0'; const [fpsY, pingY] = $('fps').children; $('fps').hidden = !fpsAcik; $('fpsac').checked = fpsAcik; $('fpsac').onchange = () => { fpsAcik = $('fpsac').checked; kal('fps', fpsAcik ? '1' : '0'); $('fps').hidden = !fpsAcik; gosN = gosT = 0; };
  const fpsSay = (ms: number) => { gosN++; const d = ms - gosT; if (d < 500) return; if (gosT && d < 2000) { fpsY.textContent = Math.round(gosN * 1000 / d) + ' fps'; pingY.textContent = (cev.ping ?? '–') + ' ms'; } gosN = 0; gosT = ms; };
  function kare(ms: number) {
    if (oyun && fpsAcik) fpsSay(ms); if (oyun && ms - pingT > 2000) { pingT = ms; cev.pingOlc(); } // ping, öteki oyuncuların yerini hesaplamakta da kullanılır
    if (boyBekle) { boyBekle = false; if (oto && otk.duzey !== q) { kaliteSec(otk.duzey, true); kal('otoduzey2', otk.duzey); } else boyut(); }
    const ham = Math.max(0, ms - son) / 1000; son = ms; birikim += Math.min(.1, ham); while (birikim >= ADIM) { adimAt(); birikim -= ADIM; } oyunKaresi();
    // kare hızı düşükse çözünürlüğü kademeli ayarla; takılma ve arka plan sayılmaz
    if (!oyun || document.hidden || duz.acik || acik()) { fpsT = fpsN = agirKare = 0; return; }
    if (Math.abs(ham - 1) < .04) { fpsT = fpsN = agirKare = 0; return; } // pencere arkada kalınca tarayıcı saniyede tek kare verir; cihazın yavaşlığı değildir
    // tek tük takılma sayılmaz; art arda çok uzun kareler ise cihazın hiç yetişemediğini gösterir
    if (ham > .25) { if (++agirKare < 5) return; agirKare = 0; ses.olc(4); if (oto && otk.olc(4, true, false)) boyBekle = true; fpsT = fpsN = 0; return; } agirKare = 0;
    fpsT += ham; fpsN++; if (fpsT > 2.5) { const f = fpsN / fpsT; ses.olc(f); fpsT = fpsN = 0; if (oto && otk.olc(f, coz.dar, coz.pr === 1) || coz.olc(f)) boyBekle = true; }
  }
  /* film: her kare yalnızca t'den kurulur */
  const fk = filmKur(D);
  window.renderAt = (t: number) => {
    if (!film) { film = true; bindir(); $('ipucu').hidden = true; $('etiketler').hidden = true; $('giris').hidden = $('hud').hidden = true; for (const s of stops) s.m.visible = false; bis.head.visible = bis.man.visible = true; coz.sifirla(); boyut(); }
    t = clamp(t, 0, SURE); fk.gunes(t, U.uSun.value); fk.kamera(t, cam); cam.updateMatrixWorld(); ciz(t, fk.poz(t), true);
  };
  // oyun çarşıdaki küçük meydanda başlar; meydan kaldırılmışsa parkın yanında. Toros'un yeri ayrıdır (toros.ts parkYeri)
  if (D.meydancik) sur.place(12.2, 31.5, 2.64); else sur.place(38, -124, .06); ch = sur.h; isikEk = (s, sk, fc) => { esya.gam.emissiveIntensity = gece.acik ? .55 : 0; su.uni.uFogC.value.copy(fc); su.uni.uFogD.value = s.fog; agac.light.uFogC.value.copy(fc); agac.light.uFogD.value = s.fog; agac.light.uAmb.value.copy(sk).multiplyScalar(s.amb * (gece.acik ? .5 : .9)); agac.light.uDir.value.setRGB(...s.sc).multiplyScalar(s.si * .42); ot.u.uL.value.copy(sk).multiplyScalar(s.amb).add(new T.Color().setRGB(...s.sc).multiplyScalar(s.si * .36)); }; saatSec('Öğle'); kaliteSec(q); siradaki(); await adim(96, 'Son kontroller'); esitle(); ren.compile(scene, cam); oyunKaresi(); await adim(100);
  $('sahne').style.background = '#000'; // yaprak kenarlarında tuval yarı saydam kalır: arkadan sayfanın açık rengi sızmasın
  $('yuk').hidden = true; $('hazir').hidden = false; if (document.activeElement !== $('ad')) $('basla').focus();
  $('basla').onclick = () => { const ad = adTemizle($('ad').value).slice(0, 16) || 'Bisikletli'; kal('ad', ad); cev.baglan(ad, ben()); oyun = true; $('giris').hidden = true; $('hud').hidden = false; $('basla').blur(); fareIste = true; fareAyar(); ses.start(); kamera(1, true); ui.toast(stops.length + ' durak seni bekliyor', 'Üstteki oku izle ya da canının istediği sokağa sap.', 5000); };
  if (+kal('atildi')) { atildiBak(+kal('atildi')); kal('atildi', null); }
  const yonetim = new Yonetim(cev.yonetimAg); cev.yonetimAc = parola => { kapat(); for (const k in K) K[k] = 0; $('yonetim').hidden = false; fareAyar(); yonetim.acildi(parola); }; setInterval(() => yonetim.ciz(), 1000);
  // gerçek Abana fotoğrafı gönderme: yalnız telefon ve tablette, çevrimiçiyken
  if (cev.acik && !cev.yerel && matchMedia('(pointer:coarse)').matches) { new FotoGonder(cev.fotoYolla); $('fotom').hidden = false; $('bfoto').onclick = () => { kapat(); for (const k in K) K[k] = 0; $('foto').hidden = false; fareAyar(); }; }
  // Toros park yerine döner; içindeki oyuncu olduğu yerde bisikletine geçer
  cev.trafik = esya.trafik;
  cev.torosGeldi = () => {
    if (!torosA.yer) return; const icinde = arac === torosA && (hal === 'toros' || hal === 'tbin' || hal === 'tin'), o = kisiYer(), x = o.x, z = o.z; if (icinde) { bindir(); sur.toRoad(x, z); } else if (hal === 'tgit' && arac === torosA) hal = 'yaya';
    cev.torosBosalt(); torosA.oynadi = false; torosA.kapi.fill(0); torosA.uzakta = ''; torosA.v = torosA.steer = 0; torosA.yerles(torosA.yer as any); if (icinde) kamera(1, true); ui.toast('Toros yerine döndü', icinde ? 'Yönetici arabayı park yerine aldı, bisikletindesin.' : 'Çelikbaş\'ın önünde seni bekliyor.', 3200);
  };
  cev.atildi = kalan => { kal('atildi', Date.now() + Math.min(kalan, 864e5)); location.reload(); };
  if (erken && !new URLSearchParams(location.search).has('film')) $('basla').click();
  // ?film: önizleme. Zaman gerçek saatten değil kare numarasından gelir (kare / 60)
  son = performance.now(); ren.setAnimationLoop(ms => { donuyor = !elle && !film; if (donuyor) kare(ms); });
  if (new URLSearchParams(location.search).has('film')) { let no = 0, oynat = !new URLSearchParams(location.search).has('dur'); const N = SURE * 60, git = (n: number) => { no = n; window.renderAt(no / 60); $('fsur').value = no / 60; $('fsay').textContent = (no / 60).toFixed(2).replace('.', ',') + ' sn'; }, dongu = () => { if (oynat) git(no >= N ? 0 : no + 1); requestAnimationFrame(dongu); }, dugme = () => $('foyna').textContent = oynat ? 'Durdur' : 'Oynat'; $('film').hidden = false; $('fsur').oninput = () => { oynat = false; dugme(); git(Math.round(+$('fsur').value * 60)); }; $('foyna').onclick = () => { oynat = !oynat; dugme(); }; dugme(); git(0); dongu(); }
  window.__oyun = { gece, emojiTus, jestTus, cal, sur, yaya, bis, get arac() { return arac; }, get toros() { return toros; }, torosA, garaj, isinla, get ag() { return ag; }, fTus, get hal() { return hal; }, get koltuk() { return koltuk; }, get kalite() { return { oto, q, pr: coz.pr, kart }; }, get gec() { return gec; }, D, K, cam, ren, stops, ui, saatSec, kaliteSec, goog, kamera, set km(v) { km = v; }, elle(v) { elle = v; }, adim(n = 1) { for (let i = 0; i < n; i++) adimAt(); birikim = 0; oyunKaresi(); }, duz, agac, bina, esya, yollar, cev, citler, meydan };
}
kur().catch(e => { console.error(e); $('yuk').hidden = false; $('yukm').textContent = location.protocol === 'file:' ? 'Oyun dosyadan doğrudan açılamaz. Klasördeki Baslat.bat dosyasına çift tıkla.' : 'Oyun yüklenemedi: ' + e.message; });

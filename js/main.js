import * as T from 'three';
import { clamp, lerp } from './geo.js';
import { loadData, buildTerrain, buildRoads, buildSky, buildWater } from './dunya.js';
import { buildBuildings } from './binalar.js';
import { buildTrees, buildGrass } from './doga.js';
import { buildProps, at, merge, Cy } from './esya.js';
import { buildBike, Ride } from './bisiklet.js';
import { Arayuz } from './arayuz.js';
import { Ses } from './ses.js';
import { Google3D, svUrl, svEmbed } from './google.js';
import { setAniso } from './tex.js';
const $ = i => document.getElementById(i), kal = (k, v) => { try { return v === undefined ? localStorage.getItem('abana.' + k) : v === null ? localStorage.removeItem('abana.' + k) : localStorage.setItem('abana.' + k, v); } catch { return null; } };
const nefes = () => new Promise(r => setTimeout(r, 0)), adim = async (p, m) => { $('cubuk').firstChild.style.width = p + '%'; if (m) $('yukm').textContent = m; await nefes(); };

/* Duraklar: konumlar OSM'den gelir */
const DURAK = [
  ['Atatürk Heykeli', 'Belediye önü, ilçenin merkezi.'], ['Hasan Doğan Parkı', 'Meydandan sahile inen park.'], ['Sahil Yeni Cami', 'Sahile bir sokak mesafede.'], ['Abana Tarihi Hamamı', 'Çarşının üst yanındaki tarihi hamam.'],
  ['Abana Evi', 'Yamaçtaki ahşap konak.'], ['Harmason Köprüsü', 'Ezine Çayı üzerindeki ana geçiş.'], ['Harmason Camii', '1846 yapımı cami.'], ['Harmason Plajı', 'Çayın batısındaki uzun çakıl sahil.'],
  ['Abana Plajı', 'Dalgakıranların arasındaki ilçe plajı.'], ['Abana Limanı', 'Balıkçı tekneleri ve mendirek.'], ['Abana Kent Ormanı', 'Tepeden denize bakan orman.'], ['Hacıveli Plajı', 'Doğudaki sakin koy.'],
];
const SAAT = {
  Sabah: { sun: [.86, .34, .30], sc: [1, .80, .58], si: 3.3, zen: [.16, .34, .62], hor: [.74, .76, .76], cld: [1.08, .98, .90], amb: .62, fog: .00023, ex: .80, cov: .50 },
  Öğle: { sun: [.42, .80, .46], sc: [1, .95, .86], si: 3.9, zen: [.10, .29, .66], hor: [.60, .75, .87], cld: [1.12, 1.12, 1.13], amb: .72, fog: .00016, ex: .74, cov: .52 },
  'Gün batımı': { sun: [-.90, .13, -.36], sc: [1, .50, .22], si: 3.6, zen: [.16, .23, .47], hor: [.98, .58, .36], cld: [1.2, .72, .52], amb: .60, fog: .00026, ex: 1.0, cov: .46 },
};

async function kur() {
  let ren; try { ren = new T.WebGLRenderer({ canvas: $('sahne'), antialias: true, powerPreference: 'high-performance' }); } catch { $('yukm').textContent = 'Bu tarayıcıda WebGL açılamadı. Güncel bir Chrome, Edge veya Firefox dene; donanım hızlandırma da açık olmalı.'; return; }
  ren.outputColorSpace = T.SRGBColorSpace; ren.toneMapping = T.ACESFilmicToneMapping; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; setAniso(Math.min(8, ren.capabilities.getMaxAnisotropy()));
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(62, 1, .12, 16000), U = { uSun: { value: new T.Vector3(0, 1, 0) }, uZen: { value: new T.Color }, uHor: { value: new T.Color }, uSunC: { value: new T.Color }, uCld: { value: new T.Color }, uT: { value: 0 }, uCov: { value: .5 } };
  await adim(4, 'Sokaklar yükleniyor'); const D = await loadData(p => { $('cubuk').firstChild.style.width = 4 + p * 26 + '%'; });
  document.fonts?.load?.('600 27px "Barlow Condensed"').catch(() => 0); await Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1200))]);
  await adim(34, 'Arazi kuruluyor'); const arazi = buildTerrain(scene, D), sky = buildSky(scene, U), su = buildWater(scene, D, U);
  await adim(48, 'Yollar döşeniyor'); const yollar = buildRoads(scene, D);
  await adim(60, 'Binalar örülüyor'); const bina = buildBuildings(scene, D);
  await adim(72, 'Ağaçlar dikiliyor'); const agac = buildTrees(scene, D, ren, U), ot = buildGrass(scene, D, U);
  await adim(86, 'Sahil hazırlanıyor'); const esya = buildProps(scene, D, U, bina);
  const bis = buildBike(scene), sur = new Ride(D, agac), ses = new Ses(), goog = new Google3D(scene, cam, ren, D);
  // ışık
  const hem = new T.HemisphereLight(0xffffff, 0x5a6042, 1), sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.bias = -.00012; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 40, far: 380 }); scene.add(hem, sun, sun.target); scene.fog = new T.FogExp2(0xffffff, .0002);
  const pm = new T.PMREMGenerator(ren), es = new T.Scene(), ed = new T.Mesh(sky.geometry, sky.material); es.add(ed); let env = null, saat = 'Öğle';
  function saatSec(n) {
    saat = n; const s = SAAT[n]; U.uSun.value.set(...s.sun).normalize(); U.uZen.value.setRGB(...s.zen); U.uHor.value.setRGB(...s.hor); U.uSunC.value.setRGB(...s.sc); U.uCld.value.setRGB(...s.cld); U.uCov.value = s.cov; sun.color.setRGB(...s.sc); sun.intensity = s.si; const sk = new T.Color().setRGB(...s.zen).lerp(U.uHor.value, .78); hem.color.copy(sk); hem.groundColor.setRGB(.42, .40, .30); hem.intensity = s.amb * 1.5; ren.toneMappingExposure = s.ex;
    const fc = U.uHor.value.clone().multiplyScalar(.97); scene.fog.color.copy(fc); scene.fog.density = s.fog; su.uni.uFogC.value.copy(fc); su.uni.uFogD.value = s.fog; agac.light.uFogC.value.copy(fc); agac.light.uFogD.value = s.fog; agac.light.uAmb.value.copy(sk).multiplyScalar(s.amb * .9); agac.light.uDir.value.setRGB(...s.sc).multiplyScalar(s.si * .42); ot.u.uL.value.copy(sk).multiplyScalar(s.amb).add(new T.Color().setRGB(...s.sc).multiplyScalar(s.si * .36));
    env?.dispose(); env = pm.fromScene(es, 0, 1, 20000); scene.environment = env.texture; scene.environmentIntensity = s.amb * .62; $('bsaat').textContent = n;
  }
  // kalite
  let q = +(kal('kalite') ?? 1), pr = 1; const KAL = [{ pr: .8, sh: 1024, R: 260, den: .55, vis: 2200, ot: false }, { pr: 1, sh: 2048, R: 480, den: 1, vis: 4200, ot: true }, { pr: 1.75, sh: 4096, R: 900, den: 1, vis: 9000, ot: true }];
  const boyut = () => { const w = innerWidth, h = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, KAL[q].pr) * pr); ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  function kaliteSec(n) { q = n; kal('kalite', n); pr = 1; sun.shadow.mapSize.set(KAL[n].sh, KAL[n].sh); sun.shadow.map?.dispose(); sun.shadow.map = null; agac.density = KAL[n].den; ot.m.visible = KAL[n].ot && !goog.tiles; for (const b of $('kalite').children) b.classList.toggle('sec', +b.dataset.q === n); boyut(); }
  addEventListener('resize', boyut);

  // duraklar
  const stops = []; for (const [n, a] of DURAK) { let p = D.pois.find(o => o.n === n); if (!p) { const r = D.roads.find(r => r.n === n); if (r) { const k = r.y ? r.y.map((v, i) => v == null ? -1 : i).filter(i => i >= 0) : [r.p.length >> 2], i = k[k.length >> 1]; p = { x: r.p[i * 2], z: r.p[i * 2 + 1] }; } } if (!p) continue; let w = null; for (const R of [30, 90, 250, 700]) if (w = D.roadIdx.near(p.x, p.z, R, r => r.r.w >= 2.2)) break; stops.push({ n, a, x: w ? w.x : p.x, z: w ? w.z : p.z, dx: w?.dx, dz: w?.dz, w: w?.ref.r.w || 5 }); }
  const once = new Set((kal('durak') || '').split('|')); stops.forEach(s => s.ok = once.has(s.n));
  const halkaM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uT: U.uT }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float uT;void main(){float a=pow(1.-u.y,2.)*(.55+.25*sin(uT*3.+u.y*9.));gl_FragColor=vec4(.95,.08,.10,a);\n#include <colorspace_fragment>\n}' }), halkaG = new T.CylinderGeometry(3, 3, 3.4, 40, 1, true).translate(0, 1.7, 0); stops.forEach(s => { const m = s.m = new T.Mesh(halkaG, halkaM); m.position.set(s.x, D.surface(s.x, s.z), s.z); m.renderOrder = 3; m.visible = !s.ok; scene.add(m); });
  const ui = new Arayuz(D, stops); const siradaki = () => { let b = null, bd = 1e12; for (const s of stops) if (!s.ok) { const d = (s.x - sur.x) ** 2 + (s.z - sur.z) ** 2; if (d < bd) { bd = d; b = s; } } ui.hedef = b; ui.liste(); };

  /* girdi */
  const K = {}, KM = { KeyW: 'git', ArrowUp: 'git', KeyS: 'fren', ArrowDown: 'fren', KeyA: 'sol', ArrowLeft: 'sol', KeyD: 'sag', ArrowRight: 'sag', Space: 'el', ShiftLeft: 'hiz', ShiftRight: 'hiz' };
  let oyun = false, km = 0, oy = 0, op = 0, ot0 = 9, mesaj = 0; const KAM = ['Arkadan', 'Yandan', 'Gözünden', 'Kuşbakışı'];
  const acik = () => !$('harita').hidden || !$('menu').hidden, kapat = () => { $('harita').hidden = $('menu').hidden = true; }, haritaAc = () => { if (!$('harita').hidden) return kapat(); kapat(); $('harita').hidden = false; ui.ac(sur); }, menuAc = () => { if (acik()) return kapat(); $('menu').hidden = false; $('svl').href = svUrl(sur.x, sur.z, sur.h); ui.liste(); };
  const kam = () => { km = (km + 1) % KAM.length; oy = op = 0; ui.toast(KAM[km], '', 900); }, sesD = () => { ses.set(!ses.on); $('bses').textContent = ses.on ? 'Ses açık' : 'Ses kapalı'; }, saatD = () => { const k = Object.keys(SAAT); saatSec(k[(k.indexOf(saat) + 1) % k.length]); };
  // Street View
  const yerel = /^(localhost|127\.|\[::1\])/.test(location.hostname); $('gk').hidden = !yerel; let svx = 1e9, svz = 1e9, svt = 0; const svAc = () => { if (!$('sv').hidden) { $('sv').hidden = true; $('svf').src = 'about:blank'; return; } const k = yerel && kal('anahtar'); if (k) { $('sv').hidden = false; svx = 1e9; } else { const w = window.open(svUrl(sur.x, sur.z, sur.h), '_blank'); if (w) w.opener = null; else menuAc(); } };
  const g3dAc = async () => {
    const d = $('gdurum'); if (goog.tiles) { goog.close(); d.textContent = 'Google 3D kapatıldı.'; } else { const k = kal('anahtar'); if (!yerel || !k) { ui.toast('Google 3D için anahtar gerekli', 'Menüdeki Google anahtarı bölümünden ekleyebilirsin.'); return; } d.textContent = 'Google 3D bağlanıyor'; try { await goog.open(k, () => { goog.close(); gorun(); d.textContent = 'Google 3D açılamadı. Anahtarın Map Tiles API yetkisini ve faturalandırmasını kontrol et.'; ui.toast('Google 3D açılamadı', 'Anahtarı ve Map Tiles API yetkisini kontrol et. Oyun kendi haritasıyla sürüyor.'); }); } catch (e) { goog.close(); d.textContent = 'Google 3D yüklenemedi: ' + e.message; } } gorun();
  };
  function gorun() { const g = !!(goog.tiles && goog.ok); for (const o of [arazi.grp, yollar, su.sea, su.riv, agac.grp, esya.grp]) o.visible = !g; bina.grp.visible = !g || $('osmb').checked; ot.m.visible = !g && KAL[q].ot; $('g3d').textContent = goog.tiles ? "Google 3D'yi kapat" : "Google 3D'yi aç"; $('gatif').textContent = ''; }
  $('kaydet').onclick = () => { const v = $('anahtar').value.trim(); if (!v) return; kal('anahtar', v); $('anahtar').value = ''; $('gdurum').textContent = 'Anahtar kaydedildi.'; }; $('sil').onclick = () => { kal('anahtar', null); goog.close(); gorun(); $('gdurum').textContent = 'Anahtar silindi.'; }; $('g3d').onclick = g3dAc; $('osmb').onchange = gorun; $('svk').onclick = svAc;
  const yola = () => { sur.toRoad(sur.x, sur.z); kamera(1, true); };
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (KM[e.code]) { K[KM[e.code]] = 1; if (oyun) e.preventDefault(); if (e.target.tagName === 'BUTTON' && oyun) e.target.blur(); return; } if (e.repeat || !oyun || e.ctrlKey || e.metaKey) return; const f = { KeyC: kam, KeyM: haritaAc, KeyT: saatD, KeyN: sesD, KeyB: () => ses.zil(), KeyR: yola, KeyV: svAc, KeyG: g3dAc, Escape: menuAc }[e.code]; f?.(); }); addEventListener('keyup', e => { if (KM[e.code]) K[KM[e.code]] = 0; }); addEventListener('blur', () => { for (const k in K) K[k] = 0; });
  for (const b of $('dokun').querySelectorAll('button')) { b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); K[b.dataset.k] = 1; }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => K[b.dataset.k] = 0; }
  const cv = $('sahne'); let sr = null; cv.onpointerdown = e => { sr = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!sr) return; oy -= (e.clientX - sr[0]) * .005; op = clamp(op + (e.clientY - sr[1]) * .004, -.5, 1.1); sr = [e.clientX, e.clientY]; ot0 = 0; }; cv.onpointerup = cv.onpointercancel = () => sr = null; let zoom = 1; cv.addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom * Math.exp(e.deltaY * .001), .55, 3); }, { passive: false });
  $('bkam').onclick = kam; $('bsaat').onclick = saatD; $('bses').onclick = sesD; $('bmenu').onclick = menuAc; $('mini').onclick = haritaAc; document.querySelectorAll('[data-kapat]').forEach(b => b.onclick = kapat); $('kalite').onclick = e => { if (e.target.dataset.q) kaliteSec(+e.target.dataset.q); };
  $('duraklar').onclick = e => { const i = e.target.dataset.i; if (i == null) return; ui.hedef = stops[i]; ui.liste(); kapat(); ui.toast(stops[i].n, 'Hedef olarak seçildi.', 2200); };
  let bs = null; const bc = $('buyuk'); bc.onpointerdown = e => { bs = { x: e.clientX, y: e.clientY, m: 0 }; bc.setPointerCapture(e.pointerId); }; bc.onpointermove = e => { if (!bs) return; const d = bc.width / bc.clientWidth, dx = e.clientX - bs.x, dy = e.clientY - bs.y; bs.m += Math.abs(dx) + Math.abs(dy); if (bs.m > 6) { ui.view.x += dx * d; ui.view.y += dy * d; } bs.x = e.clientX; bs.y = e.clientY; ui.buyuk(sur); }; bc.onpointerup = e => { if (bs && bs.m <= 6) { const [x, z] = ui.dunya(e); if (sur.toRoad(x, z)) { kapat(); kamera(1, true); } else ui.toast('Burada yol yok', 'Kıyıya veya bir sokağa daha yakın bir yer seç.'); } bs = null; }; bc.addEventListener('wheel', e => { e.preventDefault(); const v = ui.view, b = bc.getBoundingClientRect(), d = bc.width / b.width, X = (e.clientX - b.left) * d, Y = (e.clientY - b.top) * d, k = clamp(v.k * Math.exp(-e.deltaY * .0012), bc.width / ui.map.c.width, 9); v.x = X - (X - v.x) * k / v.k; v.y = Y - (Y - v.y) * k / v.k; v.k = k; ui.buyuk(sur); }, { passive: false });

  /* kamera */
  const cp = new T.Vector3, cl = new T.Vector3, w1 = new T.Vector3, w2 = new T.Vector3; let ch = 0, fov = 62;
  function kamera(dt, snap) {
    const s = sur, v = Math.abs(s.v); ot0 += dt; if (ot0 > 1.6 && v > 1) { oy *= Math.exp(-dt * 2.5); op *= Math.exp(-dt * 2.5); } const dh = Math.atan2(Math.sin(s.h - ch), Math.cos(s.h - ch)); ch = snap ? s.h : ch + dh * (1 - Math.exp(-dt * 3.4)); let F = 60 + v * .75; bis.head.visible = true; bis.man.visible = true;
    if (km === 2) { const h = s.h, a = h + oy; w1.set(s.x + Math.sin(h) * .12, s.y + 1.72, s.z + Math.cos(h) * .12); w1.x += Math.cos(h) * -Math.sin(s.lean) * 1.6; w1.z += -Math.sin(h) * -Math.sin(s.lean) * 1.6; w2.set(w1.x + Math.sin(a + s.steer * .5) * 10, w1.y - 2.3 - op * 8 + Math.sin(s.pitch) * 9, w1.z + Math.cos(a + s.steer * .5) * 10); cp.copy(w1); cl.copy(w2); F = 74; bis.head.visible = false; }
    else {
      const R = (km === 3 ? 26 : km === 1 ? 4.0 : 4.1 + v * .11) * zoom, a = ch + oy + (km === 1 ? 1.75 : Math.PI), el = (km === 3 ? .78 : km === 1 ? .16 : .27) + op, hy = km === 3 ? 0 : 1.12;
      w1.set(s.x + Math.sin(a) * Math.cos(el) * R, s.y + hy + Math.sin(el) * R, s.z + Math.cos(a) * Math.cos(el) * R);
      for (let i = 1; i <= 8; i++) { const t = i / 8, x = lerp(s.x, w1.x, t), z = lerp(s.z, w1.z, t), y = lerp(s.y + 1.3, w1.y, t), b = D.bIdx.at(x, z); if (b && y < (b.ry || b.top) + .2) { const k = Math.max(.24, (i - 1.3) / 8); w1.set(lerp(s.x, w1.x, k), lerp(s.y + 1.6, w1.y, k) + .35, lerp(s.z, w1.z, k)); break; } }
      w1.y = Math.max(w1.y, D.G.at(w1.x, w1.z) + .45, .6); w2.set(s.x + Math.sin(s.h) * (km ? 0 : 1.6 + v * .12), s.y + 1.18 + (km ? 0 : Math.sin(s.pitch) * 1.2), s.z + Math.cos(s.h) * (km ? 0 : 1.6 + v * .12)); if (snap) { cp.copy(w1); cl.copy(w2); } else { cp.lerp(w1, 1 - Math.exp(-dt * 9)); cl.lerp(w2, 1 - Math.exp(-dt * 12)); }
    }
    cam.position.copy(cp); cam.up.set(km === 2 ? -Math.cos(s.h) * Math.sin(s.lean) * .6 : 0, 1, km === 2 ? Math.sin(s.h) * Math.sin(s.lean) * .6 : 0); cam.lookAt(cl); fov = lerp(fov, F, 1 - Math.exp(-dt * 3)); if (Math.abs(cam.fov - fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }

  /* döngü */
  const inp = { go: 0, brake: 0, steer: 0, sprint: 0, back: 0 }; let son = performance.now(), t = 0, fpsT = 0, fpsN = 0, dur = 0; const sr3 = new T.Vector3, sx = new T.Vector3, sy = new T.Vector3;
  function kare(ms, sabit) {
    const dt = sabit ?? Math.min(.05, (ms - son) / 1000 || .016), ham = (ms - son) / 1000; son = ms; t += dt; U.uT.value = t;
    if (oyun && !acik()) {
      inp.go = K.git ? 1 : 0; inp.brake = K.fren || K.el ? 1 : 0; inp.back = !!K.fren && !K.git; inp.sprint = !!K.hiz; inp.steer = lerp(inp.steer, (K.sol ? 1 : 0) - (K.sag ? 1 : 0), 1 - Math.exp(-dt * 10));
      let ev = {}; const n = dt > .02 ? 2 : 1; for (let i = 0; i < n; i++) { const e = sur.step(dt / n, inp); for (const k in e) ev[k] ||= e[k]; }
      mesaj -= dt; if (ev.hit) ses.carp(); if (mesaj < 0) { if (ev.sea) { mesaj = 5; ui.toast('Karadeniz’e bisikletle girilmez', 'Geri dönmek için S, yola dönmek için R.', 2600); } else if (ev.edge) { mesaj = 5; ui.toast('Haritanın sonu', 'Yol oyunda buraya kadar. R ile yola dönebilirsin.', 2600); } }
      ses.update(dt, sur, Math.max(0, -210 - sur.z) < 0 ? 0 : Math.max(0, sur.z + 230), ev.rough || 0); ui.hud(sur, dt); $('bmenu').hidden = false;
      for (const s of stops) if (!s.ok && Math.hypot(s.x - sur.x, s.z - sur.z) < 7) { s.ok = true; s.m.visible = false; kal('durak', stops.filter(q => q.ok).map(q => q.n).join('|')); ses.bul(); const left = stops.filter(q => !q.ok).length; siradaki(); ui.toast(s.n, left ? s.a : 'Son durak buydu. Abana turunu tamamladın!', left ? 5200 : 9000); }
      if (!$('sv').hidden && (svt -= dt) < 0 && Math.hypot(sur.x - svx, sur.z - svz) > 25) { svt = 5; svx = sur.x; svz = sur.z; const k = kal('anahtar'); if (k) $('svf').src = svEmbed(k, sur.x, sur.z, sur.h); }
    }
    dur = Math.abs(sur.v) < .15 ? dur + dt : 0; bis.root.position.set(sur.x, sur.y, sur.z); bis.root.rotation.set(-sur.pitch, sur.h, 0); bis.lean.rotation.z = -sur.lean + (dur > .4 ? -.07 : 0); bis.pose(sur.crank, sur.steer, sur.wheel, sur.pedaling ? sur.effort : 0, t, dur > .4);
    if (oyun) kamera(dt); else { const a = 2.5 + Math.sin(t * .05) * .35, R = 7.2; cam.position.set(sur.x + Math.sin(sur.h + a) * R, sur.y + 1.75, sur.z + Math.cos(sur.h + a) * R); cam.up.set(0, 1, 0); cam.lookAt(sur.x, sur.y + 1.25, sur.z); }
    if (window.__kam) window.__kam(cam);
    // gölge ışığı oyuncuyu izler (doku adımına oturtulur)
    const S = U.uSun.value, tx = 140 / sun.shadow.mapSize.x; sx.set(S.z, 0, -S.x).normalize(); sy.crossVectors(S, sx).normalize(); const fw = cam.getWorldDirection(sr3); let X = sur.x + fw.x * 34, Y = sur.y, Z = sur.z + fw.z * 34; const pa = X * sx.x + Y * sx.y + Z * sx.z, pb = X * sy.x + Y * sy.y + Z * sy.z, da = Math.round(pa / tx) * tx - pa, db = Math.round(pb / tx) * tx - pb; X += sx.x * da + sy.x * db; Y += sx.y * da + sy.y * db; Z += sx.z * da + sy.z * db; sun.target.position.set(X, Y, Z); sun.position.set(X + S.x * 220, Y + S.y * 220, Z + S.z * 220);
    sky.position.copy(cam.position); const c = cam.position; arazi.update(c.x, c.z, KAL[q].R); agac.update(c.x, c.y, c.z, KAL[q].vis); if (ot.m.visible) ot.update(sur.x, sur.y, sur.z); esya.update(dt, t, sur.x, sur.z);
    if (goog.tiles) { const was = goog.ok, a = goog.update(sur.x, sur.y, sur.z, t); if (goog.ok && $('gatif').textContent === '') gorun(); if (goog.ok) $('gatif').textContent = 'Zemin: Google Maps' + (a ? ' | ' + a : '') + (bina.grp.visible ? ' · Binalar: OpenStreetMap' : ''); }
    ren.render(scene, cam);
    // çok yavaşsa çözünürlüğü kademeli düşür
    fpsT += ham; fpsN++; if (fpsT > 3) { const f = fpsN / fpsT; if (oyun && f < 27 && pr > .55 && !document.hidden && ham < .5) { pr *= .85; boyut(); } fpsT = fpsN = 0; }
  }
  const b0 = stops[0]; sur.h = Math.PI; sur.toRoad(b0 ? b0.x : 0, b0 ? b0.z + 45 : 0); ch = sur.h; saatSec('Öğle'); kaliteSec(q); siradaki(); await adim(96, 'Son kontroller'); ren.compile(scene, cam); kare(performance.now()); kare(performance.now()); await adim(100);
  $('yuk').hidden = true; $('hazir').hidden = false; $('basla').focus();
  $('basla').onclick = () => { oyun = true; $('giris').hidden = true; $('hud').hidden = false; $('basla').blur(); ses.start(); kamera(1, true); ui.toast(stops.length + ' durak seni bekliyor', 'Üstteki oku izle ya da canının istediği sokağa sap.', 5000); };
  let elle = false; ren.setAnimationLoop(ms => { if (!elle) kare(ms); });
  window.__oyun = { sur, D, K, cam, ren, stops, ui, saatSec, kaliteSec, goog, kamera, set km(v) { km = v; }, elle(v) { elle = v; }, adim(n = 1, d = 1 / 60) { for (let i = 0; i < n; i++) kare(performance.now(), d); } };
}
kur().catch(e => { console.error(e); $('yuk').hidden = false; $('yukm').textContent = location.protocol === 'file:' ? 'Oyun dosyadan doğrudan açılamaz. Klasördeki Baslat.bat dosyasına çift tıkla.' : 'Oyun yüklenemedi: ' + e.message; });

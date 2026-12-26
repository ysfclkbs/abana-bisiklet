import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const url = 'http://127.0.0.1:' + (process.argv[2] || '5186');
const tar = await chromium.launch({ headless: true, args: ['--disable-gpu', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
const hatalar = [];
async function sayfa() {
  const p = await tar.newPage({ viewport: { width: 820, height: 590 } });
  p.on('pageerror', e => { console.error(e); hatalar.push(e.message); });
  p.on('console', e => { if (e.type() === 'error') { console.error(e.text().slice(0, 360)); hatalar.push(e.text()); } });
  // Yalnız bu tarayıcıdaki yanıtı değiştir. Canlı oyuncu kaydı açma.
  await p.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'fonts.googleapis.com') return r.fulfill({ contentType: 'text/css', body: '' });
    if (u.origin !== url) return r.abort();
    if (u.pathname === '/src/firebase-ayar.ts')
      return r.fulfill({ contentType: 'text/javascript', body: 'export const AYAR = null;' });
    return r.continue();
  });
  return p;
}

async function oyun() {
  const p = await sayfa();
  const dosyalar = [];
  p.on('request', r => { if (r.url().includes('/ses/') && r.url().endsWith('.mp3')) dosyalar.push(r.url().split('/ses/')[1]); });
  await p.addInitScript(() => localStorage.setItem('abana.kalite','0'));
  await p.goto(url + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.__oyun && !document.getElementById('hazir').hidden, null, { timeout: 140000 });
  assert.equal(dosyalar.length, 0);
  await p.evaluate(async () => {
    const src = performance.getEntriesByType('resource').find(r => new URL(r.name).pathname === '/src/ses.ts').name;
    const { Ses } = await import(src);
    const baslat = Ses.prototype.start;
    Ses.prototype.start = function() {
      window.ses = this;
      return baslat.call(this);
    };
    window.__oyun.elle(true);
  });
  await p.locator('#basla').click();
  await p.waitForFunction(() => window.ses?.yuklenen === 47, null, {timeout:30000});
  assert.equal(dosyalar.length, 47);
  assert(dosyalar.slice(0,18).every(a => /^(adim\/|bisiklet\/zil)|lastik_/.test(a)));
  console.log('Başlangıçta 0, ilk grupta 18, toplam 47 MP3. Ses durumu', await p.evaluate(() => window.ses.c.state));
  const haller = await p.evaluate(() => {
    const o = window.__oyun, ses = window.ses;
    const sonuc = [];
    function yaz() {
      sonuc.push({ hal:o.hal, hiz:+(o.hal === 'toros' ? o.arac : o.hal === 'bin' ? o.sur : o.yaya).v.toFixed(2),
        dongu: [...ses.tekrar].filter(([,k]) => k.hedef>0).map(([ad]) => ad), secim:[...ses.sonSecim.keys()] });
    }
    o.K.git = 1; o.adim(32); o.cal(); yaz();
    o.K.git = 0; o.adim(5); yaz();
    o.fTus(); o.adim(195);
    // Park edilmiş otomobilin arkasında kalmadan yürüyüp koşmak için boş bir yön seç.
    const y = o.yaya;
    for (let i = 0; i < 24; i++) {
      const h = o.arac.h + Math.PI + i*Math.PI/12;
      let bos = true;
      for (let j = 1; j < 29; j++) {
        const x = y.x + .25*j*Math.sin(h), z = y.z + .25*j*Math.cos(h);
        if (!y.uygun(x,z) || Math.hypot(x-o.sur.x,z-o.sur.z) < .47) { bos = false; break; }
      }
      if (bos) { y.h = y.bak = h; break; }
    }
    o.K.git = 1; o.adim(72); yaz();
    o.K.hiz = 1; o.adim(65); yaz();
    o.K.hiz = o.K.git = 0;
    // Park yerinin konumundan bağımsız olarak sürücü kapısına geç.
    const q = o.arac.nokta(1.2, -.38);
    o.yaya.koy(q.x, q.z, o.arac.h);
    o.fTus(); o.adim(260); yaz();
    o.K.git = 1; o.adim(120); o.cal(); yaz();
    return sonuc;
  });
  console.log(JSON.stringify(haller));
  assert(haller[0].dongu.includes('bisiklet/zincir'));
  assert(haller[1].dongu.includes('bisiklet/disli'));
  assert(haller[2].hal === 'yaya' && haller[2].secim.includes('adim/yuru'));
  assert(haller[3].secim.includes('adim/kos'));
  assert(haller[5].hal === 'toros' && haller[5].dongu.includes('araba/lastik_yol'));
  await p.waitForTimeout(650);
  await p.close();
}

async function dinleme() {
  const p = await sayfa();
  const istekler = [];
  p.on('request', r => { if (r.url().endsWith('.mp3')) istekler.push(r.url()); });
  await p.goto(url + '/araclar/ses/dinle.html');
  await p.locator('[data-ad="bisiklet/zil"]').waitFor();
  assert.equal(istekler.length, 0);
  assert.equal(await p.locator('[data-ad]').count(), 48);
  for (const w of [375, 1280]) {
    await p.setViewportSize({ width:w, height:820 });
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await p.evaluate(async () => {
    const src = performance.getEntriesByType('resource').find(r => new URL(r.name).pathname === '/src/ses.ts').name;
    const { Ses, DONGULER } = await import(src);
    window.donguler = DONGULER;
    const baslat = Ses.prototype.start;
    Ses.prototype.start = function() {
      window.ses = this;
      return baslat.call(this);
    };
  });
  await p.locator('#motor').click();
  await p.waitForFunction(() => window.ses?.yuklenen === 47);
  await p.locator('#gaz').press('End');
  await p.locator('#devir').press('End');
  await p.locator('#ic').check();
  await p.waitForFunction(() => window.ses.ic && window.ses.tekrar.get('araba/devir_yuksek')?.hedef > 0);
  await p.locator('#dur').click();
  await p.locator('#arac').click();
  await p.waitForFunction(() => window.ses.tekrar.has('1/araba/gecis'));
  await p.locator('#park').check();
  await p.waitForFunction(() => window.ses.tekrar.has('1/araba/rolanti'));
  await p.locator('#konum').press('End');
  await p.waitForFunction(() => !window.ses.tekrar.size);
  await p.locator('#dur').click();
  const sayilar = await p.evaluate(async () => {
    const s = window.ses, bekle = ms => new Promise(r => setTimeout(r,ms));
    let sayi = 0, dongu = 0;
    for (const b of document.querySelectorAll('[data-ad]')) {
      b.click();
      while (b.disabled) await bekle(4);
      const ad = b.dataset.ad;
      if (!s.etkin.size) throw Error(ad+' başlamadı');
      sayi++;
      if (window.donguler[ad]) {
        const k = s.tekrar.get('dinle/'+ad);
        if (!k?.s.loop || k.s.loopStart !== .25 || Math.abs(k.s.loopEnd-.25-window.donguler[ad].sure) > .00001)
          throw Error('Döngü '+ad);
        b.click();
        while (b.disabled) await bekle(4);
        if (k.hedef !== 0) throw Error('Kapanmadı '+ad);
        dongu++;
      }
      s.dinlemeyiBitir();
    }
    return [sayi, dongu];
  });
  assert.deepEqual(sayilar,[48,15]);
  assert.equal(istekler.length,48);
  console.log('48 ayrı düğme, 15 döngü, gaz, devir, iç kamera ve durdurma geçti.');
  const sonuc = await p.evaluate(async () => {
    const s = window.ses, bekle = ms => new Promise(r => setTimeout(r,ms));
    const dogru = (v, ileti) => { if (!v) throw Error(ileti); };
    const kayit = ad => s.tekrar.get(ad);
    const arac = (no, d, v = 10, yan = -.8) => ({ no, d, v, yan });
    const hareket = [arac(12, 6), arac(7, 60), arac(21, 45), arac(8, 15), arac(11, 4, 0), arac(4, 14)];
    s.trafik(hareket);
    dogru(s.tekrar.size === 4 && !kayit('21/araba/gecis') && !kayit('7/araba/gecis'), 'En yakın dört araç');
    const g = kayit('12/araba/gecis'), idle = kayit('11/araba/rolanti');
    dogru(idle.hedef > 0 && idle.hedef < g.hedef/3, 'Duran araç');
    s.trafik([arac(12, 7, 7, .8), arac(11, 4), arac(7, 61)]);
    dogru(g === kayit('12/araba/gecis'), 'Aynı araç yeniden başlatıldı');
    await bekle(380);
    dogru(s.tekrar.size === 2 && g.p.pan.value > .6, 'Trafik geçişi ve yön');
    s.trafik([]);
    await bekle(380);
    dogru(s.etkin.size === 0, 'Trafik temizliği');
    for (const rpm of [850, 1260, 1450, 1700, 2520, 3190, 4090, 5500]) {
      s.motor(true, rpm, .6, 0, false);
      let toplam = 0;
      for (const [ad, k] of s.tekrar) {
        if (!k.hedef) continue;
        const oran = rpm/window.donguler[ad].devir;
        dogru(oran >= .6 && oran <= 1.7 && Math.abs(oran-k.oran)<.001, ad+' devir');
        toplam += k.hedef**2;
      }
      dogru(Math.abs(Math.sqrt(toplam)-(.28+.21*.6+.08*rpm/5500)) < .0003, 'Motor geçiş gücü');
    }
    s.motor(false, 0, 0, 0, false);
    for (const [rough, yol] of [[.08, 'asfalt'], [.5, 'parke'], [.88, 'toprak']]) {
      s.update(.016, { v: 7, pedaling: true }, 10, rough);
      dogru(kayit('bisiklet/lastik_'+yol).hedef > .1, yol);
    }
    s.update(.016, { v: 0, pedaling: false }, 0, 0);
    s.gece = true;
    s.martiT = 0;
    s.update(.016, { v: 0, pedaling: false }, 60, .08);
    dogru(kayit('cevre/gece') && !s.sonSecim.has('cevre/marti'), 'Gece');
    s.gece = false;
    s.martiT = 0;
    s.update(.016, { v: 0, pedaling: false }, 25, .08);
    dogru(s.sonSecim.has('cevre/marti') && s.martiT >= 6 && s.martiT <= 18, 'Martı');
    await bekle(330);
    dogru(![...s.tekrar.keys()].some(a=>a.startsWith('bisiklet/')), 'Duruşta lastik');
    s.dinlemeyiBitir();
    for (const [metot, d] of [['zil',170],['korna',450],['alkis',90]]) s[metot](() => ({d,yan:0}));
    dogru(!s.etkin.size, 'Uzaklık sınırı');
    let yer = { d: 1, yan: -1 };
    s.zil(() => yer);
    let k = [...s.etkin][0], ilk = k.g.gain.value, hz = k.f.frequency.value;
    dogru(k.p.pan.value < 0, 'Solda');
    yer = {d:92,yan:1};
    await bekle(240);
    dogru(k.p.pan.value > .7 && k.g.gain.value < ilk*.22 && k.f.frequency.value < hz/2, 'Uzak, sağda, boğuk');
    let max = 0;
    for (let i = 0; i < 140; i++) {
      const ad = i < 70 ? 'adim/yuru' : 'adim/kos', eski = s.sonSecim.get(ad);
      s.adim(i < 70 ? 2.49 : 2.5);
      dogru(eski !== s.sonSecim.get(ad), 'Aynı adım art arda');
      max = Math.max(max,s.etkin.size);
    }
    dogru(max === 24, '24 ses sınırı');
    for (const k of s.etkin) dogru(Math.abs(k.s.playbackRate.value-1) <= .04, 'Tek vuruş perdesi');
    await s.caySoyle(() => ({ d:1, yan:.4, oturan:true }));
    dogru(s.etkin.size === 24 && [...s.etkin].some(k=>k.oncelik===5), 'Çay önceliği');
    await bekle(2380);
    dogru(!s.etkin.size, 'Biten sesler temizlenmedi');
    await s.c.suspend();
    return { max, temizlendi: !s.etkin.size, ornekleme: s.c.sampleRate };
  });
  await p.locator('#motor').click();
  await p.waitForFunction(() => window.ses.c.state === 'running');
  console.log('Trafik, yüzeyler, devir, hareketli kaynak, 140 adım, çay ve yeniden açma geçti.', sonuc);
  await p.close();
  const bozuk = await sayfa();
  await bozuk.route('**/ses/bisiklet/zil.mp3', r => r.fulfill({contentType:'audio/mpeg',body:'bozuk'}));
  await bozuk.goto(url + '/araclar/ses/dinle.html');
  await bozuk.locator('#motor').click();
  await bozuk.waitForFunction(() => document.getElementById('durum').textContent.startsWith('46 / 47'));
  await bozuk.locator('[data-ad="araba/korna"]').click();
  await bozuk.locator('[data-ad="araba/korna"].play').waitFor();
  await bozuk.close();
  console.log('Bozuk zil kaydı diğer 46 sesi engellemedi.');
}

try {
  if (!process.argv.includes('--oyun')) await dinleme();
  if (!process.argv.includes('--dinle')) await oyun();
  assert.deepEqual(hatalar, []);
  console.log('Oyun konsolu temiz.');
} finally {
  await tar.close();
}

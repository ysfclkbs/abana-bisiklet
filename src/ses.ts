// Tamamı WebAudio ile üretilen sesler: dalga, rüzgâr, lastik, dişli, martı, zil
export class Ses {
  on = true; c?: AudioContext; m?: GainNode; [ses: string]: any;
  constructor() { this.on = true; }
  start() {
    if (this.c) return this.c.resume(); const C = window.AudioContext || (window as any).webkitAudioContext; if (!C) return; const c = this.c = new C(); this.m = c.createGain(); this.m.gain.value = this.on ? .8 : 0; const cp = c.createDynamicsCompressor(); this.m.connect(cp).connect(c.destination);
    const n = c.createBuffer(2, c.sampleRate * 6, c.sampleRate); for (let h = 0; h < 2; h++) { const d = n.getChannelData(h); let b0 = 0, b1 = 0, b2 = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b0 = .997 * b0 + w * .03; b1 = .97 * b1 + w * .07; b2 = .8 * b2 + w * .12; d[i] = (b0 + b1 + b2) * .8; } const f = c.sampleRate / 4 | 0; for (let i = 0; i < f; i++) d[i] = d[i] * i / f + d[d.length - f + i] * (1 - i / f); }
    this.n = n; const loop = (type, fr, q) => { const s = c.createBufferSource(); s.buffer = n; s.loop = true; s.loopEnd = 4.5; const f = c.createBiquadFilter(); f.type = type; f.frequency.value = fr; f.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(f).connect(g).connect(this.m); s.start(0, Math.random() * 3); return { f, g }; };
    this.sea = loop('lowpass', 700, .3); this.sea2 = loop('bandpass', 2300, .4); this.wind = loop('bandpass', 480, .5); this.tyre = loop('bandpass', 1500, .8); this.leaf = loop('highpass', 3800, .3); this.tick = 0; this.gull = 4; this.t = 0;
  }
  set(o) { this.on = o; if (this.m) this.m.gain.setTargetAtTime(o ? .8 : 0, this.c.currentTime, .1); }
  ping(fr: number, d: number, v: number, type = 'sine', to?: number) { const c = this.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type as OscillatorType; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(this.m); o.start(t); o.stop(t + d + .02); }
  zil() { for (const k of [0, 130]) setTimeout(() => { for (const [f, v, d] of [[2093, .16, 1.1], [4210, .08, .7], [5630, .045, .5]]) this.ping(f, d, v); }, k); }
  bul() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => { this.ping(f, .7, .13, 'triangle'); this.ping(f * 2, .4, .04); }, i * 95)); }
  // ayak sesi: kısa, boğuk bir hışırtı; koşarken daha sert
  adim(v: number) { const c = this.c; if (!c || !this.on || !this.n) return; const k = Math.min(1, v / 4), t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.n; f.type = 'bandpass'; f.frequency.value = 420 + k * 260 + Math.random() * 120; f.Q.value = .9; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16 + k * .22, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + .11); s.connect(f).connect(g).connect(this.m); s.start(t, Math.random() * 3); s.stop(t + .13); }
  // havalanan güvercin sürüsü: üst üste binen kanat çırpışları
  kanat(d: number) { const c = this.c; if (!c || !this.on || !this.n) return; const t0 = c.currentTime, k = .5 / (1 + d * .06); for (let i = 0; i < 5; i++) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = t0 + i * .13, w = .105 + i * .006; s.buffer = this.n; f.type = 'bandpass'; f.frequency.value = 700 + i * 190; f.Q.value = .8; g.gain.setValueAtTime(0, t); for (let j = 0; j < 14; j++) { const a = k * Math.exp(-j * .17); g.gain.linearRampToValueAtTime(a, t + j * w + .025); g.gain.linearRampToValueAtTime(a * .08, t + j * w + .085); } g.gain.linearRampToValueAtTime(0, t + 14 * w); s.connect(f).connect(g).connect(this.m); s.start(t, i * .7); s.stop(t + 14 * w + .02); } }
  // kapı: kısa, tok bir vuruş; ac: mandalın tıkırtısı
  kapiSes(ac: boolean) { if (ac) { this.ping(900, .03, .1, 'square', 500); this.ping(260, .06, .1, 'triangle', 160); } else { this.ping(105, .2, .5, 'triangle', 46); this.ping(430, .05, .14, 'square', 180); } }
  korna() { for (const f of [392, 494]) { const c = this.c; if (!c || !this.on) return; const o = c.createOscillator(), l = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; o.type = 'sawtooth'; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = 2100; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11, t + .015); g.gain.setValueAtTime(.11, t + .38); g.gain.linearRampToValueAtTime(0, t + .43); o.connect(l).connect(g).connect(this.m); o.start(t); o.stop(t + .45); } }
  mars() { for (let i = 0; i < 6; i++) setTimeout(() => this.ping(92 + i % 2 * 14, .1, .22, 'sawtooth', 70), i * 85); }
  // motor: dört silindirin ateşlemesi (devir/30 Hz) ve alt sesi; egzoz uğultusu gazla açılır
  motor(acik: boolean, devir: number, gaz: number, kayma: number, ic: boolean) {
    const c = this.c; if (!c) return; if (!this.mo) { if (!acik) return; const l = c.createBiquadFilter(), g = c.createGain(), os = [1, .5, 2.01].map((k, i) => { const o = c.createOscillator(), a = c.createGain(); o.type = i ? 'triangle' : 'sawtooth'; a.gain.value = [.5, .8, .16][i]; o.connect(a).connect(l); o.start(); return { o, k }; }); l.type = 'lowpass'; l.Q.value = .8; g.gain.value = 0; l.connect(g).connect(this.m); const s = c.createBufferSource(), f = c.createBiquadFilter(), sg = c.createGain(); s.buffer = this.n; s.loop = true; s.loopEnd = 4.5; f.type = 'bandpass'; f.frequency.value = 1150; f.Q.value = 5; sg.gain.value = 0; s.connect(f).connect(sg).connect(this.m); s.start(); this.mo = { l, g, os, sg }; }
    const T = c.currentTime, { l, g, os, sg } = this.mo, f = Math.max(18, devir / 30); for (const { o, k } of os) o.frequency.setTargetAtTime(f * k, T, .03); l.frequency.setTargetAtTime(170 + devir * .13 + gaz * 520, T, .06); g.gain.setTargetAtTime(acik && this.on ? (.07 + gaz * .09 + devir * .000012) * (ic ? .8 : 1) : 0, T, acik ? .06 : .12); sg.gain.setTargetAtTime(acik ? kayma * .5 : 0, T, .05);
  }
  // çay siparişi: public/ses/cay.mp3, kıraathanenin içinden gelir. d: ocağa uzaklık (m), yan: -1 sol … 1 sağ. Camın ardından geldiği için boğuk, salonda hafifçe yankılı;
  // uzaklaştıkça kısılır ama hiç kesilmez, haritadaki herkes duyar. Dosya açılamazsa bardakta dönen kaşık ve tabağa konan bardak
  private cayK?: Promise<AudioBuffer | null>;
  async caySoyle(d: number, yan: number) {
    const c = this.c; if (!c || !this.on || c.state !== 'running') return; const b = await (this.cayK ||= fetch('ses/cay.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(a => c.decodeAudioData(a)).catch(() => null)), k = Math.max(.14, 1.25 * 9 / (9 + Math.max(0, d - 6)));
    if (b) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner?.(), e = c.createDelay(.1), eg = c.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = Math.max(1500, 3200 - d * 14); f.Q.value = .4; g.gain.value = k; e.delayTime.value = .047; eg.gain.value = .3;
      s.connect(f).connect(g); f.connect(e).connect(eg).connect(g); eg.connect(e); if (p) { p.pan.value = Math.max(-.75, Math.min(.75, yan * .75)); g.connect(p).connect(this.m!); } else g.connect(this.m!); s.start(); s.onended = () => setTimeout(() => { eg.disconnect(); (p || g).disconnect(); }, 600); return;
    }
    const cin = (f: number, v: number, u0: number) => { for (const [q, a, u] of [[1, 1, 1], [2.32, .45, .6], [4.1, .2, .35]]) this.ping(f * q, u0 * u, v * a * k); };
    for (let i = 0; i < 7; i++) setTimeout(() => cin(i % 2 ? 2480 : 2790, .07 + (i % 3) * .015, .28), i * 150); setTimeout(() => cin(1720, .13, .5), 1250); setTimeout(() => cin(1980, .06, .3), 1330);
  }
  // çakmak: çarkın hışırtısı, ardından tık
  cakmak() { for (const k of [0, 45, 90]) setTimeout(() => this.ping(3100 - k * 6, .02, .05, 'square', 1500), k); setTimeout(() => this.ping(620, .05, .07, 'triangle', 300), 120); }
  carp() { this.ping(150, .22, .5, 'triangle', 48); this.ping(820, .07, .12, 'square', 210); }
  marti() { const n = 2 + Math.random() * 3 | 0; for (let i = 0; i < n; i++) setTimeout(() => this.ping(1250 + Math.random() * 200, .3, .028, 'sawtooth', 760), i * 260); }
  update(dt, r, seaD, rough) {
    if (!this.c || !this.on) return; this.t += dt; const T = this.c.currentTime, s = (g, v) => g.gain.setTargetAtTime(v, T, .12), near = Math.exp(-seaD / 130), w = .6 + .4 * Math.sin(this.t * .62) * Math.sin(this.t * .23 + 1), v = Math.abs(r.v);
    s(this.sea.g, near * w * .85); s(this.sea2.g, near * near * Math.pow(w, 3) * .32); s(this.wind.g, .03 + Math.min(.5, v * v * .0021)); this.wind.f.frequency.setTargetAtTime(340 + v * 46, T, .2); s(this.tyre.g, Math.min(.24, v * .016) * (.35 + rough * 1.1)); this.tyre.f.frequency.setTargetAtTime(700 + v * 90 - rough * 260, T, .1); s(this.leaf.g, (1 - near) * .035);
    if (!r.pedaling && v > .8) { this.tick += dt * v * 5.2; if (this.tick > 1) { this.tick %= 1; this.ping(3300, .018, .05, 'square'); } }
    this.gull -= dt; if (this.gull < 0) { this.gull = 5 + Math.random() * 11; if (near > .15) this.marti(); }
  }
}

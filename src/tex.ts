// Prosedürel dokular: dış dosya yok, hepsi tuvalde çizilir.
import * as T from 'three';
import { rng } from './geo';
let ANISO = 8; export const setAniso = v => ANISO = v;
export function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d', { willReadFrequently: true }), w, h); return c; }
export function tex(c, { srgb = true, rep = true, mip = true } = {}) {
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = ANISO; if (!mip) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; } return t;
}
// döşenebilir değer gürültüsü
function noiser(seed) {
  const r = rng(seed), P = new Float32Array(65536).map(() => r());
  const v = (x, y, n) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (p, s) => P[(((p % n) + n) % n) * 256 + (((s % n) + n) % n)]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  return (x, y, n, o = 4) => { let s = 0, k = .5, t = 0; for (let i = 0; i < o; i++) { s += v(x * n, y * n, n) * k; t += k; k *= .55; n *= 2; } return s / t; };
}
function pix(c, w, h, fn) { const d = c.getImageData(0, 0, w, h), D = d.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4, o = fn(x / w, y / h, D[k], D[k + 1], D[k + 2]); D[k] = o[0]; D[k + 1] = o[1]; D[k + 2] = o[2]; D[k + 3] = o[3] ?? 255; } c.putImageData(d, 0, 0); }
const rgb = (r, g, b) => `rgb(${r | 0},${g | 0},${b | 0})`;

export function groundTextures() {
  const S = 512, n1 = noiser(1), n2 = noiser(2), r = rng(5);
  const grass = canvas(S, S, c => {
    pix(c, S, S, (u, v) => { const a = n1(u, v, 8), b = n2(u, v, 32, 3); return [78 + a * 50 + b * 22, 104 + a * 42 + b * 30, 46 + a * 22 + b * 12]; });
    for (let i = 0; i < 9000; i++) { const x = r() * S, y = r() * S, g = r(); c.strokeStyle = `rgba(${70 + g * 100},${105 + g * 90},${40 + g * 45},.5)`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 6, y - 3 - r() * 7); c.stroke(); }
  });
  const pebble = canvas(S, S, c => { // Abana sahili: gri çakıl
    c.fillStyle = '#6c6a66'; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 6500; i++) { const x = r() * S, y = r() * S, q = 2 + r() * r() * 9, l = 96 + r() * 88, w = r() < .25 ? 14 : 3; for (const ox of [0, x < 12 ? S : -S]) for (const oy of [0, y < 12 ? S : -S]) { if (Math.abs(ox) && x > 12 && x < S - 12) continue; if (Math.abs(oy) && y > 12 && y < S - 12) continue; c.save(); c.translate(x + ox, y + oy); c.rotate(i); c.fillStyle = 'rgba(30,30,32,.55)'; c.beginPath(); c.ellipse(1.2, 1.6, q, q * .7, 0, 0, 7); c.fill(); c.fillStyle = rgb(l + w, l + w * .5, l); c.beginPath(); c.ellipse(0, 0, q, q * .7, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.ellipse(-q * .2, -q * .2, q * .5, q * .3, 0, 0, 7); c.fill(); c.restore(); } }
  });
  const soil = canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n1(u, v, 6), b = n2(u, v, 64, 2); const l = 116 + b * 30 + a * 28; return [l, l - 6, l - 17]; }));
  const forest = canvas(S, S, c => { pix(c, S, S, (u, v) => { const a = n1(u, v, 8), b = n2(u, v, 48, 3); return [52 + a * 34 + b * 22, 62 + a * 40 + b * 20, 30 + a * 18 + b * 12]; }); for (let i = 0; i < 2600; i++) { const g = r(); c.fillStyle = `rgba(${90 + g * 60},${74 + g * 50},${36 + g * 20},.45)`; c.beginPath(); c.ellipse(r() * S, r() * S, 1 + r() * 3, 1 + r() * 2, r() * 3, 0, 7); c.fill(); } });
  const rock = canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n1(u, v * .6, 10, 5), b = n2(u, v, 5), k = Math.abs(a - .5) < .02 ? -34 : 0, l = 92 + a * 80 + b * 26 + k; return [l + 6, l + 2, l - 6]; }));
  return { grass: tex(grass), pebble: tex(pebble), soil: tex(soil), forest: tex(forest), rock: tex(rock) };
}

// Cephe: 4 aks x 4 kat; renk + pürüz/metal + kabartma
function facade(draw, seed, C = 256) {
  const N = 4, S = C * N, r = rng(seed), n = noiser(seed);
  const mr = canvas(S, S, c => { c.fillStyle = 'rgb(0,225,0)'; c.fillRect(0, 0, S, S); }), bp = canvas(S, S, c => { c.fillStyle = '#c0c0c0'; c.fillRect(0, 0, S, S); });
  const m = mr.getContext('2d'), b = bp.getContext('2d');
  const col = canvas(S, S, c => {
    const glass = (x, y, w, h, frame, bars = 1) => {
      b.fillStyle = '#e8e8e8'; b.fillRect(x - 9, y - 9, w + 18, h + 18); b.fillStyle = '#505050'; b.fillRect(x, y, w, h);
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x - 8, y + h + 7, w + 16, 7); c.fillStyle = frame; c.fillRect(x - 8, y - 8, w + 16, h + 16); c.fillStyle = '#e9e5dc'; c.fillRect(x - 13, y + h + 4, w + 26, 7);
      const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#26323b'); g.addColorStop(1, '#46545c'); c.fillStyle = g; c.fillRect(x, y, w, h);
      const q = r(); if (q < .6) { c.fillStyle = `rgba(${214 + r() * 34},${206 + r() * 34},${190 + r() * 40},${.35 + r() * .4})`; const cw = w * (.16 + r() * .22); c.fillRect(x, y, cw, h); c.fillRect(x + w - cw, y, cw, h); } else if (q < .75) { c.fillStyle = 'rgba(236,232,222,.8)'; c.fillRect(x, y, w, h * (.3 + r() * .5)); }
      m.fillStyle = 'rgb(0,26,150)'; m.fillRect(x, y, w, h); c.fillStyle = frame;
      for (let i = 1; i <= bars; i++) c.fillRect(x + w * i / (bars + 1) - 3, y, 6, h); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y, w, 5); c.fillRect(x, y, 4, h);
    };
    c.fillStyle = '#fff'; c.fillRect(0, 0, S, S);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) draw({ c, b, m, r, glass, x: i * C, y: j * C, C, i, j });
    pix(c, S, S, (u, v, R, G, B) => { const a = .9 + n(u, v, 8) * .12 + (n(u * 1, v * .25, 64, 2) - .5) * .09; return [R * a, G * a, B * a]; });
  });
  return { map: tex(col), mr: tex(mr, { srgb: false }), bump: tex(bp, { srgb: false }) };
}
/** Ahşap hatıllı tek binanın cephesi */
export function hatilFacade() {
  return facade(o => { const { c, x, y, C, glass } = o, k = '#3a2c26'; glass(x + 26, y + 34, 204, 112, k, 3); c.strokeStyle = k; c.lineWidth = 9; c.beginPath(); for (const [a, b, d, e] of [[8, 252, 64, 176], [64, 176, 120, 252], [136, 252, 192, 176], [192, 176, 248, 252]]) { c.moveTo(x + a, y + b); c.lineTo(x + d, y + e); } c.stroke(); c.fillStyle = k; c.fillRect(x, y, 11, C); c.fillRect(x + 124, y + 168, 9, 88); c.fillRect(x, y + 164, C, 9); c.fillRect(x, y + C - 11, C, 11); c.fillRect(x, y + 10, C, 8); }, 28);
}
export function woodTexture() { const n = noiser(33); return tex(canvas(256, 256, c => pix(c, 256, 256, (u, v) => { const a = n(u * 1, v * .12, 32, 3), k = Math.floor(u * 8) / 8, l = .75 + a * .45 + ((k * 7.3) % 1) * .12, e = (u * 8) % 1 < .04 ? .5 : 1; return [150 * l * e, 112 * l * e, 76 * l * e]; }))); }

export function plazaTextures() {
  const S = 512, r = rng(51), n = noiser(52);
  const grid = (N, f, gap = 1.5) => tex(canvas(S, S, c => { c.fillStyle = '#77716a'; c.fillRect(0, 0, S, S); const w = S / N; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [a, b, d] = f(x, y), k = .9 + r() * .16; c.fillStyle = rgb(a * k, b * k, d * k); c.fillRect(x * w + gap, y * w + gap, w - gap * 2, w - gap * 2); } }));
  const kirmizi = grid(16, () => [184, 134, 118]), gri = grid(8, () => [176, 173, 165], 2), desen = grid(16, (x, y) => (x % 4 < 2) !== (y % 4 < 2) ? [186, 122, 108] : [204, 200, 190]);
  const mermer = tex(canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n(u, v, 5, 5), b = n(v, u, 14, 3), k = Math.pow(1 - Math.abs(a - .5) * 2, 9) * 62 + (b > .56 ? (b - .56) * 260 : 0), l = 172 + a * 26 - k; return [l, l + 2, l + 4]; })));
  return { kirmizi, gri, desen, mermer };
}
export function textTexture(lines, bg, fg, w = 512, h = 256, px = 74) { return tex(canvas(w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = fg; c.font = `700 ${px}px "Barlow Condensed","Arial Narrow",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((t, i) => c.fillText(t, w / 2, h / 2 + (i - (lines.length - 1) / 2) * px * 1.12, w - 50)); }), { rep: false }); }

export function leafTexture(kind) {
  const S = 256, r = rng(40 + kind);
  return tex(canvas(S, S, c => {
    c.clearRect(0, 0, S, S);
    if (kind === 1) for (let i = 0; i < 1500; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 96, x = 128 + Math.cos(a) * q, y = 128 + Math.sin(a) * q * .72, g = r(), d = a + (r() - .5) * 1.6; c.strokeStyle = rgb(34 + g * 52, 66 + g * 58, 32 + g * 34); c.lineWidth = 1.7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(d) * 24, y + Math.sin(d) * 24); c.stroke(); }
    else { const lob = [0, 1, 2, 3, 4, 5, 6].map(i => [128 + Math.cos(i * .9 + r()) * (i ? 62 : 0), 128 + Math.sin(i * .9 + r()) * (i ? 62 : 0), 22 + r() * 22]); for (let i = 0; i < 900; i++) { const L = lob[i % 7], a = r() * 6.28, q = Math.pow(r(), .7) * L[2] * 1.35, x = L[0] + Math.cos(a) * q, y = L[1] + Math.sin(a) * q, g = r() * .75 + (1 - y / 256) * .25, s = 3.6 + r() * 4.2; c.save(); c.translate(x, y); c.rotate(r() * 6.28); c.fillStyle = rgb(58 + g * 74, 92 + g * 82, 30 + g * 36); c.beginPath(); c.ellipse(0, 0, s, s * .52, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,40,10,.2)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-s, 0); c.lineTo(s, 0); c.stroke(); c.restore(); } }
  }), { rep: false });
}
/** Kilit taşı döşeme: renk karışımı, sıradaki taş sayısı, derz rengi, tohum */
/** Fotoğraflardaki açık gri kilit taşı kaldırım */
let acikT: T.Texture | null = null; export const acikTas = () => acikT ||= kilitTasi([[178, 173, 166], [166, 162, 156], [186, 180, 172]], 8, '#87827b', 4);
export const kilitTasi = (renk: number[][], N: number, derz: string, s: number) => tex(canvas(512, 512, c => { const r = rng(s), w = 512 / N, h = w / 2; c.fillStyle = derz; c.fillRect(0, 0, 512, 512); for (let y = 0; y < N * 2; y++) for (let x = -1; x < N; x++) { const q = renk[Math.floor(r() * renk.length)], k = .86 + r() * .24, X = x * w + (y % 2 ? w / 2 : 0); c.fillStyle = `rgb(${q.map(v => Math.round(v * k)).join()})`; c.fillRect(X + 1.5, y * h + 1.5, w - 3, h - 3); if (X + w > 512) c.fillRect(X - 512 + 1.5, y * h + 1.5, w - 3, h - 3); } }));
